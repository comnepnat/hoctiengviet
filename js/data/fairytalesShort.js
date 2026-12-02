/**
 * Bản kể NGẮN cho bé 18–30 tháng.
 * Mỗi trang 2–3 câu, mỗi câu khoảng 3–8 từ, nhiều từ tượng thanh để bé bắt chước.
 * Cốt truyện giữ đúng bản đầy đủ (đã làm dịu, không có chi tiết đáng sợ).
 * Khóa: id truyện → mảng các trang → mảng câu.
 */

export const FAIRY_TALES_SHORT = {
  'coc-kien-troi': [
    ['Trời nắng chang chang.', 'Ao khô, cây héo rồi.', 'Mưa ơi, mau về!'],
    ['Cóc rủ các bạn đi.', 'Cua, Ong, Gấu, Cọp, Cáo.', 'Tõm tõm! Cùng đi nào!'],
    ['Cóc gõ trống thật to.', 'Tùng! Tùng! Tùng!', 'Ông Trời thức dậy rồi.'],
    ['Cóc thưa Ông Trời.', 'Ông ơi, làm mưa đi ạ!', 'Ông Trời gật đầu.'],
    ['Mưa rơi tí tách.', 'Rào rào, rào rào!', 'Cây xanh, ao đầy nước.']
  ],
  'tich-chu': [
    ['Bà thương Tích Chu lắm.', 'Bà quạt cho cháu ngủ.', 'Tích Chu thích đi chơi.'],
    ['Bà ốm, bà khát nước.', 'Tích Chu ơi, nước!', 'Bà hóa thành chim nhỏ.'],
    ['Chim bà bay đi xa.', 'Tích Chu khóc òa.', 'Bà ơi, cháu xin lỗi!'],
    ['Tích Chu leo núi cao.', 'Suối chảy róc rách.', 'Tích Chu múc nước cho bà.'],
    ['Bà ơi, bà uống nước đi!', 'Chim lại hóa thành bà.', 'Hai bà cháu ôm nhau.']
  ],
  'su-tich-ho-guom': [
    ['Bác thả lưới xuống sông.', 'Kéo lên thấy nặng quá!', 'Ồ, lưỡi gươm lấp lánh!'],
    ['Trên cây đa sáng lấp lánh.', 'Đó là chuôi gươm đẹp.', 'Ghép vào: cạch! Vừa khít!'],
    ['Ông Lê Lợi cầm gươm thần.', 'Ngựa phi lộc cộc.', 'Quê hương bình yên rồi.'],
    ['Vua đi thuyền trên hồ.', 'Rùa Vàng nhô lên.', 'Rùa xin trả lại gươm.'],
    ['Vua trao gươm cho Rùa.', 'Rùa lặn xuống: tõm!', 'Đây là Hồ Gươm.']
  ],
  'su-tu-va-chuot': [
    ['Sư Tử ngủ: khò khò.', 'Chuột nhỏ chạy lích chích.', 'Chuột leo lên mũi Sư Tử.'],
    ['Hắt xì! Sư Tử thức dậy.', 'Chuột nói: cháu xin lỗi!', 'Sư Tử thả Chuột đi.'],
    ['Sư Tử mắc vào lưới.', 'Grừ grừ! Giúp tôi với!', 'Chuột nghe thấy rồi.'],
    ['Chuột gặm dây lưới.', 'Tách, tách, tách!', 'Sư Tử ra ngoài rồi!'],
    ['Sư Tử nói: cảm ơn Chuột!', 'Hai bạn thành bạn thân.', 'Cùng nhau đi chơi.']
  ],
  'toc-vang-ba-chu-gau': [
    ['Nhà gấu có ba bạn.', 'Bố to, Mẹ vừa, Con nhỏ.', 'Cháo nóng quá: phù phù!'],
    ['Tóc Vàng vào nhà gấu.', 'Bát to nóng, bát vừa nguội.', 'Bát nhỏ vừa ăn: măm măm!'],
    ['Tóc Vàng ngồi ghế nhỏ.', 'Rắc! Ghế gãy rồi!', 'Tóc Vàng buồn ngủ quá.'],
    ['Tóc Vàng ngủ giường nhỏ.', 'Khò khò, khò khò.', 'Ba chú gấu về nhà.'],
    ['Gấu Con thấy Tóc Vàng.', 'Tóc Vàng nói: xin lỗi ạ!', 'Cả nhà gấu tha lỗi.']
  ],
  'ga-mai-do': [
    ['Gà Mái Đỏ tìm thấy hạt.', 'Ai giúp tôi gieo hạt?', 'Không phải tôi!'],
    ['Gà tự gieo hạt.', 'Gà tưới nước rào rào.', 'Cây lúa lớn rồi!'],
    ['Gà gặt lúa.', 'Cối xay quay vù vù.', 'Bột trắng mịn quá!'],
    ['Gà nướng bánh mì.', 'Thơm quá đi thôi!', 'Ai muốn ăn? Tôi! Tôi!'],
    ['Các bạn xin lỗi Gà.', 'Lần sau cùng làm nhé!', 'Cùng làm, cùng ăn!']
  ],
  'cay-khe': [
    ['Người em có một cây khế.', 'Ngày nào em cũng tưới cây.', 'Rào rào! Cây lớn mau nhé!'],
    ['Cây khế ra hoa tím.', 'Quả khế chín vàng ươm.', 'Thơm quá đi thôi!'],
    ['Vù vù! Chim thần bay tới.', 'Chim ăn khế: rốp rốp!', 'Người em hỏi chim thật hiền.'],
    ['Chim nói: may túi ba gang.', 'Người em may túi nhỏ xinh.', 'Một gang, hai gang, ba gang!'],
    ['Chim cõng em bay qua biển.', 'Đảo có nhiều đá vàng.', 'Em nhặt đầy túi nhỏ thôi.'],
    ['Người anh may túi thật to.', 'Túi nặng quá, rơi tõm!', 'Anh rơi xuống nước nông.'],
    ['Anh không đau, anh hiểu rồi.', 'Anh ôm em, xin lỗi em.', 'Hai anh em lại thương nhau.']
  ],
  'chu-cuoi': [
    ['Chú Cuội rất chăm chỉ.', 'Cuội có bạn cún vàng.', 'Cún kêu gâu gâu!'],
    ['Cuội thấy cây đa phát sáng.', 'Lá đa chữa khỏi cánh chim.', 'Chim bay lên: chíp chíp!'],
    ['Cuội mang cây đa về nhà.', 'Cuội tưới nước suối trong.', 'Róc rách, róc rách!'],
    ['Cún con bị ngã mệt.', 'Cuội đắp lá đa cho cún.', 'Cún khỏe rồi, vẫy đuôi!'],
    ['Nước đục chảy vào gốc đa.', 'Cây đa từ từ bay lên.', 'Cuội nắm rễ, bay theo!'],
    ['Cây đa bay lên mặt trăng.', 'Cuội ngồi dưới gốc đa.', 'Bé nhìn trăng, vẫy tay chào Cuội!']
  ],
  'tho-va-rua': [
    ['Thỏ chạy nhanh lắm.', 'Rùa đi chậm rì rì.', 'Hai bạn thi chạy nhé!'],
    ['Một, hai, ba, chạy!', 'Thỏ chạy vèo vèo.', 'Rùa bước từng bước.'],
    ['Thỏ nghỉ dưới gốc cây.', 'Thỏ ngủ gật mất rồi.', 'Khò khò, khò khò.'],
    ['Rùa vẫn đi, không dừng.', 'Cố lên Rùa ơi!', 'Từng bước, từng bước.'],
    ['Rùa về đích trước!', 'Hoan hô bạn Rùa!', 'Thỏ thức dậy, chạy vèo.'],
    ['Thỏ xin lỗi bạn Rùa.', 'Rùa cho Thỏ cà rốt.', 'Hai bạn thân nhau rồi.']
  ],
  'cu-cai-khong-lo': [
    ['Ông trồng một hạt củ cải.', 'Ông tưới nước mỗi ngày.', 'Củ cải lớn thật to!'],
    ['Ông kéo, kéo mãi.', 'Củ cải không lên.', 'Bà ơi, ra giúp ông!'],
    ['Cháu ra kéo cùng.', 'Cún con chạy tới: gâu gâu!', 'Kéo nào, kéo nào!'],
    ['Mèo cam tới: meo meo!', 'Chuột nhắt tới: chít chít!', 'Thêm một bạn nữa nào!'],
    ['Một, hai, ba, kéo!', 'Bụp! Củ cải lên rồi!', 'Cả nhà cười ha ha.'],
    ['Bà nấu súp củ cải.', 'Ai cũng có một bát.', 'Ngon quá! Măm măm!']
  ],
  'tam-cam': [
    ['Cô Tấm rất chăm chỉ.', 'Tấm quét sân, nấu cơm.', 'Gà con kêu chiếp chiếp.'],
    ['Tấm có bạn cá Bống.', 'Tấm thả Bống xuống giếng.', 'Bống bống bang bang!'],
    ['Tấm phải nhặt thóc.', 'Chim sẻ bay tới giúp.', 'Chíp chíp, nhặt xong rồi!'],
    ['Ông Bụt hiện ra.', 'Tinh tinh! Áo đẹp, hài xinh.', 'Tấm đi hội vui quá!'],
    ['Tấm làm rơi chiếc hài.', 'Hoàng tử nhặt được hài.', 'Hài này của ai nhỉ?'],
    ['Quả thị vàng thơm.', 'Thị rơi vào bị bà.', 'Mọi người vui vẻ bên nhau.']
  ],
  'ba-chu-heo-con': [
    ['Có ba chú heo con.', 'Mẹ bảo: xây nhà nhé!', 'Ụt ịt, ụt ịt!'],
    ['Heo Út xây nhà rơm.', 'Heo Giữa xây nhà gỗ.', 'Cốp cốp cốp!'],
    ['Heo Anh xây nhà gạch.', 'Từng viên, từng viên một.', 'Nhà gạch chắc lắm!'],
    ['Sói xám tới gõ cửa.', 'Sói thổi: phù phù phù!', 'Hai em chạy sang nhà anh.'],
    ['Sói thổi nhà gạch.', 'Nhà gạch không đổ!', 'Sói mệt, bỏ đi rồi.'],
    ['Ba anh em ở nhà gạch.', 'Cùng ăn súp bí đỏ.', 'Cảm ơn anh Heo nhé!']
  ],
  'thanh-giong': [
    ['Làng Gióng có một em bé.', 'Em bé chưa biết nói.', 'Mẹ ru: à ơi, à ơi.'],
    ['Tùng tùng tùng! Tiếng trống.', 'Em bé bỗng nói to.', 'Mẹ ơi, con nói được rồi!'],
    ['Gióng ăn cơm thật giỏi.', 'Măm măm! Ngon quá!', 'Gióng lớn nhanh như thổi.'],
    ['Gióng có ngựa sắt.', 'Gióng nhảy lên lưng ngựa.', 'Lộc cộc, lộc cộc!'],
    ['Gióng nhổ tre xanh.', 'Vù vù! Kẻ xấu chạy mất.', 'Làng lại bình yên.'],
    ['Gióng vẫy tay chào mẹ.', 'Ngựa bay lên trời xanh.', 'Tạm biệt Gióng nhé!']
  ],
  'banh-chung-banh-giay': [
    ['Ngày xưa có Vua Hùng.', 'Lang Liêu thích trồng lúa.', 'Hoa đào nở hồng.'],
    ['Lang Liêu có gạo, có đỗ.', 'Lang Liêu nằm mơ.', 'Hạt gạo quý nhất!'],
    ['Lang Liêu gói bánh chưng.', 'Lá dong xanh, bánh vuông.', 'Nồi bánh sôi lục bục.'],
    ['Lang Liêu giã xôi.', 'Thình thịch, thình thịch!', 'Bánh giầy tròn, trắng mịn.'],
    ['Vua ăn thử bánh.', 'Ôi chao, ngon quá!', 'Vua khen Lang Liêu giỏi.'],
    ['Tết đến, nhà gói bánh chưng.', 'Cả nhà quây quần.', 'Bé ăn bánh nhé!']
  ],
  'qua-dua-hau': [
    ['An Tiêm ra đảo xa.', 'Sóng biển rì rào.', 'Cả nhà nắm tay nhau.'],
    ['Đàn chim trắng bay qua.', 'Chim thả hạt đen nhỏ.', 'An Tiêm đem hạt đi trồng.'],
    ['Cả nhà tưới nước.', 'Tí tách, róc rách!', 'Dây dưa ra quả tròn.'],
    ['An Tiêm bổ quả dưa.', 'Vỏ xanh, ruột đỏ!', 'Rốp rốp! Ngọt quá!'],
    ['An Tiêm thả dưa xuống biển.', 'Dưa trôi bồng bềnh.', 'Dưa trôi về làng.'],
    ['Vua cho thuyền ra đón.', 'Cả nhà về quê.', 'Ai cũng trồng dưa hấu.']
  ],
  'cay-tre-tram-dot': [
    ['Anh Khoai rất chăm chỉ.', 'Anh cày ruộng, gánh nước.', 'Anh Khoai thật thà.'],
    ['Phú Ông ra câu đố khó.', 'Tìm cây tre trăm đốt!', 'Anh Khoai vào rừng tìm.'],
    ['Anh Khoai buồn quá.', 'Ông Bụt hiện ra.', 'Con đừng buồn nữa nhé!'],
    ['Khắc nhập! Khắc nhập!', 'Cộc cộc cộc! Tre nối lại.', 'Cây tre trăm đốt đây rồi!'],
    ['Anh Khoai mang tre về.', 'Khắc nhập! Tre nối lại.', 'Phú Ông ngạc nhiên quá!'],
    ['Khắc xuất! Khắc xuất!', 'Phú Ông xin lỗi anh Khoai.', 'Cả làng vui ca hát.']
  ],
  'hoa-cuc-trang': [
    ['Hai mẹ con ở nhà gỗ.', 'Mẹ bị ốm, mệt lắm.', 'Bé thương mẹ quá.'],
    ['Bé đi tìm thuốc cho mẹ.', 'Lá vàng rơi xào xạc.', 'Bé gặp một ông cụ.'],
    ['Ông chỉ bông hoa trắng.', 'Hoa nhiều cánh, mẹ khỏe lâu.', 'Bé cảm ơn ông ạ.'],
    ['Bé tìm thấy bông hoa.', 'Bé đếm cánh hoa.', 'Một, hai, ba, bốn, năm!'],
    ['Bé tách nhẹ từng cánh.', 'Hoa có thật nhiều cánh.', 'Hoa nở xòe thơm ngát.'],
    ['Bé đưa hoa cho mẹ.', 'Mẹ khỏe rồi, ôm bé.', 'Đó là hoa cúc trắng.']
  ],
  'co-be-quang-khan-do': [
    ['Bé có khăn đỏ bà tặng.', 'Mẹ nướng bánh mật ong.', 'Mẹ dặn: đi thẳng đường nhé.'],
    ['Khăn Đỏ đi thăm bà.', 'Lộp cộp, lộp cộp!', 'Chim hót: chíp chíp!'],
    ['Sói xám nhảy ra.', 'Sói hỏi: bé đi đâu?', 'Bé quên lời mẹ dặn.'],
    ['Sói gõ cửa: cộc cộc cộc!', 'Bà nhìn qua cửa sổ.', 'Bà gọi bác Tiều Phu.'],
    ['Khăn Đỏ gọi: Bà ơi!', 'Bác Tiều Phu tới: cốp cốp!', 'Sói xấu hổ chạy mất.'],
    ['Bà ôm Khăn Đỏ thật chặt.', 'Cháu sẽ nghe lời mẹ ạ.', 'Cùng ăn bánh mật ong.']
  ],
  'vit-con-thien-nga': [
    ['Trứng nở: tách, tách!', 'Vịt con lông vàng.', 'Có một chú vịt xám.'],
    ['Vịt xám bơi giỏi nhất.', 'Các bạn trêu vịt xám.', 'Mẹ ôm: con ngoan lắm.'],
    ['Vịt xám đi dạo.', 'Chú thấy đàn chim trắng.', 'Đẹp quá, đẹp quá!'],
    ['Mùa đông lạnh quá.', 'Bác nông dân bế chú về.', 'Chú ngủ ấm trong giỏ rơm.'],
    ['Mùa xuân về rồi.', 'Chú soi bóng xuống hồ.', 'Chú là thiên nga trắng!'],
    ['Các bạn thiên nga chào chú.', 'Chú cảm ơn mọi người.', 'Chú vui lắm!']
  ],
  'meo-di-hia': [
    ['Cậu chủ có một chú mèo.', 'Mèo cam rất thông minh.', 'Meo meo! Mèo giúp cậu nhé!'],
    ['Mèo đi đôi hia mới.', 'Lộc cộc, lộc cộc!', 'Mèo đội mũ lông vàng.'],
    ['Mèo hái dâu, hái táo.', 'Mèo mang quà tặng Vua.', 'Mèo chào Vua lễ phép.'],
    ['Mèo giúp các bác nông dân.', 'Mèo kể về cậu chủ hiền.', 'Ai cũng khen cậu chủ.'],
    ['Phù Thủy thích biến hình.', 'Bùm! Hóa sư tử to.', 'Mèo vỗ tay thông minh.'],
    ['Cậu chủ vào lâu đài.', 'Cậu kết bạn với Công Chúa.', 'Mèo là bạn thân nhất.']
  ],
  'bach-tuyet-bay-chu-lun': [
    ['Bạch Tuyết là công chúa nhỏ.', 'Bạch Tuyết yêu loài vật.', 'Chim và nai tới chơi.'],
    ['Bạch Tuyết thấy nhà gỗ nhỏ.', 'Cộc cộc cộc! Không ai cả.', 'Bảy ghế nhỏ, bảy giường nhỏ.'],
    ['Hì hà hì hục!', 'Bảy chú lùn về nhà.', 'Ai nấu súp thơm thế này?'],
    ['Cả nhà ăn bánh táo.', 'Chú lùn thổi sáo, đánh đàn.', 'Bạch Tuyết hát ru.'],
    ['Bạch Tuyết cắn táo ngủ.', 'Bạch Tuyết ngủ thật lâu.', 'Chú lùn hái hoa tặng bạn.'],
    ['Bạch Tuyết tỉnh dậy rồi!', 'Chào các bạn chú lùn!', 'Cả nhà vui reo hò.']
  ],
  'kien-va-ve-sau': [
    ['Ve Sầu thích ca hát.', 'Ve ve ve! Hè vui quá!', 'Kiến chăm chỉ tha hạt.'],
    ['Ve rủ Kiến đi chơi.', 'Kiến nói: mình làm việc đã.', 'Mùa đông sắp tới rồi.'],
    ['Kiến tha hạt về nhà.', 'Nhà Kiến đầy thức ăn.', 'Đèn vàng sáng ấm.'],
    ['Mùa đông lạnh quá.', 'Gió thổi vi vu.', 'Ve Sầu đói và lạnh.'],
    ['Kiến mở cửa đón Ve.', 'Kiến mời Ve ăn súp nóng.', 'Cảm ơn bạn Kiến!'],
    ['Mùa xuân về rồi.', 'Ve và Kiến cùng làm việc.', 'Rồi cùng hát: ve ve ve!']
  ]
};

/** Câu kể ngắn của một trang, hoặc null nếu chưa có bản ngắn */
export function getShortPage(storyId, pageIdx) {
  return FAIRY_TALES_SHORT[storyId]?.[pageIdx] || null;
}
