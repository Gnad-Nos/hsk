// Luyện đề theo cấu trúc đề HSK 1: 4 phần nghe (có say) rồi 4 phần đọc (có pin). Câu hỏi tự soạn, chỉ dùng từ của các bài đã học.
// Đáp án không được chứa "/" (dấu đó nghĩa là "hoặc").
// Khóa là mã bài (tab Luyện đề của bài đó); "full" là các câu chung của đề thi thử cả cấp.
// Thêm bài mới thì thêm luyện đề 20 câu của bài đó ở đây: đề thi thử tự lấy câu từ mọi bài, không phải sửa gì thêm.
const q = (say, answer, opts, vi) => ({ say, text: `{${answer}}`, opts, note: `${say} · ${vi}` });
const m = (say, answer, vi) => ({ say, text: `{${answer}}`, note: `${say} · ${vi}` });
const r = (text, pin, vi, opts) => ({ text, pin, note: vi, opts });
const P1 = "Nghe phần 1: nghe cụm từ, chọn hình", P2 = "Nghe phần 2: nghe câu hỏi, chọn câu trả lời",
      P3 = "Nghe phần 3: nghe hội thoại, chọn hình", P4 = "Nghe phần 4: nghe câu và câu hỏi, chọn đáp án";
const R1 = "Đọc phần 1: chọn hình hợp với câu", R2 = "Đọc phần 2: ghép câu hỏi với câu trả lời",
      R3 = "Đọc phần 3: chọn từ điền vào chỗ trống", R4 = "Đọc phần 4: đọc câu, chọn đáp án đúng";
const SPK = "说话人 (shuōhuàrén) nghĩa là người nói.";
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
    { title: P4, hint: SPK, items: [
      q("我叫安妮，我是泰国人。说话人是哪国人？", "泰国人", ["中国人", "法国人", "泰国人"], "Tôi tên là Annie, tôi là người Thái Lan. Người nói là người nước nào?"),
      q("我女儿十岁，我儿子六岁。她儿子几岁？", "六岁", ["六岁", "十岁", "十六岁"], "Con gái tôi 10 tuổi, con trai tôi 6 tuổi. Con trai cô ấy mấy tuổi?") ] },
    { title: R1, bank: ["👧🎂", "👋", "👨‍👩‍👧", "👩‍🏫"], items: [
      r("这是我的汉语老师。 {👩‍🏫}", "Zhè shì wǒ de Hànyǔ lǎoshī.", "Đây là cô giáo tiếng Trung của tôi."),
      r("我家有三口人。 {👨‍👩‍👧}", "Wǒ jiā yǒu sān kǒu rén.", "Nhà tôi có 3 người."),
      r("我女儿今年六岁。 {👧🎂}", "Wǒ nǚ'ér jīnnián liù suì.", "Con gái tôi năm nay 6 tuổi.") ] },
    { title: R2, bank: ["我叫李文。", "二十个。", "不是，我是学生。", "很忙。"], items: [
      r("你工作忙吗？\n{很忙。}", "Nǐ gōngzuò máng ma?", "Công việc của bạn bận không? – Rất bận."),
      r("你是老师吗？\n{不是，我是学生。}", "Nǐ shì lǎoshī ma?", "Bạn là giáo viên à? – Không, tôi là học sinh."),
      r("你有多少个学生？\n{二十个。}", "Nǐ yǒu duōshao gè xuésheng?", "Bạn có bao nhiêu học sinh? – 20 em.") ] },
    { title: R3, bank: ["和", "几", "哪"], items: [
      r("你儿子今年{几}岁？", "Nǐ érzi jīnnián ( ) suì?", "Con trai bạn năm nay mấy tuổi?"),
      r("A：你是{哪}国人？\nB：我是中国人。", "Nǐ shì ( ) guó rén? – Wǒ shì Zhōngguó rén.", "Bạn là người nước nào? – Tôi là người Trung Quốc.") ] },
    { title: R4, items: [
      r("我有两个孩子，儿子八岁，女儿五岁。\n★ 女儿几岁？ {五岁}", "Wǒ yǒu liǎng gè háizi, érzi bā suì, nǚ'ér wǔ suì. ★ Nǚ'ér jǐ suì?", "Tôi có hai con, con trai 8 tuổi, con gái 5 tuổi. Con gái mấy tuổi?", ["五岁", "八岁", "两岁"]),
      r("他是泰国人，他女朋友是中国人。\n★ 他女朋友是哪国人？ {中国人}", "Tā shì Tàiguó rén, tā nǚpéngyou shì Zhōngguó rén. ★ Tā nǚpéngyou shì nǎ guó rén?", "Anh ấy là người Thái, bạn gái là người Trung Quốc. Bạn gái là người nước nào?", ["泰国人", "法国人", "中国人"]) ] } ],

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
    { title: P4, hint: SPK, items: [
      q("今天星期五，明天我休息。说话人星期几休息？", "星期六", ["星期五", "星期六", "星期日"], "Hôm nay thứ 6, ngày mai tôi nghỉ. Người nói nghỉ thứ mấy?"),
      q("我会做面条儿，不会做饺子。说话人会做什么？", "面条儿", ["面条儿", "饺子", "中国菜"], "Tôi biết nấu mì, không biết làm sủi cảo. Người nói biết làm món gì?") ] },
    { title: R1, bank: ["📞", "💻", "🥟", "🛋️😌"], items: [
      r("我很喜欢吃饺子。 {🥟}", "Wǒ hěn xǐhuan chī jiǎozi.", "Tôi rất thích ăn sủi cảo."),
      r("今天我不工作，在家休息。 {🛋️😌}", "Jīntiān wǒ bù gōngzuò, zài jiā xiūxi.", "Hôm nay tôi không làm việc, ở nhà nghỉ ngơi."),
      r("这是我的新电脑。 {💻}", "Zhè shì wǒ de xīn diànnǎo.", "Đây là máy tính mới của tôi.") ] },
    { title: R2, bank: ["星期六。", "三月八号。", "会做一些。", "我儿子的。"], items: [
      r("你会做菜吗？\n{会做一些。}", "Nǐ huì zuò cài ma?", "Bạn biết nấu ăn không? – Biết nấu một ít."),
      r("今天星期几？\n{星期六。}", "Jīntiān xīngqī jǐ?", "Hôm nay thứ mấy? – Thứ 7."),
      r("这是谁的电脑？\n{我儿子的。}", "Zhè shì shéi de diànnǎo?", "Đây là máy tính của ai? – Của con trai tôi.") ] },
    { title: R3, bank: ["真", "会", "月"], items: [
      r("她不{会}做饭。", "Tā bú ( ) zuò fàn.", "Cô ấy không biết nấu cơm."),
      r("A：你的电脑{真}好看！\nB：谢谢！", "Nǐ de diànnǎo ( ) hǎokàn! – Xièxie!", "Máy tính của bạn đẹp thật! – Cảm ơn!") ] },
    { title: R4, hint: SPK, items: [
      r("今天十号，我十二号休息。\n★ 说话人几号休息？ {十二号}", "Jīntiān shí hào, wǒ shí'èr hào xiūxi. ★ Shuōhuàrén jǐ hào xiūxi?", "Hôm nay ngày 10, tôi nghỉ ngày 12. Người nói nghỉ ngày mấy?", ["十号", "十一号", "十二号"]),
      r("我会做中国菜，不会做泰国菜。\n★ 说话人会做什么菜？ {中国菜}", "Wǒ huì zuò Zhōngguó cài, bú huì zuò Tàiguó cài. ★ Shuōhuàrén huì zuò shénme cài?", "Tôi biết nấu món Trung, không biết nấu món Thái. Người nói biết nấu món gì?", ["中国菜", "泰国菜", "法国菜"]) ] } ],

  bai6: [
    { title: P1, hint: twice, items: [
      q("我的手机", "📱", ["📱", "💻", "📚"], "điện thoại của tôi"),
      q("一杯牛奶", "🥛", ["🍚", "🥛", "🥟"], "một cốc sữa"),
      q("坐出租车", "🚕", ["👨‍🍳", "🛋️", "🚕"], "đi taxi") ] },
    { title: P2, items: [
      q("你明天去哪儿？", "我去超市。", ["我去超市。", "我吃包子。", "我的手机是新的。"], "Ngày mai bạn đi đâu? – Tôi đi siêu thị."),
      q("你想吃什么？", "我想吃米饭。", ["我坐出租车。", "我想吃米饭。", "我十八岁。"], "Bạn muốn ăn gì? – Tôi muốn ăn cơm.") ] },
    { title: P3, bank: ["📱", "🚕", "🛒"], items: [
      m("你的手机真好看！谢谢，是新的。", "📱", "Điện thoại của bạn đẹp thật! – Cảm ơn, máy mới đấy."),
      m("我们怎么去饭店？坐出租车去。", "🚕", "Chúng ta đi nhà hàng bằng gì? – Đi taxi."),
      m("你去买什么？我去超市买些菜。", "🛒", "Bạn đi mua gì? – Tôi đi siêu thị mua ít rau.") ] },
    { title: P4, hint: SPK, items: [
      q("我的电话号是六二三，五零八九。说话人的电话号是多少？", "623 5089", ["632 5089", "623 5089", "623 5098"], "Số điện thoại của tôi là 623 5089. Số của người nói là bao nhiêu?"),
      q("我不想吃面条儿，我想吃包子。说话人想吃什么？", "包子", ["包子", "面条儿", "米饭"], "Tôi không muốn ăn mì, tôi muốn ăn bánh bao. Người nói muốn ăn gì?") ] },
    { title: R1, bank: ["🍚", "📞", "🚕", "🥛"], items: [
      r("女儿想喝牛奶。 {🥛}", "Nǚ'ér xiǎng hē niúnǎi.", "Con gái muốn uống sữa."),
      r("妈妈在打电话。 {📞}", "Māma zài dǎ diànhuà.", "Mẹ đang gọi điện thoại."),
      r("我坐出租车去学校。 {🚕}", "Wǒ zuò chūzūchē qù xuéxiào.", "Tôi đi taxi đến trường.") ] },
    { title: R2, bank: ["坐出租车。", "在那边。", "非常好吃。", "买牛奶和包子。"], items: [
      r("我的手机在哪儿？\n{在那边。}", "Wǒ de shǒujī zài nǎr?", "Điện thoại của tôi ở đâu? – Ở bên kia."),
      r("你去超市买什么？\n{买牛奶和包子。}", "Nǐ qù chāoshì mǎi shénme?", "Bạn đi siêu thị mua gì? – Mua sữa và bánh bao."),
      r("你们怎么去饭店？\n{坐出租车。}", "Nǐmen zěnme qù fàndiàn?", "Các bạn đi nhà hàng bằng gì? – Đi taxi.") ] },
    { title: R3, bank: ["怎么", "东西", "想"], items: [
      r("我去超市买{东西}。", "Wǒ qù chāoshì mǎi ( ).", "Tôi đi siêu thị mua đồ."),
      r("A：这个菜{怎么}做？\nB：我也不会。", "Zhège cài ( ) zuò? – Wǒ yě bú huì.", "Món này nấu thế nào? – Tôi cũng không biết.") ] },
    { title: R4, hint: SPK, items: [
      r("星期六我休息，我想和女朋友去饭店吃晚饭。\n★ 说话人星期六想做什么？ {去吃晚饭}", "Xīngqīliù wǒ xiūxi, wǒ xiǎng hé nǚpéngyou qù fàndiàn chī wǎnfàn. ★ Shuōhuàrén xīngqīliù xiǎng zuò shénme?", "Thứ 7 tôi nghỉ, tôi muốn cùng bạn gái đi nhà hàng ăn tối. Thứ 7 người nói muốn làm gì?", ["去上班", "去吃晚饭", "去买手机"]),
      r("这个超市的包子非常好吃，我和姐姐都喜欢。\n★ 什么很好吃？ {包子}", "Zhège chāoshì de bāozi fēicháng hǎochī, wǒ hé jiějie dōu xǐhuan. ★ Shénme hěn hǎochī?", "Bánh bao của siêu thị này vô cùng ngon, tôi và chị gái đều thích. Cái gì rất ngon?", ["米饭", "饺子", "包子"]) ] } ],

  bai7: [
    { title: P1, hint: twice, items: [
      q("下午两点", "🕑", ["🕑", "🕗", "🕙"], "2 giờ chiều"),
      q("去医院", "🏥", ["🏫", "🏥", "🏪"], "đi bệnh viện"),
      q("看电影", "🎬", ["📺", "📖", "🎬"], "xem phim") ] },
    { title: P2, items: [
      q("现在几点？", "八点半。", ["八点半。", "八月。", "八个。"], "Bây giờ mấy giờ? – 8 giờ rưỡi."),
      q("你几点下班？", "晚上六点。", ["在医院。", "晚上六点。", "我不想去。"], "Mấy giờ bạn tan làm? – 6 giờ tối.") ] },
    { title: P3, bank: ["🤝", "⏰", "🥬"], items: [
      m("我们明天上午九点见吧。好的，明天见！", "🤝", "Sáng mai 9 giờ chúng ta gặp nhau nhé. – Được, mai gặp!"),
      m("现在几点了？十点十分，我们去上课吧。", "⏰", "Bây giờ mấy giờ rồi? – 10 giờ 10, chúng ta đi học thôi."),
      m("你下班后去哪儿？我去店里买些菜。", "🥬", "Tan làm bạn đi đâu? – Tôi ra tiệm mua ít rau.") ] },
    { title: P4, hint: SPK, items: [
      q("我上午有课，下午去医院看妈妈。说话人下午去哪儿？", "医院", ["学校", "医院", "电影院"], "Buổi sáng tôi có tiết học, buổi chiều đi bệnh viện thăm mẹ. Buổi chiều người nói đi đâu?"),
      q("我早上七点半上班，下午五点下班。说话人几点下班？", "五点", ["七点半", "五点", "五点半"], "Tôi đi làm lúc 7 giờ rưỡi sáng, tan làm lúc 5 giờ chiều. Người nói tan làm lúc mấy giờ?") ] },
    { title: R1, bank: ["🎬", "🏥", "⏰", "🛒"], items: [
      r("我和朋友在电影院看电影。 {🎬}", "Wǒ hé péngyou zài diànyǐngyuàn kàn diànyǐng.", "Tôi và bạn đang xem phim ở rạp."),
      r("我爸爸在医院工作。 {🏥}", "Wǒ bàba zài yīyuàn gōngzuò.", "Bố tôi làm việc ở bệnh viện."),
      r("现在是早上七点。 {⏰}", "Xiànzài shì zǎoshang qī diǎn.", "Bây giờ là 7 giờ sáng.") ] },
    { title: R2, bank: ["在家里呢。", "好的，明天见！", "九点上课。", "我不想吃。"], items: [
      r("你在哪儿呢？\n{在家里呢。}", "Nǐ zài nǎr ne?", "Bạn đang ở đâu thế? – Ở nhà đây."),
      r("你明天几点上课？\n{九点上课。}", "Nǐ míngtiān jǐ diǎn shàngkè?", "Ngày mai mấy giờ bạn vào học? – 9 giờ."),
      r("我们明天见吧。\n{好的，明天见！}", "Wǒmen míngtiān jiàn ba.", "Mai chúng ta gặp nhé. – Được, mai gặp!") ] },
    { title: R3, bank: ["半", "后", "吧"], items: [
      r("我晚上六点{半}下班。", "Wǒ wǎnshang liù diǎn ( ) xiàbān.", "Tôi tan làm lúc 6 giờ rưỡi tối."),
      r("A：我们去看电影{吧}。\nB：好的。", "Wǒmen qù kàn diànyǐng ( ). – Hǎo de.", "Chúng ta đi xem phim nhé. – Được.") ] },
    { title: R4, hint: SPK, items: [
      r("我今天上午有两节课，十一点半下课，下午去店里买菜。\n★ 说话人几点下课？ {十一点半}", "Wǒ jīntiān shàngwǔ yǒu liǎng jié kè, shíyī diǎn bàn xiàkè, xiàwǔ qù diàn li mǎi cài. ★ Shuōhuàrén jǐ diǎn xiàkè?", "Sáng nay tôi có hai tiết, 11 giờ rưỡi tan học, chiều ra tiệm mua rau. Người nói tan học lúc mấy giờ?", ["十点半", "十一点半", "下午两点"]),
      r("我妈妈是医生，她每天早上八点去医院上班，晚上七点下班。\n★ 妈妈在哪儿工作？ {医院}", "Wǒ māma shì yīshēng, tā měitiān zǎoshang bā diǎn qù yīyuàn shàngbān, wǎnshang qī diǎn xiàbān. ★ Māma zài nǎr gōngzuò?", "Mẹ tôi là bác sĩ, mỗi ngày 8 giờ sáng mẹ đến bệnh viện làm, 7 giờ tối tan làm. Mẹ làm việc ở đâu?", ["学校", "饭店", "医院"]) ] } ],

  bai8: [
    { title: P1, hint: twice, items: [
      q("一只小猫", "🐱", ["🐶", "🐱", "🐰"], "một con mèo con"),
      q("在书店里", "📚", ["📚", "🏥", "🎬"], "ở trong hiệu sách"),
      q("医生和病人", "👨‍⚕️🤒", ["👩‍🏫👧", "👨‍🍳🍜", "👨‍⚕️🤒"], "bác sĩ và bệnh nhân") ] },
    { title: P2, items: [
      q("小猫在哪儿呢？", "在桌子下。", ["在桌子下。", "很漂亮。", "两点半。"], "Mèo con ở đâu thế? – Ở dưới bàn."),
      q("你明天能到学校吗？", "能，我上午到。", ["学校很大。", "能，我上午到。", "我没看见。"], "Ngày mai bạn đến trường được không? – Được, buổi sáng tôi đến.") ] },
    { title: P3, bank: ["🏫", "🍚", "🐱"], items: [
      m("你看见我的小猫了吗？它在房间外呢。", "🐱", "Bạn có thấy mèo con của tôi không? – Nó ở ngoài phòng đấy."),
      m("你几点能到学校？早上八点。", "🏫", "Mấy giờ bạn đến trường được? – 8 giờ sáng."),
      m("你还没吃饭呢？没吃，我们去吃饭吧。", "🍚", "Bạn vẫn chưa ăn cơm à? – Chưa, chúng ta đi ăn cơm nhé.") ] },
    { title: P4, hint: SPK, items: [
      q("我姐姐在大医院工作，她的病人很多。姐姐做什么工作？", "医生", ["老师", "学生", "医生"], "Chị tôi làm ở bệnh viện lớn, bệnh nhân của chị rất nhiều. Chị làm nghề gì?"),
      q("我们下午三点在书店前见，我两点半能到。说话人几点能到？", "两点半", ["两点", "两点半", "三点"], "3 giờ chiều chúng ta gặp nhau trước hiệu sách, 2 giờ rưỡi tôi đến được. Mấy giờ người nói đến được?") ] },
    { title: R1, bank: ["🐱", "👩‍⚕️", "📚", "🍚"], items: [
      r("我家的小猫在桌子下休息呢。 {🐱}", "Wǒ jiā de xiǎo māo zài zhuōzi xià xiūxi ne.", "Mèo con nhà tôi đang nghỉ ở dưới bàn."),
      r("这个书店很大，书也很多。 {📚}", "Zhège shūdiàn hěn dà, shū yě hěn duō.", "Hiệu sách này rất to, sách cũng rất nhiều."),
      r("今天病人多，医生非常忙。 {👩‍⚕️}", "Jīntiān bìngrén duō, yīshēng fēicháng máng.", "Hôm nay nhiều bệnh nhân, bác sĩ vô cùng bận.") ] },
    { title: R2, bank: ["没看见。", "在学校书店前。", "三个。", "很漂亮！"], items: [
      r("我们在哪儿见？\n{在学校书店前。}", "Wǒmen zài nǎr jiàn?", "Chúng ta gặp nhau ở đâu? – Trước hiệu sách của trường."),
      r("你家有几个房间？\n{三个。}", "Nǐ jiā yǒu jǐ ge fángjiān?", "Nhà bạn có mấy phòng? – 3 phòng."),
      r("你看见我的手机了吗？\n{没看见。}", "Nǐ kànjiàn wǒ de shǒujī le ma?", "Bạn có thấy điện thoại của tôi không? – Không thấy.") ] },
    { title: R3, bank: ["能", "没", "小"], items: [
      r("我今天很忙，还{没}吃午饭呢。", "Wǒ jīntiān hěn máng, hái ( ) chī wǔfàn ne.", "Hôm nay tôi rất bận, vẫn chưa ăn trưa."),
      r("A：你下午两点{能}到书店吗？\nB：能，我没有事。", "Nǐ xiàwǔ liǎng diǎn ( ) dào shūdiàn ma? – Néng, wǒ méiyǒu shì.", "2 giờ chiều bạn đến hiệu sách được không? – Được, tôi không có việc gì.") ] },
    { title: R4, hint: SPK, items: [
      r("我爸爸是医生，在医院工作。我妈妈是老师，在学校工作。\n★ 妈妈在哪儿工作？ {学校}", "Wǒ bàba shì yīshēng, zài yīyuàn gōngzuò. Wǒ māma shì lǎoshī, zài xuéxiào gōngzuò. ★ Māma zài nǎr gōngzuò?", "Bố tôi là bác sĩ, làm ở bệnh viện. Mẹ tôi là giáo viên, làm ở trường học. Mẹ làm việc ở đâu?", ["医院", "学校", "书店"]),
      r("我有一只小猫，它不喜欢在房间里，喜欢在房间外。\n★ 小猫喜欢在哪儿？ {房间外}", "Wǒ yǒu yì zhī xiǎo māo, tā bù xǐhuan zài fángjiān li, xǐhuan zài fángjiān wài. ★ Xiǎo māo xǐhuan zài nǎr?", "Tôi có một con mèo con, nó không thích ở trong phòng, thích ở ngoài phòng. Mèo con thích ở đâu?", ["房间外", "房间里", "桌子下"]) ] } ],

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
      q("你们怎么去超市？", "坐出租车去。", ["今天三号。", "我买牛奶。", "坐出租车去。"], "Các bạn đi siêu thị bằng gì? – Đi taxi."),
      q("这是你的电脑吗？", "不是，是我哥哥的。", ["我不会做饭。", "不是，是我哥哥的。", "她很好看。"], "Đây là máy tính của bạn à? – Không, của anh trai tôi.") ] },
    { title: P3, bank: ["💻", "👨‍👩‍👧‍👦", "🥛", "👩‍🍳", "🎂"], items: [
      m("你想喝什么？我想喝牛奶。", "🥛", "Bạn muốn uống gì? – Tôi muốn uống sữa."),
      m("你今年多大？我今年二十岁。", "🎂", "Năm nay bạn bao nhiêu tuổi? – Năm nay tôi 20 tuổi."),
      m("你妈妈会做中国菜吗？会，她做的菜很好。", "👩‍🍳", "Mẹ bạn biết nấu món Trung Quốc không? – Có, mẹ nấu rất ngon."),
      m("你家有几口人？四口人，爸爸、妈妈、妹妹和我。", "👨‍👩‍👧‍👦", "Nhà bạn có mấy người? – 4 người: bố, mẹ, em gái và tôi."),
      m("你的新电脑真好看！谢谢！", "💻", "Máy tính mới của bạn đẹp thật! – Cảm ơn!") ] },
    { title: P4, hint: SPK, items: [
      q("我叫李文，我不是老师，我是学生。说话人是老师吗？", "不是", ["是", "不是", "没有"], "Tôi tên là Lý Văn, tôi không phải giáo viên, tôi là học sinh. Người nói là giáo viên à?"),
      q("我星期一工作，星期二休息。说话人星期几休息？", "星期二", ["星期一", "星期二", "星期天"], "Thứ 2 tôi làm việc, thứ 3 tôi nghỉ. Người nói nghỉ thứ mấy?"),
      q("明天我休息，我想去超市买东西。说话人明天去哪儿？", "超市", ["超市", "饭店", "朋友家"], "Ngày mai tôi nghỉ, tôi muốn đi siêu thị mua đồ. Ngày mai người nói đi đâu?"),
      q("我喜欢吃中国菜，我女朋友喜欢吃泰国菜。他女朋友喜欢吃什么？", "泰国菜", ["中国菜", "法国菜", "泰国菜"], "Tôi thích món Trung, bạn gái tôi thích món Thái. Bạn gái anh ấy thích ăn gì?"),
      q("今天六号，我很忙，八号我休息。说话人几号休息？", "八号", ["六号", "七号", "八号"], "Hôm nay ngày 6, tôi rất bận, ngày 8 tôi nghỉ. Người nói nghỉ ngày mấy?") ] },
    { title: R1, bank: ["🍜", "👋", "👨‍🍳", "📞", "👨‍👩‍👧‍👧", "👩‍🎓"], items: [
      r("哥哥今天做饭。 {👨‍🍳}", "Gēge jīntiān zuò fàn.", "Hôm nay anh trai nấu cơm."),
      r("我家有四口人，爸爸、妈妈、姐姐和我。 {👨‍👩‍👧‍👧}", "Wǒ jiā yǒu sì kǒu rén, bàba, māma, jiějie hé wǒ.", "Nhà tôi có 4 người: bố, mẹ, chị gái và tôi."),
      r("我女儿喜欢吃面条儿。 {🍜}", "Wǒ nǚ'ér xǐhuan chī miàntiáor.", "Con gái tôi thích ăn mì."),
      r("她是学生，不是老师。 {👩‍🎓}", "Tā shì xuésheng, bú shì lǎoshī.", "Cô ấy là học sinh, không phải giáo viên."),
      r("同学们，再见！ {👋}", "Tóngxuémen, zàijiàn!", "Tạm biệt các em!") ] },
    { title: R2, bank: ["五口人。", "没事！", "我叫安妮。", "九月一号。", "有，我有一个哥哥。", "我女朋友。"], items: [
      r("对不起！\n{没事！}", "Duìbuqǐ!", "Xin lỗi! – Không sao!"),
      r("她是谁？\n{我女朋友。}", "Tā shì shéi?", "Cô ấy là ai? – Bạn gái tôi."),
      r("你家有几口人？\n{五口人。}", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người? – 5 người."),
      r("今天几月几号？\n{九月一号。}", "Jīntiān jǐ yuè jǐ hào?", "Hôm nay ngày mấy tháng mấy? – Ngày 1 tháng 9."),
      r("你有哥哥吗？\n{有，我有一个哥哥。}", "Nǐ yǒu gēge ma?", "Bạn có anh trai không? – Có, tôi có một anh trai.") ] },
    { title: R3, bank: ["岁", "喜欢", "多少", "什么", "也", "请问"], items: [
      r("我儿子今年九{岁}。", "Wǒ érzi jīnnián jiǔ ( ).", "Con trai tôi năm nay 9 tuổi."),
      r("你叫{什么}名字？", "Nǐ jiào ( ) míngzi?", "Bạn tên là gì?"),
      r("你的手机号是{多少}？", "Nǐ de shǒujī hào shì ( )?", "Số điện thoại của bạn là bao nhiêu?"),
      r("我是学生，她{也}是学生。", "Wǒ shì xuésheng, tā ( ) shì xuésheng.", "Tôi là học sinh, cô ấy cũng là học sinh."),
      r("我很{喜欢}我的新电脑。", "Wǒ hěn ( ) wǒ de xīn diànnǎo.", "Tôi rất thích máy tính mới của tôi.") ] },
    { title: R4, hint: SPK, items: [
      r("我叫白家月，我是中国人，我的老师也是中国人。\n★ 老师是哪国人？ {中国人}", "Wǒ jiào Bái Jiāyuè, wǒ shì Zhōngguó rén, wǒ de lǎoshī yě shì Zhōngguó rén. ★ Lǎoshī shì nǎ guó rén?", "Tôi tên Bạch Gia Nguyệt, tôi là người Trung Quốc, giáo viên của tôi cũng vậy. Giáo viên là người nước nào?", ["法国人", "泰国人", "中国人"]),
      r("爸爸想吃米饭，妈妈想吃面条儿，我想吃包子。\n★ 妈妈想吃什么？ {面条儿}", "Bàba xiǎng chī mǐfàn, māma xiǎng chī miàntiáor, wǒ xiǎng chī bāozi. ★ Māma xiǎng chī shénme?", "Bố muốn ăn cơm, mẹ muốn ăn mì, tôi muốn ăn bánh bao. Mẹ muốn ăn gì?", ["米饭", "面条儿", "包子"]),
      r("星期六我做饭，星期日妈妈做饭。\n★ 星期六谁做饭？ {说话人}", "Xīngqīliù wǒ zuò fàn, xīngqīrì māma zuò fàn. ★ Xīngqīliù shéi zuò fàn?", "Thứ 7 tôi nấu cơm, chủ nhật mẹ nấu. Thứ 7 ai nấu cơm?", ["说话人", "妈妈", "爸爸"]),
      r("我姐姐工作很忙，星期天也不休息。\n★ 姐姐的工作忙吗？ {很忙}", "Wǒ jiějie gōngzuò hěn máng, xīngqītiān yě bù xiūxi. ★ Jiějie de gōngzuò máng ma?", "Chị tôi công việc rất bận, chủ nhật cũng không nghỉ. Công việc của chị có bận không?", ["不忙", "很忙", "不太忙"]),
      r("这个电脑是哥哥的，不是我的。\n★ 电脑是谁的？ {哥哥的}", "Zhège diànnǎo shì gēge de, bú shì wǒ de. ★ Diànnǎo shì shéi de?", "Máy tính này của anh trai, không phải của tôi. Máy tính của ai?", ["姐姐的", "哥哥的", "说话人的"]) ] } ],
};
