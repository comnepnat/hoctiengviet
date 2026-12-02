/**
 * Bài hát thiếu nhi — Đồng dao, Hát ru & Bài hát Gấu Mây
 *
 * - Đồng dao & ca dao hát ru (Bắc, Trung, Nam): lời dân gian truyền miệng.
 * - "Bài hát Gấu Mây" và một số bài ru ghi "lời mới": viết riêng cho app (câu 4–5 tiếng cho bé dễ hát theo).
 *
 * Giai điệu hộp nhạc được tạo tự động theo dấu thanh của từng tiếng (giống cách đồng dao, hát ru
 * Việt Nam "theo lời": thanh sắc/ngã lên cao, thanh huyền/nặng xuống thấp) trên âm giai ngũ cung,
 * nên bé nghe giai điệu đi cùng lời rất tự nhiên.
 */

export const SONG_FILTERS = [
  { id: 'all', label: 'Tất cả', icon: '🎵' },
  { id: 'custom', label: 'Bài của Ba Mẹ', icon: '💛' },
  { id: 'dongdao', label: 'Đồng dao', icon: '👐' },
  { id: 'gaumay', label: 'Bài hát Gấu Mây', icon: '🐻' },
  { id: 'thegioi', label: 'Giai điệu thế giới', icon: '🌍' },
  { id: 'hatru', label: 'Hát ru', icon: '🌙' }
];

export const SONGS = [
  /* ---------- ĐỒNG DAO ---------- */
  {
    id: 'keo-cua-lua-xe',
    title: 'Kéo cưa lừa xẻ',
    kind: 'dongdao',
    emoji: '🪚',
    tempo: 112,
    lyrics: ['Kéo cưa lừa xẻ', 'Ông thợ nào khỏe', 'Về ăn cơm vua', 'Ông thợ nào thua', 'Về bú tí mẹ'],
    tip: 'Ba mẹ ngồi đối diện, nắm hai tay bé rồi kéo qua kéo lại như cưa gỗ theo từng tiếng.'
  },
  {
    id: 'dung-dang-dung-de',
    title: 'Dung dăng dung dẻ',
    kind: 'dongdao',
    emoji: '🚶',
    tempo: 108,
    lyrics: [
      'Dung dăng dung dẻ',
      'Dắt trẻ đi chơi',
      'Đến cửa nhà trời',
      'Lạy cậu lạy mợ',
      'Cho cháu về quê',
      'Cho dê đi học',
      'Cho cóc ở nhà',
      'Cho gà bới bếp',
      'Ngồi xệp xuống đây'
    ],
    tip: 'Nắm tay bé vung nhẹ vừa đi vừa hát; đến câu "ngồi xệp xuống đây" thì cả nhà cùng ngồi xuống.'
  },
  {
    id: 'nu-na-nu-nong',
    title: 'Nu na nu nống',
    kind: 'dongdao',
    emoji: '🦶',
    tempo: 112,
    lyrics: [
      'Nu na nu nống',
      'Cái cống nằm trong',
      'Cái ong nằm ngoài',
      'Củ khoai chấm mật',
      'Phật ngồi phật khóc',
      'Con cóc nhảy ra',
      'Con gà ú ụ',
      'Nhà mụ thổi xôi',
      'Nhà tôi nấu chè',
      'Tay xòe chân rụt'
    ],
    tip: 'Ngồi duỗi chân cạnh bé, mỗi tiếng chạm nhẹ một bàn chân. Tiếng "rụt" rơi vào chân ai thì chân đó co lại.'
  },
  {
    id: 'tap-tam-vong',
    title: 'Tập tầm vông',
    kind: 'dongdao',
    emoji: '✊',
    tempo: 100,
    lyrics: [
      'Tập tầm vông',
      'Tay không tay có',
      'Tập tầm vó',
      'Tay có tay không',
      'Tay nào có',
      'Tay nào không?'
    ],
    tip: 'Giấu một món đồ nhỏ trong một bàn tay, hát xong mời bé đoán và nói "tay này có!".'
  },
  {
    id: 'con-voi-con-voi',
    title: 'Con vỏi con voi',
    kind: 'dongdao',
    emoji: '🐘',
    tempo: 104,
    lyrics: [
      'Con vỏi con voi',
      'Cái vòi đi trước',
      'Hai chân trước đi trước',
      'Hai chân sau đi sau',
      'Còn cái đuôi đi sau rốt',
      'Tôi xin kể nốt',
      'Cái chuyện con voi'
    ],
    tip: 'Đưa tay trước mũi làm vòi voi, giậm chân thình thịch đi quanh phòng cùng bé.'
  },
  {
    id: 'con-ga-cuc-tac',
    title: 'Con gà cục tác lá chanh',
    kind: 'dongdao',
    emoji: '🐔',
    tempo: 108,
    lyrics: [
      'Con gà cục tác lá chanh',
      'Con lợn ủn ỉn mua hành cho tôi',
      'Con chó khóc đứng khóc ngồi',
      'Mẹ ơi đi chợ mua tôi đồng riềng'
    ],
    tip: 'Hát xong hỏi bé: "Con gà kêu thế nào? Con lợn kêu thế nào?" rồi cùng bắt chước tiếng kêu.'
  },
  {
    id: 'cai-bong',
    title: 'Cái bống là cái bống bang',
    kind: 'dongdao',
    emoji: '🐟',
    tempo: 96,
    lyrics: [
      'Cái bống là cái bống bang',
      'Khéo sảy khéo sàng cho mẹ nấu cơm',
      'Mẹ bống đi chợ đường trơn',
      'Bống ra gánh đỡ chạy cơn mưa ròng'
    ],
    tip: 'Làm động tác sàng gạo, gánh đồ cùng bé. Khen bé: "Bé cũng giúp mẹ được nè!".'
  },
  {
    id: 'meo-treo-cay-cau',
    title: 'Con mèo mà trèo cây cau',
    kind: 'dongdao',
    emoji: '🐱',
    tempo: 100,
    lyrics: [
      'Con mèo mà trèo cây cau',
      'Hỏi thăm chú chuột đi đâu vắng nhà',
      'Chú chuột đi chợ đường xa',
      'Mua mắm mua muối giỗ cha chú mèo'
    ],
    tip: 'Dùng hai ngón tay "trèo" lên cánh tay bé như chú mèo trèo cây, đến cuối bài thì cù nhẹ.'
  },
  {
    id: 'ba-cong-di-cho',
    title: 'Bà còng đi chợ trời mưa',
    kind: 'dongdao',
    emoji: '🦐',
    tempo: 96,
    lyrics: [
      'Bà còng đi chợ trời mưa',
      'Cái tôm cái tép đi đưa bà còng',
      'Đưa bà qua quãng đường đồng',
      'Đưa bà vào tận ngõ trong nhà bà',
      'Tiền bà trong túi rơi ra',
      'Tép tôm nhặt được trả bà mua rau'
    ],
    tip: 'Kể thêm cho bé: bạn tôm, bạn tép nhặt được tiền là trả lại cho bà. Thật thà giỏi quá!'
  },

  /* ---------- BÀI HÁT GẤU MÂY (lời mới) ---------- */
  {
    id: 'chao-buoi-sang',
    title: 'Chào buổi sáng',
    kind: 'gaumay',
    emoji: '🌞',
    tempo: 104,
    lyrics: [
      'Ông mặt trời ơi',
      'Chào buổi sáng nhé',
      'Chim hót líu lo',
      'Gà gáy ò ó o',
      'Bé dậy thật sớm',
      'Vươn vai một cái',
      'Ôm mẹ thật chặt',
      'Một ngày vui ghê'
    ],
    tip: 'Hát lúc bé vừa ngủ dậy: vươn vai, ôm mẹ đúng theo lời bài hát.'
  },
  {
    id: 'rua-tay',
    title: 'Rửa tay thơm tho',
    kind: 'gaumay',
    emoji: '🧼',
    tempo: 108,
    lyrics: [
      'Mở nước rào rào',
      'Xoa xoa xà phòng',
      'Bọt trắng bông bông',
      'Chà tay chà tay',
      'Chà từng ngón nhỏ',
      'Xả nước thật sạch',
      'Lau khô thơm tho'
    ],
    tip: 'Hát ngay ở bồn rửa tay. Bài dài khoảng 20 giây — vừa đủ một lần rửa tay sạch.'
  },
  {
    id: 'danh-rang',
    title: 'Bé đánh răng',
    kind: 'gaumay',
    emoji: '🪥',
    tempo: 104,
    lyrics: [
      'Bàn chải xinh xinh',
      'Bé cầm tay mình',
      'Chải lên chải xuống',
      'Răng trắng tinh tinh',
      'Súc miệng ọc ọc',
      'Phì phì sạch rồi',
      'Bé cười thật tươi'
    ],
    tip: 'Hát lặp lại 2 lần trong lúc đánh răng cho bé, nhấn mạnh "chải lên, chải xuống".'
  },
  {
    id: 'ngon-tay-xinh',
    title: 'Năm ngón tay xinh',
    kind: 'gaumay',
    emoji: '🖐️',
    tempo: 100,
    lyrics: [
      'Một ngón tay xinh',
      'Hai ngón tay xinh',
      'Ba ngón tay xinh',
      'Bốn ngón tay xinh',
      'Năm ngón xòe ra',
      'Thành bông hoa nhỏ',
      'Vẫy vẫy chào ba',
      'Vẫy vẫy chào mẹ'
    ],
    tip: 'Giơ từng ngón tay theo lời hát, cuối bài xòe tay vẫy chào. Bé học đếm tự nhiên.'
  },
  {
    id: 'ai-keu-the-nao',
    title: 'Ai kêu thế nào?',
    kind: 'gaumay',
    emoji: '🐶',
    tempo: 104,
    lyrics: [
      'Con mèo kêu meo meo',
      'Con chó kêu gâu gâu',
      'Con vịt kêu cạp cạp',
      'Con gà kêu ò ó o',
      'Con bò kêu ụm bò',
      'Bé ơi kêu thế nào?'
    ],
    tip: 'Dừng trước tiếng kêu (vd "Con mèo kêu…") và chờ 3–5 giây để bé tự nói "meo meo".'
  },

  /* ---------- HÁT RU ---------- */
  {
    id: 'vi-dau',
    title: 'Ầu ơ ví dầu',
    kind: 'hatru',
    emoji: '🌉',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'Ầu ơ',
      'Ví dầu cầu ván đóng đinh',
      'Cầu tre lắc lẻo gập ghềnh khó đi',
      'Khó đi mẹ dắt con đi',
      'Con thi trường học, mẹ thi trường đời'
    ],
    tip: 'Ôm bé đung đưa thật chậm, hát nhỏ dần. Có thể tắt đèn và bật Hát ru lặp lại.'
  },
  {
    id: 'gio-mua-thu',
    title: 'Gió mùa thu mẹ ru con ngủ',
    kind: 'hatru',
    emoji: '🍂',
    tempo: 66,
    bedtime: true,
    lyrics: ['À ơi', 'Gió mùa thu mẹ ru con ngủ', 'Năm canh chầy thức đủ vừa năm', 'À ơi, à ơi'],
    tip: 'Vỗ nhẹ lưng bé theo nhịp hát, mỗi tiếng một cái vỗ.'
  },
  {
    id: 'gau-may-di-ngu',
    title: 'Gấu Mây đi ngủ',
    kind: 'hatru',
    emoji: '🐻',
    tempo: 70,
    bedtime: true,
    lyrics: [
      'Trăng lên rồi bé ơi',
      'Sao lấp lánh trên trời',
      'Gấu Mây đã ngáp dài',
      'Ôm gối êm ngủ say',
      'À ơi, à ơi',
      'Bé ngoan ngủ ngoan',
      'Mai dậy cùng chơi'
    ],
    tip: 'Bài hát ru lời mới của Gấu Mây. Hát chậm, giọng nhỏ dần ở câu cuối.'
  },
  {
    id: 'ru-con-ngu-cho-lanh',
    title: 'Ru con con ngủ cho lành',
    kind: 'hatru',
    emoji: '🐘',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'À ơi',
      'Ru con con ngủ cho lành',
      'Để mẹ gánh nước rửa bành con voi',
      'Muốn coi lên núi mà coi',
      'Coi bà quản tượng cưỡi voi bành vàng',
      'À ơi, à ơi'
    ],
    tip: 'Ca dao hát ru miền Bắc. Ôm bé đung đưa, ngân dài chữ "à ơi" và hát nhỏ dần.'
  },
  {
    id: 'ru-em-cho-muoi',
    title: 'Ru em em ngủ cho muồi',
    kind: 'hatru',
    emoji: '🛶',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'Ạ ơ',
      'Ru em em ngủ cho muồi',
      'Để mẹ đi chợ mua vôi ăn trầu',
      'Mua vôi chợ Quán, chợ Cầu',
      'Mua cau Nam Phổ, mua trầu chợ Dinh'
    ],
    tip: 'Điệu ru xứ Huế. Hát thật chậm, kéo dài tiếng cuối mỗi câu, vỗ nhẹ lưng bé theo nhịp.'
  },
  {
    id: 'bong-bong-me-be',
    title: 'Bồng bồng mẹ bế con sang',
    kind: 'hatru',
    emoji: '🌉',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'À ơi',
      'Bồng bồng mẹ bế con sang',
      'Đò dọc quan cấm, đò ngang không chèo',
      'Muốn sang thì bắc cầu kiều',
      'Muốn con hay chữ thì yêu lấy thầy'
    ],
    tip: 'Bế bé trên tay, đung đưa sang trái sang phải như con đò nhỏ trong lúc hát.'
  },
  {
    id: 'cong-cha',
    title: 'Công cha như núi Thái Sơn',
    kind: 'hatru',
    emoji: '⛰️',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'À ơi',
      'Công cha như núi Thái Sơn',
      'Nghĩa mẹ như nước trong nguồn chảy ra',
      'Một lòng thờ mẹ kính cha',
      'Cho tròn chữ hiếu mới là đạo con',
      'À ơi, à ơi'
    ],
    tip: 'Câu ca dao quen thuộc nhất của ông bà. Hát xong thì thầm với bé: "Ba mẹ thương con nhiều lắm."'
  },
  {
    id: 'cai-ngu',
    title: 'Cái ngủ mày ngủ cho lâu',
    kind: 'hatru',
    emoji: '🐟',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'À ơi',
      'Cái ngủ mày ngủ cho lâu',
      'Mẹ mày đi cấy đồng sâu chưa về',
      'Bắt được con giếc con trê',
      'Cầm cổ lôi về cho cái ngủ ăn'
    ],
    tip: 'Lời ru đồng quê: "cái ngủ" là giấc ngủ của bé. Hát nhẹ, nhịp đều như tiếng võng kẽo kẹt.'
  },
  {
    id: 'meo-cho-co-long',
    title: 'Con mèo con chó có lông',
    kind: 'hatru',
    emoji: '🐈',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'À ơi',
      'Con mèo con chó có lông',
      'Bụi tre có mắt, nồi đồng có quai',
      'À ơi, à ơi'
    ],
    tip: 'Bài ru ngắn, hát lặp lại nhiều lần. Ban ngày có thể chỉ cho bé xem lông mèo, quai nồi.'
  },
  {
    id: 'gio-dua-gio-day',
    title: 'Gió đưa gió đẩy',
    kind: 'hatru',
    emoji: '🌾',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'Ầu ơ',
      'Gió đưa gió đẩy',
      'Về rẫy ăn còng',
      'Về sông ăn cá',
      'Về đồng ăn cua',
      'Ầu ơ, ầu ơ'
    ],
    tip: 'Điệu ru miền Nam. Đưa võng hoặc đung đưa bé theo nhịp "gió đưa, gió đẩy".'
  },
  {
    id: 'ong-giang',
    title: 'Ông giẳng ông giăng',
    kind: 'hatru',
    emoji: '🌕',
    tempo: 72,
    bedtime: true,
    lyrics: [
      'Ông giẳng ông giăng',
      'Xuống chơi với tôi',
      'Có bầu có bạn',
      'Có ván cơm xôi',
      'Có nồi cơm nếp',
      'Có nệp bánh chưng'
    ],
    tip: 'Đồng dao gọi ông trăng, hay hát ru buổi tối. Bế bé ra cửa sổ ngắm trăng rồi hát nhỏ.'
  },
  {
    id: 'dem-sao',
    title: 'Bé đếm sao',
    kind: 'hatru',
    emoji: '⭐',
    tempo: 70,
    bedtime: true,
    lyrics: [
      'Một ngôi sao nhỏ',
      'Hai ngôi sao xinh',
      'Ba ngôi sao sáng',
      'Nháy mắt lung linh',
      'Bé ơi nhắm mắt',
      'Sao ru bé ngủ',
      'À ơi, à ơi'
    ],
    tip: 'Bài hát ru lời mới của Gấu Mây. Giơ từng ngón tay khi đếm sao, đến câu "nhắm mắt" thì cùng bé nhắm mắt.'
  },
  {
    id: 'chuc-ngu-ngon',
    title: 'Chúc ngủ ngon',
    kind: 'hatru',
    emoji: '🌙',
    tempo: 70,
    bedtime: true,
    lyrics: [
      'Chúc mèo ngủ ngon',
      'Chúc cún ngủ ngon',
      'Chúc gà ngủ ngon',
      'Chúc trăng ngủ ngon',
      'Chúc ba ngủ ngon',
      'Chúc mẹ ngủ ngon',
      'Bé cũng ngủ ngon'
    ],
    tip: 'Bài hát ru lời mới của Gấu Mây. Đổi tên con vật, đồ chơi bé yêu thích để bé chúc ngủ ngon từng bạn.'
  },
  {
    id: 'mua-ru',
    title: 'Mưa ru',
    kind: 'hatru',
    emoji: '🌧️',
    tempo: 66,
    bedtime: true,
    lyrics: [
      'Mưa rơi tí tách',
      'Tí tách ngoài hiên',
      'Bé nằm thật yên',
      'Nghe mưa hát khẽ',
      'Ru bé ngủ say',
      'À ơi, à ơi'
    ],
    tip: 'Bài hát ru lời mới của Gấu Mây. Gõ nhẹ đầu ngón tay lên chăn như tiếng mưa "tí tách".'
  },
  /* ---------- GIAI ĐIỆU THẾ GIỚI (giai điệu cổ, lời Việt mới của Gấu Mây) ---------- */
  {
    id: 'ngoi-sao-nho',
    title: 'Ngôi sao nhỏ lấp lánh',
    kind: 'thegioi',
    emoji: '✨',
    tempo: 96,
    credit: 'Giai điệu "Twinkle Twinkle Little Star" (dân ca Pháp) · Lời Việt: Gấu Mây',
    lyrics: [
      'Ngôi sao nhỏ lấp la lấp lánh',
      'Bé ngước nhìn sao trên trời xanh',
      'Như viên kim cương sáng long lanh',
      'Treo cao giữa đêm thật yên lành',
      'Ngôi sao nhỏ lấp la lấp lánh',
      'Ru bé ngủ ngon giấc êm đềm'
    ],
    melody: [
      'C4 C4 G4 G4 A4 A4 G4:2',
      'F4 F4 E4 E4 D4 D4 C4:2',
      'G4 G4 F4 F4 E4 E4 D4:2',
      'G4 G4 F4 F4 E4 E4 D4:2',
      'C4 C4 G4 G4 A4 A4 G4:2',
      'F4 F4 E4 E4 D4 D4 C4:2'
    ],
    tip: 'Xòe hai bàn tay nháy nháy như ngôi sao. Giai điệu này bé sẽ gặp lại khi học bài ABC tiếng Anh.'
  },
  {
    id: 'be-ngu-day-chua',
    title: 'Bé ngủ dậy chưa?',
    kind: 'thegioi',
    emoji: '🔔',
    tempo: 108,
    credit: 'Giai điệu "Frère Jacques" (dân ca Pháp) · Lời Việt: Gấu Mây',
    lyrics: [
      'Bé ngủ dậy chưa?',
      'Bé ngủ dậy chưa?',
      'Sáng rồi nè',
      'Sáng rồi nè',
      'Ông mặt trời đã thức giấc',
      'Chim non hót vang líu lo',
      'Tinh tang tình',
      'Tinh tang tình'
    ],
    melody: [
      'C4 D4 E4 C4:2',
      'C4 D4 E4 C4:2',
      'E4 F4 G4:2',
      'E4 F4 G4:2',
      'G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4:2',
      'G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4:2',
      'C4 G3 C4:2',
      'C4 G3 C4:2'
    ],
    tip: 'Hát được kiểu "đuổi nhau": ba hát trước, mẹ bắt đầu khi ba hát tới câu thứ ba. Đến "tinh tang tình" thì lắc lư như chuông.'
  },
  {
    id: 'cheo-thuyen',
    title: 'Chèo chèo chèo thuyền',
    kind: 'thegioi',
    emoji: '🚣',
    tempo: 96,
    credit: 'Giai điệu "Row, Row, Row Your Boat" (Mỹ, thế kỷ 19) · Lời Việt: Gấu Mây',
    lyrics: ['Chèo chèo chèo thuyền đi', 'Nhẹ nhàng trên dòng sông', 'Lắc lư lắc lư lắc lư lắc lư lắc lư lắc lư', 'Thuyền về đến bến rồi'],
    melody: [
      'C4 C4 C4:0.75 D4:0.25 E4:2',
      'E4:0.75 D4:0.25 E4:0.75 F4:0.25 G4:2',
      'C5:0.34 C5:0.33 C5:0.33 G4:0.34 G4:0.33 G4:0.33 E4:0.34 E4:0.33 E4:0.33 C4:0.34 C4:0.33 C4:0.33',
      'G4:0.75 F4:0.25 E4:0.75 D4:0.25 C4:2'
    ],
    tip: 'Ngồi đối diện, nắm tay bé kéo qua kéo lại như chèo thuyền; đến "lắc lư" thì cùng nghiêng người sang hai bên.'
  },
  {
    id: 'trang-trai',
    title: 'Trang trại vui vẻ',
    kind: 'thegioi',
    emoji: '🐄',
    tempo: 112,
    credit: 'Giai điệu "Old MacDonald Had a Farm" (dân ca Mỹ) · Lời Việt: Gấu Mây',
    lyrics: [
      'Ông có một trang trại xinh xinh',
      'Ê i ê i ô',
      'Và trong trại có một chú bò con',
      'Ê i ê i ô',
      'Ụm bò đây, ụm bò đó',
      'Ụm bò ụm bò khắp nơi ụm bò',
      'Ông có một trang trại xinh xinh',
      'Ê i ê i ô',
      'Và trong trại có một chú vịt con',
      'Ê i ê i ô',
      'Cạp cạp đây, cạp cạp đó',
      'Cạp cạp cạp cạp khắp nơi cạp cạp',
      'Ông có một trang trại xinh xinh',
      'Ê i ê i ô'
    ],
    melody: [
      'C4 C4 C4 G3 A3 A3 G3:2',
      'E4 E4 D4 D4 C4:2',
      'G3 C4 C4 C4 G3 A3 A3 G3:2',
      'E4 E4 D4 D4 C4:2',
      'G3:0.5 G3:0.5 C4 G3:0.5 G3:0.5 C4:2',
      'C4:0.5 C4:0.5 C4 C4:0.5 C4:0.5 C4 C4 C4:2',
      'C4 C4 C4 G3 A3 A3 G3:2',
      'E4 E4 D4 D4 C4:2',
      'G3 C4 C4 C4 G3 A3 A3 G3:2',
      'E4 E4 D4 D4 C4:2',
      'G3:0.5 G3:0.5 C4 G3:0.5 G3:0.5 C4:2',
      'C4:0.5 C4:0.5 C4 C4:0.5 C4:0.5 C4 C4 C4:2',
      'C4 C4 C4 G3 A3 A3 G3:2',
      'E4 E4 D4 D4 C4:2'
    ],
    tip: 'Dừng trước tiếng kêu ("Và trong trại có một chú…") để bé đoán con vật. Có thể tự thêm gà "ò ó o", heo "ụt ịt".'
  },
  {
    id: 'cuu-con',
    title: 'Bé có chú cừu con',
    kind: 'thegioi',
    emoji: '🐑',
    tempo: 104,
    credit: 'Giai điệu "Mary Had a Little Lamb" (Mỹ, thế kỷ 19) · Lời Việt: Gấu Mây',
    lyrics: ['Bé nhà mình có chú cừu con', 'Cừu con xinh', 'Lông trắng tinh', 'Bé đi đâu là cừu cũng đi theo', 'Be be be be be'],
    melody: ['E4 D4 C4 D4 E4 E4 E4:2', 'D4 D4 D4:2', 'E4 G4 G4:2', 'E4 D4 C4 D4 E4 E4 E4 E4', 'D4 D4 E4 D4 C4:3'],
    tip: 'Cầm thú bông đi theo bé quanh nhà trong lúc hát. Mời bé kêu "be be" ở câu cuối.'
  },
  {
    id: 'ru-brahms',
    title: 'À ơi bé ngủ đi nào',
    kind: 'hatru',
    emoji: '🎼',
    tempo: 76,
    bedtime: true,
    credit: 'Giai điệu "Bài hát ru" của J. Brahms (Đức, 1868) · Lời Việt: Gấu Mây',
    lyrics: [
      'À ơi bé ngủ đi nào',
      'Ánh trăng vàng đang ru bé ngủ',
      'Gió mát hát khẽ bên hiên nhà',
      'Mẹ luôn ở đây ngay bên con',
      'Ngủ ngoan nhé bé yêu ơi',
      'Sao lấp lánh trên trời xanh thẳm',
      'Mai thức dậy mình cùng vui chơi',
      'Mẹ thương con mẹ thương con nhiều'
    ],
    melody: [
      'E4 E4 G4:2 E4 E4 G4:2',
      'E4 G4 C5 B4:2 A4 A4 G4:2',
      'D4 E4 F4 D4:2 D4 E4 F4:2',
      'D4 F4 B4 A4 G4 B4 C5:3',
      'E4 E4 G4:2 E4 E4 G4:2',
      'E4 G4 C5 B4:2 A4 A4 G4:2',
      'D4 E4 F4 D4:2 D4 E4 F4:2',
      'D4 F4 B4 A4 G4 B4 C5:3'
    ],
    tip: 'Giai điệu ru nổi tiếng nhất thế giới. Bật "Lặp lại", giảm đèn và đung đưa bé thật chậm.'
  }
];

export const SONG_KIND_LABELS = {
  dongdao: 'Đồng dao',
  gaumay: 'Bài hát Gấu Mây',
  thegioi: 'Giai điệu thế giới',
  custom: 'Bài Ba Mẹ tự thêm',
  hatru: 'Hát ru'
};

/* ---------- Giai điệu theo dấu thanh ---------- */

// Âm giai ngũ cung Đô (C D E G A) — luôn êm tai, không có nốt nghịch
const NOTE_FREQ = {
  G3: 196.0,
  A3: 220.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33
};

export const KNOWN_NOTES = Object.keys(NOTE_FREQ);

/** Nhận biết thanh điệu của một tiếng: ngang, huyen, sac, hoi, nga, nang */
export function detectTone(syllable) {
  const nfd = String(syllable || '').normalize('NFD');
  if (nfd.includes('́')) return 'sac';
  if (nfd.includes('̀')) return 'huyen';
  if (nfd.includes('̉')) return 'hoi';
  if (nfd.includes('̃')) return 'nga';
  if (nfd.includes('̣')) return 'nang';
  return 'ngang';
}

// Âm giai ngũ cung từ thấp tới cao — giai điệu tự tạo chỉ đi trên các nốt này nên luôn êm tai
const PENTA = ['G3', 'A3', 'C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5'];

// Vùng cao độ "muốn tới" của từng thanh (vị trí trong PENTA): sắc/ngã cao, huyền/nặng thấp
const TONE_TARGET = { ngang: 5, huyen: 3, sac: 6, hoi: 4, nga: 7, nang: 2 };

const INTERJECTIONS = new Set(['à', 'ơi', 'ầu', 'ạ', 'ơ', 'ời', 'hời', 'ru']);

function splitSyllables(line) {
  return String(line || '')
    .split(/\s+/)
    .filter((s) => /\p{L}/u.test(s));
}

function bare(syllable) {
  return syllable.toLowerCase().replace(/[^\p{L}]/gu, '');
}

export function isLullabySong(song) {
  return Boolean(song && (song.kind === 'hatru' || song.mood === 'ru'));
}

/**
 * Tạo giai điệu cho một câu theo dấu thanh:
 * - mỗi bước chỉ đi tối đa 2 nốt ngũ cung về phía "vùng" của thanh (không nhảy quãng xa),
 * - không lặp một nốt quá 2 lần liền,
 * - tiếng cuối câu nghỉ về nốt vững (Đô/Mi/Son), câu cuối bài về Đô cho tròn bài.
 * @param {string} line
 * @param {{ prevIndex?: number|null, isLastLine?: boolean, lullaby?: boolean }} [opts]
 * @returns {{ text: string, note: string, freq: number, beats: number, index: number }[]}
 */
export function melodyForLine(line, { prevIndex = null, isLastLine = false, lullaby = false } = {}) {
  const syllables = splitSyllables(line);
  const n = syllables.length;

  // Câu "À ơi", "Ầu ơ"… → tiếng ngân thả dần xuống như lời ru
  if (n > 0 && n <= 4 && syllables.every((s) => INTERJECTIONS.has(bare(s)))) {
    const path = [6, 5, 4, 5, 4, 2];
    return syllables.map((text, i) => {
      const index = i === n - 1 ? (isLastLine ? 2 : 4) : path[i % path.length];
      return { text, note: PENTA[index], freq: NOTE_FREQ[PENTA[index]], beats: i === n - 1 ? 3 : 2, index };
    });
  }

  let prev = prevIndex;
  let prev2 = null;
  return syllables.map((text, i) => {
    const target = TONE_TARGET[detectTone(text)];
    let index;
    if (prev === null) {
      index = Math.min(6, Math.max(2, target));
    } else {
      const step = Math.max(-2, Math.min(2, target - prev));
      index = prev + step;
      if (step === 0 && prev2 === prev) index = prev + (prev >= 5 ? -1 : 1);
    }
    index = Math.max(1, Math.min(8, index));

    const last = i === n - 1;
    if (last) {
      const homes = isLastLine ? [2, 7] : [2, 4, 5];
      index = homes.reduce((best, h) => (Math.abs(h - index) < Math.abs(best - index) ? h : best), homes[0]);
    }
    prev2 = prev;
    prev = index;

    let beats = 1;
    if (lullaby) beats = last ? 3 : i % 2 === 1 ? 1.5 : 1;
    else if (last) beats = 2;
    return { text, note: PENTA[index], freq: NOTE_FREQ[PENTA[index]], beats, index };
  });
}

/** Giai điệu cả bài (mỗi câu nối tiếp câu trước cho liền mạch). Bài có giai điệu gốc thì dùng đúng nốt gốc. */
const songMelodyCache = new Map();

export function melodyForSong(song) {
  const key = `${song.id}|${song.lyrics.join('/')}|${song.mood || ''}`;
  if (songMelodyCache.has(key)) return songMelodyCache.get(key);
  const lullaby = isLullabySong(song);
  let prevIndex = null;
  const lines = song.lyrics.map((line, li) => {
    const auto = melodyForLine(line, { prevIndex, isLastLine: li === song.lyrics.length - 1, lullaby });
    if (auto.length) prevIndex = auto[auto.length - 1].index;
    if (!song.melody || !song.melody[li]) return auto;
    const tokens = song.melody[li].trim().split(/\s+/);
    return auto.map((syl, i) => {
      const [note, beats] = (tokens[i] || 'C4').split(':');
      return { text: syl.text, note, freq: NOTE_FREQ[note] || NOTE_FREQ.C4, beats: beats ? Number(beats) : 1 };
    });
  });
  songMelodyCache.set(key, lines);
  return lines;
}

export function melodyForSongLine(song, li) {
  return melodyForSong(song)[li] || [];
}

export function getSongById(id, customSongs = []) {
  return customSongs.find((s) => s.id === id) || SONGS.find((s) => s.id === id) || null;
}

/* ---------- Bài Ba Mẹ tự thêm (lưu trên máy) ---------- */

export const CUSTOM_SONG_LIMITS = { title: 60, lines: 40, lineLength: 80 };

/**
 * Chuẩn hóa bài Ba Mẹ nhập: mỗi dòng một câu, bỏ dòng trống.
 * @returns {{ song?: object, error?: string }}
 */
export function buildCustomSong({ id, title, lyricsText, mood = 'vui' }) {
  const cleanTitle = String(title || '').replace(/\s+/g, ' ').trim().slice(0, CUSTOM_SONG_LIMITS.title);
  const lyrics = String(lyricsText || '')
    .split(/\r?\n/)
    .map((l) => l.replace(/\s+/g, ' ').trim().slice(0, CUSTOM_SONG_LIMITS.lineLength))
    .filter((l) => /\p{L}/u.test(l))
    .slice(0, CUSTOM_SONG_LIMITS.lines);
  if (!cleanTitle) return { error: 'Ba Mẹ nhập tên bài hát nhé.' };
  if (!lyrics.length) return { error: 'Ba Mẹ nhập lời bài hát, mỗi câu một dòng nhé.' };
  const isLullaby = mood === 'ru';
  return {
    song: {
      id: id || `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle,
      kind: 'custom',
      mood: isLullaby ? 'ru' : 'vui',
      emoji: isLullaby ? '🌙' : '💛',
      tempo: isLullaby ? 68 : 104,
      bedtime: isLullaby,
      credit: 'Bài Ba Mẹ tự thêm · chỉ lưu trên máy này',
      lyrics,
      tip: 'Hộp nhạc chơi giai điệu tự tạo theo dấu thanh, có thể khác giai điệu thật của bài. Ba Mẹ bấm "Thu giọng hát" để bé nghe đúng bài nhé.'
    }
  };
}
