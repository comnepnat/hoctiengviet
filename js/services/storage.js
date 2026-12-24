/**
 * Storage Service:
 * - LocalStorage cho cài đặt độ tuổi, nhật ký từ bé đã nói, cài đặt giọng đọc tự nhiên, hẹn giờ mắt.
 * - IndexedDB cho bản thu âm giọng thật của Ba Mẹ & bộ nhớ đệm giọng AI tự nhiên (hoạt động offline).
 */

const STATE_KEY = 'bi_bo_state_v1';
const DB_NAME = 'bi_bo_parent_voices_db';
const DB_VERSION = 2;
const STORE_NAME = 'recordings';
const AI_CACHE_STORE = 'ai_tts_cache';

const DEFAULT_STATE = {
  ageStage: '18-24',
  speechRate: 0.92,
  selectedVoiceURI: '',
  voiceProvider: 'browser', // 'browser' | 'openai' | 'google' | 'elevenlabs'
  aiApiKey: '', // cũ — giữ để chuyển đổi dữ liệu
  aiApiKeys: {}, // { google, openai, elevenlabs } — mỗi hãng một khóa riêng
  aiVoiceId: 'nova',
  storyAmbientMusic: false,
  spokenWords: [],
  spokenDates: {}, // { id từ: 'YYYY-MM-DD' } — ngày Ba Mẹ đánh dấu bé nói được
  wordStats: {}, // { id từ: { streak, last } } — kết quả trò chơi Nghe & Tìm, để chọn từ cần ôn
  lastBackupAt: '',
  readFairyTales: [],
  fairyBedtimeMode: false,
  fairyShortMode: null, // null = tự chọn theo độ tuổi (bản ngắn cho bé dưới 30 tháng)
  fairyStoryRate: 0.94,
  timerMinutes: 15, // 0 = tắt hẹn giờ
  echoEnabled: true,
  dailyTipIndex: 0,
  dialect: 'goc', // 'goc' | 'bac' | 'nam' — từ ngữ theo vùng miền
  customSongs: [] // bài hát Ba Mẹ tự thêm (chỉ lưu trên máy)
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    // Chuyển khóa API dùng chung (bản cũ) thành khóa riêng của hãng đang chọn,
    // để khóa của hãng này không bao giờ bị gửi sang máy chủ hãng khác.
    if (parsed.aiApiKey && !parsed.aiApiKeys) {
      const provider = parsed.voiceProvider && parsed.voiceProvider !== 'browser' ? parsed.voiceProvider : 'google';
      parsed.aiApiKeys = { [provider]: parsed.aiApiKey };
      parsed.aiApiKey = '';
      try {
        localStorage.setItem(STATE_KEY, JSON.stringify(parsed));
      } catch {
        // ignore
      }
    }
    return { ...DEFAULT_STATE, ...parsed, aiApiKeys: { ...(parsed.aiApiKeys || {}) } };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(partial) {
  const next = { ...loadState(), ...partial };
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(next));
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
  return next;
}

/** Bài hát Ba Mẹ tự thêm */
export function getCustomSongs() {
  const list = loadState().customSongs;
  return Array.isArray(list) ? list : [];
}

export function saveCustomSong(song) {
  const list = getCustomSongs().filter((s) => s.id !== song.id);
  saveState({ customSongs: [song, ...list] });
}

export function removeCustomSong(id) {
  saveState({ customSongs: getCustomSongs().filter((s) => s.id !== id) });
}

/** Khóa API của hãng giọng AI đang chọn (rỗng nếu chưa nhập hoặc đang dùng giọng trình duyệt). */
export function getAiApiKey(state = loadState(), provider = state.voiceProvider) {
  if (!provider || provider === 'browser') return '';
  return String(state.aiApiKeys?.[provider] || '').trim();
}

export function saveAiApiKey(provider, key) {
  const state = loadState();
  return saveState({ aiApiKeys: { ...state.aiApiKeys, [provider]: String(key || '').trim() } });
}

/** Ngày theo giờ của máy, dạng YYYY-MM-DD */
function localDay(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function toggleSpokenWord(wordId) {
  const state = loadState();
  const spokenDates = { ...state.spokenDates };
  if (state.spokenWords.includes(wordId)) {
    delete spokenDates[wordId];
    return saveState({ spokenWords: state.spokenWords.filter((id) => id !== wordId), spokenDates });
  }
  spokenDates[wordId] = localDay();
  return saveState({ spokenWords: [...state.spokenWords, wordId], spokenDates });
}

export function saveWordStat(wordId, stat) {
  return saveState({ wordStats: { ...loadState().wordStats, [wordId]: stat } });
}

export function markFairyTaleRead(storyId) {
  const state = loadState();
  if (state.readFairyTales.includes(storyId)) return state;
  return saveState({ readFairyTales: [...state.readFairyTales, storyId] });
}

/* ---------- IndexedDB cho Giọng Ba Mẹ & Cache Giọng AI ---------- */
function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB không khả dụng'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
      if (!db.objectStoreNames.contains(AI_CACHE_STORE)) {
        db.createObjectStore(AI_CACHE_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Xin trình duyệt đừng tự dọn dữ liệu của app khi máy đầy (không có quyền thì thôi, vẫn lưu bình thường) */
function askToKeepData() {
  try {
    navigator.storage?.persist?.().catch(() => {});
  } catch {
    // ignore
  }
}

export async function saveParentRecording(recordKey, blob) {
  askToKeepData();
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, recordKey);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getParentRecording(recordKey) {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(recordKey);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deleteParentRecording(recordKey) {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(recordKey);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

/** Toàn bộ bản thu và file bài hát, để sao lưu */
export async function getAllParentRecordings() {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const store = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME);
    const keys = store.getAllKeys();
    const blobs = store.getAll();
    blobs.onsuccess = () => resolve(keys.result.map((key, i) => ({ key: String(key), blob: blobs.result[i] })));
    blobs.onerror = () => reject(blobs.error);
  });
}

export async function listParentRecordingIds() {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/* ---------- IndexedDB Cache cho Giọng AI (phát lại tức thì & offline) ---------- */
export async function getCachedAiAudio(cacheKey) {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(AI_CACHE_STORE, 'readonly');
      const req = tx.objectStore(AI_CACHE_STORE).get(cacheKey);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveCachedAiAudio(cacheKey, blob) {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(AI_CACHE_STORE, 'readwrite');
      tx.objectStore(AI_CACHE_STORE).put(blob, cacheKey);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}
