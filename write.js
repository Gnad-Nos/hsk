// Luyện viết: xem nghĩa tiếng Việt, vẽ chữ Hán vào ô, AI đọc chữ rồi web tự so với đáp án.
import { callAI } from "./account.js";
import { shuffle } from "./quiz.js";

const SIZE = 320, INK = 15; // cạnh ô và độ dày nét, tính theo điểm ảnh của canvas
const chars = s => s.match(/\p{Script=Han}/gu) ?? [];

// Nghĩa để hỏi: bỏ phần trong ngoặc có chữ Hán vì phần đó lộ đáp án.
export const promptOf = w => w[3].replace(/\s*\([^)]*\p{Script=Han}[^)]*\)/gu, "");
// Từ của bài này trước, rồi ôn vài từ của các bài đã học.
export function writingDeck(lessons, L, review = 5) {
  const own = new Set(L.words.map(w => w[0])), old = new Map();
  for (const x of lessons.slice(0, lessons.indexOf(L))) for (const w of x.words) if (!own.has(w[0])) old.set(w[0], { w, from: x.n });
  return [...shuffle(L.words).map(w => ({ w, from: L.n })), ...shuffle([...old.values()]).slice(0, review)];
}
// So chữ AI đọc được với đáp án; từ khác có cùng nghĩa (星期日 và 星期天) cũng tính là đúng.
export function checkWriting(w, read, words) {
  const got = [...read.replace(/\s/g, "")].join("");
  const same = words.filter(x => promptOf(x) === promptOf(w) && chars(x[0]).length === chars(w[0]).length);
  const hit = same.find(x => x[0] === got) ?? w, want = chars(hit[0]), seen = [...got];
  return { ok: hit[0] === got, word: hit, marks: want.map((c, i) => seen.length === want.length && seen[i] === c), read: chars(got).length ? got : "" };
}

export function startWriting(root, { lessons, lesson, speak }) {
  const words = lessons.flatMap(x => x.words);
  let cards, at, right, strokes, pads, busy;
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const btn = (text, onclick, className = "soft") => el("button", { type: "button", className, textContent: text, onclick });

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
    const pad = el("canvas", { width: SIZE, height: SIZE, className: "pad" });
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

  function card() {
    if (at >= cards.length) return finish();
    const { w, from } = cards[at], n = chars(w[0]).length;
    strokes = []; pads = chars(w[0]).map((_, i) => makePad(i)); busy = false;
    let scored = false;
    const note = el("p", { className: "write-note" }), result = el("div", { className: "write-result", hidden: true });
    note.setAttribute("role", "status");
    const check = btn("Kiểm tra", submit, "btn ai-only"), next = btn("Bỏ qua", () => { at++; card(); });
    const hint = btn("Gợi ý pinyin", () => { hint.replaceWith(el("span", { className: "py", textContent: w[1] })); });
    const reset = () => { strokes = []; redraw(); pads.forEach(p => { delete p.dataset.done; p.classList.remove("ok", "bad"); }); result.hidden = true; note.textContent = ""; check.disabled = check.hidden = false; next.className = "soft"; };

    function answer(word, text, cls = "") {
      const play = el("button", { type: "button", className: "play", ariaLabel: `Nghe ${word[0]}`, innerHTML: '<svg class="icon" aria-hidden="true"><use href="#i-sound"/></svg>', onclick: () => speak(word[0]) });
      result.replaceChildren(el("p", { className: `verdict ${cls}`, textContent: text }),
        el("div", { className: "model" }, el("div", { className: "hanzi", lang: "zh" }, ...chars(word[0]).map(c => el("span", { className: "tile", textContent: c }))), el("span", { className: "py", textContent: word[1] }), play));
      result.hidden = false;
      next.textContent = "Từ tiếp theo";
      next.className = "btn";
    }
    async function submit() {
      if (busy) return;
      if (pads.some(p => !strokes.some(s => s.pad === p))) { note.textContent = n > 1 ? `Từ này có ${n} chữ, hãy viết đủ các ô.` : "Bạn chưa viết chữ nào."; return; }
      busy = check.disabled = true;
      note.textContent = "AI đang đọc chữ của bạn…";
      const mine = cards[at], res = await callAI({ drawing: picture(), count: n });
      if (cards[at] !== mine || !root.isConnected) return; // đã sang từ khác trong lúc chờ
      busy = false;
      if (res.error) { check.disabled = false; note.textContent = `${res.error} Bạn vẫn có thể bấm Xem đáp án để tự so.`; return; }
      const r = checkWriting(w, res.text, words);
      check.hidden = true;
      pads.forEach((p, i) => { p.dataset.done = 1; p.classList.add(r.marks[i] ? "ok" : "bad"); });
      if (r.ok && !scored) right++;
      scored = true; // đã thấy đáp án rồi thì viết lại không cộng điểm
      answer(r.word, r.ok ? "Đúng rồi!" : r.read ? `Chưa đúng. AI đọc ra: ${r.read}` : "AI không đọc được chữ này. Hãy so với chữ mẫu.", r.ok ? "good" : "wrong");
      note.textContent = `Còn ${res.left} lượt AI hôm nay. AI có thể đọc nhầm.`;
    }

    root.replaceChildren(el("section", { className: "card write" },
      el("div", { className: "write-top" }, el("span", { textContent: `Từ ${at + 1}/${cards.length}` }), el("span", { textContent: `${from === lesson.n ? "" : `Ôn bài ${from} · `}Đúng ${right}` })),
      el("h2", { textContent: promptOf(w) }),
      el("div", { className: "write-hint" }, el("span", { textContent: `${n} chữ` }), hint),
      el("div", { className: "pads" }, ...pads),
      el("div", { className: "write-tools" }, btn("Xóa nét cuối", () => { if (!busy && !pads[0].dataset.done) { strokes.pop(); redraw(); } }), btn("Viết lại", () => { if (!busy) reset(); })),
      note, result,
      el("div", { className: "write-foot" }, check, btn("Xem đáp án", () => { if (!busy) { scored = true; answer(w, "Đáp án"); } }), next)));
  }
  function finish() {
    root.replaceChildren(el("section", { className: "card write" }, el("h2", { textContent: "Xong rồi!" }), el("p", { textContent: `AI chấm đúng ${right}/${cards.length} từ.` }), el("div", { className: "write-foot" }, btn("Luyện lại", begin, "btn"))));
  }
  function begin() { cards = writingDeck(lessons, lesson); at = right = 0; card(); }
  begin();
}
