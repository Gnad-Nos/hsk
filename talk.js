// Luyện nói với AI theo tình huống của bài: nói (mic của trình duyệt) hoặc gõ, AI đáp lại, sửa câu sai, cuối cuộc có tổng kết. Không lưu ở đâu, rời trang là mất.
import { callAI } from "./account.js";
import { btn, el } from "./board.js";
import { playBtn } from "./write.js";

const MIC_ERRORS = {
  "not-allowed": "Web chưa được dùng mic. Hãy mở quyền mic cho web này trong cài đặt trình duyệt.",
  "no-speech": "Chưa nghe thấy gì. Bấm mic rồi nói lại nhé.",
  "audio-capture": "Không tìm thấy mic trên máy này. Bạn gõ chữ nhé.",
};
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const zh = (hanzi, speak) => el("p", { className: "zh" }, el("span", { className: "hz", lang: "zh", textContent: hanzi }), playBtn(hanzi, speak));
const pinyin = x => el("span", { className: "py", textContent: x.pinyin });
const face = talk => el("span", { className: "talk-face", ariaHidden: "true", textContent: talk.face });
// Câu nên nói và lý do, dùng ngay dưới câu sai và trong phần tổng kết.
const fixBox = (fix, speak) => el("div", { className: "talk-fix" }, el("strong", { textContent: "Nên nói" }), zh(fix.hanzi, speak), pinyin(fix), el("p", { textContent: fix.why }));

// Trình duyệt trong Zalo, Facebook thường không đổi được giọng nói thành chữ, có khi vẫn báo là có: hiện khi không có mic hoặc mic lỗi.
function openElsewhere() {
  const url = el("input", { readOnly: true, value: location.href, ariaLabel: "Địa chỉ của bài này", onfocus: () => url.select() });
  const copy = btn("Chép địa chỉ", async () => {
    try { await navigator.clipboard.writeText(url.value); copy.textContent = "Đã chép"; }
    catch { url.focus(); copy.textContent = "Chạm giữ ô để chép"; } // có app không cho web chép
  });
  return el("div", { className: "talk-open" }, el("strong", { textContent: "Muốn nói thì mở web bằng Chrome hoặc Safari" }),
    el("p", { textContent: "Đang ở trong Zalo, Facebook: bấm ⋯ hoặc ⋮ ở góc màn hình, chọn Mở bằng trình duyệt." }),
    el("p", { textContent: "Hoặc chép địa chỉ này, dán vào Safari (iPhone, iPad) hay Chrome (máy khác):" }),
    el("div", {}, url, copy), el("p", { textContent: "Sang đó bạn đăng nhập lại một lần. Ở đây vẫn gõ chữ được." }));
}

// dict: các từ [chữ Hán, pinyin] để ghi pinyin cho câu máy vừa nghe
export function startTalk(root, { talk, words, dict, speak, hush, onDone }) {
  const Speech = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition;

  function intro() {
    root.replaceChildren(el("section", { className: "card talk talk-intro" }, face(talk), el("h2", { textContent: talk.title }),
      el("p", {}, "Bạn sẽ nói chuyện với ", el("strong", { textContent: talk.who }), `. ${talk.task}`),
      btn("Bắt đầu", chat, "btn"),
      el("p", { className: "note", textContent: `${talk.turns} câu trả lời, mỗi câu dùng 1 lượt AI. ` + (Speech
        ? "Khi dùng mic, trình duyệt có thể gửi tiếng nói tới dịch vụ của hãng làm trình duyệt để đổi thành chữ."
        : "Trình duyệt này không đổi được giọng nói thành chữ.") }), ...(Speech ? [] : [openElsewhere()])));
  }

  function chat() {
    const history = [], said = []; // said: { text, fix } từng câu của người học, để tổng kết
    let ideas = talk.ideas, busy = false, rec = null, silent = 0; // silent: số lần liền mic mở mà không nghe thấy gì
    const reading = import("./pinyin.js").catch(() => null); // mất mạng thì thôi pinyin, vẫn nói được
    const steps = el("span", { className: "steps", ariaHidden: "true" }), count = el("span", { className: "talk-count" }), end = btn("Kết thúc", finish);
    const log = el("div", { className: "talk-log", role: "log", tabIndex: 0, ariaLabel: "Cuộc trò chuyện" }, el("p", { className: "talk-task", textContent: `Nhiệm vụ: ${talk.task}` }));
    const note = el("p", { className: "talk-note", role: "status" }), hints = el("div", { className: "talk-ideas" });
    const input = el("textarea", { rows: 1, maxLength: 200, lang: "zh", ariaLabel: "Câu trả lời của bạn", placeholder: Speech ? "Nói hoặc gõ…" : "Gõ câu trả lời…" });
    const send = el("button", { className: "talk-send", ariaLabel: "Gửi", innerHTML: icon("next") });
    const mic = el("button", { type: "button", className: "mic", ariaLabel: "Bấm để nói", innerHTML: icon("mic"), onclick: listen });
    const hint = el("button", { type: "button", className: "talk-hint", innerHTML: `${icon("bulb")}Gợi ý câu trả lời`, onclick: () => showIdeas(!hints.children.length) });
    const heard = el("p", { className: "py talk-heard" }), help = el("div", { className: "talk-help" }), ok = el("button", { className: "btn", textContent: "Gửi" });
    const review = el("div", { className: "talk-review", hidden: true }, btn("Nói lại", listen), ok); // hiện sau khi nghe xong, thay cho mic và nút gửi nhỏ
    const form = el("form", { className: "talk-form", onsubmit: e => { e.preventDefault(); reply(); } }, hint, hints,
      el("div", { className: "talk-row" }, ...(Speech ? [mic] : []), el("div", { className: "talk-field" }, input, send)), heard, review, note);
    end.hidden = true;
    const fit = () => { input.style.height = "auto"; input.style.height = `${input.scrollHeight}px`; }; // ô gõ cao theo số dòng
    const setText = t => { input.value = t; fit(); };
    async function showHeard(on) {
      review.hidden = !on;
      mic.hidden = send.hidden = on;
      heard.textContent = "";
      const py = on && await reading;
      if (py && !review.hidden) heard.textContent = py.toPinyin(input.value, dict);
      if (on) toEnd(); // phần dưới cao lên, đừng che câu AI vừa hỏi
    }
    input.addEventListener("input", () => { // sửa tay thì pinyin đổi theo, xóa hết thì hiện lại mic
      fit();
      if (review.hidden) return;
      const left = !!input.value.trim();
      if (!left) note.textContent = "";
      showHeard(left);
    });
    input.addEventListener("keydown", e => { // đang gõ pinyin thì Enter là để chọn chữ; trên điện thoại Enter xuống dòng
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !matchMedia("(pointer: coarse)").matches) { e.preventDefault(); reply(); }
    });
    const add = (cls, ...kids) => { const row = el("div", { className: cls }, ...kids); log.append(row); toEnd(); return row; };
    const toEnd = () => { log.scrollTop = log.scrollHeight; };
    function paintCount() {
      count.textContent = `${said.length}/${talk.turns} câu`;
      steps.replaceChildren(...Array.from({ length: talk.turns }, (_, i) => { const s = el("i"); s.style.setProperty("--p", +(i < said.length)); return s; }));
    }
    function partner(x) { // câu của AI: nghe trước, bí thì mở pinyin và nghĩa
      history.push({ role: "assistant", text: x.hanzi });
      const more = el("details", { ontoggle: () => more.open && more.scrollIntoView({ block: "nearest" }) }, el("summary", { textContent: "Pinyin và nghĩa" }), pinyin(x), el("p", { textContent: x.meaning }));
      add("talk-theirs", face(talk), el("div", { className: "talk-say" }, zh(x.hanzi, speak), more));
      speak(x.hanzi);
    }
    function showIdeas(on) {
      hints.replaceChildren(...(on ? ideas : []).map(x => el("div", {}, zh(x.hanzi, speak), pinyin(x), el("p", { textContent: x.meaning }))));
      hint.setAttribute("aria-expanded", on);
      toEnd();
    }
    function listen() {
      if (rec) return rec.stop();
      hush(); // không để mic nghe lẫn tiếng loa
      setText("");
      showHeard(false);
      help.remove();
      note.textContent = "Đang nghe, bạn nói đi…";
      mic.ariaPressed = "true";
      mic.focus({ preventScroll: true }); // bấm từ nút Nói lại thì nút đó vừa ẩn
      let failed = "";
      const broken = () => { help.replaceChildren(openElsewhere()); log.append(help); log.scrollTop = help.offsetTop - 12; };
      const slow = setTimeout(() => { note.textContent = "Mic chưa mở được. Trình duyệt hỏi quyền dùng mic thì bấm Cho phép."; broken(); }, 8000); // có app không mở mic mà cũng không báo lỗi; đang đợi cho phép mic thì hướng dẫn tự ẩn khi mic mở
      rec = new Speech();
      rec.lang = "zh-CN";
      rec.interimResults = true;
      rec.onstart = () => { clearTimeout(slow); help.remove(); note.textContent = "Đang nghe, bạn nói đi…"; };
      rec.onresult = e => setText([...e.results].map(r => r[0].transcript).join("").slice(0, 200));
      rec.onerror = e => { failed = e.error; };
      rec.onend = () => {
        clearTimeout(slow);
        rec = null;
        mic.ariaPressed = "false";
        if (failed === "aborted") return;
        if (input.value.trim()) {
          silent = 0;
          note.textContent = "Đúng câu bạn nói thì bấm Gửi. Máy nghe nhầm thì nói lại, hoặc bấm vào câu để sửa.";
          showHeard(true);
          return ok.focus({ preventScroll: true });
        }
        failed ||= "no-speech";
        note.textContent = MIC_ERRORS[failed] ?? "Mic không chạy được ở đây.";
        if (failed === "no-speech" ? ++silent > 1 : failed !== "audio-capture") broken();
      };
      try { rec.start(); } catch { failed = "start"; rec.onend(); }
      addEventListener("hashchange", () => rec?.abort(), { once: true }); // rời trang thì tắt mic
    }
    async function reply() {
      const text = input.value.trim();
      if (busy || !text) return;
      rec?.abort();
      busy = send.disabled = mic.disabled = end.disabled = true;
      note.textContent = "";
      setText("");
      showHeard(false);
      showIdeas(false);
      const mine = add("talk-mine", el("p", { lang: "zh", textContent: text }));
      const wait = add("talk-theirs", face(talk), el("div", { className: "talk-say talk-wait" }, el("span", { className: "sr", textContent: "Đang trả lời…" }), el("i"), el("i"), el("i")));
      const last = said.length + 1 >= talk.turns;
      const res = await callAI({ talk: { scene: talk.scene, words, messages: [...history, { role: "user", text }], last } });
      if (!log.isConnected) return; // đã sang trang khác
      busy = send.disabled = mic.disabled = end.disabled = false;
      wait.remove();
      if (res.error) { // trả lại câu để bấm gửi lại, không phải nói lại
        mine.remove();
        if (!input.value) setText(text);
        note.textContent = res.error;
        return toEnd();
      }
      history.push({ role: "user", text });
      said.push({ text, fix: res.fix });
      paintCount();
      log.append(res.fix ? fixBox(res.fix, speak) : el("p", { className: "talk-ok", textContent: "✓ Câu đúng" }));
      ideas = res.ideas;
      hint.hidden = !ideas.length;
      end.hidden = false;
      note.textContent = `Còn ${res.left} lượt AI hôm nay. AI có thể sai.`; // trước partner: dòng này làm khung tin nhắn thấp đi, cuộn sau cùng mới tới đáy
      partner(res);
      if (last) finish();
    }
    function finish() {
      rec?.abort();
      onDone();
      const wrong = said.filter(x => x.fix);
      const sum = el("div", { className: "talk-sum" }, el("h3", { textContent: "Tổng kết", tabIndex: -1 }),
        el("p", { className: "talk-score" }, el("strong", { textContent: `${said.length - wrong.length}/${said.length}` }), " câu đúng"),
        el("p", { textContent: wrong.length ? "Nghe lại các câu cần sửa rồi nói theo:" : "Giỏi lắm! Không có câu nào cần sửa." }),
        ...wrong.map(x => el("div", { className: "talk-pair" }, el("p", {}, "Bạn nói: ", el("span", { className: "hz", lang: "zh", textContent: x.text })), fixBox(x.fix, speak))));
      log.append(sum);
      end.hidden = true;
      form.replaceWith(el("div", { className: "talk-form" }, btn("Luyện lại", chat, "btn")));
      sum.firstChild.focus({ preventScroll: true });
      log.scrollTop = sum.offsetTop - 12;
    }

    const panel = el("section", { className: "card talk talk-panel" }, el("header", {}, face(talk),
      el("div", { className: "talk-title" }, el("h2", { textContent: talk.title }), el("p", {}, `${talk.who} · `, count)), end, steps), log, form);
    root.replaceChildren(panel);
    paintCount();
    partner(talk.open);
    (Speech ? mic : input).focus({ preventScroll: true });
    panel.scrollIntoView({ block: matchMedia("(max-width: 640px)").matches ? "start" : "nearest" }); // điện thoại: cả khung vừa một màn hình
  }
  intro();
}
