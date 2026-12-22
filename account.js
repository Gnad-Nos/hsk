// Đăng nhập (Google, hoặc email và mật khẩu đã đặt trong Cài đặt) qua Supabase và đồng bộ tiến độ. Chưa điền config.js thì chỉ lưu trong trình duyệt.
import { SUPABASE_URL, SUPABASE_KEY, GOOGLE_CLIENT_ID } from "./config.js";

const KEY = /^hsk[a-z0-9:-]{1,40}$/;
let sb = null, user = null; // user chỉ có giá trị khi đã đăng nhập VÀ được mời
let avatar = null; // null: chữ cái đầu của email; emoji: hình có sẵn; data:…: ảnh tải lên
let mine = null; // từ người học tự thêm, cùng khuôn với từ trong bài: [chữ, pinyin, "", nghĩa]; null = chưa tải được
let owner = false; // chỉ để hiện hay ẩn mục quản lý; quyền thật do máy chủ kiểm tra
// guest: không đăng nhập, me() là null. user: đã đăng nhập và được mời.
export const me = () => user && { email: user.email, since: user.created_at, owner, avatar };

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

// Gộp hai bên: điểm lấy số cao hơn; bài đang học dở và cài đặt (hsk:…) lấy theo tài khoản; lịch ôn chữ (:sr: viết tay, :qr: ôn nhanh) và câu sai (:wr:) lấy lần ôn mới hơn.
export function merge(local, remote) {
  const L = new Map(local.map(r => [r.key, r.value])), R = new Map(remote.map(r => [r.key, r.value]));
  const pick = k => !L.has(k) ? R.get(k) : !R.has(k) ? L.get(k) : k.startsWith("hsk:") ? R.get(k) : /:[sqw]r:/.test(k) ? (parseInt(L.get(k)) > parseInt(R.get(k)) ? L.get(k) : R.get(k)) : +L.get(k) > +R.get(k) ? L.get(k) : R.get(k);
  const all = [...new Set([...L.keys(), ...R.keys()])].map(key => ({ key, value: pick(key) }));
  return { toLocal: all.filter(r => L.get(r.key) !== r.value), toRemote: all.filter(r => R.get(r.key) !== r.value) };
}

const el = id => document.getElementById(id);

// Hình đại diện có sẵn: [hình, tên, màu nền]
export const AVATARS = [["🐼", "Gấu trúc", "#d7e8df"], ["🐯", "Hổ", "#fbe3c0"], ["🐰", "Thỏ", "#f6dce6"], ["🐲", "Rồng", "#d3ecd2"], ["🐱", "Mèo", "#fbeab8"],
  ["🦊", "Cáo", "#fad9c6"], ["🐧", "Chim cánh cụt", "#d3e3f4"], ["🥟", "Sủi cảo", "#f3e6d2"], ["🍜", "Mì", "#f8d9d5"], ["🏮", "Đèn lồng", "#f7cfcb"]];
export function paintAvatar(node, value, email) {
  const pic = value?.startsWith("data:image/jpeg;base64,");
  node.replaceChildren(pic ? Object.assign(new Image(), { src: value, alt: "" }) : value ?? email[0].toUpperCase());
  node.style.background = AVATARS.find(a => a[0] === value)?.[2] ?? "";
}
export async function saveAvatar(value) {
  const { error } = await sb.from("profiles").upsert({ avatar: value });
  if (error) return false;
  avatar = value;
  show(el("notice").textContent);
  return true;
}
function show(msg) {
  el("account").hidden = !!user;
  el("avatar").hidden = !user;
  if (user) paintAvatar(el("avatar"), avatar, user.email);
  el("account-email").textContent = user?.email ?? "";
  document.body.classList.toggle("signed-in", !!user); // hiện nút AI
  el("notice").textContent = msg ?? "";
}
async function client() {
  if (sb) return sb;
  await new Promise((ok, fail) => { // thư viện để sẵn trong repo, chỉ tải khi cần đăng nhập
    const s = Object.assign(document.createElement("script"), { src: "vendor/supabase.js", onload: ok, onerror: fail });
    document.head.append(s);
  });
  return sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}
// Đăng nhập bằng mã danh tính (OpenID) của Google nên không cần Client Secret.
// nonce: Google ký kèm mã băm, Supabase đối chiếu với bản gốc, nên mã bị lấy trộm không dùng lại được.
async function goToGoogle() {
  const nonce = crypto.randomUUID() + crypto.randomUUID();
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(nonce)));
  sessionStorage.setItem("nonce", nonce);
  location.assign("https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID, redirect_uri: location.origin + location.pathname, response_type: "id_token", scope: "openid email",
    nonce: [...hash].map(b => b.toString(16).padStart(2, "0")).join(""), prompt: "select_account",
  }));
}
async function backFromGoogle(token) {
  const nonce = sessionStorage.getItem("nonce") ?? "";
  sessionStorage.removeItem("nonce");
  const { error } = await (await client()).auth.signInWithIdToken({ provider: "google", token, nonce });
  if (error) throw error;
}
// Supabase trả tối đa 1000 dòng mỗi lần, nên đọc theo trang cho tới hết.
async function readAll(table, columns, ...order) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const query = order.reduce((q, col) => q.order(col), sb.from(table).select(columns));
    const { data, error } = await query.range(from, from + 999);
    if (error) return { error };
    rows.push(...data);
    if (data.length < 1000) return { data: rows };
  }
}
async function resume() { // trả về true khi dữ liệu trên máy vừa đổi theo tài khoản
  const { data: { session } } = await (await client()).auth.getSession();
  if (!session) return show();
  const [invited, own, profile, added] = await Promise.all([sb.rpc("is_invited"), sb.rpc("is_owner"), sb.from("profiles").select("avatar").maybeSingle(),
    readAll("my_words", "hanzi,pinyin,meaning", "created_at", "hanzi")]);
  if (invited.error) return show("Chưa kết nối được tài khoản. Bạn vẫn học bình thường, điểm đang lưu trên máy này.");
  if (!invited.data) {
    await sb.auth.signOut({ scope: "local" });
    return show(`Tài khoản ${session.user.email} chưa được mời. Hãy nhờ chủ web thêm email này.`);
  }
  const remote = await readAll("progress", "key,value", "key");
  if (remote.error) return show("Chưa tải được điểm từ tài khoản. Hãy tải lại trang.");
  const { toLocal, toRemote } = merge(localRows(), remote.data);
  for (const r of toLocal) if (KEY.test(r.key)) store.set(r.key, r.value);
  user = session.user;
  owner = own.data === true;
  avatar = profile.data?.avatar ?? null;
  mine = added.data?.map(w => [w.hanzi, w.pinyin, "", w.meaning]) ?? null;
  const saved = await push(toRemote);
  show(saved ? "" : "Chưa lưu được điểm lên tài khoản. Hãy tải lại trang.");
  markUser();
  return toLocal.length > 0;
}
// Ai đang dùng web, chủ web xem ở Quản lý người học. Không lưu IP: user ghi lần cuối mở web và loại máy, guest chỉ đếm mỗi trình duyệt một lượt mỗi ngày.
const ua = navigator.userAgent, DEVICE = /Mobi/.test(ua) ? "phone" : /iPad|Android/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "tablet" : "computer";
const ONLINE = 12e4; // user đang mở web thì 2 phút ghi một lần
function markUser() {
  const mark = () => { if (user && document.visibilityState === "visible") sb.rpc("mark_seen", { device: DEVICE }).then(() => {}, () => {}); };
  mark();
  setInterval(mark, ONLINE);
  document.addEventListener("visibilitychange", mark);
}
const GUEST_AFTER = 6e4; // mở web chỉ để đăng nhập thì không tính là guest; Google chuyển trang đi nên hẹn giờ tự mất
async function countGuest() {
  const today = new Date().toLocaleDateString("sv", { timeZone: "Asia/Ho_Chi_Minh" }), K = "visit-day"; // không bắt đầu bằng hsk nên không đồng bộ lên tài khoản
  try { if (localStorage.getItem(K) === today) return; } catch { return; }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/mark_seen`, { method: "POST", headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ device: DEVICE }) }).catch(() => null);
  if (res?.ok) try { localStorage.setItem(K, today); } catch { /* bỏ qua */ }
}
const hasSession = () => { try { return Object.keys(localStorage).some(k => /^sb-.*-auth-token$/.test(k)); } catch { return false; } };
let checking = hasSession() || /[#&]id_token=/.test(globalThis.location?.hash ?? "");
export const checkingLogin = () => checking; // đang hỏi máy chủ xem là guest hay user
async function logout() {
  // Máy dùng chung: chỉ xóa điểm trên máy khi chắc chắn đã lưu lên tài khoản.
  const saved = await push(localRows());
  if (!saved && !confirm("Chưa lưu được điểm mới nhất lên tài khoản. Vẫn đăng xuất? Điểm sẽ được giữ trên máy này.")) return;
  await reminder.off().catch(() => {}); // máy dùng chung: người sau không nhận nhắc của người trước
  await sb.auth.signOut({ scope: "local" });
  user = null;
  if (saved) for (const r of localRows()) if (r.key !== "hsk:theme") localStorage.removeItem(r.key); // giao diện là của máy, giữ lại
  location.assign(location.pathname);
}

// Đặt hoặc đổi mật khẩu cho tài khoản đang đăng nhập. Cùng email nên vẫn là một tài khoản với đăng nhập Google.
export async function setPassword(password) {
  const { error } = await sb.auth.updateUser({ password });
  return !error ? "" : error.code === "same_password" ? "Mật khẩu mới phải khác mật khẩu đang dùng."
    : error.code === "weak_password" ? "Mật khẩu quá yếu. Hãy dùng ít nhất 8 ký tự, có cả chữ và số."
    : error.code === "reauthentication_needed" ? "Để an toàn, hãy đăng xuất, đăng nhập lại rồi đặt mật khẩu ngay."
    : "Chưa lưu được mật khẩu. Hãy kiểm tra mạng rồi thử lại.";
}
// Nhắc ôn bằng thông báo đẩy, bật riêng cho từng thiết bị. Máy chủ (hàm remind) gửi mỗi ngày nhiều nhất một lần, vào giờ đã chọn, khi có chữ đến hạn.
const rawKey = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), c => c.charCodeAt(0));
const pushSub = async () => (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription() ?? null;
export const reminder = {
  supported: () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window,
  async hour() { // null: thiết bị này chưa bật
    const sub = await pushSub();
    if (!sub) return null;
    const { data } = await sb.from("push_subs").select("hour").eq("endpoint", sub.endpoint).maybeSingle();
    return data?.hour ?? null;
  },
  async on(hour) { // trả về câu báo lỗi, hoặc "" khi xong
    if (await Notification.requestPermission() !== "granted") return "Web chưa được phép gửi thông báo. Hãy bấm Cho phép khi trình duyệt hỏi, hoặc mở quyền thông báo cho web này trong cài đặt trình duyệt.";
    const { data, error } = await sb.functions.invoke("remind", { method: "GET" });
    if (error || !data?.publicKey) return "Chưa bật được. Hãy kiểm tra mạng rồi thử lại.";
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    try { sub ??= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: rawKey(data.publicKey) }); }
    catch { return "Trình duyệt chưa cho đăng ký nhận thông báo. Hãy thử lại sau."; }
    const { error: saved } = await sb.from("push_subs").upsert({ endpoint: sub.endpoint, hour }, { onConflict: "endpoint" });
    return !saved ? "" : /too many/.test(saved.message) ? "Bạn đã bật nhắc trên 5 thiết bị. Hãy tắt ở một thiết bị cũ trước." : "Chưa lưu được. Hãy kiểm tra mạng rồi thử lại.";
  },
  async test() {
    const { data, error } = await sb.functions.invoke("remind", { body: { test: true } });
    return error ? "Chưa gửi được. Hãy kiểm tra mạng rồi thử lại." : data.sent ? "" : data.failed ? "Dịch vụ thông báo của trình duyệt chưa nhận. Hãy thử lại sau." : "Vừa gửi thử rồi. Đợi một phút rồi thử lại.";
  },
  async off() {
    const sub = await pushSub();
    if (!sub) return;
    await sb.from("push_subs").delete().eq("endpoint", sub.endpoint);
    await sub.unsubscribe().catch(() => {});
  },
};
const LOGIN_ERRORS = { invalid_credentials: "Email hoặc mật khẩu không đúng. Chưa đặt mật khẩu thì hãy đăng nhập bằng Google.",
  email_not_confirmed: "Email hoặc mật khẩu không đúng. Chưa đặt mật khẩu thì hãy đăng nhập bằng Google.",
  over_request_rate_limit: "Bạn thử nhiều lần quá. Hãy đợi vài phút rồi thử lại.", email_provider_disabled: "Đăng nhập bằng mật khẩu chưa được bật. Hãy đăng nhập bằng Google." };

export const myWords = {
  list: () => mine,
  async add({ hanzi, pinyin, meaning }) {
    const { error } = await sb.from("my_words").insert({ hanzi, pinyin, meaning });
    if (!error) mine = [...mine ?? [], [hanzi, pinyin, "", meaning]];
    return !error;
  },
  async remove(hanzi) {
    const { error } = await sb.from("my_words").delete().eq("hanzi", hanzi);
    if (!error) mine = mine.filter(w => w[0] !== hanzi);
    return !error;
  },
};

// Danh sách người được đăng nhập. Không phải chủ web thì máy chủ trả về rỗng hoặc từ chối.
export const people = {
  list: () => sb.from("invited").select("email,owner,ai_limit").order("owner", { ascending: false }).order("email"),
  add: email => sb.from("invited").insert({ email }),
  remove: email => sb.from("invited").delete().eq("email", email),
  seen: () => sb.from("seen").select("email,last_seen,device"),
  guests: since => sb.from("guest_days").select("day,visits").gte("day", since),
  setLimit: (email, ai_limit) => sb.from("invited").update({ ai_limit }).eq("email", email).select("email").single(), // single: không có dòng nào được sửa thì báo lỗi
};

// Gọi AI: trả về { text, left } hoặc { error: câu báo lỗi cho người học }.
const AI_ERRORS = { 401: "Phiên đăng nhập đã hết hạn. Hãy tải lại trang.", 400: "Câu hỏi hoặc ảnh quá lớn. Hãy rút gọn rồi thử lại.", 429: "Đã hết lượt AI hôm nay. Mai bạn thử lại nhé.", 503: "Phần AI chưa được bật." };
export async function callAI(body) {
  const { data, error } = await sb.functions.invoke("explain", { body });
  return error ? { error: AI_ERRORS[error.context?.status] ?? "AI đang bận, bạn thử lại sau." } : data;
}
export async function explain(body) {
  const data = await callAI(body);
  return data.error ?? `${data.text}\n(Còn ${data.left} lượt hôm nay. AI có thể sai.)`;
}

// Menu của avatar: chuột thì rê vào là mở, màn cảm ứng và bàn phím thì bấm.
function initMenu() {
  const box = el("account-box"), menu = el("account-menu"), avatar = el("avatar");
  const open = on => { menu.hidden = !on; avatar.setAttribute("aria-expanded", on); };
  box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && user) open(true); });
  box.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") open(false); });
  avatar.addEventListener("click", e => open(e.pointerType === "mouse" || menu.hidden)); // rê chuột đã mở thì bấm không đóng lại
  menu.addEventListener("click", e => { if (e.target.closest("a, button")) open(false); });
  box.addEventListener("focusout", e => { if (e.relatedTarget && !box.contains(e.relatedTarget)) open(false); });
  box.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { open(false); avatar.focus(); } });
  document.addEventListener("click", e => { if (!box.contains(e.target)) open(false); });
}

// render: vẽ lại cả trang; paintTop: chỉ vẽ lại thanh trên cùng, không đụng bài đang làm dở.
export function initAccount(render, paintTop) {
  if (!SUPABASE_URL || !SUPABASE_KEY || !GOOGLE_CLIENT_ID) return;
  const fail = () => show("Không kết nối được máy chủ đăng nhập. Hãy thử lại sau.");
  const dialog = el("login"), msg = el("login-msg"), pass = el("login-password");
  el("account").addEventListener("click", () => { msg.textContent = ""; dialog.showModal(); });
  el("login-close").addEventListener("click", () => dialog.close());
  el("login-google").addEventListener("click", () => goToGoogle().catch(fail));
  el("login-form").addEventListener("submit", async e => {
    e.preventDefault();
    const btn = e.submitter ?? e.target.querySelector("button");
    btn.disabled = true;
    msg.textContent = "";
    const { error } = await (await client()).auth.signInWithPassword({ email: el("login-email").value.trim(), password: pass.value }).catch(error => ({ error }));
    btn.disabled = false;
    if (error) { msg.textContent = LOGIN_ERRORS[error.code] ?? (error.status === 429 ? LOGIN_ERRORS.over_request_rate_limit : "Không kết nối được máy chủ đăng nhập. Hãy thử lại sau."); return; }
    pass.value = "";
    dialog.close();
    checking = true;
    resume().catch(fail).then(() => settle(true)); // không được mời thì resume tự đăng xuất và báo
  });
  el("logout").addEventListener("click", logout);
  initMenu();
  const back = new URLSearchParams(location.hash.slice(1)), token = back.get("id_token");
  if (token || back.has("error")) history.replaceState(null, "", location.pathname); // xóa mã khỏi thanh địa chỉ
  const settle = changed => {
    checking = false;
    if (changed === true || document.querySelector("[data-account]")) render(); else paintTop();
  };
  if (token) return void backFromGoogle(token).then(resume).catch(fail).then(settle);
  if (hasSession()) resume().catch(fail).then(settle); else { checking = false; show(); setTimeout(() => user || checking || countGuest(), GUEST_AFTER); }
}
