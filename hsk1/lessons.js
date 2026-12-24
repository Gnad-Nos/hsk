// [hán tự, pinyin, từ loại (nhiều loại thì cách nhau dấu cách), nghĩa, ghi chú?]  — ghi chú "tên riêng" ứng với dấu * trong slide
export const LESSONS = [
  { id: "bai1", n: 1, title: "你好！", sub: "Nǐ hǎo! · Xin chào!",
    words: [
      ["你","nǐ","dai","bạn, anh, chị (ngôi thứ 2 số ít)"],
      ["你们","nǐmen","dai","các bạn, các anh, các chị"],
      ["我","wǒ","dai","tôi, mình"],
      ["好","hǎo","tinh","tốt; hay; khỏe"],
      ["您","nín","dai","ông, bà, ngài (cách gọi kính trọng)"],
      ["大家","dàjiā","dai","mọi người"],
      ["老师","lǎoshī","danh","thầy giáo, cô giáo"],
      ["学生","xuésheng","danh","học sinh, sinh viên"],
      ["同学","tóngxué","danh","bạn học"],
      ["谢谢","xièxie","dong","cảm ơn"],
      ["不","bù","pho","không"],
      ["客气","kèqi","tinh dong","lịch sự, khách sáo (不客气: đừng khách sáo)"],
      ["再见","zàijiàn","dong","tạm biệt, hẹn gặp lại"] ],
    grids: [
      { title: "Từ quen thuộc", rows: [
        ["茶 chá","狗 gǒu","猫 māo","菜 cài","口 kǒu","饭 fàn","朋友 péngyou","面包 miànbāo","妹妹 mèimei","白天 báitiān","饭店 fàndiàn","房间 fángjiān"] ] },
      { title: "Luyện đọc thanh mẫu (thanh 1)", rows: [
        ["bā","pā","mā","fā"],
        ["bī","pī","mī","fū"],
        ["bū","pū","mū","hū"],
        ["bō","pō","dā","tā"],
        ["dī","tī","nī","lī"],
        ["gū","kū","bāo","pāo"],
        ["māo","dāo","tāo","lāo"],
        ["gāo","hāo"] ] },
      { title: "Luyện 4 thanh điệu", rows: [
        ["mā","má","mǎ","mà"],
        ["bā","bá","bǎ","bà"],
        ["nī","ní","nǐ","nì"],
        ["māo","máo","mǎo","mào"],
        ["māi","mái","mǎi","mài"],
        ["huō","huó","huǒ","huò"],
        ["huā","huá","huǎ","huà"],
        ["fēi","féi","fěi","fèi"],
        ["guāi","guái","guǎi","guài"] ] },
      { title: "Bài tập về nhà: quay video luyện đọc", rows: [
        ["bā","fá","mó","féi"],
        ["de","táo","nèi","lǎo"],
        ["guò","guā","guó","kuài"],
        ["huì","huí","kǎo","hǎo"],
        ["miè","hào","māo","mào"],
        ["huǒ","huò","liǎ","ěr"],
        ["èr","yú","yù","dié"],
        ["yǔ","yuè","fā","lüè"],
        ["guī","duì","kuā"] ] } ],
    tables: [
      { title: "Chào hỏi, cảm ơn, tạm biệt", head: ["Câu","Nghĩa"], rows: [
        ["你好！ Nǐ hǎo!","Xin chào!"],["老师，您好！ Lǎoshī, nín hǎo!","Em chào thầy/cô ạ!"],
        ["大家好！ Dàjiā hǎo!","Chào mọi người!"],["你们好！ Nǐmen hǎo!","Chào các bạn!"],
        ["谢谢你！ Xièxie nǐ!","Cảm ơn bạn!"],["不客气！ Bú kèqi!","Đừng khách sáo, không có gì!"],
        ["不谢！ Bú xiè!","Không cần cảm ơn đâu!"],["同学们，再见！ Tóngxuémen, zàijiàn!","Tạm biệt các em!"] ] },
      { title: "不 + động từ: không làm gì", head: ["Động từ","Phủ định"], rows: [
        ["吃 chī: ăn","不吃 bù chī"],["喝 hē: uống","不喝 bù hē"],["去 qù: đi","不去 bú qù (不 đọc thành bú trước thanh 4)"] ] },
      { title: "Chiết tự", head: ["Chữ","Cấu tạo"], rows: [
        ["你 nǐ","亻 bộ nhân đứng + 尔 ěr"],["们 men","亻 bộ nhân đứng + 门 mén"],["好 hǎo","女 bộ nữ + 子 bộ tử"],["您 nín","你 nǐ + 心 bộ tâm"] ] },
      { title: "Các nét cơ bản", head: ["Nét","Tên","Cách viết"], rows: [
        [{ path: "M4 13L20 11.5" },"ngang","từ trái sang phải"],[{ path: "M12 3v18" },"sổ thẳng","từ trên xuống dưới"],
        [{ path: "M10 8q4 2 4.5 6" },"chấm","chấm từ trên xuống"],[{ path: "M6 16L18 8" },"hất","đi lên, từ trái sang phải"],
        [{ path: "M16 4Q14 14 6 20" },"phẩy","cong xuống, từ phải qua trái"],[{ path: "M6 5Q11 15 19 19" },"mác","xiên xuống, từ trái qua phải"],
        [{ path: "M4 8H19L16 13" },"ngang móc","nét ngang, cuối nét có móc"],[{ path: "M14 3V19Q13.5 21 9 18" },"sổ móc","nét sổ, cuối nét có móc"],
        [{ path: "M7 4V18H20" },"sổ gập","nét sổ rồi gập sang phải"] ] },
      { title: "Thanh mẫu", head: ["Âm","Cách đọc","Ví dụ"], rows: [
        ["b","hai môi khép rồi bật ra, không bật hơi","爸爸 bàba, 比 bǐ, 部 bù"],["p","như b nhưng bật hơi","跑 pǎo, 爬 pá, 破 pò"],
        ["m","hai môi khép, hơi ra đường mũi","妈妈 māma, 马 mǎ, 买 mǎi"],["f","răng trên chạm môi dưới","飞 fēi, 发 fā, 父母 fùmǔ"],
        ["d","đầu lưỡi chạm chân răng trên, không bật hơi","弟弟 dìdi, 大 dà, 读 dú"],["t","như d nhưng bật hơi","天 tiān, 他 tā, 疼 téng"],
        ["n","đầu lưỡi chạm lợi trên, hơi ra đường mũi","奶奶 nǎinai, 你 nǐ, 内 nèi"],["l","lưỡi lùi sau hơn n, hơi ra hai bên lưỡi","梨 lí, 路 lù, 老 lǎo"],
        ["g","cuống lưỡi nâng sát ngạc mềm, không bật hơi","哥哥 gēge, 古 gǔ, 改 gǎi"],["k","như g nhưng bật hơi","口 kǒu, 课 kè, 哭 kū"],
        ["h","hơi ma sát ở cuống lưỡi","花 huā, 喝 hē, 黑 hēi"],["w","cách viết của u khi đứng đầu âm tiết","我 wǒ, 文 wén, 问 wèn"] ] },
      { title: "Vận mẫu", head: ["Vần","Cách đọc","Ví dụ"], rows: [
        ["a","miệng mở rộng, lưỡi thấp, không tròn môi","阿姨 āyí"],["o","miệng mở vừa, tròn môi","噢 ō"],["e","miệng mở vừa, không tròn môi","饿 è"],
        ["i","miệng hé, môi dẹt","一 yī"],["u","miệng hé, môi tròn","不 bù"],["ü","lưỡi như i nhưng môi tròn","绿 lǜ"],
        ["ai","gần giống ai","来 lái"],["ei","gần giống ây","内 nèi"],["ao","gần giống ao","宝贝 bǎobèi"],["uo","gần giống ua","过 guò"],
        ["ia","lướt qua i, nhấn a","家 jiā"],["ie","gần giống ia","姐姐 jiějie"],["ua","gần giống oa","花 huā"],["üe","gần giống uê","月 yuè"],
        ["uai","gần giống oai","坏 huài"],["iao","lướt qua i, nhấn ao","香蕉 xiāngjiāo"],["uei (ui)","gần giống uây","会 huì"] ] } ] },

  { id: "bai2", n: 2, title: "我叫李文！", sub: "Wǒ jiào Lǐ Wén! · Tôi tên là Lý Văn",
    words: [
      ["请问","qǐngwèn","dong","cho hỏi, xin hỏi"],
      ["叫","jiào","dong","gọi, tên là"],
      ["什么","shénme","dai","gì, cái gì (từ để hỏi)"],
      ["名字","míngzi","danh","tên"],
      ["是","shì","dong","là"],
      ["没事","méishì","dong","không sao, không có việc gì"],
      ["很","hěn","pho","rất"],
      ["高兴","gāoxìng","tinh","vui, vui vẻ"],
      ["认识","rènshi","dong","quen, quen biết; biết, nhận ra"],
      ["也","yě","pho","cũng"] ],
    grids: [
      { title: "Từ có j, q, x và y", rows: [
        ["再见 zàijiàn","谢谢 xièxie","星期 xīngqī","高兴 gāoxìng","酒 jiǔ","牛奶 niúnǎi","休息 xiūxi","叶子 yèzi","游泳 yóuyǒng","旅游 lǚyóu"] ] },
      { title: "Luyện đọc vận mẫu", rows: [
        ["bā","mǎ","pò","mó","le","hē"], ["yī","nǐ","hú","bù","yú","lǚ"],
        ["gāi","tài","měi","féi","māo","gǎo"], ["huò","duō","miè","tiě"],
        ["huái","guài","huì","duì"], ["huā","guā","yuè","lüè"] ] },
      { title: "Luyện 4 thanh điệu", rows: [
        ["jī","jí","jǐ","jì"], ["jiū","jiú","jiǔ","jiù"], ["qū","qú","qǔ","qù"],
        ["xuē","xué","xuě","xuè"], ["zī","zí","zǐ","zì"], ["cāi","cái","cǎi","cài"],
        ["sān","sán","sǎn","sàn"], ["gāng","gáng","gǎng","gàng"], ["fēng","féng","fěng","fèng"] ] },
      { title: "Luyện đọc âm tiết", rows: [
        ["bǎo","pán","me","měi","fèi","fēng","nǎi","lè","tiě","dù"],
        ["bā|ba","pò","dì","yǔ","qù","guā","huǒ","kàng","jiāo","qiáo"],
        ["miáo","kuài","duì","zuǐ","cuì","yuè","lüe","yīn","yīng","qíng"],
        ["qǐng","xīn","míng","jīn","zī","sì","sè"] ] },
      { title: "Luyện đọc từ hai âm tiết", rows: [
        ["hěn|hǎo","bú|qù","měi|hǎo","dù|guò","miáo|xiě","liǎo|jiě","yǔ|sǎn"],
        ["guā|fēng","bì|zuǐ","gǎn|mào","ēn|ài","yīn|yǔ","gǎn|qíng","kě|lè"] ] } ] },

  { id: "bai3", n: 3, title: "你叫什么名字？", sub: "Nǐ jiào shénme míngzi? · Bạn tên là gì?",
    words: [
      ["人","rén","danh","người, con người"],
      ["的","de","tro","của (chỉ sở hữu)"],
      ["是","shì","dong","là; vâng, phải (khi trả lời)","slide ngữ pháp"],
      ["中国","Zhōngguó","danh","Trung Quốc","tên riêng"],
      ["法国","Fǎguó","danh","nước Pháp","tên riêng"],
      ["中文","Zhōngwén","danh","tiếng Trung","tên riêng"],
      ["这","zhè","dai","đây, này"],
      ["谁","shéi / shuí","dai","ai (dùng để hỏi)"],
      ["女朋友","nǚpéngyou","danh","bạn gái"],
      ["哪","nǎ","dai","nào (哪国人: người nước nào)"],
      ["国","guó","danh","quốc gia, đất nước"],
      ["她","tā","dai","cô ấy, chị ấy, bà ấy"],
      ["他","tā","dai","anh ấy, ông ấy","slide ngữ pháp"],
      ["泰国","Tàiguó","danh","Thái Lan","tên riêng"],
      ["喂","wèi","than","a lô (khi gọi điện hay đọc là wéi); này, ê"],
      ["姐姐","jiějie","danh","chị gái"],
      ["工作","gōngzuò","dong danh","làm việc; công việc"],
      ["还","hái","pho","vẫn, còn; còn … nữa"],
      ["忙","máng","tinh","bận"],
      ["吗","ma","tro","đứng cuối câu để hỏi (… không?)"],
      ["对","duì","tinh","đúng, phải"],
      ["太","tài","pho","quá, lắm"],
      ["想","xiǎng","dong","nhớ (想妈妈: nhớ mẹ)"] ],
    grids: [
      { title: "Từ có zh, ch, sh, r, z, c, s", rows: [
        ["人 rén","坐 zuò","菜 cài","书 shū","手机 shǒujī","医生 yīshēng","桌子 zhuōzi","出租车 chūzūchē","春 chūn","睡 shuì","嘴 zuǐ","村 cūn"] ] },
      { title: "Luyện đọc từ một âm tiết", rows: [
        ["zhī","zhí","zhǐ","zhì"],
        ["chuāng","chuáng","chuǎng","chuàng"],
        ["xiāng","xiáng","xiǎng","xiàng"],
        ["shēn","shén","shěn","shèn"],
        ["zān","zán","zǎn","zàn"],
        ["xuān","xuán","xuǎn","xuàn"],
        ["yīng","yíng","yǐng","yìng"],
        ["rāng","ráng","rǎng","ràng"] ] },
      { title: "Luyện đọc từ hai âm tiết", rows: [
        ["rèn|zhēn","rú|guǒ","xǐ|zǎo","zhào|piàn"],
        ["cí|diǎn","yǐ|qián","yǐ|hòu","yǎn|liào"],
        ["zháo|jí","huǒ|chē","zì|jǐ","yǎn|jìng"],
        ["tóng|xué","tóng|shì","tóng|yì","tū|rán"],
        ["yì|si","zhàng|fu","tóu|fa","shì|qing"] ] } ],
    tables: [
      { title: "Quy tắc viết y / w khi vận mẫu đứng một mình", head: ["Vận mẫu gốc","Khi đứng một mình","Ví dụ"], rows: [
        ["i","yi","衣 yī"],["ia","ya","呀 yā"],["ie","ye","也 yě"],["iao","yao","要 yào"],["iou","you","有 yǒu"],
        ["ian","yan","眼 yǎn"],["iang","yang","羊 yáng"],["in","yin","音 yīn"],["ing","ying","英 yīng"],["iong","yong","用 yòng"],
        ["u","wu","五 wǔ"],["ua","wa","挖 wā"],["uo","wo","我 wǒ"],["uai","wai","外 wài"],["uei","wei","为 wèi"],
        ["uan","wan","万 wàn"],["uen","wen","文 wén"],["uang","wang","王 wáng"],["ueng","weng","翁 wēng"],
        ["ü","yu","鱼 yú"],["üe","yue","月 yuè"],["üan","yuan","元 yuán"],["ün","yun","云 yún"] ] },
      { title: "Tóm tắt", head: ["Nguyên âm đầu","Biến thành"], rows: [["i","y"],["u","w"],["ü","yu"]] } ] },

  { id: "bai4", n: 4, title: "她是我的汉语老师", sub: "Tā shì wǒ de Hànyǔ lǎoshī · Cô ấy là cô giáo tiếng Hán của tôi",
    words: [
      ["有","yǒu","dong","có"],
      ["多少","duōshao","dai","bao nhiêu (hỏi số lượng thường từ 10 trở lên, hỏi giá, hỏi số điện thoại)"],
      ["个","gè","luong","cái, chiếc, người (lượng từ dùng chung)"],
      ["哥哥","gēge","danh","anh trai"],
      ["呢","ne","tro","đứng cuối câu để hỏi lại (… thì sao?)"],
      ["家","jiā","danh","nhà, gia đình"],
      ["几","jǐ","dai","mấy (thường hỏi số lượng dưới 10)"],
      ["口","kǒu","luong","người (lượng từ đếm người trong gia đình)"],
      ["爸爸","bàba","danh","bố"],
      ["妈妈","māma","danh","mẹ"],
      ["妹妹","mèimei","danh","em gái"],
      ["和","hé","lien","và, với"],
      ["儿子","érzi","danh","con trai"],
      ["孩子","háizi","danh","con, con cái; trẻ con"],
      ["女儿","nǚ'ér","danh","con gái"],
      ["岁","suì","luong","tuổi"],
      ["他","tā","dai","anh ấy, cậu ấy"],
      ["今年","jīnnián","danh","năm nay"],
      ["多","duō","dai","bao nhiêu (多大: bao nhiêu tuổi)"],
      ["大","dà","tinh","to, lớn"] ],
    grids: [
      { title: "Hai thanh 3 liền nhau: âm đầu đọc như thanh 2", rows: [
        ["你好 nǐ hǎo","可以 kěyǐ","哪里 nǎlǐ","水果 shuǐguǒ","手表 shǒubiǎo","所以 suǒyǐ","很好 hěn hǎo","洗澡 xǐzǎo","了解 liǎojiě","只有 zhǐyǒu"] ] },
      { title: "Thanh nhẹ", rows: [
        ["爸爸 bàba","椅子 yǐzi","饺子 jiǎozi","衣服 yīfu","漂亮 piàoliang","早上 zǎoshang","包子 bāozi","认识 rènshi"] ] },
      { title: "Thanh 1 + thanh 1/2/3/4", rows: [
        ["kā|fēi","gōng|yuán","jī|chǎng","chē|zhàn"],
        ["jīn|tiān","jīn|nián","jīng|cǎi","chē|piào"],
        ["gōng|sī","gāng|cái","cāo|chǎng","jī|dàn"],
        ["guā|fēng","huān|yíng","jīng|lǐ","jī|huì"],
        ["guān|xīn","guān|yú","kāi|shǐ","gāo|xìng"] ] },
      { title: "Thanh 2 + thanh 1/2/3/4", rows: [
        ["shí|jiān","yín|háng","cí|diǎn","lán|sè"],
        ["guó|jiā","lóu|fáng","píng|guǒ","huán|jìng"],
        ["zuó|tiān","lán|qiú","pí|jiǔ","hán|jià"],
        ["míng|tiān","míng|nián","niú|nǎi","niú|ròu"],
        ["nián|qīng","Cháng|chéng","yóu|yǒng","yóu|xì"] ] },
      { title: "Thanh 3 + thanh 1/2/3/4", rows: [
        ["shǒu|jī","shǒu|zhuó","shǒu|biǎo","shǒu|tào"],
        ["lǎo|shī","lǎo|rén","yǔ|sǎn","yǒu|yòng"],
        ["měi|tiān","měi|nián","měi|hǎo","měi|lì"],
        ["hǎi|biān","hǎi|mián","xǐ|zǎo","gǎn|xiè"],
        ["yǐ|jīng","yǐ|qián","biǎo|yǎn","biǎo|xiàn"] ] },
      { title: "Thanh 4 + thanh 1/2/3/4", rows: [
        ["miàn|bāo","miàn|tiáo","diàn|nǎo","diàn|huà"],
        ["xià|tiān","qù|nián","tiào|wǔ","shuì|jiào"],
        ["diàn|dēng","diàn|chí","diàn|yǐng","diàn|shì"],
        ["chàng|gē","fù|xí","Hàn|yǔ","Hàn|zì"],
        ["jiàn|kāng","dì|tú","dì|tiě","jiàn|miàn"] ] } ],
    chips: { title: "Đếm số 1 – 10", items: ["一 yī 1","二 èr 2","三 sān 3","四 sì 4","五 wǔ 5","六 liù 6","七 qī 7","八 bā 8","九 jiǔ 9","十 shí 10"] } },

  { id: "bai5", n: 5, title: "今天我休息", sub: "Jīntiān wǒ xiūxi · Hôm nay tôi nghỉ",
    words: [
      ["今天","jīntiān","danh","hôm nay"],
      ["号","hào","danh","ngày (dùng trong văn nói)"],
      ["月","yuè","danh","tháng"],
      ["日","rì","luong","ngày (dùng trong văn viết)"],
      ["星期","xīngqī","danh","tuần, thứ"],
      ["星期日","xīngqīrì","danh","chủ nhật"],
      ["星期天","xīngqītiān","danh","chủ nhật"],
      ["休息","xiūxi","dong","nghỉ ngơi"],
      ["会","huì","dong","biết (nhờ học mà làm được); sẽ, có thể"],
      ["做饭","zuò fàn","dong","nấu cơm, nấu ăn"],
      ["做","zuò","dong","làm"],
      ["面条儿","miàntiáor","danh","mì sợi"],
      ["饺子","jiǎozi","danh","sủi cảo"],
      ["一些","yìxiē","sl","một ít, một vài, một số"],
      ["菜","cài","danh","món ăn; rau"],
      ["下班","xiàbān","dong","tan ca, tan làm"],
      ["新","xīn","tinh","mới"],
      ["电脑","diànnǎo","danh","máy tính"],
      ["真","zhēn","pho","thật, thật là"],
      ["好看","hǎokàn","tinh","đẹp, đẹp mắt; hay (phim, sách)"],
      ["喜欢","xǐhuan","dong","thích"],
      ["它","tā","dai","nó (chỉ đồ vật, con vật)"] ],
    grids: [
      { title: "Biến điệu của 不", rows: [
        ["不是 bú shì","不会 bú huì","不大 bú dà","不对 bú duì","不要 bú yào","不喝 bù hē","不来 bù lái","不冷 bù lěng"] ] },
      { title: "Biến điệu của 一", rows: [
        ["一天 yì tiān","一年 yì nián","一点儿 yìdiǎnr","一半 yíbàn","一个 yí gè","一岁 yí suì","一下 yíxià","一碗 yì wǎn"] ] },
      { title: "Ba âm tiết, bắt đầu bằng thanh 1", rows: [
        ["xīng|qī|yī","bīng|jī|líng","xīng|qī|wǔ","xīng|qī|liù"],
        ["qīng|jié|gōng","zhuō|mí|cáng","chī|píng|guǒ","Jiā|ná|dà"],
        ["gāo|jiǎo|bēi","duī|xuě|rén","huā|yǔ|sǎn","chī|mǐ|fàn"],
        ["hā|mì|guā","jī|qì|rén","bō|làng|gǔ","yī|wù|shì"] ] },
      { title: "Ba âm tiết, bắt đầu bằng thanh 2", rows: [
        ["yán|jiū|shēng","tán|gāng|qín","tú|shū|guǎn","wéi|shēng|sù"],
        ["yín|háng|jiā","Hán|guó|rén","Hán|guó|yǔ","rén|mín|bì"],
        ["yóu|yǒng|yī","yóu|yǒng|chí","yóu|yǒng|guǎn","niú|zǎi|kù"],
        ["mó|shù|shī","fú|wù|yuán","bó|wù|guǎn","míng|xìn|piàn"] ] },
      { title: "Ba âm tiết, bắt đầu bằng thanh 3", rows: [
        ["xǐ|yī|jī","pǔ|tōng|rén","zǒng|jīng|lǐ","huǒ|chē|piào"],
        ["shǐ|xué|jiā","jǐng|chá|jú","měi|nán|zǐ","měi|róng|yuàn"],
        ["biǎo|yǎn|jiā","xiǎo|yǎn|yuán","Mǐ|lǎo|shǔ","yǎn|chàng|huì"],
        ["dǎ|zì|jī","pǎo|bù|xié","měi|shù|guǎn","dǎ|diàn|huà"] ] } ],
    tables: [
      { title: "Các ngày trong tuần", head: ["星期","Cách nói khác: 周","Nghĩa"], rows: [
        ["星期一 xīngqīyī","周一 zhōuyī","Thứ 2"],["星期二 xīngqī'èr","周二 zhōu'èr","Thứ 3"],
        ["星期三 xīngqīsān","周三 zhōusān","Thứ 4"],["星期四 xīngqīsì","周四 zhōusì","Thứ 5"],
        ["星期五 xīngqīwǔ","周五 zhōuwǔ","Thứ 6"],["星期六 xīngqīliù","周六 zhōuliù","Thứ 7"],
        ["星期天 xīngqītiān, 星期日 xīngqīrì","周日 zhōurì","Chủ nhật"] ] },
      { title: "Câu vị ngữ danh từ (lược bỏ 是)", head: ["Cách dùng","Ví dụ"], rows: [
        ["Nói tuổi","我20岁。 Wǒ èrshí suì."],["Nói ngày, thứ","今天星期一。 Jīntiān xīngqīyī."],
        ["Nói quốc tịch","我中国人。 Wǒ Zhōngguó rén."] ] } ] },

  { id: "bai6", n: 6, title: "你的手机号是多少？", sub: "Nǐ de shǒujī hào shì duōshao? · Số điện thoại của bạn là bao nhiêu?",
    words: [
      ["手机","shǒujī","danh","điện thoại di động"],
      ["电话","diànhuà","danh","điện thoại (打电话: gọi điện)"],
      ["号","hào","danh","số (手机号: số điện thoại)"],
      ["去","qù","dong","đi"],
      ["哪儿","nǎr","dai","đâu, ở đâu"],
      ["想","xiǎng","dong","muốn; nghĩ; nhớ"],
      ["超市","chāoshì","danh","siêu thị"],
      ["买","mǎi","dong","mua"],
      ["东西","dōngxi","danh","đồ, đồ vật, thứ"],
      ["牛奶","niúnǎi","danh","sữa bò"],
      ["吃","chī","dong","ăn"],
      ["晚饭","wǎnfàn","danh","bữa tối, cơm tối"],
      ["那边","nàbiān","dai","bên kia, đằng kia; bên đó"],
      ["包子","bāozi","danh","bánh bao"],
      ["非常","fēicháng","pho","vô cùng, rất"],
      ["好吃","hǎochī","tinh","ngon (đồ ăn)"],
      ["米饭","mǐfàn","danh","cơm trắng"],
      ["怎么","zěnme","dai","thế nào, bằng cách nào"],
      ["坐","zuò","dong","ngồi; đi (xe, tàu, máy bay)"],
      ["出租车","chūzūchē","danh","taxi"] ],
    grids: [
      { title: "Biến điệu của 不: đọc bú trước thanh 4", rows: [
        ["不吃 bù chī","不行 bù xíng","不好 bù hǎo","不喝 bù hē","不能 bù néng","不想 bù xiǎng"],
        ["不会 bú huì","不是 bú shì","不看 bú kàn","不去 bú qù"] ] },
      { title: "Biến điệu của 一: yí trước thanh 4, yì trước thanh 1, 2, 3", rows: [
        ["一定 yídìng","一样 yíyàng","一半 yíbàn"],
        ["一天 yì tiān","一年 yì nián","一起 yìqǐ"],
        ["一 yī","第一 dìyī"] ] },
      { title: "Âm uốn lưỡi 儿 (儿化)", rows: [
        ["这儿 zhèr","那儿 nàr","哪儿 nǎr","面条儿 miàntiáor"],
        ["一点儿 yìdiǎnr","好玩儿 hǎowánr","画儿 huàr","歌儿 gēr"] ] },
      { title: "Dấu cách âm (') trước a, o, e", rows: [
        ["西安 Xī'ān","十二 shí'èr","女儿 nǚ'ér","星期二 xīngqī'èr"] ] },
      { title: "Từ trong bài", rows: [
        ["手机 shǒujī","电话 diànhuà","超市 chāoshì","东西 dōngxi","牛奶 niúnǎi","晚饭 wǎnfàn"],
        ["那边 nàbiān","包子 bāozi","非常 fēicháng","好吃 hǎochī","米饭 mǐfàn","出租车 chūzūchē"] ] } ],
    tables: [
      { title: "Đọc số điện thoại", head: ["Quy tắc","Ví dụ"], rows: [
        ["Đọc từng số một","138 → 一三八 yāo sān bā"],["Số 1 đọc là yāo","110 → yāo yāo líng"],["Số 0 đọc là líng","2005 → èr líng líng wǔ"] ] },
      { title: "Câu liên động (1): đi đâu để làm gì", head: ["S + 去 + nơi chốn + động từ","Nghĩa"], rows: [
        ["我想去超市买东西。 Wǒ xiǎng qù chāoshì mǎi dōngxi.","Tôi muốn đi siêu thị mua đồ."],
        ["我们去饭店吃晚饭。 Wǒmen qù fàndiàn chī wǎnfàn.","Chúng tôi đi nhà hàng ăn tối."] ] },
      { title: "Câu liên động (2): đi bằng gì", head: ["S + 坐 + xe + 去 + nơi chốn","Nghĩa"], rows: [
        ["她坐出租车去超市。 Tā zuò chūzūchē qù chāoshì.","Cô ấy đi taxi đến siêu thị."],
        ["你们怎么去？ Nǐmen zěnme qù?","Các bạn đi bằng gì?"] ] },
      { title: "Cách dùng 想", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["想 + động từ","我想吃米饭。 Wǒ xiǎng chī mǐfàn.","Tôi muốn ăn cơm."],
        ["不想 + động từ","我不想去。 Wǒ bù xiǎng qù.","Tôi không muốn đi."],
        ["想 + người","我很想妈妈。 Wǒ hěn xiǎng māma.","Tôi rất nhớ mẹ."] ] },
      { title: "哪儿, 怎么, 非常", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["哪儿 = 哪里: ở đâu","我的书在哪儿？ Wǒ de shū zài nǎr?","Sách của tôi ở đâu?"],
        ["怎么 + động từ: làm thế nào","这个汉字怎么读？ Zhège Hànzì zěnme dú?","Chữ Hán này đọc thế nào?"],
        ["非常 + tính từ: vô cùng","包子非常好吃。 Bāozi fēicháng hǎochī.","Bánh bao vô cùng ngon."] ] },
      { title: "Thêm 儿 thì nghĩa thay đổi", head: ["Từ gốc","Thêm 儿"], rows: [
        ["这 zhè: này","这儿 zhèr: ở đây"],["那 nà: kia","那儿 nàr: ở kia"],["哪 nǎ: nào","哪儿 nǎr: ở đâu"],
        ["画 huà: vẽ","画儿 huàr: bức tranh"],["盖 gài: đậy","盖儿 gàir: cái nắp"] ] },
      { title: "Từ mở rộng", head: ["Từ","Nghĩa"], rows: [
        ["打电话 dǎ diànhuà","gọi điện thoại"],["接电话 jiē diànhuà","nghe điện thoại"],["早饭 zǎofàn","bữa sáng"],["午饭 wǔfàn","bữa trưa"],
        ["馒头 mántou","màn thầu"],["好喝 hǎohē","ngon (đồ uống)"],["买菜 mǎi cài","mua thức ăn, đi chợ"],["一杯牛奶 yì bēi niúnǎi","một cốc sữa"],
        ["一盒牛奶 yì hé niúnǎi","một hộp sữa"],["每天 měitiān","mỗi ngày"],["这边 zhèbiān","bên này"] ] } ] },

  { id: "bai7", n: 7, title: "我晚上六点半下班", sub: "Wǒ wǎnshang liù diǎn bàn xiàbān · Tôi tan làm lúc 6 giờ rưỡi tối",
    words: [
      ["现在","xiànzài","danh","bây giờ, hiện tại"],
      ["点","diǎn","luong","giờ (几点: mấy giờ)"],
      ["早上","zǎoshang","danh","buổi sáng sớm (早上好: chào buổi sáng)"],
      ["上午","shàngwǔ","danh","buổi sáng (trước 12 giờ trưa)"],
      ["分","fēn","luong","phút"],
      ["课","kè","danh","tiết học, môn học, buổi học"],
      ["下午","xiàwǔ","danh","buổi chiều"],
      ["见","jiàn","dong","gặp, thấy"],
      ["吧","ba","tro","nhé, đi (cuối câu để rủ, đề nghị)"],
      ["电影院","diànyǐngyuàn","danh","rạp chiếu phim"],
      ["看","kàn","dong","xem, nhìn; đọc"],
      ["电影","diànyǐng","danh","phim, phim điện ảnh"],
      ["事","shì","danh","việc, sự việc"],
      ["上课","shàngkè","dong","lên lớp, vào học, đi học"],
      ["呢","ne","tro","đứng cuối câu để khẳng định sự việc (… đấy, … mà)"],
      ["半","bàn","so","nửa, rưỡi"],
      ["下课","xiàkè","dong","tan học, hết tiết"],
      ["在","zài","dong gioi pho","ở, tại; đang"],
      ["家","jiā","danh","nhà"],
      ["里","lǐ","danh","trong, bên trong"],
      ["晚上","wǎnshang","danh","buổi tối"],
      ["医院","yīyuàn","danh","bệnh viện"],
      ["上班","shàngbān","dong","đi làm"],
      ["店","diàn","danh","cửa hàng, tiệm"],
      ["菜","cài","danh","rau; món ăn"],
      ["后","hòu","danh","sau, phía sau; sau khi"] ],
    grids: [
      { title: "Âm bật hơi và không bật hơi: b–p, d–t, g–k, j–q, zh–ch, z–c", rows: [
        ["bàn","pàn","diǎn","tiǎn","gè","kè"],
        ["jiàn","qiàn","zhōng","chōng","zài","cài"],
        ["bù","pù","dōng","tōng","gàn","kàn"] ] },
      { title: "Vần mũi trước -n và vần mũi sau -ng", rows: [
        ["bàn","bàng","fēn","fēng","wǎn","wǎng"],
        ["xiàn","xiàng","shàn","shàng","mén","méng"],
        ["jiàn","jiàng","lín","líng","yǐn","yǐng"] ] },
      { title: "Từ trong bài", rows: [
        ["现在 xiànzài","早上 zǎoshang","上午 shàngwǔ","下午 xiàwǔ","晚上 wǎnshang","上课 shàngkè"],
        ["下课 xiàkè","上班 shàngbān","下班 xiàbān","电影 diànyǐng","电影院 diànyǐngyuàn","医院 yīyuàn"] ] },
      { title: "Đọc giờ", rows: [
        ["两点 liǎng diǎn · 2:00","九点 jiǔ diǎn · 9:00","十一点二十分 shíyī diǎn èrshí fēn · 11:20"],
        ["十点半 shí diǎn bàn · 10:30","七点一刻 qī diǎn yí kè · 7:15","七点三刻 qī diǎn sān kè · 7:45"] ] } ],
    tables: [
      { title: "Cách nói giờ: đơn vị lớn đứng trước, nhỏ đứng sau", head: ["Cách nói","Ví dụ","Nghĩa"], rows: [
        ["… 点","两点 liǎng diǎn (không nói 二点)","2 giờ"],
        ["… 点 … 分","十一点二十分 shíyī diǎn èrshí fēn","11 giờ 20 phút"],
        ["… 点半","十点半 shí diǎn bàn","10 giờ rưỡi"],
        ["一刻 = 15 phút, 三刻 = 45 phút","七点一刻 qī diǎn yí kè","7 giờ 15 phút"],
        ["差 … : kém …","八点差一刻 bā diǎn chà yí kè","8 giờ kém 15 (7:45)"],
        ["Buổi + giờ","下午两点 xiàwǔ liǎng diǎn, 晚上六点半 wǎnshang liù diǎn bàn","2 giờ chiều, 6 giờ rưỡi tối"],
        ["Hỏi giờ","现在几点？ Xiànzài jǐ diǎn?","Bây giờ mấy giờ?"] ] },
      { title: "Các buổi trong ngày", head: ["Từ","Nghĩa"], rows: [
        ["早上 zǎoshang","sáng sớm"],["上午 shàngwǔ","buổi sáng (trước trưa)"],["中午 zhōngwǔ","buổi trưa"],
        ["下午 xiàwǔ","buổi chiều"],["晚上 wǎnshang","buổi tối"] ] },
      { title: "Trạng ngữ chỉ thời gian đứng trước động từ", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["S + thời gian + V","我明天去北京。 Wǒ míngtiān qù Běijīng.","Ngày mai tôi đi Bắc Kinh."],
        ["Thời gian + S + V","下午我想去看电影。 Xiàwǔ wǒ xiǎng qù kàn diànyǐng.","Chiều nay tôi muốn đi xem phim."],
        ["S + phó từ + V","我们不喜欢喝茶。 Wǒmen bù xǐhuan hē chá.","Chúng tôi không thích uống trà."] ] },
      { title: "Trợ từ cuối câu 吗, 吧, 呢", head: ["Từ","Dùng để","Ví dụ"], rows: [
        ["吗 ma","hỏi có hay không","你喝茶吗？ Nǐ hē chá ma? · Bạn uống trà không?"],
        ["吧 ba","rủ, đề nghị","我们喝茶吧。 Wǒmen hē chá ba. · Chúng ta uống trà nhé."],
        ["呢 ne","khẳng định sự việc đang có","我在喝茶呢。 Wǒ zài hē chá ne. · Tôi đang uống trà đây."] ] },
      { title: "Ba cách dùng 在", head: ["Cấu trúc","Vai trò","Ví dụ"], rows: [
        ["S + 在 + V: đang làm gì","phó từ","我们在吃饭。 Wǒmen zài chī fàn. · Chúng tôi đang ăn cơm."],
        ["S + 在 + nơi chốn: ở đâu","động từ","我妈妈在家。 Wǒ māma zài jiā. · Mẹ tôi ở nhà."],
        ["S + 在 + nơi chốn + V: làm gì ở đâu","giới từ","我们在学校学汉语。 Wǒmen zài xuéxiào xué Hànyǔ. · Chúng tôi học tiếng Hán ở trường."] ] },
      { title: "Cách dùng 半 và 后", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["半 + lượng từ + danh từ","半个月 bàn ge yuè","nửa tháng"],
        ["Số + lượng từ + 半 + danh từ","一个半小时 yí ge bàn xiǎoshí","một tiếng rưỡi"],
        ["一半: một nửa","我只吃了一半。 Wǒ zhǐ chīle yíbàn.","Tôi chỉ ăn một nửa."],
        ["Nơi chốn + 后(面): phía sau","医院后面 yīyuàn hòumiàn","phía sau bệnh viện"],
        ["Thời gian / việc + 后: sau khi","十分钟后 shí fēnzhōng hòu, 下班后 xiàbān hòu","10 phút sau, sau khi tan làm"] ] },
      { title: "Từ mở rộng", head: ["Từ","Nghĩa"], rows: [
        ["中午 zhōngwǔ","buổi trưa"],["一刻 yí kè","15 phút"],["差 chà","kém"],["分钟 fēnzhōng","phút (khoảng thời gian)"],
        ["小时 xiǎoshí","tiếng, giờ đồng hồ"],["再见 zàijiàn","tạm biệt"],["看书 kàn shū","đọc sách"],["看电视 kàn diànshì","xem ti vi"],
        ["看病 kàn bìng","khám bệnh"],["医生 yīshēng","bác sĩ"],["护士 hùshi","y tá"],["买菜 mǎi cài","mua thức ăn, đi chợ"],
        ["蔬菜 shūcài","rau củ"],["部 bù","bộ (lượng từ của phim)"],["里面 lǐmiàn","bên trong"],["外面 wàimiàn","bên ngoài"] ] } ] },
  { id: "bai8", n: 8, title: "我爸爸也在医院工作", sub: "Wǒ bàba yě zài yīyuàn gōngzuò · Bố tôi cũng làm việc ở bệnh viện",
    words: [
      ["房间","fángjiān","danh","phòng, căn phòng"],
      ["外","wài","danh","ngoài, bên ngoài"],
      ["小","xiǎo","tinh","nhỏ, bé"],
      ["猫","māo","danh","con mèo"],
      ["没","méi","dong pho","không, chưa; không có"],
      ["看见","kànjiàn","dong","nhìn thấy, trông thấy"],
      ["桌子","zhuōzi","danh","cái bàn"],
      ["下","xià","danh","dưới, phía dưới"],
      ["漂亮","piàoliang","tinh","đẹp, xinh đẹp"],
      ["学校","xuéxiào","danh","trường học"],
      ["书店","shūdiàn","danh","hiệu sách, tiệm sách"],
      ["前","qián","danh","trước, phía trước; trước khi"],
      ["能","néng","dong","có thể, có khả năng"],
      ["到","dào","dong","đến, tới"],
      ["饭","fàn","danh","cơm; bữa ăn"],
      ["大","dà","tinh","to, lớn"],
      ["病人","bìngrén","danh","bệnh nhân, người bệnh"],
      ["多","duō","tinh","nhiều"],
      ["医生","yīshēng","danh","bác sĩ"],
      ["工作","gōngzuò","dong danh","làm việc; công việc"] ],
    grids: [
      { title: "Âm dễ lẫn: l–n, r–sh, h–f, ie–üe", rows: [
        ["lán","nán","lǐ","nǐ","lù","nù"],
        ["rè","shè","ròu","shòu","rù","shù"],
        ["huā","fā","huáng","fáng","hēi","fēi"],
        ["jié","jué","xié","xué","qiē","quē"] ] },
      { title: "Từ láy: âm sau đọc nhẹ", rows: [
        ["妈妈 māma","哥哥 gēge","姐姐 jiějie","妹妹 mèimei"],
        ["谢谢 xièxie","看看 kànkan","想想 xiǎngxiang","听听 tīngting"] ] },
      { title: "Từ trong bài", rows: [
        ["房间 fángjiān","桌子 zhuōzi","看见 kànjiàn","漂亮 piàoliang","学校 xuéxiào"],
        ["书店 shūdiàn","病人 bìngrén","医生 yīshēng","工作 gōngzuò","小猫 xiǎo māo"] ] },
      { title: "Nói vị trí", rows: [
        ["桌子上 zhuōzi shang","桌子下 zhuōzi xià","房间里 fángjiān li"],
        ["房间外 fángjiān wài","书店前 shūdiàn qián","学校后 xuéxiào hòu"] ] } ],
    tables: [
      { title: "Từ chỉ vị trí: đứng sau danh từ, có thể thêm 边 biān hoặc 面 miàn", head: ["Từ","Nghĩa","Ví dụ"], rows: [
        ["上 shàng","trên","书在桌子上。 Shū zài zhuōzi shang. · Sách ở trên bàn."],
        ["下 xià","dưới","小猫在桌子下。 Xiǎo māo zài zhuōzi xià. · Mèo con ở dưới bàn."],
        ["里 lǐ","trong","我在房间里。 Wǒ zài fángjiān li. · Tôi ở trong phòng."],
        ["外 wài","ngoài","小猫在房间外。 Xiǎo māo zài fángjiān wài. · Mèo con ở ngoài phòng."],
        ["前 qián","trước","我在他前边。 Wǒ zài tā qiánbian. · Tôi ở phía trước anh ấy."],
        ["后 hòu","sau","书店在学校后面。 Shūdiàn zài xuéxiào hòumiàn. · Hiệu sách ở phía sau trường."] ] },
      { title: "在 và 有 khi nói vị trí", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["Người, vật + 在 + nơi chốn + vị trí","小猫在房间外。 Xiǎo māo zài fángjiān wài.","Mèo con ở ngoài phòng."],
        ["Nơi chốn + vị trí + 有 + số + lượng từ + danh từ","房间外有一只小猫。 Fángjiān wài yǒu yì zhī xiǎo māo.","Ngoài phòng có một con mèo con."],
        ["S + 在 + nơi chốn + động từ","我爸爸在医院工作。 Wǒ bàba zài yīyuàn gōngzuò.","Bố tôi làm việc ở bệnh viện."] ] },
      { title: "Phân biệt 不 và 没", head: ["Cấu trúc","Dùng khi","Ví dụ"], rows: [
        ["不 + động từ","không muốn, không định, không có thói quen; nói được cả hiện tại và tương lai","明天我不上班。 Míngtiān wǒ bú shàngbān. · Mai tôi không đi làm."],
        ["没 + động từ","việc chưa xảy ra hoặc đã không xảy ra","今天我没吃饭。 Jīntiān wǒ méi chī fàn. · Hôm nay tôi chưa ăn cơm."],
        ["不 + tính từ","nói đặc điểm","这个房间不大。 Zhège fángjiān bú dà. · Phòng này không to."],
        ["没(有) + danh từ","không có","我家没有猫。 Wǒ jiā méiyǒu māo. · Nhà tôi không có mèo."] ] },
      { title: "Cách dùng 前", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["Nơi chốn + 前(面): phía trước","学校前有一个超市。 Xuéxiào qián yǒu yí ge chāoshì.","Trước trường có một siêu thị."],
        ["Khoảng thời gian + 前: cách đây","三天前 sān tiān qián, 一个月前 yí ge yuè qián","3 ngày trước, 1 tháng trước"],
        ["Động từ + 前: trước khi","吃饭前 chī fàn qián","trước khi ăn cơm"] ] },
      { title: "能 và 到", head: ["Cấu trúc","Ví dụ","Nghĩa"], rows: [
        ["能 + động từ: có khả năng làm","我能说汉语。 Wǒ néng shuō Hànyǔ.","Tôi có thể nói tiếng Trung."],
        ["能 + động từ: điều kiện cho phép","今天我休息，能和你去超市。 Jīntiān wǒ xiūxi, néng hé nǐ qù chāoshì.","Hôm nay tôi nghỉ, có thể đi siêu thị với bạn."],
        ["不能 + động từ: không thể","我现在有事，不能去。 Wǒ xiànzài yǒu shì, bù néng qù.","Bây giờ tôi có việc, không đi được."],
        ["到 + nơi chốn: đến nơi","他到学校了。 Tā dào xuéxiào le.","Anh ấy đến trường rồi."] ] },
      { title: "Lượng từ trong bài", head: ["Lượng từ","Dùng cho","Ví dụ"], rows: [
        ["只 zhī","mèo, chó","两只猫 liǎng zhī māo, 三只狗 sān zhī gǒu"],
        ["张 zhāng","bàn","这张桌子 zhè zhāng zhuōzi"],
        ["把 bǎ","ghế","这把椅子 zhè bǎ yǐzi"],
        ["件 jiàn","quần áo","这件衣服 zhè jiàn yīfu"],
        ["棵 kē","cây","一棵树 yì kē shù"] ] },
      { title: "Từ mở rộng", head: ["Từ","Nghĩa"], rows: [
        ["房子 fángzi","ngôi nhà"],["小狗 xiǎo gǒu","chó con"],["可爱 kě'ài","dễ thương"],["椅子 yǐzi","ghế có tựa"],["凳子 dèngzi","ghế không tựa"],
        ["箱子 xiāngzi","cái hộp, cái thùng"],["树 shù","cây"],["大学 dàxué","trường đại học"],["外面 wàimiàn","bên ngoài"],["下雨 xià yǔ","mưa"],["热 rè","nóng"],
        ["生病 shēngbìng","bị ốm"],["出院 chūyuàn","xuất viện"],["唱歌 chànggē","hát"],["跳舞 tiàowǔ","nhảy múa"],["常常 chángcháng","thường xuyên"],
        ["巧克力 qiǎokèlì","sô cô la"],["作业 zuòyè","bài tập về nhà"],["胡医生 Hú yīshēng","bác sĩ Hồ"] ] } ] }
];
