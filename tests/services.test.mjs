import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { matchSpokenWord } from '../js/services/speechMatch.js';
import { addUsage, extendUsage, isTimeUp, refreshUsage, REST_MS } from '../js/services/screenTime.js';
import { canShareRound, nextWordStat, pickRound, practiceWeight } from '../js/services/practice.js';
import { buildBackup, cleanBackupState, mergeBackupState, parseBackup } from '../js/services/backup.js';
import { getVietnameseVoices, hasDeviceVietnameseVoice, pickBestVietnameseVoice } from '../js/services/audio.js';
import { QUIZ_VOCABULARY } from '../js/data/curriculum.js';

const DAY = 24 * 60 * 60 * 1000;
const word = (id) => QUIZ_VOCABULARY.find((v) => v.id === id);

/* ---------- Chấm lời bé nói ---------- */
test('nói đúng từ phải đúng cả dấu thanh; lệch dấu thì tính là gần giống', () => {
  const say = (transcript, w, sound) => matchSpokenWord({ word: w, sound, transcript });
  assert.equal(say('mèo', 'Mèo', 'Meo meo!'), 'word');
  assert.equal(say('con mèo kìa', 'Mèo', 'Meo meo!'), 'word');
  assert.equal(say('meo meo', 'Mèo', 'Meo meo!'), 'sound');
  assert.equal(say('bó', 'Bò sữa', 'Ùm bò!'), 'near');
  assert.equal(say('bò', 'Bò sữa', 'Ùm bò!'), 'word');
  assert.equal(say('gà', 'Gà trống', 'Ò ó o!'), 'word');
  assert.equal(say('ông ơi', 'Mèo', 'Meo meo!'), 'none');
  assert.equal(say('', 'Mèo', 'Meo meo!'), 'none');
});

test('chữ đệm đứng riêng không tính, nhưng từ gốc là chữ đệm thì vẫn nhận', () => {
  assert.equal(matchSpokenWord({ word: 'Cho con', transcript: 'con' }), 'none');
  assert.equal(matchSpokenWord({ word: 'Cho con', transcript: 'cho con' }), 'word');
  assert.equal(matchSpokenWord({ word: 'Cái mũi', transcript: 'cái' }), 'none');
  assert.equal(matchSpokenWord({ word: 'Đi', transcript: 'đi' }), 'word');
});

test('hai kiểu đặt dấu "hòa" / "hoà" là một, và không khớp giữa chừng từ khác', () => {
  assert.equal(matchSpokenWord({ word: 'Tàu hỏa', transcript: 'tàu hoả' }), 'word');
  assert.equal(matchSpokenWord({ word: 'Ăn', transcript: 'khăn' }), 'none');
});

/* ---------- Hẹn giờ ---------- */
test('hẹn giờ: cộng dồn, nhớ qua lần tải lại, nghỉ đủ 30 phút thì tính lại', () => {
  let u = { usedMs: 0, lastActiveAt: 0 };
  for (let i = 1; i <= 600; i++) u = addUsage(u, 1e12 + i * 1000, 1000);
  assert.ok(isTimeUp(u, 10));
  assert.ok(!isTimeUp(u, 15));
  assert.ok(!isTimeUp(u, 0));
  assert.deepEqual(refreshUsage(u, u.lastActiveAt + 60_000), u);
  assert.equal(refreshUsage(u, u.lastActiveAt + REST_MS).usedMs, 0);
  assert.equal(refreshUsage(null, 5).usedMs, 0);
  assert.equal(refreshUsage({ usedMs: 'x' }, 5).usedMs, 0);
});

test('hẹn giờ: máy ngủ một giấc không bị tính là chơi, gia hạn được đúng 5 phút', () => {
  assert.ok(addUsage({ usedMs: 0, lastActiveAt: 1 }, 9e6, 9e6).usedMs <= 3000);
  const ext = extendUsage(15, 1e12);
  assert.equal(15 * 60_000 - ext.usedMs, 5 * 60_000);
});

/* ---------- Ôn từ ---------- */
test('ôn từ: từ chưa nói được và từ vừa nhầm được ưu tiên, từ vừa đúng thì nghỉ', () => {
  const now = 1e12;
  const w = (extra) => practiceWeight(word('meo'), { now, ...extra });
  assert.ok(w({}) > w({ spokenWords: ['meo'] }));
  assert.ok(w({ wordStats: { meo: { streak: 0, last: now } } }) > w({}));
  assert.ok(w({ wordStats: { meo: { streak: 1, last: now - 1000 } } }) < w({ spokenWords: ['meo'] }));
  assert.equal(w({ wordStats: { meo: { streak: 1, last: now - 2 * DAY } } }), w({}));
  assert.deepEqual(nextWordStat({ streak: 2, last: 1 }, true, 5), { streak: 3, last: 5 });
  assert.deepEqual(nextWordStat({ streak: 2, last: 1 }, false, 5), { streak: 0, last: 5 });
});

test('câu đố luôn đủ hình, không lặp đáp án liền nhau, không bày hình dễ lẫn', () => {
  for (const [ageStage, count] of [['18-24', 2], ['24-30', 3], ['30-36', 3]]) {
    let last = null;
    const seen = new Set();
    for (let i = 0; i < 3000; i++) {
      const { target, choices } = pickRound({ vocabulary: QUIZ_VOCABULARY, count, state: { ageStage }, lastTargetId: last });
      assert.equal(choices.length, count);
      assert.equal(new Set(choices.map((c) => c.id)).size, count);
      assert.ok(choices.includes(target));
      assert.notEqual(target.id, last);
      for (const c of choices) if (c !== target) assert.ok(canShareRound(target, c), `${target.id} + ${c.id}`);
      if (ageStage === '18-24') assert.ok(!choices.some((c) => ['colors', 'numbers', 'feelings'].includes(c.category)));
      last = target.id;
      seen.add(target.id);
    }
    assert.ok(seen.size > 40, `${ageStage}: ${seen.size} từ`);
  }
  assert.ok(!canShareRound(word('maudo'), word('tao')));
  assert.ok(!canShareRound(word('ghe'), word('ngoi')));
  assert.ok(canShareRound(word('maudo'), word('mauvang')));
});

/* ---------- Sao lưu ---------- */
const SAMPLE = {
  ageStage: '24-30', dialect: 'nam', timerMinutes: 20, echoEnabled: false, speechRate: 0.84,
  voiceProvider: 'google', aiApiKeys: { google: 'AIzaBiMat' }, aiApiKey: 'cu', selectedVoiceURI: 'x',
  spokenWords: ['meo', 'cho'], spokenDates: { meo: '2026-12-01' }, wordStats: { meo: { streak: 2, last: 5 } },
  readFairyTales: ['cay-khe'],
  customSongs: [{ id: 'custom-a1', title: 'Bài của bé', lyrics: ['Câu một', 'Câu hai'], mood: 'ru' }]
};

test('sao lưu rồi khôi phục: giữ nguyên từng byte âm thanh, không bao giờ chứa API Key', async () => {
  const a = new Uint8Array([1, 2, 3, 250]);
  const b = new Uint8Array(5000).fill(7);
  const file = buildBackup(SAMPLE, [
    { key: 'meo', blob: new Blob([a], { type: 'audio/webm;codecs=opus' }) },
    { key: 'songfile_custom-a1', blob: new Blob([b], { type: 'audio/mpeg' }) }
  ]);
  assert.ok(!(await file.text()).includes('AIzaBiMat'));
  const back = await parseBackup(file);
  assert.deepEqual(back.recordings.map((r) => r.key), ['meo', 'songfile_custom-a1']);
  assert.deepEqual(new Uint8Array(await back.recordings[0].blob.arrayBuffer()), a);
  assert.deepEqual(new Uint8Array(await back.recordings[1].blob.arrayBuffer()), b);
  assert.equal(back.recordings[0].blob.type, 'audio/webm;codecs=opus');
  assert.equal(back.state.dialect, 'nam');
  assert.deepEqual(back.state.spokenWords, ['meo', 'cho']);
  assert.deepEqual(back.state.customSongs[0].lyrics, ['Câu một', 'Câu hai']);
  for (const k of ['aiApiKeys', 'aiApiKey', 'voiceProvider', 'selectedVoiceURI']) assert.ok(!(k in back.state), k);
});

test('khôi phục từ chối file lạ, file tải thiếu và file bản mới hơn', async () => {
  await assert.rejects(parseBackup(new Blob(['hello world, day la file khac'])), /không phải bản sao lưu/);
  await assert.rejects(parseBackup(new Blob([])), /không phải bản sao lưu/);
  const good = buildBackup(SAMPLE, [{ key: 'meo', blob: new Blob([new Uint8Array(100)]) }]);
  await assert.rejects(parseBackup(good.slice(0, good.size - 10)), /hỏng/);
  await assert.rejects(parseBackup(good.slice(0, 40)), /hỏng/);
  const newer = new TextEncoder().encode(JSON.stringify({ app: 'bi-bo', version: 2 }));
  await assert.rejects(parseBackup(new Blob(['BIBOBK01', new Uint32Array([newer.length]), newer])), /mới hơn/);
});

test('dữ liệu lạ trong file bị lọc bỏ', () => {
  const s = cleanBackupState({
    ageStage: 'hack', timerMinutes: 9999, dialect: 'nam', spokenWords: ['meo', '<img>', 5, 'meo'],
    spokenDates: { meo: '<b>', cho: '2026-01-01' }, wordStats: { meo: { streak: -1, last: 1 }, vit: 'x' },
    customSongs: [{ id: '"><script>', title: 'x', lyrics: ['a'] }, { id: 'custom-ok', title: 'Ổn', lyrics: 'sai' }, null]
  });
  assert.ok(!('ageStage' in s) && !('timerMinutes' in s));
  assert.deepEqual(s.spokenWords, ['meo']);
  assert.deepEqual([s.spokenDates, s.wordStats, s.customSongs], [{}, {}, []]);
  assert.deepEqual(cleanBackupState(null).spokenWords, []);
});

test('gộp bản sao lưu: không mất dữ liệu đang có, ngày lấy sớm nhất, giữ API Key của máy', () => {
  const current = {
    ageStage: '18-24', aiApiKeys: { openai: 'k' }, spokenWords: ['vit', 'meo'], spokenDates: { meo: '2026-11-01', vit: '2026-12-20' },
    wordStats: { meo: { streak: 5, last: 99 } }, readFairyTales: ['chu-cuoi'], customSongs: [{ id: 'custom-b', title: 'B' }]
  };
  const m = mergeBackupState(current, cleanBackupState(SAMPLE));
  assert.deepEqual([...m.spokenWords].sort(), ['cho', 'meo', 'vit']);
  assert.deepEqual(m.spokenDates, { meo: '2026-11-01', vit: '2026-12-20' });
  assert.equal(m.wordStats.meo.streak, 5);
  assert.deepEqual(m.readFairyTales, ['chu-cuoi', 'cay-khe']);
  assert.deepEqual(m.customSongs.map((x) => x.id), ['custom-a1', 'custom-b']);
  assert.equal(m.ageStage, '24-30');
  assert.ok(!('aiApiKeys' in m));
});

/* ---------- Giọng đọc ---------- */
test('không bao giờ lấy giọng nước ngoài để đọc tiếng Việt', () => {
  const withVoices = (voices) => {
    globalThis.window = { speechSynthesis: { getVoices: () => voices } };
  };
  const aria = { name: 'Microsoft Aria Online (Natural)', lang: 'en-US', voiceURI: 'aria' };
  const linh = { name: 'Linh', lang: 'vi_VN', voiceURI: 'linh' };
  withVoices([aria]);
  assert.equal(pickBestVietnameseVoice('aria'), null);
  assert.equal(hasDeviceVietnameseVoice(), false);
  withVoices([aria, linh]);
  assert.deepEqual(getVietnameseVoices(), [linh]);
  assert.equal(pickBestVietnameseVoice('aria'), linh);
  withVoices([]); // trình duyệt chưa tải xong danh sách giọng
  assert.equal(hasDeviceVietnameseVoice(), true);
  delete globalThis.window;
});

/* ---------- Chạy offline ---------- */
test('service worker lưu đủ mọi file của app và không trỏ tới file đã mất', () => {
  const root = new URL('..', import.meta.url);
  const listed = [...readFileSync(new URL('sw.js', root), 'utf8').matchAll(/^ {2}'\.\/([^']+)'/gm)].map((m) => m[1]);
  for (const f of listed) assert.ok(existsSync(new URL(f, root)), `thiếu file ${f}`);
  for (const dir of ['js', 'styles', 'assets']) {
    for (const f of readdirSync(new URL(dir, root), { recursive: true, withFileTypes: true })) {
      if (!f.isFile() || f.name.endsWith('.txt')) continue;
      const path = `${f.parentPath ?? f.path}/${f.name}`.split(`/${dir}/`).pop();
      assert.ok(listed.includes(`${dir}/${path}`), `sw.js chưa có ${dir}/${path}`);
    }
  }
});
