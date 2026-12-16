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
