// Điền hai giá trị này để bật đăng nhập (Supabase > Project Settings > API Keys). Để trống thì web chạy như cũ.
// Cả hai được phép công khai: quyền truy cập do luật trong supabase/schema.sql quyết định.
// KHÔNG BAO GIỜ dán khóa "secret" / "service_role" hay khóa API AI vào đây, repo này ai cũng đọc được.
export const SUPABASE_URL = "";
export const SUPABASE_KEY = ""; // khóa "publishable" (hoặc "anon")
