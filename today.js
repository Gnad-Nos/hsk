// Khung Hôm nay ở trang chủ: tối đa ba việc nên làm, làm xong thì tự đánh dấu.
// Việc đã làm trong ngày lưu ở khóa hsk:today, giá trị "ngày:mã việc": o = ôn từ, h = học bài, s = câu sai, n = luyện nói. Ngày mới từ 4 giờ sáng như lịch ôn.
import { dayOf } from "./srs.js";

const KEY = "hsk:today";
export function doneToday(get, now) {
  const [day, ids = ""] = (get(KEY) ?? "").split(":");
  return +day === dayOf(now) ? ids : "";
}
export function markToday(store, id, now) {
  const ids = doneToday(store.get, now);
  if (!ids.includes(id)) store.set(KEY, `${dayOf(now)}:${ids}${id}`);
}

// Bước tiếp theo của bài đang học: phần chưa làm lần nào, hết thì sang bài sau, hết bài thì thi thử.
function lessonStep(v, L, best) {
  const base = `#${v.id}/${L.id}`, next = v.lessons[v.lessons.indexOf(L) + 1];
  const left = (list, id) => list.filter((_, i) => best(id, i) === null).length;
  const ex = left(L.exercises, `${v.id}:${L.id}`), exam = left(L.exam, `${v.id}:${L.id}:de`);
  if (ex && ex === L.exercises.length) return { title: `Học bài ${L.n}`, sub: "Xem từ vựng rồi làm bài tập", href: base };
  if (ex) return { title: `Làm tiếp bài tập bài ${L.n}`, sub: `Còn ${ex}/${L.exercises.length} phần chưa làm`, href: `${base}/bai-tap` };
  if (exam) return { title: `Luyện đề bài ${L.n}`, sub: `Còn ${exam}/${L.exam.length} phần chưa làm`, href: `${base}/luyen-de` };
  if (next) return { title: `Sang bài ${next.n}`, sub: "Xem từ vựng rồi làm bài tập", href: `#${v.id}/${next.id}` };
  return { title: `Thi thử HSK ${v.n}`, sub: "Mỗi lần mở là một đề khác", href: `#${v.id}/thi-thu` };
}

// quick, write: số từ đến hạn ôn nhanh, viết lại; ready: số từ một lượt Ôn nhanh; wrong: số câu sai; v, L: cấp và bài đang học;
// best(mã bài, số thứ tự): điểm cao nhất, null là chưa làm; done: kết quả của doneToday.
export function planToday({ quick, write, ready, wrong, v, L, best, done }) {
  const tasks = [], add = (id, doneTitle, task) => tasks.push(done.includes(id) ? { ...task, id, title: doneTitle, done: true } : { ...task, id, done: false });
  if (ready || write || done.includes("o")) {
    const byHand = write && !quick;
    add("o", "Đã ôn từ", { title: byHand ? `Viết lại ${write} từ` : `Ôn nhanh ${ready} từ`, href: byHand ? "#on-tap/luyen-viet" : "#on-tap",
      sub: done.includes("o") ? (quick + write ? `Còn ${[quick && `${quick} từ ôn nhanh`, write && `${write} từ viết lại`].filter(Boolean).join(", ")}` : "Không còn từ nào đến hạn")
        : byHand ? "Các từ đến hạn hôm nay" : "Nhìn chữ hoặc nghe, chọn nghĩa" });
  }
  const step = lessonStep(v, L, best);
  add("h", "Đã học bài", done.includes("h") ? { ...step, sub: step.title } : step);
  // Đã làm việc nào trong hai việc này thì giữ việc đó, không đổi giữa chừng.
  if (done.includes("s") || (wrong && !done.includes("n"))) add("s", "Đã làm lại câu sai", { title: "Làm lại câu sai", sub: wrong ? `Còn ${wrong} câu` : "Đã sửa hết", href: "#on-tap/cau-sai" });
  else if (L.talk) add("n", "Đã luyện nói", { title: `Luyện nói bài ${L.n}`, sub: `${L.talk.title}, ${L.talk.turns} câu với AI`, href: `#${v.id}/${L.id}/luyen-noi` });
  return tasks;
}
