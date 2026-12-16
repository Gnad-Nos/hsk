// Thiếu một trong ba giá trị này thì nút đăng nhập ẩn đi và web chạy như cũ.
// Cả ba được phép công khai: quyền truy cập do luật trong supabase/schema.sql quyết định.
// KHÔNG BAO GIỜ dán khóa "secret" / "service_role" hay khóa API AI vào đây, repo này ai cũng đọc được.
export const SUPABASE_URL = "https://kjeloblyvtsvjegdurak.supabase.co";
export const SUPABASE_KEY = "sb_publishable_Zf4i5hi1qzp_aUkb8nETDA_nnFXj95W"; // khóa "publishable" (hoặc "anon")
export const GOOGLE_CLIENT_ID = "407441753428-06274gl8f73uac1pmrqukdphrvp3kofl.apps.googleusercontent.com"; // mã ứng dụng Google, dạng ….apps.googleusercontent.com
