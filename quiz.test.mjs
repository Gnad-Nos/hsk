import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, globSync } from "node:fs";
import { LEVELS } from "./levels.js";
import { TRACKS } from "./them/index.js";
import { merge } from "./account.js";
import { recent } from "./chat.js";
import { checkWriting, promptOf } from "./write.js";
import { plain } from "./mywords.js";
import { DAYS, buildSession, cardValue, daysLeft, dueCount, gradeCard, isDue, nextReview, parseCard, quickSession, srKey } from "./srs.js";
import { meaningsFor, quickGet } from "./quick.js";
import { doneToday, markToday, planToday } from "./today.js";
import { markAnswers, wrongCount, wrongExercises } from "./wrong.js";
import { toPinyin } from "./pinyin.js";
import { buildItem, drawExam, gradeItem, pyFile, toneVariants, stripTone } from "./quiz.js";

const fill = (it, words) => it.blanks.forEach((b, i) => { b.pick = b.opts.indexOf(words[i]); });

test("mọi câu đều giải được, không có lựa chọn trùng", () => {
  for (const level of LEVELS) for (const L of level.lessons) assert.ok(L.words.length && L.sub.includes(" · "), `${level.id} / ${L.id}`);
  const types = readFileSync(new URL("app.js", import.meta.url), "utf8").match(/const POS = \{([^}]+)\}/)[1];
  for (const level of LEVELS) for (const L of level.lessons) for (const w of L.words) for (const p of w[2].split(" ")) assert.ok(types.includes(` ${p}: "`), `${w[0]}: từ loại ${p} chưa có tên trong app.js`);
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

test("luyện thêm: câu nào cũng giải được, mã không trùng, khóa lưu điểm hợp lệ", () => {
  for (const t of TRACKS) for (const u of t.units) for (const [i, ex] of u.exercises.entries()) {
    assert.match(`hskx:${t.id}:${u.id}:${i}`, /^hsk[a-z0-9:-]{1,40}$/);
    for (const raw of ex.items) {
      const it = buildItem(raw, ex), where = `${t.id} / ${u.id} / ${ex.title} / ${raw.text ?? raw.zh}`;
      for (const b of it.blanks) {
        assert.ok(b.opts.includes(b.ans[0]), where + " thiếu " + b.ans[0]);
        if (!it.once) assert.equal(new Set(b.opts).size, b.opts.length, where + " trùng lựa chọn");
      }
      fill(it, it.blanks.map(b => b.ans[0]));
      assert.ok(gradeItem(it).every(Boolean), where);
      if (raw.zh) {
        assert.ok(raw.vi && raw.note, where + " thiếu nghĩa hoặc pinyin");
        for (const alt of raw.alts ?? []) assert.equal([...alt].sort().join(""), [...raw.zh.replace(/[^\p{Script=Han}]/gu, "")].sort().join(""), where + " cách sắp khác sai chữ");
      }
    }
  }
  const ids = TRACKS.flatMap(t => [t.id, ...t.units.map(u => `${t.id}/${u.id}`)]);
  assert.equal(new Set(ids).size, ids.length);
  for (const u of TRACKS.find(t => t.id === "chu-han").units) for (const r of u.radicals) assert.ok(r.chars.length >= 3 && r.chars.every(c => c.hz && c.hv && c.vi), r.radical);
  for (const u of TRACKS.find(t => t.id === "luyen-noi").units) assert.ok(u.lines.every(l => l.length === 4), u.id);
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
  assert.deepEqual(merge([row("hsk1:sr:624b", "300:1")], [row("hsk1:sr:624b", "200:5")]).toRemote, [row("hsk1:sr:624b", "300:1")]); // lần ôn mới hơn thắng, dù bậc thấp hơn
  assert.deepEqual(merge([row("hsk1:sr:624b", "200:5")], [row("hsk1:sr:624b", "300:0")]).toLocal, [row("hsk1:sr:624b", "300:0")]);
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

test("luyện viết: câu hỏi không lộ chữ Hán", () => {
  for (const v of LEVELS) for (const L of v.lessons) for (const w of L.words) assert.ok(promptOf(w) && !/\p{Script=Han}/u.test(promptOf(w)), w[0]);
});

// Mốc tháng 12/2026 theo giờ Việt Nam, để máy ở múi giờ nào cũng chạy ra như nhau.
const vn = (day, hour) => Date.UTC(2026, 11, day, hour - 7);
test("lịch ôn: nhớ thì giãn dần, quên thì về đầu, ôn sớm không đổi lịch", () => {
  const at = (d, h = 20) => vn(16 + d, h);
  let c = null, d = 0;
  for (const gap of DAYS.slice(1)) {
    c = gradeCard(c, true, at(d));
    assert.equal(daysLeft(c, at(d)), gap);
    assert.equal(isDue(c, at(d + gap - 1)), false);
    assert.equal(isDue(c, at(d + gap, 7)), true); // tối học, sáng ngày đến hạn đã ôn được
    assert.deepEqual(gradeCard(c, true, at(d + gap - 1)), c);
    d += gap;
  }
  assert.equal(gradeCard(c, true, at(d)).box, DAYS.length - 1);
  const lost = gradeCard(c, false, at(d));
  assert.equal(lost.box, 0);
  assert.ok(isDue(lost, at(d)));
  assert.equal(daysLeft(gradeCard(lost, true, at(d)), at(d)), 1);
  assert.equal(isDue(gradeCard(null, true, at(0, 23)), at(1, 2)), false); // 2 giờ sáng vẫn là đêm hôm trước
  assert.deepEqual(parseCard(cardValue(c)), c);
  for (const bad of [null, "", "x", "5", "1:9", "9"]) assert.equal(parseCard(bad), null);
});

test("lượt học: từ đến hạn của bài trước, rồi 5 từ mới; từ bài cũ chỉ ôn ở trang Ôn tập, không trùng từ, khóa lưu được", () => {
  const v = LEVELS[0], L = v.lessons[5], now = vn(20, 12), db = new Map(), get = k => db.get(k) ?? null;
  const put = (hz, days, box) => db.set(srKey(v.id, hz), cardValue({ last: now - days * 864e5, box }));
  const open = o => buildSession({ level: v.id, lessons: v.lessons, lesson: L, get, now, ...o });
  assert.deepEqual(open().map(x => [x.w[0], x.isNew]), L.words.slice(0, 5).map(w => [w[0], true]));
  put("你", 1, 1); put("好", 9, 2); put("手机", 1, 2);
  const s = open();
  assert.deepEqual(s.map(x => x.w[0]), L.words.slice(1, 6).map(w => w[0])); // 好, 你 của Bài 1 không chen vào Bài 6
  put("手机", 3, 2);
  assert.deepEqual(open().map(x => x.w[0]).slice(0, 1), ["手机"]);
  put("手机", 1, 2);
  assert.equal(dueCount(v.id, v.lessons, get, now), 2);
  assert.deepEqual(nextReview(v.id, [L], get, now), { days: 2, count: 1 });
  assert.deepEqual(open({ lesson: null }).map(x => x.w[0]), ["好", "你"]);
  assert.equal(open({ all: true }).length, L.words.length);
  const two = [{ level: "hsk1", words: [["水", "shuǐ", "", "nước"]] }, { level: "hsk2", words: [["水", "shuǐ", "", "nước"]] }];
  put("水", 1, 1);
  assert.equal(dueCount("", two, get, now), 1); // từ học ở HSK 1 vẫn được nhắc dù HSK 2 cũng có từ đó
  for (const x of LEVELS) for (const y of x.lessons) for (const w of y.words) assert.match(srKey(x.id, w[0]), /^hsk[a-z0-9:-]{1,40}$/);
});

test("ôn nhanh: lịch riêng, từ đến hạn trước, từ mới lấy từ bài học gần nhất", () => {
  const day = 864e5, now = vn(22, 12), saved = new Map(), get = quickGet(k => saved.get(k));
  const lessons = LEVELS[0].lessons.map(L => ({ ...L, level: "hsk1" })), key = hz => srKey("hsk1", hz);
  const run = xs => quickSession({ lessons: xs, get, now }).map(x => x.w[0]);
  saved.set(key("你"), cardValue({ last: now - 9 * day, box: 1 })); // lịch viết tay không tính vào ôn nhanh
  assert.equal(dueCount("", lessons, get, now), 0);
  assert.equal(run(lessons).length, 20);
  assert.equal(run(lessons)[0], LEVELS[0].lessons.at(-1).words[0][0]);
  saved.set(key("好").replace(":sr:", ":qr:"), cardValue({ last: now - 2 * day, box: 1 }));
  saved.set(key("我").replace(":sr:", ":qr:"), cardValue({ last: now, box: 3 }));
  assert.equal(run(lessons)[0], "好");
  assert.ok(!run(lessons.slice(0, 1)).includes("我"));
  assert.equal(run([]).length, 0);
  assert.deepEqual(merge([{ key: "hsk1:qr:624b", value: "300:1" }], [{ key: "hsk1:qr:624b", value: "200:5" }]).toRemote, [{ key: "hsk1:qr:624b", value: "300:1" }]);
});

test("ôn nhanh: từ nào cũng có 4 nghĩa khác nhau, đúng một nghĩa, không lộ chữ Hán", () => {
  const words = LEVELS.flatMap(v => v.lessons.flatMap(L => L.words)), sense = hz => words.filter(x => x[0] === hz).map(promptOf);
  for (const w of words) for (let i = 0; i < 5; i++) {
    const opts = meaningsFor(w, words);
    assert.equal(new Set(opts).size, 4, w[0]);
    assert.equal(opts.filter(o => sense(w[0]).includes(o)).length, 1, w[0]); // từ có hai nghĩa thì nghĩa kia không được làm đáp án sai
    assert.ok(opts.every(o => o && !/\p{Script=Han}/u.test(o)), `${w[0]}: ${opts}`);
    if (w[1] === "tā") assert.equal(opts.filter(o => words.some(x => x[1] === "tā" && promptOf(x) === o)).length, 1);
  }
  assert.equal(meaningsFor(["桃子", "táozi", "", "quả đào"], words).length, 4); // từ tự thêm không có từ loại
});

test("câu sai: sai thì lưu, đúng thì bỏ ra, câu trong đề thi thử về đúng chỗ", () => {
  const saved = new Map(), store = { get: k => saved.get(k) ?? null, set: (k, v) => saved.set(k, v) }, v = LEVELS[0], [ex0, ex1] = v.lessons[0].exercises;
  const mark = (ex, wrong, min) => markAnswers(ex.items.map((raw, i) => [raw, !wrong.includes(i)]), store, min * 6e4);
  mark(ex0, [], 1);
  assert.equal(saved.size, 0); // đúng hết thì không ghi gì
  mark(ex0, [1, 3], 2); mark(ex1, [0], 3);
  assert.deepEqual(wrongExercises(store.get).map(x => x.title), [ex1.title, ex0.title]); // sai gần đây đứng trước
  assert.deepEqual(wrongExercises(store.get)[1].items.map(x => x.raw), [ex0.items[1], ex0.items[3]]);
  markAnswers([[ex0.items[1], true]], store, 4 * 6e4);
  assert.equal(wrongCount(store.get), 2);
  mark(ex0, [], 5); mark(ex1, [], 5);
  assert.equal(wrongCount(store.get), 0);
  const exam = drawExam([v.exam, ...v.lessons.map(L => L.exam).filter(x => x.length)]);
  markAnswers(exam.flatMap(ex => ex.items.map(raw => [raw, false])), store, 6 * 6e4);
  assert.equal(wrongCount(store.get), exam.reduce((n, ex) => n + ex.items.length, 0));
  assert.equal(wrongExercises(store.get).length, exam.length); // cùng dạng thì gộp một phần
  for (const ex of wrongExercises(store.get)) for (const raw of ex.items) assert.ok(buildItem(raw, ex).blanks.every(b => b.opts.includes(b.ans[0]))); // tách riêng câu vẫn đủ lựa chọn
  saved.set("hsk1:wr:bai1:0", "hỏng");
  wrongCount(store.get);
});

test("câu sai: mọi câu đều lưu được trong giới hạn của máy chủ", () => {
  const saved = new Map(), store = { get: k => saved.get(k) ?? null, set: (k, v) => saved.set(k, v) };
  const every = [...LEVELS.flatMap(v => [...v.exam, ...v.lessons.flatMap(L => [...L.exercises, ...L.exam])]), ...TRACKS.flatMap(t => t.units.flatMap(u => u.exercises))];
  assert.ok(every.every(ex => ex.items.length <= 30)); // mỗi câu một bit
  markAnswers(every.flatMap(ex => ex.items.map(raw => [raw, false])), store, Date.now());
  assert.equal(wrongCount(store.get), every.reduce((n, ex) => n + ex.items.length, 0));
  for (const [k, x] of saved) { assert.match(k, /^hsk[a-z0-9:-]{1,40}$/); assert.ok(x.length <= 40); }
  assert.deepEqual(merge([{ key: "hsk1:wr:bai1:0", value: "300:0" }], [{ key: "hsk1:wr:bai1:0", value: "200:7" }]).toRemote, [{ key: "hsk1:wr:bai1:0", value: "300:0" }]); // sửa xong ở máy này thì không bị máy kia trả lại
});

test("hôm nay: chọn việc, đánh dấu, sang ngày mới thì làm lại từ đầu", () => {
  const saved = new Map(), store = { get: k => saved.get(k) ?? null, set: (k, x) => saved.set(k, x) }, noon = vn(22, 12);
  markToday(store, "o", noon); markToday(store, "h", noon); markToday(store, "o", noon);
  assert.equal(doneToday(store.get, noon), "oh");
  assert.equal(doneToday(store.get, vn(23, 3)), "oh"); // 3 giờ sáng vẫn là hôm trước
  assert.equal(doneToday(store.get, vn(23, 5)), "");
  for (const [k, x] of saved) { assert.match(k, /^hsk[a-z0-9:-]{1,40}$/); assert.ok(x.length <= 40); }

  const v = LEVELS[0], L = v.lessons[0], last = v.lessons.at(-1);
  const plan = o => planToday({ quick: 0, write: 0, ready: 0, wrong: 0, v, L, best: () => null, done: "", ...o }), ids = o => plan(o).map(t => t.id + (t.done ? "✓" : ""));
  assert.deepEqual(ids(), ["h", "n"]); // người mới: chưa có từ để ôn
  assert.deepEqual(ids({ ready: 20 }), ["o", "h", "n"]);
  assert.deepEqual(ids({ ready: 20, wrong: 3 }), ["o", "h", "s"]);
  assert.deepEqual(ids({ done: "ohs" }), ["o✓", "h✓", "s✓"]); // làm hết câu sai thì việc đó vẫn ở lại, đã đánh dấu
  assert.deepEqual(ids({ wrong: 3, done: "n" }), ["h", "n✓"]);
  assert.equal(plan({ write: 4 })[0].href, "#on-tap/luyen-viet");
  assert.equal(plan({ write: 4, quick: 2, ready: 2 })[0].href, "#on-tap");
  const step = o => plan(o).find(t => t.id === "h").href;
  assert.equal(step(), "#hsk1/bai1");
  assert.equal(step({ best: (id, i) => i ? null : "0" }), "#hsk1/bai1/bai-tap");
  const withExam = v.lessons.find(x => x.exam.length);
  assert.equal(step({ L: withExam, best: id => id.endsWith(":de") ? null : "1" }), `#hsk1/${withExam.id}/luyen-de`);
  assert.equal(step({ best: () => "1" }), "#hsk1/bai2");
  assert.equal(step({ L: last, best: () => "1" }), "#hsk1/thi-thu");
});

test("chấm chữ viết", () => {
  const words = LEVELS[0].lessons.flatMap(L => L.words), w = hz => words.find(x => x[0] === hz);
  assert.equal(checkWriting(w("手机"), " 手 机\n", words).ok, true);
  assert.deepEqual(checkWriting(w("手机"), "毛机", words), { ok: false, word: w("手机"), marks: [false, true], read: "毛机" });
  assert.equal(checkWriting(w("手机"), "??", words).read, "");
  assert.deepEqual(checkWriting(w("手机"), "手", words).marks, [false, false]);
  assert.equal(checkWriting(w("星期日"), "星期天", words).word[0], "星期天"); // cùng nghĩa "chủ nhật"
});

test("tìm từ đã thêm không cần gõ dấu", () => {
  assert.equal(plain("Quả Đào"), "qua dao");
  assert.equal(plain("píngguǒ"), "pingguo");
});

test("luyện nói: bài nào cũng có tình huống, vừa giới hạn máy chủ, câu mở đầu và gợi ý chỉ dùng chữ đã học", () => {
  for (const v of LEVELS.filter(x => x.lessons.some(L => L.talk))) for (const [i, L] of v.lessons.entries()) {
    const words = v.lessons.slice(0, i + 1).flatMap(x => x.words.map(w => w[0])).join(" "), known = new Set(words + "一二三四五六七八九十越南李文安妮白");
    assert.ok(L.talk, L.id);
    assert.ok(L.talk.scene.length <= 600 && words.length <= 3000 && L.talk.turns <= 10, L.id);
    assert.equal(L.talk.ideas.length, 2);
    for (const x of [L.talk.open, ...L.talk.ideas]) {
      assert.ok(x.pinyin && x.meaning, x.hanzi);
      assert.deepEqual([...x.hanzi].filter(c => /\p{Script=Han}/u.test(c) && !known.has(c)), [], `${L.id}: ${x.hanzi}`);
    }
  }
});

test("file JS nào cũng có trong sw.js (dùng khi mất mạng) và được tải sẵn trong index.html", () => {
  const read = f => readFileSync(new URL(f, import.meta.url), "utf8");
  const files = globSync(["*.js", "hsk*/*.js", "them/*.js"], { cwd: new URL(".", import.meta.url) }).filter(f => f !== "sw.js").sort();
  const cached = read("sw.js").match(/const FILES = (\[.*?\]);/)[1];
  assert.deepEqual(JSON.parse(cached).filter(f => f.endsWith(".js")).sort(), files);
  assert.deepEqual([...read("index.html").matchAll(/rel="modulepreload" href="(.+?)"/g)].map(m => m[1]).sort(), files.filter(f => f !== "theme.js" && f !== "pinyin.js")); // pinyin.js chỉ tải khi Luyện nói
});

test("font gọn có đủ chữ Hán của web; thiếu thì chạy lại fonts/build.py", () => {
  const read = f => readFileSync(new URL(f, import.meta.url), "utf8"), have = new Set(read("fonts/chars.txt"));
  const files = [...globSync(["*.js", "hsk*/*.js", "them/*.js"], { cwd: new URL(".", import.meta.url) }).filter(f => f !== "pinyin.js"), "index.html"]; // bảng tra pinyin không phải chữ hiện trên web
  const missing = new Set(files.flatMap(f => [...read(f)].filter(c => /[\u4e00-\u9ffe]/.test(c) && !have.has(c))));
  assert.equal([...missing].join(""), "");
});

test("pinyin của câu máy nghe: khớp pinyin tự viết trong mọi tình huống Luyện nói", () => {
  const letters = s => s.toLowerCase().replace(/[^\p{L}]/gu, "");
  for (const v of LEVELS) for (const L of v.lessons) for (const x of L.talk ? [L.talk.open, ...L.talk.ideas] : [])
    assert.equal(letters(toPinyin(x.hanzi, v.lessons.flatMap(l => l.words))), letters(x.pinyin), x.hanzi);
  assert.equal(toPinyin("我不会做饭，6点睡觉。"), "Wǒ bú huì zuò fàn, 6 diǎn shuìjiào."); // từ có cách đọc riêng, số để nguyên, 不 đổi thanh
  assert.equal(toPinyin("OK 龘"), "OK 龘");
});
