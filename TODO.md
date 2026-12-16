# TODO

## Đăng nhập và AI (để sau)

Code đăng nhập đã viết sẵn ở nhánh [`dang-nhap`](https://github.com/Gnad-Nos/hsk/tree/dang-nhap), chưa gộp vào `main`.

- [x] Đăng nhập Google, chỉ người trong danh sách mời; đồng bộ điểm; chặn script lạ (CSP)
- [ ] Tạo dự án Supabase và mã đăng nhập Google, theo `supabase/README.md` trong nhánh đó
- [ ] Điền `config.js`, thử với Supabase và Google thật (mới thử với máy chủ giả lập), rồi gộp vào `main`
- [x] AI giải thích câu sai, dùng DeepSeek; 20 lượt mỗi người, 300 lượt cả web mỗi ngày
- [ ] Đưa hàm `explain` lên Supabase và dán khóa DeepSeek vào Secrets

Chưa xong các mục trên thì không gắn API AI vào web. Khóa API không bao giờ để trong repo này.
