import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "./levels.js";
import { merge } from "./account.js";
import { recent } from "./chat.js";
import { checkWriting, promptOf, writingDeck } from "./write.js";
import { buildItem, drawExam, gradeItem, pyFile, toneVariants, stripTone } from "./quiz.js";

const fill = (it, words) => it.blanks.forEach((b, i) => { b.pick = b.opts.indexOf(words[i]); });

test("mọi câu đều giải được, không có lựa chọn trùng", () => {
  for (const level of LEVELS) for (const L of level.lessons) assert.ok(L.words.length && L.sub.includes(" · "), `${level.id} / ${L.id}`);
  for (const level of LEVELS) for (const L of [...level.lessons, { id: "thi-thu", exercises: [], exam: level.exam }]) {
    for (const ex of [...L.exercises, ...L.exam]) for (const raw of ex.items) {
      const it = buildItem(raw, ex), where = `${level.id} / ${L.id} / ${ex.title} / ${raw.text ?? raw.zh ?? raw.pair}`;
      assert.ok(it.blanks.length, where);
      for (const b of it.blanks) {
        assert.ok(b.opts.includes(b.ans[0]), where + " thiếu " + b.ans[0]);
        if (!it.once) assert.equal(new Set(b.opts).size, b.opts.length, where);
      }
      fill(it, it.blanks.map(b => b.ans[0]));
      assert.ok(gradeItem(it).every(Boolean), where);
      // cách ghép khác phải dùng đúng bộ chữ của câu gốc
      if (raw.zh) for (const alt of raw.alts ?? [])
        assert.equal([...alt].sort().join(""), [...it.opts ?? it.blanks[0].opts].join("").split("").sort().join(""), where);
    }
  }
});

test("mã cấp và mã bài không trùng", () => {
  const ids = LEVELS.flatMap(v => [v.id, ...v.lessons.map(L => `${v.id}/${L.id}`)]);
  assert.equal(new Set(ids).size, ids.length);
});

test("chấm điểm", () => {
  const it = buildItem({ text: "{bú/bù} {pà}", opts: ["bú", "bù", "pà", "bà"] });
  fill(it, ["bù", "bà"]);
  assert.deepEqual(gradeItem(it), [true, false]);
  const alt = buildItem({ zh: "谁 是 老师 ？", alts: ["老师是谁"] });
  fill(alt, ["老师", "是", "谁"]);
  assert.ok(gradeItem(alt).every(Boolean));
  fill(alt, ["是", "谁", "老师"]);
  assert.ok(!gradeItem(alt).every(Boolean));
});

test("pinyin", () => {
  assert.deepEqual(toneVariants("gǒu"), ["gōu", "góu", "gǒu", "gòu"]);
  assert.equal(stripTone("lǚ"), "lü");
  assert.equal(pyFile("lǚ"), "luu3");
  assert.equal(pyFile("le"), "le5");
  assert.equal(pyFile("zi"), "zi1");
});

test("gộp điểm máy này với tài khoản: không bao giờ làm mất điểm cao hơn", () => {
  const row = (key, value) => ({ key, value });
  const { toLocal, toRemote } = merge([row("hsk1:bai1:0", "9"), row("hsk1:bai1:1", "2"), row("hsk:last", "hsk1/bai1")],
    [row("hsk1:bai1:0", "10"), row("hsk1:bai1:2", "4"), row("hsk:last", "hsk1/bai4")]);
  assert.deepEqual(toLocal, [row("hsk1:bai1:0", "10"), row("hsk:last", "hsk1/bai4"), row("hsk1:bai1:2", "4")]);
  assert.deepEqual(toRemote, [row("hsk1:bai1:1", "2")]);
  assert.deepEqual(merge([row("hsk:speed", "1.25")], [row("hsk:speed", "0.75")]), { toLocal: [row("hsk:speed", "0.75")], toRemote: [] }); // cài đặt không lấy số lớn hơn
});

test("chat: chỉ gửi phần cuối và ảnh mới nhất, câu hỏi hiện tại luôn còn", () => {
  const u = (text, image) => ({ role: "user", text, image }), a = text => ({ role: "assistant", text });
  const out = recent([u("1", "cũ"), a("2"), u("3", "mới"), a("4"), u("5")]);
  assert.deepEqual(out.map(m => m.image), [undefined, undefined, "mới", undefined, undefined]);
  assert.equal(out.at(-1).text, "5");
  assert.equal(recent(Array.from({ length: 21 }, (_, i) => i % 2 ? a("x") : u("x"))).length, 8);
  assert.deepEqual(recent([u("a".repeat(5000)), a("b".repeat(4000)), u("c")]).map(m => m.text[0]), ["b", "c"]);
});

test("đề thi thử tự có câu của mọi bài, bài mới phải có luyện đề", () => {
  for (const v of LEVELS.filter(x => x.exam.length)) {
    const from = v.lessons.findIndex(L => L.exam.length);
    for (const L of v.lessons.slice(from)) // sách không có đề cho các bài đầu
      assert.deepEqual(L.exam.map(p => p.items.length), [3, 2, 3, 2, 3, 3, 2, 2], `${v.id}/${L.id} thiếu luyện đề trong exams.js`);
    const sources = [v.exam, ...v.lessons.slice(from).map(L => L.exam)];
    const key = it => [it.say, it.text].join("|"), owner = new Map(sources.flatMap(s => s.flatMap((p, i) => p.items.map(it => [i + key(it), s]))));
    assert.equal(owner.size, sources.flat().reduce((n, p) => n + p.items.length, 0), "hai bài có câu trùng nhau");
    for (let n = 0; n < 200; n++) {
      const exam = drawExam(sources), seen = new Set();
      exam.forEach((p, i) => {
        assert.equal(new Set(p.items.map(key)).size, 5);
        assert.ok(p.items.some(it => owner.get(i + key(it)) === sources.at(-1)), "thiếu câu của bài mới nhất");
        for (const raw of p.items) {
          seen.add(owner.get(i + key(raw)));
          const it = buildItem(raw, p);
          fill(it, it.blanks.map(b => b.ans[0]));
          assert.ok(gradeItem(it).every(Boolean), key(raw));
        }
      });
      assert.equal(seen.size, sources.length, "có bài không xuất hiện trong đề");
    }
  }
});

test("luyện viết: câu hỏi không lộ chữ Hán, đủ từ của bài, chỉ ôn bài đã học", () => {
  for (const v of LEVELS) for (const L of v.lessons) {
    const deck = writingDeck(v.lessons, L);
    assert.deepEqual(new Set(deck.slice(0, L.words.length).map(c => c.w[0])), new Set(L.words.map(w => w[0])));
    assert.ok(deck.slice(L.words.length).every(c => c.from < L.n));
    for (const { w } of deck) assert.ok(promptOf(w) && !/\p{Script=Han}/u.test(promptOf(w)), w[0]);
  }
});

test("chấm chữ viết", () => {
  const words = LEVELS[0].lessons.flatMap(L => L.words), w = hz => words.find(x => x[0] === hz);
  assert.equal(checkWriting(w("手机"), " 手 机\n", words).ok, true);
  assert.deepEqual(checkWriting(w("手机"), "毛机", words), { ok: false, word: w("手机"), marks: [false, true], read: "毛机" });
  assert.equal(checkWriting(w("手机"), "??", words).read, "");
  assert.deepEqual(checkWriting(w("手机"), "手", words).marks, [false, false]);
  assert.equal(checkWriting(w("星期日"), "星期天", words).word[0], "星期天"); // cùng nghĩa "chủ nhật"
});
