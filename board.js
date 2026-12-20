// Ô tập viết để vẽ chữ Hán bằng chuột, ngón tay hoặc bút; dùng ở Luyện viết và Từ của tôi.
import { store } from "./account.js";

const SIZE = 320; // cạnh ô, tính theo điểm ảnh của canvas
// Cỡ nét người học chọn, lưu theo tài khoản. Ảnh gửi AI luôn dùng AI_INK nên chọn cỡ nào AI cũng đọc như nhau.
const PENS = [[6, "Nét nhỏ"], [10, "Nét vừa"], [15, "Nét to"]], AI_INK = 13;
const pen = () => PENS.find(p => p[0] === +store.get("hsk:pen"))?.[0] ?? 10;

export const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
export const btn = (text, onclick, className = "soft") => el("button", { type: "button", className, textContent: text, onclick });

// n ô trống. Không in mờ chữ mẫu: người học phải tự nhớ chứ không tô theo.
// onRewrite: gọi khi bấm Viết lại lúc ô đang khóa; trả về true thì xóa nét và cho viết tiếp.
export function createBoard(n, onRewrite = () => false) {
  let strokes = [], locked = false, cur = 0;
  const canvases = [], boxes = [], pads = el("div", { className: "pads" });
  // Điện thoại mà từ có nhiều chữ: hiện từng ô lớn, chuyển ô bằng nút, kể cả lúc đã chấm hay xem đáp án (hiện cả từ thì ô co lại, khung bị giật).
  const narrow = matchMedia("(max-width: 640px)"), one = () => narrow.matches && boxes.length > 1;
  const prev = btn("‹ Chữ trước", () => show(cur - 1)), next = btn("Chữ sau ›", () => show(cur + 1)), where = el("span");
  const nav = el("div", { className: "pad-nav" }, prev, where, next);
  pads.append(nav);
  function show(i) {
    cur = Math.max(0, Math.min(i, boxes.length - 1));
    pads.classList.toggle("one", one());
    nav.hidden = !one();
    boxes.forEach((b, k) => b.classList.toggle("on", k === cur));
    where.textContent = `Chữ ${cur + 1}/${boxes.length}`;
    prev.disabled = cur === 0;
    next.disabled = cur === boxes.length - 1;
  }

  function segment({ canvas, points }, i, g = canvas.getContext("2d"), lineWidth = pen(), strokeStyle = getComputedStyle(canvas).color) {
    const [x, y] = points[i], [px, py] = points[i - 1] ?? points[i];
    Object.assign(g, { lineWidth, lineCap: "round", lineJoin: "round", strokeStyle });
    g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
  }
  function redraw() {
    for (const c of canvases) c.getContext("2d").clearRect(0, 0, SIZE, SIZE);
    for (const s of strokes) s.points.forEach((_, i) => segment(s, i));
  }
  function add() {
    const i = canvases.length, canvas = el("canvas", { width: SIZE, height: SIZE });
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `Ô viết chữ thứ ${i + 1}`);
    let now = null;
    const point = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * SIZE, (e.clientY - r.top) / r.height * SIZE]; };
    canvas.addEventListener("pointerdown", e => {
      if (locked || !e.isPrimary || e.button) return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch { /* vẫn vẽ được, chỉ không theo ra ngoài ô */ }
      strokes.push(now = { canvas, points: [point(e)] });
      segment(now, 0);
    });
    canvas.addEventListener("pointermove", e => {
      if (!now || !e.isPrimary) return;
      for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { now.points.push(point(x)); segment(now, now.points.length - 1); }
    });
    for (const type of ["pointerup", "pointercancel"]) canvas.addEventListener(type, () => { now = null; });
    const box = el("div", { className: "pad" }, canvas);
    canvases.push(canvas); boxes.push(box); pads.insertBefore(box, nav);
    show(i);
  }
  function drop() {
    const canvas = canvases.pop();
    boxes.pop().remove();
    strokes = strokes.filter(s => s.canvas !== canvas);
    show(cur);
  }
  for (let i = 0; i < n; i++) add();
  show(0);
  addEventListener("themechange", function repaint() { // rời khỏi trang thì thôi nghe
    if (pads.isConnected) redraw(); else removeEventListener("themechange", repaint);
  });
  narrow.addEventListener("change", function resize() { if (pads.isConnected) show(cur); else narrow.removeEventListener("change", resize); });
  // Đang hiện từng ô thì Xóa nét cuối và Viết lại chỉ tác động ô đang thấy, không xóa nhầm ô bị ẩn.
  const here = s => !one() || s.canvas === canvases[cur];
  const undo = btn("Xóa nét cuối", () => { const i = strokes.findLastIndex(here); if (i >= 0) strokes.splice(i, 1); redraw(); });
  const clear = btn("Viết lại", () => {
    const again = locked; // sau khi chấm hay xem đáp án: viết lại cả từ từ chữ đầu
    if (again && !onRewrite()) return;
    strokes = again ? [] : strokes.filter(s => !here(s));
    if (again) show(0);
    redraw();
  });

  const sizes = el("div", { className: "pens" }, ...PENS.map(([w, name]) => {
    const b = el("button", { type: "button", ariaLabel: name, title: name, onclick() {
      store.set("hsk:pen", w);
      for (const x of sizes.children) x.setAttribute("aria-pressed", x === b);
      redraw();
    } }, el("span"));
    b.firstChild.style.height = `${w * .6}px`;
    b.setAttribute("aria-pressed", w === pen());
    return b;
  }));
  sizes.setAttribute("role", "group");
  sizes.setAttribute("aria-label", "Cỡ nét vẽ");

  return {
    boxes, pads, add, drop,
    tools: el("div", { className: "write-tools" }, undo, clear, sizes),
    lock() { locked = undo.disabled = true; show(cur); },
    unlock() { locked = undo.disabled = false; show(cur); },
    missing() { // còn ô chưa viết thì chuyển tới ô đó
      const i = canvases.findIndex(c => !strokes.some(s => s.canvas === c));
      if (i >= 0) show(i);
      return i >= 0;
    },
    // Ghép các ô thành một ảnh, không có đường kẻ chéo để AI không nhầm thành nét chữ. list: các ô cần lấy; đưa model vào thì vẽ chữ mẫu thay cho nét đã viết.
    async picture(list = [...canvases.keys()], model) {
      const font = `260px ${getComputedStyle(document.documentElement).getPropertyValue("--hz")}`;
      if (model) await document.fonts.load(font, model).catch(() => {}); // không tải được thì vẽ bằng phông có sẵn
      const gap = 24, c = el("canvas", { width: list.length * (SIZE + gap) + gap, height: SIZE + gap * 2 }), g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
      g.strokeStyle = "#c9c9c9"; g.lineWidth = 2;
      list.forEach((i, k) => {
        const canvas = canvases[i];
        g.save();
        g.translate(gap + k * (SIZE + gap), gap);
        g.strokeRect(0, 0, SIZE, SIZE);
        g.beginPath(); g.rect(0, 0, SIZE, SIZE); g.clip(); // nét vẽ lố không lấn sang ô bên cạnh
        if (model) { Object.assign(g, { font, textAlign: "center", textBaseline: "middle", fillStyle: "#2c1f18" }); g.fillText(model[i], SIZE / 2, SIZE / 2); }
        else for (const s of strokes) if (s.canvas === canvas) s.points.forEach((_, k) => segment(s, k, g, AI_INK, "#2c1f18"));
        g.restore();
      });
      return c.toDataURL("image/jpeg", .9);
    },
  };
}
