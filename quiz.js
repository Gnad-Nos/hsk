// Phần logic thuần của bài tập (không đụng DOM), test bằng: node --test

const TONES = { "ā":"a1","á":"a2","ǎ":"a3","à":"a4","ē":"e1","é":"e2","ě":"e3","è":"e4","ī":"i1","í":"i2","ǐ":"i3","ì":"i4",
  "ō":"o1","ó":"o2","ǒ":"o3","ò":"o4","ū":"u1","ú":"u2","ǔ":"u3","ù":"u4","ǖ":"ü1","ǘ":"ü2","ǚ":"ü3","ǜ":"ü4" };
const NO_NEUTRAL_FILE = /^(?!(de|dei|le|ma|ne)$)/; // chỉ 5 âm này có file thanh nhẹ

// Tên file ghi âm của một âm tiết (ü → uu, thanh nhẹ → 5).
export function pyFile(syl) {
  let tone = 5, base = "";
  for (const ch of syl.toLowerCase().normalize("NFC")) {
    const t = TONES[ch];
    if (t) { base += t[0]; tone = +t[1]; } else base += ch;
  }
  base = base.replace(/ü/g, "uu");
  if (tone === 5 && NO_NEUTRAL_FILE.test(base)) tone = 1; // shortcut: không có file thanh nhẹ thì đọc thanh 1
  return base + tone;
}

// "gǒu" → ["gōu","góu","gǒu","gòu"]
export function toneVariants(syl) {
  const mark = [...syl].find(ch => TONES[ch]);
  return Object.keys(TONES).filter(k => TONES[k][0] === TONES[mark][0]).map(k => syl.replace(mark, k));
}
export const stripTone = syl => syl.replace(/./gu, ch => TONES[ch]?.[0] ?? ch);

export function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Đưa cả ba kiểu câu về một dạng: parts xen kẽ chữ / chỗ trống, mỗi chỗ trống có ans, opts, pick (chỉ số trong opts).
export function buildItem(raw, ex = {}) {
  let { text, opts = ex.bank, py } = raw;
  if (raw.pair) {
    py = raw.pair[Math.floor(Math.random() * 2)];
    text = `{${py.replace(/\|/g, "")}}`;
    opts = raw.pair.map(p => p.replace(/\|/g, ""));
  }
  if (raw.zh) {
    const words = raw.zh.split(" "), isWord = w => /\p{Script=Han}/u.test(w);
    text = words.map(w => isWord(w) ? `{${w}}` : w).join("");
    opts = shuffle(words.filter(isWord));
  } else if (raw.opts) opts = shuffle(opts);
  const blanks = [];
  const parts = text.split(/\{([^}]+)\}/).map((s, i) => {
    if (i % 2 === 0) return s;
    const ans = s.split("/");
    blanks.push({ ans, opts: ex.tones ? toneVariants(ans[0]) : opts, pick: null });
    return blanks.at(-1);
  });
  return { ...raw, py, parts, blanks, once: !!raw.zh, active: 0 };
}
// Ghép một đề thi thử từ nhiều nguồn cùng cấu trúc: đề chung của cấp đứng đầu, rồi luyện đề của từng bài, bài mới nhất đứng cuối.
// Phần nào cũng có câu của bài mới nhất; các câu còn lại chia đều cho những nguồn ít được lấy nhất.
export function drawExam(sources, size = 5) {
  const used = new Map(sources.map(s => [s, 0])), newest = sources.at(-1);
  return sources[0].map(({ title, hint }, i) => {
    // mỗi câu mang theo lựa chọn của đề gốc, nên trộn đề không sinh ra hai đáp án cùng đúng; raw: câu gốc, để ghi vào Câu sai
    const pool = new Map(sources.map(s => [s, shuffle(s[i].items).map(it => ({ ...it, opts: it.opts ?? s[i].bank, raw: it }))]));
    const items = [];
    while (items.length < size) {
      const left = shuffle(sources.filter(s => pool.get(s).length)).sort((a, b) => used.get(a) - used.get(b));
      const from = !items.length && pool.get(newest).length ? newest : left[0];
      if (!from) break;
      items.push(pool.get(from).pop());
      used.set(from, used.get(from) + 1);
    }
    return { title, hint, items };
  });
}
export const picked = b => b.pick === null ? "" : b.opts[b.pick];

// Kết quả đúng/sai của từng chỗ trống.
export function gradeItem(it) {
  if (it.alts?.includes(it.blanks.map(picked).join(""))) return it.blanks.map(() => true);
  return it.blanks.map(b => b.ans.includes(picked(b)));
}
