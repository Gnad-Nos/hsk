// Ôn nhanh: nhìn chữ hoặc nghe đọc rồi chọn nghĩa, không tốn lượt AI. Lịch nhắc lại riêng (khóa :qr:), không đụng lịch viết tay (:sr:): nhận ra chữ chưa chắc đã viết được.
import { btn, el } from "./board.js";
import { shuffle } from "./quiz.js";
import { cardValue, daysLeft, gradeCard, nextReview, parseCard, quickSession, srKey, whenText } from "./srs.js";
import { chars, playBtn, promptOf } from "./write.js";

const quickKey = k => k.replace(":sr:", ":qr:");
export const quickGet = get => k => get(quickKey(k)); // để dùng lại các hàm của srs.js với lịch Ôn nhanh

const sound = w => w[1].toLowerCase().replace(/\s/g, "");
const senses = w => promptOf(w).toLowerCase().replace(/\([^)]*\)/g, "").split(/[,;/]/).map(s => s.trim()).filter(Boolean);
// Nghĩa đúng và ba nghĩa sai. Bỏ từ đọc giống (nghe không phân biệt được) và từ có chung nghĩa; ưu tiên từ cùng loại để khó đoán mò.
export function meaningsFor(w, words) {
  const own = senses(w), alike = x => (x[2] === w[2]) + (x[4] === w[4]);
  const wrong = shuffle(words).filter(x => sound(x) !== sound(w) && !senses(x).some(s => own.includes(s))).sort((a, b) => alike(b) - alike(a));
  return shuffle([promptOf(w), ...new Set(wrong.map(promptOf))].slice(0, 4));
}

const NEXT_AFTER = 1300, TAP_GUARD = 300; // đúng thì tự sang câu sau; vừa sang câu mới thì bỏ qua cú bấm lỡ tay

// lessons: các bài được ôn; words: mọi từ, để lấy nghĩa sai; store: nơi lưu lịch; onDone: gọi khi xong một lượt.
export function startQuick(root, { lessons, words, store, speak, onDone }) {
  const get = quickGet(store.get), session = () => quickSession({ lessons, get, now: Date.now() });
  let queue, total, missed;

  function card() {
    const item = queue.shift();
    if (!item) return finish();
    const { w, from, level } = item, key = quickKey(srKey(level, w[0])), shown = Date.now();
    const listen = queue.length + 1 < total && Math.random() < .5; // câu đầu luôn là nhìn chữ: trang vừa mở thì trình duyệt có thể chặn tự phát tiếng
    let answered = false;
    const hz = chars(w[0]), tiles = el("div", { className: "flash-hz", lang: "zh" }, ...hz.map(c => el("span", { className: "tile", textContent: c })));
    tiles.style.setProperty("--n", hz.length);
    const ask = el("div", { className: "flash-ask" }), note = el("p", { className: "flash-note", role: "status" });
    if (listen) ask.append(playBtn(w[0], speak), btn("Không nghe được, hiện chữ", () => ask.replaceChildren(tiles), "flash-show"));
    else ask.append(tiles);
    const right = promptOf(w), opts = meaningsFor(w, words).map(text => btn(text, () => answer(text), "opt"));
    const next = btn("Không nhớ", () => answered ? card() : answer(null));
    function answer(text) {
      if (answered || Date.now() - shown < TAP_GUARD) return;
      answered = true;
      const ok = text === right, c = gradeCard(parseCard(get(key)), ok, Date.now());
      store.set(key, cardValue(c));
      if (!ok) { missed.set(w[0], w); queue.splice(Math.min(3, queue.length), 0, item); } // hỏi lại sau vài từ nữa
      for (const o of opts) {
        o.disabled = true;
        const good = o.textContent === right;
        o.classList.add(good ? "ok" : o.textContent === text ? "bad" : "off");
        if (good || o.textContent === text) o.append(el("span", { textContent: good ? " ✓" : " ✗" }));
      }
      ask.replaceChildren(tiles, el("p", { className: "flash-py" }, el("span", { className: "py", textContent: w[1] }), playBtn(w[0], speak)));
      note.textContent = `${ok ? "Đúng rồi!" : text ? "Chưa đúng." : "Xem lại nhé."} ${whenText(daysLeft(c, Date.now()))}`;
      note.className = `flash-note ${ok ? "good" : "wrong"}`;
      next.textContent = "Từ tiếp theo";
      next.className = "btn";
      next.focus({ preventScroll: true });
      speak(w[0]);
      if (ok) setTimeout(() => { if (next.isConnected) card(); }, NEXT_AFTER);
    }
    const title = el("h2", { textContent: listen ? "Nghe rồi chọn nghĩa" : "Chữ này nghĩa là gì?", tabIndex: -1 });
    root.replaceChildren(el("section", { className: "card write flash" },
      el("div", { className: "write-top" }, el("span", { textContent: from.label }), el("span", { textContent: `Còn ${new Set([w[0], ...queue.map(x => x.w[0])]).size} từ` })),
      title, ask, el("div", { className: "flash-opts" }, ...opts), note, el("div", { className: "write-foot" }, next)));
    title.focus({ preventScroll: true });
    if (matchMedia("(max-width: 640px)").matches) root.scrollIntoView(); // điện thoại: câu hỏi và đủ 4 nghĩa vừa một màn hình
    if (listen) speak(w[0]);
  }

  function finish() {
    if (total) onDone();
    const more = session().length, plan = nextReview("", lessons, get, Date.now());
    root.replaceChildren(el("section", { className: "card write" },
      el("h2", { textContent: total ? `Nhớ ngay ${total - missed.size}/${total} từ` : lessons.some(x => x.words.length) ? "Hôm nay ôn nhanh xong rồi" : "Bạn chưa học bài nào" }),
      el("p", { textContent: more ? "Vẫn còn từ để ôn." : plan ? `Lần ôn tới: ${plan.days === 1 ? "ngày mai" : `${plan.days} ngày nữa`}, ${plan.count} từ.` : "Mở một bài học ở trang chủ trước, rồi quay lại đây ôn." }),
      ...(missed.size ? [el("h3", { textContent: "Từ cần xem lại" }), el("ul", { className: "flash-missed" }, ...[...missed.values()].map(w =>
        el("li", {}, playBtn(w[0], speak), el("span", {}, el("span", { className: "hz", lang: "zh", textContent: w[0] }), el("span", { className: "py", textContent: w[1] }), el("span", { textContent: promptOf(w) })))))] : []),
      ...(more ? [el("div", { className: "write-foot" }, btn(`Ôn tiếp ${more} từ`, begin, "btn"))] : [])));
  }
  function begin() {
    queue = session();
    total = queue.length;
    missed = new Map();
    card();
  }
  begin();
}
