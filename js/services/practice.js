/**
 * Chọn từ để ôn trong trò chơi Nghe & Tìm.
 * - Ưu tiên từ bé chưa nói được và từ vừa chạm nhầm; từ đã quen thì giãn dần (1 → 3 → 7 → 14 ngày) rồi hỏi lại.
 * - Vẫn chọn ngẫu nhiên theo trọng số, nên trò chơi không lặp đi lặp lại vài từ.
 * - Hình "nhiễu" không được dễ lẫn với đáp án (vd hỏi "màu đỏ" thì không bày quả táo đỏ).
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const REVIEW_DAYS = [0, 1, 3, 7, 14];
const STAGE_ORDER = ['18-24', '24-30', '30-36'];

/** Màu sắc và số đếm chỉ chơi với nhau trong cùng chủ đề */
const SAME_CATEGORY_ONLY = new Set(['colors', 'numbers']);

/** Những hình trông giống nhau hoặc cùng ý, không đặt chung một câu đố */
const LOOKALIKES = [
  ['coc', 'nuoc', 'sua', 'uong'],
  ['bat', 'com', 'an', 'thia'],
  ['ghe', 'ngoi'],
  ['giuong', 'ngu'],
  ['vui', 'yeu', 'om', 'hon'],
  ['buon', 'dau', 'met', 'so'],
  ['ngu', 'met'],
  ['di', 'chay'],
  ['tay', 'vay']
];

function looksAlike(a, b) {
  return LOOKALIKES.some((group) => group.includes(a) && group.includes(b));
}

/** Từ có hợp với độ tuổi đang chọn không (màu sắc, số đếm… chỉ hỏi khi bé lớn hơn) */
export function fitsStage(item, ageStage) {
  return STAGE_ORDER.indexOf(item.minStage || '18-24') <= Math.max(0, STAGE_ORDER.indexOf(ageStage));
}

/** Trọng số chọn một từ làm đáp án: số càng lớn càng dễ được hỏi */
export function practiceWeight(item, { spokenWords = [], wordStats = {}, now = Date.now() } = {}) {
  let weight = spokenWords.includes(item.id) ? 1 : 3;
  const stat = wordStats[item.id];
  if (!stat) return weight;
  if (stat.streak === 0) return weight * 2; // lần gần nhất còn chạm nhầm
  const restDays = REVIEW_DAYS[Math.min(stat.streak, REVIEW_DAYS.length - 1)];
  if (now - stat.last < restDays * DAY_MS) weight *= 0.15;
  return weight;
}

function weightedPick(items, weightOf, rng) {
  const weights = items.map(weightOf);
  let roll = rng() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < items.length; i++) {
    roll -= weights[i];
    if (roll < 0) return items[i];
  }
  return items[items.length - 1];
}

function shuffle(list, rng) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function canShareRound(target, other) {
  if (target.id === other.id || target.word === other.word) return false;
  if (SAME_CATEGORY_ONLY.has(target.category) || SAME_CATEGORY_ONLY.has(other.category)) {
    return target.category === other.category;
  }
  return !looksAlike(target.id, other.id);
}

export function pickRound({ vocabulary, count, state, lastTargetId = null, now = Date.now(), rng = Math.random }) {
  const pool = vocabulary.filter((item) => fitsStage(item, state.ageStage));
  const candidates = pool.filter((item) => item.id !== lastTargetId);
  const target = weightedPick(candidates, (item) => practiceWeight(item, { ...state, now }), rng);
  const distractors = [];
  for (const item of shuffle(pool, rng)) {
    if (distractors.length >= count - 1) break;
    if (canShareRound(target, item) && distractors.every((d) => canShareRound(d, item))) distractors.push(item);
  }
  return { target, choices: shuffle([target, ...distractors], rng) };
}

/** Kết quả một câu đố: đúng ngay lần chạm đầu thì tăng chuỗi, có chạm nhầm thì ôn lại sớm */
export function nextWordStat(stat, firstTry, now = Date.now()) {
  return { streak: firstTry ? (stat?.streak || 0) + 1 : 0, last: now };
}
