import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "./levels.js";
import { merge } from "./account.js";
import { recent } from "./chat.js";
import { buildItem, gradeItem, pyFile, toneVariants, stripTone } from "./quiz.js";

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
});

test("chat: chỉ gửi phần cuối và ảnh mới nhất, câu hỏi hiện tại luôn còn", () => {
  const u = (text, image) => ({ role: "user", text, image }), a = text => ({ role: "assistant", text });
  const out = recent([u("1", "cũ"), a("2"), u("3", "mới"), a("4"), u("5")]);
  assert.deepEqual(out.map(m => m.image), [undefined, undefined, "mới", undefined, undefined]);
  assert.equal(out.at(-1).text, "5");
  assert.equal(recent(Array.from({ length: 21 }, (_, i) => i % 2 ? a("x") : u("x"))).length, 8);
  assert.deepEqual(recent([u("a".repeat(5000)), a("b".repeat(4000)), u("c")]).map(m => m.text[0]), ["b", "c"]);
});
