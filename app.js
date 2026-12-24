import { LEVELS } from "./levels.js";
import { TRACKS } from "./them/index.js";
import { store, initAccount, explain, people, me, AVATARS, paintAvatar, saveAvatar, myWords, checkingLogin, setPassword, reminder } from "./account.js";
import { startMyWords } from "./mywords.js";
import { toJpeg } from "./image.js";
import { initChat } from "./chat.js";
import { startWriting, paintCheck } from "./write.js";
import { startTalk } from "./talk.js";
import { startQuick, quickGet } from "./quick.js";
import { markAnswers, wrongCount, wrongExercises } from "./wrong.js";
import { doneToday, markToday, planToday } from "./today.js";
import { dueCount, parseCard, quickSession, srKey } from "./srs.js";
import { buildItem, drawExam, gradeItem, picked, pyFile, stripTone } from "./quiz.js";

const POS = { danh: "danh từ", dong: "động từ", tinh: "tính từ", dai: "đại từ", tro: "trợ từ", pho: "phó từ",
              luong: "lượng từ", lien: "liên từ", than: "thán từ", so: "số từ", sl: "số lượng từ", gioi: "giới từ" };
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const hzWrap = s => esc(s).replace(/([\u3400-\u9fff\u3001-\u3011\uff01-\uff5e]+)/g, '<span class="hz" lang="zh">$1</span>');
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

// Mỗi chữ Hán nằm trong một ô tập viết (田字格).
const hanziOf = s => s.match(/\p{Script=Han}/gu) ?? [];
const tiles = s => hanziOf(s).map(c => `<span class="tile">${c}</span>`).join("");
const titleOf = L => hanziOf(L.title).join("");
const [pyOf, viOf] = [0, 1].map(i => L => L.sub.split(" · ")[i]);

const examSize = exam => {
  const n = f => exam.filter(f).reduce((a, ex) => a + ex.items.length, 0);
  return `${n(() => true)} câu: ${n(isListening)} nghe, ${n(ex => !isListening(ex))} đọc`;
};

// ---- Trang chủ ----
function progress(v, L) {
  const done = L.exercises.map((ex, i) => +bestScore(`${v.id}:${L.id}`, i) / ex.items.length);
  return { full: done.filter(x => x === 1).length, bar: `<span class="steps" aria-hidden="true">${done.map(x => `<i style="--p:${x}"></i>`).join("")}</span>` };
}
const did = id => markToday(store, id, Date.now());
function todayView(v, L) {
  const now = Date.now(), get = quickGet(store.get), tasks = planToday({ v, L, quick: quickDue(), write: due(), ready: quickSession({ lessons: learned(), get, now }).length,
    wrong: wrongCount(store.get), best: bestScore, done: doneToday(store.get, now) });
  const n = tasks.filter(t => t.done).length;
  return `<section class="today card"><div class="today-top"><h2>Hôm nay</h2><span>${n === tasks.length ? "Xong hết rồi, giỏi lắm!" : `Xong ${n}/${tasks.length} việc`}</span></div>
    <ol>${tasks.map((t, i) => `<li><a href="${t.href}"${t.done ? ' class="done-task"' : ""}><span class="q-no">${t.done ? "✓" : i + 1}</span><span><strong>${esc(t.title)}</strong>${esc(t.sub)}</span>${icon("next")}</a></li>`).join("")}</ol></section>`;
}
function homeView(v) {
  const [lastV, lastL] = (store.get("hsk:last") ?? "").split("/");
  const hv = LEVELS.find(x => x.id === lastV && x.lessons.some(l => l.id === lastL)) ?? v;
  const hl = hv.lessons.find(l => l.id === lastL) ?? hv.lessons[0];
  const n = hanziOf(hl.title).length, sum = f => v.lessons.reduce((a, L) => a + f(L), 0);
  return `<section class="hero"><div class="wrap">
      <p class="eyebrow">HSK ${hv.n}, bài ${hl.n}</p>
      <h1 class="hero-tiles" lang="zh" style="--n:${n};--m:${n > 5 ? Math.ceil(n / 2) : n}">${tiles(hl.title)}</h1>
      <div class="hero-foot"><p><span class="hero-py">${esc(pyOf(hl))}</span><br>${esc(viOf(hl))}</p>
      <a class="btn light" href="#${hv.id}/${hl.id}">${lastL ? "Học tiếp" : "Bắt đầu học"} ${icon("next")}</a></div>
    </div></section>
  <main class="wrap" data-account>
    ${me() ? `${todayView(hv, hl)}<div class="quick">
      <a class="card${quickDue() + due() ? " now" : ""}" href="#on-tap"><span><strong>Ôn tập</strong>${[[quickDue(), "từ ôn nhanh"], [due(), "từ viết lại"], [wrongCount(store.get), "câu sai"]].filter(x => x[0]).map(x => x.join(" ")).join(", ") || "Ôn nhanh các từ đã học"}</span>${icon("next")}</a>
      <a class="card" href="#tu-cua-toi"><span><strong>Từ của tôi</strong>${MY.words.length ? `${MY.words.length} từ tự thêm` : "Thêm chữ bạn muốn nhớ"}</span>${icon("next")}</a>
    </div>` : ""}
    <div class="levels" role="group" aria-label="Cấp HSK">${LEVELS.map(x => x.lessons.length
      ? `<a href="#${x.id}"${x === v ? ' aria-current="true"' : ""}>HSK ${x.n}</a>`
      : `<span>HSK ${x.n}<small>Sắp có</small></span>`).join("")}</div>
    <p class="level-sum">${v.lessons.length} bài, ${sum(L => L.words.length)} từ vựng, ${sum(L => L.exercises.length)} bài tập</p>
    <ul class="lessons">${v.lessons.map(L => {
      const p = progress(v, L);
      return `<li><a class="lesson-card card" href="#${v.id}/${L.id}">
        <span class="no">Bài ${L.n}</span>
        <strong class="hz" lang="zh">${titleOf(L)}</strong>
        <span class="vi">${esc(viOf(L))}</span>
        <span class="meta">${p.bar}<span>${p.full ? `Đúng hết ${p.full}/${L.exercises.length} bài tập` : `${L.words.length} từ, ${L.exercises.length} bài tập`}</span></span></a></li>`;
    }).join("")}</ul>
    ${v.exam.length ? `<a class="exam-card card" href="#${v.id}/thi-thu"><span><strong>Thi thử HSK ${v.n}</strong>
      ${examSize(v.exam)}, cấu trúc như đề thật, câu hỏi lấy từ ${allLessons(v)}</span><span class="btn">Bắt đầu thi ${icon("next")}</span></a>` : ""}
    <section class="extra-home"><h2>Luyện thêm</h2><p>Bài luyện riêng, không thuộc bài học nào, dùng cho mọi cấp HSK.</p>${extraCards()}</section>
  </main>`;
}

// ---- Trang bài học ----
const posTag = w => w[2].split(" ").map(p => `<span class="pos ${p}">${POS[p]}</span>`).join(" ");
const wordRow = (w, i) => `<tr class="word">
    <td class="num">${i + 1}</td>
    <td><div class="hanzi" lang="zh">${tiles(w[0])}</div></td>
    <td><span class="py">${esc(w[1])}</span><span class="pos-sm">${posTag(w)}</span></td>
    <td class="c-pos">${posTag(w)}</td>
    <td><span class="mean">${esc(w[3])}</span>${w[4] === "tên riêng" ? ' <span class="tag">tên riêng</span>' : ""}</td>
    <td class="c-say"><button class="play" data-say="${esc(w[0])}" aria-label="Nghe ${esc(w[0])}">${icon("sound")}</button></td></tr>`;
const tableHTML = t => `<section class="card block"><h2>${hzWrap(t.title)}</h2><div class="tbl"><table>
    <thead><tr>${t.head.map(h => `<th>${hzWrap(h)}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c.path ? `<svg class="stroke" viewBox="0 0 24 24" aria-hidden="true"><path d="${c.path}"/></svg>` : hzWrap(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
const vocabView = L => `
    <div class="hide-bar" role="group" aria-label="Ẩn để tự kiểm tra"><span>Ẩn</span>${[["hz", "Chữ Hán"], ["py", "Pinyin"], ["mean", "Nghĩa"]].map(([k, t]) =>
      `<button data-hide="${k}" aria-pressed="${document.body.classList.contains("hide-" + k)}">${t}</button>`).join("")}</div>
    <div class="words card"><table>
      <thead><tr><th class="num">#</th><th>Chữ Hán</th><th>Pinyin</th><th class="c-pos">Từ loại</th><th>Nghĩa</th><th><span class="sr">Nghe</span></th></tr></thead>
      <tbody>${L.words.map(wordRow).join("")}</tbody></table></div>
    ${L.chips ? `<section class="card block"><h2>${esc(L.chips.title)}</h2><div class="chips">${L.chips.items.map(c => {
      const [h, py, n] = c.split(" ");
      return `<button data-say="${h}" aria-label="Nghe số ${n}"><span class="tile" lang="zh">${h}</span><b>${esc(py)}</b><small>${n}</small></button>`;
    }).join("")}</div></section>` : ""}
    ${(L.tables ?? []).map(tableHTML).join("")}`;
// Ô luyện đọc: "bā|ba" phát từng âm tiết; "你好 nǐ hǎo" đọc cả từ bằng giọng máy để nghe đúng biến điệu.
const cellHTML = c => {
  const [h, ...py] = c.split(" ");
  return py.length ? `<button class="cell" data-say="${esc(h)}"><span class="hz" lang="zh">${esc(h)}</span>${esc(py.join(" "))}</button>`
    : `<button class="cell" data-py="${esc(c)}">${esc(c.replace(/\|/g, ""))}</button>`;
};
const readView = L => `<p class="hint">Bấm vào từng ô để nghe, rồi đọc theo.</p>` + L.grids.map(g => `
    <section class="card block"><h2>${esc(g.title)}</h2>${g.rows.map(r => `<div class="cells">${r.map(cellHTML).join("")}</div>`).join("")}</section>`).join("");
const writeView = `<p class="hint">Xem nghĩa tiếng Việt rồi viết chữ Hán từ trí nhớ. Nhớ thì lâu hơn mới gặp lại, quên thì web hỏi lại ngay.</p><div id="write"></div>`;
const quizView = key => `<div class="quizzes">${quizzes.map((q, i) => quizHTML(q, i, key)).join("")}</div>`;
// Đề gồm phần nghe rồi phần đọc; làm xong hết thì hiện tổng điểm.
const isListening = ex => !!ex.items[0].say;
const examTotal = () => {
  const left = quizzes.filter(q => !q.results).length;
  if (left) return `Còn ${left}/${quizzes.length} phần chưa kiểm tra.`;
  const score = qs => { const all = qs.flatMap(q => q.results); return `${all.filter(r => r.every(Boolean)).length}/${all.length}`; };
  return `Tổng điểm: ${score(quizzes)} câu đúng (nghe ${score(quizzes.filter(q => isListening(q.ex)))}, đọc ${score(quizzes.filter(q => !isListening(q.ex)))}).`;
};
const examView = key => `<p class="hint">Làm xong mỗi phần thì bấm Kiểm tra để xem đáp án và nghĩa. Bấm tên phần để mở hoặc đóng.</p>
    ${quizView(key)}<p class="total card" id="total" aria-live="polite">${examTotal()}</p>`;
const allLessons = v => `Bài ${v.lessons[0].n} đến Bài ${v.lessons.at(-1).n}`;
const sideNav = ({ v, L, tab, full }) => `<nav class="side" aria-label="Các bài HSK ${v.n}"><p>Các bài học HSK ${v.n}</p>${v.lessons.map(x =>
      `<a href="#${v.id}/${x.id}${tab ? "/" + tab : ""}"${x === L ? ' aria-current="page"' : ""}><b>Bài ${x.n}</b><span>${esc(viOf(x))}</span></a>`).join("")}
      ${v.exam.length ? `<a href="#${v.id}/thi-thu"${full ? ' aria-current="page"' : ""}><b>Thi thử</b><span>Đề tổng hợp ${allLessons(v)}</span></a>` : ""}</nav>`;
// Từ người học tự thêm, dùng như một bài riêng; lịch ôn lưu theo mã hskmy, chung cho mọi cấp HSK.
const MY = { id: "my", label: "Từ của tôi", level: "hskmy", get words() { return myWords.list() ?? []; } };
// Ôn tập gộp mọi cấp HSK và từ tự thêm.
const reviewed = () => [...LEVELS.flatMap(v => v.lessons.map(L => ({ ...L, level: v.id, label: `HSK ${v.n}, bài ${L.n}` }))), MY];
const due = () => dueCount("", reviewed(), store.get, Date.now());
const quickDue = () => dueCount("", reviewed(), quickGet(store.get), Date.now());
// Các bài đã học tới: đến bài xa nhất đang mở, có điểm bài tập hoặc có lịch ôn. Ôn nhanh chỉ hỏi từ của các bài này.
const learned = () => {
  const seen = (v, L) => store.get("hsk:last") === `${v.id}/${L.id}` || L.exercises.some((_, i) => bestScore(`${v.id}:${L.id}`, i) !== null)
    || L.words.some(w => [store.get, quickGet(store.get)].some(get => get(srKey(v.id, w[0]))));
  const upTo = new Set(LEVELS.flatMap(v => v.lessons.slice(0, v.lessons.findLastIndex(L => seen(v, L)) + 1)).map(L => L.words));
  return reviewed().filter(x => x === MY || upTo.has(x.words));
};
// Cột phải (chỉ màn rộng): các mục của bài luôn ở trên để qua lại, trang có bài tập thì thêm danh sách các phần, bấm để tới.
const aside = `<nav class="aside" id="aside" aria-label="Tiến độ"></nav>`;
const asideRow = (attrs, title, sub, num) => `<${attrs}>${num ? `<i>${num}</i>` : ""}<span>${hzWrap(title)}</span><small>${sub}</small></${attrs.split(" ")[0]}>`;
function asideHTML({ v, L, tab, full, key }) {
  const did = (list, id) => list.filter((_, i) => bestScore(id, i) !== null).length, id = `${v.id}:${L?.id}`;
  // Đúng thứ tự hàng tab. Mục không lưu tiến độ (số đã làm là null) thì chỉ ghi số lượng.
  const rows = !L ? "" : `<p>Tiến độ bài ${L.n}</p>${[["", "Từ vựng", null, L.words.length, "từ"], ["luyen-doc", "Luyện đọc", null, L.grids?.length, "bảng"],
    ["luyen-viet", "Luyện viết", L.words.filter(w => parseCard(store.get(srKey(v.id, w[0])))?.box).length, L.words.length, "từ"],
    ["luyen-noi", "Luyện nói", null, L.talk?.turns, "câu"],
    ["bai-tap", "Bài tập", did(L.exercises, id), L.exercises.length, "phần"], ["luyen-de", "Luyện đề", did(L.exam, `${id}:de`), L.exam.length, "phần"]].filter(x => x[3]).map(([t, name, n, all, unit]) =>
    asideRow(`a href="#${v.id}/${L.id}${t && "/" + t}"${t === "luyen-noi" ? ' class="user-only"' : ""}${t === tab ? ' aria-current="page"' : ""}`, name, `${n === null ? "" : `${n}/`}${all} ${unit}`)).join("")}`;
  return `<div>${rows}</div>` + (!quizzes.length ? "" : `<div class="parts"><p>${tab === "bai-tap" ? "Các phần bài tập" : full || tab === "luyen-de" ? "Các phần của đề" : "Các phần"}</p>${quizzes.map((q, i) => {
    const now = q.results?.filter(r => r.every(Boolean)).length, score = now ?? (full ? null : bestScore(key, i)); // thi thử mỗi lần một đề khác, không lấy điểm cũ
    return asideRow(`button data-part="${i}"${i === part ? ' aria-current="true"' : ""}`, q.ex.title.split(" · ").at(-1), score !== null ? `${esc(score)}/${q.items.length} câu` : "", i + 1);
  }).join("")}</div>`);
}
function paintAside(r = route()) {
  const nav = $("aside");
  if (!nav) return;
  nav.innerHTML = asideHTML(r);
  const cur = nav.querySelector("button[aria-current]");
  if (cur && part) cur.parentNode.scrollTop = cur.offsetTop - cur.parentNode.offsetTop - cur.parentNode.clientHeight / 2; // màn thấp: danh sách phần tự cuộn tới phần đang làm, các mục ở trên đứng yên
}
// Cuộn trang tới đâu thì tô đậm phần đó. Vừa bấm tới một phần thì giữ phần đó cho tới khi cuộn tiếp (phần cuối trang có thể không lên được tới đỉnh).
let heldAt = NaN;
function holdPart(i) {
  part = i;
  heldAt = Math.round(scrollY);
  paintAside();
}
addEventListener("scroll", () => {
  if (!$("aside") || !quizzes.length || Math.abs(scrollY - heldAt) < 8) return;
  heldAt = NaN;
  const at = Math.max(0, [...document.querySelectorAll("[data-quiz]")].findLastIndex(x => x.getBoundingClientRect().top < 120)); // ngay dưới thanh trên cùng
  if (at !== part) { part = at; paintAside(); }
}, { passive: true });
// Thanh trên cùng: Ôn tập, Từ của tôi (chỉ user) và ô chọn bài trên điện thoại. Vẽ lại cả cột phải.
function paintTop(r = route()) {
  const { v, L, full, review, mine, extra } = r;
  paintAside(r);
  paintTheme(); // đăng nhập xong thì theo lựa chọn đã lưu của tài khoản
  paintCheck();
  const quick = me() ? quickDue() : 0, write = me() ? due() : 0, n = quick + write;
  document.querySelectorAll("[data-due]").forEach(x => { x.textContent = { quick, write, wrong: wrongCount(store.get) }[x.dataset.due] || ""; });
  $("due-badge").hidden = !n;
  $("due-badge").textContent = n;
  document.querySelectorAll(".mine-nav a").forEach((a, i) => [extra, review, mine][i] ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("jump").innerHTML = L || full || review || mine || extra ? `<span class="sr">Chọn bài</span><select>${LEVELS.filter(x => x.lessons.length).map(x =>
    `<optgroup label="HSK ${x.n}">${x.lessons.map(l => `<option value="${x.id}/${l.id}"${l === L ? " selected" : ""}>Bài ${l.n}: ${esc(viOf(l))}</option>`).join("")}${x.exam.length ? `<option value="${x.id}/thi-thu"${full && x === v ? " selected" : ""}>Thi thử HSK ${x.n}</option>` : ""}</optgroup>`).join("")}${me() ? `<optgroup label="Dành cho bạn"><option value="on-tap"${review ? " selected" : ""}>Ôn tập${due() ? ` (${due()})` : ""}</option><option value="tu-cua-toi"${mine ? " selected" : ""}>Từ của tôi</option></optgroup>` : ""}${TRACKS.map(t =>
    `<optgroup label="${t.name}">${t.units.map(u => `<option value="luyen-them/${t.id}/${u.id}"${u === extra?.unit ? " selected" : ""}>${esc(u.title)}: ${esc(u.sub)}</option>`).join("")}</optgroup>`).join("")}</select>${icon("down")}` : "";
}
// Trang chỉ dành cho user: guest thấy lời mời đăng nhập; đang hỏi máy chủ thì chờ, không vội báo chưa đăng nhập.
const forUser = view => me() ? view() : checkingLogin() ? `<p class="hint">Đang tải…</p>`
  : `<section class="card block"><h2>Mục này dành cho người đã đăng nhập</h2><p>Đăng nhập để web lưu riêng cho bạn và nhắc bạn ôn đúng hạn.</p><button class="btn end" data-login>Đăng nhập</button></section>`;
const myWordsView = r => {
  const base = "#tu-cua-toi", cur = on => on ? ' aria-current="page"' : "";
  return `<div class="wrap lesson-page solo">
    <main data-account><div class="lesson-head"><h1 class="plain">Từ của tôi</h1><p>Thêm chữ bạn muốn nhớ, web sẽ nhắc viết lại như từ trong bài.</p></div>
      ${forUser(() => `<nav class="tabs" aria-label="Từ của tôi"><a href="${base}"${cur(!r.tab)}>Thêm từ</a><a href="${base}/luyen-viet"${cur(r.tab)}><span>Luyện </span>viết</a></nav>
      ${!r.tab ? `<div id="my-words"></div>` : MY.words.length ? writeView : `<p class="hint">Chưa có từ nào để luyện. Hãy thêm từ trước.</p>`}`)}</main></div>`;
};
const wrongView = key => quizzes.length ? `<p class="hint">Làm đúng thì câu đó ra khỏi đây, còn sai thì ở lại để làm tiếp.</p>${quizView(key)}`
  : `<p class="hint">Chưa có câu sai nào. Làm sai câu nào thì câu đó tự vào đây.</p>`;
const reviewView = r => `<div class="wrap lesson-page solo">
    <main data-account><div class="lesson-head exam-head"><h1>Ôn tập</h1>
      <p>${r.tab === "cau-sai" ? "Câu bạn từng làm sai ở Bài tập, Luyện đề, Thi thử và Luyện thêm." : "Từ của các bài đã học và Từ của tôi. Nhớ thì lâu hơn mới gặp lại."}</p></div>
      ${forUser(() => `<nav class="tabs" aria-label="Cách ôn">${[["", "Ôn nhanh", "quick"], ["luyen-viet", "<span>Luyện </span>viết", "write"], ["cau-sai", "Câu sai", "wrong"]].map(([t, name, k]) =>
        `<a href="#on-tap${t && "/" + t}"${t === r.tab ? ' aria-current="page"' : ""}>${name}<small data-due="${k}"></small></a>`).join("")}</nav>
      ${r.tab === "luyen-viet" ? writeView : r.tab === "cau-sai" ? wrongView(r.key) : `<div id="quick"></div>`}`)}<a class="btn end" href="#${r.v.id}">Về trang chủ ${icon("next")}</a></main></div>`;
const fullExamView = r => `<div class="wrap lesson-page">${sideNav(r)}
    <main><div class="lesson-head exam-head"><p class="eyebrow">HSK ${r.v.n}</p><h1>Thi thử HSK ${r.v.n}</h1>
      <p>${examSize(r.v.exam)}, câu hỏi lấy từ ${allLessons(r.v)}. Mỗi lần mở là một đề khác.</p>
      <button class="new-exam" data-new-exam>Đổi đề khác</button></div>
      ${examView(r.key)}
      <section class="card block"><h2>Luyện đề riêng từng bài</h2><div class="exam-links">${r.v.lessons.filter(L => L.exam.length).map(L =>
        `<a href="#${r.v.id}/${L.id}/luyen-de">Bài ${L.n}</a>`).join("")}</div></section>
      <a class="btn end" href="#${r.v.id}">Về trang chủ ${icon("next")}</a></main>${aside}</div>`;

function lessonView(r) {
  const { v, L, tab, key } = r;
  const base = `#${v.id}/${L.id}`, cur = on => on ? ' aria-current="page"' : "";
  const tabs = [["", "Từ vựng"], L.grids && ["luyen-doc", "<span>Luyện </span>đọc"], ["luyen-viet", "<span>Luyện </span>viết"], L.talk && ["luyen-noi", "<span>Luyện </span>nói", "user-only"], L.exercises.length && ["bai-tap", "Bài tập"], L.exam.length && ["luyen-de", "<span>Luyện </span>đề"]].filter(Boolean);
  const next = v.lessons[v.lessons.indexOf(L) + 1];
  const cta = tab === "bai-tap" && L.exam.length ? [`${base}/luyen-de`, "Luyện đề"] : tab !== "bai-tap" && tab !== "luyen-de" && L.exercises.length ? [`${base}/bai-tap`, "Làm bài tập"] : next ? [`#${v.id}/${next.id}`, `Sang bài ${next.n}`] : ["#", "Về trang chủ"];
  return `<div class="wrap lesson-page">
    ${sideNav(r)}
    <main${tab === "luyen-noi" ? " data-account" : ""}>
      <div class="lesson-head"><p class="eyebrow">HSK ${v.n}, bài ${L.n}</p><h1 class="hz" lang="zh">${titleOf(L)}</h1>
        <p><span class="py">${esc(pyOf(L))}</span> ${esc(viOf(L))}</p></div>
      <nav class="tabs" aria-label="Nội dung bài">${tabs.map(([t, name, cls]) => `<a${cls ? ` class="${cls}"` : ""} href="${base}${t && "/" + t}"${cur(t === tab)}>${name}</a>`).join("")}</nav>
      ${tab === "bai-tap" ? quizView(key) : tab === "luyen-de" ? examView(key) : tab === "luyen-doc" ? readView(L) : tab === "luyen-viet" ? writeView : tab === "luyen-noi" ? forUser(() => `<div id="talk"></div>`) : vocabView(L)}
      <a class="btn end" href="${cta[0]}">${cta[1]} ${icon("next")}</a>
    </main>${aside}</div>`;
}

// ---- Luyện thêm: #luyen-them, #luyen-them/<mục>/<bài> ----
const countItems = t => t.units.reduce((a, u) => a + u.exercises.reduce((b, ex) => b + ex.items.length, 0), 0);
const extraCards = () => `<div class="extra-cards">${TRACKS.map(t => `<a class="card" href="#luyen-them/${t.id}"><strong>${t.name}</strong>
    <span>${esc(t.desc)}</span><small>${t.units.length} bài, ${countItems(t)} câu luyện</small></a>`).join("")}</div>`;
const sayBtn = zh => `<button class="play" data-say="${esc(zh)}" aria-label="Nghe ${esc(zh)}">${icon("sound")}</button>`;
const exLine = ([zh, py, vi]) => `<li>${sayBtn(zh)}<span><span class="hz" lang="zh">${esc(zh)}</span><span class="py">${esc(py)}</span><span class="vi">${esc(vi)}</span></span></li>`;
// Phần học trước bài tập: ngữ pháp, bộ thủ hoặc hội thoại.
function introHTML(u) {
  if (u.points) return `<p class="hint">Đọc cách dùng và ví dụ, bấm loa để nghe, rồi làm bài ở cuối trang.</p>` + u.points.map(p => `<section class="card block gram">
      <h2>${hzWrap(p.name)}</h2><p class="form">${hzWrap(p.form)}</p><p>${hzWrap(p.vi)}</p><ul class="ex-list">${p.ex.map(exLine).join("")}</ul></section>`).join("");
  if (u.radicals) return `<p class="hint">Bấm vào chữ để nghe đọc. Nhớ bộ thủ là đoán được nghĩa của cả nhóm chữ.</p>` + u.radicals.map(r => `<section class="card block rad">
      <h2><span class="tile" lang="zh">${r.radical}</span><span>Bộ ${esc(r.name)}<small>${esc(r.meaning)}</small></span></h2>
      <div class="rad-chars">${r.chars.map(c => `<button data-say="${c.hz}" aria-label="Nghe ${c.hz}"><span class="tile" lang="zh">${c.hz}</span><b>${esc(c.hv)}</b><small>${esc(c.vi)}</small></button>`).join("")}</div>
      <ul class="tips">${r.chars.filter(c => c.tip).map(c => `<li>${hzWrap(`${c.hz}: ${c.tip}`)}</li>`).join("")}</ul></section>`).join("");
  if (u.lines) return `<p class="hint">Bấm loa nghe từng câu rồi nói theo. Ẩn chữ Hán và pinyin để thử nói lại khi chỉ nhìn nghĩa.</p>
    <div class="hide-bar" role="group" aria-label="Ẩn để tự kiểm tra"><span>Ẩn</span>${[["hz", "Chữ Hán"], ["py", "Pinyin"], ["mean", "Nghĩa"]].map(([k, t]) =>
      `<button data-hide="${k}" aria-pressed="${document.body.classList.contains("hide-" + k)}">${t}</button>`).join("")}</div>
    <div class="words card dialog"><table><tbody>${u.lines.map(([who, zh, py, vi]) => `<tr class="word"><td class="num">${who}</td>
      <td><div class="hanzi line-zh" lang="zh">${esc(zh)}</div><span class="py">${esc(py)}</span><span class="mean">${esc(vi)}</span></td>
      <td class="c-say">${sayBtn(zh)}</td></tr>`).join("")}</tbody></table></div>`;
  return "";
}
function extraView({ extra: { track, unit }, key }) {
  if (!unit) return `<div class="wrap lesson-page solo"><main><div class="lesson-head exam-head"><h1>Luyện thêm</h1>
      <p>Bài luyện riêng, không thuộc bài học nào, dùng cho mọi cấp HSK.</p></div>${extraCards()}</main></div>`;
  const next = track.units[track.units.indexOf(unit) + 1];
  return `<div class="wrap lesson-page">
    <nav class="side" aria-label="${track.name}"><p>${track.name}</p>${track.units.map(u =>
      `<a href="#luyen-them/${track.id}/${u.id}"${u === unit ? ' aria-current="page"' : ""}><b>${esc(u.title)}</b><span>${esc(u.sub)}</span></a>`).join("")}
      <a href="#luyen-them"><b>Các mục khác</b><span>Luyện thêm</span></a></nav>
    <main><div class="lesson-head"><p class="eyebrow">Luyện thêm · ${track.name}</p><h1 class="plain">${esc(unit.title)}</h1><p>${esc(unit.sub)}</p></div>
      ${introHTML(unit)}${quizView(key)}
      <a class="btn end" href="${next ? `#luyen-them/${track.id}/${next.id}` : "#luyen-them"}">${next ? `Sang ${esc(next.title)}` : "Các mục luyện thêm"} ${icon("next")}</a></main>${aside}</div>`;
}

// ---- Các trang tài khoản ----
const accountView = r => `<div class="wrap lesson-page solo">
    <main data-account><div class="lesson-head exam-head"><h1>${r.page[0]}</h1></div>
      ${forUser(r.page[1])}</main></div>`;
const profileView = () => `<section class="card block"><div class="who"><span class="avatar" id="my-avatar" aria-hidden="true"></span>
      <p><strong>${esc(me().email)}</strong><br>${me().owner ? "Chủ web" : "Người học"}, tham gia từ ${new Date(me().since).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p></div>
      <details class="pick" id="pick"><summary>Đổi ảnh đại diện</summary>
        <div class="avatars">${[["", "Chữ cái đầu của email"], ...AVATARS].map(([v, name]) => `<button class="avatar" data-avatar="${v}" aria-label="${name}"></button>`).join("")}</div>
        <label class="upload"><input class="sr" type="file" id="avatar-file" accept="image/*">Tải ảnh lên</label>
        <p class="note" id="avatar-msg" role="status"></p></details></section>
    ${me().owner ? peopleCard : ""}
    ${LEVELS.filter(v => v.lessons.length).map(v => `<section class="card block"><h2>Tiến độ HSK ${v.n}</h2><ul class="done">${v.lessons.map(L => {
      const p = progress(v, L);
      return `<li><a href="#${v.id}/${L.id}/bai-tap"><b>Bài ${L.n}</b>${p.bar}<span>Đúng hết ${p.full}/${L.exercises.length} bài tập</span></a></li>`;
    }).join("")}</ul></section>`).join("")}`;
function paintProfile() {
  const { avatar, email } = me();
  paintAvatar($("my-avatar"), avatar, email);
  document.querySelectorAll("[data-avatar]").forEach(b => {
    paintAvatar(b, b.dataset.avatar || null, email);
    b.setAttribute("aria-pressed", b.dataset.avatar === (avatar ?? ""));
  });
}
let savingAvatar = false;
async function changeAvatar(value) { // value: emoji, null (chữ cái) hoặc file ảnh
  if (savingAvatar) return;
  savingAvatar = true;
  const say = t => { if ($("avatar-msg")) $("avatar-msg").textContent = t; };
  say("Đang lưu…");
  try {
    const ok = await saveAvatar(value instanceof File ? await toJpeg(value, 160, true) : value);
    if (ok && $("my-avatar")) paintProfile();
    say(ok ? "Đã đổi ảnh đại diện." : "Chưa lưu được. Hãy kiểm tra mạng rồi thử lại.");
  } catch { say("Không đọc được ảnh này. Hãy thử ảnh PNG hoặc JPG."); }
  savingAvatar = false;
}
document.addEventListener("change", e => {
  if (e.target.id !== "avatar-file") return;
  if (e.target.files[0]) changeAvatar(e.target.files[0]);
  e.target.value = "";
});
// Giao diện sáng (mặc định) hoặc tối; guest cũng đổi được, user thì đi theo tài khoản.
const theme = () => store.get("hsk:theme") === "dark" ? "dark" : "light";
function paintTheme() {
  document.documentElement.dataset.theme = theme();
  document.querySelector('meta[name="theme-color"]').content = theme() === "dark" ? "#291f19" : "#613b24";
  document.querySelectorAll("[data-theme-pick]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themePick === theme()));
}
function onThemeClick(e) {
  const pick = e.target.closest("[data-theme-pick]"), toggle = e.target.closest("[data-theme-toggle]");
  if (!pick && !toggle) return;
  store.set("hsk:theme", pick ? pick.dataset.themePick : theme() === "dark" ? "light" : "dark");
  paintTheme();
  dispatchEvent(new Event("themechange")); // ô viết vẽ lại nét theo màu mới
}
const speed = () => +store.get("hsk:speed") || 1;
const settingsView = () => `<section class="card block"><h2 id="theme-name">Giao diện</h2>
      <div class="choice" role="group" aria-labelledby="theme-name">${[["light", "Sáng"], ["dark", "Tối"]].map(([x, t]) =>
        `<button data-theme-pick="${x}" aria-pressed="${theme() === x}">${t}</button>`).join("")}</div></section>
    <section class="card block"><h2 id="speed-name">Tốc độ đọc</h2>
      <div class="choice" role="group" aria-labelledby="speed-name">${[[.75, "Chậm"], [1, "Bình thường"], [1.25, "Nhanh"]].map(([x, t]) =>
        `<button data-speed="${x}" aria-pressed="${speed() === x}">${t}</button>`).join("")}</div>
      <p class="note">Áp dụng cho mọi âm thanh trên web. Bấm vào để nghe thử.</p></section>
    <section class="card block"><h2>Nhắc ôn</h2>
      <p>Khi có chữ đến hạn viết lại, web gửi thông báo tới thiết bị này, mỗi ngày nhiều nhất một lần, vào giờ bạn chọn.</p>
      <div class="remind" id="remind"><p class="note">Đang kiểm tra…</p></div></section>
    <section class="card block"><h2>Mật khẩu</h2>
      <p>Đặt mật khẩu để lần sau đăng nhập bằng <strong>${esc(me().email)}</strong> và mật khẩu, không cần Google. Vẫn là tài khoản này, giữ nguyên điểm và lịch ôn.</p>
      <form class="password" id="password-form">
        <input type="email" value="${esc(me().email)}" autocomplete="username" hidden readonly>
        <label for="new-password">Mật khẩu mới</label>
        <input id="new-password" type="password" required minlength="8" maxlength="72" autocomplete="new-password">
        <label for="new-password-2">Nhập lại mật khẩu mới</label>
        <input id="new-password-2" type="password" required minlength="8" maxlength="72" autocomplete="new-password">
        <button class="btn">Lưu mật khẩu</button>
        <p class="people-msg" id="password-msg" role="status"></p>
      </form>
      <p class="note">Ít nhất 8 ký tự. Quên mật khẩu thì đăng nhập bằng Google rồi đặt lại ở đây.</p></section>`;
// Mục Nhắc ôn trong Cài đặt. Bật ở thiết bị nào thì nhắc ở thiết bị đó.
async function paintRemind(msg = "") {
  const box = $("remind"), apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
  if (!reminder.supported()) return void (box.innerHTML = `<p class="note">${apple
    ? "Trên iPhone, iPad: bấm nút Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở web từ biểu tượng đó để bật nhắc."
    : "Trình duyệt này không nhận được thông báo của web. Hãy thử Chrome, Edge, Firefox hoặc Safari bản mới."}</p>`);
  const hour = await reminder.hour().catch(() => null);
  if (!$("remind")) return; // đã sang trang khác
  const pick = hour ?? 20;
  box.innerHTML = `<p><strong>${hour === null ? "Đang tắt trên thiết bị này." : `Đang bật, nhắc lúc ${hour} giờ.`}</strong></p>
    <div class="remind-row"><label>Giờ nhắc <select id="remind-hour">${Array.from({ length: 18 }, (_, i) => i + 6).map(h =>
      `<option value="${h}"${h === pick ? " selected" : ""}>${h} giờ</option>`).join("")}</select></label>
      <button class="btn" data-remind="on">${hour === null ? "Bật nhắc" : "Lưu giờ"}</button>
      ${hour === null ? "" : `<button class="soft" data-remind="test">Gửi thử</button><button class="soft" data-remind="off">Tắt nhắc</button>`}</div>
    <p class="people-msg" id="remind-msg" role="status">${esc(msg)}</p>
    ${Notification.permission === "denied" ? `<p class="note">Bạn đang chặn thông báo của web này. Hãy mở lại quyền thông báo trong cài đặt trình duyệt.</p>` : ""}`;
}
async function onRemindClick(e) {
  const btn = e.target.closest("[data-remind]");
  if (!btn) return;
  const act = btn.dataset.remind;
  document.querySelectorAll("[data-remind]").forEach(b => { b.disabled = true; });
  $("remind-msg").textContent = act === "test" ? "Đang gửi thử…" : "Đang lưu…";
  const problem = act === "on" ? await reminder.on(+$("remind-hour").value) : act === "test" ? await reminder.test() : (await reminder.off(), "");
  if (!$("remind")) return;
  await paintRemind(problem || (act === "on" ? "Đã lưu. Web sẽ nhắc khi có chữ đến hạn." : act === "test" ? "Đã gửi thử, thông báo sẽ hiện trong giây lát." : "Đã tắt nhắc trên thiết bị này."));
}
function onSpeedClick(e) {
  const btn = e.target.closest("[data-speed]");
  if (!btn) return;
  store.set("hsk:speed", btn.dataset.speed);
  document.querySelectorAll("[data-speed]").forEach(b => b.setAttribute("aria-pressed", b === btn));
  speak("你的手机号是多少");
}
// Phần Quản lý người học trong Hồ sơ của chủ web
const peopleCard = `<section class="card block"><h2>Quản lý người học</h2>
      <form class="invite" id="invite"><label for="email">Gmail của người mới</label>
        <div><input id="email" type="email" required maxlength="254" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="mail@gmail.com"><button class="btn">Thêm</button></div></form>
      <p class="visitors" id="visitors">Đang tải số người vào web…</p>
      <p class="people-msg" id="people-msg" role="status"></p>
      <ul class="people" id="people"><li>Đang tải danh sách…</li></ul></section>`;
const PAGES = new Map([["ho-so", ["Hồ sơ", profileView]], ["cai-dat", ["Cài đặt", settingsView]], ["quan-ly", ["Hồ sơ", profileView]]]); // quan-ly: link cũ
const DEVICES = { phone: "Điện thoại", tablet: "Máy tính bảng", computer: "Máy tính" };
const vnDay = (ms = Date.now()) => new Date(ms).toLocaleDateString("sv", { timeZone: "Asia/Ho_Chi_Minh" });
// Một dòng dưới email: đang online, lần cuối mở web, hay chưa vào lần nào (từ khi có chức năng này).
function seenText(x) {
  if (!x) return "Chưa thấy vào web";
  const at = Date.parse(x.last_seen), device = DEVICES[x.device] ?? "", mins = Math.floor((Date.now() - at) / 6e4);
  if (mins < 5) return `<b class="online">Đang online</b> · ${device}`;
  const ago = mins < 60 ? `${mins} phút` : mins < 1440 ? `${Math.floor(mins / 60)} giờ` : `${Math.floor(mins / 1440)} ngày`;
  return `Lần cuối: ${ago} trước, ${new Date(at).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" })} · ${device}`;
}
// Chỉ thay chữ, không vẽ lại danh sách, để không mất số lượt AI đang gõ. list: chờ danh sách hiện xong rồi mới điền.
async function loadSeen(list) {
  const [seen, guests] = await Promise.all([people.seen(), people.guests(vnDay(Date.now() - 6 * 864e5)), list]);
  if (!$("visitors")) return; // đã chuyển sang trang khác trong lúc chờ
  const last = new Map((seen.data ?? []).map(x => [x.email, x])), today = vnDay();
  const g = guests.data ?? [], online = [...last.values()].filter(x => Date.now() - Date.parse(x.last_seen) < 5 * 6e4).length;
  $("visitors").textContent = seen.error || guests.error ? "Chưa tải được số người vào web."
    : `Đang online: ${online} user. Hôm nay: ${[...last.values()].filter(x => vnDay(Date.parse(x.last_seen)) === today).length} user, ${g.find(x => x.day === today)?.visits ?? 0} guest. 7 ngày qua: ${g.reduce((n, x) => n + x.visits, 0)} lượt guest. Tự cập nhật mỗi phút, theo giờ Việt Nam.`;
  if (!seen.error) document.querySelectorAll("[data-seen]").forEach(el => { el.innerHTML = seenText(last.get(el.dataset.seen)); });
}
const refreshSeen = () => { if ($("visitors") && document.visibilityState === "visible") loadSeen(); };
setInterval(refreshSeen, 6e4);
document.addEventListener("visibilitychange", refreshSeen);
const loadPeople = () => loadSeen(people.list().then(({ data, error }) => {
  if (!$("people")) return;
  $("people").innerHTML = error ? "<li>Chưa tải được danh sách. Hãy tải lại trang.</li>" : data.map(p =>
    `<li><span>${esc(p.email)}<small class="seen" data-seen="${esc(p.email)}"></small></span><form class="limit" data-limit="${esc(p.email)}"><label>Lượt AI mỗi ngày <input type="number" min="0" max="2000" required value="${p.ai_limit}"></label><button>Lưu</button></form>${p.owner ? '<span class="tag">Chủ web</span>' : `<button data-remove="${esc(p.email)}" aria-label="Xóa ${esc(p.email)}">Xóa</button>`}</li>`).join("");
}));
async function changePeople(btn, action, done) {
  btn.disabled = true;
  const { error } = await action; // mất mạng cũng trả về error chứ không ném lỗi
  btn.disabled = false;
  if (!$("people-msg")) return;
  $("people-msg").textContent = !error ? done : error.code === "23505" ? "Email này đã có trong danh sách." : "Chưa lưu được. Hãy kiểm tra mạng rồi thử lại.";
  if (!error) await loadPeople();
  return !error;
}
document.addEventListener("submit", async e => {
  const who = e.target.dataset.limit;
  if (who) {
    e.preventDefault();
    const n = e.target.querySelector("input").valueAsNumber;
    return changePeople(e.target.querySelector("button"), people.setLimit(who, n), `${who}: ${n} lượt AI mỗi ngày.`);
  }
  if (e.target.id === "password-form") {
    e.preventDefault();
    const [a, b] = [$("new-password"), $("new-password-2")], btn = e.submitter ?? e.target.querySelector("button");
    if (a.value !== b.value) return void ($("password-msg").textContent = "Hai lần nhập mật khẩu chưa giống nhau.");
    btn.disabled = true;
    const problem = await setPassword(a.value);
    btn.disabled = false;
    if (!$("password-msg")) return;
    $("password-msg").textContent = problem || "Đã lưu. Lần sau bạn đăng nhập bằng email và mật khẩu này được.";
    if (!problem) a.value = b.value = "";
    return;
  }
  if (e.target.id !== "invite") return;
  e.preventDefault();
  const input = $("email"), email = input.value.trim().toLowerCase();
  if (await changePeople(e.submitter ?? e.target.querySelector("button"), people.add(email), `Đã thêm ${email}.`)) input.value = "";
});
function onPeopleClick(e) {
  const btn = e.target.closest("[data-remove]"), email = btn?.dataset.remove;
  if (btn && confirm(`Xóa ${email}? Người này sẽ không đăng nhập được nữa. Điểm đã lưu vẫn được giữ, thêm lại là có.`))
    changePeople(btn, people.remove(email), `Đã xóa ${email}.`);
}

// ---- Bài tập ----
let quizzes = []; // các bài tập đang hiện: { ex, items, results }
let part = 0; // phần đang làm, tô đậm ở cột phải
const scoreKey = (id, i) => `${id}:${i}`;
const bestScore = (id, i) => store.get(scoreKey(id, i));
const saveScore = (id, i, n) => { if (bestScore(id, i) === null || n > +bestScore(id, i)) store.set(scoreKey(id, i), n); };
const newQuiz = ex => ({ ex, items: ex.items.map(raw => buildItem(raw, ex)), results: null });

const isPic = s => /\p{Extended_Pictographic}/u.test(s); // đáp án là hình
function itemHTML(q, qi, ii) {
  const it = q.items[ii], res = q.results?.[ii];
  let bi = -1;
  // dấu câu ngay sau chỗ trống đi liền với chỗ trống, không rơi xuống dòng một mình
  const punct = /^[，。？！、：,.?!]*/;
  const line = it.parts.map((p, i) => {
    if (typeof p === "string") return hzWrap(i ? p.replace(punct, "") : p).replace(/\n/g, "<br>");
    bi++;
    const val = picked(p) || (q.ex.tones ? stripTone(p.ans[0]) : "");
    const cls = res ? (res[bi] ? "ok" : "bad") : it.active === bi ? "active" : "";
    const pic = isPic(p.ans[0]) ? " pic-blank" : "";
    const label = `Chỗ trống ${bi + 1}${val ? ": " + val : ""}${res ? (res[bi] ? ", đúng" : ", sai") : ""}`;
    return `<span class="nb"><button class="blank ${cls}${pic}${p.pick === null ? " empty" : ""}" data-blank="${bi}" aria-label="${esc(label)}"${res ? " disabled" : ""}>${hzWrap(val) || "&nbsp;"}${res ? (res[bi] ? " ✓" : " ✗") : ""}</button>${hzWrap(it.parts[i + 1].match(punct)[0])}</span>`;
  }).join("");
  const b = it.blanks[it.active];
  const used = it.once ? it.blanks.map(x => x.pick) : [];
  const opts = res ? "" : `<div class="opts">${b.opts.map((o, oi) =>
    `<button class="opt${isPic(o) ? " pic-opt" : ""}" data-opt="${oi}" aria-pressed="${b.pick === oi}"${used.includes(oi) ? " disabled" : ""}>${hzWrap(o)}</button>`).join("")}
    ${it.once && used.some(x => x !== null) ? `<button class="undo" data-undo>Xóa</button>` : ""}</div>`;
  const wrong = res?.includes(false);
  const answer = it.parts.map(p => typeof p === "string" ? p : p.ans[0]).join("").replace(/^[^\n]*\n/, m => q.ex.tones ? "" : m);
  return `${it.vi ? `<p class="vi">${esc(it.vi)}</p>` : ""}
    ${it.pin ? `<p class="pin">${esc(it.pin)}</p>` : ""}
    <div class="line">${it.pic ? `<span class="pic${/\p{L}/u.test(it.pic) ? " words-in" : ""}">${esc(it.pic)}</span>` : ""}${it.py ? `<button class="play" data-py="${esc(it.py)}" aria-label="Nghe">${icon("sound")}</button>` : ""}${it.say ? `<button class="play" data-say="${esc(it.say)}" aria-label="Nghe">${icon("sound")}</button>` : ""}<div class="text">${line}</div></div>${opts}
    ${wrong ? `<p class="answer${isPic(answer) ? " pic-answer" : ""}">Đáp án: ${hzWrap(answer).replace(/\n/g, "<br>")}</p>` : ""}
    ${wrong ? `<button class="ask-ai" data-ai>AI giải thích</button>` : ""}
    ${res && (it.note || it.hear) ? `<p class="explain">${it.hear ? sayBtn(it.hear) : ""}${hzWrap(it.note ?? "")}</p>` : ""}`;
}
function footHTML(q, qi) {
  if (q.results) {
    const ok = q.results.filter(r => r.every(Boolean)).length, next = qi < quizzes.length - 1;
    const all = ok === q.items.length;
    return `<strong>Đúng ${ok}/${q.items.length} câu</strong>${all || q.ex.from ? "" : `<a class="user-only" href="#on-tap/cau-sai">Đã lưu vào Câu sai</a>`}${all && q.ex.from ? "" : `<button class="${next ? "soft" : "btn"}" data-retry>Làm lại</button>`}${next ? `<button class="btn" data-next>Phần tiếp theo</button>` : ""}`;
  }
  const left = q.items.flatMap(it => it.blanks).filter(b => b.pick === null).length;
  return `<button class="btn" data-check${left ? " disabled" : ""}>Kiểm tra${left ? ` (còn ${left} ô trống)` : ""}</button>`;
}
function quizHTML(q, qi, id) {
  const best = bestScore(id, qi);
  return `<details class="quiz card" data-quiz="${qi}"${q.open ? " open" : ""}>
    <summary><span class="q-no">${qi + 1}</span><h3>${hzWrap(q.ex.title)}<small>${q.ex.from ? `${esc(q.ex.from)} · ` : ""}${q.items.length} câu${+best ? ` · tốt nhất ${esc(best)}/${q.items.length}` : ""}</small></h3>${icon("down")}</summary>
    ${q.ex.hint ? `<p class="hint">${esc(q.ex.hint)}</p>` : ""}
    <ol>${q.items.map((_, ii) => `<li data-item="${ii}">${itemHTML(q, qi, ii)}</li>`).join("")}</ol>
    <div class="foot" aria-live="polite">${footHTML(q, qi)}</div></details>`;
}

async function askAI(q, it, btn) {
  const fill = f => it.parts.map(p => typeof p === "string" ? p : f(p)).join("");
  const out = Object.assign(document.createElement("p"), { className: "ai", role: "status", textContent: "AI đang giải thích…" });
  btn.replaceWith(out);
  out.textContent = await explain({
    question: [q.ex.title, it.vi, it.say && `Đoạn nghe: ${it.say}`, it.py && `Âm đã phát: ${it.py}`, it.pic && `Hình: ${it.pic}`, fill(() => "___")].filter(Boolean).join("\n"),
    correct: fill(p => p.ans[0]), picked: fill(picked),
  });
}

// Mở một phần và cuộn tới.
function openPart(i) {
  const box = document.querySelector(`[data-quiz="${i}"]`);
  quizzes[i].open = box.open = true;
  box.scrollIntoView();
  holdPart(i);
  box.querySelector("summary").focus({ preventScroll: true });
}
function onQuizClick(e) {
  const box = e.target.closest("[data-quiz]"), btn = e.target.closest("button");
  if (!box) return;
  const qi = +box.dataset.quiz, q = quizzes[qi], id = route().key;
  if (part !== qi) holdPart(qi);
  if (!btn) return;
  if ("next" in btn.dataset) return openPart(qi + 1);
  if ("retry" in btn.dataset || "check" in btn.dataset) {
    if ("retry" in btn.dataset) quizzes[qi] = { ...newQuiz(q.ex.from ? { ...q.ex, items: q.ex.items.filter((_, i) => q.results[i].includes(false)) } : q.ex), open: true }; // Câu sai: chỉ làm lại câu còn sai
    else {
      q.results = q.items.map(gradeItem);
      q.open = true;
      if (!q.ex.from) saveScore(id, qi, q.results.filter(r => r.every(Boolean)).length);
      markAnswers(q.ex.items.map((raw, i) => [raw, q.results[i].every(Boolean)]), store, Date.now());
      did(q.ex.from ? "s" : "h");
    }
    paintTop();
    box.outerHTML = quizHTML(quizzes[qi], qi, id);
    if ($("total")) $("total").textContent = examTotal();
    const now = document.querySelector(`[data-quiz="${qi}"]`);
    if ("retry" in btn.dataset) now.scrollIntoView();
    else (now.querySelector("[data-next]") ?? now.querySelector("[data-retry]") ?? now.querySelector("summary")).focus({ preventScroll: true });
    return;
  }
  const li = btn.closest("[data-item]");
  if (!li) return;
  const it = q.items[+li.dataset.item], d = btn.dataset;
  if ("ai" in d) return askAI(q, it, btn);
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

// ---- Điều hướng: #hsk1/bai3, #hsk1/bai3/luyen-doc | luyen-viet | luyen-noi | bai-tap | luyen-de, #hsk1/thi-thu, #on-tap[/luyen-viet | cau-sai], #tu-cua-toi[/luyen-viet], #ho-so, #cai-dat ----
function route() {
  const parts = location.hash.slice(1).split("/");
  if (parts[0] === "luyen-them") { // không thuộc cấp HSK nào; mục không có bài nào được chọn thì mở bài đầu
    const track = TRACKS.find(t => t.id === parts[1]), unit = track && (track.units.find(u => u.id === parts[2]) ?? track.units[0]);
    return { v: LEVELS[0], extra: { track, unit }, key: unit ? `hskx:${track.id}:${unit.id}` : "" };
  }
  if (parts[0].startsWith("bai")) parts.unshift("hsk1"); // link cũ dạng #bai3
  if (parts[0] === "on-tap" || parts[0] === "tu-cua-toi") parts.unshift(LEVELS[0].id); // hai trang này không thuộc cấp HSK nào
  const v = LEVELS.find(x => x.id === parts[0] && x.lessons.length) ?? LEVELS[0];
  const L = v.lessons.find(x => x.id === parts[1]);
  const full = parts[1] === "thi-thu" && v.exam.length > 0, review = parts[1] === "on-tap", mine = parts[1] === "tu-cua-toi";
  const has = { "luyen-doc": L?.grids, "luyen-viet": L || mine || review, "bai-tap": L?.exercises.length, "luyen-de": L?.exam.length, "luyen-noi": L?.talk, "cau-sai": review };
  const tab = has[parts[2]] ? parts[2] : "";
  return { v, L, tab, full, review, mine, page: PAGES.get(parts[0]), key: full ? `${v.id}:thi-thu` : `${v.id}:${L?.id}${tab === "luyen-de" ? ":de" : ""}` };
}
function render() {
  const r = route(), { v, L, tab, full, review, mine, page, extra } = r, switchLevel = !L && !full && !review && !mine && !page && !extra && document.querySelector(".hero");
  hush();
  const set = extra?.unit ? extra.unit.exercises : full ? drawExam([v.exam, ...v.lessons.map(x => x.exam).filter(x => x.length)]) : tab === "luyen-de" ? L.exam : tab === "bai-tap" ? L.exercises : tab === "cau-sai" ? wrongExercises(store.get) : [];
  quizzes = set.map((ex, i) => ({ ...newQuiz(ex), open: i === 0 }));
  part = 0;
  heldAt = NaN;
  if (L) store.set("hsk:last", `${v.id}/${L.id}`);
  $("app").innerHTML = extra ? extraView(r) : page ? accountView(r) : review ? reviewView(r) : mine ? myWordsView(r) : full ? fullExamView(r) : L ? lessonView(r) : homeView(v);
  if ($("invite")) loadPeople();
  if ($("my-avatar")) paintProfile();
  if ($("remind")) paintRemind();
  const saving = { get: store.get, set(k, x) { store.set(k, x); paintTop(r); } }; // ôn xong từ nào thì số trên thanh giảm ngay
  if ($("quick")) startQuick($("quick"), { lessons: learned(), words: reviewed().flatMap(x => x.words), store: saving, speak, onDone: () => did("o") });
  if ($("write")) startWriting($("write"), { level: v.id, lessons: L ? v.lessons.slice(0, v.lessons.indexOf(L) + 1) : mine ? [MY] : reviewed(), lesson: L ?? (mine ? MY : null), speak, store: saving, onDone: () => did(L ? "h" : "o") }); // viết từ trong bài là học bài, không phải ôn
  if ($("talk")) startTalk($("talk"), { talk: L.talk, words: v.lessons.slice(0, v.lessons.indexOf(L) + 1).flatMap(x => x.words.map(w => w[0])).join(" "), dict: v.lessons.flatMap(x => x.words), speak, hush, onDone: () => did("n") });
  if ($("my-words")) startMyWords($("my-words"), { speak, practiceUrl: "#tu-cua-toi/luyen-viet", lessonOf: hz => {
    for (const x of LEVELS) for (const l of x.lessons) if (l.words.some(w => w[0] === hz)) return `HSK ${x.n}, bài ${l.n}`;
  } });
  $("home").href = `#${v.id}`;
  paintTop(r);
  document.title = (extra ? (extra.unit ? `${extra.unit.title} · ${extra.track.name}` : "Luyện thêm") : page ? page[0] : review ? "Ôn tập" : mine ? "Từ của tôi" : full ? `Thi thử HSK ${v.n}` : L ? `Bài ${L.n} ${titleOf(L)} · HSK ${v.n}` : "Học tiếng Trung HSK");
  if (($("write") ?? $("quick")) && matchMedia("(max-width: 640px)").matches) ($("write") ?? $("quick")).scrollIntoView(); // điện thoại: vào thẳng thẻ luyện viết, ôn nhanh
  else if (!switchLevel) scrollTo(0, 0); // đổi cấp HSK thì giữ nguyên chỗ đang xem
}
$("jump").addEventListener("change", e => {
  const { tab } = route();
  location.hash = e.target.value + (tab ? "/" + tab : "");
});

document.addEventListener("click", e => {
  const hide = e.target.closest("[data-hide]");
  if (hide) {
    const on = document.body.classList.toggle("hide-" + hide.dataset.hide);
    hide.setAttribute("aria-pressed", on);
    document.querySelectorAll(".shown").forEach(x => x.classList.remove("shown"));
  }
  e.target.closest(".word .hanzi, .word .py, .word .mean")?.classList.toggle("shown");
  const say = e.target.closest("[data-say]");
  if (say) speak(say.dataset.say);
  const cell = e.target.closest("[data-py]");
  if (cell) speakPinyin(cell);
  onQuizClick(e);
  const go = e.target.closest("[data-part]");
  if (go) {
    history.pushState(null, ""); // để nút Quay lại của trình duyệt về đúng chỗ vừa xem
    openPart(+go.dataset.part);
  }
  onPeopleClick(e);
  onSpeedClick(e);
  onRemindClick(e);
  onThemeClick(e);
  const pick = e.target.closest("[data-avatar]");
  if (pick) changeAvatar(pick.dataset.avatar || null);
  if (e.target.closest("[data-new-exam]")) render();
  if (e.target.closest("[data-login]")) $("account").click();
});

// ---- Âm thanh ----
const PY_MP3 = "https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3/";
function speakPinyin(cell) {
  const files = cell.dataset.py.split("|").map(pyFile);
  document.querySelectorAll(".playing").forEach(c => c.classList.remove("playing"));
  cell.classList.add("playing");
  const play = i => {
    if (i >= files.length) return cell.classList.remove("playing");
    audio.src = files[i] === "xiang2" ? ttsUrl("详") : PY_MP3 + files[i] + ".mp3"; // kho mp3 thiếu xiáng
    audio.playbackRate = speed();
    audio.onended = () => play(i + 1);
    audio.play().catch(() => cell.classList.remove("playing"));
  };
  play(0);
}

// Giọng Google Translate (cần mạng); lỗi thì dùng giọng có sẵn của máy.
const audio = new Audio(); // dùng chung một máy phát: iPhone chỉ cho tự phát tiếng trên máy phát đã từng được bấm
const ttsUrl = text => "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&ttsspeed=0.8&q=" + encodeURIComponent(text);
const hush = () => { audio.pause(); globalThis.speechSynthesis?.cancel(); };
function speak(text) {
  globalThis.speechSynthesis?.cancel();
  audio.onended = null;
  audio.src = ttsUrl(text);
  audio.playbackRate = speed();
  audio.play().catch(e => {
    if (e.name === "AbortError" || !("speechSynthesis" in window)) return; // AbortError: đã chuyển sang câu khác, không đọc lại câu cũ
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN"; u.rate = 0.8 * speed();
    speechSynthesis.speak(u);
  });
}

// Đổi trang: trang cũ mờ đi, trang mới hiện dần; thanh trên cùng đứng yên (style.css). Trình duyệt cũ thì chỉ cho trang mới hiện dần.
function go() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return render();
  if (document.startViewTransition) return void document.startViewTransition(render).ready.catch(() => {}); // bấm nhanh liên tiếp thì hiệu ứng cũ bị bỏ, trang vẫn hiện đúng
  render();
  $("app").animate([{ opacity: 0, translate: "0 8px" }, { opacity: 1, translate: "0 0" }], { duration: 220, easing: "ease-out" });
}
// Đổi phần sau dấu # (sang bài khác, Enter lại đúng link) thì trình duyệt không tải lại file, nên tab mở lâu cứ chạy bản cũ.
// Vì vậy web tự hỏi máy chủ: GitHub Pages đổi ngày của trang ở mỗi lần deploy. Có bản mới thì tải lại lúc đổi trang, không cắt ngang việc đang làm.
let outdated = false, asked = 0, shown = location.href;
async function checkNew(wait = 60e3) {
  if (outdated || Date.now() - asked < wait) return;
  asked = Date.now();
  const res = await fetch("./", { method: "HEAD", cache: "no-store" }).catch(() => null); // mất mạng thì thôi
  outdated = res?.ok && Date.parse(res.headers.get("last-modified")) > Date.parse(document.lastModified);
}
const chatting = () => document.querySelector("#chat-log .msg"); // cuộc Hỏi AI không lưu ở đâu, tải lại là mất
const midway = () => chatting() || document.querySelector(".talk-log") || quizzes.some(q => !q.results && q.items.some(it => it.blanks.some(b => b.pick !== null)));
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkNew(); });
addEventListener("hashchange", () => {
  shown = location.href;
  if (outdated && !chatting()) return location.reload();
  go();
  checkNew();
});
addEventListener("popstate", async () => { // Enter lại đúng link đang mở: không có hashchange, chỉ có popstate
  if (location.href !== shown) return; // đang đổi trang: hashchange lo
  await checkNew(0);
  if (outdated && location.href === shown && !midway()) location.reload();
});
render();
initAccount(render, paintTop);
initChat();
addEventListener("load", () => { // tải sau cùng, không tranh mạng với bài học: bản lưu ngoại tuyến, và font đủ chữ cho chữ nằm ngoài bài (từ tự thêm, câu AI trả lời)
  document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" crossorigin href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/lxgwwenkai-regular.css">');
  navigator.serviceWorker?.register("sw.js");
});
