// Đăng nhập Google qua Supabase và đồng bộ tiến độ. Chưa điền config.js thì chỉ lưu trong trình duyệt.
import { SUPABASE_URL, SUPABASE_KEY } from "./config.js";

const KEY = /^hsk[a-z0-9:-]{1,40}$/;
let sb = null, user = null; // user chỉ có giá trị khi đã đăng nhập VÀ được mời

export const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } }, // chế độ riêng tư có thể chặn
  set(k, v) {
    if (store.get(k) === String(v)) return;
    try { localStorage.setItem(k, v); } catch { /* bỏ qua */ }
    if (user) push([{ key: k, value: String(v) }]);
  },
};
const localRows = () => {
  try { return Object.keys(localStorage).filter(k => KEY.test(k)).map(key => ({ key, value: localStorage.getItem(key) })); } catch { return []; }
};
const push = async rows => !rows.length || !(await sb.from("progress").upsert(rows)).error;

// Gộp hai bên: điểm lấy số cao hơn, bài đang học dở lấy theo tài khoản.
export function merge(local, remote) {
  const L = new Map(local.map(r => [r.key, r.value])), R = new Map(remote.map(r => [r.key, r.value]));
  const pick = k => !L.has(k) ? R.get(k) : !R.has(k) ? L.get(k) : k === "hsk:last" ? R.get(k) : +L.get(k) > +R.get(k) ? L.get(k) : R.get(k);
  const all = [...new Set([...L.keys(), ...R.keys()])].map(key => ({ key, value: pick(key) }));
  return { toLocal: all.filter(r => L.get(r.key) !== r.value), toRemote: all.filter(r => R.get(r.key) !== r.value) };
}

const el = id => document.getElementById(id);
function show(msg) {
  el("account").textContent = user ? "Đăng xuất" : "Đăng nhập";
  el("account").title = user?.email ?? "";
  document.body.classList.toggle("signed-in", !!user); // hiện nút AI
  el("notice").textContent = msg ?? "";
}
async function client() {
  if (sb) return sb;
  await new Promise((ok, fail) => { // thư viện để sẵn trong repo, chỉ tải khi cần đăng nhập
    const s = Object.assign(document.createElement("script"), { src: "vendor/supabase.js", onload: ok, onerror: fail });
    document.head.append(s);
  });
  return sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce" } });
}
async function resume(render) {
  const { data: { session } } = await (await client()).auth.getSession();
  if (!session) return show();
  const invited = await sb.rpc("is_invited");
  if (invited.error) return show("Chưa kết nối được tài khoản. Bạn vẫn học bình thường, điểm đang lưu trên máy này.");
  if (!invited.data) {
    await sb.auth.signOut({ scope: "local" });
    return show(`Tài khoản ${session.user.email} chưa được mời. Hãy nhờ chủ web thêm email này.`);
  }
  const remote = await sb.from("progress").select("key,value");
  if (remote.error) return show("Chưa tải được điểm từ tài khoản. Hãy tải lại trang.");
  const { toLocal, toRemote } = merge(localRows(), remote.data);
  for (const r of toLocal) if (KEY.test(r.key)) store.set(r.key, r.value);
  user = session.user;
  const saved = await push(toRemote);
  show(saved ? "" : "Chưa lưu được điểm lên tài khoản. Hãy tải lại trang.");
  if (toLocal.length) render();
}
async function logout() {
  // Máy dùng chung: chỉ xóa điểm trên máy khi chắc chắn đã lưu lên tài khoản.
  const saved = await push(localRows());
  if (!saved && !confirm("Chưa lưu được điểm mới nhất lên tài khoản. Vẫn đăng xuất? Điểm sẽ được giữ trên máy này.")) return;
  await sb.auth.signOut({ scope: "local" });
  user = null;
  if (saved) for (const r of localRows()) localStorage.removeItem(r.key);
  location.assign(location.pathname);
}

// Nhờ AI giải thích câu sai; luôn trả về một câu để hiện cho người học.
const AI_ERRORS = { 401: "Phiên đăng nhập đã hết hạn. Hãy tải lại trang.", 429: "Đã hết lượt AI hôm nay. Mai bạn thử lại nhé.", 503: "Phần AI chưa được bật." };
export async function explain(body) {
  const { data, error } = await sb.functions.invoke("explain", { body });
  return error ? AI_ERRORS[error.context?.status] ?? "AI đang bận, bạn thử lại sau." : `${data.text}\n(Còn ${data.left} lượt hôm nay. AI có thể sai.)`;
}

export function initAccount(render) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  const fail = () => show("Không kết nối được máy chủ đăng nhập. Hãy thử lại sau.");
  el("account").hidden = false;
  show();
  el("account").addEventListener("click", async () => {
    if (user) return logout();
    try {
      const { error } = await (await client()).auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } });
      if (error) fail();
    } catch { fail(); }
  });
  const hasSession = Object.keys(localStorage).some(k => /^sb-.*-auth-token$/.test(k));
  if (hasSession || new URLSearchParams(location.search).has("code")) resume(render).catch(fail);
}
