import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseIntent } from '../js/services/intent.js';

const rng = () => 0; // chọn phần tử đầu tiên để kết quả ổn định

const cases = [
  // [câu nói, type mong đợi, kiểm tra params]
  ['Kể chuyện Cây Khế', 'fairytale', (p) => p.storyId === 'cay-khe' && p.autoPlay],
  ['ke chuyen cay khe', 'fairytale', (p) => p.storyId === 'cay-khe'],
  ['Gấu ơi kể chuyện Tấm Cám đi', 'fairytale', (p) => p.storyId === 'tam-cam'],
  ['kể chuyện ba chú heo con', 'fairytale', (p) => p.storyId === 'ba-chu-heo-con'],
  ['kể chuyện con vịt', 'fairytale', (p) => p.storyId === 'vit-con-thien-nga'],
  ['Bạch Tuyết và bảy chú lùn', 'fairytale', (p) => p.storyId === 'bach-tuyet-bay-chu-lun'],
  ['Kể một truyện trước khi ngủ', 'fairytale', (p, all) => all.find((s) => s.id === p.storyId).bedtimeFriendly],
  ['kể truyện cổ tích thế giới', 'fairytale', (p, all) => all.find((s) => s.id === p.storyId).origin === 'world'],
  ['truyện cổ tích việt nam', 'fairytale-list', (p) => p.filter === 'vietnam'],
  ['Con mèo kêu thế nào?', 'vocab', (p) => p.vocabId === 'meo'],
  ['con gì kêu gâu gâu', 'vocab', (p) => p.vocabId === 'cho'],
  ['con gi keu gau gau', 'vocab', (p) => p.vocabId === 'cho'],
  ['con heo', 'vocab', (p) => p.vocabId === 'heo'],
  ['bà', 'vocab', (p) => p.vocabId === 'ongba'],
  ['ba', 'vocab', (p) => p.vocabId === 'ba'],
  ['mẹ ơi', 'vocab', (p) => p.vocabId === 'me'],
  ['nói chậm từ máy bay', 'vocab', (p) => p.vocabId === 'maybay' && p.slow],
  ['chào ông mặt trời', 'vocab', (p) => p.vocabId === 'mattroi'],
  ['Cho bé xem các con vật', 'cards', (p) => p.categoryId === 'animals'],
  ['do choi', 'cards', (p) => p.categoryId === 'toys'],
  ['Chơi trò chơi', 'listen'],
  ['Xem tranh đi công viên', 'scene', (p) => p.storyId === 'park'],
  ['giờ ăn', 'scene', (p) => p.storyId === 'mealtime'],
  ['hẹn giờ 10 phút', 'parents'],
  ['đổi độ tuổi sang 30 tháng', 'parents'],
  ['dừng lại', 'stop'],
  ['xin chào', 'greet'],
  ['cảm ơn gấu', 'thanks'],
  ['nói: con yêu mẹ nhiều lắm', 'say', (p) => p.text === 'con yêu mẹ nhiều lắm'],
  ['Gấu ơi đọc "chúc bé ngủ ngon"', 'say', (p) => p.text === 'chúc bé ngủ ngon'],
  ['đánh răng', 'vocab', (p) => p.vocabId === 'danhrang'],
  ['ú òa', 'vocab', (p) => p.vocabId === 'uoa'],
  ['tập nói cho con', 'vocab', (p) => p.vocabId === 'chocon'],
  ['bé ăn nữa', 'vocab', (p) => p.vocabId === 'an' || p.vocabId === 'nua'],
  ['học từ giao tiếp', 'cards', (p) => p.categoryId === 'social'],
  ['bé làm gì', 'cards', (p) => p.categoryId === 'actions'],
  ['đi ngủ', 'scene', (p) => p.storyId === 'bedtime'],
  ['hát bài kéo cưa lừa xẻ', 'song', (p) => p.songId === 'keo-cua-lua-xe' && p.autoPlay],
  ['nu na nu nống', 'song', (p) => p.songId === 'nu-na-nu-nong'],
  ['hat bai con voi', 'song', (p) => p.songId === 'con-voi-con-voi'],
  ['con mèo mà trèo cây cau', 'song', (p) => p.songId === 'meo-treo-cay-cau'],
  ['hát ru bé ngủ', 'song', (p) => p.songId === 'vi-dau'],
  ['nghe đồng dao', 'song-list', (p) => p.filter === 'dongdao'],
  ['bài hát', 'song-list'],
  ['hát một bài', 'song'],
  ['kể chuyện trước khi ngủ', 'fairytale'],
  ['kể chuyện cóc kiện trời', 'fairytale', (p) => p.storyId === 'coc-kien-troi'],
  ['kể chuyện Tích Chu', 'fairytale', (p) => p.storyId === 'tich-chu'],
  ['sự tích hồ gươm', 'fairytale', (p) => p.storyId === 'su-tich-ho-guom'],
  ['kể truyện sư tử và chuột', 'fairytale', (p) => p.storyId === 'su-tu-va-chuot'],
  ['cô bé tóc vàng và ba chú gấu', 'fairytale', (p) => p.storyId === 'toc-vang-ba-chu-gau'],
  ['kể chuyện gà mái đỏ', 'fairytale', (p) => p.storyId === 'ga-mai-do'],
  ['hát bài công cha như núi thái sơn', 'song', (p) => p.songId === 'cong-cha'],
  ['ru em em ngủ cho muồi', 'song', (p) => p.songId === 'ru-em-cho-muoi'],
  ['hát ru gió đưa gió đẩy', 'song', (p) => p.songId === 'gio-dua-gio-day'],
  ['hát bài ngôi sao nhỏ', 'song', (p) => p.songId === 'ngoi-sao-nho'],
  ['hát bài trang trại', 'song', (p) => p.songId === 'trang-trai'],
  ['màu đỏ', 'vocab', (p) => p.vocabId === 'maudo'],
  ['mau xanh la', 'vocab', (p) => p.vocabId === 'mauxanhla'],
  ['học màu sắc', 'cards', (p) => p.categoryId === 'colors'],
  ['tập đếm', 'cards', (p) => p.categoryId === 'numbers'],
  ['cho bé xem quần áo', 'cards', (p) => p.categoryId === 'clothes'],
  ['đồ trong nhà', 'cards', (p) => p.categoryId === 'home'],
  ['cảm xúc', 'cards', (p) => p.categoryId === 'feelings'],
  ['cái gì kêu tích tắc', 'vocab', (p) => p.vocabId === 'dongho'],
  ['cây dù', 'vocab', (p) => p.vocabId === 'caio'],
  ['quyển sách', 'vocab', (p) => p.vocabId === 'sach'],
  ['buồn ngủ', 'vocab', (p) => p.vocabId === 'ngu'],
  ['ô tô', 'vocab', (p) => p.vocabId === 'oto'],
  ['asdfgh', 'unknown'],
  ['', 'help']
];

const { FAIRY_TALES } = await import('../js/data/fairytales.js');

for (const [text, type, check] of cases) {
  test(`"${text}" → ${type}`, () => {
    const r = parseIntent(text, { rng });
    assert.equal(r.type, type, `got ${JSON.stringify(r)}`);
    assert.ok(r.reply && r.reply.length > 0);
    if (check) assert.ok(check(r.params || {}, FAIRY_TALES), `params ${JSON.stringify(r.params)}`);
  });
}

test('bài Ba Mẹ tự thêm được gọi bằng tên', () => {
  const extraSongs = [{ id: 'custom-abc', title: 'Một con vịt', kind: 'custom', lyrics: ['câu một'] }];
  const r = parseIntent('hát bài một con vịt', { rng, extraSongs });
  assert.equal(r.type, 'song');
  assert.equal(r.params.songId, 'custom-abc');
  assert.equal(parseIntent('hát bài một con vịt', { rng }).params?.songId === 'custom-abc', false);
});
