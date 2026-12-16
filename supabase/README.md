# Đăng nhập và AI

## Thêm hoặc bớt người được đăng nhập
Cần làm ở **cả hai** nơi, vì mỗi nơi khóa một lớp:
1. Google Cloud, dự án **HSK web** > Google Auth Platform > **Audience** > **Test users**: thêm email (tối đa 100 người).
2. Supabase, dự án **hsk** > **SQL Editor** (email viết thường):
   ```sql
   insert into public.invited (email) values ('ten@gmail.com');
   ```
Bớt người: `delete from public.invited where email = 'ten@gmail.com';`. Người đó mất quyền ngay.

## Dựng lại từ đầu
1. **Supabase:** tạo dự án, chạy `schema.sql` trong SQL Editor, đưa hàm `functions/explain` lên.
   Ở **Authentication > Sign In / Providers**: tắt **Email**; bật **Google** và điền mã ứng dụng vào **Client IDs**. Không cần Client Secret.
2. **Google Cloud:** tạo màn hình đăng nhập kiểu **External**, giữ ở chế độ **Testing**.
   Tạo **OAuth client ID > Web application**, ở **Authorized redirect URIs** điền `https://gnad-nos.github.io/hsk/`.
3. Điền ba giá trị công khai vào `config.js`.
4. **AI:** ở Supabase > **Edge Functions > Secrets**, thêm khóa tên `DEEPSEEK_API_KEY`.

Giới hạn AI: mỗi người 20 lượt mỗi ngày, cả web 300 lượt mỗi ngày, sửa trong `take_ai_turn()`. Chỉ nạp vào DeepSeek một khoản nhỏ: đó là trần chi tiêu cuối cùng.

## Khóa nào để ở đâu

| Khóa | Được công khai? | Để ở đâu |
|---|---|---|
| Project URL, khóa publishable, mã ứng dụng Google | Có | `config.js` |
| Khóa API DeepSeek | **Không** | Edge Functions > Secrets trong Supabase |
| secret / service_role, Google Client Secret | **Không** | Không cần dùng |
