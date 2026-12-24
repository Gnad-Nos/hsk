# Học tiếng Trung HSK: ghi chú để làm tiếp

Web học tiếng Trung cho người Việt: https://gnad-nos.github.io/hsk (repo `Gnad-Nos/hsk`). Cập nhật 24/12/2026.
Chủ dự án nói tiếng Việt: trả lời bằng tiếng Việt, câu ngắn, không dùng từ chuyên môn khi không cần.

**Repo này công khai.** Không ghi vào đây email của ai, khóa bí mật, hay nội dung chép nguyên văn từ sách.

## Chạy, kiểm tra, deploy
- Web tĩnh, ES modules, không có bước build, không cài thư viện.
- Xem thử: `python3 -m http.server 8123`, rồi mở http://localhost:8123. Đăng nhập Google chỉ chạy trên địa chỉ thật.
- Kiểm tra web: `node --test`. Kiểm tra hàm AI: `deno test --allow-env supabase/functions/explain/check.ts`.
- **Đẩy lên `main` là deploy** (GitHub Pages, khoảng 1 phút). Sửa xong thì chủ dự án muốn deploy luôn.
- Repo phải để công khai, vì GitHub Pages gói miễn phí tắt web khi repo riêng tư.
- Muốn thử phần của user trên máy thì cần máy chủ giả: chép web sang thư mục tạm, đổi `SUPABASE_URL` trong `config.js`, địa chỉ Google trong `account.js` và `connect-src` trong `index.html` sang một server nhỏ trả lời giống Supabase. Không đưa bản đã đổi này lên repo.
- Thử trên web thật bằng tài khoản của ai thì tốn lượt AI và có thể đổi lịch ôn của người đó: thử ít, dọn lại sau khi thử, rồi báo.
- Cần có: quyền đẩy lên repo này, và connector Supabase (dự án tên `hsk`) khi sửa hàm AI hay luật dữ liệu.
- Thêm file JS/CSS/HTML mới thì thêm tên vào `FILES` trong `sw.js`. File JS thì thêm cả dòng `modulepreload` trong `index.html` để mọi file tải cùng lúc; `node --test` báo nếu quên.
- Thêm chữ Hán mới vào web thì `node --test` có thể báo thiếu chữ trong font: chạy lại `fonts/build.py` (cách chạy ghi ở đầu file), rồi đưa cả `hsk-kai.woff2` và `chars.txt` lên.
- Đổi hàm AI thì phải đưa lên Supabase riêng: đẩy lên GitHub không cập nhật hàm đó. Đổi luật dữ liệu cũng vậy: chạy trên Supabase và sửa `supabase/schema.sql` cho khớp.

## Hiện có
HSK 1 có Bài 1 đến Bài 8 (154 từ, 83 bài tập). HSK 2 và HSK 3 đang hiện "Sắp có".
Mục riêng **Luyện thêm** (không thuộc cấp HSK nào): Sắp xếp câu HSK 1 đến 6 (120 câu), Ngữ pháp HSK 1 đến 3 (30 điểm), Chữ Hán qua bộ thủ (30 bộ), Luyện nói (8 hội thoại).

| Phần | File | Ghi chú |
|---|---|---|
| Giao diện, điều hướng, âm thanh | `app.js` | Địa chỉ `#hsk1/bai6/luyen-viet`; tab: từ vựng, luyện đọc, luyện viết, bài tập, luyện nói, luyện đề |
| Chấm bài, trộn đề thi thử | `quiz.js` | Logic thuần, có kiểm tra |
| Từ vựng, luyện đọc, bảng ngữ pháp | `hsk1/lessons.js` | |
| Bài tập | `hsk1/exercises.js` | Cách viết câu ghi ở đầu file |
| Luyện đề từng bài và câu chung | `hsk1/exams.js` | Cách viết câu ghi ở đầu file |
| Tình huống Luyện nói | `hsk1/talks.js` | Mỗi bài một tình huống; cách viết ghi ở đầu file |
| Màn hình Luyện nói với AI | `talk.js` | Nói (mic của trình duyệt) hoặc gõ; không lưu |
| Bảng tra pinyin cho câu máy nghe | `pinyin.js` | Chỉ tải khi bắt đầu Luyện nói nên không có dòng `modulepreload`; từ nào đọc sai thì thêm vào `WORDS` |
| Danh sách cấp HSK | `levels.js` | Có hướng dẫn thêm HSK 2 |
| Luyện thêm | `them/index.js` và `sapxep.js`, `nguphap.js`, `chuhan.js`, `noi.js` | Địa chỉ `#luyen-them/<mục>/<bài>`; cách viết dữ liệu ghi ở đầu mỗi file |
| Đăng nhập, đồng bộ điểm, gọi AI | `account.js` | Supabase; Google hoặc email và mật khẩu |
| Khung Hỏi AI (chữ và ảnh) | `chat.js` | Không lưu cuộc trò chuyện; ảnh: chọn, dán hoặc kéo thả vào khung |
| Luyện viết (vẽ chữ Hán), trang Ôn tập | `write.js` | Không chấm thứ tự nét |
| Ôn nhanh (chọn nghĩa), trong trang Ôn tập | `quick.js` | Không dùng AI; lịch riêng, khóa `:qr:` |
| Câu sai, trong trang Ôn tập | `wrong.js` | Mọi nơi dùng quiz đều tự ghi; khóa `:wr:` |
| Khung Hôm nay ở trang chủ | `today.js` | Chọn việc (logic thuần, có kiểm tra); hiện bằng `todayView()` trong `app.js` |
| Lịch nhắc lại kiểu Anki | `srs.js` | 1, 3, 7, 16, 35, 90 ngày; mỗi lượt 5 từ mới; lưu trong bảng `progress` |
| Luật dữ liệu, hàm AI, cách dựng lại | `supabase/` | Xem `supabase/README.md` |
| Ô vẽ chữ dùng chung | `board.js` | Ba cỡ nét; ảnh gửi AI luôn dùng một độ dày cố định; điện thoại (≤640px) mọi ô cùng một cỡ lớn, hiện từng ô, có nút chuyển chữ, kể cả lúc xem đáp án (đổi cỡ thì khung bị giật) |
| Nhắc ôn bằng thông báo | `account.js` (`reminder`), `sw.js`, `supabase/functions/remind` | Bật trong Cài đặt, riêng từng thiết bị |
| Từ của tôi (người học tự thêm từ) | `mywords.js` | Bảng `my_words`; lịch ôn dùng mã `hskmy`, chung mọi cấp HSK |
| Thu nhỏ ảnh (chat, ảnh đại diện) | `image.js` | |
| Màu và bố cục, giao diện sáng và tối | `style.css`, `theme.js` | `theme.js` chạy trước khi trang hiện để không bị nháy |
| Địa chỉ Supabase, mã ứng dụng Google | `config.js` | Toàn giá trị công khai |
| Dùng khi mất mạng, luôn tải bản mới | `sw.js` | |
| Font chữ Hán gọn | `fonts/` | Cắt từ LXGW WenKai, chỉ có chữ web đang dùng, một file khoảng 160 KB. Chữ khác (từ tự thêm, câu AI trả lời) lấy từ jsDelivr, `app.js` nối vào sau khi trang tải xong. Giữ `OFL.txt` đi kèm vì giấy phép yêu cầu |
| Trang quyền riêng tư | `quyen-rieng-tu.html` | |

### Dữ liệu đang lưu
Guest chỉ lưu trong trình duyệt. User lưu thêm trên Supabase, gộp lại mỗi khi đăng nhập.

| Nơi lưu | Nội dung | Khi hai bên khác nhau |
|---|---|---|
| `progress`, khóa `hsk1:bai6:0`, `hskx:sap-xep:hsk1:0` | Điểm cao nhất của từng bài tập (bài học, Luyện thêm) | Lấy điểm cao hơn |
| `progress`, khóa `hsk1:sr:…`, `hskmy:sr:…` | Lịch ôn từng chữ: `phút ôn cuối:bậc` | Lấy lần ôn mới hơn |
| `progress`, khóa `hsk1:qr:…`, `hskmy:qr:…` | Lịch Ôn nhanh, cùng kiểu với lịch viết tay | Lấy lần ôn mới hơn |
| `progress`, khóa `hsk1:wr:bai6:0`, `hsk1:wr:bai6:de:0`, `hskx:wr:…` | Câu còn sai của từng bài tập: `phút chấm cuối:số`, bit thứ i là câu thứ i | Lấy lần chấm mới hơn |
| `progress`, khóa `hsk:today` | Việc đã làm trong ngày: `ngày:mã việc` | Lấy theo tài khoản |
| `progress`, khóa `hsk:last`, `hsk:speed`, `hsk:pen`, `hsk:theme` | Bài đang học, tốc độ đọc, cỡ nét, giao diện | Lấy theo tài khoản |
| `my_words` | Từ user tự thêm | |
| `profiles` | Ảnh đại diện | |
| `invited` | Ai được mời, ai là chủ web (`owner`), số lượt AI mỗi ngày (`ai_limit`) | |
| `ai_usage` | Số lượt AI mỗi ngày | |
| `push_subs` | Thiết bị bật nhắc ôn: địa chỉ nhận thông báo, giờ nhắc, ngày đã nhắc | |
| `push_keys` | Cặp khóa ký thông báo, hàm `remind` tự tạo; chỉ máy chủ đọc được | |
| `seen` | User: lần cuối mở web, loại máy; web ghi 2 phút một lần khi đang mở | |
| `guest_days` | Số trình duyệt guest mở web mỗi ngày (giờ Việt Nam), chỉ là con số | |

Đăng xuất thì xóa dữ liệu trên máy sau khi đã lưu lên tài khoản, trừ `hsk:theme`. Khóa mới phải bắt đầu bằng `hsk`, giá trị tối đa 40 ký tự (luật trong `supabase/schema.sql`).

## Thêm một bài học mới
Chủ dự án gửi file pptx của bài. Các file cũ nằm trong thư mục Downloads trên máy của họ: `HSK1 BÀI n.pptx`, sách bài tập PDF `HSK1 3.0  学练手册`, và thư mục `FILE NGHE SBT HSK1`.

1. Đọc hết slide, kể cả slide chỉ có hình (đổi pptx sang PDF rồi xem ảnh). Slide hay ghi sai từ loại hoặc gõ nhầm: sửa cho đúng rồi báo lại.
2. `hsk1/lessons.js`: thêm từ vựng (từ loại và pinyin đối chiếu với đại cương HSK chính thức tháng 11/2025, https://hsk.cn-bj.ufileos.com/3.0/新版HSK考试大纲1219.pdf, bảng 词汇大纲 từ trang 76; slide hay ghi lẫn phó từ với trợ từ), `grids` (luyện đọc), `tables` (ngữ pháp, từ mở rộng).
3. `hsk1/exercises.js`: làm đủ các bài 练习 và 作业 trong slide, thêm phần phát âm theo sách bài tập.
4. `hsk1/exams.js`: **bắt buộc** thêm luyện đề 20 câu, 8 phần theo thứ tự 3+2+3+2+3+3+2+2, theo dạng 模拟测练 của bài đó trong sách (sách có cho Bài 4 đến Bài 15).
   Rồi thêm một tình huống Luyện nói trong `hsk1/talks.js`, chỉ dùng từ đã học.
5. Không phải làm gì thêm cho Thi thử và Luyện viết: cả hai tự lấy từ và câu của bài mới.
6. Chạy `node --test`: thiếu đề, trùng câu, thiếu đáp án đều báo lỗi. Xem ở khổ 320px và máy tính, rồi deploy.

Lưu ý khi soạn:
- Câu hỏi kiểu sách bài tập thì **tự viết câu mới**, không chép nguyên văn, không đăng hình hay file nghe của sách.
- Điểm lưu theo số thứ tự bài tập, nên bài tập mới luôn thêm vào **cuối** danh sách của bài học.
- Trong đáp án, dấu `/` nghĩa là "hoặc". Ngày tháng viết `20-8`.
- Kho mp3 pinyin thiếu `xiang2` và `xiu1`. Với bài "nghe và chọn âm", kiểm tra file âm có tồn tại trước.

## Luyện thêm
- Làm theo các file chủ dự án gửi ngày 18/12/2026 trong Downloads: Excel "3000 bài tập sắp xếp câu hsk1-6", sách "Hack não 3000 chữ Hán", "HANZII DICT ngữ pháp", "Luyện nói tiếng Trung cấp tốc" tập 1 và 2 (汉语口语速成). Đây là sách có bản quyền: **chỉ lấy kiểu bài, chủ đề và cấp độ; câu, giải thích, mẹo nhớ và hội thoại đều tự viết**.
- Lối vào: link Luyện thêm trên thanh trên cùng, khối Luyện thêm ở cuối trang chủ, ô chọn bài trên điện thoại. Thanh bên của mục chỉ liệt kê các bài của mục đó.
- Thêm bài: thêm vào mảng của file tương ứng; `node --test` báo câu thiếu đáp án, lựa chọn trùng, cách sắp khác sai chữ. Câu sắp xếp có thể đúng theo nhiều thứ tự thì phải ghi các cách khác (thường là trạng ngữ thời gian đứng trước hay sau chủ ngữ).
- Bài tập sắp xếp và luyện nói có nút nghe lại cả câu sau khi chấm (trường `hear`).
- Chấm xong một phần bài tập (mọi nơi dùng quiz) thì có nút Phần tiếp theo: mở phần sau và cuộn tới.

## Guest và user
Chủ dự án dùng hai từ này, giữ đúng nghĩa: **guest** là người không đăng nhập, **user** là người đã đăng nhập (và được mời).

| Chức năng | Guest | User |
|---|---|---|
| Từ vựng, luyện đọc, bài tập, luyện đề, thi thử, Luyện thêm | Có, điểm lưu trên máy | Có, điểm lưu theo tài khoản |
| Đổi giao diện sáng, tối | Có | Có, đi theo tài khoản |
| Luyện viết trong bài | Có, tự chấm, lịch ôn lưu trên máy; nút Kiểm tra bị khóa, có tooltip báo cần đăng nhập, bấm vào thì mở hộp đăng nhập | Có, AI chấm |
| Ôn tập, Từ của tôi | **Không** | Có |
| AI giải thích, Hỏi AI, Luyện nói | Không | Có |
| Hồ sơ, Cài đặt | Không | Có |
| Quản lý người học | Không | Chỉ chủ web |
| Bị đếm khi vào web | Mỗi trình duyệt một lượt mỗi ngày, chỉ con số | Lần cuối vào và loại máy |

Trong code: `me()` là `null` với guest. Trang chỉ dành cho user thì bọc bằng `forUser()` trong `app.js`; link hoặc tab chỉ cho user thì thêm class `user-only`. Chức năng mới chưa rõ cho ai thì hỏi.

## Luyện viết hoạt động thế nào
- Mỗi lượt: từ đến hạn trước, rồi 5 từ mới của bài. Web đưa nghĩa tiếng Việt, số chữ, pinyin và nút loa để nghe đọc.
- Điện thoại: vào tab Viết hay sang từ mới thì web cuộn tới đầu thẻ; nút Kiểm tra nằm ngay dưới ô, Xóa nét/Viết lại/cỡ nét ở cuối thẻ; ô nhỏ lại trên màn thấp (tối thiểu 220px) để nghĩa, ô và nút Kiểm tra vừa một màn hình.
- **Không hiện chữ mẫu mờ** trong ô: người học phải tự nhớ. Chưa biết thì bấm Xem đáp án, chọn Chưa nhớ, web hỏi lại trong lượt đó.
- Nhớ thì lên một bậc (1, 3, 7, 16, 35, 90 ngày), quên thì về đầu. Ngày mới tính từ 4 giờ sáng giờ Việt Nam.
- **Mọi giờ và ngày trong web đều theo giờ Việt Nam**, dù máy người dùng đặt múi giờ nào: hiện giờ thì luôn kèm `timeZone: "Asia/Ho_Chi_Minh"`, tính ngày ôn thì dùng `dayOf()`.
- **Chỉ lần chấm đầu tiên quyết định lịch.** Bấm Viết lại, hoặc Ẩn đáp án để viết tiếp nét đang vẽ, sau khi đã chấm hay đã xem đáp án chỉ để luyện tay.
- AI đọc nhầm thì có nút "AI đọc nhầm, tôi viết đúng" ở lần chấm đầu. Chữ 苹 hay bị đọc thành 草.
- Ôn tập gộp mọi cấp HSK và Từ của tôi. Web chỉ nhắc khi người học mở web, chưa gửi thông báo.
- Từ của tôi: tối đa 5 chữ; từ đã có trong bài học thì không cho thêm trùng; danh sách hiện từng 20 từ, có ô tìm không cần gõ dấu.

## Ôn nhanh
- `#on-tap` mở Ôn nhanh, `#on-tap/luyen-viet` là phần viết tay (thông báo nhắc ôn mở thẳng phần này). Chỉ user.
- Nhìn chữ hoặc nghe đọc, chọn 1 trong 4 nghĩa. Mỗi lượt 20 từ: từ đến hạn trước, rồi từ chưa ôn nhanh lần nào, bài gần nhất trước. Chỉ hỏi từ của các bài đã học tới (`learned()` trong `app.js`) và Từ của tôi.
- Lịch riêng với lịch viết tay: nhận ra chữ chưa chắc đã viết được. Số trên thanh trên cùng cộng cả hai.
- Đúng thì tự sang câu sau; sai hoặc bấm Không nhớ thì hiện đáp án và hỏi lại trong lượt đó.
- Nghĩa sai không lấy từ đọc giống hay chung nghĩa với đáp án (`meaningsFor`, có kiểm tra).
- Thông báo nhắc ôn **chưa tính** từ Ôn nhanh: `due_reminders()` chỉ đếm khóa `:sr:`.

## Hôm nay
- Khung ở trang chủ, chỉ user. Tối đa ba việc: ôn từ; bước tiếp theo của bài đang học (`hsk:last`); làm lại câu sai, không có câu sai thì luyện nói.
- Tự đánh dấu khi: xong một lượt Ôn nhanh hoặc viết ở trang Ôn tập; chấm một phần bài tập, luyện đề, thi thử, Luyện thêm, hoặc viết từ trong bài; chấm một phần Câu sai; xong một cuộc Luyện nói. Ngày mới từ 4 giờ sáng.
- Bước của bài học tính theo phần **chưa làm lần nào**, không đòi đúng hết: câu sai đã có mục Câu sai lo.

## Câu sai
- `#on-tap/cau-sai`, chỉ user xem được (guest làm sai vẫn lưu trên máy, đăng nhập thì có). Gom câu sai từ bài tập, luyện đề, thi thử, Luyện thêm; sai gần đây đứng trước, bài tập cùng dạng gộp một phần.
- Làm đúng một lần, ở đây hay ở bài gốc, thì câu đó ra khỏi Câu sai. Làm ở đây không đổi điểm cao nhất của bài.
- Lưu theo số thứ tự câu trong bài tập: **câu mới luôn thêm vào cuối bài tập**, đừng chèn hay xóa ở giữa, kẻo câu sai đã lưu trỏ nhầm câu. Mỗi bài tập tối đa 30 câu.

## Luyện nói với AI
- Tab Luyện nói trong bài học (cạnh Luyện viết), chỉ user; khác với mục Luyện nói trong Luyện thêm (hội thoại mẫu, không có AI). AI nói trước theo tình huống, user đáp bằng mic hoặc gõ; mỗi câu của user tốn 1 lượt AI, số câu ghi ở `turns`.
- Một lần gọi AI (`talk` trong hàm `explain`) trả về đủ: câu đáp, câu sửa, hai gợi ý cho lượt sau. Bấm Gợi ý và Tổng kết không tốn thêm lượt.
- Pinyin và nghĩa của câu AI được ẩn để tập nghe. Không bắt lỗi dấu câu, 他/她/它 vì máy nghe không phân biệt được.
- Khung trò chuyện cao cố định, tin nhắn cuộn bên trong, ô trả lời luôn ở đáy. Màn dưới 1160px thì ẩn nút Hỏi AI nổi trong lúc nói vì nó che nút Gửi.
- Nghe xong thì hiện pinyin của câu máy nghe, kèm hai nút Gửi và Nói lại (ẩn mic và nút gửi nhỏ). Không tự gửi, vì máy nghe nhầm thì mất lượt AI.
- Mic không có, báo lỗi, 8 giây chưa mở, hoặc hai lần liền không nghe thấy gì thì hiện hướng dẫn mở bằng Chrome hoặc Safari kèm nút Chép địa chỉ (`openElsewhere()`). Trình duyệt trong Zalo, Facebook có thể có SpeechRecognition mà không chạy, nên phải xét cả lúc lỗi.
- Mic dùng SpeechRecognition của trình duyệt: Firefox không có thì ẩn nút mic, chỉ gõ. **Không chấm phát âm**: trình duyệt tự đoán ra từ đúng dù sai thanh điệu.
- Bản đầu ngày 22/12/2026 chưa có: chấm phát âm, lưu lịch sử trò chuyện. Để sau, khi thấy có người dùng.

## Nhắc ôn bằng thông báo
- User bật ở Cài đặt > Nhắc ôn, chọn giờ (6 đến 23 giờ, giờ Việt Nam). Mỗi thiết bị bật riêng, tối đa 5 thiết bị mỗi người. Có nút Gửi thử.
- Supabase `pg_cron` (lịch `nhac-on-moi-gio`) gọi hàm `remind` mỗi đầu giờ. Hàm hỏi `due_reminders()`: ai đúng giờ, hôm nay chưa nhắc, còn được mời và có chữ đến hạn (cách tính hạn giống `srs.js`, ngày mới từ 4 giờ sáng). Mỗi thiết bị nhiều nhất một lần mỗi ngày.
- Thông báo không kèm nội dung; câu nhắc viết sẵn trong `sw.js`, bấm vào mở `#on-tap/luyen-viet`. Gửi thử cũng hiện đúng câu đó.
- Hàm `remind` tắt Verify JWT vì lịch chạy gọi không kèm khóa; giới hạn gửi do cơ sở dữ liệu kiểm tra. Khóa ký thông báo do hàm tự tạo và cất ở `push_keys`, không ai phải dán khóa.
- iPhone, iPad chỉ nhận được khi web đã được Thêm vào Màn hình chính và mở từ biểu tượng đó (iOS 16.4 trở lên).
- Đăng xuất thì tắt nhắc trên thiết bị đó. Địa chỉ báo hết hạn (404, 410) thì tự xóa.
- Kiểm tra hàm: `deno test --allow-env supabase/functions/remind/check.ts`.

## Xem ai đang dùng web
- Chủ web xem ở Hồ sơ > Quản lý người học: đang online (ghi trong 5 phút qua), lần cuối vào, loại máy của từng user; số guest hôm nay và 7 ngày. Đang mở trang thì tự cập nhật mỗi phút (`loadSeen()`), chỉ thay chữ để không mất số đang gõ.
- Web gọi hàm `mark_seen` khi mở trang (`account.js`: `markUser`, `countGuest`). Guest gọi thẳng bằng `fetch` để khỏi tải thư viện Supabase; khóa `visit-day` trên máy để mỗi ngày đếm một lần. Guest chỉ được đếm sau 1 phút chưa đăng nhập, để người mở web chỉ để đăng nhập không bị tính cả guest lẫn user.
- Chủ dự án đã chọn ngày 20/12/2026: **không lưu IP**. Muốn tra IP thì xem log trong trang Supabase.
- Ai cũng gọi được `mark_seen` nên số guest có thể bị gọi khống cho cao lên.

## Đăng nhập và AI
- Chỉ người trong danh sách mời mới lưu điểm và dùng AI. Chủ web thêm, xóa người ở avatar > Hồ sơ > Quản lý người học.
- Hai cách đăng nhập, cùng một tài khoản (Supabase gộp theo email): Google, hoặc email và mật khẩu. Bấm Đăng nhập mở hộp `#login` trong `index.html`.
- Mật khẩu chỉ đặt được khi đã đăng nhập: vào Cài đặt > Mật khẩu (`setPassword()` trong `account.js`). Người mới phải đăng nhập Google một lần để chứng minh là chủ email. Quên mật khẩu thì đăng nhập Google rồi đặt lại.
- **Web chưa gửi được email:** dịch vụ email có sẵn của Supabase chỉ gửi cho thành viên dự án. Vì vậy không có tự đăng ký bằng mật khẩu, không có link đặt lại mật khẩu. Muốn có thì chủ dự án phải đăng ký dịch vụ gửi email (SMTP) và tự dán khóa vào Supabase.
- Supabase phải để **Confirm email** bật: tắt thì người lạ tự đăng ký được bằng email của người được mời.
- Ai có Gmail cũng qua được màn hình Google (ứng dụng "HSK web" đã In production), nhưng không có trong danh sách thì web đăng xuất ngay.
- Quyền do Supabase kiểm tra (`supabase/schema.sql`), không dựa vào code trên trình duyệt.
- AI là DeepSeek `deepseek-flash`, gọi qua hàm `explain` trên Supabase. Một hàm làm năm việc: giải thích câu sai, trò chuyện, nhập vai Luyện nói, đọc chữ viết tay, tra từ tự thêm (đọc chữ trước, rồi mới so với nghĩa; gọi AI hai lần nhưng tính một lượt).
- Giới hạn: mỗi người theo `invited.ai_limit` (mặc định 60, chủ web sửa từng người trong Quản lý người học, 0 là tắt AI), **cả web 2000 lượt mỗi ngày** (giờ Việt Nam) trong `take_ai_turn()`. Chi phí thật: 254 lượt ngày 16 và 17/12/2026 tốn khoảng 0,03 USD, nên dùng hết 2000 lượt thì khoảng 0,25 USD mỗi ngày. Chỉ khi ai đó cố tình gửi toàn tin dài kèm ảnh vào giờ giá cao mới tới khoảng 8 USD. Đổi trần cả web thì hỏi chủ dự án trước.
- Luyện viết: lượt đọc chữ không cho AI biết đáp án, vì biết trước thì nó dễ gật bừa. Web tự so chữ AI đọc được với đáp án. Đọc ra khác đáp án thì hàm đọc lại riêng ô đó (vẫn không biết đáp án), còn khác thì mới so ô đó với chữ mẫu để chỉ rõ sai ở đâu (cả chuỗi tính một lượt). Mỗi ô hỏi riêng: để chung một ảnh thì AI lẫn các ô với nhau.
- Phần user nhìn thấy (giao diện, trang quyền riêng tư, câu trả lời của AI) không nêu tên nhà cung cấp AI; chỉ nói là dịch vụ AI của bên thứ ba.
- Khóa DeepSeek nằm trong Supabase Secrets và do chủ dự án tự dán. Không bao giờ hỏi xin, đọc hay ghi khóa này ra.
- Lưu thêm dữ liệu gì, hoặc gửi gì mới cho bên khác, thì sửa `quyen-rieng-tu.html`.

## Giao diện đã chốt với chủ dự án
- Màu theo sở thích của chủ dự án: nâu cacao (chính), be (nền), vàng (điểm nhấn), ghi ấm (chữ phụ). **Không dùng đỏ làm màu chủ đạo**; đỏ gạch chỉ để báo sai và nút xóa. Bảng màu ở đầu `style.css`.
- Có giao diện sáng (mặc định) và tối, cùng tông. Nút đổi nằm ở thanh trên cùng; trên điện thoại thì ở cuối trang; user còn có trong Cài đặt. Màu mới phải là biến và khai báo ở cả hai giao diện, không ghi mã màu thẳng. Chữ trên nền `--ink` dùng `--card`, chữ trên nền vàng dùng `--on-gold`.
- Chữ Hán nằm trong ô tập viết 田字格. Bảng từ vựng có màu theo từ loại.
- Trang bài học: thanh bên **sát cạnh** phần học, thanh trên cùng rộng đúng bằng cả khối bên dưới (logo thẳng mép trái, nút Đăng nhập thẳng mép phải). Đã thử kéo ra hai mép màn hình và bị chê xấu.
- Màn từ 1410px: ba cột, phần học ở **giữa** màn hình, cột phải (`asideHTML()` trong `app.js`) luôn có các mục của bài kèm tiến độ để qua lại; trang có bài tập thì thêm danh sách các phần, cuộn tới đâu tô đậm tới đó, bấm vào rồi Quay lại thì về chỗ cũ. Đổi chiều cao chân trang thì sửa `--foot` trong `style.css`, kẻo kéo tới cuối trang hai cột bên bị đẩy chui dưới thanh trên. Màn 901 đến 1409px: bỏ cột phải, cả khối nằm giữa. Chủ dự án chọn ngày 22/12/2026 vì bên phải trống và thanh trên thừa ra.
- Thanh bên chỉ có nội dung của một cấp HSK (các bài, Thi thử). Ôn tập và Từ của tôi dùng chung mọi cấp nên nằm ở thanh trên cùng và hai thẻ ở trang chủ; trên điện thoại thì ở trang chủ và ô chọn bài.
- Trang chủ: khối nâu căn giữa, không có ô trống tràn sang phải.
- Thanh trên cùng: logo bên trái, nhóm link (Luyện thêm, Ôn tập, Từ của tôi) **nằm giữa**, nút bên phải. Màn 900 đến 999px thì nhóm link đứng sau logo. Màn 641 đến 900px (máy tính bảng): trang không phải bài học vẫn hiện nhóm link (user thì logo bỏ chữ cho vừa), mọi trang có nút sáng tối trên thanh. Từ 640px trở xuống thì ẩn nhóm link, nút sáng tối nằm cuối trang.
- Avatar tròn mở menu Hồ sơ, Cài đặt, Đăng xuất. Đổi ảnh đại diện trong Hồ sơ: hình có sẵn (`AVATARS` trong `account.js`) hoặc ảnh tải lên, lưu ở bảng `profiles`. Trang Hồ sơ và Cài đặt không có thanh bên. Quản lý người học không để ở trang chủ.
- Chuyển trang, đổi tab: trang cũ mờ đi, trang mới hiện dần và trồi nhẹ lên trong khoảng 0,25 giây; thanh trên cùng đứng yên (`go()` trong `app.js`, cuối `style.css`). Thẻ Luyện viết hiện dần khi sang từ mới. Máy bật giảm chuyển động thì tắt hết hiệu ứng.
- Dòng hướng dẫn in đậm. Trên điện thoại, hàng tiêu đề bảng và nút ẩn cột phải ghim khi cuộn.

## Lỗi từng gặp
- Sau khi deploy, trình duyệt có thể còn giữ file cũ lẫn với file mới. `sw.js` đã luôn hỏi lại máy chủ; nếu chủ dự án vẫn thấy bản cũ thì bảo tải lại trang một hai lần.
- Link có `#`: Enter lại đúng link đang mở, hay đổi trang trong web, thì trình duyệt **không tải lại file**, nên tab mở lâu cứ chạy bản cũ (24/12/2026). `checkNew()` cuối `app.js` so ngày của trang trên máy chủ với `document.lastModified`; có bản mới thì tải lại lúc đổi trang hoặc khi Enter lại link, trừ khi đang làm dở bài tập, Luyện nói hay Hỏi AI.
- Google Translate trả 404 nếu có Referer: giữ thẻ `<meta name="referrer" content="no-referrer">`.
- CSP trong `index.html` chỉ cho chạy script của repo và chỉ gọi tới Supabase. Thêm dịch vụ mới thì phải sửa dòng đó.
- Lệnh của Supabase (`.insert()`, `.delete()`) không có `.catch()`: dùng `await` rồi xem `error`.
- `document` có sẵn một trình nghe `submit` cho ô mời người, chỉ nhận form `#invite`. Form mới thì tự xử lý riêng.
- Supabase trả tối đa 1000 dòng mỗi lần đọc: bảng nào có thể dài thì đọc bằng `readAll()` trong `account.js`.
- Đo tràn ngang ở điện thoại bằng `document.documentElement.clientWidth`, đừng dùng `innerWidth`.

## Chưa làm, chưa chắc
- **Để sau, chủ dự án đã hoãn ngày 16/12/2026:** chuyển `supabase/` và file này sang repo riêng tư, rồi viết lại lịch sử repo công khai và xóa nhánh `dang-nhap`. Làm khi họ yêu cầu; sao lưu đầy đủ trước.
- **Để sau, chủ dự án đã hoãn ngày 17/12/2026:** Luyện viết chưa bắt được chữ chỉ thiếu một nét nhỏ (我 thiếu dấu chấm vẫn được chấm đúng). Cách đã đề xuất: so số nét đã vẽ với số nét chuẩn, chỉ nhắc chứ không chấm sai, vì có người viết liền hai nét.
- Bài 9 trở đi của HSK 1, HSK 2 và HSK 3: chờ chủ dự án gửi slide.
- Chưa tự thử được trên điện thoại thật: khung Hỏi AI, viết bằng ngón tay, tải ảnh đại diện mới thử ở khổ giả lập. Đã có một góp ý từ người dùng điện thoại (nét to quá), đã thêm cỡ nét.
- Câu hỏi và đáp án tự soạn chưa có giáo viên duyệt, kể cả pinyin và mẹo nhớ trong Luyện thêm.
- Nhắc ôn và ô viết lớn trên điện thoại mới thử ở bản thử và giả lập; chưa thử thông báo thật trên điện thoại.
