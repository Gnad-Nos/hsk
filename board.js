// Ô tập viết để vẽ chữ Hán bằng chuột, ngón tay hoặc bút; dùng ở Luyện viết và Từ của tôi.
const SIZE = 320, INK = 15; // cạnh ô và độ dày nét, tính theo điểm ảnh của canvas

export const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
export const btn = (text, onclick, className = "soft") => el("button", { type: "button", className, textContent: text, onclick });

// n ô trống; ghost: các chữ mẫu in mờ bên dưới để viết theo.
export function createBoard(n, ghost = []) {
  let strokes = [], locked = false;
  const canvases = [], boxes = [], pads = el("div", { className: "pads" });

  function segment({ canvas, points }, i) {
    const g = canvas.getContext("2d"), [x, y] = points[i], [px, py] = points[i - 1] ?? points[i];
    Object.assign(g, { lineWidth: INK, lineCap: "round", lineJoin: "round", strokeStyle: "#2c1f18" });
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
    const box = el("div", { className: "pad" }, ...(ghost[i] ? [el("span", { className: "ghost", lang: "zh", textContent: ghost[i], ariaHidden: "true" })] : []), canvas);
    canvases.push(canvas); boxes.push(box); pads.append(box);
  }
  function drop() {
    const canvas = canvases.pop();
    boxes.pop().remove();
    strokes = strokes.filter(s => s.canvas !== canvas);
  }
  for (let i = 0; i < n; i++) add();

  return {
    boxes, pads, add, drop,
    tools: el("div", { className: "write-tools" },
      btn("Xóa nét cuối", () => { if (!locked) { strokes.pop(); redraw(); } }),
      btn("Viết lại", () => { if (!locked) { strokes = []; redraw(); } })),
    lock() { locked = true; },
    unlock() { locked = false; },
    missing: () => canvases.some(c => !strokes.some(s => s.canvas === c)), // còn ô chưa viết
    // Ghép các ô thành một ảnh, không có đường kẻ chéo để AI không nhầm thành nét chữ.
    picture() {
      const gap = 24, c = el("canvas", { width: canvases.length * (SIZE + gap) + gap, height: SIZE + gap * 2 }), g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
      g.strokeStyle = "#c9c9c9"; g.lineWidth = 2;
      canvases.forEach((p, i) => { const x = gap + i * (SIZE + gap); g.strokeRect(x, gap, SIZE, SIZE); g.drawImage(p, x, gap); });
      return c.toDataURL("image/jpeg", .9);
    },
  };
}
