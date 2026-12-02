/**
 * Bài hát thiếu nhi — Đồng dao, Hát ru & Bài hát Gấu Mây
 *
 * - Đồng dao & ca dao hát ru: lời dân gian truyền miệng.
 * - "Bài hát Gấu Mây": lời mới viết riêng cho app (sinh hoạt hằng ngày, câu 4–5 tiếng cho bé dễ hát theo).
 *
 * Giai điệu hộp nhạc được tạo tự động theo dấu thanh của từng tiếng (giống cách đồng dao, hát ru
 * Việt Nam "theo lời": thanh sắc/ngã lên cao, thanh huyền/nặng xuống thấp) trên âm giai ngũ cung,
 * nên bé nghe giai điệu đi cùng lời rất tự nhiên.
 */

export const SONG_FILTERS = [
  { id: 'all', label: 'Tất cả', icon: '🎵' },
  { id: 'dongdao', label: 'Đồng dao', icon: '👐' },
  { id: 'gaumay', label: 'Bài hát Gấu Mây', icon: '🐻' },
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
  }
];

export const SONG_KIND_LABELS = {
  dongdao: 'Đồng dao',
  gaumay: 'Bài hát Gấu Mây',
  hatru: 'Hát ru'
};

/* ---------- Giai điệu theo dấu thanh ---------- */

// Âm giai ngũ cung Đô (C D E G A) — luôn êm tai, không có nốt nghịch
const NOTE_FREQ = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  G4: 392.0,
  A4: 440.0,
  C5: 523.25
};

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

const TONE_NOTE = {
  ngang: 'G4',
  huyen: 'D4',
  sac: 'A4',
  hoi: 'E4',
  nga: 'C5',
  nang: 'C4'
};

/**
 * Tạo giai điệu cho một câu hát: mỗi tiếng một nốt (theo dấu thanh), tiếng cuối câu ngân dài 2 phách.
 * @returns {{ text: string, note: string, freq: number, beats: number }[]}
 */
export function melodyForLine(line) {
  const syllables = String(line || '')
    .split(/\s+/)
    .filter((s) => /\p{L}/u.test(s));
  return syllables.map((text, i) => {
    const note = TONE_NOTE[detectTone(text)];
    return { text, note, freq: NOTE_FREQ[note], beats: i === syllables.length - 1 ? 2 : 1 };
  });
}

export function getSongById(id) {
  return SONGS.find((s) => s.id === id) || null;
}
