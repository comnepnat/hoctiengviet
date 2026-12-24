/**
 * Bộ từ mở rộng cho bé 24–36 tháng: màu sắc, số đếm, quần áo, đồ trong nhà, cảm xúc.
 * - minStage: trò chơi Nghe & Tìm chỉ hỏi từ này khi bé đã tới độ tuổi đó (thẻ hình thì xem lúc nào cũng được).
 * - noise: false = dòng "sound" chỉ là cụm từ gợi ý, không phải tiếng kêu (để không trả lời "con gì kêu…").
 */

export const MORE_CATEGORIES = [
  { id: 'clothes', name: 'Quần áo', tint: '#F3EEFA', icon: '👕' },
  { id: 'home', name: 'Đồ trong nhà', tint: '#EAF2F1', icon: '🏠' },
  { id: 'feelings', name: 'Cảm xúc', tint: '#FDEDED', icon: '😊' },
  { id: 'colors', name: 'Màu sắc', tint: '#F6F3EA', icon: '🎨' },
  { id: 'numbers', name: 'Số đếm', tint: '#EDF3FB', icon: '🔢' }
];

const TINTS = Object.fromEntries(MORE_CATEGORIES.map((c) => [c.id, c.tint]));

/** p = câu mẫu, q = câu đố; mỗi mảng theo thứ tự 18–24, 24–30, 30–36 tháng */
function entry(category, { p, q, ...rest }) {
  const byStage = ([a, b, c]) => ({ '18-24': a, '24-30': b, '30-36': c });
  return { category, tint: TINTS[category], ...rest, phrases: byStage(p), quizPrompt: byStage(q) };
}

const clothes = (item) => entry('clothes', item);
const home = (item) => entry('home', item);
const feeling = (item) => entry('feelings', { minStage: '24-30', ...item });
const color = (item) => entry('colors', { minStage: '24-30', noise: false, sfx: 'sparkle', ...item });
const number = (item) => entry('numbers', { minStage: '30-36', noise: false, sfx: 'chime', ...item });

export const MORE_VOCABULARY = [
  // ================= QUẦN ÁO =================
  clothes({
    id: 'ao', word: 'Áo', emoji: '👕', sound: 'Mặc áo!', noise: false, slowText: 'Mặc... áo', sfx: 'warm',
    p: ['Áo! Mặc áo.', 'Bé mặc áo.', 'Con tự mặc áo ạ!'],
    q: ['Cái áo đâu nào?', 'Cái gì để mặc lên người?', 'Bé tìm chiếc áo để mặc đi chơi nhé!'],
    parentCue: 'Khi mặc áo, che mặt bé một chút rồi kéo xuống: "Áo đâu? Áo đây rồi!" để bé chờ và nói theo.'
  }),
  clothes({
    id: 'quan', word: 'Quần', emoji: '👖', sound: 'Mặc quần!', noise: false, slowText: 'Mặc... quần', sfx: 'warm',
    p: ['Quần! Mặc quần.', 'Bé mặc quần.', 'Con xỏ chân vào quần.'],
    q: ['Cái quần đâu nào?', 'Cái gì có hai ống để xỏ chân?', 'Bé tìm chiếc quần có hai ống nhé!'],
    parentCue: 'Xỏ từng chân và đếm nhịp: "Một chân… hai chân… xong quần rồi!" Chờ bé nói chữ "quần".'
  }),
  clothes({
    id: 'mu', word: 'Mũ', emoji: '🧢', sound: 'Đội mũ!', noise: false, slowText: 'Đội... mũ', sfx: 'bounce',
    p: ['Mũ! Đội mũ.', 'Bé đội mũ.', 'Trời nắng, con đội mũ.'],
    q: ['Cái mũ đâu nào?', 'Cái gì đội lên đầu?', 'Trời nắng, bé đội gì lên đầu nhỉ?'],
    parentCue: 'Đội mũ lên đầu ba mẹ, rồi lên đầu gấu bông, hỏi "Mũ của ai?" để bé cười và gọi tên.'
  }),
  clothes({
    id: 'giay', word: 'Giày', emoji: '👟', sound: 'Đi giày!', noise: false, slowText: 'Đi... giày', sfx: 'drum',
    p: ['Giày! Đi giày.', 'Bé đi giày.', 'Con đi giày ra ngoài chơi.'],
    q: ['Giày đâu nào?', 'Cái gì đi vào chân để chạy?', 'Ra công viên, bé đi gì vào chân nhỉ?'],
    parentCue: 'Trước khi ra ngoài, để giày hơi xa và hỏi "Con cần gì nào?", chờ bé chỉ hoặc nói "giày".'
  }),
  clothes({
    id: 'dep', word: 'Dép', sound: 'Lẹp xẹp!', slowText: 'Dép... lẹp... xẹp', sfx: 'clap',
    p: ['Dép! Lẹp xẹp.', 'Dép của bé.', 'Con cất dép lên kệ.'],
    q: ['Đôi dép đâu nào?', 'Cái gì kêu lẹp xẹp dưới chân?', 'Bé tìm đôi dép đi trong nhà nhé!'],
    parentCue: 'Cùng bé đi dép quanh nhà và kêu "lẹp xẹp" theo mỗi bước chân.'
  }),
  clothes({
    id: 'tat', word: 'Tất', emoji: '🧦', sound: 'Đi tất!', noise: false, slowText: 'Đi... tất', sfx: 'tap',
    p: ['Tất! Đi tất.', 'Tất ấm chân bé.', 'Trời lạnh, con đi tất.'],
    q: ['Đôi tất đâu nào?', 'Cái gì giữ ấm bàn chân?', 'Trời lạnh, bé đi gì cho ấm chân?'],
    parentCue: 'Lúc gấp đồ, đưa bé một chiếc tất và nhờ bé tìm chiếc giống hệt: "Tất này giống tất nào?"'
  }),
  clothes({
    id: 'vaydam', word: 'Váy', emoji: '👗', sound: 'Xoay xoay!', noise: false, slowText: 'Váy... xoay... xoay', sfx: 'magic',
    p: ['Váy! Xoay xoay.', 'Chiếc váy xinh.', 'Váy xòe tròn như bông hoa.'],
    q: ['Cái váy đâu nào?', 'Cái gì xoay xoay xòe tròn?', 'Bé tìm chiếc váy xinh nhé!'],
    parentCue: 'Cùng bé xoay một vòng và nói "xoay xoay", dừng lại bất ngờ để bé đòi "nữa".'
  }),
  clothes({
    id: 'balo', word: 'Ba lô', emoji: '🎒', sound: 'Đeo lên vai!', noise: false, slowText: 'Ba... lô', sfx: 'knock',
    p: ['Ba lô! Đeo nào.', 'Bé đeo ba lô.', 'Con đeo ba lô đi học.'],
    q: ['Cái ba lô đâu nào?', 'Cái gì đeo trên vai?', 'Đi học, bé đeo gì trên vai nhỉ?'],
    parentCue: 'Cho bé tự bỏ 2–3 món vào ba lô trước khi đi chơi, vừa bỏ vừa gọi tên từng món.'
  }),

  // ================= ĐỒ TRONG NHÀ =================
  home({
    id: 'giuong', word: 'Giường', emoji: '🛏️', sound: 'Êm quá!', noise: false, slowText: 'Cái... giường', sfx: 'lullaby',
    p: ['Giường! Êm quá.', 'Bé nằm giường.', 'Con nằm giường ngủ ngoan.'],
    q: ['Cái giường đâu nào?', 'Bé nằm ngủ ở đâu nhỉ?', 'Buổi tối, bé nằm ngủ trên cái gì?'],
    parentCue: 'Trước giờ ngủ, cùng bé chào từng thứ: "Chào giường, chào gối, chào đèn" bằng giọng thật khẽ.'
  }),
  home({
    id: 'ghe', word: 'Ghế', sound: 'Ngồi ghế!', noise: false, slowText: 'Cái... ghế', sfx: 'knock',
    p: ['Ghế! Ngồi ghế.', 'Ghế của bé.', 'Con kéo ghế ra ngồi.'],
    q: ['Cái ghế đâu nào?', 'Cái gì để ngồi nhỉ?', 'Bé tìm cái ghế có bốn chân nhé!'],
    parentCue: 'Cho bé chọn: "Con ngồi ghế to hay ghế nhỏ?" để bé có lý do phải trả lời.'
  }),
  home({
    id: 'cua', word: 'Cửa', emoji: '🚪', sound: 'Kẽo kẹt!', slowText: 'Cửa... kẽo... kẹt', sfx: 'knock',
    p: ['Cửa! Mở cửa.', 'Mẹ mở cửa.', 'Con mở cửa giúp bà.'],
    q: ['Cái cửa đâu nào?', 'Cái gì mở ra, đóng vào?', 'Muốn ra ngoài, mình mở cái gì nhỉ?'],
    parentCue: 'Đứng trước cửa, đặt tay lên nắm cửa và chờ. Bé nói "mở" hoặc "cửa" thì mới mở ra.'
  }),
  home({
    id: 'den', word: 'Đèn', emoji: '💡', sound: 'Tách!', slowText: 'Bật... đèn... tách', sfx: 'tap',
    p: ['Đèn! Tách!', 'Bật đèn lên.', 'Con tắt đèn đi ngủ.'],
    q: ['Cái đèn đâu nào?', 'Cái gì sáng lên trong nhà?', 'Trời tối, mình bật cái gì cho sáng?'],
    parentCue: 'Bế bé bật tắt công tắc: "Bật… sáng! Tắt… tối!" Dừng trước chữ cuối để bé nói.'
  }),
  home({
    id: 'thia', word: 'Thìa', emoji: '🥄', sound: 'Xúc xúc!', noise: false, slowText: 'Cái... thìa', sfx: 'bell',
    p: ['Thìa! Xúc xúc.', 'Bé cầm thìa.', 'Con tự xúc bằng thìa.'],
    q: ['Cái thìa đâu nào?', 'Cái gì để xúc cơm?', 'Bé dùng gì để xúc cơm ăn nhỉ?'],
    parentCue: 'Dọn cơm mà "quên" đưa thìa cho bé, nhìn bé chờ đợi để bé tự nhắc "thìa".'
  }),
  home({
    id: 'bat', word: 'Bát', sound: 'Bát cơm!', noise: false, slowText: 'Cái... bát', sfx: 'bell',
    p: ['Bát! Bát cơm.', 'Bát của bé.', 'Con bưng bát bằng hai tay.'],
    q: ['Cái bát đâu nào?', 'Cái gì để đựng cơm?', 'Bé tìm cái bát đựng cơm nhé!'],
    parentCue: 'Nhờ bé dọn bàn: "Lấy cho mẹ cái bát nào!" rồi cảm ơn thật rõ khi bé đưa.'
  }),
  home({
    id: 'coc', word: 'Cốc', sound: 'Rót nước!', noise: false, slowText: 'Cái... cốc', sfx: 'water',
    p: ['Cốc! Cốc nước.', 'Cốc của bé.', 'Con uống nước bằng cốc.'],
    q: ['Cái cốc đâu nào?', 'Cái gì để uống nước?', 'Bé tìm cái cốc có quai cầm nhé!'],
    parentCue: 'Bày hai chiếc cốc khác màu và hỏi "Con lấy cốc nào?", chờ bé chỉ kèm tiếng nói.'
  }),
  home({
    id: 'dongho', word: 'Đồng hồ', emoji: '⏰', sound: 'Tích tắc!', slowText: 'Đồng... hồ... tích... tắc', sfx: 'bell',
    p: ['Tích tắc! Đồng hồ.', 'Đồng hồ kêu tích tắc.', 'Đồng hồ reo, dậy thôi!'],
    q: ['Đồng hồ đâu nào?', 'Cái gì kêu tích tắc?', 'Cái gì kêu tích tắc và gọi bé dậy?'],
    parentCue: 'Lắc lư người theo nhịp "tích tắc, tích tắc", nhanh dần rồi chậm dần cho bé bắt chước.'
  }),
  home({
    id: 'sach', word: 'Sách', emoji: '📖', sound: 'Lật trang!', noise: false, slowText: 'Quyển... sách', sfx: 'page',
    p: ['Sách! Đọc sách.', 'Mẹ đọc sách.', 'Mẹ đọc sách cho con nhé!'],
    q: ['Quyển sách đâu nào?', 'Cái gì có nhiều trang để đọc?', 'Bé tìm quyển sách để mình cùng đọc nhé!'],
    parentCue: 'Để bé tự lật trang. Mỗi trang chỉ cần một câu ngắn rồi chờ bé chỉ hoặc nói.'
  }),
  home({
    id: 'butmau', word: 'Bút màu', emoji: '🖍️', sound: 'Tô tô!', noise: false, slowText: 'Bút... màu', sfx: 'sparkle',
    p: ['Bút! Tô tô.', 'Bé tô màu.', 'Con vẽ ông mặt trời.'],
    q: ['Bút màu đâu nào?', 'Cái gì để vẽ và tô?', 'Bé dùng gì để vẽ tranh nhỉ?'],
    parentCue: 'Vẽ theo lời bé: "Con muốn mẹ vẽ gì?" Bé nói gì vẽ nấy, dù chỉ một chữ.'
  }),
  home({
    id: 'chiakhoa', word: 'Chìa khóa', emoji: '🔑', sound: 'Leng keng!', slowText: 'Chìa... khóa... leng... keng', sfx: 'bell',
    p: ['Leng keng! Chìa khóa.', 'Chìa khóa mở cửa.', 'Con cầm chìa khóa mở cửa.'],
    q: ['Chìa khóa đâu nào?', 'Cái gì kêu leng keng để mở cửa?', 'Muốn mở khóa cửa, mình cần gì nhỉ?'],
    parentCue: 'Giấu chùm chìa khóa sau lưng rồi lắc "leng keng", hỏi "Cái gì kêu thế nhỉ?"'
  }),
  home({
    id: 'caio', word: 'Cái ô', emoji: '☂️', sound: 'Che mưa!', noise: false, slowText: 'Cái... ô', sfx: 'rain',
    p: ['Cái ô! Che mưa.', 'Mẹ che ô.', 'Trời mưa, mình che ô nhé!'],
    q: ['Cái ô đâu nào?', 'Cái gì che cho khỏi ướt?', 'Trời mưa, mình che bằng gì nhỉ?'],
    parentCue: 'Mở ô trong nhà, cùng bé chui vào và giả vờ mưa rơi: "Tí tách… che ô vào nào!"'
  }),

  // ================= CẢM XÚC =================
  feeling({
    id: 'vui', word: 'Vui', emoji: '😄', sound: 'Ha ha!', slowText: 'Vui... quá... ha... ha', sfx: 'celebrate',
    p: ['Vui! Ha ha.', 'Bé vui quá.', 'Con đi chơi vui lắm!'],
    q: ['Ai đang vui nào?', 'Bạn nào đang cười ha ha?', 'Bé tìm bạn đang vui cười nhé!'],
    parentCue: 'Khi bé cười, gọi tên cảm xúc ngay lúc đó: "Con vui quá!" để bé nối được từ với cảm giác.'
  }),
  feeling({
    id: 'buon', word: 'Buồn', emoji: '😢', sound: 'Hu hu!', slowText: 'Buồn... hu... hu', sfx: 'warm',
    p: ['Buồn! Hu hu.', 'Bé buồn rồi.', 'Con buồn, mẹ ôm con.'],
    q: ['Ai đang buồn nào?', 'Bạn nào đang khóc hu hu?', 'Bạn nào buồn, cần mình ôm nhỉ?'],
    parentCue: 'Lúc bé khóc, ngồi ngang tầm mắt và nói thay bé: "Con buồn vì hết giờ chơi." Đừng vội bảo nín.'
  }),
  feeling({
    id: 'gian', word: 'Giận', emoji: '😠', sound: 'Hừm!', slowText: 'Giận... hừm', sfx: 'drum',
    p: ['Giận! Hừm.', 'Bé giận rồi.', 'Con giận vì mất đồ chơi.'],
    q: ['Ai đang giận nào?', 'Bạn nào đang nhíu mày?', 'Bé tìm bạn đang giận, mặt nhăn nhé!'],
    parentCue: 'Dạy bé nói "Con giận!" thay cho đánh hay ném đồ, rồi cùng hít một hơi thật sâu.'
  }),
  feeling({
    id: 'so', word: 'Sợ', emoji: '😨', sound: 'Sợ quá!', noise: false, slowText: 'Sợ... quá', sfx: 'wind',
    p: ['Sợ! Sợ quá.', 'Bé sợ sấm.', 'Con sợ, mẹ bế con.'],
    q: ['Ai đang sợ nào?', 'Bạn nào mở to mắt vì sợ?', 'Nghe tiếng sấm, bạn nào đang sợ nhỉ?'],
    parentCue: 'Khi bé sợ, ôm bé trước rồi mới nói: "Con sợ tiếng to. Có mẹ ở đây."'
  }),
  feeling({
    id: 'dau', word: 'Đau', emoji: '🤕', sound: 'Ui da!', slowText: 'Đau... ui... da', sfx: 'knock',
    p: ['Đau! Ui da.', 'Bé đau chân.', 'Con đau ở đầu gối ạ.'],
    q: ['Ai bị đau nào?', 'Bạn nào kêu ui da?', 'Bé tìm bạn bị đau, băng ở đầu nhé!'],
    parentCue: 'Hỏi "Đau ở đâu?" và cùng bé chỉ: tay, chân, bụng. Từ này rất cần khi bé ốm.'
  }),
  feeling({
    id: 'met', word: 'Mệt', emoji: '😩', sound: 'Phù phù!', slowText: 'Mệt... quá... phù... phù', sfx: 'wind',
    p: ['Mệt! Phù phù.', 'Bé mệt rồi.', 'Con mệt, con muốn nghỉ ạ.'],
    q: ['Ai đang mệt nào?', 'Bạn nào thở phù phù?', 'Chạy nhiều quá, bạn nào mệt rồi?'],
    parentCue: 'Sau khi chạy nhảy, thở mạnh "phù phù" rồi ngồi phịch xuống: "Mẹ mệt quá! Con mệt không?"'
  }),
  feeling({
    id: 'yeu', word: 'Yêu', emoji: '🥰', sound: 'Yêu lắm!', noise: false, slowText: 'Yêu... lắm', sfx: 'hug',
    p: ['Yêu! Yêu mẹ.', 'Bé yêu mẹ.', 'Con yêu cả nhà nhiều lắm!'],
    q: ['Ai đang yêu nào?', 'Bạn nào có nhiều trái tim?', 'Bé tìm bạn có trái tim quanh mặt nhé!'],
    parentCue: 'Mỗi tối kể tên người bé yêu: "Con yêu ai nào?" rồi chờ bé nói tiếp.'
  }),

  // ================= MÀU SẮC =================
  color({
    id: 'maudo', word: 'Đỏ', sound: 'Màu đỏ!', slowText: 'Màu... đỏ', swatch: '#E5484D',
    p: ['Đỏ! Màu đỏ.', 'Quả táo màu đỏ.', 'Con thích màu đỏ nhất!'],
    q: ['Màu đỏ đâu nào?', 'Hình nào màu đỏ?', 'Màu nào giống quả táo chín nhỉ?'],
    parentCue: 'Chơi "đi săn màu": cùng bé tìm 3 thứ màu đỏ trong nhà, mỗi lần thấy lại hô "Đỏ!"'
  }),
  color({
    id: 'mauvang', word: 'Vàng', sound: 'Màu vàng!', slowText: 'Màu... vàng', swatch: '#F8CA4D',
    p: ['Vàng! Màu vàng.', 'Quả chuối màu vàng.', 'Mặt trời màu vàng, sáng quá!'],
    q: ['Màu vàng đâu nào?', 'Hình nào màu vàng?', 'Màu nào giống quả chuối chín nhỉ?'],
    parentCue: 'Khi ăn chuối, nói "Chuối vàng!" thay vì chỉ "chuối" để bé nghe cụm hai từ.'
  }),
  color({
    id: 'mauxanhla', word: 'Xanh lá', sound: 'Màu xanh lá!', slowText: 'Màu... xanh... lá', swatch: '#5FAE6B',
    p: ['Xanh! Xanh lá.', 'Lá cây màu xanh.', 'Cỏ màu xanh lá mát mắt.'],
    q: ['Xanh lá đâu nào?', 'Hình nào màu xanh lá?', 'Màu nào giống lá cây nhỉ?'],
    parentCue: 'Bé hay gọi chung là "xanh" — đúng rồi đó! Chỉ cần nhắc lại: "Ừ, xanh lá, giống lá cây."'
  }),
  color({
    id: 'mauxanhduong', word: 'Xanh dương', sound: 'Màu xanh dương!', slowText: 'Màu... xanh... dương', swatch: '#4C8FD1',
    p: ['Xanh! Xanh dương.', 'Bầu trời xanh dương.', 'Biển màu xanh dương thật đẹp!'],
    q: ['Xanh dương đâu nào?', 'Hình nào màu xanh dương?', 'Màu nào giống bầu trời nhỉ?'],
    parentCue: 'Ra ban công ngước nhìn trời: "Trời màu gì nhỉ?" rồi chờ, đừng trả lời thay bé ngay.'
  }),
  color({
    id: 'maucam', word: 'Cam', sound: 'Màu cam!', slowText: 'Màu... cam', swatch: '#F08A3C',
    p: ['Cam! Màu cam.', 'Củ cà rốt màu cam.', 'Quả cam có màu cam!'],
    q: ['Màu cam đâu nào?', 'Hình nào màu cam?', 'Màu nào giống củ cà rốt nhỉ?'],
    parentCue: 'Gọt quả cam và đùa: "Quả cam màu… cam!", dừng trước chữ cuối cho bé nói.'
  }),
  color({
    id: 'mauhong', word: 'Hồng', sound: 'Màu hồng!', slowText: 'Màu... hồng', swatch: '#F49AB5',
    p: ['Hồng! Màu hồng.', 'Bông hoa màu hồng.', 'Bạn heo có màu hồng xinh.'],
    q: ['Màu hồng đâu nào?', 'Hình nào màu hồng?', 'Màu nào giống bạn heo con nhỉ?'],
    parentCue: 'Khi tô tranh, đưa hai bút và hỏi "Hồng hay vàng?" để bé chọn bằng lời.'
  }),
  color({
    id: 'mautrang', word: 'Trắng', sound: 'Màu trắng!', slowText: 'Màu... trắng', swatch: '#FFFFFF',
    p: ['Trắng! Màu trắng.', 'Sữa màu trắng.', 'Đám mây trắng bay trên trời.'],
    q: ['Màu trắng đâu nào?', 'Hình nào màu trắng?', 'Màu nào giống ly sữa nhỉ?'],
    parentCue: 'Rót sữa và nói "Sữa trắng!", rồi cùng tìm thứ khác cũng trắng: cơm, mây, giấy.'
  }),
  color({
    id: 'mauden', word: 'Đen', sound: 'Màu đen!', slowText: 'Màu... đen', swatch: '#4A4543',
    p: ['Đen! Màu đen.', 'Tóc bé màu đen.', 'Con mèo đen có mắt sáng.'],
    q: ['Màu đen đâu nào?', 'Hình nào màu đen?', 'Màu nào giống mái tóc bé nhỉ?'],
    parentCue: 'Soi gương cùng bé: "Tóc con màu gì? Đen! Tóc mẹ cũng đen!"'
  }),

  // ================= SỐ ĐẾM ("ba" ở đây là số 3, không đổi thành "bố") =================
  number({
    id: 'so1', word: 'Số một', sound: 'Một!', slowText: 'Một', count: 1,
    p: ['Một!', 'Một ngôi sao.', 'Có một ngôi sao sáng.'],
    q: ['Số một đâu nào?', 'Hình nào có một ngôi sao?', 'Bé tìm hình chỉ có một ngôi sao nhé!'],
    parentCue: 'Giơ một ngón tay và nói "Một!" mỗi khi đưa bé một miếng bánh.'
  }),
  number({
    id: 'so2', word: 'Số hai', sound: 'Một, hai!', slowText: 'Một... hai', count: 2,
    p: ['Hai! Một, hai.', 'Hai ngôi sao.', 'Con có hai bàn tay.'],
    q: ['Số hai đâu nào?', 'Hình nào có hai ngôi sao?', 'Bé đếm xem hình nào có hai ngôi sao!'],
    parentCue: 'Đếm những thứ đi theo cặp trên người bé: hai mắt, hai tai, hai tay, hai chân.'
  }),
  number({
    id: 'so3', word: 'Số ba', sound: 'Một, hai, ba!', slowText: 'Một... hai... ba', count: 3,
    p: ['Ba! Hai, ba.', 'Ba ngôi sao.', 'Một, hai, ba, nhảy nào!'],
    q: ['Số ba đâu nào?', 'Hình nào có ba ngôi sao?', 'Bé đếm xem hình nào có ba ngôi sao!'],
    parentCue: 'Trước khi nhấc bé lên, đếm "Một… hai…" rồi dừng, chờ bé hô số cuối mới nhấc.'
  }),
  number({
    id: 'so4', word: 'Số bốn', sound: 'Một, hai, ba, bốn!', slowText: 'Một... hai... ba... bốn', count: 4,
    p: ['Bốn!', 'Bốn ngôi sao.', 'Con chó có bốn chân.'],
    q: ['Số bốn đâu nào?', 'Hình nào có bốn ngôi sao?', 'Bé đếm xem hình nào có bốn ngôi sao!'],
    parentCue: 'Đếm chân các con vật trong sách tranh, chạm tay vào từng chân khi đếm.'
  }),
  number({
    id: 'so5', word: 'Số năm', sound: 'Năm ngón tay!', slowText: 'Một... hai... ba... bốn... năm', count: 5,
    p: ['Năm!', 'Năm ngôi sao.', 'Bàn tay có năm ngón xinh.'],
    q: ['Số năm đâu nào?', 'Hình nào có năm ngôi sao?', 'Bé đếm xem hình nào có năm ngôi sao!'],
    parentCue: 'Đếm từng bậc cầu thang hoặc từng ngón tay, đến "năm" thì đập tay với bé thật vui.'
  })
];
