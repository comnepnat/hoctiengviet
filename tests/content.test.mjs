import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VOCABULARY, QUIZ_VOCABULARY, CATEGORIES } from '../js/data/curriculum.js';
import { FAIRY_TALES } from '../js/data/fairytales.js';
import { FAIRY_TALES_SHORT } from '../js/data/fairytalesShort.js';
import { DAILY_STORIES } from '../js/data/stories.js';
import { ART_MAP, getIllustration } from '../js/illustrations/art.js';
import { applyDialect, localizeText } from '../js/services/dialect.js';
import { SONGS, SONG_FILTERS, melodyForLine, melodyForSong, detectTone, KNOWN_NOTES, buildCustomSong, getSongById } from '../js/data/songs.js';

const words = (s) => s.trim().split(/\s+/).length;
const VALID_SFX = ['bell', 'bird', 'bounce', 'car', 'cat', 'celebrate', 'chime', 'clap', 'cow', 'crunch', 'dog', 'drum', 'duck', 'guitar', 'gulp', 'horse', 'hug', 'knock', 'lullaby', 'magic', 'page', 'pig', 'plane', 'rain', 'rooster', 'sparkle', 'splash', 'tap', 'train', 'warm', 'water', 'wind'];

test('có ít nhất 50 từ, id không trùng, mỗi từ thuộc một chủ đề có thật', () => {
  assert.ok(VOCABULARY.length >= 50);
  assert.equal(new Set(VOCABULARY.map((v) => v.id)).size, VOCABULARY.length);
  const cats = new Set(CATEGORIES.map((c) => c.id));
  for (const v of VOCABULARY) assert.ok(cats.has(v.category), v.id);
});

test('mỗi từ có đủ câu mẫu 3 giai đoạn, độ dài hợp tuổi và âm thanh hợp lệ', () => {
  for (const v of VOCABULARY) {
    for (const st of ['18-24', '24-30', '30-36']) assert.ok(v.phrases[st] && v.quizPrompt[st], `${v.id} ${st}`);
    assert.ok(words(v.phrases['18-24']) <= 5, `${v.id}: ${v.phrases['18-24']}`);
    assert.ok(words(v.phrases['24-30']) <= 5, `${v.id}: ${v.phrases['24-30']}`);
    assert.ok(words(v.phrases['30-36']) <= 7, `${v.id}: ${v.phrases['30-36']}`);
    assert.ok(VALID_SFX.includes(v.sfx), `${v.id} sfx ${v.sfx}`);
    assert.ok(v.parentCue, v.id);
  }
});

test('mỗi từ đều có hình minh họa (vẽ tay hoặc biểu tượng)', () => {
  for (const v of VOCABULARY) {
    assert.ok(ART_MAP[v.id] || v.emoji || v.swatch || v.count, v.id);
    assert.ok(v.id === 'meo' || getIllustration(v.id) !== ART_MAP.meo, `${v.id} đang dùng hình thay thế`);
  }
});

test('trò chơi Nghe & Tìm bỏ các từ trừu tượng', () => {
  assert.ok(!QUIZ_VOCABULARY.some((v) => v.category === 'social'));
  assert.ok(QUIZ_VOCABULARY.length >= 40);
});

test('bản kể ngắn có đủ trang cho mọi truyện, câu ngắn', () => {
  for (const f of FAIRY_TALES) {
    const sh = FAIRY_TALES_SHORT[f.id];
    assert.ok(sh, f.id);
    assert.equal(sh.length, f.pages.length, f.id);
    for (const page of sh) {
      assert.ok(page.length >= 2 && page.length <= 3, f.id);
      for (const s of page) assert.ok(words(s) <= 8, `${f.id}: ${s}`);
    }
  }
});

test('đổi từ vùng miền đúng và không đổi nhầm nghĩa', () => {
  assert.equal(localizeText('Quả bóng lăn tròn', 'nam'), 'Trái banh lăn tròn');
  assert.equal(localizeText('Bé đá bóng', 'nam'), 'Bé đá banh');
  assert.equal(localizeText('Rừng tre xanh bát ngát', 'nam'), 'Rừng tre xanh bát ngát');
  assert.equal(localizeText('Quả nhiên trời mưa', 'nam'), 'Quả nhiên trời mưa');
  assert.equal(localizeText('Chú soi bóng xuống hồ', 'nam'), 'Chú soi bóng xuống hồ');
  assert.equal(localizeText('Bát cơm và cốc sữa', 'nam'), 'Chén cơm và ly sữa');
  assert.equal(localizeText('Con heo kêu ụt ịt', 'bac'), 'Con lợn kêu ụt ịt');
  assert.equal(localizeText('Ly sữa và trái tim', 'bac'), 'Cốc sữa và trái tim');
  assert.equal(localizeText('Ba chú heo con', 'bac'), 'Ba chú lợn con');
  assert.equal(localizeText('Con chào ba ạ', 'bac', { father: true }), 'Con chào bố ạ');
  assert.equal(localizeText('Một, hai, ba', 'bac', { father: true }), 'Một, hai, ba');
});

test('từ mở rộng đổi đúng theo miền Nam, không đụng "tất cả", "ô tô"', () => {
  const nam = (t) => localizeText(t, 'nam', { vocab: true });
  assert.equal(nam('Trời lạnh, con đi tất.'), 'Trời lạnh, con mang vớ.');
  assert.equal(nam('Tất cả đi thôi'), 'Tất cả đi thôi');
  assert.equal(nam('Bé đội mũ'), 'Bé đội nón');
  assert.equal(nam('Con tự xúc bằng thìa.'), 'Con tự xúc bằng muỗng.');
  assert.equal(nam('Cái ô đâu nào?'), 'Cây dù đâu nào?');
  assert.equal(nam('Xe ô tô đâu rồi'), 'Xe ô tô đâu rồi');
  assert.equal(nam('Xe... ô... tô'), 'Xe... ô... tô');
  assert.equal(localizeText('Tất cả mọi người đội mũ', 'nam'), 'Tất cả mọi người đội mũ');
});

test('miền Bắc: "ba" là cha thì đổi thành "bố", là số 3 hoặc ba lô thì giữ', () => {
  applyDialect('bac');
  const word = (id) => VOCABULARY.find((v) => v.id === id);
  assert.equal(word('ba').word, 'Bố');
  assert.equal(word('so3').word, 'Số ba');
  assert.equal(word('so3').phrases['24-30'], 'Ba ngôi sao.');
  assert.equal(word('balo').word, 'Ba lô');
  assert.equal(word('balo').phrases['30-36'], 'Con đeo ba lô đi học.');
  applyDialect('goc');
});

test('đổi vùng miền rồi chọn lại "Giữ nguyên" thì dữ liệu về như cũ', () => {
  const snap = () => JSON.stringify([VOCABULARY, FAIRY_TALES, DAILY_STORIES, FAIRY_TALES_SHORT]);
  const before = snap();
  applyDialect('bac');
  assert.equal(VOCABULARY.find((v) => v.id === 'ba').word, 'Bố');
  applyDialect('nam');
  assert.notEqual(snap(), before);
  applyDialect('goc');
  assert.equal(snap(), before);
});

test('truyện cổ tích: id không trùng, đủ trang, đủ gợi ý 3 giai đoạn, âm thanh hợp lệ', () => {
  assert.equal(new Set(FAIRY_TALES.map((f) => f.id)).size, FAIRY_TALES.length);
  assert.ok(FAIRY_TALES.length >= 22);
  for (const f of FAIRY_TALES) {
    assert.ok(f.image && f.title && f.ending && f.ending.questions.length, f.id);
    for (const pg of f.pages) {
      assert.ok(pg.paragraphs.length >= 2, f.id);
      assert.ok(VALID_SFX.includes(pg.sfx), `${f.id} sfx ${pg.sfx}`);
      for (const st of ['18-24', '24-30', '30-36']) assert.ok(pg.parentPrompt[st], `${f.id} ${st}`);
    }
  }
});

test('bài hát: id không trùng, đúng loại, có lời và gợi ý chơi cùng bé', () => {
  assert.equal(new Set(SONGS.map((s) => s.id)).size, SONGS.length);
  const kinds = new Set(SONG_FILTERS.map((f) => f.id));
  for (const s of SONGS) {
    assert.ok(kinds.has(s.kind) && s.kind !== 'all' && s.kind !== 'custom', s.id);
    assert.ok(s.lyrics.length >= 2 && s.tip && s.tempo > 40, s.id);
  }
});

test('giai điệu đi theo dấu thanh, mỗi tiếng một nốt, tiếng cuối ngân dài', () => {
  assert.equal(detectTone('mèo'), 'huyen');
  assert.equal(detectTone('khỏe'), 'hoi');
  assert.equal(detectTone('xẻ'), 'hoi');
  assert.equal(detectTone('mẹ'), 'nang');
  assert.equal(detectTone('tí'), 'sac');
  assert.equal(detectTone('ngã'), 'nga');
  assert.equal(detectTone('cưa'), 'ngang');
  const m = melodyForLine('Kéo cưa lừa xẻ');
  assert.deepEqual(m.map((n) => n.text), ['Kéo', 'cưa', 'lừa', 'xẻ']);
  assert.deepEqual(m.map((n) => n.beats), [1, 1, 1, 2]);
  assert.ok(m.every((n) => n.freq > 190 && n.freq < 600));
});

test('giai điệu tự tạo đi mượt: không nhảy quá 2 nốt, câu kết về nốt vững, bài kết về Đô', () => {
  for (const song of SONGS.filter((s) => !s.melody)) {
    const lines = melodyForSong(song);
    const flat = lines.flat();
    assert.equal(flat.length, song.lyrics.map((l) => melodyForLine(l).length).reduce((a, b) => a + b, 0), song.id);
    lines.forEach((notes, li) => {
      const last = notes[notes.length - 1];
      assert.ok(['C4', 'E4', 'G4', 'C5'].includes(last.note), `${song.id} câu ${li + 1} kết ở ${last.note}`);
      for (let i = 1; i < notes.length; i++) {
        if (i === notes.length - 1) continue; // nốt kết câu được phép về nốt vững
        assert.ok(Math.abs(notes[i].index - notes[i - 1].index) <= 2, `${song.id} câu ${li + 1} nhảy xa`);
      }
    });
    assert.ok(['C4', 'C5'].includes(flat[flat.length - 1].note), `${song.id} kết bài ở ${flat[flat.length - 1].note}`);
  }
});

test('bài có giai điệu gốc: mỗi tiếng đúng một nốt, nốt hợp lệ, có ghi nguồn giai điệu', () => {
  const withMelody = SONGS.filter((s) => s.melody);
  assert.ok(withMelody.length >= 6);
  for (const s of withMelody) {
    assert.ok(s.credit, s.id);
    assert.equal(s.melody.length, s.lyrics.length, s.id);
    s.lyrics.forEach((line, i) => {
      const tokens = s.melody[i].trim().split(/\s+/);
      assert.equal(tokens.length, melodyForLine(line).length, `${s.id} câu ${i + 1}: "${line}"`);
      for (const t of tokens) {
        const [note, beats] = t.split(':');
        assert.ok(KNOWN_NOTES.includes(note), `${s.id}: ${t}`);
        if (beats) assert.ok(Number(beats) > 0, `${s.id}: ${t}`);
      }
    });
  }
});

test('Ba Mẹ tự thêm bài: tách dòng, bỏ dòng trống, báo thiếu tên/lời, tìm được theo id', () => {
  const { song } = buildCustomSong({ title: '  Bài của bé  ', lyricsText: 'Câu một\r\n\n   \nCâu   hai\n...', mood: 'ru' });
  assert.equal(song.title, 'Bài của bé');
  assert.deepEqual(song.lyrics, ['Câu một', 'Câu hai']);
  assert.equal(song.kind, 'custom');
  assert.equal(song.mood, 'ru');
  assert.ok(song.id.startsWith('custom-'));
  assert.equal(getSongById(song.id, [song]), song);
  assert.equal(buildCustomSong({ id: 'custom-x', title: 'A', lyricsText: 'b' }).song.id, 'custom-x');
  assert.ok(buildCustomSong({ title: '', lyricsText: 'abc' }).error);
  assert.ok(buildCustomSong({ title: 'Tên', lyricsText: ' \n ' }).error);
  const many = Array.from({ length: 60 }, (_, i) => `Câu ${i}`).join('\n');
  assert.equal(buildCustomSong({ title: 'Dài', lyricsText: many }).song.lyrics.length, 40);
});
