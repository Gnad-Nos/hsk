import { test } from "node:test";
import assert from "node:assert/strict";
import { LESSONS } from "./data.js";
import { EXERCISES } from "./exercises.js";
import { buildItem, gradeItem, pyFile, toneVariants, stripTone } from "./quiz.js";

const fill = (it, words) => it.blanks.forEach((b, i) => { b.pick = b.opts.indexOf(words[i]); });

test("mọi câu đều giải được, không có lựa chọn trùng", () => {
  for (const L of LESSONS) {
    assert.ok(EXERCISES[L.id]?.length, L.id);
    for (const ex of EXERCISES[L.id]) for (const raw of ex.items) {
      const it = buildItem(raw, ex), where = `${L.id} / ${ex.title} / ${raw.text ?? raw.zh ?? raw.pair}`;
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
