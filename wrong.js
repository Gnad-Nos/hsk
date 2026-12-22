// Câu sai: nhớ câu nào làm sai ở bài tập, luyện đề, thi thử, Luyện thêm để làm lại; làm đúng thì bỏ ra.
// Mỗi bài tập một khóa "hsk1:wr:bai6:0", giá trị "số phút lần chấm cuối:số", trong đó bit thứ i của số là câu thứ i còn sai.
import { LEVELS } from "./levels.js";
import { TRACKS } from "./them/index.js";

const sources = [
  ...LEVELS.flatMap(v => [
    ...v.lessons.flatMap(L => [...L.exercises.map((ex, i) => [`${v.id}:wr:${L.id}:${i}`, ex, `Bài ${L.n}, bài tập`]), ...L.exam.map((ex, i) => [`${v.id}:wr:${L.id}:de:${i}`, ex, `Bài ${L.n}, luyện đề`])]),
    ...v.exam.map((ex, i) => [`${v.id}:wr:thi-thu:${i}`, ex, `Thi thử HSK ${v.n}`])]),
  ...TRACKS.flatMap(t => t.units.flatMap(u => u.exercises.map((ex, i) => [`hskx:wr:${t.id}:${u.id}:${i}`, ex, `${t.name}, ${u.title}`]))),
];
const place = new Map(sources.flatMap(([key, ex]) => ex.items.map((raw, i) => [raw, { key, bit: 1 << i }])));
const parse = v => { const m = /^(\d+):(\d+)$/.exec(v ?? ""); return { at: +(m?.[1] ?? 0), bits: +(m?.[2] ?? 0) }; };

// answers: [câu gốc, đúng hay sai]. Câu trong đề thi thử mang theo câu gốc ở trường raw.
export function markAnswers(answers, store, now) {
  const next = new Map();
  for (const [raw, ok] of answers) {
    const { key, bit } = place.get(raw.raw ?? raw), bits = next.get(key) ?? parse(store.get(key)).bits;
    next.set(key, ok ? bits & ~bit : bits | bit);
  }
  for (const [key, bits] of next) if (bits !== parse(store.get(key)).bits) store.set(key, `${Math.floor(now / 6e4)}:${bits}`);
}
// Các phần chỉ còn câu sai, sai gần đây nhất đứng trước. Bài tập cùng tên gộp một phần để bấm Kiểm tra một lần; Luyện thêm thì không gộp giữa các bài, vì tên chỉ là "Phần 1".
// from: câu lấy từ đâu. Câu mang theo lựa chọn và câu gốc của mình, giống drawExam.
export function wrongExercises(get) {
  const groups = new Map();
  for (const { key, ex, from, bits } of sources.map(([key, ex, from]) => ({ key, ex, from, ...parse(get(key)) })).filter(x => x.bits).sort((a, b) => b.at - a.at)) {
    const items = ex.items.filter((_, i) => bits & (1 << i)).map(raw => ({ ...raw, opts: raw.opts ?? ex.bank, raw }));
    if (!items.length) continue;
    const id = JSON.stringify([ex.title, ex.tones, key.startsWith("hskx") && from]), group = groups.get(id);
    if (!group) groups.set(id, { title: ex.title, hint: ex.hint, tones: ex.tones, from, items });
    else { group.items.push(...items); group.hint ??= ex.hint; if (group.from !== from) group.from = "Từ nhiều bài"; }
  }
  return [...groups.values()];
}
export const wrongCount = get => wrongExercises(get).reduce((n, ex) => n + ex.items.length, 0);
