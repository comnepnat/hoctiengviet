/**
 * So khớp lời bé nói với từ mục tiêu — CÓ xét dấu thanh.
 * Tiếng Việt khác dấu là khác nghĩa ("bó" / "bò" / "bỏ"), nên chỉ báo "nói đúng" khi đúng cả dấu;
 * đúng âm nhưng lệch dấu thì tính là "gần giống" để Gấu mời bé nghe lại, không bao giờ báo sai.
 */

const TONE_MARKS = /[\u0300\u0301\u0303\u0309\u0323]/g;

/** Từ chỉ loại / từ đệm: nói đúng riêng những từ này chưa tính là nói được từ mục tiêu */
const FILLER_WORDS = new Set(
  ['con', 'cái', 'chiếc', 'quả', 'trái', 'đôi', 'quyển', 'số', 'màu', 'bé', 'nhỏ', 'nào', 'rồi', 'ạ', 'là', 'đi'].map(syllableKey)
);

/**
 * Đưa một tiếng về dạng chuẩn: phần chữ (giữ ă â ê ô ơ ư đ) + dấu thanh đặt cuối.
 * Nhờ vậy "hòa" và "hoà" được coi là một.
 */
function syllableKey(syllable) {
  const nfd = String(syllable).toLowerCase().normalize('NFD');
  const tone = (nfd.match(TONE_MARKS) || []).join('');
  return nfd.replace(TONE_MARKS, '').normalize('NFC') + tone;
}

/** Bỏ hết dấu, chỉ còn chữ cái trơn */
function plainKey(syllable) {
  return String(syllable)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function toSyllables(text) {
  return String(text || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function containsRun(haystack, needle) {
  if (!needle.length) return false;
  for (let i = 0; i + needle.length <= haystack.length; i++) {
    if (needle.every((s, j) => haystack[i + j] === s)) return true;
  }
  return false;
}

/** Bé nói trọn từ, hoặc ít nhất một tiếng chính của từ ("gà" trong "gà trống") */
function matches(target, heard, key) {
  const t = target.map(key);
  const h = heard.map(key);
  if (containsRun(h, t)) return true;
  return target.some((s, i) => !FILLER_WORDS.has(syllableKey(s)) && h.includes(t[i]));
}

/**
 * @param {{ word: string, sound?: string, transcript: string }} input
 * @returns {'word' | 'sound' | 'near' | 'none'}
 *   word: đúng từ, đúng dấu · sound: đúng tiếng kêu · near: đúng âm nhưng lệch dấu · none: chưa nhận ra
 */
export function matchSpokenWord({ word, sound = '', transcript }) {
  const heard = toSyllables(transcript);
  if (!heard.length) return 'none';
  const w = toSyllables(word);
  const s = toSyllables(sound);
  if (w.length && matches(w, heard, syllableKey)) return 'word';
  if (s.length && matches(s, heard, syllableKey)) return 'sound';
  if ((w.length && matches(w, heard, plainKey)) || (s.length && matches(s, heard, plainKey))) return 'near';
  return 'none';
}
