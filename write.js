// Luyện viết: xem nghĩa tiếng Việt, vẽ chữ Hán vào ô, AI đọc chữ rồi web tự so với đáp án. Lịch nhắc lại nằm ở srs.js.
import { callAI, me, checkingLogin } from "./account.js";
import { btn, createBoard, el } from "./board.js";
import { buildSession, cardValue, daysLeft, gradeCard, nextReview, parseCard, srKey, whenText } from "./srs.js";

export const chars = s => s.match(/\p{Script=Han}/gu) ?? [];

// Nghĩa để hỏi: bỏ phần trong ngoặc có chữ Hán vì phần đó lộ đáp án.
export const promptOf = w => w[3].replace(/\s*\([^)]*\p{Script=Han}[^)]*\)/gu, "");
// Các từ cùng nghĩa, cùng số chữ: viết từ nào cũng tính là đúng.
const sameAs = (w, words) => words.filter(x => promptOf(x) === promptOf(w) && chars(x[0]).length === chars(w[0]).length);
// So chữ AI đọc được với đáp án; từ khác có cùng nghĩa (星期日 và 星期天) cũng tính là đúng.
export function checkWriting(w, read, words) {
  const got = [...read.replace(/\s/g, "")].join("");
  const hit = sameAs(w, words).find(x => x[0] === got) ?? w, want = chars(hit[0]), seen = [...got];
  return { ok: hit[0] === got, word: hit, marks: want.map((c, i) => seen.length === want.length && seen[i] === c), read: chars(got).length ? got : "" };
}

export const playBtn = (hz, speak) => el("button", { type: "button", className: "play", ariaLabel: `Nghe ${hz}`, innerHTML: '<svg class="icon" aria-hidden="true"><use href="#i-sound"/></svg>', onclick: () => speak(hz) });
export const modelRow = (hz, py, speak) => el("div", { className: "model" }, el("div", { className: "hanzi", lang: "zh" }, ...chars(hz).map(c => el("span", { className: "tile", textContent: c }))), el("span", { className: "py", textContent: py }), playBtn(hz, speak));

// Nút Kiểm tra chỉ user bấm được. app.js gọi lại khi biết là guest hay user, nên nét đang vẽ không mất.
export function paintCheck(b = document.querySelector("[data-tip]")) {
  if (!b) return;
  b.setAttribute("aria-disabled", !me()); // không dùng disabled: nút disabled không nhận focus nên bàn phím không xem được tooltip
  b.dataset.tip = checkingLogin() ? "Đang tải…" : "Chức năng này cần đăng nhập";
}

// lessons: các bài được ôn; lesson: bài đang học (null = trang Ôn tập, chỉ có từ đến hạn); store: nơi lưu lịch; onDone: gọi khi xong một lượt có nhớ được từ.
export function startWriting(root, { level, lessons, lesson, store, speak, onDone }) {
  const words = lessons.flatMap(x => x.words), get = k => store.get(k);
  let queue, done;

  // Hỏi lại từ này sau vài từ nữa.
  const again = item => queue.splice(Math.min(3, queue.length), 0, { ...item, isNew: false, retry: true });

  function card() {
    const item = queue.shift();
    if (!item) return finish();
    const { w, from, isNew } = item, n = chars(w[0]).length, key = srKey(item.level, w[0]);
    const before = parseCard(get(key)); // lịch trước lần này, để sửa lại khi AI đọc nhầm
    const board = createBoard(n, rewrite);
    let busy = false, graded = false, remembered = false; // chỉ lần chấm đầu quyết định lịch ôn; viết lại sau đó là để luyện tay
    const note = el("p", { className: "write-note" }), result = el("div", { className: "write-result", hidden: true }), foot = el("div", { className: "write-foot" });
    note.setAttribute("role", "status");
    const next = btn("Từ tiếp theo", card, "btn");

    // Ghi lịch mới rồi báo khi nào gặp lại. retried: từ này đã được xếp hỏi lại trong lượt này chưa.
    let retried = false;
    function grade(ok) {
      const c = gradeCard(before, ok, Date.now());
      store.set(key, cardValue(c));
      graded = true;
      remembered = ok;
      if (ok) { done.add(w[0]); queue = queue.filter(x => x.w[0] !== w[0]); }
      else { done.delete(w[0]); if (!retried) again(item); retried = true; }
      return whenText(daysLeft(c, Date.now()));
    }
    function answer(word, text, cls = "") {
      board.lock();
      next.className = "btn";
      result.replaceChildren(el("p", { className: `verdict ${cls}`, textContent: text }), modelRow(word[0], word[1], speak));
      result.hidden = false;
    }
    function verdict(r, left, why = []) {
      board.boxes.forEach((b, i) => b.classList.add(r.marks[i] ? "ok" : "bad"));
      answer(r.word, r.ok ? "Đúng rồi!" : r.read ? `Chưa đúng. AI đọc ra: ${r.read}` : "AI không đọc được chữ này. Hãy so với chữ mẫu.", r.ok ? "good" : "wrong");
      const wrong = chars(r.word[0]).map((c, i) => why[i] && el("li", {}, el("span", { className: "tile", lang: "zh", textContent: c }), el("span", { textContent: why[i] }))).filter(Boolean);
      if (wrong.length) result.firstChild.after(el("ul", { className: "why" }, ...wrong));
      if (graded) {
        note.textContent = `${r.ok && !remembered ? "Viết đúng rồi. Lát nữa web vẫn hỏi lại để chắc bạn nhớ. " : ""}Còn ${left} lượt AI hôm nay.`;
        return foot.replaceChildren(next);
      }
      note.textContent = `${grade(r.ok)} Còn ${left} lượt AI hôm nay.`;
      const mistaken = btn("AI đọc nhầm, tôi viết đúng", () => { note.textContent = grade(true); mistaken.remove(); });
      foot.replaceChildren(next, ...(r.ok ? [] : [mistaken]));
    }
    async function submit() {
      if (busy) return;
      if (!me()) return checkingLogin() || document.getElementById("account")?.click(); // guest: mở hộp đăng nhập
      if (board.missing()) { note.textContent = n > 1 ? `Từ này có ${n} chữ, hãy viết đủ các ô.` : "Bạn chưa viết chữ nào."; return; }
      busy = check.disabled = true;
      board.lock();
      note.textContent = "AI đang đọc chữ của bạn…";
      const res = await callAI({ drawing: await board.picture(), count: n,
        parts: await Promise.all(chars(w[0]).map((_, i, all) => Promise.all([board.picture([i]), board.picture([i], all)]))), // viết sai thì AI so từng ô với chữ mẫu
        answers: [...new Set([w, ...sameAs(w, words)].map(x => chars(x[0]).join("")))].slice(0, 6) });
      if (!foot.isConnected) return; // đã sang từ khác trong lúc chờ
      busy = check.disabled = false;
      if (!res.error) return verdict(checkWriting(w, res.text, words), res.left, res.why);
      board.unlock();
      note.textContent = `${res.error} Bạn vẫn có thể bấm Xem đáp án để tự chấm.`;
    }
    const self = ok => { note.textContent = grade(ok); foot.replaceChildren(next); };
    const check = btn("Kiểm tra", submit, "btn");
    paintCheck(check);
    const reveal = btn("Xem đáp án", () => {
      if (busy) return;
      answer(w, graded ? "Đáp án" : "Bạn có nhớ chữ này không?");
      result.lastChild.append(btn("Ẩn đáp án", rewrite)); // nét đang vẽ giữ nguyên để viết tiếp
      note.textContent = "";
      if (graded) return foot.replaceChildren(next);
      foot.replaceChildren(btn("Chưa nhớ", () => self(false)), btn("Nhớ rồi", () => self(true)));
    });
    function rewrite() { // che đáp án và mở ô; nút Viết lại thì board xóa nét thêm nữa
      if (busy) return false;
      if (!graded) grade(false); // đã xem đáp án rồi mới viết: tính là chưa nhớ
      board.unlock();
      board.boxes.forEach(b => b.classList.remove("ok", "bad"));
      result.hidden = true;
      note.textContent = "";
      paintCheck(check);
      foot.replaceChildren(check, reveal, next);
      next.className = "soft";
      return true;
    }
    const skip = btn("Bỏ qua", () => { if (!busy) card(); });
    foot.append(check, reveal, skip);

    const section = el("section", { className: "card write practice" },
      el("div", { className: "write-top" }, el("span", { textContent: `${isNew ? "Từ mới" : item.retry ? "Viết lại" : "Ôn lại"}${from === lesson ? "" : ` · ${from.label ?? `Bài ${from.n}`}`}` }), el("span", { textContent: `Còn ${new Set([w[0], ...queue.map(x => x.w[0])]).size} từ` })),
      el("h2", { textContent: promptOf(w) }),
      el("div", { className: "write-hint" }, el("span", { textContent: `${n} chữ` }), el("span", { className: "py-say" }, el("span", { className: "py", textContent: w[1] }), playBtn(w[0], speak)), ...(isNew ? [el("span", { textContent: "Chưa biết chữ này thì bấm Xem đáp án, lát nữa web hỏi lại." })] : [])),
      board.pads, board.tools, note, result, foot);
    root.replaceChildren(section);
    if (matchMedia("(max-width: 640px)").matches) section.scrollIntoView({ block: "start" }); // điện thoại: nghĩa, ô viết và nút Kiểm tra vừa một màn hình
  }

  function finish() {
    if (done.size) onDone();
    const now = Date.now(), left = buildSession({ level, lessons, lesson, get, now }), fresh = left.filter(x => x.isNew).length, due = left.length - fresh;
    const plan = nextReview(level, lesson ? [lesson] : lessons, get, now);
    const when = !plan ? "Chưa có từ nào trong lịch ôn."
      : plan.days ? `Lần ôn tới: ${plan.days === 1 ? "ngày mai" : `${plan.days} ngày nữa`}, ${plan.count} từ.` : "";
    root.replaceChildren(el("section", { className: "card write" },
      el("h2", { textContent: done.size ? `Đã nhớ ${done.size} từ` : due || fresh ? "Tạm dừng ở đây" : "Chưa có từ nào đến hạn" }), el("p", { textContent: due ? `Còn ${due} từ đến hạn hôm nay.` : when }),
      el("div", { className: "write-foot" },
        ...(due ? [btn("Ôn tiếp", () => begin(), "btn")] : fresh ? [btn(`Học ${fresh} từ mới`, () => begin(), "btn")] : []),
        ...(lesson && !fresh ? [btn("Ôn sớm tất cả", () => begin(true))] : []))));
  }
  function begin(all = false) {
    queue = buildSession({ level, lessons, lesson, get, now: Date.now(), all });
    done = new Set();
    card();
  }
  begin();
}
