// Luyện thêm > Ngữ pháp. Điểm ngữ pháp theo cấp HSK, giải thích và ví dụ tự viết, không chép từ sách hay từ điển nào.
// points: { name, form (cấu trúc), vi (giải thích), ex: [[câu, pinyin, nghĩa], …] }
// exercises: cùng khuôn với hsk1/exercises.js. Câu chọn từ: dòng đầu là nghĩa tiếng Việt để chỉ có một đáp án đúng.
const ex = s => s.trim().split("\n").map(l => l.trim().split("|"));
const pick = s => s.trim().split("\n").map(l => {
  const [text, opts, note] = l.trim().split("|");
  return { text: text.replace("\\n", "\n"), opts: opts.split("/"), note };
});

export const GRAMMAR = [
  { id: "hsk1", title: "HSK 1", sub: "Câu 是, 吗, 很, 的, 在, 了 và câu hỏi", points: [
    { name: "Câu chữ 是", form: "A 是 B · A 不是 B", vi: "是 nối hai danh từ, nghĩa là \"là\". Phủ định thêm 不 trước 是. Không dùng 是 trước tính từ.", ex: ex(`
我是学生。|Wǒ shì xuésheng.|Tôi là học sinh.
他不是老师。|Tā bú shì lǎoshī.|Anh ấy không phải là giáo viên.`) },
    { name: "Câu hỏi với 吗", form: "Câu kể + 吗？", vi: "Thêm 吗 vào cuối câu kể để hỏi có hay không. Trả lời bằng cách lặp lại động từ hoặc tính từ.", ex: ex(`
你是中国人吗？|Nǐ shì Zhōngguó rén ma?|Bạn là người Trung Quốc phải không?
你忙吗？——很忙。|Nǐ máng ma? — Hěn máng.|Bạn có bận không? — Rất bận.`) },
    { name: "Câu tính từ với 很", form: "Chủ ngữ + 很 + tính từ", vi: "Tính từ làm vị ngữ trực tiếp, không cần 是. 很 ở đây nhiều khi chỉ để câu tự nhiên, không nhấn mạnh \"rất\".", ex: ex(`
今天很冷。|Jīntiān hěn lěng.|Hôm nay lạnh.
这个苹果很好吃。|Zhè ge píngguǒ hěn hǎochī.|Quả táo này rất ngon.`) },
    { name: "的 chỉ sở hữu", form: "Người / vật + 的 + danh từ", vi: "的 nghĩa là \"của\" nhưng đứng trước vật được sở hữu. Người thân, nơi mình thuộc về thì thường bỏ 的: 我妈妈, 我们学校.", ex: ex(`
这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.
我妈妈是医生。|Wǒ māma shì yīshēng.|Mẹ tôi là bác sĩ.`) },
    { name: "在: ở đâu, làm gì ở đâu", form: "Chủ ngữ + 在 + nơi chốn (+ động từ)", vi: "在 + nơi chốn đứng trước động từ, khác tiếng Việt nói \"làm ở đâu\" theo thứ tự ngược lại.", ex: ex(`
我在家。|Wǒ zài jiā.|Tôi ở nhà.
他在学校学习汉语。|Tā zài xuéxiào xuéxí Hànyǔ.|Anh ấy học tiếng Trung ở trường.`) },
    { name: "了: đã xong, đã đổi", form: "Động từ + 了 · câu + 了", vi: "了 sau động từ cho biết việc đã xảy ra. 了 cuối câu cho biết tình hình đã thay đổi. Phủ định dùng 没 và bỏ 了.", ex: ex(`
我买了一本书。|Wǒ mǎile yì běn shū.|Tôi đã mua một quyển sách.
下雨了。|Xià yǔ le.|Trời mưa rồi.`) },
    { name: "会, 能, 想", form: "会 / 能 / 想 + động từ", vi: "会: biết làm (nhờ học). 能: có thể (đủ điều kiện). 想: muốn. Cả ba đứng trước động từ.", ex: ex(`
我会说汉语。|Wǒ huì shuō Hànyǔ.|Tôi biết nói tiếng Trung.
我想去中国。|Wǒ xiǎng qù Zhōngguó.|Tôi muốn đi Trung Quốc.`) },
    { name: "Số + lượng từ + danh từ", form: "一个人 · 三本书 · 两杯茶", vi: "Giữa số và danh từ luôn có lượng từ. Số 2 trước lượng từ đọc là 两, không dùng 二.", ex: ex(`
我有两个哥哥。|Wǒ yǒu liǎng ge gēge.|Tôi có hai anh trai.
桌子上有三本书。|Zhuōzi shang yǒu sān běn shū.|Trên bàn có ba quyển sách.`) },
    { name: "Câu hỏi có từ để hỏi", form: "什么 · 谁 · 哪儿 · 几 · 多少", vi: "Từ để hỏi đứng đúng vị trí của phần muốn hỏi, câu không đảo. Đã có từ để hỏi thì không thêm 吗.", ex: ex(`
你去哪儿？|Nǐ qù nǎr?|Bạn đi đâu?
这是什么？|Zhè shì shénme?|Đây là cái gì?`) },
    { name: "也 và 都", form: "Chủ ngữ + 也 / 都 + động từ", vi: "也 \"cũng\", 都 \"đều\" đứng sau chủ ngữ, trước động từ. Có cả hai thì nói 也都.", ex: ex(`
我们都是学生。|Wǒmen dōu shì xuésheng.|Chúng tôi đều là học sinh.
我也喜欢喝茶。|Wǒ yě xǐhuan hē chá.|Tôi cũng thích uống trà.`) },
  ], exercises: [
    { title: "Chọn từ đúng", hint: "Đọc nghĩa tiếng Việt rồi chọn từ điền vào chỗ trống.", items: pick(`
Tôi là học sinh.\\n我{是}学生。|是/很/在|Wǒ shì xuésheng.
Hôm nay lạnh.\\n今天{很}冷。|是/很/的|Jīntiān hěn lěng. · Tính từ làm vị ngữ không dùng 是.
Bạn là giáo viên phải không?\\n你是老师{吗}？|吗/的/了|Nǐ shì lǎoshī ma?
Đây là sách của tôi.\\n这是我{的}书。|的/了/吗|Zhè shì wǒ de shū.
Anh ấy làm việc ở bệnh viện.\\n他{在}医院工作。|在/是/有|Tā zài yīyuàn gōngzuò.
Tôi biết nói tiếng Trung.\\n我{会}说汉语。|会/很/的|Wǒ huì shuō Hànyǔ.
Trên bàn có ba quyển sách.\\n桌子上有三{本}书。|本/杯/口|Zhuōzi shang yǒu sān běn shū.
Tôi đã mua một quả táo.\\n我买{了}一个苹果。|了/吗/的|Wǒ mǎile yí ge píngguǒ.
Bạn đi đâu?\\n你去{哪儿}？|哪儿/什么/谁|Nǐ qù nǎr?
Chúng tôi đều là học sinh.\\n我们{都}是学生。|都/很/在|Wǒmen dōu shì xuésheng.
Tôi có hai anh trai.\\n我有{两}个哥哥。|两/二/双|Wǒ yǒu liǎng ge gēge. · Trước lượng từ dùng 两.`) },
  ] },
  { id: "hsk2", title: "HSK 2", sub: "Đang làm, đã từng, bổ ngữ 得, so sánh 比, liên từ", points: [
    { name: "正在 … 呢: đang làm", form: "Chủ ngữ + 正在 + động từ (+ 呢)", vi: "Diễn tả việc đang diễn ra. Có thể chỉ dùng 在 hoặc chỉ thêm 呢 ở cuối câu.", ex: ex(`
他正在打电话呢。|Tā zhèngzài dǎ diànhuà ne.|Anh ấy đang gọi điện thoại.
外面在下雨。|Wàimiàn zài xià yǔ.|Bên ngoài đang mưa.`) },
    { name: "过: đã từng", form: "Động từ + 过 · 没 + động từ + 过", vi: "过 cho biết đã có trải nghiệm đó trong quá khứ. Phủ định: 没(有) + động từ + 过.", ex: ex(`
我去过北京。|Wǒ qùguo Běijīng.|Tôi từng đến Bắc Kinh.
我没吃过越南菜。|Wǒ méi chīguo Yuènán cài.|Tôi chưa từng ăn món Việt.`) },
    { name: "Bổ ngữ trạng thái 得", form: "Động từ + 得 + tính từ · (động từ) + tân ngữ + động từ + 得 + tính từ", vi: "Nhận xét một việc được làm thế nào. Có tân ngữ thì lặp lại động từ, hoặc bỏ động từ đầu.", ex: ex(`
他跑得很快。|Tā pǎo de hěn kuài.|Anh ấy chạy rất nhanh.
你汉语说得很好。|Nǐ Hànyǔ shuō de hěn hǎo.|Bạn nói tiếng Trung rất giỏi.`) },
    { name: "So sánh với 比", form: "A 比 B + tính từ (+ 一点儿 / 多了)", vi: "A hơn B. Không dùng 很, 非常 trước tính từ trong câu 比. Muốn nói hơn một chút hay hơn nhiều thì thêm sau tính từ.", ex: ex(`
哥哥比我高。|Gēge bǐ wǒ gāo.|Anh trai cao hơn tôi.
今天比昨天冷多了。|Jīntiān bǐ zuótiān lěng duō le.|Hôm nay lạnh hơn hôm qua nhiều.`) },
    { name: "要 … 了 / 快 … 了: sắp", form: "(快) 要 + động từ + 了", vi: "Việc sắp xảy ra. Đã có thời gian cụ thể thì dùng 要…了, không dùng 快要…了.", ex: ex(`
火车快要开了。|Huǒchē kuài yào kāi le.|Tàu sắp chạy rồi.
我明天就要回国了。|Wǒ míngtiān jiù yào huí guó le.|Ngày mai tôi về nước rồi.`) },
    { name: "因为 … 所以 …", form: "因为 + nguyên nhân，所以 + kết quả", vi: "Vì… nên… Có thể chỉ dùng một trong hai từ.", ex: ex(`
因为下雨，所以我没去。|Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.|Vì trời mưa nên tôi không đi.
因为太累了，他很早就睡了。|Yīnwèi tài lèi le, tā hěn zǎo jiù shuì le.|Vì mệt quá nên anh ấy ngủ rất sớm.`) },
    { name: "虽然 … 但是 …", form: "虽然 A，但是 B", vi: "Tuy A nhưng B. 但是 có thể thay bằng 可是 hoặc 却 (đứng sau chủ ngữ).", ex: ex(`
虽然很累，但是我很高兴。|Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.|Tuy mệt nhưng tôi rất vui.
这个手机虽然便宜，但是很好用。|Zhè ge shǒujī suīrán piányi, dànshì hěn hǎoyòng.|Điện thoại này tuy rẻ nhưng rất dễ dùng.`) },
    { name: "还是 và 或者", form: "A 还是 B？ · A 或者 B", vi: "Cùng nghĩa \"hoặc\": 还是 dùng trong câu hỏi lựa chọn, 或者 dùng trong câu kể.", ex: ex(`
你喝茶还是喝咖啡？|Nǐ hē chá háishi hē kāfēi?|Bạn uống trà hay cà phê?
周末我看书或者看电影。|Zhōumò wǒ kàn shū huòzhě kàn diànyǐng.|Cuối tuần tôi đọc sách hoặc xem phim.`) },
    { name: "一边 … 一边 …", form: "一边 + động từ 1，一边 + động từ 2", vi: "Vừa làm việc này vừa làm việc kia, cùng một lúc.", ex: ex(`
他一边吃饭一边看手机。|Tā yìbiān chī fàn yìbiān kàn shǒujī.|Anh ấy vừa ăn cơm vừa xem điện thoại.
我们一边走一边聊。|Wǒmen yìbiān zǒu yìbiān liáo.|Chúng tôi vừa đi vừa nói chuyện.`) },
    { name: "是 … 的: nhấn mạnh", form: "是 + thời gian / nơi / cách thức + động từ + 的", vi: "Việc đã xảy ra rồi, muốn nhấn mạnh lúc nào, ở đâu, bằng cách nào, với ai.", ex: ex(`
我是坐飞机来的。|Wǒ shì zuò fēijī lái de.|Tôi đến bằng máy bay.
你是什么时候到的？|Nǐ shì shénme shíhou dào de?|Bạn đến lúc nào?`) },
  ], exercises: [
    { title: "Chọn từ đúng", hint: "Đọc nghĩa tiếng Việt rồi chọn từ điền vào chỗ trống.", items: pick(`
Anh ấy đang gọi điện thoại.\\n他{正在}打电话呢。|正在/过/了|Tā zhèngzài dǎ diànhuà ne.
Tôi từng đến Bắc Kinh.\\n我去{过}北京。|过/在/着|Wǒ qùguo Běijīng.
Anh ấy chạy rất nhanh.\\n他跑{得}很快。|得/的/地|Tā pǎo de hěn kuài.
Anh trai cao hơn tôi.\\n哥哥{比}我高。|比/跟/很|Gēge bǐ wǒ gāo.
Tàu sắp chạy rồi.\\n火车{快}要开了。|快/很/比|Huǒchē kuài yào kāi le.
Vì trời mưa nên tôi không đi.\\n{因为}下雨，所以我没去。|因为/虽然/但是|Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.
Tuy mệt nhưng tôi rất vui.\\n虽然很累，{但是}我很高兴。|但是/所以/因为|Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.
Bạn uống trà hay cà phê?\\n你喝茶{还是}喝咖啡？|还是/或者/和|Nǐ hē chá háishi hē kāfēi? · Câu hỏi lựa chọn dùng 还是.
Anh ấy vừa ăn cơm vừa xem tivi.\\n他{一边}吃饭{一边}看电视。|一边/一起/一样|Tā yìbiān chī fàn yìbiān kàn diànshì.
Tôi đến bằng máy bay.\\n我是坐飞机来{的}。|的/得/地|Wǒ shì zuò fēijī lái de.`) },
  ] },
  { id: "hsk3", title: "HSK 3", sub: "Câu 把, 被, bổ ngữ kết quả, bổ ngữ khả năng, 越…越…", points: [
    { name: "Câu chữ 把", form: "Chủ ngữ + 把 + tân ngữ + động từ + thành phần khác", vi: "Nói mình làm gì với một vật đã biết và vật đó thay đổi ra sao. Sau động từ phải có thêm 了, bổ ngữ hoặc nơi chốn, không để động từ đứng trơ.", ex: ex(`
我把作业做完了。|Wǒ bǎ zuòyè zuòwán le.|Tôi làm xong bài tập rồi.
请把门关上。|Qǐng bǎ mén guānshang.|Làm ơn đóng cửa lại.`) },
    { name: "Câu bị động với 被", form: "Vật / người chịu + 被 (+ người làm) + động từ + thành phần khác", vi: "Bị, được. Thường dùng cho việc không mong muốn. Người làm có thể bỏ đi.", ex: ex(`
我的自行车被偷了。|Wǒ de zìxíngchē bèi tōu le.|Xe đạp của tôi bị lấy trộm rồi.
他被老师批评了。|Tā bèi lǎoshī pīpíng le.|Anh ấy bị thầy giáo phê bình.`) },
    { name: "Bổ ngữ kết quả", form: "Động từ + 完 / 好 / 到 / 懂 / 见 / 错", vi: "Từ đứng sau động từ cho biết kết quả: 完 xong, 好 xong xuôi, 到 đạt được, 懂 hiểu, 见 thấy, 错 sai.", ex: ex(`
我看完这本书了。|Wǒ kànwán zhè běn shū le.|Tôi đọc xong quyển sách này rồi.
对不起，我听错了。|Duìbuqǐ, wǒ tīngcuò le.|Xin lỗi, tôi nghe nhầm rồi.`) },
    { name: "Bổ ngữ khả năng", form: "Động từ + 得 / 不 + kết quả", vi: "Có làm được hay không: 听得懂 nghe hiểu được, 听不懂 nghe không hiểu, 看不见 nhìn không thấy.", ex: ex(`
老师说得太快，我听不懂。|Lǎoshī shuō de tài kuài, wǒ tīng bu dǒng.|Thầy nói nhanh quá, tôi nghe không hiểu.
这么多菜，你吃得完吗？|Zhème duō cài, nǐ chī de wán ma?|Nhiều món thế này, bạn ăn hết được không?`) },
    { name: "越来越 · 越 A 越 B", form: "越来越 + tính từ · 越 A 越 B", vi: "越来越: ngày càng. 越 A 越 B: càng A càng B.", ex: ex(`
天气越来越热了。|Tiānqì yuèláiyuè rè le.|Trời ngày càng nóng.
雨越下越大。|Yǔ yuè xià yuè dà.|Mưa càng lúc càng to.`) },
    { name: "一 … 就 …", form: "一 + việc 1，就 + việc 2", vi: "Vừa xảy ra việc này thì liền xảy ra việc kia.", ex: ex(`
我一下课就去食堂。|Wǒ yí xià kè jiù qù shítáng.|Tôi vừa tan học là đi nhà ăn.
他一喝酒就脸红。|Tā yì hē jiǔ jiù liǎn hóng.|Anh ấy hễ uống rượu là đỏ mặt.`) },
    { name: "除了 … (以外)，还 / 也 / 都 …", form: "除了 A 以外，还 / 也 B · 除了 A 以外，都 …", vi: "Với 还/也: ngoài A ra còn có B. Với 都: trừ A ra thì tất cả đều…", ex: ex(`
除了汉语以外，我还学英语。|Chúle Hànyǔ yǐwài, wǒ hái xué Yīngyǔ.|Ngoài tiếng Trung, tôi còn học tiếng Anh.
除了他，大家都来了。|Chúle tā, dàjiā dōu lái le.|Trừ anh ấy ra, mọi người đều đến rồi.`) },
    { name: "先 … 再 / 然后 …", form: "先 + việc 1，再 / 然后 + việc 2", vi: "Làm việc này trước rồi mới làm việc kia.", ex: ex(`
你先洗手，再吃饭。|Nǐ xiān xǐ shǒu, zài chī fàn.|Bạn rửa tay trước rồi hãy ăn.
我们先去银行，然后去超市。|Wǒmen xiān qù yínháng, ránhòu qù chāoshì.|Chúng ta đi ngân hàng trước, sau đó đi siêu thị.`) },
    { name: "只要 … 就 …", form: "只要 + điều kiện，就 + kết quả", vi: "Chỉ cần có điều kiện này là có kết quả kia.", ex: ex(`
只要多练习，就能说好。|Zhǐyào duō liànxí, jiù néng shuō hǎo.|Chỉ cần luyện nhiều là nói tốt được.
只要你来，我就高兴。|Zhǐyào nǐ lái, wǒ jiù gāoxìng.|Chỉ cần bạn đến là tôi vui rồi.`) },
    { name: "Bổ ngữ xu hướng", form: "Động từ + 来 / 去 · động từ + 上 / 下 / 进 / 出 / 回 / 过 / 起 + 来 / 去", vi: "来: về phía người nói. 去: rời xa người nói. Thêm 上 下 进 出 回 过 起 để chỉ hướng.", ex: ex(`
你快进来吧！|Nǐ kuài jìnlai ba!|Bạn vào đi!
他从楼上走下来了。|Tā cóng lóu shang zǒu xiàlai le.|Anh ấy từ trên lầu đi xuống.`) },
  ], exercises: [
    { title: "Chọn từ đúng", hint: "Đọc nghĩa tiếng Việt rồi chọn từ điền vào chỗ trống.", items: pick(`
Tôi làm xong bài tập rồi.\\n我{把}作业做完了。|把/被/比|Wǒ bǎ zuòyè zuòwán le.
Xe đạp của tôi bị trộm lấy mất.\\n我的自行车{被}小偷偷走了。|被/把/比|Wǒ de zìxíngchē bèi xiǎotōu tōuzǒu le.
Quyển sách này tôi đọc xong rồi.\\n这本书我看{完}了。|完/得/着|Zhè běn shū wǒ kànwán le.
Thầy nói nhanh quá, tôi nghe không hiểu.\\n老师说得太快，我听{不}懂。|不/没/得|Lǎoshī shuō de tài kuài, wǒ tīng bu dǒng.
Trời ngày càng nóng.\\n天气{越来越}热了。|越来越/一边/一起|Tiānqì yuèláiyuè rè le.
Tôi vừa tan học là đi nhà ăn.\\n我一下课{就}去食堂。|就/才/都|Wǒ yí xià kè jiù qù shítáng.
Ngoài tiếng Trung, tôi còn học tiếng Anh.\\n{除了}汉语以外，我还学英语。|除了/因为/虽然|Chúle Hànyǔ yǐwài, wǒ hái xué Yīngyǔ.
Bạn rửa tay trước rồi hãy ăn.\\n你先洗手，{再}吃饭。|再/又/还|Nǐ xiān xǐ shǒu, zài chī fàn.
Chỉ cần cố gắng là học tốt được.\\n只要努力，{就}能学好。|就/才/都|Zhǐyào nǔlì, jiù néng xué hǎo.
Mời vào (người nói đang ở trong phòng).\\n你快进{来}吧！|来/去/上|Nǐ kuài jìnlai ba! · Đi về phía người nói dùng 来.`) },
  ] },
];
