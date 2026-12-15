// Luyện đề nghe theo cấu trúc đề HSK 1: 4 phần. Câu hỏi tự soạn, chỉ dùng từ của các bài đã học.
// Đáp án không được chứa "/" (dấu đó nghĩa là "hoặc").
// Khóa là mã bài (tab Luyện đề của bài đó); "full" là đề thi thử của cả cấp.
const q = (say, answer, opts, vi) => ({ say, text: `{${answer}}`, opts, note: `${say} · ${vi}` });
const m = (say, answer, vi) => ({ say, text: `{${answer}}`, note: `${say} · ${vi}` });
const P1 = "Phần 1: nghe cụm từ, chọn hình đúng", P2 = "Phần 2: nghe câu hỏi, chọn câu trả lời",
      P3 = "Phần 3: nghe hội thoại, chọn hình phù hợp", P4 = "Phần 4: nghe câu và câu hỏi, chọn đáp án";
const twice = "Như đề thật, mỗi câu nên nghe hai lần.";

export const EXAMS = {
  bai4: [
    { title: P1, hint: twice, items: [
      q("三个学生", "🧑‍🎓🧑‍🎓🧑‍🎓", ["🧑‍🎓🧑‍🎓", "🧑‍🎓🧑‍🎓🧑‍🎓", "🧑‍🎓🧑‍🎓🧑‍🎓🧑‍🎓🧑‍🎓"], "ba học sinh"),
      q("爸爸和妈妈", "👨👩", ["👨👩", "👦👧", "👨👦"], "bố và mẹ"),
      q("再见", "👋", ["🙏", "📞", "👋"], "tạm biệt") ] },
    { title: P2, items: [
      q("你家有几口人？", "我家有五口人。", ["我家有五口人。", "我女儿五岁。", "我叫李文。"], "Nhà bạn có mấy người? – Nhà tôi có 5 người."),
      q("你是哪国人？", "我是法国人。", ["她是我姐姐。", "我是法国人。", "我工作很忙。"], "Bạn là người nước nào? – Tôi là người Pháp.") ] },
    { title: P3, bank: ["👧🎂", "📞", "👩‍🏫"], items: [
      m("喂，你好！你好，姐姐！", "📞", "Alo, xin chào! – Chào chị!"),
      m("她是谁？她是我的中文老师。", "👩‍🏫", "Cô ấy là ai? – Cô ấy là cô giáo tiếng Trung của tôi."),
      m("你女儿几岁？她今年四岁。", "👧🎂", "Con gái bạn mấy tuổi? – Năm nay cháu 4 tuổi.") ] },
    { title: P4, hint: "说话人 (shuōhuàrén) nghĩa là người nói.", items: [
      q("我叫安妮，我是泰国人。说话人是哪国人？", "泰国人", ["中国人", "法国人", "泰国人"], "Tôi tên là Annie, tôi là người Thái Lan. Người nói là người nước nào?"),
      q("我女儿十岁，我儿子六岁。她儿子几岁？", "六岁", ["六岁", "十岁", "十六岁"], "Con gái tôi 10 tuổi, con trai tôi 6 tuổi. Con trai cô ấy mấy tuổi?") ] } ],

  bai5: [
    { title: P1, hint: twice, items: [
      q("做饭", "👨‍🍳", ["👨‍🍳", "🛋️", "💻"], "nấu cơm"),
      q("我的电脑", "💻", ["📞", "💻", "📚"], "máy tính của tôi"),
      q("八月二十号", "📅 20-8", ["📅 20-8", "📅 8-2", "📅 12-8"], "ngày 20 tháng 8") ] },
    { title: P2, items: [
      q("今天几号？", "今天十五号。", ["今天十五号。", "我会做菜。", "我儿子五岁。"], "Hôm nay ngày mấy? – Hôm nay ngày 15."),
      q("你喜欢吃什么？", "我喜欢吃面条儿。", ["我星期天休息。", "我工作很忙。", "我喜欢吃面条儿。"], "Bạn thích ăn gì? – Tôi thích ăn mì.") ] },
    { title: P3, bank: ["🛋️😌", "🥟", "💻"], items: [
      m("你喜欢吃饺子吗？我很喜欢。", "🥟", "Bạn thích ăn sủi cảo không? – Tôi rất thích."),
      m("这是谁的电脑？是我的，是新的。", "💻", "Đây là máy tính của ai? – Của tôi, máy mới."),
      m("星期天你做什么？我在家休息。", "🛋️😌", "Chủ nhật bạn làm gì? – Tôi ở nhà nghỉ ngơi.") ] },
    { title: P4, hint: "说话人 (shuōhuàrén) nghĩa là người nói.", items: [
      q("今天星期五，明天我休息。说话人星期几休息？", "星期六", ["星期五", "星期六", "星期日"], "Hôm nay thứ 6, ngày mai tôi nghỉ. Người nói nghỉ thứ mấy?"),
      q("我会做面条儿，不会做饺子。说话人会做什么？", "面条儿", ["面条儿", "饺子", "中国菜"], "Tôi biết nấu mì, không biết làm sủi cảo. Người nói biết làm món gì?") ] } ],

  full: [
    { title: P1, hint: twice, items: [
      q("两个孩子", "👦👧", ["👦", "👦👧", "👦👧👦👧"], "hai đứa trẻ"),
      q("中国老师", "👩‍🏫🇨🇳", ["👩‍🏫🇨🇳", "👩‍🏫🇫🇷", "👩‍🎓🇨🇳"], "giáo viên Trung Quốc"),
      q("面条儿", "🍜", ["🥟", "🥗", "🍜"], "mì sợi"),
      q("五月九号", "📅 9-5", ["📅 9-5", "📅 5-9", "📅 19-5"], "ngày 9 tháng 5"),
      q("爸爸和女儿", "👨👧", ["👨👧", "👩👦", "👨👩"], "bố và con gái") ] },
    { title: P2, items: [
      q("你叫什么名字？", "我叫白家月。", ["她是我妹妹。", "我叫白家月。", "我是学生。"], "Bạn tên là gì? – Tôi tên là Bạch Gia Nguyệt."),
      q("对不起！", "没事！", ["不客气！", "再见！", "没事！"], "Xin lỗi! – Không sao!"),
      q("你有几个姐姐？", "我有两个姐姐。", ["我有两个姐姐。", "我姐姐很忙。", "我二十岁。"], "Bạn có mấy chị gái? – Tôi có hai chị."),
      q("明天星期几？", "明天星期三。", ["今天三号。", "我三岁。", "明天星期三。"], "Ngày mai thứ mấy? – Ngày mai thứ 4."),
      q("这是你的电脑吗？", "不是，是我哥哥的。", ["我不会做饭。", "不是，是我哥哥的。", "她很好看。"], "Đây là máy tính của bạn à? – Không, của anh trai tôi.") ] },
    { title: P3, bank: ["💻", "👨‍👩‍👧‍👦", "👋", "👩‍🍳", "🎂"], items: [
      m("老师，再见！同学们，再见！", "👋", "Em chào cô! – Tạm biệt các em!"),
      m("你今年多大？我今年二十岁。", "🎂", "Năm nay bạn bao nhiêu tuổi? – Năm nay tôi 20 tuổi."),
      m("你妈妈会做中国菜吗？会，她做的菜很好。", "👩‍🍳", "Mẹ bạn biết nấu món Trung Quốc không? – Có, mẹ nấu rất ngon."),
      m("你家有几口人？四口人，爸爸、妈妈、妹妹和我。", "👨‍👩‍👧‍👦", "Nhà bạn có mấy người? – 4 người: bố, mẹ, em gái và tôi."),
      m("你的新电脑真好看！谢谢！", "💻", "Máy tính mới của bạn đẹp thật! – Cảm ơn!") ] },
    { title: P4, hint: "说话人 (shuōhuàrén) nghĩa là người nói.", items: [
      q("我叫李文，我不是老师，我是学生。说话人是老师吗？", "不是", ["是", "不是", "没有"], "Tôi tên là Lý Văn, tôi không phải giáo viên, tôi là học sinh. Người nói là giáo viên à?"),
      q("我星期一工作，星期二休息。说话人星期几休息？", "星期二", ["星期一", "星期二", "星期天"], "Thứ 2 tôi làm việc, thứ 3 tôi nghỉ. Người nói nghỉ thứ mấy?"),
      q("我儿子十二岁，我女儿八岁。她女儿几岁？", "八岁", ["八岁", "十岁", "十二岁"], "Con trai tôi 12 tuổi, con gái tôi 8 tuổi. Con gái cô ấy mấy tuổi?"),
      q("我喜欢吃中国菜，我女朋友喜欢吃泰国菜。他女朋友喜欢吃什么？", "泰国菜", ["中国菜", "法国菜", "泰国菜"], "Tôi thích món Trung, bạn gái tôi thích món Thái. Bạn gái anh ấy thích ăn gì?"),
      q("今天六号，我很忙，八号我休息。说话人几号休息？", "八号", ["六号", "七号", "八号"], "Hôm nay ngày 6, tôi rất bận, ngày 8 tôi nghỉ. Người nói nghỉ ngày mấy?") ] } ],
};
