// Luyện thêm > Sắp xếp câu. Câu tự soạn theo kiểu bài sắp xếp câu HSK 1 đến 6, không chép từ tài liệu nào.
// Mỗi dòng: các cụm cách nhau bằng dấu cách | pinyin | nghĩa | (tùy chọn) cách sắp khác cũng đúng, ngăn bằng ;
// Dấu câu đứng yên tại chỗ, người học chỉ xếp các cụm chữ Hán. Thêm câu thì nhớ ghi cả những cách sắp khác cũng đúng.
const rows = s => s.trim().split("\n").map(line => {
  const [zh, py, vi, alts] = line.trim().split("|");
  return { vi, zh, note: py, hear: zh.replace(/ /g, ""), ...(alts && { alts: alts.split(";") }) };
});
const unit = (n, title, text) => {
  const items = rows(text), hint = "Bấm các cụm theo đúng thứ tự để ghép thành câu. Bấm vào ô đã chọn để chọn lại.";
  return { id: `hsk${n}`, title: `HSK ${n}`, sub: title, exercises: [
    { title: "Phần 1", hint, items: items.slice(0, 10) }, { title: "Phần 2", hint, items: items.slice(10) }] };
};

export const ORDER = [
  unit(1, "Câu ngắn hằng ngày: 是, 有, 在, câu hỏi", `
我 是 越南人 。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.
你 叫 什么 名字 ？|Nǐ jiào shénme míngzi?|Bạn tên là gì?
她 是 我 的 汉语 老师 。|Tā shì wǒ de Hànyǔ lǎoshī.|Cô ấy là giáo viên tiếng Trung của tôi.
我 家 有 四 口 人 。|Wǒ jiā yǒu sì kǒu rén.|Nhà tôi có bốn người.
今天 是 星期三 。|Jīntiān shì xīngqīsān.|Hôm nay là thứ Tư.
你 的 手机 号 是 多少 ？|Nǐ de shǒujī hào shì duōshao?|Số điện thoại của bạn là bao nhiêu?
我 想 喝 一 杯 茶 。|Wǒ xiǎng hē yì bēi chá.|Tôi muốn uống một cốc trà.
他 在 医院 工作 。|Tā zài yīyuàn gōngzuò.|Anh ấy làm việc ở bệnh viện.
明天 我们 去 商店 买 东西 。|Míngtiān wǒmen qù shāngdiàn mǎi dōngxi.|Ngày mai chúng tôi đi cửa hàng mua đồ.|我们明天去商店买东西
现在 几 点 ？|Xiànzài jǐ diǎn?|Bây giờ là mấy giờ?
我 不 会 开 车 。|Wǒ bú huì kāi chē.|Tôi không biết lái xe.
桌子 上 有 一 本 书 。|Zhuōzi shang yǒu yì běn shū.|Trên bàn có một quyển sách.
你 喜欢 吃 米饭 吗 ？|Nǐ xǐhuan chī mǐfàn ma?|Bạn có thích ăn cơm không?
我 的 猫 在 椅子 下面 。|Wǒ de māo zài yǐzi xiàmiàn.|Con mèo của tôi ở dưới ghế.
他们 都 是 中国 学生 。|Tāmen dōu shì Zhōngguó xuésheng.|Họ đều là học sinh Trung Quốc.
昨天 下 雨 了 。|Zuótiān xià yǔ le.|Hôm qua trời mưa.
我 坐 出租车 去 机场 。|Wǒ zuò chūzūchē qù jīchǎng.|Tôi đi taxi ra sân bay.
这 件 衣服 多少 钱 ？|Zhè jiàn yīfu duōshao qián?|Bộ quần áo này bao nhiêu tiền?
我 女儿 今年 五 岁 。|Wǒ nǚ'ér jīnnián wǔ suì.|Con gái tôi năm nay năm tuổi.|今年我女儿五岁
请 喝 水 。|Qǐng hē shuǐ.|Mời uống nước.`),
  unit(2, "Đang làm, đã từng, so sánh, vì… nên…", `
我 每天 早上 七 点 起床 。|Wǒ měitiān zǎoshang qī diǎn qǐchuáng.|Mỗi sáng tôi dậy lúc bảy giờ.|每天早上我七点起床
外面 正在 下雪 。|Wàimiàn zhèngzài xià xuě.|Bên ngoài đang có tuyết rơi.
他 比 我 高 一点儿 。|Tā bǐ wǒ gāo yìdiǎnr.|Anh ấy cao hơn tôi một chút.
我 已经 吃 过 晚饭 了 。|Wǒ yǐjīng chī guo wǎnfàn le.|Tôi đã ăn tối rồi.
你 去 过 北京 吗 ？|Nǐ qù guo Běijīng ma?|Bạn đã từng đến Bắc Kinh chưa?
从 我家 到 公司 要 二十 分钟 。|Cóng wǒ jiā dào gōngsī yào èrshí fēnzhōng.|Từ nhà tôi đến công ty mất hai mươi phút.|从公司到我家要二十分钟
因为 下雨 ， 所以 我 没 去 。|Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.|Vì trời mưa nên tôi không đi.
妈妈 让 我 早点儿 回家 。|Māma ràng wǒ zǎo diǎnr huí jiā.|Mẹ bảo tôi về nhà sớm một chút.
这 是 我 第一 次 来 中国 。|Zhè shì wǒ dì-yī cì lái Zhōngguó.|Đây là lần đầu tiên tôi đến Trung Quốc.
他 一边 唱歌 一边 跳舞 。|Tā yìbiān chàng gē yìbiān tiào wǔ.|Anh ấy vừa hát vừa nhảy.|他一边跳舞一边唱歌
你 的 汉语 说 得 很 好 。|Nǐ de Hànyǔ shuō de hěn hǎo.|Bạn nói tiếng Trung rất giỏi.
我 觉得 这 个 菜 有点儿 辣 。|Wǒ juéde zhè ge cài yǒudiǎnr là.|Tôi thấy món này hơi cay.
别 忘了 带 护照 。|Bié wàngle dài hùzhào.|Đừng quên mang hộ chiếu.
我 在 这儿 等 你 。|Wǒ zài zhèr děng nǐ.|Tôi đợi bạn ở đây.
他 跑步 跑 得 非常 快 。|Tā pǎobù pǎo de fēicháng kuài.|Anh ấy chạy rất nhanh.
你 要 咖啡 还是 茶 ？|Nǐ yào kāfēi háishi chá?|Bạn muốn cà phê hay trà?|你要茶还是咖啡
姐姐 送给 我 一 块 手表 。|Jiějie sòng gěi wǒ yí kuài shǒubiǎo.|Chị gái tặng tôi một chiếc đồng hồ.
我们 下个月 去 旅游 吧 。|Wǒmen xià ge yuè qù lǚyóu ba.|Tháng sau chúng ta đi du lịch nhé.|下个月我们去旅游吧
医生 说 我 要 多 休息 。|Yīshēng shuō wǒ yào duō xiūxi.|Bác sĩ nói tôi cần nghỉ ngơi nhiều.
教室里 一个人 也 没有 。|Jiàoshì li yí ge rén yě méiyǒu.|Trong lớp không có một ai.`),
  unit(3, "Câu 把, 被, bổ ngữ, 越…越…", `
我 把 作业 做完 了 。|Wǒ bǎ zuòyè zuòwán le.|Tôi làm xong bài tập rồi.
他 被 老师 批评 了 。|Tā bèi lǎoshī pīpíng le.|Anh ấy bị thầy giáo phê bình.
你 越 说 ， 我 越 不 明白 。|Nǐ yuè shuō, wǒ yuè bù míngbai.|Bạn càng nói tôi càng không hiểu.
天气 越来越 冷 了 。|Tiānqì yuèláiyuè lěng le.|Trời ngày càng lạnh.
虽然 很累 ， 但是 他 很 高兴 。|Suīrán hěn lèi, dànshì tā hěn gāoxìng.|Tuy mệt nhưng anh ấy rất vui.
除了 汉语 ， 我 还 会 说 英语 。|Chúle Hànyǔ, wǒ hái huì shuō Yīngyǔ.|Ngoài tiếng Trung, tôi còn biết nói tiếng Anh.
请 把 窗户 打开 。|Qǐng bǎ chuānghu dǎkāi.|Làm ơn mở cửa sổ ra.
这本书 我 看了 两遍 。|Zhè běn shū wǒ kànle liǎng biàn.|Quyển sách này tôi đã đọc hai lần.|我看了两遍这本书
只要 你 努力 ， 就 能 成功 。|Zhǐyào nǐ nǔlì, jiù néng chénggōng.|Chỉ cần bạn cố gắng là sẽ thành công.
他 对 历史 很 感兴趣 。|Tā duì lìshǐ hěn gǎn xìngqù.|Anh ấy rất hứng thú với lịch sử.
我 一 回家 就 睡觉 了 。|Wǒ yì huí jiā jiù shuì jiào le.|Tôi vừa về đến nhà là đi ngủ ngay.
黑板上 写着 几个 字 。|Hēibǎn shang xiězhe jǐ ge zì.|Trên bảng có viết mấy chữ.
你 先 洗手 ， 再 吃饭 。|Nǐ xiān xǐ shǒu, zài chī fàn.|Bạn rửa tay trước rồi hãy ăn cơm.
这个问题 我 听不懂 。|Zhè ge wèntí wǒ tīng bu dǒng.|Vấn đề này tôi nghe không hiểu.|我听不懂这个问题
我的 钱包 不见 了 。|Wǒ de qiánbāo bú jiàn le.|Ví tiền của tôi không thấy đâu nữa.
她 长得 跟 她妈妈 一样 漂亮 。|Tā zhǎng de gēn tā māma yíyàng piàoliang.|Cô ấy xinh giống hệt mẹ.
为了 身体 健康 ， 他 每天 锻炼 。|Wèile shēntǐ jiànkāng, tā měitiān duànliàn.|Vì sức khỏe, anh ấy tập thể dục mỗi ngày.
我 刚才 看见 他 出去 了 。|Wǒ gāngcái kànjiàn tā chūqu le.|Tôi vừa thấy anh ấy đi ra ngoài.|刚才我看见他出去了
这家 饭馆 的 菜 又 便宜 又 好吃 。|Zhè jiā fànguǎn de cài yòu piányi yòu hǎochī.|Món ăn của quán này vừa rẻ vừa ngon.|这家饭馆的菜又好吃又便宜
他 把 手机 忘在 出租车上 了 。|Tā bǎ shǒujī wàng zài chūzūchē shang le.|Anh ấy để quên điện thoại trên taxi.`),
  unit(4, "Câu dài hơn: 无论, 即使, 不仅…而且…", `
他 竟然 把 我的 生日 忘了 。|Tā jìngrán bǎ wǒ de shēngrì wàng le.|Anh ấy vậy mà quên mất sinh nhật tôi.
无论 多忙 ， 她 都 坚持 看书 。|Wúlùn duō máng, tā dōu jiānchí kàn shū.|Dù bận đến đâu, cô ấy cũng kiên trì đọc sách.
这次 考试 的 结果 让 大家 很 吃惊 。|Zhè cì kǎoshì de jiéguǒ ràng dàjiā hěn chījīng.|Kết quả kỳ thi lần này khiến mọi người rất ngạc nhiên.
我们 应该 互相 帮助 。|Wǒmen yīnggāi hùxiāng bāngzhù.|Chúng ta nên giúp đỡ lẫn nhau.
他的 解释 让 我 感到 很 失望 。|Tā de jiěshì ràng wǒ gǎndào hěn shīwàng.|Lời giải thích của anh ấy khiến tôi rất thất vọng.
即使 明天 下雨 ， 比赛 也 会 继续 。|Jíshǐ míngtiān xià yǔ, bǐsài yě huì jìxù.|Cho dù mai trời mưa, trận đấu vẫn sẽ tiếp tục.|明天即使下雨比赛也会继续
请 你 把 这份 材料 复印 三份 。|Qǐng nǐ bǎ zhè fèn cáiliào fùyìn sān fèn.|Bạn làm ơn photo tài liệu này ba bản.
他 一直 在 考虑 要不要 搬家 。|Tā yìzhí zài kǎolǜ yào bu yào bān jiā.|Anh ấy cứ cân nhắc có nên chuyển nhà hay không.
这个 消息 是 从 网上 看到 的 。|Zhè ge xiāoxi shì cóng wǎng shang kàndào de.|Tin này là tôi đọc được trên mạng.
他 连 一句话 都 没说 就 走了 。|Tā lián yí jù huà dōu méi shuō jiù zǒu le.|Anh ấy chẳng nói một câu nào đã bỏ đi.
只有 多 练习 ， 才 能 说得 流利 。|Zhǐyǒu duō liànxí, cái néng shuō de liúlì.|Chỉ khi luyện nhiều mới nói lưu loát được.
我 差点儿 错过了 最后 一班 地铁 。|Wǒ chàdiǎnr cuòguòle zuìhòu yì bān dìtiě.|Tôi suýt nữa lỡ chuyến tàu điện ngầm cuối cùng.
这件事 你 最好 先 问问 经理 。|Zhè jiàn shì nǐ zuìhǎo xiān wènwen jīnglǐ.|Việc này tốt nhất bạn hỏi giám đốc trước.|你最好先问问经理这件事
他 不仅 会 做饭 ， 而且 做得 很 好吃 。|Tā bùjǐn huì zuò fàn, érqiě zuò de hěn hǎochī.|Anh ấy không những biết nấu ăn mà còn nấu rất ngon.
窗外 的 风景 美得 像 一幅 画 。|Chuāng wài de fēngjǐng měi de xiàng yì fú huà.|Phong cảnh ngoài cửa sổ đẹp như một bức tranh.
我 对 这里 的 生活 已经 习惯 了 。|Wǒ duì zhèlǐ de shēnghuó yǐjīng xíguàn le.|Tôi đã quen với cuộc sống ở đây rồi.|我已经对这里的生活习惯了
他 把 房间 打扫得 干干净净 。|Tā bǎ fángjiān dǎsǎo de gāngānjìngjìng.|Anh ấy dọn phòng sạch bong.
按照 规定 ， 这里 不能 抽烟 。|Ànzhào guīdìng, zhèlǐ bù néng chōu yān.|Theo quy định, ở đây không được hút thuốc.
我们俩 的 看法 完全 不同 。|Wǒmen liǎ de kànfǎ wánquán bù tóng.|Quan điểm của hai chúng tôi hoàn toàn khác nhau.
他 是 去年 从 国外 回来 的 。|Tā shì qùnián cóng guówài huílai de.|Anh ấy từ nước ngoài về vào năm ngoái.`),
  unit(5, "毕竟, 与其…不如…, 宁可…也…", `
她 毕竟 是 新手 ， 难免 会 出错 。|Tā bìjìng shì xīnshǒu, nánmiǎn huì chū cuò.|Dù sao cô ấy cũng là người mới, khó tránh khỏi sai sót.
这项 政策 对 经济 产生了 很大 的 影响 。|Zhè xiàng zhèngcè duì jīngjì chǎnshēngle hěn dà de yǐngxiǎng.|Chính sách này đã tác động lớn đến kinh tế.
与其 在家 发呆 ， 不如 出去 走走 。|Yǔqí zài jiā fādāi, bùrú chūqu zǒuzou.|Thay vì ngồi ngẩn ở nhà, chi bằng ra ngoài đi dạo.
他 一 进门 就 发现 钥匙 不见了 。|Tā yí jìn mén jiù fāxiàn yàoshi bú jiàn le.|Anh ấy vừa vào cửa đã thấy chìa khóa biến mất.
随着 年龄 的 增长 ， 他 变得 越来越 沉默 。|Suízhe niánlíng de zēngzhǎng, tā biàn de yuèláiyuè chénmò.|Tuổi càng lớn, anh ấy càng trở nên trầm lặng.
这份 报告 必须 在 周五 之前 交上去 。|Zhè fèn bàogào bìxū zài zhōuwǔ zhīqián jiāo shàngqu.|Bản báo cáo này phải nộp trước thứ Sáu.
他 宁可 自己 吃亏 ， 也 不 愿意 麻烦 别人 。|Tā nìngkě zìjǐ chīkuī, yě bú yuànyì máfan biérén.|Anh ấy thà mình chịu thiệt chứ không muốn làm phiền người khác.
你 千万 别 把 这件事 告诉 他 。|Nǐ qiānwàn bié bǎ zhè jiàn shì gàosu tā.|Bạn nhất định đừng kể chuyện này cho anh ấy.
经过 反复 讨论 ， 大家 终于 达成了 一致 。|Jīngguò fǎnfù tǎolùn, dàjiā zhōngyú dáchéngle yízhì.|Qua nhiều lần thảo luận, cuối cùng mọi người đã thống nhất.
他 说 的 话 未必 是 真的 。|Tā shuō de huà wèibì shì zhēn de.|Lời anh ấy nói chưa chắc đã là thật.
这道菜 的 味道 跟 我 想象 的 不一样 。|Zhè dào cài de wèidao gēn wǒ xiǎngxiàng de bù yíyàng.|Vị của món này không giống như tôi tưởng.
为了 赶上 飞机 ， 他 连 早饭 都 没吃 。|Wèile gǎnshàng fēijī, tā lián zǎofàn dōu méi chī.|Để kịp chuyến bay, anh ấy đến bữa sáng cũng không ăn.
这部 小说 是 根据 真实 故事 改编 的 。|Zhè bù xiǎoshuō shì gēnjù zhēnshí gùshi gǎibiān de.|Cuốn tiểu thuyết này được chuyển thể từ chuyện có thật.
他 总是 把 工作 放在 第一位 。|Tā zǒngshì bǎ gōngzuò fàng zài dì-yī wèi.|Anh ấy luôn đặt công việc lên hàng đầu.
幸亏 你 提醒 我 ， 不然 我 就 忘了 。|Xìngkuī nǐ tíxǐng wǒ, bùrán wǒ jiù wàng le.|May mà bạn nhắc tôi, không thì tôi quên mất rồi.
他的 中文 水平 提高得 非常 快 。|Tā de Zhōngwén shuǐpíng tígāo de fēicháng kuài.|Trình độ tiếng Trung của anh ấy tiến bộ rất nhanh.
这个 方案 在 实际 操作 中 存在 不少 问题 。|Zhè ge fāng'àn zài shíjì cāozuò zhōng cúnzài bù shǎo wèntí.|Phương án này khi làm thực tế còn nhiều vấn đề.
他 忍不住 笑了 起来 。|Tā rěn bu zhù xiàole qǐlai.|Anh ấy không nhịn được, bật cười.
不管 结果 如何 ， 我们 都 要 尽力 。|Bùguǎn jiéguǒ rúhé, wǒmen dōu yào jìnlì.|Bất kể kết quả ra sao, chúng ta đều phải cố hết sức.
他 把 旧 照片 整理成了 一本 相册 。|Tā bǎ jiù zhàopiàn zhěnglǐ chéngle yì běn xiàngcè.|Anh ấy sắp xếp ảnh cũ thành một cuốn album.`),
  unit(6, "Câu văn viết: 之所以, 哪怕, 一旦, 尽管", `
面对 突如其来 的 变化 ， 他 显得 十分 镇定 。|Miànduì tūrú-qílái de biànhuà, tā xiǎnde shífēn zhèndìng.|Trước thay đổi bất ngờ, anh ấy tỏ ra rất bình tĩnh.
这项 技术 的 推广 仍然 面临 诸多 障碍 。|Zhè xiàng jìshù de tuīguǎng réngrán miànlín zhūduō zhàng'ài.|Việc phổ biến công nghệ này vẫn gặp nhiều trở ngại.
他 之所以 成功 ， 是 因为 从不 轻易 放弃 。|Tā zhī suǒyǐ chénggōng, shì yīnwèi cóng bù qīngyì fàngqì.|Sở dĩ anh ấy thành công là vì không bao giờ dễ dàng bỏ cuộc.
这篇 文章 的 观点 未免 过于 片面 。|Zhè piān wénzhāng de guāndiǎn wèimiǎn guòyú piànmiàn.|Quan điểm của bài viết này e là quá phiến diện.
双方 经过 多轮 谈判 ， 终于 签订了 合同 。|Shuāngfāng jīngguò duō lún tánpàn, zhōngyú qiāndìngle hétong.|Qua nhiều vòng đàm phán, cuối cùng hai bên đã ký hợp đồng.
他的 一番 话 令 在场 的 人 深受 感动 。|Tā de yì fān huà lìng zàichǎng de rén shēn shòu gǎndòng.|Lời nói của anh ấy khiến những người có mặt vô cùng cảm động.
哪怕 只有 一线 希望 ， 我们 也 不会 放弃 。|Nǎpà zhǐyǒu yí xiàn xīwàng, wǒmen yě bú huì fàngqì.|Dù chỉ còn một tia hy vọng, chúng tôi cũng sẽ không bỏ cuộc.
这座 古城 至今 保存得 相当 完整 。|Zhè zuò gǔchéng zhìjīn bǎocún de xiāngdāng wánzhěng.|Cổ thành này đến nay vẫn được giữ gìn khá nguyên vẹn.
公司 决定 对 管理 制度 进行 全面 改革 。|Gōngsī juédìng duì guǎnlǐ zhìdù jìnxíng quánmiàn gǎigé.|Công ty quyết định cải cách toàn diện chế độ quản lý.
他 对 这个 领域 的 研究 可谓 首屈一指 。|Tā duì zhè ge lǐngyù de yánjiū kěwèi shǒuqū-yìzhǐ.|Nghiên cứu của ông ấy trong lĩnh vực này có thể nói là đứng đầu.
一旦 错过 这次 机会 ， 就 很难 再 有了 。|Yídàn cuòguò zhè cì jīhuì, jiù hěn nán zài yǒu le.|Một khi bỏ lỡ cơ hội này thì rất khó có lại.
他 毫不 犹豫 地 答应了 我的 请求 。|Tā háobù yóuyù de dāyingle wǒ de qǐngqiú.|Anh ấy không chút do dự nhận lời đề nghị của tôi.
这种 现象 在 年轻人 中 相当 普遍 。|Zhè zhǒng xiànxiàng zài niánqīngrén zhōng xiāngdāng pǔbiàn.|Hiện tượng này khá phổ biến trong giới trẻ.
由于 资金 不足 ， 项目 被迫 暂停 。|Yóuyú zījīn bùzú, xiàngmù bèipò zàntíng.|Do thiếu vốn, dự án buộc phải tạm dừng.
他的 演讲 博得了 观众 的 阵阵 掌声 。|Tā de yǎnjiǎng bódéle guānzhòng de zhènzhèn zhǎngshēng.|Bài diễn thuyết của anh ấy nhận được những tràng pháo tay của khán giả.
我们 不能 只 看 表面 ， 而 忽视 本质 。|Wǒmen bù néng zhǐ kàn biǎomiàn, ér hūshì běnzhì.|Chúng ta không thể chỉ nhìn bề ngoài mà bỏ qua bản chất.
老人的 话 虽然 不多 ， 却 句句 在理 。|Lǎorén de huà suīrán bù duō, què jùjù zài lǐ.|Lời cụ già tuy không nhiều nhưng câu nào cũng có lý.
他 把 全部 精力 都 投入到了 工作 中 。|Tā bǎ quánbù jīnglì dōu tóurù dàole gōngzuò zhōng.|Anh ấy dồn toàn bộ tâm sức vào công việc.
这个 决定 无疑 是 明智的 。|Zhè ge juédìng wúyí shì míngzhì de.|Quyết định này chắc chắn là sáng suốt.
尽管 困难 重重 ， 他们 依旧 按时 完成了 任务 。|Jǐnguǎn kùnnan chóngchóng, tāmen yījiù ànshí wánchéngle rènwu.|Dù khó khăn chồng chất, họ vẫn hoàn thành nhiệm vụ đúng hạn.`),
];
