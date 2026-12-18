// Khung hỏi AI, chỉ hiện khi đã đăng nhập và được mời. Cuộc trò chuyện không lưu ở đâu, tải lại trang là mất.
import { callAI } from "./account.js";
import { toJpeg } from "./image.js";

// Chỉ gửi phần cuối cuộc trò chuyện và ảnh mới nhất, khớp với giới hạn của máy chủ (8 tin, 8000 ký tự, 1 ảnh).
export function recent(history) {
  let size = 0;
  const last = history.findLastIndex(m => m.image), out = [];
  for (let i = history.length - 1; i >= 0 && out.length < 8; i--) {
    size += history[i].text.length;
    if (size > 8000) break;
    const { role, text, image } = history[i];
    out.unshift(i === last ? { role, text, image } : { role, text });
  }
  return out;
}

export function initChat() {
  const $ = id => document.getElementById(id);
  const panel = $("chat"), log = $("chat-log"), input = $("chat-text"), note = $("chat-note"), send = $("chat-send");
  let history = [], image = null, busy = false;

  const toggle = open => {
    panel.hidden = !open;
    $("chat-open").hidden = open;
    (open ? input : $("chat-open")).focus();
  };
  const setImage = url => {
    image = url;
    $("chat-preview").hidden = !url;
    if (url) $("chat-thumb").src = url; else $("chat-thumb").removeAttribute("src");
  };
  async function attach(file) {
    note.textContent = "";
    try { setImage(await toJpeg(file, 1300)); input.focus(); }
    catch { note.textContent = "Không đọc được ảnh này. Hãy thử ảnh PNG hoặc JPG."; }
  }
  function bubble(cls, text, pic) {
    const el = Object.assign(document.createElement("div"), { className: `msg ${cls}` });
    if (pic) el.append(Object.assign(new Image(), { src: pic, alt: "Ảnh bạn gửi" }));
    el.append(Object.assign(document.createElement("p"), { textContent: text }));
    log.append(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  async function ask() {
    const typed = input.value.trim(), pic = image;
    if (busy || (!typed && !pic)) return;
    const text = typed || "Giải thích giúp tôi nội dung trong ảnh này.";
    busy = send.disabled = true;
    note.textContent = "";
    $("chat-hello").hidden = true;
    const mine = bubble("mine", text, pic), wait = bubble("wait", "AI đang trả lời…");
    input.value = "";
    setImage(null);
    const turn = { role: "user", text, ...(pic && { image: pic }) };
    const res = await callAI({ messages: recent([...history, turn]) });
    wait.remove();
    if (res.error) { // trả lại câu hỏi để bấm gửi lại, không phải gõ lại
      mine.remove();
      if (!input.value) input.value = typed;
      if (!image) setImage(pic);
      note.textContent = res.error;
    } else {
      history.push(turn, { role: "assistant", text: res.text });
      const el = bubble("theirs", res.text);
      log.scrollTop = el.offsetTop - 12; // câu trả lời dài thì đọc từ đầu
      note.textContent = `Còn ${res.left} lượt hôm nay. AI có thể sai.`;
    }
    busy = send.disabled = false;
  }

  $("chat-open").addEventListener("click", () => toggle(true));
  $("chat-close").addEventListener("click", () => toggle(false));
  $("chat-form").addEventListener("submit", e => { e.preventDefault(); ask(); });
  $("chat-remove").addEventListener("click", () => { setImage(null); input.focus(); });
  $("chat-file").addEventListener("change", e => { if (e.target.files[0]) attach(e.target.files[0]); e.target.value = ""; });
  panel.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
  input.addEventListener("keydown", e => {
    // đang gõ dấu tiếng Việt hay pinyin thì Enter là để chọn chữ; trên điện thoại Enter xuống dòng
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !matchMedia("(pointer: coarse)").matches) { e.preventDefault(); ask(); }
  });
  // Kéo thả ảnh vào khung. Thả trượt ra ngoài khung thì chặn lại, để trình duyệt không mở ảnh đè lên trang web.
  const hasFile = e => e.dataTransfer?.types.includes("Files");
  document.addEventListener("dragover", e => {
    if (!hasFile(e)) return;
    e.preventDefault();
    const inside = !panel.hidden && panel.contains(e.target);
    e.dataTransfer.dropEffect = inside ? "copy" : "none";
    panel.classList.toggle("dragging", inside);
  });
  document.addEventListener("dragleave", e => { if (!e.relatedTarget || !panel.contains(e.relatedTarget)) panel.classList.remove("dragging"); });
  document.addEventListener("drop", e => {
    if (!hasFile(e)) return;
    e.preventDefault();
    panel.classList.remove("dragging");
    if (panel.hidden || !panel.contains(e.target)) return;
    const file = [...e.dataTransfer.files].find(f => f.type.startsWith("image/"));
    if (file) attach(file); else note.textContent = "Chỉ thả được ảnh, ví dụ PNG hoặc JPG.";
  });
  panel.addEventListener("paste", e => {
    const file = [...e.clipboardData.files].find(f => f.type.startsWith("image/"));
    if (file) { e.preventDefault(); attach(file); }
  });
}
