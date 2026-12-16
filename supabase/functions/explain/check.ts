// Chạy: deno test --allow-env supabase/functions/explain/check.ts
import { handler } from "./index.ts";
const eq = (a: unknown, b: unknown) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} khác ${JSON.stringify(b)}`); };
const good = { question: "你___什么名字？", correct: "叫", picked: "是" };
async function call(body: unknown, turn: Response, ai = new Response(JSON.stringify({ choices: [{ message: { content: "vì…" } }] }))) {
  let aiCalls = 0;
  globalThis.fetch = ((u: string) => Promise.resolve(u.includes("deepseek") ? (aiCalls++, ai) : turn)) as typeof fetch;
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
