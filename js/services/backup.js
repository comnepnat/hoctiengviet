/**
 * Sao lưu & khôi phục dữ liệu của bé (giọng thu, nhật ký từ, bài hát tự thêm, cài đặt).
 *
 * File .bibo gồm: 8 byte nhận dạng + 4 byte độ dài mục lục + mục lục JSON + các file âm thanh nối tiếp.
 * Âm thanh được ghép thẳng dạng nhị phân nên không phải nạp hết vào bộ nhớ (bài hát có thể tới 40 MB).
 *
 * API Key KHÔNG bao giờ được đưa vào file sao lưu; giọng AI đã lưu đệm cũng bỏ qua vì tải lại được.
 */

import { AGE_STAGES, VOCABULARY } from '../data/curriculum.js';
import { FAIRY_TALES } from '../data/fairytales.js';
import { buildCustomSong } from '../data/songs.js';
import { DIALECTS } from './dialect.js';

const MAGIC = 'BIBOBK01';
const HEADER_BYTES = MAGIC.length + 4;
const MAX_MANIFEST_BYTES = 8 * 1024 * 1024;
const RECORDING_KEY = /^[\w-]{1,120}$/;
const CUSTOM_SONG_ID = /^custom-[\w-]{1,60}$/;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

const isBool = (v) => typeof v === 'boolean';
const isRate = (v) => typeof v === 'number' && v >= 0.7 && v <= 1.2;

/** Cài đặt được mang theo, kèm điều kiện hợp lệ. Giọng đọc và API Key là chuyện riêng của từng máy nên không có ở đây. */
const SETTINGS = {
  ageStage: (v) => AGE_STAGES.some((s) => s.id === v),
  dialect: (v) => DIALECTS.some((d) => d.id === v),
  speechRate: isRate,
  fairyStoryRate: isRate,
  timerMinutes: (v) => [0, 10, 15, 20].includes(v),
  echoEnabled: isBool,
  storyAmbientMusic: isBool,
  fairyBedtimeMode: isBool,
  fairyShortMode: (v) => v === null || isBool(v)
};

const asArray = (v) => (Array.isArray(v) ? v : []);
const asObject = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

/** Chỉ giữ dữ liệu đúng dạng — dùng cả khi tạo lẫn khi đọc file (file có thể hỏng hoặc bị sửa) */
export function cleanBackupState(raw) {
  const src = asObject(raw);
  const vocabIds = new Set(VOCABULARY.map((v) => v.id));
  const taleIds = new Set(FAIRY_TALES.map((f) => f.id));
  const out = {};
  for (const [key, isValid] of Object.entries(SETTINGS)) {
    if (key in src && isValid(src[key])) out[key] = src[key];
  }
  out.spokenWords = [...new Set(asArray(src.spokenWords))].filter((id) => vocabIds.has(id));
  out.spokenDates = Object.fromEntries(
    Object.entries(asObject(src.spokenDates)).filter(
      ([id, day]) => out.spokenWords.includes(id) && typeof day === 'string' && ISO_DAY.test(day)
    )
  );
  out.wordStats = Object.fromEntries(
    Object.entries(asObject(src.wordStats))
      .filter(([id, st]) => vocabIds.has(id) && Number.isInteger(st?.streak) && st.streak >= 0 && Number.isFinite(st.last))
      .map(([id, st]) => [id, { streak: st.streak, last: st.last }])
  );
  out.readFairyTales = [...new Set(asArray(src.readFairyTales))].filter((id) => taleIds.has(id));
  out.customSongs = asArray(src.customSongs)
    .filter((s) => typeof s?.id === 'string' && CUSTOM_SONG_ID.test(s.id))
    .map((s) => buildCustomSong({ id: s.id, title: s.title, lyricsText: asArray(s.lyrics).join('\n'), mood: s.mood }).song)
    .filter(Boolean);
  return out;
}

/** Gộp bản sao lưu vào dữ liệu đang có: nhật ký cộng dồn, cài đặt lấy theo file */
export function mergeBackupState(current, backup) {
  const spokenDates = { ...asObject(backup.spokenDates) };
  for (const [id, day] of Object.entries(asObject(current.spokenDates))) {
    if (!spokenDates[id] || day < spokenDates[id]) spokenDates[id] = day;
  }
  const wordStats = { ...asObject(backup.wordStats) };
  for (const [id, st] of Object.entries(asObject(current.wordStats))) {
    if (!wordStats[id] || st.last > wordStats[id].last) wordStats[id] = st;
  }
  const fileSongIds = new Set(backup.customSongs.map((s) => s.id));
  const settings = Object.fromEntries(Object.keys(SETTINGS).filter((k) => k in backup).map((k) => [k, backup[k]]));
  return {
    ...settings,
    spokenWords: [...new Set([...asArray(current.spokenWords), ...backup.spokenWords])],
    spokenDates,
    wordStats,
    readFairyTales: [...new Set([...asArray(current.readFairyTales), ...backup.readFairyTales])],
    customSongs: [...backup.customSongs, ...asArray(current.customSongs).filter((s) => !fileSongIds.has(s.id))]
  };
}

/**
 * @param {object} state Trạng thái app
 * @param {{ key: string, blob: Blob }[]} recordings
 */
export function buildBackup(state, recordings, createdAt = new Date().toISOString()) {
  const usable = recordings.filter((r) => RECORDING_KEY.test(r.key) && r.blob && r.blob.size > 0);
  const manifest = new TextEncoder().encode(
    JSON.stringify({
      app: 'bi-bo',
      version: 1,
      createdAt,
      state: cleanBackupState(state),
      recordings: usable.map((r) => ({ key: r.key, type: r.blob.type || '', size: r.blob.size }))
    })
  );
  const length = new DataView(new ArrayBuffer(4));
  length.setUint32(0, manifest.byteLength, true);
  return new Blob([MAGIC, length.buffer, manifest, ...usable.map((r) => r.blob)], { type: 'application/octet-stream' });
}

/**
 * Đọc và kiểm tra file sao lưu. Ném lỗi có lời nhắn cho Ba Mẹ nếu file không dùng được.
 * @param {Blob} file
 */
export async function parseBackup(file) {
  const wrongFile = new Error('File này không phải bản sao lưu của Bi Bô.');
  const broken = new Error('File sao lưu bị hỏng hoặc tải chưa đủ, Ba Mẹ thử lấy lại file nhé.');
  if (!file || file.size <= HEADER_BYTES) throw wrongFile;

  const head = await file.slice(0, HEADER_BYTES).arrayBuffer();
  if (new TextDecoder().decode(head.slice(0, MAGIC.length)) !== MAGIC) throw wrongFile;
  const manifestBytes = new DataView(head).getUint32(MAGIC.length, true);
  if (manifestBytes > MAX_MANIFEST_BYTES || HEADER_BYTES + manifestBytes > file.size) throw broken;

  let manifest;
  try {
    manifest = JSON.parse(await file.slice(HEADER_BYTES, HEADER_BYTES + manifestBytes).text());
  } catch {
    throw broken;
  }
  if (manifest?.app !== 'bi-bo') throw wrongFile;
  if (manifest.version !== 1) throw new Error('File này tạo từ bản Bi Bô mới hơn. Ba Mẹ cập nhật app rồi thử lại nhé.');

  let offset = HEADER_BYTES + manifestBytes;
  const recordings = [];
  for (const rec of asArray(manifest.recordings)) {
    const size = rec?.size;
    if (!Number.isInteger(size) || size <= 0 || offset + size > file.size) throw broken;
    const type = /^(audio|video)\//.test(rec.type) ? rec.type : '';
    if (RECORDING_KEY.test(rec.key)) recordings.push({ key: rec.key, blob: file.slice(offset, offset + size, type) });
    offset += size;
  }
  const created = new Date(manifest.createdAt);
  return {
    createdAt: Number.isNaN(created.getTime()) ? null : created,
    state: cleanBackupState(manifest.state),
    recordings
  };
}

export function backupFileName(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `bi-bo-sao-luu-${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}.bibo`;
}
