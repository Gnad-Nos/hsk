// Từ của tôi: nhập nghĩa, vẽ chữ, AI đọc chữ rồi so với nghĩa và cho pinyin; người học đồng ý thì mới lưu.
import { callAI, myWords } from "./account.js";
import { btn, createBoard, el } from "./board.js";
import { modelRow, playBtn } from "./write.js";

const HAN = /[㐀-鿿]/, MAX = 5;
// Bỏ dấu để tìm: gõ "qua tao" vẫn ra "quả táo", "pingguo" vẫn ra "píngguǒ".
export const plain = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/đ/g, "d").trim();

// lessonOf(hz): tên bài đã có từ này, để không thêm trùng.
export function startMyWords(root, { speak, lessonOf, practiceUrl }) {
  const list = el("section", { className: "card block" }), form = el("section", { className: "card write" });
  root.replaceChildren(form, list);

  function showForm(message = "") {
    let board = createBoard(1), busy = false;
    const meaning = el("input", { id: "new-meaning", type: "text", maxLength: 100, autocomplete: "off", placeholder: "Ví dụ: quả táo" });
    const note = el("p", { className: "write-note", textContent: message }), result = el("div", { className: "write-result" });
    note.setAttribute("role", "status");
    const fewer = btn("Bớt ô", () => { if (!busy && board.boxes.length > 1) { board.drop(); size(); } });
    const more = btn("Thêm ô", () => { if (!busy && board.boxes.length < MAX) { board.add(); size(); } });
    const size = () => { fewer.disabled = board.boxes.length === 1; more.disabled = board.boxes.length === MAX; };
    const check = btn("Kiểm tra", submit, "btn");
    const foot = el("div", { className: "write-foot" }, check);
    size();
    board.tools.append(more, fewer);

    async function submit() {
      const text = meaning.value.trim();
      if (busy) return;
      if (!text) { note.textContent = "Hãy nhập nghĩa tiếng Việt trước."; meaning.focus(); return; }
      if (HAN.test(text)) { note.textContent = "Nghĩa chỉ ghi bằng tiếng Việt, không có chữ Hán, để lúc ôn không bị lộ đáp án."; meaning.focus(); return; }
      if (board.missing()) { note.textContent = board.boxes.length > 1 ? "Hãy viết đủ các ô, hoặc bấm Bớt ô." : "Bạn chưa vẽ chữ nào."; return; }
      busy = check.disabled = true;
      board.lock();
      result.replaceChildren();
      note.textContent = "AI đang đọc chữ và tra nghĩa…";
      const res = await callAI({ drawing: await board.picture(), count: board.boxes.length, meaning: text });
      if (!form.isConnected) return; // đã sang trang khác trong lúc chờ
      busy = check.disabled = false;
      board.unlock();
      note.textContent = res.error ?? `Còn ${res.left} lượt AI hôm nay. AI có thể sai.`;
      if (!res.error) offer(res, text);
    }

    function offer({ text: read, word, match, suggest }, typed) {
      const known = hz => lessonOf(hz) || myWords.list()?.some(w => w[0] === hz);
      const say = (t, cls) => el("p", { className: `verdict ${cls}`, textContent: t });
      if (match) {
        result.replaceChildren(say(`Đúng rồi, ${word.hanzi} là "${typed}".${known(word.hanzi) ? "" : " Thêm từ này để luyện viết?"}`, "good"), choice({ ...word, meaning: typed }, "btn"));
      } else {
        const why = word ? `AI đọc ra ${word.hanzi}, nghĩa là "${word.meaning}", không khớp với "${typed}".`
          : HAN.test(read) && !/[?？]/.test(read) ? `AI đọc ra ${read}, không phải một từ có thật.` : "AI chưa đọc được chữ này. Hãy viết rõ hơn rồi thử lại.";
        result.replaceChildren(say(why, "wrong"), ...(suggest.length ? [el("p", { textContent: `Từ đúng với nghĩa "${typed}":` }), ...suggest.map(w => choice(w, "btn"))] : []),
          ...(word ? [el("p", { textContent: "Hoặc giữ từ bạn đã viết, với nghĩa đúng của nó:" }), choice(word, "soft")] : []));
      }
      if ([match && word, ...suggest, word].some(w => w && !known(w.hanzi))) result.append(btn("Không thêm", () => { result.replaceChildren(); note.textContent = ""; }));
      result.scrollIntoView({ block: "nearest" });
    }
    // Một từ để người học quyết định có thêm hay không.
    function choice(word, cls) {
      const lesson = lessonOf(word.hanzi), had = myWords.list()?.some(w => w[0] === word.hanzi);
      const row = el("div", { className: "offer" }, modelRow(word.hanzi, word.pinyin, speak), el("p", { textContent: word.meaning }));
      if (lesson || had) row.append(el("p", { className: "note", textContent: had ? "Bạn đã thêm từ này rồi." : `Từ này đã có ở ${lesson}, bạn luyện ở tab Luyện viết của bài đó.` }));
      else {
        const add = btn(`Thêm ${word.hanzi}`, async () => {
          add.disabled = true;
          if (await myWords.add(word)) { showForm(`Đã thêm ${word.hanzi}. Bạn có thể thêm từ khác hoặc luyện viết ngay.`); find = ""; shown = PAGE; showList(); }
          else { add.disabled = false; note.textContent = "Chưa lưu được. Hãy kiểm tra mạng rồi thử lại."; }
        }, cls);
        row.append(add);
      }
      return row;
    }

    form.replaceChildren(el("h2", { textContent: "Thêm từ mới" }),
      el("label", { htmlFor: "new-meaning", textContent: "Nghĩa tiếng Việt" }), meaning,
      el("p", { className: "field-name", textContent: "Vẽ chữ Hán, mỗi chữ một ô" }), board.pads, board.tools, foot, note, result);
  }

  // Từ mới thêm nằm trên cùng; hiện từng đợt 20 từ, có ô tìm khi danh sách dài.
  const PAGE = 20;
  let shown = PAGE, find = "";
  function showList() {
    const words = myWords.list();
    list.replaceChildren(el("h2", { textContent: words?.length ? `Từ đã thêm (${words.length})` : "Từ đã thêm" }));
    if (!words) return list.append(el("p", { textContent: "Chưa tải được danh sách. Hãy tải lại trang." }));
    if (!words.length) return list.append(el("p", { className: "note", textContent: "Chưa có từ nào. Từ bạn thêm sẽ hiện ở đây và được nhắc lại như từ trong bài." }));
    const long = words.length > PAGE, rows = el("ul", { className: "people my-words" }), count = el("p", { className: "note" });
    if (!long) find = "";
    count.setAttribute("role", "status");
    const more = btn("", () => { shown += PAGE; fill(); });
    const search = el("input", { type: "search", value: find, placeholder: "Tìm theo nghĩa, pinyin hoặc chữ Hán", ariaLabel: "Tìm trong từ đã thêm", oninput: () => { find = search.value; shown = PAGE; fill(); } });
    const fill = () => {
      const key = plain(find), hits = [...words].reverse().filter(w => !key || w[0].includes(find.trim()) || plain(w[1]).includes(key) || plain(w[3]).includes(key));
      rows.replaceChildren(...hits.slice(0, shown).map(row));
      more.hidden = hits.length <= shown;
      more.textContent = `Xem thêm ${Math.min(PAGE, hits.length - shown)} từ`;
      count.textContent = !key ? "" : hits.length ? `Tìm thấy ${hits.length} từ.` : "Không có từ nào khớp.";
    };
    list.append(el("a", { className: "btn", href: practiceUrl, textContent: "Luyện viết ngay" }), ...(long ? [search] : []), count, rows, more);
    fill();
  }
  function row(w) {
    const del = btn("Xóa", async () => {
      if (!confirm(`Xóa ${w[0]} khỏi Từ của tôi?`)) return;
      del.disabled = true;
      if (await myWords.remove(w[0])) showList(); else { del.disabled = false; del.textContent = "Thử lại"; }
    });
    del.setAttribute("aria-label", `Xóa ${w[0]}`);
    return el("li", {}, el("span", {}, el("span", { className: "hz", lang: "zh", textContent: w[0] }), ` ${w[1]} `, el("small", { textContent: w[3] })), playBtn(w[0], speak), del);
  }
  showForm();
  showList();
}
