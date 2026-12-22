// Nói chuyện với AI theo tình huống của bài: nói (mic của trình duyệt) hoặc gõ, AI đáp lại, sửa câu sai, cuối cuộc có tổng kết. Không lưu ở đâu, rời trang là mất.
import { callAI } from "./account.js";
import { btn, el } from "./board.js";
import { playBtn } from "./write.js";

const MIC_ERRORS = {
  "not-allowed": "Web chưa được dùng mic. Hãy mở quyền mic cho web này trong cài đặt trình duyệt, hoặc gõ chữ.",
  "no-speech": "Chưa nghe thấy gì. Bấm mic rồi nói lại nhé.",
  "audio-capture": "Không tìm thấy mic trên máy này. Bạn gõ chữ nhé.",
};
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const zh = (hanzi, speak) => el("p", { className: "zh" }, el("span", { className: "hz", lang: "zh", textContent: hanzi }), playBtn(hanzi, speak));
const pinyin = x => el("span", { className: "py", textContent: x.pinyin });
// Câu nên nói và lý do, dùng ngay dưới câu sai và trong phần tổng kết.
const fixBox = (fix, speak) => el("div", { className: "talk-fix" }, el("strong", { textContent: "Nên nói:" }), zh(fix.hanzi, speak), pinyin(fix), el("p", { textContent: fix.why }));

export function startTalk(root, { talk, words, speak, hush }) {
  const Speech = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition;

  function intro() {
    root.replaceChildren(el("section", { className: "card write talk" }, el("h2", { textContent: talk.title }), el("p", { textContent: talk.task }),
      el("p", { className: "note", textContent: Speech
        ? "Trả lời bằng cách bấm mic rồi nói, hoặc gõ chữ. Khi dùng mic, trình duyệt có thể gửi tiếng nói tới dịch vụ của hãng làm trình duyệt để đổi thành chữ."
        : "Trình duyệt này không đổi được giọng nói thành chữ nên bạn gõ nhé. Muốn nói thì mở web bằng Chrome hoặc Safari." }),
      el("p", { className: "note", textContent: `Cả cuộc dùng ${talk.turns} lượt AI.` }),
      el("div", { className: "write-foot" }, btn("Bắt đầu", chat, "btn"))));
  }

  function chat() {
    const history = [], said = []; // said: { text, fix } từng câu của người học, để tổng kết
    let ideas = talk.ideas, busy = false, rec = null;
    const log = el("div", { className: "talk-log", role: "log" }), note = el("p", { className: "chat-note", role: "status" }), hints = el("div", { className: "talk-ideas" });
    const input = el("textarea", { rows: 2, maxLength: 200, lang: "zh", ariaLabel: "Câu trả lời của bạn", placeholder: "Trả lời bằng tiếng Trung" });
    const send = el("button", { className: "btn", textContent: "Gửi" }), mic = el("button", { type: "button", className: "mic", ariaLabel: "Nói", innerHTML: icon("mic"), onclick: listen });
    const hint = btn("Gợi ý", () => hints.children.length ? hints.replaceChildren() : showIdeas()), end = btn("Kết thúc", finish);
    const form = el("form", { className: "talk-form", onsubmit: e => { e.preventDefault(); reply(); } }, hints, note,
      el("div", { className: "chat-row" }, ...(Speech ? [mic] : []), input, send), el("div", { className: "write-foot" }, hint, end));
    end.hidden = true;
    input.addEventListener("keydown", e => { // đang gõ pinyin thì Enter là để chọn chữ; trên điện thoại Enter xuống dòng
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !matchMedia("(pointer: coarse)").matches) { e.preventDefault(); reply(); }
    });
    const bubble = (cls, ...kids) => { const b = el("div", { className: `msg ${cls}` }, ...kids); log.append(b); return b; };
    const showForm = () => form.scrollIntoView({ block: "nearest" });

    function partner(x) { // câu của AI: nghe trước, bí thì mở pinyin và nghĩa
      history.push({ role: "assistant", text: x.hanzi });
      bubble("theirs", zh(x.hanzi, speak), el("details", {}, el("summary", { textContent: "Pinyin và nghĩa" }), pinyin(x), el("p", { textContent: x.meaning })));
      speak(x.hanzi);
    }
    function showIdeas() {
      hints.replaceChildren(...ideas.map(x => el("div", {}, zh(x.hanzi, speak), pinyin(x), el("p", { textContent: x.meaning }))));
      showForm();
    }
    function listen() {
      if (rec) return rec.stop();
      hush(); // không để mic nghe lẫn tiếng loa
      note.textContent = "Đang nghe, bạn nói đi…";
      mic.ariaPressed = "true";
      rec = new Speech();
      rec.lang = "zh-CN";
      rec.interimResults = true;
      rec.onresult = e => { input.value = [...e.results].map(r => r[0].transcript).join("").slice(0, 200); };
      rec.onerror = e => { if (e.error !== "aborted") note.textContent = MIC_ERRORS[e.error] ?? "Mic chưa nghe được. Bạn thử lại hoặc gõ chữ nhé."; };
      rec.onend = () => {
        rec = null;
        mic.ariaPressed = "false";
        if (note.textContent.startsWith("Đang nghe")) note.textContent = input.value ? "Xem lại câu rồi bấm Gửi. Máy nghe nhầm thì sửa hoặc nói lại." : "";
      };
      rec.start();
      addEventListener("hashchange", () => rec?.abort(), { once: true }); // rời trang thì tắt mic
    }
    async function reply() {
      const text = input.value.trim();
      if (busy || !text) return;
      rec?.abort();
      busy = send.disabled = mic.disabled = end.disabled = true;
      note.textContent = "";
      const mine = bubble("mine", el("p", { lang: "zh", textContent: text })), wait = bubble("wait", "Đang trả lời…");
      input.value = "";
      hints.replaceChildren();
      showForm();
      const last = said.length + 1 >= talk.turns;
      const res = await callAI({ talk: { scene: talk.scene, words, messages: [...history, { role: "user", text }], last } });
      if (!log.isConnected) return; // đã sang trang khác
      busy = send.disabled = mic.disabled = end.disabled = false;
      wait.remove();
      if (res.error) { // trả lại câu để bấm gửi lại, không phải nói lại
        mine.remove();
        if (!input.value) input.value = text;
        note.textContent = res.error;
        return showForm();
      }
      history.push({ role: "user", text });
      said.push({ text, fix: res.fix });
      if (res.fix) log.append(fixBox(res.fix, speak));
      partner(res);
      if (last) return finish();
      ideas = res.ideas;
      hint.hidden = !ideas.length;
      end.hidden = false;
      note.textContent = `Bạn đã nói ${said.length}/${talk.turns} câu. Còn ${res.left} lượt AI hôm nay. AI có thể sai.`;
      showForm();
    }
    function finish() {
      rec?.abort();
      const wrong = said.filter(x => x.fix);
      const sum = el("div", { className: "talk-sum" }, el("h2", { textContent: "Tổng kết", tabIndex: -1 }),
        el("p", { textContent: wrong.length ? `${said.length - wrong.length}/${said.length} câu đúng. Các câu cần sửa, bấm loa nghe rồi nói lại:` : `${said.length}/${said.length} câu đúng. Giỏi lắm!` }),
        ...wrong.map(x => el("div", {}, el("p", { className: "talk-said", lang: "zh", textContent: x.text }), fixBox(x.fix, speak))),
        el("div", { className: "write-foot" }, btn("Luyện lại", chat, "btn")));
      form.replaceWith(sum);
      sum.firstChild.focus({ preventScroll: true });
      sum.scrollIntoView({ block: "nearest" });
    }

    root.replaceChildren(el("section", { className: "card write talk" }, el("h2", { textContent: talk.title }), el("p", { textContent: talk.task }), log, form));
    partner(talk.open);
    showForm();
  }
  intro();
}
