// Luyện nói > hội thoại theo chủ đề cho người mới học. Chủ đề giống các giáo trình luyện nói, hội thoại tự viết, không chép từ sách nào.
// lines: "người nói|câu|pinyin|nghĩa". hear: "câu nghe|câu đáp đúng|đáp sai|đáp sai". say: "các cụm|pinyin|nghĩa|(tùy chọn) cách sắp khác cũng đúng".
const split = s => s.trim().split("\n").map(l => l.trim().split("|"));
function topic(id, title, sub, lines, hear, say) {
  return { id, title, sub, lines: split(lines), exercises: [
    { title: "Nghe và chọn câu đáp", hint: "Bấm loa để nghe câu hỏi, rồi chọn câu trả lời hợp lý.",
      items: split(hear).map(([q, ok, ...wrong]) => ({ say: q, text: `{${ok}}`, opts: [ok, ...wrong], note: q })) },
    { title: "Nói thế nào?", hint: "Ghép các cụm thành câu tiếng Trung, rồi nghe và nói theo.",
      items: split(say).map(([zh, py, vi, alts]) => ({ vi, zh, note: py, hear: zh.replace(/ /g, ""), ...(alts && { alts: alts.split(";") }) })) },
  ] };
}

export const TALK = [
  topic("chao-hoi", "Chào hỏi", "Gặp lại người quen", `
A|你好！|Nǐ hǎo!|Chào bạn!
B|你好！好久不见。|Nǐ hǎo! Hǎojiǔ bú jiàn.|Chào bạn! Lâu rồi không gặp.
A|是啊，你最近怎么样？|Shì a, nǐ zuìjìn zěnmeyàng?|Đúng vậy, dạo này bạn thế nào?
B|还不错，就是有点儿忙。你呢？|Hái búcuò, jiùshì yǒudiǎnr máng. Nǐ ne?|Cũng được, chỉ hơi bận. Còn bạn?
A|我也挺好的。|Wǒ yě tǐng hǎo de.|Tôi cũng khá ổn.
B|我得走了，下次见！|Wǒ děi zǒu le, xià cì jiàn!|Tôi phải đi rồi, hẹn lần sau!
A|好，再见！|Hǎo, zàijiàn!|Ừ, tạm biệt!`, `
你最近怎么样？|还不错。|我叫王明。|八点。
好久不见！|是啊，好久不见。|不客气。|对不起。
谢谢你！|不客气。|没关系。|你好。
对不起！|没关系。|不客气。|好久不见。`, `
好久 不 见 ！|Hǎojiǔ bú jiàn!|Lâu rồi không gặp!
你 最近 怎么样 ？|Nǐ zuìjìn zěnmeyàng?|Dạo này bạn thế nào?
我 得 走 了 。|Wǒ děi zǒu le.|Tôi phải đi rồi.`),
  topic("gioi-thieu", "Giới thiệu bản thân", "Tên, quốc tịch, công việc", `
A|你好，我叫阮明，是越南人。|Nǐ hǎo, wǒ jiào Ruǎn Míng, shì Yuènán rén.|Xin chào, tôi tên là Nguyễn Minh, là người Việt Nam.
B|认识你很高兴！我叫李华。|Rènshi nǐ hěn gāoxìng! Wǒ jiào Lǐ Huá.|Rất vui được làm quen! Tôi tên là Lý Hoa.
A|你是哪国人？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?
B|我是中国人，是从上海来的。|Wǒ shì Zhōngguó rén, shì cóng Shànghǎi lái de.|Tôi là người Trung Quốc, đến từ Thượng Hải.
A|你在这儿做什么工作？|Nǐ zài zhèr zuò shénme gōngzuò?|Bạn làm công việc gì ở đây?
B|我在大学教汉语。你呢？|Wǒ zài dàxué jiāo Hànyǔ. Nǐ ne?|Tôi dạy tiếng Trung ở trường đại học. Còn bạn?
A|我是学生，学习经济。|Wǒ shì xuésheng, xuéxí jīngjì.|Tôi là sinh viên, học kinh tế.`, `
你是哪国人？|我是越南人。|我叫阮明。|我在大学。
你叫什么名字？|我叫李华。|我是学生。|我很好。
你做什么工作？|我是老师。|我是越南人。|二十岁。
认识你很高兴！|我也很高兴。|不客气。|没关系。`, `
你 是 哪 国 人 ？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?
认识 你 很 高兴 。|Rènshi nǐ hěn gāoxìng.|Rất vui được làm quen với bạn.
我 是 从 河内 来 的 。|Wǒ shì cóng Hénèi lái de.|Tôi đến từ Hà Nội.`),
  topic("gia-dinh", "Gia đình", "Hỏi về người trong nhà", `
A|你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?
B|五口人：爸爸、妈妈、哥哥、妹妹和我。|Wǔ kǒu rén: bàba, māma, gēge, mèimei hé wǒ.|Năm người: bố, mẹ, anh trai, em gái và tôi.
A|你哥哥做什么工作？|Nǐ gēge zuò shénme gōngzuò?|Anh trai bạn làm nghề gì?
B|他是医生，在医院工作。|Tā shì yīshēng, zài yīyuàn gōngzuò.|Anh ấy là bác sĩ, làm ở bệnh viện.
A|你妹妹多大了？|Nǐ mèimei duō dà le?|Em gái bạn bao nhiêu tuổi rồi?
B|她十岁，上小学四年级。|Tā shí suì, shàng xiǎoxué sì niánjí.|Em ấy mười tuổi, học lớp bốn.`, `
你家有几口人？|四口人。|四个。|四岁。
你妹妹多大了？|十岁。|十口人。|十点。
你爸爸做什么工作？|他是司机。|他六十岁。|他很好。
你有哥哥吗？|有，我有一个哥哥。|我是哥哥。|哥哥很高。`, `
你 家 有 几 口 人 ？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?
他 在 医院 工作 。|Tā zài yīyuàn gōngzuò.|Anh ấy làm việc ở bệnh viện.
我 妹妹 十 岁 。|Wǒ mèimei shí suì.|Em gái tôi mười tuổi.`),
  topic("hen-gap", "Thời gian và hẹn gặp", "Hỏi giờ, rủ đi gặp", `
A|现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?
B|差五分十点。|Chà wǔ fēn shí diǎn.|Mười giờ kém năm.
A|明天上午你有空吗？|Míngtiān shàngwǔ nǐ yǒu kòng ma?|Sáng mai bạn có rảnh không?
B|上午我有课，下午有空。|Shàngwǔ wǒ yǒu kè, xiàwǔ yǒu kòng.|Buổi sáng tôi có tiết học, buổi chiều thì rảnh.
A|那我们下午三点在咖啡馆见面，好吗？|Nà wǒmen xiàwǔ sān diǎn zài kāfēiguǎn jiàn miàn, hǎo ma?|Vậy ba giờ chiều mình gặp ở quán cà phê nhé?
B|好的，不见不散！|Hǎo de, bú jiàn bú sàn!|Được, không gặp không về!`, `
现在几点？|八点半。|八个。|八岁。
你明天有空吗？|有，什么事？|我很好。|明天下雨。
今天星期几？|星期五。|五点。|五岁。
我们几点见面？|三点吧。|三个吧。|三天。`, `
明天 上午 你 有 空 吗 ？|Míngtiān shàngwǔ nǐ yǒu kòng ma?|Sáng mai bạn có rảnh không?|你明天上午有空吗
不 见 不 散 ！|Bú jiàn bú sàn!|Không gặp không về!
现在 几 点 ？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?`),
  topic("mua-sam", "Mua đồ", "Hỏi giá, trả giá", `
A|这个苹果怎么卖？|Zhè ge píngguǒ zěnme mài?|Táo này bán thế nào?
B|五块钱一斤。|Wǔ kuài qián yì jīn.|Năm tệ một cân (nửa ký).
A|太贵了，便宜一点儿吧。|Tài guì le, piányi yìdiǎnr ba.|Đắt quá, bớt chút đi.
B|四块五，不能再便宜了。|Sì kuài wǔ, bù néng zài piányi le.|Bốn tệ rưỡi, không bớt được nữa.
A|好，我要两斤。|Hǎo, wǒ yào liǎng jīn.|Được, tôi lấy hai cân.
B|一共九块。还要别的吗？|Yígòng jiǔ kuài. Hái yào bié de ma?|Tổng cộng chín tệ. Còn lấy gì nữa không?
A|不要了，给你钱。|Bú yào le, gěi nǐ qián.|Thôi, đây gửi tiền.`, `
这个多少钱？|十块钱。|十个。|十点。
你要几斤？|两斤。|两块。|两个人。
还要别的吗？|不要了，谢谢。|太贵了。|不客气。
太贵了，便宜一点儿吧。|好吧，八块。|没关系。|我很好。`, `
太 贵 了 ！|Tài guì le!|Đắt quá!
一共 多少 钱 ？|Yígòng duōshao qián?|Tổng cộng bao nhiêu tiền?
我 要 两 斤 。|Wǒ yào liǎng jīn.|Tôi lấy hai cân.`),
  topic("goi-mon", "Gọi món", "Ở quán ăn", `
A|服务员，点菜！|Fúwùyuán, diǎn cài!|Phục vụ ơi, gọi món!
B|您好，请问吃点儿什么？|Nín hǎo, qǐngwèn chī diǎnr shénme?|Chào anh, anh muốn ăn gì ạ?
A|来一个宫保鸡丁，一碗米饭。|Lái yí ge gōngbǎo jīdīng, yì wǎn mǐfàn.|Cho một đĩa gà Cung Bảo, một bát cơm.
B|喝什么？|Hē shénme?|Anh uống gì ạ?
A|一瓶啤酒。菜别太辣。|Yì píng píjiǔ. Cài bié tài là.|Một chai bia. Món đừng cay quá nhé.
B|好的，请稍等。|Hǎo de, qǐng shāo děng.|Vâng, anh đợi một lát.
A|服务员，买单！|Fúwùyuán, mǎi dān!|Phục vụ ơi, tính tiền!`, `
您吃点儿什么？|来一碗面条。|我是学生。|一共十块。
喝什么？|来一杯茶。|来一碗米饭。|不客气。
要辣的吗？|不要太辣。|太贵了。|我不渴。
一共八十块。|好，给你钱。|不见不散。|好久不见。`, `
服务员 ， 买单 ！|Fúwùyuán, mǎi dān!|Phục vụ ơi, tính tiền!
来 一 碗 米饭 。|Lái yì wǎn mǐfàn.|Cho một bát cơm.
别 太 辣 。|Bié tài là.|Đừng cay quá.`),
  topic("hoi-duong", "Hỏi đường", "Đi đến ga tàu điện ngầm", `
A|请问，地铁站怎么走？|Qǐngwèn, dìtiězhàn zěnme zǒu?|Xin hỏi, ga tàu điện ngầm đi thế nào?
B|一直往前走，到第二个路口往右拐。|Yìzhí wǎng qián zǒu, dào dì-èr ge lùkǒu wǎng yòu guǎi.|Cứ đi thẳng, đến ngã tư thứ hai thì rẽ phải.
A|远不远？|Yuǎn bu yuǎn?|Có xa không?
B|不远，走路五分钟就到了。|Bù yuǎn, zǒulù wǔ fēnzhōng jiù dào le.|Không xa, đi bộ năm phút là tới.
A|地铁站在银行旁边吗？|Dìtiězhàn zài yínháng pángbiān ma?|Ga tàu ở cạnh ngân hàng phải không?
B|不，在银行对面。|Bù, zài yínháng duìmiàn.|Không, ở đối diện ngân hàng.
A|谢谢您！|Xièxie nín!|Cảm ơn ông!`, `
地铁站怎么走？|一直往前走。|五块钱。|我不累。
远不远？|不远，很近。|不贵。|不客气。
银行在哪儿？|在学校旁边。|在三点。|我是学生。
要走多长时间？|十分钟左右。|十公里。|十块钱。`, `
往 右 拐 。|Wǎng yòu guǎi.|Rẽ phải.
地铁站 怎么 走 ？|Dìtiězhàn zěnme zǒu?|Ga tàu điện ngầm đi thế nào?
一直 往 前 走 。|Yìzhí wǎng qián zǒu.|Cứ đi thẳng về phía trước.`),
  topic("suc-khoe", "Sức khỏe", "Khi bị ốm", `
A|你怎么了？脸色不太好。|Nǐ zěnme le? Liǎnsè bú tài hǎo.|Bạn sao thế? Sắc mặt không tốt lắm.
B|我头疼，还有点儿发烧。|Wǒ tóu téng, hái yǒudiǎnr fā shāo.|Tôi đau đầu, còn hơi sốt.
A|你去医院看看吧。|Nǐ qù yīyuàn kànkan ba.|Bạn đi bệnh viện khám xem sao.
B|不用，我吃点儿药就好了。|Búyòng, wǒ chī diǎnr yào jiù hǎo le.|Không cần đâu, tôi uống chút thuốc là khỏi.
A|那你多喝水，早点儿休息。|Nà nǐ duō hē shuǐ, zǎo diǎnr xiūxi.|Vậy bạn uống nhiều nước, nghỉ sớm nhé.
B|谢谢你的关心。|Xièxie nǐ de guānxīn.|Cảm ơn bạn đã quan tâm.`, `
你怎么了？|我有点儿头疼。|我叫小王。|我在家。
你发烧吗？|有点儿发烧。|有点儿贵。|我不饿。
你去医院了吗？|还没去。|还没吃。|我很高兴。
早点儿休息吧！|好的，谢谢。|没关系。|不见不散。`, `
我 头 疼 。|Wǒ tóu téng.|Tôi đau đầu.
多 喝 水 。|Duō hē shuǐ.|Uống nhiều nước nhé.
你 怎么 了 ？|Nǐ zěnme le?|Bạn sao thế?`),
];
