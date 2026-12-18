// Nhắc ôn bằng thông báo đẩy (Web Push).
// GET: trả khóa công khai để trình duyệt đăng ký. POST: pg_cron gọi mỗi giờ, gửi nhắc cho ai đến giờ và có chữ đến hạn.
// POST { test: true } kèm phiên đăng nhập: gửi thử ngay cho chính người đó.
// Không cần đăng nhập để gọi (verify_jwt tắt): mỗi thiết bị nhiều nhất một lần nhắc mỗi ngày và một lần gửi thử mỗi phút, do cơ sở dữ liệu kiểm tra.
// Cặp khóa VAPID do hàm tự tạo lần đầu và cất trong bảng push_keys, chỉ service role đọc được, nên không ai phải dán khóa bí mật.
// Thông báo không kèm nội dung nên không cần mã hóa; câu nhắc do sw.js tự hiện.
const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Content-Type": "application/json" };
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });
const P256 = { name: "ECDSA", namedCurve: "P-256" };

const b64u = (buf: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function db(path: string, init: RequestInit = {}) {
  const role = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  return fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/${path}`, { ...init,
    headers: { apikey: role, Authorization: `Bearer ${role}`, "Content-Type": "application/json", ...init.headers } });
}
const rpc = (name: string, args: unknown) => db(`rpc/${name}`, { method: "POST", body: JSON.stringify(args) });

type Keys = { pub: string; priv: CryptoKey };
async function keys(): Promise<Keys> {
  const read = async () => (await db("push_keys?select=public_key,private_jwk")).json();
  let rows = await read();
  if (Array.isArray(rows) && !rows.length) {
    const pair = await crypto.subtle.generateKey(P256, true, ["sign", "verify"]) as CryptoKeyPair;
    const row = { id: 1, public_key: b64u(await crypto.subtle.exportKey("raw", pair.publicKey)), private_jwk: await crypto.subtle.exportKey("jwk", pair.privateKey) };
    // hai lần gọi cùng lúc thì giữ khóa của lần ghi trước, rồi cả hai cùng đọc lại
    await db("push_keys", { method: "POST", headers: { Prefer: "resolution=ignore-duplicates" }, body: JSON.stringify(row) });
    rows = await read();
  }
  if (!Array.isArray(rows) || !rows.length) throw new Error("push_keys");
  return { pub: rows[0].public_key, priv: await crypto.subtle.importKey("jwk", rows[0].private_jwk, P256, false, ["sign"]) };
}

// Mã VAPID (JWT ký ES256) cho từng dịch vụ đẩy; hạn 1 giờ để hợp với mọi hãng.
export async function vapid(endpoint: string, k: Keys, now = Date.now()) {
  const part = (o: unknown) => b64u(new TextEncoder().encode(JSON.stringify(o)));
  const data = `${part({ typ: "JWT", alg: "ES256" })}.${part({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 3600, sub: "https://gnad-nos.github.io/hsk/" })}`;
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k.priv, new TextEncoder().encode(data));
  return `vapid t=${data}.${b64u(sig)}, k=${k.pub}`;
}
async function push(endpoint: string, k: Keys): Promise<number> {
  const res = await fetch(endpoint, { method: "POST", signal: AbortSignal.timeout(15_000),
    headers: { TTL: "43200", Urgency: "normal", Authorization: await vapid(endpoint, k) } }).catch(() => null);
  return res?.status ?? 0;
}

export async function handler(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method === "GET") return reply(200, { publicKey: (await keys()).pub });
  if (req.method !== "POST") return reply(405, { error: "method" });
  const body = await req.json().catch(() => ({}));
  let user: string | null = null;
  if (body?.test === true) {
    const me = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, {
      headers: { apikey: Deno.env.get("SUPABASE_ANON_KEY") ?? "", Authorization: req.headers.get("Authorization") ?? "" } });
    user = me.ok ? (await me.json())?.id ?? null : null;
    if (!user) return reply(401, { error: "auth" });
  }
  const rows = await (await rpc("due_reminders", { test_user: user })).json();
  if (!Array.isArray(rows)) return reply(500, { error: "db" });
  if (!rows.length) return reply(200, { sent: 0, gone: 0, failed: 0 });
  const k = await keys();
  const done = await Promise.all(rows.map(async (r: { endpoint: string }) => [r.endpoint, await push(r.endpoint, k)] as const));
  const sent = done.filter(([, s]) => s >= 200 && s < 300).map(([e]) => e), gone = done.filter(([, s]) => s === 404 || s === 410).map(([e]) => e);
  await rpc("reminded", { sent, gone, test: !!user });
  return reply(200, { sent: sent.length, gone: gone.length, failed: done.length - sent.length - gone.length });
}
if (import.meta.main) Deno.serve(handler);
