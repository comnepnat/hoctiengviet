/**
 * Bi Bô — Main Application Controller
 * Điều phối màn hình, cổng bảo vệ Góc Ba Mẹ, hiệu ứng sao bay nhẹ nhàng và hẹn giờ Bạn Gấu đi ngủ.
 */

import { getStageMeta } from './data/curriculum.js';
import { loadState } from './services/storage.js';
import { playSfx, scheduleSpeech, speakText, stopSpeaking } from './services/audio.js';
import { stopActiveListening } from './services/voice.js';
import { applyDialect } from './services/dialect.js';
import { addUsage, EMPTY_USAGE, extendUsage, isTimeUp, loadUsage, refreshUsage, saveUsage } from './services/screenTime.js';
import { renderHomeView } from './views/home.js';
import { renderCardsView } from './views/cards.js';
import { renderListenGameView } from './views/listenGame.js';
import { renderStoriesView } from './views/stories.js';
import { renderFairyTalesView } from './views/fairytales.js';
import { renderSongsView } from './views/songs.js';
import { renderParentView } from './views/parents.js';

const mainEl = document.getElementById('main-content');
const btnHome = document.getElementById('btn-home');
const brandMark = document.getElementById('brand-mark');
const ageIndicator = document.getElementById('age-indicator');
const btnParentsGate = document.getElementById('btn-parents-gate');
const celebrationLayer = document.getElementById('celebration-layer');
const toastBanner = document.getElementById('toast-banner');

// Parent Gate Modal Elements
const gateModal = document.getElementById('parent-gate-modal');
const gateCloseBtn = document.getElementById('parent-gate-close');
const gateTitle = document.getElementById('parent-gate-title');
const gateDesc = document.getElementById('parent-gate-desc');
const holdBtn = document.getElementById('parent-hold-btn');
const holdFill = document.getElementById('parent-hold-fill');
const holdText = document.getElementById('parent-hold-text');
const mathQuestionEl = document.getElementById('parent-math-question');
const mathChoicesEl = document.getElementById('parent-math-choices');

// Bedtime Wind-Down Elements
const bedtimeOverlay = document.getElementById('bedtime-overlay');
const bedtimeWaveBtn = document.getElementById('bedtime-wave-btn');
const bedtimeExtendBtn = document.getElementById('bedtime-extend-btn');

let currentView = 'home';
let currentCleanup = null;
let toastTimer = null;
/** Màn hình đang mở tự khai báo cách tạm dừng (truyện, bài hát…) để hết giờ thì im hẳn */
let pauseCurrentView = null;
let isListenOnly = false;

function showToast(message, durationMs = 2800) {
  toastBanner.textContent = message;
  toastBanner.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastBanner.classList.remove('is-visible');
  }, durationMs);
}

function spawnStars(x, y, count = 6) {
  const symbols = ['⭐', '✨', '💛', '🌟'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'floating-star';
    el.textContent = symbols[i % symbols.length];
    const offsetX = (Math.random() - 0.5) * 140;
    const offsetY = (Math.random() - 0.5) * 40;
    el.style.left = `${Math.max(24, Math.min(window.innerWidth - 40, x + offsetX))}px`;
    el.style.top = `${Math.max(60, Math.min(window.innerHeight - 60, y + offsetY))}px`;
    el.style.animationDelay = `${i * 0.06}s`;
    celebrationLayer.appendChild(el);
    setTimeout(() => el.remove(), 1450);
  }
}

function updateHeaderUI() {
  const state = loadState();
  const stage = getStageMeta(state.ageStage);
  ageIndicator.textContent = stage.label;

  const isHome = currentView === 'home';
  btnHome.classList.toggle('hidden', isHome);
  brandMark.classList.toggle('hidden', !isHome);
}

async function navigate(viewName, params = {}) {
  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }
  pauseCurrentView = null;
  isListenOnly = false;
  stopActiveListening();
  stopSpeaking();

  currentView = viewName;
  updateHeaderUI();

  // Trigger gentle entrance animation
  mainEl.style.animation = 'none';
  void mainEl.offsetWidth;
  mainEl.style.animation = '';

  const helpers = {
    navigate,
    showToast,
    spawnStars,
    onStageChanged: () => updateHeaderUI(),
    onTimerChanged: () => resetScreenTime(),
    onPreviewBedtime: () => showBedtimeOverlay({ preview: true }),
    onPause: (fn) => {
      pauseCurrentView = fn;
    },
    onListenOnlyChange: (on) => {
      isListenOnly = on;
    },
    openParentGate: () => openParentGate(),
    params: params || {}
  };

  if (viewName === 'home') {
    currentCleanup = renderHomeView(mainEl, helpers) || null;
  } else if (viewName === 'cards') {
    currentCleanup = (await renderCardsView(mainEl, helpers)) || null;
  } else if (viewName === 'listen') {
    currentCleanup = renderListenGameView(mainEl, helpers) || null;
  } else if (viewName === 'stories') {
    currentCleanup = renderStoriesView(mainEl, helpers) || null;
  } else if (viewName === 'fairytales') {
    currentCleanup = renderFairyTalesView(mainEl, helpers) || null;
  } else if (viewName === 'songs') {
    currentCleanup = renderSongsView(mainEl, helpers) || null;
  } else if (viewName === 'parents') {
    currentCleanup = (await renderParentView(mainEl, helpers)) || null;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Parent Gate (Hold 1.5s) ---------- */
let holdInterval = null;
let holdStart = 0;

function resetHoldGate() {
  clearInterval(holdInterval);
  holdInterval = null;
  holdFill.style.width = '0%';
  holdText.textContent = 'Nhấn giữ 1,5 giây';
}

/* Câu hỏi cộng ngẫu nhiên (kết quả 11–18) — bé 18–36 tháng chưa tự làm được, đáp án không hiện sẵn */
let mathAnswer = 0;
let mathLockUntil = 0;

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function newMathQuestion() {
  const a = 5 + Math.floor(Math.random() * 5); // 5–9
  const b = 6 + Math.floor(Math.random() * 4); // 6–9
  mathAnswer = a + b;
  const wrong = new Set();
  while (wrong.size < 3) {
    const delta = (Math.floor(Math.random() * 4) + 1) * (Math.random() < 0.5 ? -1 : 1);
    if (delta !== 0) wrong.add(mathAnswer + delta);
  }
  mathQuestionEl.textContent = `Hoặc trả lời: ${a} + ${b} = ?`;
  mathChoicesEl.innerHTML = shuffle([mathAnswer, ...wrong])
    .map((n) => `<button type="button" class="gate-math__choice" data-value="${n}">${n}</button>`)
    .join('');
}

mathChoicesEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.gate-math__choice');
  if (!btn || Date.now() < mathLockUntil) return;
  if (Number(btn.dataset.value) === mathAnswer) {
    unlockParents();
    return;
  }
  // Chạm sai: khóa 2 giây rồi đổi câu khác để bé không thể bấm thử lần lượt
  mathLockUntil = Date.now() + 2000;
  btn.classList.add('is-wrong');
  mathChoicesEl.classList.add('is-locked');
  setTimeout(() => {
    mathChoicesEl.classList.remove('is-locked');
    newMathQuestion();
  }, 2000);
});

const GATE_TITLE = gateTitle.textContent;
const GATE_DESC = gateDesc.textContent;
let onGateUnlocked = null;

/** Mở cổng cho một việc của Ba Mẹ (mặc định: vào Góc Ba Mẹ) */
function openParentGate({ title = GATE_TITLE, desc = GATE_DESC, onUnlock = null } = {}) {
  if (!onUnlock && currentView === 'parents') {
    navigate('home');
    return;
  }
  onGateUnlocked = onUnlock;
  gateTitle.textContent = title;
  gateDesc.textContent = desc;
  resetHoldGate();
  newMathQuestion();
  gateModal.classList.remove('hidden');
}

function closeParentGate() {
  resetHoldGate();
  onGateUnlocked = null;
  gateModal.classList.add('hidden');
}

function unlockParents() {
  const action = onGateUnlocked;
  closeParentGate();
  playSfx('tap');
  if (action) action();
  else navigate('parents');
}

function beginHold(e) {
  e.preventDefault();
  resetHoldGate();
  holdStart = Date.now();
  holdText.textContent = 'Đang mở...';
  holdInterval = setInterval(() => {
    const elapsed = Date.now() - holdStart;
    const pct = Math.min(100, (elapsed / 1400) * 100);
    holdFill.style.width = `${pct}%`;
    if (pct >= 100) {
      unlockParents();
    }
  }, 40);
}

holdBtn.addEventListener('pointerdown', beginHold);
holdBtn.addEventListener('pointerup', resetHoldGate);
holdBtn.addEventListener('pointerleave', resetHoldGate);
holdBtn.addEventListener('pointercancel', resetHoldGate);
gateCloseBtn.addEventListener('click', closeParentGate);
gateModal.addEventListener('click', (e) => {
  if (e.target === gateModal) closeParentGate();
});

/* ---------- Screen-Time Gentle Wind-Down Timer ---------- */
const TICK_MS = 1000;
const SAVE_EVERY_MS = 5000;
const EXTEND_LABEL = bedtimeExtendBtn.textContent;
const WAVE_LABEL = bedtimeWaveBtn.textContent;

let usage = loadUsage();
let lastTickAt = Date.now();
let lastSavedAt = 0;
let isBedtimePreview = false;

const isBedtimeShown = () => !bedtimeOverlay.classList.contains('hidden');

function showBedtimeOverlay({ preview = false } = {}) {
  isBedtimePreview = preview;
  closeParentGate();
  if (pauseCurrentView) pauseCurrentView();
  stopActiveListening();
  stopSpeaking();
  bedtimeWaveBtn.textContent = WAVE_LABEL;
  bedtimeExtendBtn.textContent = preview ? 'Đóng xem trước' : EXTEND_LABEL;
  bedtimeOverlay.classList.remove('hidden');
  playSfx('lullaby');
  scheduleSpeech(450, () => {
    speakText('Bạn Gấu buồn ngủ rồi! Hẹn bé ngày mai mình lại cùng tập nói nhé! Chào tạm biệt bé yêu.');
  });
}

function hideBedtimeOverlay() {
  stopSpeaking();
  bedtimeOverlay.classList.add('hidden');
  isBedtimePreview = false;
}

function resetScreenTime() {
  usage = { ...EMPTY_USAGE };
  saveUsage(usage);
}

function tickScreenTime() {
  const now = Date.now();
  const elapsed = now - lastTickAt;
  lastTickAt = now;

  // Bé nghỉ đủ 30 phút: tính lại từ đầu và cho chơi tiếp
  if (usage.usedMs > 0 && refreshUsage(usage, now).usedMs === 0) {
    resetScreenTime();
    if (isBedtimeShown() && !isBedtimePreview) hideBedtimeOverlay();
  }

  const limit = loadState().timerMinutes;
  if (!limit || isBedtimeShown() || isListenOnly || document.visibilityState !== 'visible') return;

  if (!isTimeUp(usage, limit)) usage = addUsage(usage, now, elapsed);
  const timeUp = isTimeUp(usage, limit);
  if (timeUp || now - lastSavedAt >= SAVE_EVERY_MS) {
    saveUsage(usage);
    lastSavedAt = now;
  }
  if (timeUp) showBedtimeOverlay();
}

window.addEventListener('pagehide', () => saveUsage(usage));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveUsage(usage);
  else lastTickAt = Date.now();
});

bedtimeWaveBtn.addEventListener('click', () => {
  playSfx('lullaby');
  spawnStars(window.innerWidth / 2, window.innerHeight / 2, 10);
  speakText('Tạm biệt bé yêu! Chúc bé ngoan nhé!');
  bedtimeWaveBtn.textContent = '🌙 Tạm biệt bé yêu!';
});

bedtimeExtendBtn.addEventListener('click', () => {
  if (isBedtimePreview) {
    hideBedtimeOverlay();
    return;
  }
  openParentGate({
    title: 'Cho bé chơi thêm 5 phút?',
    desc: 'Ba Mẹ giữ nút bên dưới để đồng ý.',
    onUnlock: () => {
      usage = extendUsage(loadState().timerMinutes, Date.now());
      saveUsage(usage);
      hideBedtimeOverlay();
      showToast('Đã gia hạn thêm 5 phút chơi cùng bé.');
    }
  });
});

/* ---------- Global Top Bar Navigation ---------- */
btnHome.addEventListener('click', () => {
  playSfx('tap');
  navigate('home');
});

btnParentsGate.addEventListener('click', () => {
  playSfx('tap');
  openParentGate();
});

/* ---------- Preload Vietnamese Voices & Service Worker ---------- */
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// Máy không có giọng tiếng Việt: nhắc Ba Mẹ, tối đa mỗi phút một lần
let lastVoiceHintAt = 0;
window.addEventListener('bibo:missing-vi-voice', () => {
  if (Date.now() - lastVoiceHintAt < 60000) return;
  lastVoiceHintAt = Date.now();
  showToast('Máy chưa có giọng đọc tiếng Việt. Ba Mẹ mở Góc Ba Mẹ để xem cách bật nhé.', 6000);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Khởi chạy ứng dụng
const initialState = loadState();
applyDialect(initialState.dialect);
navigate('home');
setInterval(tickScreenTime, TICK_MS);
tickScreenTime();
