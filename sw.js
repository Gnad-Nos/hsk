// Ưu tiên mạng để luôn có bản mới; mất mạng thì dùng bản đã lưu. Âm thanh vẫn cần mạng.
const CACHE = "hsk1";
const FILES = ["./", "style.css", "app.js", "account.js", "config.js", "levels.js", "quiz.js", "hsk1/lessons.js", "hsk1/exercises.js", "hsk1/exams.js", "icon.svg", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("fetch", e => {
  const { request: req } = e, font = req.destination === "font";
  if (req.method !== "GET") return;
  if (!font && req.destination !== "style" && new URL(req.url).origin !== location.origin) return;
  // trang có ?code= (vừa đăng nhập xong) thì không lưu lại
  const fromNet = () => fetch(req).then(res => {
    if (res.ok && !(req.mode === "navigate" && new URL(req.url).search)) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy))); }
    return res;
  });
  // file font không bao giờ đổi nên lấy bản đã lưu trước
  e.respondWith(font ? caches.match(req).then(hit => hit ?? fromNet()) : fromNet().catch(() => caches.match(req, { ignoreSearch: true })));
});
