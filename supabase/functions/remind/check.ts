// Chạy: deno test --allow-env supabase/functions/remind/check.ts
import { handler, vapid } from "./index.ts";
const eq = (a: unknown, b: unknown) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} khác ${JSON.stringify(b)}`); };
const P256 = { name: "ECDSA", namedCurve: "P-256" };
Deno.env.set("SUPABASE_URL", "http://db");
Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "role");
Deno.env.set("SUPABASE_ANON_KEY", "anon");

Deno.test("mã VAPID ký đúng, đúng dịch vụ, hạn một giờ", async () => {
  const pair = await crypto.subtle.generateKey(P256, true, ["sign", "verify"]) as CryptoKeyPair;
  const auth = await vapid("https://fcm.googleapis.com/fcm/send/abc", { pub: "PUB", priv: pair.privateKey }, 1_000_000);
  const [, t, k] = /^vapid t=([^,]+), k=(.+)$/.exec(auth)!;
  eq(k, "PUB");
  const [h, p, s] = t.split(".");
  const dec = (x: string) => Uint8Array.from(atob(x.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(x.length / 4) * 4, "=")), c => c.charCodeAt(0));
  eq(JSON.parse(new TextDecoder().decode(dec(p))), { aud: "https://fcm.googleapis.com", exp: 4600, sub: "https://gnad-nos.github.io/hsk/" });
  eq(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pair.publicKey, dec(s), new TextEncoder().encode(`${h}.${p}`)), true);
});

Deno.test("gửi cho người đến hạn, ghi kết quả, xóa địa chỉ đã hết hạn, gửi thử phải đăng nhập", async () => {
  const pair = await crypto.subtle.generateKey(P256, true, ["sign", "verify"]) as CryptoKeyPair;
  const stored = [{ public_key: "PUB", private_jwk: await crypto.subtle.exportKey("jwk", pair.privateKey) }];
  let due: { endpoint: string }[] = [], calls: { url: string; body?: string; auth?: string }[] = [];
  const status: Record<string, number> = { "https://fcm.googleapis.com/a": 201, "https://web.push.apple.com/b": 410, "https://fcm.googleapis.com/c": 500 };
  globalThis.fetch = ((u: string, init: RequestInit = {}) => {
    const h = init.headers as Record<string, string> | undefined;
    calls.push({ url: u, body: init.body as string, auth: h?.Authorization });
    if (u.startsWith("http://db/rest/v1/push_keys")) return Promise.resolve(new Response(JSON.stringify(stored)));
    if (u === "http://db/rest/v1/rpc/due_reminders") return Promise.resolve(new Response(JSON.stringify(due)));
    if (u === "http://db/rest/v1/rpc/reminded") return Promise.resolve(new Response(""));
    if (u === "http://db/auth/v1/user") return Promise.resolve(h?.Authorization === "Bearer good" ? new Response(JSON.stringify({ id: "u1" })) : new Response("{}", { status: 401 }));
    return Promise.resolve(new Response(null, { status: status[u] ?? 500 }));
  }) as typeof fetch;
  const call = async (init: RequestInit) => { const r = await handler(new Request("http://x", init)); return [r.status, await r.json()]; };

  eq(await call({ method: "GET" }), [200, { publicKey: "PUB" }]);
  eq(await call({ method: "POST", body: "{}" }), [200, { sent: 0, gone: 0, failed: 0 }]);
  due = Object.keys(status).map(endpoint => ({ endpoint }));
  calls = [];
  eq(await call({ method: "POST", body: "{}" }), [200, { sent: 1, gone: 1, failed: 1 }]);
  eq(JSON.parse(calls.find(c => c.url.endsWith("rpc/due_reminders"))!.body!), { test_user: null });
  eq(JSON.parse(calls.find(c => c.url.endsWith("rpc/reminded"))!.body!), { sent: ["https://fcm.googleapis.com/a"], gone: ["https://web.push.apple.com/b"], test: false });
  eq(calls.filter(c => c.auth?.startsWith("vapid t=")).length, 3);

  eq(await call({ method: "POST", body: JSON.stringify({ test: true }) }), [401, { error: "auth" }]);
  calls = [];
  eq((await call({ method: "POST", body: JSON.stringify({ test: true }), headers: { Authorization: "Bearer good" } }))[0], 200);
  eq(JSON.parse(calls.find(c => c.url.endsWith("rpc/due_reminders"))!.body!), { test_user: "u1" });
  eq(JSON.parse(calls.find(c => c.url.endsWith("rpc/reminded"))!.body!).test, true);
});
