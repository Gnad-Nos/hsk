// Bài tập theo từng bài học, dạng bài lấy từ các slide 练习 / BÀI TẬP VỀ NHÀ.
// Mỗi câu là một trong ba kiểu:
//   { text, opts? }  {đáp án} là chỗ trống, {a/b} chấp nhận cả hai; opts (hoặc ex.bank) là các lựa chọn
//   { pair }         nghe một trong hai âm rồi chọn ("|" ngăn cách âm tiết)
//   { vi, zh }       dịch bằng cách ghép từ; zh tách từ bằng dấu cách; alts là các cách ghép khác cũng đúng
// Tùy chọn: say = đoạn đọc bằng giọng máy, pic = hình minh họa, note = giải thích hiện sau khi kiểm tra.
// Điểm lưu theo số thứ tự bài tập: bài mới luôn thêm vào CUỐI danh sách của bài học.
// ex.tones = true: mỗi chỗ trống là một âm tiết, lựa chọn là 4 thanh của âm tiết đó.
export const EXERCISES = {
  bai1: [
    { title: "Phân biệt âm", hint: "Bấm nút loa để nghe, rồi chọn âm bạn nghe được.", items: [
      { pair: ["bā","pā"] }, { pair: ["dī","tī"] }, { pair: ["gū","kū"] }, { pair: ["nǐ","lǐ"] }, { pair: ["hū","fū"] },
      { pair: ["dāo","tāo"] }, { pair: ["guā","kuā"] }, { pair: ["yú","yī"] }, { pair: ["guò","gòu"] }, { pair: ["huì","huài"] } ] },
    { title: "Nghe và điền thanh điệu", hint: "Nghe rồi chọn thanh điệu đúng cho từng âm tiết.", tones: true, items: [
      { py: "mǎ", text: "{mǎ}" }, { py: "bà", text: "{bà}" }, { py: "máo", text: "{máo}" }, { py: "fēi", text: "{fēi}" }, { py: "huǒ", text: "{huǒ}" }, { py: "guài", text: "{guài}" },
      { say: "大家好！", text: "大家好！\n{dà}{jiā} {hǎo}!", note: "Chào mọi người!" },
      { say: "老师，再见！", text: "老师，再见！\n{lǎo}{shī}, {zài}{jiàn}!", note: "Em chào thầy/cô (lúc ra về)!" } ] },
    { title: "Nét và bộ", hint: "Chọn tên nét hoặc chữ ghép đúng.", items: [
      { text: "一 là nét {ngang}", opts: ["ngang","sổ thẳng","phẩy"] }, { text: "丨 là nét {sổ thẳng}", opts: ["chấm","sổ thẳng","ngang"] },
      { text: "丿 là nét {phẩy}", opts: ["phẩy","mác","hất"] }, { text: "丶 là nét {chấm}", opts: ["hất","ngang","chấm"] },
      { text: "亻 + 尔 = {你}", opts: ["你","们","您"], note: "nǐ · bạn" }, { text: "女 + 子 = {好}", opts: ["学","好","我"], note: "hǎo · tốt" },
      { text: "亻 + 门 = {们}", opts: ["你","好","们"], note: "men · chỉ số nhiều: 你们, 同学们" }, { text: "你 + 心 = {您}", opts: ["您","我","大"], note: "nín · cách gọi kính trọng" } ] },
    { title: "热身 · Chọn từ đúng với hình", bank: ["老师","学生","大家","谢谢","再见"], items: [
      { pic: "👩‍🏫", text: "{老师}", note: "lǎoshī · thầy giáo, cô giáo" }, { pic: "🙋‍♀️🎒", text: "{学生}", note: "xuésheng · học sinh" },
      { pic: "👨‍👩‍👧‍👦👨‍👩‍👧‍👦", text: "{大家}", note: "dàjiā · mọi người" }, { pic: "🎁🙏", text: "{谢谢}", note: "xièxie · cảm ơn" }, { pic: "👋🚪", text: "{再见}", note: "zàijiàn · tạm biệt" } ] },
    { title: "听对话 · Nghe và chọn đáp án đúng", items: [
      { say: "老师，您好！大家好！", text: "Đoạn 1: học sinh chào cô giáo\n老师，{您}好！", opts: ["你","您","你们"], note: "Lǎoshī, nín hǎo! · Chào người lớn, thầy cô thì dùng 您." },
      { say: "老师，您好！大家好！", text: "Đoạn 1 (nghe lại): cô giáo đáp\n{大家}好！", opts: ["大家","老师","你"], note: "Dàjiā hǎo! · Chào mọi người!" },
      { say: "谢谢！不客气！同学们，再见！老师，再见！", text: "Đoạn 2: 学生们 và 王一飞\nA：谢谢！\nB：{不客气}！", opts: ["再见","不客气","你好"], note: "Xièxie! – Bú kèqi!" },
      { say: "谢谢！不客气！同学们，再见！老师，再见！", text: "Đoạn 2 (nghe lại)\n{同学们}，再见！", opts: ["你们","大家","同学们"], note: "Tóngxuémen, zàijiàn! · Tạm biệt các em!" } ] },
    { title: "选词填空 · Điền từ vào chỗ trống", bank: ["您","们","谢谢","不客气","再见","大家"], items: [
      { text: "Chào cô giáo (kính trọng)\n老师，{您}好！", note: "Lǎoshī, nín hǎo!" },
      { text: "Chào mọi người\n{大家}好！", note: "Dàjiā hǎo!" },
      { text: "Chào các bạn\n你{们}好！", note: "Nǐmen hǎo! · 们 đứng sau từ chỉ người để nói số nhiều." },
      { text: "A：{谢谢}你！\nB：{不客气}！", note: "Xièxie nǐ! – Bú kèqi! · Cảm ơn bạn! – Không có gì!" },
      { text: "Lúc ra về\n老师，{再见}！", note: "Lǎoshī, zàijiàn!" } ] },
    { title: "Dịch sang tiếng Trung", hint: "Bấm các từ theo đúng thứ tự để ghép thành câu.", items: [
      { vi: "Em chào thầy ạ!", zh: "老师 ， 您 好 ！", alts: ["您好老师"], note: "Lǎoshī, nín hǎo!" },
      { vi: "Chào các bạn!", zh: "你 们 好 ！", note: "Nǐmen hǎo!" },
      { vi: "Cảm ơn các bạn!", zh: "谢谢 你 们 ！", note: "Xièxie nǐmen!" },
      { vi: "Đừng khách sáo!", zh: "不 客气 ！", note: "Bú kèqi!" },
      { vi: "Các bạn học, tạm biệt!", zh: "同学 们 ， 再见 ！", alts: ["再见同学们"], note: "Tóngxuémen, zàijiàn!" } ] },
    { title: "Nghe và chọn thanh mẫu", hint: "Bấm nút loa để nghe, rồi chọn phần còn thiếu của âm tiết.", items: [
      { py: "pàng", text: "{p}àng", opts: ["b","p","m"] },
      { py: "hǎn", text: "{h}ǎn", opts: ["h","k","g"] },
      { py: "tóu", text: "{t}óu", opts: ["d","t","n"] },
      { py: "lóu", text: "{l}óu", opts: ["n","h","l"] },
      { py: "gēn", text: "{g}ēn", opts: ["k","g","h"] },
      { py: "dī", text: "{d}ī", opts: ["d","t","l"] },
      { py: "mō", text: "{m}ō", opts: ["b","f","m"] } ] },
    { title: "Nghe và chọn vận mẫu", hint: "Bấm nút loa để nghe, rồi chọn phần còn thiếu của âm tiết.", items: [
      { py: "māo", text: "m{āo}", opts: ["āo","ōu","āi"] },
      { py: "hěn", text: "h{ěn}", opts: ["ǎn","ěn","ěng"] },
      { py: "fáng", text: "f{áng}", opts: ["án","éng","áng"] },
      { py: "gǒu", text: "g{ǒu}", opts: ["ǒu","ǎo","uǒ"] },
      { py: "nù", text: "n{ù}", opts: ["ì","ù","ǜ"] },
      { py: "kāi", text: "k{āi}", opts: ["āo","ēi","āi"] },
      { py: "dōng", text: "d{ōng}", opts: ["ōng","ēng","uō"] } ] },
    { title: "看图片 · Nhìn hình chọn hội thoại đúng", bank: ["老师，您好！— 同学们好！", "再见！— 再见！", "谢谢！— 不客气！"], items: [
      { pic: "🎁🙏", text: "{谢谢！— 不客气！}", note: "Xièxie! – Bú kèqi! · Cảm ơn! – Không có gì!" },
      { pic: "👩‍🏫🙋", text: "{老师，您好！— 同学们好！}", note: "Lǎoshī, nín hǎo! – Tóngxuémen hǎo! · Em chào cô ạ! – Chào các em!" },
      { pic: "👋🚪", text: "{再见！— 再见！}", note: "Zàijiàn! – Zàijiàn! · Tạm biệt! – Tạm biệt!" } ] }
  ],

  bai2: [
    { title: "Phân biệt âm", hint: "Bấm nút loa để nghe, rồi chọn âm bạn nghe được.", items: [
      { pair: ["tā","dā"] }, { pair: ["gěi","gǎi"] }, { pair: ["fēng","fěn"] }, { pair: ["bǐ","pí"] }, { pair: ["hǎi","dài"] },
      { pair: ["xīn","yīng"] }, { pair: ["gǒu","hòu"] }, { pair: ["gāng","gān"] }, { pair: ["huì","jiǔ"] } ] },
    { title: "Nghe và điền thanh điệu", hint: "Nghe cả câu, chọn thanh điệu cho từng âm tiết.", tones: true, items: [
      { say: "他怕狗，不怕老虎。", text: "他怕狗，不怕老虎。\n{tā} {pà} {gǒu}, {bú/bù} {pà} {lǎo}{hǔ}.", note: "Anh ấy sợ chó, không sợ hổ. 不 đứng trước thanh 4 đọc thành bú." },
      { say: "法语难，俄语不太难，阿拉伯语很难。", text: "法语难，俄语不太难，阿拉伯语很难。\n{fǎ}{yǔ} {nán}, {é}{yǔ} {bú/bù} {tài} {nán}, {ā}{lā}{bó}{yǔ} {hěn} {nán}.", note: "Tiếng Pháp khó, tiếng Nga không khó lắm, tiếng Ả Rập rất khó." },
      { say: "请问，你叫什么名字？", text: "请问，你叫什么名字？\n{qǐng}{wèn}, {nǐ} {jiào} {shén}me {míng}zi?", note: "Xin hỏi, bạn tên là gì?" },
      { say: "很高兴认识你。", text: "很高兴认识你。\n{hěn} {gāo}{xìng} {rèn}shi {nǐ}.", note: "Rất vui được quen biết bạn." } ] },
    { title: "Nghe và điền âm tiết", hint: "Nghe câu rồi chọn âm tiết còn thiếu.", items: [
      { say: "哥哥打弟弟，弟弟哭。", text: "哥哥打弟弟，弟弟哭。\nGēge {dǎ} dìdi, dìdi {kū}.", opts: ["dǎ","tǎ","kū","gū"], note: "Anh trai đánh em trai, em trai khóc." },
      { say: "妈妈喝咖啡，哥哥喝可乐。", text: "妈妈喝咖啡，哥哥喝可乐。\nMāma hē {kāfēi}, gēge hē {kělè}.", opts: ["kāfēi","gāfēi","kělè","gělè"], note: "Mẹ uống cà phê, anh trai uống coca." },
      { say: "爸爸怕妈妈，妈妈不怕爸爸。", text: "爸爸怕妈妈，妈妈不怕爸爸。\nBàba {pà} māma, māma {bú pà} bàba.", opts: ["pà","bà","bú pà","bú bà"], note: "Bố sợ mẹ, mẹ không sợ bố." },
      { say: "哥哥比弟弟高，弟弟比哥哥矮。", text: "哥哥比弟弟高，弟弟比哥哥矮。\nGēge bǐ dìdi {gāo}, dìdi bǐ gēge {ǎi}.", opts: ["gāo","kǎo","ǎi","ài"], note: "Anh cao hơn em, em thấp hơn anh." },
      { say: "他买大鱼，我买白菜，她买黑笔。", text: "他买大鱼，我买白菜，她买黑笔。\nTā mǎi {dà yú}, wǒ mǎi {báicài}, tā mǎi {hēi bǐ}.", opts: ["dà yú","tà yú","báicài","páicài","hēi bǐ","hēi pí"], note: "Anh ấy mua cá to, tôi mua cải thảo, cô ấy mua bút đen." } ] },
    { title: "选词填空 · Điền từ vào chỗ trống", bank: ["叫","什么","请问","高兴","也","是","没事"], items: [
      { text: "{请问}，你叫什么名字？", note: "Qǐngwèn, nǐ jiào shénme míngzi? · Xin hỏi, bạn tên là gì?" },
      { text: "你{叫}什么名字？", note: "Nǐ jiào shénme míngzi? · Bạn tên là gì?" },
      { text: "你叫{什么}名字？", note: "什么 + danh từ: cái gì, gì" },
      { text: "我不{是}学生，我是老师。", note: "Wǒ bú shì xuésheng, wǒ shì lǎoshī. · Tôi không phải học sinh, tôi là giáo viên." },
      { text: "A：对不起！\nB：{没事}！", note: "Duìbuqǐ! – Méishì! · Xin lỗi! – Không sao!" },
      { text: "A：很{高兴}认识你。\nB：认识你我{也}很高兴。", note: "Hěn gāoxìng rènshi nǐ. – Rènshi nǐ wǒ yě hěn gāoxìng. · Rất vui được quen bạn. – Quen bạn tôi cũng rất vui." } ] },
    { title: "Dịch sang tiếng Trung", hint: "Bấm các từ theo đúng thứ tự để ghép thành câu.", items: [
      { vi: "Bạn tên là gì?", zh: "你 叫 什么 名字 ？", note: "Nǐ jiào shénme míngzi?" },
      { vi: "Tôi tên là Thanh Tâm.", zh: "我 叫 青心 。", note: "Wǒ jiào Qīngxīn." },
      { vi: "Tôi không phải là học sinh, tôi là giáo viên.", zh: "我 不 是 学生 ， 我 是 老师 。", note: "Wǒ bú shì xuésheng, wǒ shì lǎoshī." },
      { vi: "Rất vui được quen biết bạn.", zh: "很 高兴 认识 你 。", note: "Hěn gāoxìng rènshi nǐ." } ] },
    { title: "Nghe và chọn thanh mẫu j, q, x", hint: "Bấm nút loa để nghe, rồi chọn phần còn thiếu của âm tiết.", items: [
      { py: "qián", text: "{q}ián", opts: ["j","q","x"] },
      { py: "xiǎng", text: "{x}iǎng", opts: ["x","q","j"] },
      { py: "jiào", text: "{j}iào", opts: ["q","x","j"] },
      { py: "qǐng", text: "{q}ǐng", opts: ["q","j","x"] },
      { py: "xiè", text: "{x}iè", opts: ["j","x","q"] },
      { py: "jǐ", text: "{j}ǐ", opts: ["x","j","q"] } ] },
    { title: "Nghe và chọn vận mẫu", hint: "Bấm nút loa để nghe, rồi chọn phần còn thiếu của âm tiết.", items: [
      { py: "jiǔ", text: "j{iǔ}", opts: ["iǎo","iǔ","iě"] },
      { py: "quán", text: "q{uán}", opts: ["uán","ián","iáng"] },
      { py: "jiàn", text: "j{iàn}", opts: ["iàng","ià","iàn"] },
      { py: "qún", text: "q{ún}", opts: ["ún","ín","uán"] },
      { py: "jiā", text: "j{iā}", opts: ["iē","iā","iāo"] },
      { py: "xué", text: "x{ué}", opts: ["ié","iáo","ué"] } ] },
    { title: "Nghe và điền thanh điệu cho âm tiết", hint: "Nghe rồi chọn thanh điệu đúng cho từng âm tiết.", tones: true, items: [
      { py: "xuě", text: "{xuě}" }, { py: "jiào", text: "{jiào}" }, { py: "qián", text: "{qián}" }, { py: "jiǔ", text: "{jiǔ}" }, { py: "xīn", text: "{xīn}" }, { py: "qǐng", text: "{qǐng}" }, { py: "xià", text: "{xià}" }, { py: "jí", text: "{jí}" } ] },
    { title: "看图片 · Nhìn hình chọn hội thoại đúng", bank: ["你叫什么名字？— 我叫李文。", "很高兴认识你。— 认识你我也很高兴。", "对不起！— 没事！"], items: [
      { pic: "😣🙏", text: "{对不起！— 没事！}", note: "Duìbuqǐ! – Méishì! · Xin lỗi! – Không sao!" },
      { pic: "📛❓", text: "{你叫什么名字？— 我叫李文。}", note: "Nǐ jiào shénme míngzi? – Wǒ jiào Lǐ Wén. · Bạn tên là gì? – Tôi tên là Lý Văn." },
      { pic: "🤝😊", text: "{很高兴认识你。— 认识你我也很高兴。}", note: "Hěn gāoxìng rènshi nǐ. – Rènshi nǐ wǒ yě hěn gāoxìng. · Rất vui được quen bạn. – Quen bạn tôi cũng rất vui." } ] }
  ],

  bai3: [
    { title: "Quy tắc viết y / w", hint: "Vận mẫu đứng một mình (không có thanh mẫu) thì viết thế nào?", items: [
      { text: "ia → {ya}", opts: ["ya","yia","wa"] }, { text: "iou → {you}", opts: ["yiu","you","yiou"] },
      { text: "ing → {ying}", opts: ["yng","ying","wing"] }, { text: "u → {wu}", opts: ["wu","yu","u"] },
      { text: "uei → {wei}", opts: ["wui","wuei","wei"] }, { text: "uen → {wen}", opts: ["wun","wen","yun"] },
      { text: "ü → {yu}", opts: ["yü","wu","yu"] }, { text: "üan → {yuan}", opts: ["yan","yuan","wan"] } ] },
    { title: "听对话 · Nghe và chọn đáp án đúng", items: [
      { say: "这是谁？这是我女朋友。你女朋友是哪国人？她是泰国人。", text: "Đoạn 1: 安妮 hỏi 陈天中\n她是陈天中的{女朋友}。", opts: ["姐姐","女朋友","老师"], note: "这是谁？– 这是我女朋友。" },
      { say: "这是谁？这是我女朋友。你女朋友是哪国人？她是泰国人。", text: "Đoạn 1 (nghe lại)\n她是{泰国}人。", opts: ["中国","法国","泰国"], note: "你女朋友是哪国人？– 她是泰国人。" },
      { say: "喂，一飞！姐姐！你工作还忙吗？对，还很忙。", text: "Đoạn 2: 王一雪 gọi điện cho 王一飞\n王一飞的工作{很忙}。", opts: ["很忙","不忙","不太忙"], note: "你工作还忙吗？– 对，还很忙。" } ] },
    { title: "选词填空 · Điền từ vào chỗ trống", bank: ["哪","吗","谁","中国人","想"], items: [
      { text: "你工作忙{吗}？", note: "Nǐ gōngzuò máng ma? · Công việc của bạn bận không?" },
      { text: "我很{想}你们。", note: "Wǒ hěn xiǎng nǐmen. · Tôi rất nhớ các bạn." },
      { text: "A：你是{哪}国人？\nB：我是{中国人}。", note: "Nǐ shì nǎ guó rén? – Wǒ shì Zhōngguó rén. · Bạn là người nước nào? – Tôi là người Trung Quốc." },
      { text: "A：她是{谁}？\nB：她是陈天中的女朋友。", note: "Tā shì shéi? – Tā shì Chén Tiānzhōng de nǚpéngyou. · Cô ấy là ai? – Là bạn gái của Trần Thiên Trung." } ] },
    { title: "描述图片 · Mô tả tranh", items: [
      { pic: "🙋‍♂️🇹🇭", text: "他{叫/是}陈天中，是泰国人，\n他{女朋友}也{是}泰国人。", opts: ["叫","女朋友","是"], note: "Tā jiào Chén Tiānzhōng, shì Tàiguó rén, tā nǚpéngyou yě shì Tàiguó rén." },
      { pic: "👩‍💻📚", text: "王一飞是{我的}中文老师，\n她{工作}很{忙}。", opts: ["忙","工作","我的"], note: "Wáng Yīfēi shì wǒ de Zhōngwén lǎoshī, tā gōngzuò hěn máng." },
      { pic: "👩🇫🇷", text: "她是{法国}人。", opts: ["中国","法国","泰国"], note: "Tā shì Fǎguó rén. · Cô ấy là người Pháp." },
      { pic: "📞", text: "{喂}！你好！", opts: ["谁","喂","对"], note: "Wèi! Nǐ hǎo! · Alo! Xin chào!" } ] },
    { title: "Dịch sang tiếng Trung", hint: "Bấm các từ theo đúng thứ tự để ghép thành câu.", items: [
      { vi: "Anh ấy tên là gì?", zh: "他 叫 什么 名字 ？", note: "Tā jiào shénme míngzi?" },
      { vi: "Anh ấy là người Trung Quốc phải không?", zh: "他 是 中国 人 吗 ？", note: "Tā shì Zhōngguó rén ma?" },
      { vi: "Ai là giáo viên của chúng ta?", zh: "谁 是 我们 的 老师 ？", alts: ["我们的老师是谁"], note: "Shéi shì wǒmen de lǎoshī?" },
      { vi: "Cô ấy không phải là học sinh, cô ấy là giáo viên.", zh: "她 不 是 学生 ， 她 是 老师 。", note: "Tā bú shì xuésheng, tā shì lǎoshī." },
      { vi: "Công việc của bạn bận không?", zh: "你 工作 忙 吗 ？", note: "Nǐ gōngzuò máng ma?" },
      { vi: "Công việc của tôi không bận.", zh: "我 工作 不 忙 。", note: "Wǒ gōngzuò bù máng." } ] },
    { title: "Nghe và chọn thanh mẫu", hint: "Bấm nút loa để nghe, rồi chọn phần còn thiếu của âm tiết.", items: [
      { py: "zhōng", text: "{zh}ōng", opts: ["z","zh","ch"] },
      { py: "chī", text: "{ch}ī", opts: ["ch","sh","zh"] },
      { py: "shū", text: "{sh}ū", opts: ["ch","s","sh"] },
      { py: "rén", text: "{r}én", opts: ["r","l","sh"] },
      { py: "zì", text: "{z}ì", opts: ["c","z","zh"] },
      { py: "cài", text: "{c}ài", opts: ["c","z","s"] },
      { py: "sān", text: "{s}ān", opts: ["sh","c","s"] } ] },
    { title: "Nghe và chọn vận mẫu", hint: "Bấm nút loa để nghe, rồi chọn phần còn thiếu của âm tiết.", items: [
      { py: "shǒu", text: "sh{ǒu}", opts: ["ǒu","uǒ","ǎo"] },
      { py: "zhuō", text: "zh{uō}", opts: ["ōu","ū","uō"] },
      { py: "chuáng", text: "ch{uáng}", opts: ["uán","uáng","áng"] },
      { py: "shuǐ", text: "sh{uǐ}", opts: ["uǐ","uǎ","uǒ"] },
      { py: "rì", text: "r{ì}", opts: ["è","ù","ì"] },
      { py: "shéi", text: "sh{éi}", opts: ["uí","éi","ái"] } ] },
    { title: "Nghe và điền thanh điệu cho âm tiết", hint: "Nghe rồi chọn thanh điệu đúng cho từng âm tiết.", tones: true, items: [
      { py: "chē", text: "{chē}" }, { py: "rén", text: "{rén}" }, { py: "chàng", text: "{chàng}" }, { py: "zǎo", text: "{zǎo}" }, { py: "shǒu", text: "{shǒu}" }, { py: "zhēn", text: "{zhēn}" }, { py: "suì", text: "{suì}" }, { py: "shì", text: "{shì}" } ] },
    { title: "看图片 · Nhìn hình chọn hội thoại đúng", bank: ["她是谁？— 她是我女朋友。", "你是哪国人？— 我是法国人。", "喂，你好！— 你好！"], items: [
      { pic: "📞", text: "{喂，你好！— 你好！}", note: "Wèi, nǐ hǎo! – Nǐ hǎo! · Alo, xin chào! – Xin chào!" },
      { pic: "👩‍❤️‍👨", text: "{她是谁？— 她是我女朋友。}", note: "Tā shì shéi? – Tā shì wǒ nǚpéngyou. · Cô ấy là ai? – Cô ấy là bạn gái tôi." },
      { pic: "🌍❓🇫🇷", text: "{你是哪国人？— 我是法国人。}", note: "Nǐ shì nǎ guó rén? – Wǒ shì Fǎguó rén. · Bạn là người nước nào? – Tôi là người Pháp." } ] }
  ],

  bai4: [
    { title: "热身 · Chọn từ đúng với hình", bank: ["五","哥哥","学生","六十岁","妈妈","老师"], items: [
      { pic: "👴", text: "{六十岁}", note: "liùshí suì · 60 tuổi" }, { pic: "5️⃣", text: "{五}", note: "wǔ · số 5" },
      { pic: "🙋‍♀️🎒", text: "{学生}", note: "xuésheng · học sinh" }, { pic: "👩‍🏫", text: "{老师}", note: "lǎoshī · giáo viên" },
      { pic: "👩‍🍼", text: "{妈妈}", note: "māma · mẹ" }, { pic: "👦👶", text: "{哥哥}", note: "gēge · anh trai" } ] },
    { title: "Đọc số dưới 100", items: [
      { text: "18 = {十八}", opts: ["八十","十八","一八"], note: "shíbā" }, { text: "20 = {二十}", opts: ["二十","十二","两十"], note: "èrshí" },
      { text: "35 = {三十五}", opts: ["五十三","三五","三十五"], note: "sānshíwǔ" }, { text: "58 = {五十八}", opts: ["五十八","八十五","五八"], note: "wǔshíbā" },
      { text: "64 = {六十四}", opts: ["四十六","六十四","六四"], note: "liùshísì" }, { text: "92 = {九十二}", opts: ["二十九","九十二","九二十"], note: "jiǔshí'èr" },
      { text: "23 = {二十三}", opts: ["三十二","二十三","十二三"], note: "èrshísān" }, { text: "99 = {九十九}", opts: ["九九","十九","九十九"], note: "jiǔshíjiǔ" } ] },
    { title: "听对话 · Nghe và chọn đáp án đúng", items: [
      { say: "这是您儿子吗？是的，我有两个孩子，一个儿子，一个女儿。您儿子几岁？他今年五岁。您女儿多大？她今年十二。", text: "Đoạn 1: 杨同乐 hỏi 王一雪\n王一雪有{两个}孩子。", opts: ["一个","两个","三个"], note: "我有两个孩子，一个儿子，一个女儿。" },
      { say: "这是您儿子吗？是的，我有两个孩子，一个儿子，一个女儿。您儿子几岁？他今年五岁。您女儿多大？她今年十二。", text: "Đoạn 1 (nghe lại)\n王一雪女儿今年几岁？{十二}", opts: ["五","十二","二十"], note: "您女儿多大？– 她今年十二。" },
      { say: "一飞忙吗？她很忙。她有多少个学生？她有二十个学生。", text: "Đoạn 2: 刘明 hỏi về 王一飞\n王一飞有{二十}个学生。", opts: ["二","十二","二十"], note: "她有多少个学生？– 她有二十个学生。" } ] },
    { title: "选词填空 · Điền từ vào chỗ trống", bank: ["呢","二十","没","口","大"], items: [
      { text: "王一飞老师有{二十}个学生。", note: "Wáng Yīfēi lǎoshī yǒu èrshí gè xuésheng." },
      { text: "杨同乐家有四{口}人。", note: "Yáng Tónglè jiā yǒu sì kǒu rén. · 口 là lượng từ đếm người trong nhà." },
      { text: "王一雪：我有两个孩子，你{呢}？\n杨同乐：我{没}孩子。", note: "Wǒ yǒu liǎng gè háizi, nǐ ne? – Wǒ méi háizi." },
      { text: "杨同乐：您女儿今年多{大}？\n王一雪：我女儿今年十二。", note: "Nín nǚ'ér jīnnián duō dà? – Wǒ nǚ'ér jīnnián shí'èr." } ] },
    { title: "描述图片 · Mô tả tranh", items: [
      { pic: "👴👵👨👩👧👦", text: "他家有{六口人}。", opts: ["四口人","五口人","六口人"], note: "Tā jiā yǒu liù kǒu rén. · Nhà anh ấy có 6 người." },
      { pic: "👨👩 → 👦 李文", text: "这是李文的{爸爸}和{妈妈}。", opts: ["儿子","爸爸","女儿","妈妈"], alts: ["妈妈爸爸"], note: "Zhè shì Lǐ Wén de bàba hé māma." },
      { pic: "👦🎂 8", text: "我儿子今年{八}岁。", opts: ["五","六","八"], note: "Wǒ érzi jīnnián bā suì." },
      { pic: "👦 → 👧", text: "我有一个{妹妹}。", opts: ["妹妹","哥哥","爸爸"], note: "Wǒ yǒu yí gè mèimei. · Tôi có một em gái." } ] },
    { title: "填空 · Nghe và điền vào chỗ trống", items: [
      { say: "你家有几口人？我家有三口人，你家呢？我家有四口人。", text: "A：你家有{几口人}？\nB：我家有三口人，你家呢？\nA：我家有{四口人}。", opts: ["几口人","几个学生","四口人","十口人"], note: "Nhà bạn có mấy người? – Nhà tôi có 3 người, nhà bạn thì sao? – Nhà tôi có 4 người." },
      { say: "你有姐姐吗？我有一个姐姐，你呢？我有两个姐姐。", text: "A：你有姐姐吗？\nB：我有{一个}姐姐，你呢？\nA：我有两个姐姐。", opts: ["一个","三个","七个"], note: "Bạn có chị gái không? – Tôi có một chị, còn bạn? – Tôi có hai chị." } ] },
    { title: "Dịch sang tiếng Trung", hint: "Bấm các từ theo đúng thứ tự để ghép thành câu.", items: [
      { vi: "Nhà bạn có mấy người?", zh: "你 家 有 几 口 人 ？", note: "Nǐ jiā yǒu jǐ kǒu rén?" },
      { vi: "Nhà tôi có 5 người: bố, mẹ, 2 người em gái và tôi.", zh: "我 家 有 五 口 人 ： 爸爸 、 妈妈 、 两 个 妹妹 和 我 。", alts: ["我家有五口人妈妈爸爸两个妹妹和我"], note: "Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, liǎng gè mèimei hé wǒ." },
      { vi: "Quyển sách này bao nhiêu tiền?", zh: "这 本 书 多少 钱 ？", note: "Zhè běn shū duōshao qián?" },
      { vi: "Tôi có 2 cô giáo tiếng Trung.", zh: "我 有 两 个 汉语 老师 。", note: "Wǒ yǒu liǎng gè Hànyǔ lǎoshī." },
      { vi: "Cô ấy không có con trai, cô ấy có 2 cô con gái.", zh: "她 没有 儿子 ， 她 有 两 个 女儿 。", note: "Tā méiyǒu érzi, tā yǒu liǎng gè nǚ'ér." },
      { vi: "Anh ấy có 2 người con.", zh: "他 有 两 个 孩子 。", note: "Tā yǒu liǎng gè háizi." },
      { vi: "Con trai năm nay 4 tuổi, con gái năm nay 8 tuổi.", zh: "儿子 今年 四 岁 ， 女儿 今年 八 岁 。", alts: ["今年儿子四岁今年女儿八岁"], note: "Érzi jīnnián sì suì, nǚ'ér jīnnián bā suì." },
      { vi: "Tôi có 12 quyển sách tiếng Trung.", zh: "我 有 十二 本 汉语 书 。", note: "Wǒ yǒu shí'èr běn Hànyǔ shū." } ] },
    { title: "Biến điệu hai thanh 3", hint: "Hai thanh 3 đi liền, âm đầu đọc thành thanh 2. Chọn cách đọc thật sự nghe được.", items: [
      { say: "你好", text: "你好 đọc là {ní hǎo}", opts: ["nì hǎo","ní hǎo","nī hǎo"], note: "Viết nǐ hǎo, đọc ní hǎo." },
      { say: "可以", text: "可以 đọc là {kéyǐ}", opts: ["kéyǐ","kèyǐ","kēyǐ"], note: "Viết kěyǐ, đọc kéyǐ. · có thể" },
      { say: "水果", text: "水果 đọc là {shuíguǒ}", opts: ["shuìguǒ","shuīguǒ","shuíguǒ"], note: "Viết shuǐguǒ, đọc shuíguǒ. · hoa quả" },
      { say: "手表", text: "手表 đọc là {shóubiǎo}", opts: ["shóubiǎo","shòubiǎo","shōubiǎo"], note: "Viết shǒubiǎo, đọc shóubiǎo. · đồng hồ đeo tay" },
      { say: "老师", text: "老师 đọc là {lǎoshī}", opts: ["láoshī","lǎoshī","làoshī"], note: "师 là thanh 1 nên 老 không biến thành thanh 2." },
      { say: "好看", text: "好看 đọc là {hǎokàn}", opts: ["hǎokàn","háokàn","hāokàn"], note: "看 là thanh 4 nên 好 không biến thành thanh 2." } ] },
    { title: "Thanh nhẹ", hint: "Nghe kỹ âm tiết thứ hai: đọc nhẹ hay đọc đủ thanh?", items: [
      { say: "妈妈", text: "妈妈 đọc là {māma}", opts: ["māma","māmā"], note: "mẹ" },
      { say: "谢谢", text: "谢谢 đọc là {xièxie}", opts: ["xièxiè","xièxie"], note: "cảm ơn" },
      { say: "饺子", text: "饺子 đọc là {jiǎozi}", opts: ["jiǎozi","jiǎozǐ"], note: "子 ở cuối danh từ thường đọc nhẹ. · sủi cảo" },
      { say: "漂亮", text: "漂亮 đọc là {piàoliang}", opts: ["piàoliàng","piàoliang"], note: "đẹp" },
      { say: "今年", text: "今年 đọc là {jīnnián}", opts: ["jīnnian","jīnnián"], note: "今年 đọc đủ hai thanh, không có thanh nhẹ. · năm nay" } ] },
    { title: "Nghe và chọn âm tiết", hint: "Bấm nút loa để nghe, rồi chọn âm bạn nghe được.", items: [
      { pair: ["mén","méng"] }, { pair: ["zhī","zī"] }, { pair: ["láng","lán"] }, { pair: ["jǔ","jǐ"] }, { pair: ["rù","lù"] }, { pair: ["kè","gè"] }, { pair: ["qī","jī"] }, { pair: ["chū","shū"] } ] }
  ],

  bai5: [
    { title: "Phân biệt âm", hint: "Bấm nút loa để nghe, rồi chọn từ bạn nghe được.", items: [
      { pair: ["zhuāng|jiā","zhuān|jiā"] }, { pair: ["xīn|nián","xīn|niáng"] }, { pair: ["chèn|jī","chéng|jì"] }, { pair: ["fā|yán","fā|yáng"] },
      { pair: ["zhī|dào","chí|dào"] }, { pair: ["zhī|jǐ","chū|jí"] }, { pair: ["shǐ|yòng","zhǐ|yào"] }, { pair: ["rì|qī","zhì|qì"] },
      { pair: ["yīn|tiān","qíng|tiān"] }, { pair: ["fēn|zhōng","fēng|yǔ"] } ] },
    { title: "热身 · Chọn từ đúng với hình", bank: ["休息","星期一","饺子","2025年5月","做饭","电脑"], items: [
      { pic: "📅 2025/05", text: "{2025年5月}", note: "èr líng èr wǔ nián wǔ yuè · tháng 5 năm 2025" }, { pic: "🛋️😌", text: "{休息}", note: "xiūxi · nghỉ ngơi" },
      { pic: "🥟", text: "{饺子}", note: "jiǎozi · sủi cảo" }, { pic: "🖥️", text: "{电脑}", note: "diànnǎo · máy tính" },
      { pic: "👨‍🍳🍳", text: "{做饭}", note: "zuò fàn · nấu cơm" }, { pic: "📆 Thứ 2", text: "{星期一}", note: "xīngqīyī · thứ 2" } ] },
    { title: "听对话 · Nghe và chọn đáp án đúng", items: [
      { say: "今天几号？今天九月八号。星期几？星期日。今天我休息。", text: "Đoạn 1: 刘明 và 王一雪\n今天{九月八号}。", opts: ["八月九号","九月八号","九月十八号"], note: "今天几号？– 今天九月八号。" },
      { say: "你会做饭吗？我会做。你会做什么？我会做面条儿、饺子，也会做一些菜。星期天我也做饭。", text: "Đoạn 2: 王一雪 hỏi 杨同乐\n杨同乐{会}做饭。", opts: ["会","不","不会"], note: "你会做饭吗？– 我会做。" },
      { say: "你会做饭吗？我会做。你会做什么？我会做面条儿、饺子，也会做一些菜。星期天我也做饭。", text: "Đoạn 2 (nghe lại)\n杨同乐{星期日}也做饭。", opts: ["星期三","星期六","星期日"], note: "星期天我也做饭。 星期天 = 星期日" },
      { say: "同乐，下班吗？下班。这是你的新电脑吗？是的，是我的新电脑。真好看！我也很喜欢它。", text: "Đoạn 3: 王一雪 hỏi 杨同乐\n杨同乐也{下班}。", opts: ["上班","下班","休息"], note: "同乐，下班吗？– 下班。" },
      { say: "同乐，下班吗？下班。这是你的新电脑吗？是的，是我的新电脑。真好看！我也很喜欢它。", text: "Đoạn 3 (nghe lại)\n杨同乐有一个新{电脑}。", opts: ["名字","工作","电脑"], note: "这是你的新电脑吗？– 是的，是我的新电脑。" } ] },
    { title: "选词填空 · Điền từ vào chỗ trống", bank: ["菜","喜欢","6月22日","新","真"], items: [
      { text: "今天{6月22日}。", note: "Jīntiān liù yuè èrshí'èr rì. · Hôm nay ngày 22 tháng 6." },
      { text: "杨同乐有一个{新}电脑。", note: "Yáng Tónglè yǒu yí gè xīn diànnǎo." },
      { text: "你会做这两个{菜}吗？", note: "Nǐ huì zuò zhè liǎng gè cài ma? · Bạn biết nấu hai món này không?" },
      { text: "A：你的电脑{真}好看。\nB：我也很{喜欢}。", note: "Nǐ de diànnǎo zhēn hǎokàn. – Wǒ yě hěn xǐhuan." } ] },
    { title: "描述图片 · Mô tả tranh", items: [
      { pic: "📅 Chủ nhật 7/9/2025", text: "今天{九月七号}，{星期日}。", opts: ["七月九号","九月七号","星期日","星期一"], note: "Jīntiān jiǔ yuè qī hào, xīngqīrì. · Tháng nói trước, ngày nói sau." },
      { pic: "📅 Thứ 5, 1/5/2025", text: "今天是{2025}年{五}月1号，{星期四}。", opts: ["2025","五","一","星期四","星期五"], note: "Thứ 5 là 星期四 (xīngqīsì): số trong tiếng Trung ít hơn tiếng Việt 1." },
      { pic: "👨‍🍳🔪🍅", text: "杨同乐会{做饭}。", opts: ["休息","做饭","下班"], note: "Yáng Tónglè huì zuò fàn." },
      { pic: "🥗🍗", text: "我{会做}两个菜。", opts: ["会做","下班","休息"], note: "Wǒ huì zuò liǎng gè cài. · Tôi biết nấu hai món." } ] },
    { title: "Dịch sang tiếng Trung", hint: "Bấm các từ theo đúng thứ tự để ghép thành câu.", items: [
      { vi: "Hôm nay thứ 7, tôi đi làm.", zh: "今天 星期六 ， 我 上班 。", note: "Jīntiān xīngqīliù, wǒ shàngbān." },
      { vi: "Ngày mai chủ nhật tôi không đi làm, tôi ở nhà nghỉ ngơi.", zh: "明天 星期日 我 不 上班 ， 我 在 家 休息 。", note: "Míngtiān xīngqīrì wǒ bú shàngbān, wǒ zài jiā xiūxi." },
      { vi: "Đây là máy tính mới của con gái tôi.", zh: "这 是 我 女儿 的 新 电脑 。", note: "Zhè shì wǒ nǚ'ér de xīn diànnǎo." },
      { vi: "Nó thật là đẹp.", zh: "它 真 好看 。", note: "Tā zhēn hǎokàn." },
      { vi: "Tôi biết làm việc nhà, nhưng không biết nấu ăn.", zh: "我 会 做 家务 ， 但是 不 会 做饭 。", note: "Wǒ huì zuò jiāwù, dànshì bú huì zuò fàn." },
      { vi: "5 giờ chiều tôi tan làm.", zh: "我 下午 五 点 下班 。", alts: ["下午五点我下班","下午我五点下班"], note: "Wǒ xiàwǔ wǔ diǎn xiàbān." },
      { vi: "Con gái tôi thích ăn mì, con trai tôi thích ăn sủi cảo.", zh: "我 女儿 喜欢 吃 面条儿 ， 我 儿子 喜欢 吃 饺子 。", note: "Wǒ nǚ'ér xǐhuan chī miàntiáor, wǒ érzi xǐhuan chī jiǎozi." },
      { vi: "Bạn biết nấu món Trung Quốc không?", zh: "你 会 做 中国 菜 吗 ？", note: "Nǐ huì zuò Zhōngguó cài ma?" } ] },
    { title: "Biến điệu của 不", hint: "不 đọc bú khi đứng trước thanh 4, còn lại đọc bù.", items: [
      { say: "不是", text: "不是: {bú} shì", opts: ["bù","bú"], note: "是 là thanh 4. · không phải" },
      { say: "不喝", text: "不喝: {bù} hē", opts: ["bù","bú"], note: "喝 là thanh 1. · không uống" },
      { say: "不来", text: "不来: {bù} lái", opts: ["bú","bù"], note: "来 là thanh 2. · không đến" },
      { say: "不好", text: "不好: {bù} hǎo", opts: ["bù","bú"], note: "好 là thanh 3. · không tốt" },
      { say: "不会", text: "不会: {bú} huì", opts: ["bù","bú"], note: "会 là thanh 4. · không biết" },
      { say: "不对", text: "不对: {bú} duì", opts: ["bú","bù"], note: "对 là thanh 4. · không đúng" } ] },
    { title: "Biến điệu của 一", hint: "一 đọc yí trước thanh 4, yì trước thanh 1, 2, 3. Khi là số thứ tự thì vẫn đọc yī.", items: [
      { say: "一天", text: "一天: {yì} tiān", opts: ["yī","yí","yì"], note: "天 là thanh 1. · một ngày" },
      { say: "一年", text: "一年: {yì} nián", opts: ["yì","yí","yī"], note: "年 là thanh 2. · một năm" },
      { say: "一点儿", text: "一点儿: {yì} diǎnr", opts: ["yí","yì","yī"], note: "点 là thanh 3. · một chút" },
      { say: "一个", text: "一个: {yí} gè", opts: ["yì","yī","yí"], note: "个 là thanh 4. · một cái" },
      { say: "一岁", text: "一岁: {yí} suì", opts: ["yí","yì","yī"], note: "岁 là thanh 4. · một tuổi" },
      { say: "一月", text: "一月: {yī} yuè", opts: ["yì","yī","yí"], note: "Tháng 1 là số thứ tự nên giữ yī." } ] }
  ],

  bai6: [
    { title: "热身 · Chọn từ đúng với hình", bank: ["手机","晚饭","超市","牛奶","出租车","米饭"], items: [
      { pic: "🛒🏬", text: "{超市}", note: "chāoshì · siêu thị" }, { pic: "📱", text: "{手机}", note: "shǒujī · điện thoại di động" },
      { pic: "🥛", text: "{牛奶}", note: "niúnǎi · sữa bò" }, { pic: "🍚", text: "{米饭}", note: "mǐfàn · cơm trắng" },
      { pic: "🚕", text: "{出租车}", note: "chūzūchē · taxi" }, { pic: "🌙🍽️", text: "{晚饭}", note: "wǎnfàn · bữa tối" } ] },
    { title: "听对话 · Nghe và chọn đáp án đúng", items: [
      { say: "家月，明天你去哪儿？我想去超市买东西。你去超市买什么？我想买些牛奶。", text: "Đoạn 1: 陈天中 hỏi 白家月\n白家月{明天}想去超市。", opts: ["现在","今天","明天"], note: "明天你去哪儿？– 我想去超市买东西。" },
      { say: "家月，明天你去哪儿？我想去超市买东西。你去超市买什么？我想买些牛奶。", text: "Đoạn 1 (nghe lại)\n白家月想买{牛奶}。", opts: ["菜","牛奶","面条儿和牛奶"], note: "你去超市买什么？– 我想买些牛奶。" },
      { say: "星期天我们去哪儿吃晚饭？我还想去西安饭店。那边的包子非常好吃，我想吃包子。妈妈，我想吃米饭，不想吃包子。好的，我们怎么去？坐出租车去。", text: "Đoạn 2: cả nhà 王一雪\n王一雪一家人想去西安饭店{吃晚饭}。", opts: ["吃早饭","吃午饭","吃晚饭"], note: "星期天我们去哪儿吃晚饭？– 我还想去西安饭店。" },
      { say: "星期天我们去哪儿吃晚饭？我还想去西安饭店。那边的包子非常好吃，我想吃包子。妈妈，我想吃米饭，不想吃包子。好的，我们怎么去？坐出租车去。", text: "Đoạn 2 (nghe lại)\n刘小明不想吃{包子}。", opts: ["米饭","包子","面条儿"], note: "妈妈，我想吃米饭，不想吃包子。" },
      { say: "星期天我们去哪儿吃晚饭？我还想去西安饭店。那边的包子非常好吃，我想吃包子。妈妈，我想吃米饭，不想吃包子。好的，我们怎么去？坐出租车去。", text: "Đoạn 2 (nghe lại)\n他们{坐出租车}去。", opts: ["坐出租车","坐地铁","走路"], note: "我们怎么去？– 坐出租车去。 · 地铁 dìtiě: tàu điện ngầm, 走路 zǒulù: đi bộ" } ] },
    { title: "选词填空 · Điền từ vào chỗ trống", bank: ["多少","买","米饭","坐","去"], items: [
      { text: "我想{去}超市{买}牛奶。", note: "Wǒ xiǎng qù chāoshì mǎi niúnǎi. · Tôi muốn đi siêu thị mua sữa." },
      { text: "我们{坐}出租车去西安饭店吃晚饭。", note: "Wǒmen zuò chūzūchē qù Xī'ān Fàndiàn chī wǎnfàn." },
      { text: "妈妈：你想吃什么？\n孩子：我想吃{米饭}。", note: "Nǐ xiǎng chī shénme? – Wǒ xiǎng chī mǐfàn." },
      { text: "老师：你的手机号是{多少}？\n学生：我的手机号是13800138000。", note: "Nǐ de shǒujī hào shì duōshao? · Hỏi số điện thoại dùng 多少." } ] },
    { title: "描述图片 · Mô tả tranh", items: [
      { pic: "📱❓", text: "她的{手机号}是多少？", opts: ["手机号","出租车","名字"], note: "Tā de shǒujī hào shì duōshao? · Số điện thoại của cô ấy là bao nhiêu?" },
      { pic: "🛒🥬🥛", text: "我想{去}超市{买菜}和牛奶。", opts: ["去","坐","买菜","吃菜"], note: "Wǒ xiǎng qù chāoshì mǎi cài hé niúnǎi." },
      { pic: "👩🚕➡️🏬", text: "王一雪想{坐出租车}去超市。", opts: ["坐出租车","打电话","吃晚饭"], note: "Wáng Yīxuě xiǎng zuò chūzūchē qù chāoshì. · Cách đi đứng trước 去." },
      { pic: "🥟😋", text: "这些包子{非常好吃}。", opts: ["非常好吃","非常好看","非常忙"], note: "Zhèxiē bāozi fēicháng hǎochī. · Những chiếc bánh bao này vô cùng ngon." } ] },
    { title: "Chọn từ để hỏi", bank: ["哪儿","怎么","什么","多少","谁"], items: [
      { text: "A：你去{哪儿}？\nB：我去超市。", note: "Nǐ qù nǎr? · Hỏi nơi chốn dùng 哪儿." },
      { text: "A：你想买{什么}？\nB：我想买牛奶。", note: "Nǐ xiǎng mǎi shénme? · Hỏi đồ vật dùng 什么." },
      { text: "A：你们{怎么}去？\nB：坐出租车去。", note: "Nǐmen zěnme qù? · Hỏi cách thức dùng 怎么 + động từ." },
      { text: "A：你的电话号是{多少}？\nB：5362805。", note: "Nǐ de diànhuà hào shì duōshao? · Hỏi số điện thoại dùng 多少." },
      { text: "A：这个手机是{谁}的？\nB：是我哥哥的。", note: "Zhège shǒujī shì shéi de? · Hỏi người dùng 谁." } ] },
    { title: "Kế hoạch cuối tuần: đi đâu, làm gì, bằng gì", hint: "Chọn cụm từ để câu hợp nghĩa. Đi bằng gì đứng trước 去, đi làm gì đứng sau nơi chốn.", items: [
      { text: "我想去饭店{吃晚饭}。", opts: ["买电脑","吃晚饭","坐出租车"], note: "Wǒ xiǎng qù fàndiàn chī wǎnfàn. · Tôi muốn đi nhà hàng ăn tối." },
      { text: "我想去超市{买东西}。", opts: ["买东西","看老师","做晚饭"], note: "Wǒ xiǎng qù chāoshì mǎi dōngxi. · Tôi muốn đi siêu thị mua đồ." },
      { text: "我们{坐出租车}去公园。", opts: ["买出租车","坐手机","坐出租车"], note: "Wǒmen zuò chūzūchē qù gōngyuán. · Chúng tôi đi taxi đến công viên." },
      { text: "星期六我去朋友家{吃饺子}。", opts: ["吃饺子","吃手机","坐电脑"], note: "Xīngqīliù wǒ qù péngyou jiā chī jiǎozi. · Thứ 7 tôi đến nhà bạn ăn sủi cảo." } ] },
    { title: "Dịch sang tiếng Trung", hint: "Bấm các từ theo đúng thứ tự để ghép thành câu.", items: [
      { vi: "Hôm nay tôi đi taxi đến siêu thị.", zh: "今天 我 坐 出租车 去 超市 。", alts: ["我今天坐出租车去超市"], note: "Jīntiān wǒ zuò chūzūchē qù chāoshì." },
      { vi: "Tôi muốn mua một ít đồ.", zh: "我 想 买 一些 东西 。", note: "Wǒ xiǎng mǎi yìxiē dōngxi." },
      { vi: "Tôi muốn mua sách và sữa.", zh: "我 想 买 书 和 牛奶 。", alts: ["我想买牛奶和书"], note: "Wǒ xiǎng mǎi shū hé niúnǎi." },
      { vi: "Sách của tôi ở đâu?", zh: "我 的 书 在 哪儿 ？", note: "Wǒ de shū zài nǎr?" },
      { vi: "Sách của bạn ở bên kia.", zh: "你 的 书 在 那边 。", note: "Nǐ de shū zài nàbiān." },
      { vi: "Mì mẹ nấu vô cùng ngon.", zh: "妈妈 做 的 面条儿 非常 好吃 。", note: "Māma zuò de miàntiáor fēicháng hǎochī." },
      { vi: "Tôi muốn đi nhà hàng ăn tối.", zh: "我 想 去 饭店 吃 晚饭 。", note: "Wǒ xiǎng qù fàndiàn chī wǎnfàn." },
      { vi: "Cái điện thoại này là của ai?", zh: "这个 手机 是 谁 的 ？", note: "Zhège shǒujī shì shéi de?" },
      { vi: "Chữ Hán này đọc thế nào?", zh: "这个 汉字 怎么 读 ？", note: "Zhège Hànzì zěnme dú?" },
      { vi: "Con trai tôi thích ăn bánh bao, không thích ăn cơm.", zh: "我 儿子 喜欢 吃 包子 ， 不 喜欢 吃 米饭 。", note: "Wǒ érzi xǐhuan chī bāozi, bù xǐhuan chī mǐfàn." } ] },
    { title: "Nghe số điện thoại", hint: "Số 1 đọc là yāo, số 0 đọc là líng.", items: [
      { say: "幺三八，零零幺三，八零零零", text: "Bạn nghe được số nào? {138 0013 8000}", opts: ["138 0013 8000","138 0031 8000","137 0013 8000"], note: "yāo sān bā, líng líng yāo sān, bā líng líng líng" },
      { say: "五三六，二八零五", text: "Bạn nghe được số nào? {536 2805}", opts: ["536 2085","536 2805","563 2805"], note: "wǔ sān liù, èr bā líng wǔ" },
      { say: "九零四，七幺六二", text: "Bạn nghe được số nào? {904 7162}", opts: ["904 7162","940 7162","904 1762"], note: "jiǔ líng sì, qī yāo liù èr" },
      { say: "二二幺，六九三四", text: "Bạn nghe được số nào? {221 6934}", opts: ["212 6934","221 9634","221 6934"], note: "èr èr yāo, liù jiǔ sān sì" } ] },
    { title: "Âm uốn lưỡi 儿 (儿化)", hint: "Nghe kỹ cuối từ: có uốn lưỡi (r) hay không?", items: [
      { say: "哪儿", text: "Bạn nghe được: {nǎr}", opts: ["nǎ","nǎr"], note: "哪儿 nǎr · ở đâu. 哪 nǎ · nào" },
      { say: "这", text: "Bạn nghe được: {zhè}", opts: ["zhè","zhèr"], note: "这 zhè · này. 这儿 zhèr · ở đây" },
      { say: "那儿", text: "Bạn nghe được: {nàr}", opts: ["nàr","nà"], note: "那儿 nàr · ở kia. 那 nà · kia" },
      { say: "面条儿", text: "Bạn nghe được: {miàntiáor}", opts: ["miàntiáo","miàntiáor"], note: "面条儿 miàntiáor · mì sợi" },
      { say: "画", text: "Bạn nghe được: {huà}", opts: ["huàr","huà"], note: "画 huà · vẽ. 画儿 huàr · bức tranh" },
      { say: "歌儿", text: "Bạn nghe được: {gēr}", opts: ["gē","gēr"], note: "歌儿 gēr và 歌 gē đều là bài hát, nói thường hay uốn lưỡi." } ] },
    { title: "Dấu cách âm (')", hint: "Âm tiết bắt đầu bằng a, o, e đứng sau âm tiết khác thì thêm dấu ' ở giữa.", items: [
      { say: "西安", text: "西安 viết là {Xī'ān}", opts: ["Xīān","Xī'ān","Xiān"], note: "安 ān bắt đầu bằng a. · Tây An" },
      { say: "十二", text: "十二 viết là {shí'èr}", opts: ["shí'èr","shíèr","shí-èr"], note: "二 èr bắt đầu bằng e. · 12" },
      { say: "女儿", text: "女儿 viết là {nǚ'ér}", opts: ["nǚér","nǚ'ér","nǚr"], note: "儿 ér bắt đầu bằng e. · con gái" },
      { say: "晚饭", text: "晚饭 viết là {wǎnfàn}", opts: ["wǎn'fàn","wǎnfàn","wǎn-fàn"], note: "饭 fàn bắt đầu bằng f nên không cần dấu. · bữa tối" } ] },
    { title: "Nghe và chọn âm tiết", hint: "Bấm nút loa để nghe, rồi chọn âm bạn nghe được.", items: [
      { pair: ["shǒu|jī","shōu|qǐ"] }, { pair: ["niú|nǎi","liú|lái"] }, { pair: ["chāo|shì","jiāo|shī"] }, { pair: ["mǐ|fàn","mí|fàng"] }, { pair: ["diàn|huà","tiān|huā"] },
      { pair: ["bāo|zi","páo|zi"] }, { pair: ["mǎi","mài"] }, { pair: ["zuò","cuò"] }, { pair: ["qù","jù"] }, { pair: ["chī","cī"] } ] }
  ]
};
