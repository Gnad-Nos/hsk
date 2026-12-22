# Đăng nhập và AI

## Thêm hoặc bớt người được đăng nhập
Chủ web đăng nhập, bấm avatar > **Hồ sơ**, xem phần **Quản lý người học**.
Khi ứng dụng Google **HSK web** còn ở chế độ **Testing** thì phải thêm email ở cả Google Auth Platform > **Audience** > **Test users**; đã chuyển sang **In production** thì không cần.
Bớt ai thì người đó mất quyền ngay; điểm đã lưu vẫn được giữ.

Ai là chủ web chỉ đổi được trong Supabase > **SQL Editor**: `update public.invited set owner = true where email = 'ten@gmail.com';`

## Xem giờ Việt Nam trong Supabase
Trang Supabase hiện giờ quốc tế, chậm hơn giờ Việt Nam 7 tiếng (`08:30+00` là 15:30). Supabase khuyên giữ nguyên cài đặt đó. Muốn xem giờ Việt Nam thì chạy trong **SQL Editor** (chỉ xem, không sửa gì):
`select email, to_char(last_seen at time zone 'Asia/Ho_Chi_Minh', 'HH24:MI DD/MM/YYYY') as lan_cuoi, device from public.seen order by last_seen desc;`

## Dựng lại từ đầu
1. **Supabase:** tạo dự án, chạy `schema.sql` trong SQL Editor rồi thêm email chủ web (lệnh ở đầu file), đưa hàm `functions/explain` lên, và hàm `functions/remind` (nhắc ôn) với **Verify JWT tắt**. Hàm remind tự tạo khóa thông báo ở lần chạy đầu, không cần dán khóa nào.
   Ở **Authentication > Sign In / Providers**: bật **Email** và để **Confirm email** bật (tắt thì người lạ tự đăng ký được bằng email của người được mời), mật khẩu tối thiểu 8 ký tự; bật **Google** và điền mã ứng dụng vào **Client IDs**. Không cần Client Secret.
2. **Google Cloud:** tạo màn hình đăng nhập kiểu **External**, bấm **Publish app** để chuyển sang **In production**. Ở chế độ Testing, Google chỉ cho người có trong Test users đăng nhập.
   Người lạ qua được màn hình Google nhưng bị chặn ở danh sách mời.
   Tạo **OAuth client ID > Web application**, ở **Authorized redirect URIs** điền `https://gnad-nos.github.io/hsk/`.
3. Điền ba giá trị công khai vào `config.js`.
4. **AI:** ở Supabase > **Edge Functions > Secrets**, thêm khóa tên `DEEPSEEK_API_KEY`.

Giới hạn AI ("AI giải thích", khung "Hỏi AI", "Luyện viết", "Từ của tôi" và "Luyện nói" tính chung): mỗi người mặc định 60 lượt mỗi ngày, chủ web sửa từng người trong **Quản lý người học**; cả web tối đa 2000 lượt mỗi ngày, sửa trong `take_ai_turn()`. Chỉ nạp vào DeepSeek một khoản nhỏ: đó là trần chi tiêu cuối cùng.

## Khóa nào để ở đâu

| Khóa | Được công khai? | Để ở đâu |
|---|---|---|
| Project URL, khóa publishable, mã ứng dụng Google | Có | `config.js` |
| Khóa API DeepSeek | **Không** | Edge Functions > Secrets trong Supabase |
| secret / service_role, Google Client Secret | **Không** | Không cần dùng |
