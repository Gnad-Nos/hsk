// Chạy: deno test --allow-env supabase/functions/explain/check.ts
import { handler } from "./index.ts";
const eq = (a: unknown, b: unknown) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} khác ${JSON.stringify(b)}`); };
// deno-lint-ignore no-explicit-any
let sent: any;
const good = { question: "你___什么名字？", correct: "叫", picked: "是" };
async function call(body: unknown, turn: Response, ai = new Response(JSON.stringify({ choices: [{ message: { content: "vì…" } }] }))) {
  let aiCalls = 0;
  globalThis.fetch = ((u: string, init: RequestInit) => Promise.resolve(u.includes("deepseek") ? (aiCalls++, sent = JSON.parse(init.body as string), ai) : turn)) as typeof fetch;
  const res = await handler(new Request("http://x", { method: "POST", body: JSON.stringify(body), headers: { Authorization: "Bearer t", apikey: "k" } }));
  return [res.status, await res.json(), aiCalls];
}
Deno.test("chỉ gọi AI khi được mời và còn lượt", async () => {
  Deno.env.set("SUPABASE_URL", "http://db"); Deno.env.set("DEEPSEEK_API_KEY", "bi-mat");
  eq(await call(good, new Response("19")), [200, { text: "vì…", left: 19 }, 1]);
  eq(await call(good, new Response("null")), [429, { error: "quota" }, 0]);
  eq(await call(good, new Response("{}", { status: 401 })), [401, { error: "auth" }, 0]);
  eq(await call({ ...good, question: "a".repeat(401) }, new Response("19")), [400, { error: "input" }, 0]);
  eq(await call({ ...good, picked: 5 }, new Response("19")), [400, { error: "input" }, 0]);
  eq(await call(good, new Response("19"), new Response("khóa bi-mat sai", { status: 401 })), [502, { error: "ai" }, 1]);
});

Deno.test("chat: gửi đúng ảnh và lịch sử, chặn đầu vào quá cỡ trước khi trừ lượt", async () => {
  const u = (text: string, image?: string) => ({ role: "user", text, image }), a = (text: string) => ({ role: "assistant", text });
  const pic = "data:image/jpeg;base64,/9j/4AAQ";
  eq(await call({ messages: [u("câu này nghĩa là gì?", pic), a("…"), u("còn chữ 号?")] }, new Response("7")), [200, { text: "vì…", left: 7 }, 1]);
  eq(sent.messages.map((m: { role: string }) => m.role), ["system", "user", "assistant", "user"]);
  eq(sent.messages[1].content, [{ type: "image_url", image_url: { url: pic } }, { type: "text", text: "câu này nghĩa là gì?" }]);
  eq(sent.messages[3].content, "còn chữ 号?");
  eq(await call({ messages: [u("hỏi")] }, new Response("null")), [429, { error: "quota" }, 0]);
  const bad = [[], "x", null, [a("x")], [u(" ")], [u("a".repeat(8001))], Array(9).fill(u("x")), [{ role: "system", text: "x" }, u("x")],
    [u("x", "https://example.com/a.jpg")], [u("x", "data:image/svg+xml;base64,AAAA")], [u("x", pic + "A".repeat(2_000_000))], [u("x", pic), u("y", pic)], [null, u("x")]];
  for (const messages of bad) eq(await call({ messages }, new Response("19")), [400, { error: "input" }, 0]);
});

Deno.test("luyện viết: gửi ảnh mà không lộ đáp án, chặn đầu vào sai trước khi trừ lượt", async () => {
  const drawing = "data:image/jpeg;base64,/9j/4AAQ";
  eq(await call({ drawing, count: 2, answer: "手机" }, new Response("7")), [200, { text: "vì…", left: 7 }, 1]);
  eq(sent.messages.length, 1);
  eq(sent.messages[0].content[0].image_url.url, drawing);
  eq(JSON.stringify(sent).includes("手机"), false);
  eq(await call({ drawing, count: 2 }, new Response("null")), [429, { error: "quota" }, 0]);
  for (const bad of [{ drawing, count: 0 }, { drawing, count: 7 }, { drawing, count: "2" }, { drawing }, { drawing: "https://x/a.jpg", count: 1 }, { drawing: null, count: 1 }])
    eq(await call(bad, new Response("19")), [400, { error: "input" }, 0]);
});

Deno.test("thêm từ: đọc chữ trước khi biết nghĩa, lọc kết quả lạ của AI", async () => {
  const drawing = "data:image/jpeg;base64,/9j/4AAQ", ask = { drawing, count: 2, meaning: "quả táo" };
  Deno.env.set("SUPABASE_URL", "http://db"); Deno.env.set("DEEPSEEK_API_KEY", "bi-mat");
  async function add(answers: string[], body: unknown = ask, turn = "7") {
    const seen: string[] = [];
    globalThis.fetch = ((u: string, init: RequestInit) => Promise.resolve(u.includes("deepseek")
      ? (seen.push(init.body as string), new Response(JSON.stringify({ choices: [{ message: { content: answers[seen.length - 1] } }] }))) : new Response(turn))) as typeof fetch;
    const res = await handler(new Request("http://x", { method: "POST", body: JSON.stringify(body), headers: { Authorization: "Bearer t" } }));
    return { status: res.status, data: await res.json(), seen };
  }
  const word = { hanzi: "苹果", pinyin: "píngguǒ", meaning: "quả táo" };
  const good = await add(["苹果", JSON.stringify({ real: true, match: true, pinyin: "píngguǒ", meaning: "quả táo", suggest: [] })]);
  eq(good.data, { text: "苹果", left: 7, word, match: true, suggest: [] });
  eq(good.seen.length, 2);
  eq(good.seen[0].includes("quả táo"), false); // lượt đọc chữ không được biết nghĩa
  const wrong = await add(["苹果", JSON.stringify({ real: true, match: false, pinyin: "píngguǒ", meaning: "quả táo", suggest: [{ hanzi: "橙子", pinyin: "chéngzi", meaning: "quả cam" }, { hanzi: "<b>", pinyin: "x", meaning: "y" }, word] })]);
  eq(wrong.data.suggest, [{ hanzi: "橙子", pinyin: "chéngzi", meaning: "quả cam" }]);
  eq((await add(["苹果", JSON.stringify({ real: false, match: true, pinyin: "a", meaning: "b" })])).data.match, false);
  eq((await add(["苹果", JSON.stringify({ real: true, match: true, pinyin: "píngguǒ", meaning: "táo 苹果" })])).data.word, null);
  const blank = await add(["苹?"]);
  eq([blank.data.word, blank.seen.length], [null, 1]);
  eq((await add(["苹果", "không phải JSON"])).status, 502);
  eq((await add([], ask, "null")).status, 429);
  for (const meaning of ["", " ", 5, "a".repeat(101), "táo 苹"]) eq((await add([], { ...ask, meaning })).status, 400);
  eq((await add([], { ...ask, count: 6 })).status, 400);
});

Deno.test("luyện viết sai: lượt đọc không biết đáp án, rồi mỗi ô sai hỏi riêng một lần", async () => {
  const jpg = (x: string) => `data:image/jpeg;base64,/9j/${x}`, drawing = jpg("4AAQ"), ask = { drawing, count: 2, answers: ["请问"], parts: [[jpg("1a"), jpg("1b")], [jpg("2a"), jpg("2b")]] };
  async function write(replies: string[], body: unknown = ask) {
    const seen: string[] = [];
    globalThis.fetch = ((u: string, init: RequestInit) => Promise.resolve(u.includes("deepseek")
      ? (seen.push(init.body as string), new Response(JSON.stringify({ choices: [{ message: { content: replies[seen.length - 1] } }] }))) : new Response("7"))) as typeof fetch;
    const res = await handler(new Request("http://x", { method: "POST", body: JSON.stringify(body), headers: { Authorization: "Bearer t" } }));
    return { status: res.status, data: await res.json(), seen };
  }
  const why = (x: string, same = false) => JSON.stringify({ seen: "…", same, why: x });
  const wrong = await write(["清问", "清", why("Bên trái sai bộ.")]);
  eq(wrong.data, { text: "清问", left: 7, why: ["Bên trái sai bộ.", ""] }); // ô đúng thì không giải thích
  eq(["请", "/1a", "/1b"].map(x => wrong.seen.map(s => s.includes(x))), [[false, false, true], [false, true, true], [false, false, true]]);
  eq(wrong.seen.slice(1).some(s => s.includes("/2a")), false);
  eq((await write(["?问", "请"])).data, { text: "请问", left: 7 }); // đọc lại riêng ô đó thì ra đúng
  eq((await write(["清"], { ...ask, count: 1, answers: ["请"], parts: [ask.parts[0]] })).seen.length, 2); // một chữ thì không đọc lại
  eq((await write(["请问"])).seen.length, 1);
  eq((await write(["星期天"], { ...ask, count: 3, answers: ["星期日", "星期天"], parts: Array(3).fill(ask.parts[0]) })).data, { text: "星期天", left: 7 });
  const unread = await write(["??", "?", "间", why("Thiếu 青."), why("", true)]);
  eq([unread.data.why[0], unread.data.why[1].includes("đọc nhầm")], ["Thiếu 青.", true]);
  eq((await write(["清问", "清", "không phải JSON"])).data, { text: "清问", left: 7, why: ["", ""] });
  for (const bad of [{ answers: [] }, { answers: ["请"] }, { answers: ["ab"] }, { answers: "请问" }, { answers: Array(7).fill("请问") }, { parts: undefined }, { parts: [ask.parts[0]] }, { parts: [[drawing], [drawing]] }, { parts: [ask.parts[0], ["https://x/a.jpg", drawing]] }, { parts: [ask.parts[0], [jpg("A".repeat(200_000)), drawing]] }])
    eq((await write([], { ...ask, ...bad })).status, 400);
});

Deno.test("luyện giao tiếp: lọc kết quả của AI, không bắt lỗi dấu câu hay 他 她, chặn đầu vào sai trước khi trừ lượt", async () => {
  const u = (text: string) => ({ role: "user", text }), a = (text: string) => ({ role: "assistant", text });
  const talk = { scene: "hẹn xem phim", words: "看 电影", messages: [a("你好！"), u("她看电影")], last: false };
  const line = { hanzi: "好的！", pinyin: "Hǎo de!", meaning: "Được!" }, idea = { hanzi: "再见", pinyin: "zàijiàn", meaning: "tạm biệt" };
  const ai = (x: unknown) => new Response(JSON.stringify({ choices: [{ message: { content: typeof x === "string" ? x : JSON.stringify(x) } }] }));
  const run = (x: unknown, more = {}, turn = "7") => call({ talk: { ...talk, ...more } }, new Response(turn), ai(x));
  const fix = { hanzi: "她在看电影。", pinyin: "Tā zài kàn diànyǐng.", why: "Thiếu 在." };
  eq(await run({ ...line, fix, ideas: [idea, { hanzi: "không có chữ Hán" }, idea] }), [200, { left: 7, ...line, fix, ideas: [idea] }, 1]);
  eq(JSON.parse(sent.messages[1].content), talk);
  eq([sent.messages.length, sent.response_format], [2, { type: "json_object" }]);
  eq((await run({ ...line, fix: { ...fix, hanzi: "他看，电影。" }, ideas: "x" }))[1], { left: 7, ...line, fix: null, ideas: [] });
  eq((await run({ ...line, ideas: [idea] }, { last: true }))[1], { left: 7, ...line, fix: null, ideas: [] });
  for (const broken of ["không phải JSON", "null", { ...line, hanzi: "ok" }, { ...line, hanzi: 5 }]) eq(await run(broken), [502, { error: "ai" }, 1]);
  eq(await run(line, {}, "null"), [429, { error: "quota" }, 0]);
  for (const bad of [{ scene: "" }, { scene: "a".repeat(601) }, { words: 5 }, { words: "a".repeat(3001) }, { last: "no" }, { messages: [] }, { messages: "x" }, { messages: [a("x")] },
    { messages: [u(" ")] }, { messages: [u("a".repeat(301))] }, { messages: Array(21).fill(u("x")) }, { messages: [{ role: "system", text: "x" }, u("x")] }, { messages: [null, u("x")] }])
    eq(await run(line, bad), [400, { error: "input" }, 0]);
  eq(await call({ talk: null }, new Response("7")), [400, { error: "input" }, 0]);
});
