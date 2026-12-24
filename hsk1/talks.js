// Tình huống Luyện nói với AI, mỗi bài một tình huống. Tự viết, chỉ dùng từ đã học tới bài đó (thêm 越南 và tên người).
// task: việc người học cần làm; scene: vai và kịch bản gửi cho AI (tối đa 600 ký tự); turns: số lượt nói của người học, tối đa 10 (giới hạn của máy chủ).
// face, who: hình và tên người đối thoại.
// open: câu AI nói trước, ideas: hai câu gợi ý đầu tiên, dạng "chữ Hán|pinyin|nghĩa". Các gợi ý sau do AI viết.
const line = s => { const [hanzi, pinyin, meaning] = s.split("|"); return { hanzi, pinyin, meaning }; };
const talk = (face, who, title, turns, task, scene, open, ...ideas) => ({ face, who, title, turns, task, scene, open: line(open), ideas: ideas.map(line) });

export const TALKS = {
  bai1: talk("👩‍🏫", "Cô giáo", "Gặp cô giáo", 3, "Chào cô giáo, trả lời cô, rồi tạm biệt.",
    "Bạn là cô giáo tiếng Trung, gặp người học ở trường. Chào hỏi, hỏi người học có phải học sinh không, rồi tạm biệt.",
    "同学，你好！|Tóngxué, nǐ hǎo!|Chào em!",
    "老师，您好！|Lǎoshī, nín hǎo!|Em chào cô ạ!", "老师好！谢谢您！|Lǎoshī hǎo! Xièxie nín!|Chào cô! Cảm ơn cô ạ!"),
  bai2: talk("👧", "白家月", "Làm quen bạn mới", 4, "Nói tên của bạn, hỏi tên bạn ấy và nói bạn rất vui được làm quen.",
    "Bạn là 白家月, học sinh, lần đầu gặp người học. Hỏi tên, nói tên mình, nói rất vui được làm quen, hỏi người học có phải học sinh không.",
    "你好！请问，你叫什么名字？|Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?|Chào bạn! Xin hỏi bạn tên là gì?",
    "你好！我叫安妮。|Nǐ hǎo! Wǒ jiào Ānnī.|Chào bạn! Mình tên là Annie.", "我叫李文，很高兴认识你！|Wǒ jiào Lǐ Wén, hěn gāoxìng rènshi nǐ!|Mình tên là Lý Văn, rất vui được làm quen!"),
  bai3: talk("👦", "李文", "Bạn là người nước nào?", 5, "Nói bạn là người nước nào, công việc có bận không, và hỏi lại bạn ấy.",
    "Bạn là 李文, người Trung Quốc, vừa quen người học. Hỏi người học là người nước nào, có phải học sinh không, công việc có bận không, giáo viên tiếng Trung là ai.",
    "你好！我是中国人。你是哪国人？|Nǐ hǎo! Wǒ shì Zhōngguó rén. Nǐ shì nǎ guó rén?|Chào bạn! Mình là người Trung Quốc. Bạn là người nước nào?",
    "我是越南人。|Wǒ shì Yuènán rén.|Mình là người Việt Nam.", "我不是中国人，我是越南人。|Wǒ bú shì Zhōngguó rén, wǒ shì Yuènán rén.|Mình không phải người Trung Quốc, mình là người Việt Nam."),
  bai4: talk("👱‍♀️", "安妮", "Kể về gia đình", 6, "Kể nhà bạn có mấy người, là những ai, bao nhiêu tuổi, rồi hỏi về nhà bạn ấy.",
    "Bạn là 安妮, bạn của người học. Nhà bạn có bốn người: bố, mẹ, anh trai 20 tuổi và bạn. Hỏi nhà người học có mấy người, là những ai, bao nhiêu tuổi, và kể về nhà mình.",
    "你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?",
    "我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Nhà mình có 4 người.", "我家有五口人，你呢？|Wǒ jiā yǒu wǔ kǒu rén, nǐ ne?|Nhà mình có 5 người, còn bạn?"),
  bai5: talk("👦", "李文", "Ngày nghỉ của bạn", 6, "Nói hôm nay bạn có nghỉ không, thích làm gì, biết nấu món gì.",
    "Bạn là 李文, bạn của người học, hôm nay được nghỉ. Hỏi người học hôm nay có nghỉ không, thứ mấy thì nghỉ, có biết nấu ăn không, thích mì hay sủi cảo.",
    "今天我休息。你今天休息吗？|Jīntiān wǒ xiūxi. Nǐ jīntiān xiūxi ma?|Hôm nay mình nghỉ. Hôm nay bạn có nghỉ không?",
    "我今天也休息。|Wǒ jīntiān yě xiūxi.|Hôm nay mình cũng nghỉ.", "我今天不休息，工作很忙。|Wǒ jīntiān bù xiūxi, gōngzuò hěn máng.|Hôm nay mình không nghỉ, công việc rất bận."),
  bai6: talk("👧", "白家月", "Rủ nhau đi siêu thị", 7, "Nói bạn muốn mua gì, đi bằng gì, tối nay muốn ăn gì.",
    "Bạn là 白家月, rủ người học đi siêu thị. Hỏi muốn mua gì, đi bằng gì, sau đó muốn ăn tối ở đâu và ăn món gì.",
    "我想去超市买东西。你想买什么？|Wǒ xiǎng qù chāoshì mǎi dōngxi. Nǐ xiǎng mǎi shénme?|Mình muốn đi siêu thị mua đồ. Bạn muốn mua gì?",
    "我想买牛奶。|Wǒ xiǎng mǎi niúnǎi.|Mình muốn mua sữa.", "我想买一些包子，你呢？|Wǒ xiǎng mǎi yìxiē bāozi, nǐ ne?|Mình muốn mua ít bánh bao, còn bạn?"),
  bai7: talk("👦", "李文", "Hẹn đi xem phim", 8, "Nói lúc nào bạn rảnh, hẹn giờ và chỗ gặp để đi xem phim.",
    "Bạn là 李文, muốn rủ người học đi xem phim. Bạn có tiết học tới 4 giờ rưỡi chiều. Hỏi người học có việc không, mấy giờ rảnh, rồi thống nhất giờ gặp, chỗ gặp và cách đi.",
    "我想去看电影。你下午有事吗？|Wǒ xiǎng qù kàn diànyǐng. Nǐ xiàwǔ yǒu shì ma?|Mình muốn đi xem phim. Chiều nay bạn có việc gì không?",
    "我下午没事，我们去吧！|Wǒ xiàwǔ méi shì, wǒmen qù ba!|Chiều nay mình rảnh, chúng ta đi đi!", "我下午还有课，晚上吧。|Wǒ xiàwǔ hái yǒu kè, wǎnshang ba.|Chiều nay mình còn có tiết, để tối nhé."),
  bai8: talk("👨‍⚕️", "胡医生", "Nói chuyện với bác sĩ Hồ", 8, "Nói bạn đã ăn cơm chưa, bạn và người nhà làm gì, ở đâu, có bận không, rồi hỏi lại bác sĩ.",
    "Bạn là 胡医生, bác sĩ trẻ ở một bệnh viện lớn, bệnh nhân nhiều nên rất bận, bố bạn cũng là bác sĩ. Hỏi người học ăn cơm chưa, làm việc hay học ở đâu, bố mẹ làm nghề gì, có bận không, và kể về công việc của mình.",
    "你好！你还没吃饭呢？|Nǐ hǎo! Nǐ hái méi chī fàn ne?|Chào bạn! Bạn vẫn chưa ăn cơm à?",
    "还没吃呢，今天工作非常忙。|Hái méi chī ne, jīntiān gōngzuò fēicháng máng.|Vẫn chưa ăn, hôm nay công việc rất bận.", "我在学校吃，你呢？|Wǒ zài xuéxiào chī, nǐ ne?|Tôi ăn ở trường, còn bạn?"),
};
