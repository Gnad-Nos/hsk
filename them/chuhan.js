// Luyện thêm > Chữ Hán qua bộ thủ. Học chữ bằng bộ thủ và âm Hán Việt; mẹo nhớ tự viết, không chép từ sách nào.
// Mỗi bộ: "bộ|tên Hán Việt|nghĩa" rồi các chữ ví dụ "chữ|âm Hán Việt|nghĩa|mẹo nhớ (tùy chọn)".
// Bài tập sinh tự động từ dữ liệu: nghĩa của bộ, chữ nào có bộ này, âm Hán Việt của chữ.
const parse = s => s.trim().split("\n\n").map(block => {
  const [head, ...chars] = block.trim().split("\n").map(l => l.trim().split("|"));
  const [radical, name, meaning] = head;
  return { radical, name, meaning, chars: chars.map(([hz, hv, vi, tip]) => ({ hz, hv, vi, tip })) };
});
// Lấy n phần tử khác nhau từ list, bỏ qua `skip`, theo thứ tự cố định để đề không đổi giữa các lần mở.
const others = (list, skip, n) => list.filter(x => x !== skip).filter((x, i, a) => a.indexOf(x) === i).slice(0, n);

function unit(id, title, sub, text) {
  const radicals = parse(text), all = radicals.flatMap(r => r.chars);
  const hint = "Chọn đáp án đúng. Bấm vào chữ ở phần trên để nghe đọc.";
  return { id, title, sub, radicals, exercises: [
    { title: "Bộ thủ nghĩa là gì?", hint, bank: radicals.map(r => r.meaning),
      items: radicals.map(r => ({ text: `${r.radical} (bộ ${r.name}) → {${r.meaning}}` })) },
    { title: "Chữ nào có bộ này?", hint, items: radicals.map((r, i) => {
      const hz = r.chars[0].hz, wrong = radicals.filter((_, j) => j !== i).map(x => x.chars[1 % x.chars.length].hz);
      // lựa chọn sai lấy xoay vòng từ các bộ khác; chữ ví dụ thứ hai của mỗi bộ không chứa bộ đang hỏi (đã soát tay)
      return { text: `Bộ ${r.radical}: {${hz}}`, opts: [hz, ...others(wrong.slice(i).concat(wrong), hz, 2)], note: `${hz} ${r.chars[0].hv}: ${r.chars[0].vi}` };
    }) },
    { title: "Âm Hán Việt", hint, items: radicals.map(r => r.chars[1] ?? r.chars[0]).map((c, i, picked) => ({
      text: `${c.hz} đọc Hán Việt là {${c.hv}}`, opts: [c.hv, ...others(picked.map(x => x.hv).slice(i + 1).concat(picked.map(x => x.hv)), c.hv, 2)], note: `${c.hz}: ${c.vi}` })) },
  ] };
}

export const CHARS = [
  unit("con-nguoi", "Con người", "亻 口 女 子 扌 目", `
亻|nhân đứng|người
他|tha|anh ấy|người (亻) kia, người khác
休|hưu|nghỉ ngơi|người (亻) dựa vào gốc cây (木) để nghỉ
们|môn|số nhiều (chỉ người)|người (亻) + môn (门) gợi âm men
住|trú|ở, sống|người (亻) ở một chỗ (主) cố định

口|khẩu|miệng
吃|ngật|ăn|việc của miệng (口)
喝|hát|uống|miệng (口) đang uống
叫|khiếu|gọi, tên là|dùng miệng (口) để gọi
唱|xướng|hát|miệng (口) + xương (昌): hát vang

女|nữ|phụ nữ
妈|ma|mẹ|người phụ nữ (女) + mã (马) gợi âm mā
好|hảo|tốt|phụ nữ (女) có con (子) là điều tốt
姐|thư|chị gái|nữ (女) + thả (且)
妹|muội|em gái|nữ (女) + vị (未): chưa lớn

子|tử|con
字|tự|chữ|đứa con (子) học chữ dưới mái nhà (宀)
学|học|học|con (子) dưới mái trường học bài
孩|hài|trẻ con|con (子) + hợi (亥)

扌|thủ (tay)|tay
打|đả|đánh, gọi (điện)|tay (扌) cầm đinh (丁) để đóng
找|trảo|tìm|tay (扌) lục tìm
拿|nã|cầm, lấy|hợp (合) tay (手) lại để cầm
把|bả|cầm, nắm|tay (扌) nắm lấy

目|mục|mắt
看|khán|nhìn, xem|tay (手) che trên mắt (目) để nhìn xa
眼|nhãn|mắt|bộ mắt (目) + cấn (艮)
睡|thụy|ngủ|mắt (目) rủ (垂) xuống là ngủ
睛|tình|con ngươi|mắt (目) + thanh (青)`),
  unit("thien-nhien", "Thiên nhiên", "氵 木 日 月 火 土", `
氵|thủy|nước
河|hà|sông|nước (氵) + khả (可)
海|hải|biển|nước (氵) + mỗi (每): nước ở khắp nơi
洗|tẩy|rửa|dùng nước (氵) để rửa
汉|hán|người Hán, tiếng Hán|sông Hán (氵) là gốc tên Hán

木|mộc|cây, gỗ
树|thụ|cây|bộ cây (木) + đối (对)
林|lâm|rừng|hai cây (木木) là rừng
椅|ỷ|ghế|đồ gỗ (木) để tựa (奇 gợi âm)
桌|trác|cái bàn|mặt gỗ (木) đặt trên cao

日|nhật|mặt trời, ngày
明|minh|sáng|mặt trời (日) và mặt trăng (月) cùng sáng
早|tảo|sớm|mặt trời (日) vừa lên khỏi ngọn cỏ
时|thời|giờ, thời gian|mặt trời (日) + thốn (寸): đo thời gian
晚|vãn|muộn, buổi tối|mặt trời (日) đã xuống muộn

月|nguyệt|mặt trăng, thịt
朋|bằng|bạn|hai mặt trăng (月月) đứng cạnh nhau như đôi bạn
期|kỳ|kỳ, thời kỳ|kỳ (其) + trăng (月): đo bằng tháng
脸|kiểm|mặt|月 ở đây là thịt, chỉ phần cơ thể
胖|bàn|béo|thịt (月) + bán (半)

火|hỏa|lửa (viết dưới chân là 灬)
热|nhiệt|nóng|có lửa (灬) bên dưới thì nóng
点|điểm|điểm, giờ|bốn chấm lửa (灬) dưới chữ chiêm (占)
灯|đăng|đèn|lửa (火) + đinh (丁)
炒|sao|xào|lửa (火) + thiểu (少)

土|thổ|đất
地|địa|đất, mặt đất|đất (土) + dã (也)
坐|tọa|ngồi|hai người (人人) ngồi trên đất (土)
在|tại|ở, đang|có đất (土) để ở
场|trường|bãi, sân|khoảng đất (土) rộng`),
  unit("di-lai", "Đi lại và nhà cửa", "辶 宀 门 车 彳 广", `
辶|sước|bước đi
这|giá|này|đi (辶) tới gần
还|hoàn|còn, vẫn, trả lại|đi (辶) rồi quay lại
近|cận|gần|đi (辶) một đoạn ngắn (斤)
远|viễn|xa|đi (辶) một quãng dài
进|tiến|vào, tiến lên|đi (辶) vào trong

宀|miên|mái nhà
家|gia|nhà|nuôi lợn (豕) dưới mái nhà (宀) là có nhà
安|an|yên ổn|người phụ nữ (女) dưới mái nhà (宀) thì yên
室|thất|phòng|mái nhà (宀) che chỗ đến (至)
客|khách|khách|người từ nơi khác (各) đến dưới mái nhà (宀)

门|môn|cửa
问|vấn|hỏi|miệng (口) đứng ở cửa (门) để hỏi
间|gian|khoảng, gian phòng|mặt trời (日) lọt qua khe cửa (门)
闻|văn|nghe, ngửi|tai (耳) áp ở cửa (门) để nghe
闹|náo|ồn ào|chợ (市) ngay ở cửa (门) thì ồn

车|xa|xe
辆|lượng|chiếc (lượng từ của xe)|xe (车) + lưỡng (两)
转|chuyển|chuyển, quay|bánh xe (车) quay
轻|khinh|nhẹ|xe (车) nhẹ thì chạy nhanh

彳|xích|bước chân
很|ngận|rất|bộ bước chân (彳) + cấn (艮)
往|vãng|đi về phía|bước (彳) về phía chủ (主) đích
得|đắc|được|bước (彳) tới là có được

广|nghiễm|mái hiên
店|điếm|cửa hàng|mái hiên (广) bày hàng
床|sàng|giường|gỗ (木) dưới mái (广)
座|tọa|chỗ ngồi|chỗ ngồi (坐) dưới mái (广)
庭|đình|sân, nhà|mái (广) + đình (廷)`),
  unit("loi-noi", "Lời nói, tâm trí, tiền bạc", "讠 心 饣 钅 纟 贝", `
讠|ngôn|lời nói
说|thuyết|nói|lời (讠) + đoài (兑)
话|thoại|lời nói|lời (讠) từ lưỡi (舌)
语|ngữ|ngôn ngữ|lời (讠) của chính mình (吾)
请|thỉnh|mời, xin|lời (讠) lịch sự, trong (青) trẻo
认|nhận|nhận biết|lời (讠) nói ra để nhận người (人)

心|tâm|tim, lòng (đứng bên trái viết là 忄)
想|tưởng|nghĩ, muốn|tim (心) nghĩ về tướng (相)
忙|mang|bận|tim (忄) như mất (亡) đi vì quá bận
快|khoái|nhanh, vui|lòng (忄) vui thì làm nhanh
怕|phạ|sợ|lòng (忄) trắng (白) bệch vì sợ

饣|thực|ăn
饭|phạn|cơm|ăn (饣) + phản (反)
饿|ngạ|đói|thèm ăn (饣) mà không có
饺|giảo|sủi cảo|món ăn (饣) + giao (交)
馆|quán|quán|chỗ ăn (饣) + quan (官)

钅|kim|kim loại
钱|tiền|tiền|kim loại (钅) dùng làm tiền
银|ngân|bạc|kim loại (钅) + cấn (艮)
错|thác|sai|kim loại (钅) + tích (昔)
钟|chung|chuông, đồng hồ|đồ kim loại (钅) ở giữa (中)

纟|mịch|sợi tơ
红|hồng|màu đỏ|sợi tơ (纟) được nhuộm
绿|lục|màu xanh lá|sợi tơ (纟) màu lá
给|cấp|cho, đưa|buộc sợi (纟) để gói quà mà cho
经|kinh|đi qua, kinh|sợi dọc (纟) trên khung dệt

贝|bối|vỏ sò, tiền
员|viên|người làm việc|miệng (口) trên vỏ sò (贝): người lo tiền nong
贵|quý|đắt|nhiều vỏ sò (贝): đắt
货|hóa|hàng hóa|vật đổi (化) được ra tiền (贝)
费|phí|chi phí|tiền (贝) phải bỏ ra`),
  unit("cay-con", "Cây cỏ, con vật, thời tiết", "艹 米 马 犭 竹 雨", `
艹|thảo|cỏ
茶|trà|trà|lá cỏ (艹) người (人) hái từ cây (木)
花|hoa|hoa|cỏ (艹) biến hóa (化) thành hoa
草|thảo|cỏ|cỏ (艹) + tảo (早)
菜|thái|rau, món ăn|cỏ (艹) được hái (采)

米|mễ|gạo
粉|phấn|bột|gạo (米) chia (分) nhỏ thành bột
糖|đường|đường|gạo (米) + đường (唐)
粮|lương|lương thực|gạo (米) là lương (良) thực
料|liệu|nguyên liệu|đong gạo (米) bằng đấu (斗)

马|mã|ngựa
吗|ma|không? (cuối câu hỏi)|miệng (口) + mã (马) gợi âm ma
骑|kỵ|cưỡi|ngồi trên ngựa (马)
骂|mạ|mắng|hai miệng (口口) trên ngựa (马)
驾|giá|lái, điều khiển|gia (加) sức cho ngựa (马) chạy

犭|khuyển|chó, thú
狗|cẩu|chó|thú (犭) + câu (句)
猫|miêu|mèo|thú (犭) + miêu (苗)
猪|trư|lợn|thú (犭) + giả (者)
独|độc|một mình|con thú (犭) đi lẻ

⺮|trúc|tre
笔|bút|bút|tre (⺮) gắn lông (毛)
筷|khoái|đũa|tre (⺮) + khoái (快): ăn nhanh
笑|tiếu|cười|lá tre (⺮) cong như nụ cười
第|đệ|thứ (thứ tự)|thẻ tre (⺮) xếp theo thứ tự

雨|vũ|mưa
雪|tuyết|tuyết|mưa (雨) đông lại thành tuyết
雷|lôi|sấm|mưa (雨) trên ruộng (田) kèm sấm
零|linh|số không|giọt mưa (雨) lẻ tẻ
需|nhu|cần|mưa (雨) là thứ ruộng cần`),
];
