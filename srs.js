// Lặp lại ngắt quãng kiểu Anki. Mỗi từ nhớ đúng thì lên một bậc và lâu hơn mới gặp lại; quên thì về bậc 0, học lại ngay.
// Lưu cạnh điểm bài tập: khóa "hsk1:sr:624b-673a" (mã của từng chữ Hán), giá trị "số phút lần ôn cuối:bậc".
export const DAYS = [0, 1, 3, 7, 16, 35, 90];
const HOUR = 36e5, MAX_DUE = 20, NEW_WORDS = 5;

// Ngày mới bắt đầu lúc 4 giờ sáng giờ Việt Nam (UTC+7-4 = +3 giờ, giống due_reminders), dù máy đặt múi giờ nào: học khuya hôm nay thì sáng mai đã tính là hôm sau.
export const dayOf = ms => Math.floor((ms + 3 * HOUR) / (24 * HOUR));
export const srKey = (level, hz) => `${level}:sr:${[...hz].map(c => c.codePointAt(0).toString(16)).join("-")}`;
export function parseCard(value) {
  const m = /^(\d+):([0-6])$/.exec(value ?? "");
  return m && { last: m[1] * 6e4, box: +m[2] };
}
export const cardValue = c => `${Math.floor(c.last / 6e4)}:${c.box}`;
const dueDay = c => dayOf(c.last) + DAYS[c.box];
export const isDue = (c, now) => dueDay(c) <= dayOf(now);
export function gradeCard(card, ok, now) {
  if (ok && card && !isDue(card, now)) return card; // ôn trước hạn mà đúng thì giữ nguyên lịch
  return { last: now, box: ok ? Math.min((card?.box ?? 0) + 1, DAYS.length - 1) : 0 };
}
export function whenText(days) {
  return days <= 0 ? "Lát nữa gặp lại từ này." : days === 1 ? "Ngày mai gặp lại từ này." : `Gặp lại từ này sau ${days} ngày.`;
}
export const daysLeft = (c, now) => dueDay(c) - dayOf(now);

// Từ của các bài, mỗi từ một lần; từ có ở hai bài thì lấy theo bài sau. Bài có level riêng (Từ của tôi) thì lưu lịch theo level đó.
function pool(level, lessons, get) {
  const all = new Map();
  for (const L of lessons) for (const w of L.words) {
    const card = parseCard(get(srKey(L.level ?? level, w[0])));
    if (!card && all.get(w[0])?.card) continue; // đã học ở cấp khác thì giữ lịch cũ, kẻo mất lượt ôn
    all.delete(w[0]); // xóa rồi thêm để giữ đúng thứ tự của bài
    all.set(w[0], { w, from: L, level: L.level ?? level, card });
  }
  return [...all.values()];
}
export const dueCount = (level, lessons, get, now) => pool(level, lessons, get).filter(x => x.card && isDue(x.card, now)).length;
// Một lượt học: từ đến hạn (quá hạn lâu nhất trước) rồi vài từ mới của bài. all = ôn trước cả bài dù chưa đến hạn.
// Trong một bài chỉ hỏi từ của bài đó; từ bài cũ đến hạn thì ôn ở trang Ôn tập (lesson = null) hoặc ở bài cũ.
export function buildSession({ level, lessons, lesson, get, now, all = false }) {
  const words = pool(level, lessons, get), own = x => x.from === lesson;
  if (all) return words.filter(own);
  return [...words.filter(x => x.card && isDue(x.card, now) && (!lesson || own(x))).sort((a, b) => dueDay(a.card) - dueDay(b.card)).slice(0, MAX_DUE),
    ...words.filter(x => own(x) && !x.card).slice(0, NEW_WORDS).map(x => ({ ...x, isNew: true }))];
}
// Một lượt Ôn nhanh: từ đến hạn trước, còn chỗ thì thêm từ chưa ôn nhanh lần nào, bài mới học trước.
export function quickSession({ lessons, get, now }) {
  const words = pool("", lessons, get), at = x => lessons.indexOf(x.from);
  return [...words.filter(x => x.card && isDue(x.card, now)).sort((a, b) => dueDay(a.card) - dueDay(b.card)), ...words.filter(x => !x.card).sort((a, b) => at(b) - at(a))].slice(0, MAX_DUE);
}
// Lần ôn sắp tới: { days, count } hoặc null khi chưa học từ nào.
export function nextReview(level, lessons, get, now) {
  const left = pool(level, lessons, get).filter(x => x.card).map(x => Math.max(0, daysLeft(x.card, now))), days = Math.min(...left);
  return left.length ? { days, count: left.filter(d => d === days).length } : null;
}
