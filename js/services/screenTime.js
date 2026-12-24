/**
 * Đếm thời gian bé nhìn màn hình cho "Hẹn giờ Bạn Gấu buồn ngủ".
 * - Chỉ cộng lúc app đang mở trước mắt bé (không tính lúc tắt màn hình hay chế độ Chỉ Nghe).
 * - Lưu lại trên máy nên tải lại trang không làm mất hẹn giờ.
 * - Bé nghỉ đủ 30 phút thì tính lại từ đầu.
 */

const USAGE_KEY = 'bi_bo_screen_time_v1';

export const REST_MS = 30 * 60 * 1000;
export const EXTEND_MS = 5 * 60 * 1000;
/** Bước cộng tối đa mỗi nhịp, để lúc máy ngủ không bị tính là đang chơi */
const MAX_STEP_MS = 3000;

export const EMPTY_USAGE = { usedMs: 0, lastActiveAt: 0 };

/** Bỏ số đếm cũ nếu bé đã nghỉ đủ lâu (hoặc đồng hồ máy bị chỉnh lùi) */
export function refreshUsage(usage, now) {
  const usedMs = Number(usage?.usedMs);
  const lastActiveAt = Number(usage?.lastActiveAt);
  if (!(usedMs > 0) || !(lastActiveAt > 0)) return { ...EMPTY_USAGE };
  if (now < lastActiveAt || now - lastActiveAt >= REST_MS) return { ...EMPTY_USAGE };
  return { usedMs, lastActiveAt };
}

export function addUsage(usage, now, stepMs) {
  const step = Math.max(0, Math.min(MAX_STEP_MS, stepMs));
  return { usedMs: usage.usedMs + step, lastActiveAt: now };
}

export function isTimeUp(usage, limitMinutes) {
  return limitMinutes > 0 && usage.usedMs >= limitMinutes * 60 * 1000;
}

/** Cho chơi thêm 5 phút tính từ lúc này */
export function extendUsage(limitMinutes, now) {
  return { usedMs: Math.max(0, limitMinutes * 60 * 1000 - EXTEND_MS), lastActiveAt: now };
}

export function loadUsage(now = Date.now()) {
  try {
    return refreshUsage(JSON.parse(localStorage.getItem(USAGE_KEY) || 'null'), now);
  } catch {
    return { ...EMPTY_USAGE };
  }
}

export function saveUsage(usage) {
  try {
    localStorage.setItem(USAGE_KEY, JSON.stringify(usage));
  } catch {
    // Trình duyệt chặn lưu trữ: hẹn giờ vẫn chạy, chỉ không nhớ được sau khi tải lại
  }
}
