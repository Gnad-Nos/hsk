import { LESSONS, POS, POS_SHORT } from "./data.js";
import { EXERCISES } from "./exercises.js";
import { buildItem, gradeItem, picked, pyFile, stripTone } from "./quiz.js";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const hzWrap = s => esc(s).replace(/([㐀-鿿]+)/g, '<span class="hz">$1</span>');

function vocabTable(words) {
  const rows = words.map((w, i) => `<tr>
      <td class="num">${i + 1}</td>
      <td class="hanzi hz">${esc(w[0])}</td>
      <td class="py">${esc(w[1])}</td>
      <td class="c-pos"><span class="pos ${w[2]}">${POS_SHORT[w[2]]}</span></td>
      <td class="mean">${esc(w[3])}${w[4] ? `<span class="tag">${esc(w[4])}</span>` : ""}</td>
      <td class="say"><button title="Nghe" data-say="${esc(w[0])}">🔊</button></td></tr>`).join("");
  return `<h3>Từ vựng · 生词</h3><div class="tbl-wrap"><table>
    <thead><tr><th class="c-num">#</th><th>Chữ Hán</th><th>Pinyin</th><th class="c-pos">Từ loại</th><th>Nghĩa</th><th></th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}
function plainTable(t) {
  const body = t.rows.map(r => `<tr>${r.map(c => `<td>${hzWrap(c)}</td>`).join("")}</tr>`).join("");
  return `<h3>${esc(t.title)}</h3><div class="tbl-wrap"><table>
    <thead><tr>${t.head.map(h => `<th>${hzWrap(h)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`;
}

const vocabView = L => `
    ${L.note ? `<p class="note" style="padding-top:12px">${esc(L.note)}</p>` : ""}
    ${L.words ? vocabTable(L.words) : ""}
    ${L.chips ? `<h3>${esc(L.chips.title)}</h3><div class="chips">${L.chips.items.map(c => `<span class="chip">${hzWrap(c)}</span>`).join("")}</div>` : ""}
    ${(L.grids || []).map(g => `<h3>${esc(g.title)}</h3><div class="grid">${g.rows.map(r =>
        `<div class="row">${r.map(c => `<button class="cell" data-py="${esc(c)}" title="Nghe">${esc(c.replace(/\|/g, ""))}</button>`).join("")}</div>`).join("")}</div>`).join("")}
    ${(L.tables || []).map(plainTable).join("")}`;

// ---- Bài tập ----
let quizzes = []; // các bài tập đang hiện: { ex, items, results }
const scoreKey = (id, i) => `hsk1:${id}:${i}`;
function bestScore(id, i) { try { return localStorage.getItem(scoreKey(id, i)); } catch { return null; } }
function saveScore(id, i, n) { try { if (n > +bestScore(id, i)) localStorage.setItem(scoreKey(id, i), n); } catch { /* chế độ riêng tư */ } }
const newQuiz = ex => ({ ex, items: ex.items.map(raw => buildItem(raw, ex)), results: null });

function itemHTML(q, qi, ii) {
  const it = q.items[ii], res = q.results?.[ii];
  let bi = -1;
  const line = it.parts.map(p => {
    if (typeof p === "string") return hzWrap(p).replace(/\n/g, "<br>");
    bi++;
    const val = picked(p) || (q.ex.tones ? stripTone(p.ans[0]) : "");
    const cls = res ? (res[bi] ? "ok" : "bad") : it.active === bi ? "active" : "";
    const label = `Chỗ trống ${bi + 1}${val ? ": " + val : ""}${res ? (res[bi] ? ", đúng" : ", sai") : ""}`;
    return `<button class="blank ${cls}${p.pick === null ? " empty" : ""}" data-blank="${bi}" aria-label="${esc(label)}"${res ? " disabled" : ""}>${hzWrap(val) || "&nbsp;"}${res ? (res[bi] ? " ✓" : " ✗") : ""}</button>`;
  }).join("");
  const b = it.blanks[it.active];
  const used = it.once ? it.blanks.map(x => x.pick) : [];
  const opts = res ? "" : `<div class="opts">${b.opts.map((o, oi) =>
    `<button class="opt" data-opt="${oi}" aria-pressed="${b.pick === oi}"${used.includes(oi) ? " disabled" : ""}>${hzWrap(o)}</button>`).join("")}
    ${it.once && used.some(x => x !== null) ? `<button class="undo" data-undo>↩ Xóa</button>` : ""}</div>`;
  const wrong = res?.includes(false);
  const answer = it.parts.map(p => typeof p === "string" ? p : p.ans[0]).join("").replace(/^[^\n]*\n/, m => q.ex.tones ? "" : m);
  return `${it.pic ? `<div class="pic">${esc(it.pic)}</div>` : ""}
    ${it.vi ? `<p class="vi">${esc(it.vi)}</p>` : ""}
    <div class="line">${it.py ? `<button class="play" data-py="${esc(it.py)}" aria-label="Nghe">🔊</button>` : ""}${it.say ? `<button class="play" data-say="${esc(it.say)}" aria-label="Nghe">🔊</button>` : ""}<div>${line}</div></div>${opts}
    ${wrong ? `<p class="answer">Đáp án: ${hzWrap(answer).replace(/\n/g, "<br>")}</p>` : ""}
    ${res && it.note ? `<p class="explain">${hzWrap(it.note)}</p>` : ""}`;
}
function footHTML(q) {
  if (q.results) {
    const ok = q.results.filter(r => r.every(Boolean)).length;
    return `<strong>Đúng ${ok}/${q.items.length} câu</strong><button class="btn" data-retry>Làm lại</button>`;
  }
  const left = q.items.flatMap(it => it.blanks).filter(b => b.pick === null).length;
  return `<button class="btn" data-check${left ? " disabled" : ""}>Kiểm tra${left ? ` (còn ${left} ô trống)` : ""}</button>`;
}
function quizHTML(q, qi, id) {
  const best = bestScore(id, qi);
  return `<div class="quiz" data-quiz="${qi}">
    <h3>${qi + 1}. ${hzWrap(q.ex.title)}${best !== null ? `<span class="best">Tốt nhất ${esc(best)}/${q.items.length}</span>` : ""}</h3>
    ${q.ex.hint ? `<p class="note">${esc(q.ex.hint)}</p>` : ""}
    <ol>${q.items.map((_, ii) => `<li data-item="${ii}">${itemHTML(q, qi, ii)}</li>`).join("")}</ol>
    <div class="foot" aria-live="polite">${footHTML(q)}</div></div>`;
}

function onQuizClick(e) {
  const box = e.target.closest("[data-quiz]"), btn = e.target.closest("button");
  if (!box || !btn) return;
  const qi = +box.dataset.quiz, q = quizzes[qi], { id } = route();
  if ("retry" in btn.dataset || "check" in btn.dataset) {
    if ("retry" in btn.dataset) quizzes[qi] = newQuiz(q.ex);
    else {
      q.results = q.items.map(gradeItem);
      saveScore(id, qi, q.results.filter(r => r.every(Boolean)).length);
    }
    box.outerHTML = quizHTML(quizzes[qi], qi, id);
    const now = document.querySelector(`[data-quiz="${qi}"]`);
    if ("retry" in btn.dataset) now.scrollIntoView();
    else now.querySelector("[data-retry]").focus({ preventScroll: true });
    return;
  }
  const li = btn.closest("[data-item]");
  if (!li) return;
  const it = q.items[+li.dataset.item], d = btn.dataset;
  if (d.blank) {
    it.active = +d.blank;
    if (it.once) it.blanks[it.active].pick = null;
  } else if (d.opt) {
    it.blanks[it.active].pick = +d.opt;
    const next = it.blanks.findIndex(b => b.pick === null);
    if (next >= 0) it.active = next;
  } else if ("undo" in d) {
    it.blanks.forEach(b => { b.pick = null; });
    it.active = 0;
  } else return;
  li.innerHTML = itemHTML(q, qi, +li.dataset.item);
  box.querySelector(".foot").innerHTML = footHTML(q);
  (li.querySelector(`[data-opt="${d.opt}"]:not(:disabled)`) ?? li.querySelector(".opt:not(:disabled)") ?? li.querySelector(".blank")).focus({ preventScroll: true });
}

// ---- Điều hướng: #bai3 = từ vựng, #bai3/bai-tap = bài tập ----
function route() {
  const [id, tab] = location.hash.slice(1).split("/");
  const L = LESSONS.find(x => x.id === id) ?? LESSONS[0];
  return { L, id: L.id, quiz: tab === "bai-tap" };
}
function render() {
  const { L, id, quiz } = route();
  if (audio) audio.pause();
  quizzes = quiz ? EXERCISES[id].map(newQuiz) : [];
  const cur = on => on ? ' aria-current="page"' : "";
  document.getElementById("lessons").innerHTML = LESSONS.map(x =>
    `<a href="#${x.id}${quiz ? "/bai-tap" : ""}"${cur(x === L)}>Bài ${x.n}</a>`).join("");
  document.getElementById("tools").hidden = quiz;
  document.getElementById("app").innerHTML = `
  <section class="lesson">
    <div class="lesson-head">
      <div class="badge">${L.n}</div>
      <div><h2 class="hz">第${"零一二三四五六七八九"[L.n]}课：${esc(L.title)}</h2><div class="sub">${esc(L.sub)}</div></div>
    </div>
    <div class="tabs"><a href="#${id}"${cur(!quiz)}>Từ vựng (${L.words.length})</a><a href="#${id}/bai-tap"${cur(quiz)}>Bài tập (${EXERCISES[id].length})</a></div>
    ${quiz ? quizzes.map((q, i) => quizHTML(q, i, id)).join("") : vocabView(L)}
  </section>`;
  scrollTo(0, 0);
}

document.getElementById("legend").innerHTML = Object.keys(POS).map(k => `<span class="pos ${k}">${POS[k]}</span>`).join("");

document.querySelectorAll("[data-hide]").forEach(b => b.addEventListener("click", () => {
  const on = b.getAttribute("aria-pressed") !== "true";
  b.setAttribute("aria-pressed", on);
  document.body.classList.toggle("hide-" + b.dataset.hide, on);
  document.querySelectorAll(".shown").forEach(td => td.classList.remove("shown"));
}));
document.addEventListener("click", e => {
  const td = e.target.closest("td.hanzi, td.py, td.mean");
  if (td) td.classList.toggle("shown");
  const say = e.target.closest("[data-say]");
  if (say) speak(say.dataset.say);
  const cell = e.target.closest("[data-py]");
  if (cell) speakPinyin(cell);
  onQuizClick(e);
});

// Ô pinyin: phát file ghi âm chuẩn cho từng âm tiết (ü → uu, thanh nhẹ → 5).
const PY_MP3 = "https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3/";
function speakPinyin(cell) {
  const files = cell.dataset.py.split("|").map(pyFile);
  document.querySelectorAll(".playing").forEach(c => c.classList.remove("playing"));
  cell.classList.add("playing");
  const play = i => {
    if (i >= files.length) return cell.classList.remove("playing");
    if (audio) audio.pause();
    audio = new Audio(files[i] === "xiang2" ? ttsUrl("详") : PY_MP3 + files[i] + ".mp3"); // kho mp3 thiếu xiáng
    audio.onended = () => play(i + 1);
    audio.play().catch(() => cell.classList.remove("playing"));
  };
  play(0);
}

// Giọng Google Translate (cần mạng); lỗi thì dùng giọng có sẵn của máy.
let audio;
const ttsUrl = text => "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&ttsspeed=0.8&q=" + encodeURIComponent(text);
function speak(text) {
  if (audio) audio.pause();
  audio = new Audio(ttsUrl(text));
  audio.play().catch(() => {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN"; u.rate = 0.8;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  });
}

addEventListener("hashchange", render);
render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
