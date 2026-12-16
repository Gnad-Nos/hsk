# Bật đăng nhập cho web

Làm một lần, khoảng 9 bước. Tên mục trong trang quản trị có thể thay đổi đôi chút theo thời gian.

## 1. Supabase
1. Vào https://supabase.com, tạo tài khoản và một dự án mới. Chọn vùng gần bạn, ví dụ Singapore. Giữ kín mật khẩu cơ sở dữ liệu.
2. Mở **SQL Editor**, dán toàn bộ nội dung `schema.sql`, bấm **Run**.
3. Mời chính bạn, rồi từng người khác (email Google, viết thường):
   ```sql
   insert into public.invited (email) values ('email-cua-ban@gmail.com');
   ```

## 2. Google
4. Vào https://console.cloud.google.com, tạo dự án, mở **APIs & Services > OAuth consent screen**, chọn **External**, điền tên web và email. Sau đó **Publish app**, nếu để ở chế độ Testing thì chỉ tài khoản thử nghiệm mới đăng nhập được.
5. Vào **Credentials > Create credentials > OAuth client ID > Web application**. Ở **Authorized redirect URIs** điền `https://MA-DU-AN.supabase.co/auth/v1/callback` (địa chỉ chính xác có sẵn ở trang Google trong Supabase).

## 3. Nối hai bên
6. Trong Supabase, mở **Authentication > Sign In / Providers**:
   - bật **Google**, dán Client ID và Client Secret
   - tắt **Email**, vì web chỉ dùng Google
7. Mở **Authentication > URL Configuration**, điền `https://gnad-nos.github.io/hsk/` vào cả **Site URL** và **Redirect URLs**.
8. Mở **Project Settings > API Keys**, lấy **Project URL** và khóa **publishable** (hoặc **anon**), điền vào `config.js`.

## 4. AI giải thích câu sai (DeepSeek)
9. Đưa hàm `functions/explain` lên Supabase, rồi mở **Edge Functions > Secrets**, thêm khóa tên `DEEPSEEK_API_KEY`.
   Mỗi người 20 lượt mỗi ngày, cả web 300 lượt mỗi ngày; sửa hai số này trong `take_ai_turn()` ở `schema.sql`.
   Nạp vào DeepSeek một khoản nhỏ và không bật tự động nạp: đó là trần chi tiêu cuối cùng.

## Khóa nào để ở đâu

| Khóa | Được công khai? | Để ở đâu |
|---|---|---|
| Project URL, publishable / anon | Có | `config.js` |
| secret / service_role | **Không** | Không cần dùng |
| Google Client Secret | **Không** | Trang Google trong Supabase |
| Khóa API AI | **Không** | Edge Functions > Secrets trong Supabase |
