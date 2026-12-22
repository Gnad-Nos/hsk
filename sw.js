// Ưu tiên mạng để luôn có bản mới; mất mạng thì dùng bản đã lưu. Âm thanh vẫn cần mạng.
const CACHE = "hsk1";
const FILES = ["./", "quyen-rieng-tu.html", "style.css", "theme.js", "app.js", "account.js", "chat.js", "talk.js", "pinyin.js", "image.js", "write.js", "quick.js", "wrong.js", "today.js", "srs.js", "board.js", "mywords.js", "config.js", "levels.js", "quiz.js", "hsk1/lessons.js", "hsk1/exercises.js", "hsk1/exams.js", "hsk1/talks.js", "them/index.js", "them/sapxep.js", "them/nguphap.js", "them/chuhan.js", "them/noi.js", "icon.svg", "icon-192.png", "icon-512.png", "manifest.webmanifest", "fonts/hsk-kai.woff2"];
self.addEventListener("install", e => {
  self.skipWaiting(); // dùng ngay bản sw.js mới, không đợi đóng hết các tab
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
// Nhắc ôn: máy chủ gửi thông báo không kèm nội dung, câu nhắc viết sẵn ở đây. Bấm vào thì mở phần Luyện viết của trang Ôn tập.
self.addEventListener("push", e => e.waitUntil(self.registration.showNotification("Đến giờ ôn chữ", {
  body: "Có chữ đến hạn viết lại hôm nay. Bấm để ôn.", icon: "icon-192.png", badge: "icon-192.png", tag: "on-tap" })));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL("./#on-tap/luyen-viet", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window" }).then(tabs => {
    const tab = tabs.find(t => t.url.startsWith(self.registration.scope));
    return tab ? tab.navigate(url).then(t => t?.focus()) : clients.openWindow(url);
  }));
});
self.addEventListener("fetch", e => {
  const { request: req } = e, font = req.destination === "font";
  if (req.method !== "GET") return;
  if (!font && req.destination !== "style" && new URL(req.url).origin !== location.origin) return;
  // "no-cache": luôn hỏi lại máy chủ, để sau khi deploy không bị lẫn file cũ với file mới
  const fromNet = () => (font ? fetch(req) : fetch(req, { cache: "no-cache" })).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy))); }
    return res;
  });
  // Font thì lấy bản đã lưu trước. Font của mình đổi khi thêm bài mới: tải lại ngầm để lần sau dùng.
  const saved = font && caches.match(req);
  if (font && req.url.startsWith(self.registration.scope)) e.waitUntil(saved.then(hit => hit && fromNet()).catch(() => {}));
  e.respondWith(font ? saved.then(hit => hit ?? fromNet()) : fromNet().catch(() => caches.match(req, { ignoreSearch: true })));
});
