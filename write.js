// Luyện viết: xem nghĩa tiếng Việt, vẽ chữ Hán vào ô, AI đọc chữ rồi web tự so với đáp án. Lịch nhắc lại nằm ở srs.js.
import { callAI } from "./account.js";
import { buildSession, cardValue, daysLeft, gradeCard, nextReview, parseCard, srKey, whenText } from "./srs.js";

const SIZE = 320, INK = 15; // cạnh ô và độ dày nét, tính theo điểm ảnh của canvas
const chars = s => s.match(/\p{Script=Han}/gu) ?? [];

// Nghĩa để hỏi: bỏ phần trong ngoặc có chữ Hán vì phần đó lộ đáp án.
export const promptOf = w => w[3].replace(/\s*\([^)]*\p{Script=Han}[^)]*\)/gu, "");
// So chữ AI đọc được với đáp án; từ khác có cùng nghĩa (星期日 và 星期天) cũng tính là đúng.
export function checkWriting(w, read, words) {
  const got = [...read.replace(/\s/g, "")].join("");
  const same = words.filter(x => promptOf(x) === promptOf(w) && chars(x[0]).length === chars(w[0]).length);
  const hit = same.find(x => x[0] === got) ?? w, want = chars(hit[0]), seen = [...got];
  return { ok: hit[0] === got, word: hit, marks: want.map((c, i) => seen.length === want.length && seen[i] === c), read: chars(got).length ? got : "" };
}

// lessons: các bài được ôn; lesson: bài đang học (null = trang Ôn tập, chỉ có từ đến hạn); store: nơi lưu lịch.
export function startWriting(root, { level, lessons, lesson, store, speak }) {
  const words = lessons.flatMap(x => x.words), get = k => store.get(k);
  let queue, done, strokes, pads, busy;
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const btn = (text, onclick, className = "soft") => el("button", { type: "button", className, textContent: text, onclick });
  const save = (w, card) => store.set(srKey(level, w[0]), cardValue(card));

  function redraw() {
    for (const p of pads) p.getContext("2d").clearRect(0, 0, SIZE, SIZE);
    for (const s of strokes) s.points.forEach((_, i) => segment(s, i));
  }
  function segment({ pad, points }, i) {
    const g = pad.getContext("2d"), [x, y] = points[i], [px, py] = points[i - 1] ?? points[i];
    Object.assign(g, { lineWidth: INK, lineCap: "round", lineJoin: "round", strokeStyle: "#17201d" });
    g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
  }
  function makePad(i) {
    const pad = el("canvas", { width: SIZE, height: SIZE });
    pad.setAttribute("role", "img");
    pad.setAttribute("aria-label", `Ô viết chữ thứ ${i + 1}`);
    let now = null;
    const point = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * SIZE, (e.clientY - r.top) / r.height * SIZE]; };
    pad.addEventListener("pointerdown", e => {
      if (busy || !e.isPrimary || e.button || pad.dataset.done) return;
      e.preventDefault();
      try { pad.setPointerCapture(e.pointerId); } catch { /* vẫn vẽ được, chỉ không theo ra ngoài ô */ }
      strokes.push(now = { pad, points: [point(e)] });
      segment(now, 0);
    });
    pad.addEventListener("pointermove", e => {
      if (!now || !e.isPrimary) return;
      for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { now.points.push(point(x)); segment(now, now.points.length - 1); }
    });
    for (const type of ["pointerup", "pointercancel"]) pad.addEventListener(type, () => { now = null; });
    return pad;
  }
  // Ghép các ô thành một ảnh, không có đường kẻ chéo để AI không nhầm thành nét chữ.
  function picture() {
    const gap = 24, c = el("canvas", { width: pads.length * (SIZE + gap) + gap, height: SIZE + gap * 2 }), g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = "#c9c9c9"; g.lineWidth = 2;
    pads.forEach((p, i) => { const x = gap + i * (SIZE + gap); g.strokeRect(x, gap, SIZE, SIZE); g.drawImage(p, x, gap); });
    return c.toDataURL("image/jpeg", .9);
  }
  function playBtn(hz) {
    return el("button", { type: "button", className: "play", ariaLabel: `Nghe ${hz}`, innerHTML: '<svg class="icon" aria-hidden="true"><use href="#i-sound"/></svg>', onclick: () => speak(hz) });
  }
  // Hỏi lại từ này sau vài từ nữa.
  const again = item => queue.splice(Math.min(3, queue.length), 0, { w: item.w, from: item.from, retry: true });

  function card() {
    const item = queue.shift();
    if (!item) return finish();
    const { w, from, copy } = item, hz = chars(w[0]), n = hz.length;
    const before = parseCard(get(srKey(level, w[0]))); // lịch trước lần này, để sửa lại khi AI đọc nhầm
    strokes = []; pads = hz.map((_, i) => makePad(i)); busy = false;
    const boxes = pads.map((p, i) => el("div", { className: "pad" }, ...(copy ? [el("span", { className: "ghost", lang: "zh", textContent: hz[i], ariaHidden: "true" })] : []), p));
    const note = el("p", { className: "write-note" }), result = el("div", { className: "write-result", hidden: true }), foot = el("div", { className: "write-foot" });
    note.setAttribute("role", "status");
    const next = btn("Từ tiếp theo", card, "btn");
    const undo = btn("Xóa nét cuối", () => { if (!busy && !pads[0].dataset.done) { strokes.pop(); redraw(); } });
    const clear = btn("Viết lại", () => { if (!busy && !pads[0].dataset.done) { strokes = []; redraw(); } });

    // Ghi lịch mới rồi báo khi nào gặp lại. retried: từ này đã được xếp hỏi lại trong lượt này chưa.
    let retried = false;
    function grade(ok) {
      const c = gradeCard(before, ok, Date.now());
      save(w, c);
      if (ok) { done.add(w[0]); queue = queue.filter(x => x.w[0] !== w[0]); }
      else { done.delete(w[0]); if (!retried) again(item); retried = true; }
      return whenText(daysLeft(c, Date.now()));
    }
    function answer(word, text, cls = "") {
      pads.forEach(p => { p.dataset.done = 1; });
      result.replaceChildren(el("p", { className: `verdict ${cls}`, textContent: text }),
        el("div", { className: "model" }, el("div", { className: "hanzi", lang: "zh" }, ...chars(word[0]).map(c => el("span", { className: "tile", textContent: c }))), el("span", { className: "py", textContent: word[1] }), playBtn(word[0])));
      result.hidden = false;
    }
    function verdict(r, left) {
      boxes.forEach((b, i) => b.classList.add(r.marks[i] ? "ok" : "bad"));
      answer(r.word, r.ok ? "Đúng rồi!" : r.read ? `Chưa đúng. AI đọc ra: ${r.read}` : "AI không đọc được chữ này. Hãy so với chữ mẫu.", r.ok ? "good" : "wrong");
      note.textContent = `${grade(r.ok)} Còn ${left} lượt AI hôm nay.`;
      const mistaken = btn("AI đọc nhầm, tôi viết đúng", () => { note.textContent = grade(true); mistaken.remove(); });
      foot.replaceChildren(next, ...(r.ok ? [] : [mistaken]));
    }
    async function submit() {
      if (busy) return;
      if (pads.some(p => !strokes.some(s => s.pad === p))) { note.textContent = n > 1 ? `Từ này có ${n} chữ, hãy viết đủ các ô.` : "Bạn chưa viết chữ nào."; return; }
      busy = check.disabled = true;
      note.textContent = "AI đang đọc chữ của bạn…";
      const res = await callAI({ drawing: picture(), count: n });
      if (!foot.isConnected) return; // đã sang từ khác trong lúc chờ
      busy = check.disabled = false;
      if (res.error) note.textContent = `${res.error} Bạn vẫn có thể bấm Xem đáp án để tự chấm.`;
      else verdict(checkWriting(w, res.text, words), res.left);
    }
    const self = ok => { note.textContent = grade(ok); foot.replaceChildren(next); };
    const check = btn("Kiểm tra", submit, "btn ai-only");
    const reveal = btn("Xem đáp án", () => {
      if (busy) return;
      answer(w, "Bạn có nhớ chữ này không?");
      note.textContent = "";
      foot.replaceChildren(btn("Chưa nhớ", () => self(false)), btn("Nhớ rồi", () => self(true)));
    });
    const skip = btn("Bỏ qua", () => { if (!busy) card(); });
    const hint = btn("Gợi ý pinyin", () => hint.replaceWith(el("span", { className: "py", textContent: w[1] })));
    if (copy) foot.append(btn("Tiếp", () => { again(item); card(); }, "btn"));
    else foot.append(check, reveal, skip);

    root.replaceChildren(el("section", { className: "card write" },
      el("div", { className: "write-top" }, el("span", { textContent: `${copy ? "Từ mới" : item.retry ? "Viết lại từ trí nhớ" : "Ôn lại"}${from === lesson?.n ? "" : ` · Bài ${from}`}` }), el("span", { textContent: `Còn ${new Set([w[0], ...queue.map(x => x.w[0])]).size} từ` })),
      el("h2", { textContent: promptOf(w) }),
      el("div", { className: "write-hint" }, ...(copy ? [el("span", { className: "py", textContent: w[1] }), playBtn(w[0]), el("span", { textContent: "Viết theo chữ mờ, lát nữa web sẽ hỏi lại." })] : [el("span", { textContent: `${n} chữ` }), hint])),
      el("div", { className: "pads" }, ...boxes),
      el("div", { className: "write-tools" }, undo, clear), note, result, foot));
  }

  function finish() {
    const now = Date.now(), own = lesson ? buildSession({ level, lessons, lesson, get, now }) : [], fresh = own.filter(x => x.copy).length, due = buildSession({ level, lessons, lesson: null, get, now }).length;
    const plan = nextReview(level, lessons, get, now);
    const when = !plan ? "Chưa có từ nào trong lịch ôn. Học từ mới ở tab Luyện viết của mỗi bài trước đã."
      : plan.days ? `Lần ôn tới: ${plan.days === 1 ? "ngày mai" : `${plan.days} ngày nữa`}, ${plan.count} từ.` : "";
    root.replaceChildren(el("section", { className: "card write" },
      el("h2", { textContent: done.size ? `Đã nhớ ${done.size} từ` : due || fresh ? "Tạm dừng ở đây" : "Chưa có từ nào đến hạn" }), el("p", { textContent: due ? `Còn ${due} từ đến hạn hôm nay.` : when }),
      el("div", { className: "write-foot" },
        ...(due ? [btn("Ôn tiếp", () => begin(), "btn")] : fresh ? [btn(`Học ${fresh} từ mới`, () => begin(), "btn")] : []),
        ...(lesson && !fresh ? [btn("Ôn trước cả bài", () => begin(true))] : []))));
  }
  function begin(all = false) {
    queue = buildSession({ level, lessons, lesson, get, now: Date.now(), all });
    done = new Set();
    card();
  }
  begin();
}
