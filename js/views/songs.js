/**
 * Bài hát thiếu nhi View
 * - Thư viện đồng dao, bài hát Gấu Mây và hát ru
 * - "Hát theo nhạc": hộp nhạc chơi giai điệu theo dấu thanh, sáng từng tiếng để bé & Ba Mẹ hát theo
 * - "Gấu đọc theo nhạc": giọng đọc (Google Cloud TTS nếu Ba Mẹ đã gắn khóa) đọc từng câu đúng phách, nhạc nền nhỏ lại khi đọc
 * - Ba Mẹ gắn file bài hát có lời cho từng bài (lưu trên máy)
 * - Ba Mẹ tự thu giọng hát thật cho từng bài (lưu offline trong IndexedDB)
 * - Ba Mẹ tự thêm bài (tên + lời), lưu trên máy, sửa/xóa được
 */

import {
  SONGS,
  SONG_FILTERS,
  SONG_KIND_LABELS,
  CUSTOM_SONG_LIMITS,
  buildCustomSong,
  melodyForLine,
  melodyForSong,
  isLullabySong,
  getSongById
} from '../data/songs.js';
import {
  deleteParentRecording,
  getCustomSongs,
  getParentRecording,
  listParentRecordingIds,
  removeCustomSong,
  saveCustomSong,
  saveParentRecording
} from '../services/storage.js';
import { playBlob, playSfx, prefetchAiParagraph, speakText, stopSpeaking } from '../services/audio.js';
import { playSong, startGroove } from '../services/musicBox.js';
import { startParentRecording, stopActiveListening } from '../services/voice.js';

function songRecordingKey(songId) {
  return `song_${songId}`;
}

function songFileKey(songId) {
  return `songfile_${songId}`;
}

const MAX_SONG_FILE_MB = 40;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function renderSongsView(container, { spawnStars, showToast, onPause, params = {} }) {
  let activeFilter = SONG_FILTERS.some((f) => f.id === params.filter) ? params.filter : 'all';
  const allSongs = () => [...getCustomSongs(), ...SONGS];
  const findSong = (id) => getSongById(id, getCustomSongs());
  let activeSongId = findSong(params.songId) ? params.songId : null;
  let playMode = null; // 'music' | 'read' | 'parent' | null
  let playToken = 0;
  let loopOn = false;
  let isRecording = false;
  let activeRecorder = null;
  let recordedIds = new Set();
  let fileIds = new Set();

  let stopMusicBox = null;
  let groove = null;
  let isDisposed = false;

  function stopPlayback() {
    playToken += 1;
    if (groove) {
      groove.stop();
      groove = null;
    }
    if (stopMusicBox) {
      stopMusicBox();
      stopMusicBox = null;
    }
    playMode = null;
    stopSpeaking();
    container.querySelectorAll('.song-line.is-active, .song-syl.is-active').forEach((el) => el.classList.remove('is-active'));
    updateControls();
  }

  function stopRecorder() {
    if (activeRecorder) {
      activeRecorder.stop();
      activeRecorder = null;
    }
  }

  async function refreshRecorded() {
    const keys = new Set(await listParentRecordingIds());
    recordedIds = new Set(allSongs().filter((s) => keys.has(songRecordingKey(s.id))).map((s) => s.id));
    fileIds = new Set(allSongs().filter((s) => keys.has(songFileKey(s.id))).map((s) => s.id));
  }

  function filteredSongs(filterId = activeFilter) {
    if (filterId === 'all') return allSongs();
    return allSongs().filter((s) => s.kind === filterId);
  }

  /* ---------- Thư viện bài hát ---------- */
  function renderLibrary() {
    stopPlayback();
    const list = filteredSongs();
    container.innerHTML = `
      <section class="songs-view" aria-label="Bài hát thiếu nhi">
        <div class="section-header">
          <div>
            <h1 class="section-title">Bài hát thiếu nhi</h1>
            <p class="section-sub">${allSongs().length} bài đồng dao, hát ru và bài hát Gấu Mây. Bé nghe nhạc, xem chữ sáng lên và hát theo cùng Ba Mẹ.</p>
          </div>
          <button id="song-add" class="song-add-btn" type="button">➕ Ba Mẹ tự thêm bài</button>
        </div>

        <div class="category-tabs" role="tablist" aria-label="Lọc bài hát">
          ${SONG_FILTERS.map(
            (f) => `
            <button type="button" role="tab" aria-selected="${f.id === activeFilter}"
              class="category-tab ${f.id === activeFilter ? 'is-active' : ''}" data-filter="${f.id}">
              <span aria-hidden="true">${f.icon}</span>
              <span>${f.label} (${filteredSongs(f.id).length})</span>
            </button>`
          ).join('')}
        </div>

        ${
          list.length === 0
            ? `<div class="song-empty">
                <p>Chưa có bài nào. Ba Mẹ thêm bài bé thích (vd "Một con vịt"): gõ tên, lời bài hát rồi thu giọng hát nhé.</p>
                <button id="song-add-empty" class="song-btn song-btn--music" type="button">➕ Thêm bài đầu tiên</button>
              </div>`
            : ''
        }
        <div class="song-grid">
          ${list
            .map(
              (s) => `
            <button type="button" class="song-card song-card--${s.kind}" data-song="${s.id}">
              <span class="song-card__emoji" aria-hidden="true">${s.emoji}</span>
              <span class="song-card__body">
                <span class="song-card__title">${escapeHtml(s.title)}</span>
                <span class="song-card__meta">${SONG_KIND_LABELS[s.kind]} · ${s.lyrics.length} câu${
                  recordedIds.has(s.id) ? ' · 🎙️ Giọng Ba Mẹ' : ''
                }${fileIds.has(s.id) ? ' · 🎧 Có file hát' : ''}</span>
              </span>
              <span class="song-card__play" aria-hidden="true">▶</span>
            </button>`
            )
            .join('')}
        </div>
      </section>
    `;

    container.querySelectorAll('.category-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        playSfx('tap');
        activeFilter = tab.dataset.filter;
        renderLibrary();
      });
    });

    container.querySelectorAll('#song-add, #song-add-empty').forEach((btn) =>
      btn.addEventListener('click', () => {
        playSfx('tap');
        renderEditor(null);
      })
    );

    container.querySelectorAll('.song-card').forEach((card) => {
      card.addEventListener('click', () => {
        playSfx('page');
        activeSongId = card.dataset.song;
        renderPlayer();
      });
    });
  }

  /* ---------- Ba Mẹ tự thêm / sửa bài ---------- */
  function renderEditor(editId) {
    stopPlayback();
    stopRecorder();
    const editing = editId ? getCustomSongs().find((s) => s.id === editId) : null;
    container.innerHTML = `
      <section class="songs-view song-editor" aria-label="${editing ? 'Sửa bài hát' : 'Thêm bài hát'}">
        <div class="song-player__top">
          <button id="song-edit-cancel" class="small-action-btn" type="button">← ${editing ? 'Quay lại bài hát' : 'Danh sách bài hát'}</button>
        </div>
        <h1 class="section-title">${editing ? 'Sửa bài hát' : 'Ba Mẹ tự thêm bài'}</h1>
        <p class="section-sub">Bài chỉ lưu trên máy này. Sau khi lưu, Ba Mẹ bấm "Thu giọng hát" để bé nghe đúng giai điệu của bài.</p>

        <form id="song-edit-form" class="song-form" autocomplete="off">
          <label class="song-form__label" for="song-edit-title">Tên bài hát</label>
          <input id="song-edit-title" class="song-form__input" type="text" maxlength="${CUSTOM_SONG_LIMITS.title}"
            placeholder="Vd: Một con vịt" value="${editing ? escapeHtml(editing.title) : ''}" />

          <label class="song-form__label" for="song-edit-lyrics">Lời bài hát — mỗi câu một dòng</label>
          <textarea id="song-edit-lyrics" class="song-form__textarea" rows="9"
            placeholder="Câu thứ nhất&#10;Câu thứ hai&#10;Câu thứ ba">${editing ? escapeHtml(editing.lyrics.join('\n')) : ''}</textarea>
          <p class="song-form__hint">Tối đa ${CUSTOM_SONG_LIMITS.lines} câu, mỗi câu ngắn thôi để chữ sáng theo nhạc dễ nhìn.</p>

          <fieldset class="song-form__mood">
            <legend class="song-form__label">Kiểu bài</legend>
            <label><input type="radio" name="song-mood" value="vui" ${!editing || editing.mood !== 'ru' ? 'checked' : ''} /> 🎵 Bài vui</label>
            <label><input type="radio" name="song-mood" value="ru" ${editing && editing.mood === 'ru' ? 'checked' : ''} /> 🌙 Hát ru (chậm, êm)</label>
          </fieldset>

          <p id="song-edit-error" class="song-form__error" role="alert" hidden></p>
          <button class="song-btn song-btn--music" type="submit">💾 Lưu bài hát</button>
        </form>
      </section>
    `;

    container.querySelector('#song-edit-cancel').addEventListener('click', () => {
      playSfx('tap');
      if (editing) renderPlayer();
      else renderLibrary();
    });

    container.querySelector('#song-edit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const { song, error } = buildCustomSong({
        id: editing ? editing.id : null,
        title: container.querySelector('#song-edit-title').value,
        lyricsText: container.querySelector('#song-edit-lyrics').value,
        mood: container.querySelector('input[name="song-mood"]:checked')?.value
      });
      const errEl = container.querySelector('#song-edit-error');
      if (error) {
        errEl.textContent = error;
        errEl.hidden = false;
        return;
      }
      saveCustomSong(song);
      playSfx('celebrate');
      if (showToast) showToast(editing ? 'Đã lưu thay đổi.' : `Đã thêm bài "${song.title}". Ba Mẹ thu giọng hát nhé!`);
      activeFilter = 'custom';
      activeSongId = song.id;
      renderPlayer();
    });
  }

  /* ---------- Trình phát bài hát ---------- */
  function renderPlayer() {
    stopPlayback();
    const song = findSong(activeSongId);
    if (!song) {
      renderLibrary();
      return;
    }
    const list = filteredSongs().some((s) => s.id === song.id) ? filteredSongs() : allSongs();
    const idx = list.findIndex((s) => s.id === song.id);
    const hasParent = recordedIds.has(song.id);
    const hasFile = fileIds.has(song.id);

    container.innerHTML = `
      <section class="songs-view song-player song-player--${song.kind}" aria-label="${escapeHtml(song.title)}">
        <div class="song-player__top">
          <button id="song-back" class="small-action-btn" type="button">← Danh sách bài hát</button>
          <span class="song-player__count">${idx + 1}/${list.length}</span>
        </div>

        <div class="song-player__head">
          <span class="song-player__emoji" aria-hidden="true">${song.emoji}</span>
          <div>
            <p class="song-player__kind">${SONG_KIND_LABELS[song.kind]}</p>
            <h1 class="song-player__title">${escapeHtml(song.title)}</h1>
            ${song.credit ? `<p class="song-player__credit">${escapeHtml(song.credit)}</p>` : ''}
          </div>
        </div>

        <div class="song-lyrics" aria-label="Lời bài hát">
          ${song.lyrics
            .map(
              (line, li) => `
            <p class="song-line" data-line="${li}">${melodyForLine(line)
              .map((n, si) => `<span class="song-syl" data-syl="${li}-${si}">${escapeHtml(n.text)}</span>`)
              .join(' ')}</p>`
            )
            .join('')}
        </div>

        <div class="song-controls" role="group" aria-label="Điều khiển bài hát">
          <button id="song-play-music" class="song-btn song-btn--music" type="button">🎵 Hát theo nhạc</button>
          <button id="song-play-read" class="song-btn song-btn--read" type="button">🥁 Gấu đọc theo nhạc</button>
          ${hasFile ? '<button id="song-play-file" class="song-btn song-btn--file" type="button">🎧 Nghe bài hát</button>' : ''}
          ${hasParent ? '<button id="song-play-parent" class="song-btn song-btn--parent" type="button">💛 Giọng Ba Mẹ</button>' : ''}
          <button id="song-stop" class="song-btn song-btn--stop" type="button" hidden>⏹ Dừng</button>
        </div>

        <div class="song-subcontrols">
          <button id="song-loop" class="small-action-btn ${loopOn ? 'is-on' : ''}" type="button" aria-pressed="${loopOn}">🔁 Lặp lại${loopOn ? ': bật' : ''}</button>
          <button id="song-prev" class="small-action-btn" type="button" ${idx <= 0 ? 'disabled' : ''}>← Bài trước</button>
          <button id="song-next" class="small-action-btn" type="button" ${idx >= list.length - 1 ? 'disabled' : ''}>Bài sau →</button>
        </div>

        <aside class="song-tip" aria-label="Gợi ý cho Ba Mẹ">
          <p class="song-tip__eyebrow">Ba Mẹ chơi cùng bé</p>
          <p class="song-tip__text">${escapeHtml(song.tip)}</p>
          <div class="song-tip__rec">
            <button id="song-rec" class="small-action-btn small-action-btn--rec ${isRecording ? 'is-recording' : ''}" type="button">
              ${isRecording ? '⏹ Dừng & Lưu' : hasParent ? '🎙️ Thu lại giọng hát' : '🎙️ Ba Mẹ thu giọng hát'}
            </button>
            ${hasParent && !isRecording ? '<button id="song-rec-del" class="small-action-btn" type="button">🗑 Xóa bản thu</button>' : ''}
          </div>
          <div class="song-tip__rec">
            <label class="small-action-btn small-action-btn--file" for="song-file-input">
              📎 ${hasFile ? 'Đổi file bài hát' : 'Gắn file bài hát (mp3…)'}
            </label>
            <input id="song-file-input" class="visually-hidden-input" type="file" accept="audio/*" />
            ${hasFile ? '<button id="song-file-del" class="small-action-btn" type="button">🗑 Gỡ file</button>' : ''}
          </div>
          <p class="song-tip__note">File bài hát có lời (vd bài nhà mình đã tải về) chỉ lưu trên máy này, bé nghe kèm chữ lời bài.</p>
          <p class="song-tip__note">Giọng đọc máy không hát được như người thật — giọng hát của Ba Mẹ luôn là "bản nhạc" bé thích nhất.</p>
          ${
            song.kind === 'custom'
              ? `<div class="song-tip__rec">
                  <button id="song-edit" class="small-action-btn" type="button">✏️ Sửa bài</button>
                  <button id="song-delete" class="small-action-btn" type="button">🗑 Xóa bài</button>
                </div>`
              : ''
          }
        </aside>
      </section>
    `;

    container.querySelector('#song-back').addEventListener('click', () => {
      playSfx('tap');
      stopRecorder();
      activeSongId = null;
      renderLibrary();
    });

    container.querySelector('#song-play-music').addEventListener('click', () => startMusic(song));
    container.querySelector('#song-play-read').addEventListener('click', () => startReading(song));
    container.querySelector('#song-play-parent')?.addEventListener('click', () => startParent(song));
    container.querySelector('#song-play-file')?.addEventListener('click', () => startFile(song));

    container.querySelector('#song-file-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      if (!file.type.startsWith('audio/') && !/\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm)$/i.test(file.name)) {
        if (showToast) showToast('Ba Mẹ chọn file âm thanh (mp3, m4a…) nhé.');
        return;
      }
      if (file.size > MAX_SONG_FILE_MB * 1024 * 1024) {
        if (showToast) showToast(`File lớn quá (tối đa ${MAX_SONG_FILE_MB} MB).`);
        return;
      }
      try {
        await saveParentRecording(songFileKey(song.id), file);
        fileIds.add(song.id);
        playSfx('celebrate');
        if (showToast) showToast('Đã gắn file bài hát. Bấm "Nghe bài hát" nhé!');
      } catch {
        if (showToast) showToast('Không lưu được file (máy có thể đã hết dung lượng).');
      }
      renderPlayer();
    });

    container.querySelector('#song-file-del')?.addEventListener('click', async () => {
      if (!window.confirm('Gỡ file bài hát đã gắn cho bài này?')) return;
      stopPlayback();
      await deleteParentRecording(songFileKey(song.id));
      fileIds.delete(song.id);
      playSfx('tap');
      if (showToast) showToast('Đã gỡ file bài hát.');
      renderPlayer();
    });
    container.querySelector('#song-stop').addEventListener('click', () => {
      playSfx('tap');
      stopPlayback();
    });

    container.querySelector('#song-loop').addEventListener('click', (e) => {
      loopOn = !loopOn;
      e.currentTarget.classList.toggle('is-on', loopOn);
      e.currentTarget.setAttribute('aria-pressed', String(loopOn));
      e.currentTarget.textContent = `🔁 Lặp lại${loopOn ? ': bật' : ''}`;
    });

    const goTo = (offset) => {
      const next = list[idx + offset];
      if (!next) return;
      playSfx('page');
      activeSongId = next.id;
      renderPlayer();
    };
    container.querySelector('#song-prev').addEventListener('click', () => goTo(-1));
    container.querySelector('#song-next').addEventListener('click', () => goTo(1));

    container.querySelector('#song-rec').addEventListener('click', async () => {
      if (isRecording && activeRecorder) {
        activeRecorder.stop();
        return;
      }
      stopPlayback();
      isRecording = true;
      renderPlayer();
      activeRecorder = await startParentRecording({
        maxMs: 180000,
        onDone: async ({ blob, error }) => {
          activeRecorder = null;
          isRecording = false;
          if (blob) await saveParentRecording(songRecordingKey(song.id), blob);
          if (isDisposed) return; // Ba Mẹ đã sang màn hình khác: chỉ lưu, không vẽ lại
          if (error) {
            if (showToast) showToast(error);
          } else if (blob) {
            recordedIds.add(song.id);
            playSfx('celebrate');
            if (showToast) showToast('Đã lưu giọng hát của Ba Mẹ cho bài này!');
          }
          if (activeSongId === song.id) renderPlayer();
        }
      });
      if (!activeRecorder && isRecording && !isDisposed) {
        isRecording = false;
        renderPlayer();
      }
    });

    container.querySelector('#song-edit')?.addEventListener('click', () => {
      playSfx('tap');
      renderEditor(song.id);
    });

    container.querySelector('#song-delete')?.addEventListener('click', async () => {
      if (!window.confirm(`Xóa bài "${song.title}" cùng bản thu và file bài hát đã gắn?`)) return;
      stopRecorder();
      removeCustomSong(song.id);
      await deleteParentRecording(songRecordingKey(song.id));
      await deleteParentRecording(songFileKey(song.id));
      recordedIds.delete(song.id);
      fileIds.delete(song.id);
      playSfx('tap');
      if (showToast) showToast('Đã xóa bài hát.');
      activeSongId = null;
      renderLibrary();
    });

    container.querySelector('#song-rec-del')?.addEventListener('click', async () => {
      await deleteParentRecording(songRecordingKey(song.id));
      recordedIds.delete(song.id);
      playSfx('tap');
      if (showToast) showToast('Đã xóa bản thu giọng hát.');
      renderPlayer();
    });

    if (params.autoPlay && params.songId === song.id) {
      params.autoPlay = false;
      startMusic(song);
    }
  }

  function updateControls() {
    const stopBtn = container.querySelector('#song-stop');
    if (!stopBtn) return;
    stopBtn.hidden = !playMode;
    container.querySelector('#song-play-music')?.classList.toggle('is-playing', playMode === 'music');
    container.querySelector('#song-play-read')?.classList.toggle('is-playing', playMode === 'read');
    container.querySelector('#song-play-parent')?.classList.toggle('is-playing', playMode === 'parent');
    container.querySelector('#song-play-file')?.classList.toggle('is-playing', playMode === 'file');
  }

  function highlight(lineIdx, sylIdx = null) {
    container.querySelectorAll('.song-line').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.line) === lineIdx);
    });
    container.querySelectorAll('.song-syl.is-active').forEach((el) => el.classList.remove('is-active'));
    if (sylIdx !== null) {
      container.querySelector(`[data-syl="${lineIdx}-${sylIdx}"]`)?.classList.add('is-active');
    }
    const lineEl = container.querySelector(`.song-line[data-line="${lineIdx}"]`);
    if (lineEl && (sylIdx === 0 || sylIdx === null)) {
      lineEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function finishRound(song, token, replay) {
    if (token !== playToken) return;
    if (loopOn) {
      replay(song);
      return;
    }
    stopPlayback();
    const lyricsEl = container.querySelector('.song-lyrics');
    if (lyricsEl && spawnStars) {
      const rect = lyricsEl.getBoundingClientRect();
      spawnStars(rect.left + rect.width / 2, rect.top + 30, 5);
    }
  }

  /* Hộp nhạc chơi giai điệu (kèm đệm), sáng từng tiếng */
  function startMusic(song) {
    stopPlayback();
    playMode = 'music';
    const token = playToken;
    updateControls();
    stopMusicBox = playSong({
      lines: melodyForSong(song),
      tempo: song.tempo,
      lullaby: isLullabySong(song),
      onNote: (li, si) => {
        if (token === playToken) highlight(li, si);
      },
      onDone: () => {
        stopMusicBox = null;
        finishRound(song, token, startMusic);
      }
    });
  }

  /* Gấu đọc từng câu đúng phách trên nền nhạc (nhạc nhỏ lại khi đọc) */
  async function startReading(song) {
    stopPlayback();
    playMode = 'read';
    const token = playToken;
    updateControls();
    const isLullaby = isLullabySong(song);
    const rate = isLullaby ? 0.82 : 0.9;
    const myGroove = startGroove({ tempo: song.tempo, lullaby: isLullaby });
    groove = myGroove;
    prefetchAiParagraph(song.lyrics[0]);

    // Dạo đầu 1 ô nhịp (4 phách) rồi mới đọc
    await wait(myGroove.msUntilBeat(4));
    for (let li = 0; li < song.lyrics.length; li++) {
      if (token !== playToken) return;
      if (song.lyrics[li + 1]) prefetchAiParagraph(song.lyrics[li + 1]);
      highlight(li);
      myGroove.duck(true);
      await speakText(song.lyrics[li], { rateOverride: rate });
      if (token !== playToken) return;
      myGroove.duck(false);
      // Câu sau bắt đầu ở đầu nửa ô nhịp kế tiếp để giữ đúng nhịp phách
      await wait(myGroove.msUntilBeat(2));
    }
    if (token !== playToken) return;
    await wait(myGroove.msUntilBeat(4));
    finishRound(song, token, startReading);
  }

  /* Phát file bài hát Ba Mẹ đã gắn */
  async function startFile(song) {
    stopPlayback();
    const blob = await getParentRecording(songFileKey(song.id));
    if (!blob) return;
    playMode = 'file';
    const token = playToken;
    updateControls();
    container.querySelectorAll('.song-line').forEach((el) => el.classList.add('is-active'));
    const ok = await playBlob(blob);
    if (!ok && token === playToken && showToast) showToast('Máy không phát được file này, Ba Mẹ thử file mp3 nhé.');
    finishRound(song, token, startFile);
  }

  /* Phát giọng hát Ba Mẹ đã thu */
  async function startParent(song) {
    stopPlayback();
    const blob = await getParentRecording(songRecordingKey(song.id));
    if (!blob) return;
    playMode = 'parent';
    const token = playToken;
    updateControls();
    container.querySelectorAll('.song-line').forEach((el) => el.classList.add('is-active'));
    await playBlob(blob);
    finishRound(song, token, startParent);
  }

  // Hết giờ chơi: tắt nhạc và ngừng thu
  onPause?.(() => {
    stopRecorder();
    stopPlayback();
  });

  // Khởi chạy
  refreshRecorded().then(() => {
    if (activeSongId) renderPlayer();
    else renderLibrary();
  });
  container.innerHTML = '<section class="songs-view"><p class="section-sub">Đang mở bài hát…</p></section>';

  return () => {
    isDisposed = true;
    playToken += 1;
    if (groove) {
      groove.stop();
      groove = null;
    }
    if (stopMusicBox) {
      stopMusicBox();
      stopMusicBox = null;
    }
    stopRecorder();
    stopActiveListening();
    stopSpeaking();
  };
}
