/**
 * Hộp nhạc Gấu Mây — chơi giai điệu bài hát kèm đệm nhẹ bằng Web Audio:
 * - Bài vui / đồng dao: tiếng marimba ấm, bè trầm, hợp âm nhẹ ở phách lẻ và tiếng phách tre gõ nhịp.
 * - Hát ru: tiếng sáo mềm có rung nhẹ, chuông hộp nhạc lót phía trên, hợp âm rải chậm, nhiều vang.
 * Lên lịch trước từng đoạn ngắn theo đồng hồ âm thanh nên nhịp đều, không bị giật.
 */

import { getAudioContext } from './audio.js';

const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// Hợp âm: các nốt trong hợp âm (pitch class), nốt trầm và thế bấm giữa (MIDI)
const CHORDS = {
  C: { pcs: [0, 4, 7], bass: 48, voicing: [55, 60, 64] },
  G: { pcs: [7, 11, 2], bass: 43, voicing: [55, 59, 62] },
  F: { pcs: [5, 9, 0], bass: 41, voicing: [57, 60, 65] },
  Am: { pcs: [9, 0, 4], bass: 45, voicing: [57, 60, 64] },
  Dm: { pcs: [2, 5, 9], bass: 50, voicing: [57, 62, 65] },
  Em: { pcs: [4, 7, 11], bass: 52, voicing: [55, 59, 64] }
};
const CHORD_ORDER = ['C', 'G', 'F', 'Am', 'Dm', 'Em'];

const midiFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);
const notePc = (note) => PC[String(note || 'C')[0]] ?? 0;

/** Chọn hợp âm cho từng nốt: giữ hợp âm cũ nếu còn hợp, đổi khi cần, cuối bài về Đô. */
export function arrangeChords(lines) {
  let current = 'C';
  return lines.map((notes, li) =>
    notes.map((n, i) => {
      const pc = notePc(n.note);
      const isLineEnd = i === notes.length - 1;
      const isSongEnd = isLineEnd && li === lines.length - 1;
      if (isSongEnd) current = 'C';
      else if (isLineEnd && pc === 7) current = 'G';
      else if (isLineEnd && pc === 0) current = 'C';
      else if (!CHORDS[current].pcs.includes(pc)) current = CHORD_ORDER.find((c) => CHORDS[c].pcs.includes(pc)) || 'C';
      return current;
    })
  );
}

let noiseBuffer = null;
let reverbBuffer = null;

function getNoise(ctx) {
  if (noiseBuffer) return noiseBuffer;
  noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const d = noiseBuffer.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuffer;
}

function getReverb(ctx) {
  if (reverbBuffer) return reverbBuffer;
  const len = Math.floor(ctx.sampleRate * 1.8);
  reverbBuffer = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = reverbBuffer.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  }
  return reverbBuffer;
}

/* ---------- Nhạc cụ ---------- */

function marimba(ctx, out, t, freq, dur, vol) {
  const end = t + Math.max(0.5, Math.min(dur * 1.4, 1.6));
  [
    [1, vol, 'sine'],
    [4, vol * 0.12, 'sine'],
    [2, vol * 0.18, 'triangle']
  ].forEach(([mul, v, type], k) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq * mul, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, k === 0 ? end : t + 0.25);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(end + 0.05);
  });
}

function musicBoxBell(ctx, out, t, freq, vol) {
  const end = t + 1.4;
  [
    [1, vol],
    [2.76, vol * 0.25],
    [5.4, vol * 0.08]
  ].forEach(([mul, v]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * mul, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, mul === 1 ? end : t + 0.5);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(end + 0.05);
  });
}

function softFlute(ctx, out, t, freq, dur, vol) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(freq, t);
  lfo.frequency.setValueAtTime(5, t);
  lfoGain.gain.setValueAtTime(0, t);
  lfoGain.gain.linearRampToValueAtTime(freq * 0.007, t + Math.min(0.4, dur * 0.6));
  lfo.connect(lfoGain).connect(o.frequency);
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(1600, t);
  const release = t + dur * 0.95;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.09);
  g.gain.setValueAtTime(vol * 0.85, Math.max(t + 0.1, release - 0.05));
  g.gain.exponentialRampToValueAtTime(0.0001, release + 0.35);
  o.connect(lp).connect(g).connect(out);
  o.start(t);
  lfo.start(t);
  o.stop(release + 0.4);
  lfo.stop(release + 0.4);
}

function bassNote(ctx, out, t, freq, dur, vol) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  o.type = 'triangle';
  o.frequency.setValueAtTime(freq, t);
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(700, t);
  const end = t + Math.max(0.3, dur * 0.9);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, end);
  o.connect(lp).connect(g).connect(out);
  o.start(t);
  o.stop(end + 0.05);
}

function chordStab(ctx, out, t, midis, dur, vol) {
  midis.forEach((m) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(midiFreq(m), t);
    const end = t + Math.max(0.2, dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(end + 0.05);
  });
}

/** Tiếng phách tre "cắc" */
function clapper(ctx, out, t, vol, high = true) {
  const src = ctx.createBufferSource();
  src.buffer = getNoise(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(high ? 2600 : 1700, t);
  bp.Q.setValueAtTime(6, t);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  src.connect(bp).connect(g).connect(out);
  src.start(t);
  src.stop(t + 0.1);
  const o = ctx.createOscillator();
  const og = ctx.createGain();
  o.frequency.setValueAtTime(high ? 1200 : 850, t);
  og.gain.setValueAtTime(0.0001, t);
  og.gain.linearRampToValueAtTime(vol * 0.5, t + 0.002);
  og.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  o.connect(og).connect(out);
  o.start(t);
  o.stop(t + 0.08);
}

/* ---------- Dựng bản nhạc thành danh sách sự kiện (tính theo phách) ---------- */

function buildEvents(lines, lullaby) {
  const chords = arrangeChords(lines);
  const events = [];
  let beat = 0;

  // Dạo đầu: đồng dao gõ 4 tiếng phách, hát ru rải hợp âm Đô
  if (lullaby) {
    [48, 55, 60, 64].forEach((m, i) => events.push({ at: i * 0.5, kind: 'arp', midi: m, dur: 2.5 }));
    beat = 3;
  } else {
    for (let i = 0; i < 4; i++) events.push({ at: i, kind: 'clap', high: i % 2 === 0 });
    beat = 4;
  }

  lines.forEach((notes, li) => {
    let lastChord = null;
    notes.forEach((n, si) => {
      const chord = chords[li][si];
      events.push({ at: beat, kind: 'note', li, si, freq: n.freq, beats: n.beats });
      // Đệm theo từng phách trong độ dài nốt
      const whole = Math.max(1, Math.round(n.beats));
      for (let b = 0; b < whole; b++) {
        const at = beat + b;
        const onDownbeat = Number.isInteger(at) && at % 2 === 0;
        if (lullaby) {
          const v = CHORDS[chord].voicing;
          events.push({ at, kind: 'arp', midi: CHORDS[chord].bass, dur: 1.6 });
          events.push({ at: at + 0.5, kind: 'arp', midi: v[1], dur: 1.2 });
          events.push({ at: at + 0.75, kind: 'arp', midi: v[2], dur: 1 });
        } else {
          if (chord !== lastChord || onDownbeat) events.push({ at, kind: 'bass', midi: CHORDS[chord].bass, dur: 0.9 });
          events.push({ at: at + 0.5, kind: 'stab', midis: CHORDS[chord].voicing, dur: 0.3 });
          events.push({ at, kind: 'clap', high: onDownbeat });
        }
        lastChord = chord;
      }
      beat += n.beats;
    });
    // nghỉ 1 phách giữa các câu (vẫn giữ nhịp phách)
    if (!lullaby) events.push({ at: beat, kind: 'clap', high: false });
    beat += 1;
  });
  events.push({ at: beat + (lullaby ? 1.5 : 0.5), kind: 'end' });
  return events.sort((a, b) => a.at - b.at);
}

/**
 * Chơi một bài hát.
 * @param {{ lines: {freq:number, beats:number, note:string}[][], tempo: number, lullaby?: boolean,
 *           onNote?: (li:number, si:number) => void, onDone?: () => void }} opts
 * @returns {() => void} hàm dừng
 */
export function playSong({ lines, tempo, lullaby = false, onNote = () => {}, onDone = () => {}, ctx: givenCtx = null }) {
  const ctx = givenCtx || getAudioContext();
  // Dựng sẵn cả bài vào OfflineAudioContext (dùng để xuất file nghe thử)
  const offline = typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext;
  if (!ctx) {
    onDone();
    return () => {};
  }

  const master = ctx.createGain();
  master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 3;
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  dry.gain.value = 1;
  wet.gain.value = lullaby ? 0.38 : 0.2;
  const reverb = ctx.createConvolver();
  reverb.buffer = getReverb(ctx);
  dry.connect(master);
  wet.connect(reverb).connect(master);
  master.connect(comp).connect(ctx.destination);
  const bus = ctx.createGain();
  bus.connect(dry);
  bus.connect(wet);

  const spb = 60 / tempo; // giây mỗi phách
  const events = buildEvents(lines, lullaby);
  const t0 = ctx.currentTime + 0.15;
  const timers = [];
  let idx = 0;
  let stopped = false;

  const fire = (ev) => {
    const t = t0 + ev.at * spb;
    switch (ev.kind) {
      case 'note': {
        const dur = ev.beats * spb;
        if (lullaby) {
          softFlute(ctx, bus, t, ev.freq, dur, 0.24);
          musicBoxBell(ctx, bus, t, ev.freq * 2, 0.035);
        } else {
          marimba(ctx, bus, t, ev.freq, dur, 0.26);
        }
        timers.push(setTimeout(() => !stopped && onNote(ev.li, ev.si), Math.max(0, (t - ctx.currentTime) * 1000)));
        break;
      }
      case 'bass':
        bassNote(ctx, bus, t, midiFreq(ev.midi), ev.dur * spb, 0.16);
        break;
      case 'stab':
        chordStab(ctx, bus, t, ev.midis, ev.dur * spb, 0.025);
        break;
      case 'arp':
        musicBoxBell(ctx, bus, t, midiFreq(ev.midi), 0.035);
        break;
      case 'clap':
        clapper(ctx, bus, t, ev.high ? 0.09 : 0.06, ev.high);
        break;
      case 'end':
        timers.push(
          setTimeout(() => {
            if (stopped) return;
            stopped = true;
            clearInterval(loop);
            setTimeout(() => master.disconnect(), 2500);
            onDone();
          }, Math.max(0, (t - ctx.currentTime) * 1000))
        );
        break;
      default:
    }
  };

  if (offline) {
    events.forEach((ev) => ev.kind !== 'end' && fire(ev));
    return () => {};
  }

  // Lên lịch trước ~0.6 giây, kiểm tra mỗi 100ms
  const pump = () => {
    if (stopped) return;
    const horizon = ctx.currentTime + 0.6;
    while (idx < events.length && t0 + events[idx].at * spb < horizon) fire(events[idx++]);
  };
  pump();
  const loop = setInterval(pump, 100);

  return () => {
    if (stopped) return;
    stopped = true;
    clearInterval(loop);
    timers.forEach(clearTimeout);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.15);
    setTimeout(() => master.disconnect(), 300);
  };
}

/* ---------- Nhạc nền theo nhịp (cho chế độ Gấu đọc theo nhạc) ---------- */

const GROOVE_CHORDS = ['C', 'Am', 'F', 'G'];

/**
 * Chạy nhạc nền liên tục theo nhịp: đồng dao có phách tre + bè trầm + hợp âm;
 * hát ru có hợp âm rải chậm. Vòng hợp âm C – Am – F – G, mỗi hợp âm 4 phách.
 * @returns {{ msUntilBeat: (multiple?: number) => number, duck: (on: boolean) => void, stop: () => void }}
 */
export function startGroove({ tempo, lullaby = false }) {
  const ctx = getAudioContext();
  if (!ctx) return { msUntilBeat: () => 0, duck: () => {}, stop: () => {} };

  const master = ctx.createGain();
  master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor();
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  wet.gain.value = lullaby ? 0.38 : 0.2;
  const reverb = ctx.createConvolver();
  reverb.buffer = getReverb(ctx);
  dry.connect(master);
  wet.connect(reverb).connect(master);
  master.connect(comp).connect(ctx.destination);
  const bus = ctx.createGain();
  bus.connect(dry);
  bus.connect(wet);

  const spb = 60 / tempo;
  const t0 = ctx.currentTime + 0.1;
  let nextBeat = 0;
  let stopped = false;

  const scheduleBeat = (b) => {
    const t = t0 + b * spb;
    const chord = CHORDS[GROOVE_CHORDS[Math.floor(b / 4) % GROOVE_CHORDS.length]];
    const inBar = b % 4;
    if (lullaby) {
      if (inBar === 0) musicBoxBell(ctx, bus, t, midiFreq(chord.bass), 0.04);
      musicBoxBell(ctx, bus, t + spb * 0.5, midiFreq(chord.voicing[(inBar + 1) % 3] + 12), 0.025);
    } else {
      if (inBar === 0 || inBar === 2) bassNote(ctx, bus, t, midiFreq(chord.bass), spb * 0.9, 0.14);
      chordStab(ctx, bus, t + spb * 0.5, chord.voicing, spb * 0.3, 0.02);
      clapper(ctx, bus, t, inBar === 0 ? 0.09 : 0.055, inBar % 2 === 0);
    }
  };

  const pump = () => {
    if (stopped) return;
    const horizon = ctx.currentTime + 0.6;
    while (t0 + nextBeat * spb < horizon) scheduleBeat(nextBeat++);
  };
  pump();
  const loop = setInterval(pump, 100);

  return {
    /** Số ms tới phách kế tiếp chia hết cho `multiple` (vd 2 = đầu nửa ô nhịp) */
    msUntilBeat(multiple = 1) {
      const nowBeat = (ctx.currentTime - t0) / spb;
      let target = Math.ceil(nowBeat + 0.05);
      while (target % multiple !== 0) target += 1;
      return Math.max(0, (t0 + target * spb - ctx.currentTime) * 1000);
    },
    /** Nhỏ nhạc lại khi Gấu đang đọc */
    duck(on) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(on ? 0.35 : 0.9, now + 0.12);
    },
    stop() {
      if (stopped) return;
      stopped = true;
      clearInterval(loop);
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.2);
      setTimeout(() => master.disconnect(), 400);
    }
  };
}
