# AGENTS.md — `comnepnat/hoctiengviet` (Bi Bô)

> Antigravity repository guide. Default branch: **`main`**.

## 1. Overview & Purpose

- **Name**: `bi-bo-hoc-noi-tu-nhien` v`1.2.0` (`Bi Bô — Học Nói Tự Nhiên Cho Bé`)
- **Purpose**: Low-stimulation, Montessori & Hanen (*It Takes Two to Talk*) inspired Vietnamese speech-learning PWA featuring talking picture cards, no-penalty Listen & Find game, interactive daily watercolor scenes, abridged/full fairy tales, nursery rhymes/lullabies with a tone-contour music box, offline natural-language command bar (*Hỏi Gấu Mây*), and a gated Parent Corner (*Góc Ba Mẹ*) with recording studio, word diary, regional dialect switching, screen-time wind-down, and `.bibo` backup/restore.
- **Target audience**: Vietnamese-speaking toddlers **18–36 months** (`18-24`, `24-30`, `30-36`) and their parents.
- **Language**: Vietnamese (`lang="vi"`) throughout UI, content, comments, docs, and tests.
- **Distribution**: Zero-build static PWA (ES modules + Service Worker + Web App Manifest). No CI/CD, bundler, or hosting config files exist in the repo.

## 2. Tech Stack & Runtime Constraints

- **Dependencies**: Zero runtime/dev npm dependencies (`package.json` has `"type": "module"` and scripts only).
- **Frontend**: Vanilla HTML5, CSS3 (design tokens + bundled variable `.woff2` fonts), native ES modules (`<script type="module" src="./js/app.js">`).
- **Local fonts** (`styles/fonts.css`, SIL OFL 1.1): `Nunito` (200–1000) and `Baloo 2` (400–800) split into `vietnamese`/`latin` `.woff2` subsets. Zero external font/CDN calls.
- **Browser APIs**:
  - **Web Speech API**: `speechSynthesis` restricted strictly to `vi*` voices (never falls back to non-Vietnamese). Optional `SpeechRecognition` / `webkitSpeechRecognition` (`vi-VN`).
  - **Web Audio API**: `AudioContext` (optional `OfflineAudioContext`) for gentle SFX (32 keys), ambient lullaby loop, marimba/flute/clapper music box, and mic analyser (`fftSize = 256`).
  - **MediaRecorder & getUserMedia**: Toddler echo (~`3.4s` cards / `3.2s` stories & fairy tales) and parent studio (`4.5s` vocab, `90s` fairy tale page, `180s` songs), stored as `mimeType || 'audio/webm'`.
  - **Optional cloud TTS** (`POST`, `9000ms` timeout, cached in IndexedDB):
    - Google Cloud TTS (`X-Goog-Api-Key`; fallback `Chirp3-HD-Aoede` → `Neural2-A` → `Wavenet-A` → `Standard-A`).
    - OpenAI TTS (`model: 'tts-1'`, `Bearer`).
    - ElevenLabs (`model_id: 'eleven_multilingual_v2'`, `xi-api-key`).
  - **Background / lock-screen audio**: Shared `<audio playsinline preload="auto">` unlocked with silent WAV URI, `navigator.mediaSession`, `navigator.wakeLock`.
  - **Storage & sharing**: `localStorage`, `indexedDB`, best-effort `navigator.storage.persist()`, Web Share API with `<a download>` fallback.
- **PWA / Offline**: `manifest.json` (`start_url: "./index.html"`, `display: "standalone"`, `orientation: "portrait"`, `#FFFBF2`). `sw.js` `CACHE_NAME = 'bi-bo-v15'`, precaches **74** entries.
- **Verified runtime**: Node `v22.23.5`, Python `3.12.16`.

## 3. Directory & Module Map (81 files, excl. `.git/`)

### Root (5 files)
- `index.html` (92 L) — Shell, sticky top bar, `#main-content`, `#celebration-layer`, `#toast-banner`, `#parent-gate-modal`, `#bedtime-overlay`.
- `manifest.json` (37 L) — PWA manifest referencing SVG/PNG icons.
- `package.json` (12 L) — Scripts `dev`, `start`, `test`; zero deps.
- `README.md` (73 L) — VI feature overview, Google Cloud TTS setup/key restriction tips, run/test commands.
- `sw.js` (129 L) — Service Worker (`bi-bo-v15`), 74 precached entries.

### `styles/` (4 CSS files)
- `styles/fonts.css` — Local `@font-face` for `Nunito` & `Baloo 2`.
- `styles/tokens.css` — Warm watercolor palette (`--bg-paper: #FFFBF2`), inks, radii, shadows, spacing, motion curves.
- `styles/base.css` — Reset, `.app-shell` (`max-width: 980px`), sticky `.top-bar`, keyframes, `prefers-reduced-motion`.
- `styles/components.css` (3,204 L) — All views, drawers, OLED curtain, modals, responsive breakpoints (`760/640/560/520/480px`).

### `js/` (30 ES modules)
- **Entry**: `js/app.js` (382 L) — SPA router (`home`, `cards`, `listen`, `stories`, `fairytales`, `songs`, `parents`), `showToast`, `spawnStars`, Parent Gate (hold + random addition `5..9 + 6..9`, 2s wrong lockout), screen-time timer (`1000ms` tick, `5000ms` save), `bibo:missing-vi-voice` listener (60s throttle), SW registration, initial `applyDialect()`.
- **`js/data/` (10 files)**:
  - `curriculum.js` (677 L) — Core 5 categories / 30 words; aggregates to **12 categories / 92 words / 82 quiz words** (`AGE_STAGES`, `CATEGORIES`, `VOCABULARY`, `QUIZ_VOCABULARY`, `getVocabById`, `getVocabByCategory`, `getStageMeta`).
  - `vocabExtra.js` (152 L) — `actions` (12 verbs) & `social` (10 words, `quiz: false`).
  - `vocabMore.js` (279 L) — `clothes` (8), `home` (12), `feelings` (7, `minStage: '24-30'`), `colors` (8, `minStage: '24-30'`, `swatch`), `numbers` (5, `minStage: '30-36'`, `count`).
  - `stories.js` (323 L) — `DAILY_STORIES` (4 scenes: `morning`, `park`, `mealtime`, `bedtime`, 5 `%x/%y` hotspots each).
  - `fairytales.js` (810 L) — `FAIRYTALE_FILTERS`, 6 core tales, aggregates **22 `FAIRY_TALES`** (11 `vietnam`, 11 `world`, 17 `bedtimeFriendly`, 5–7 pages each).
  - `fairytalesExtra.js` (1,296 L) — 10 extra tales (5 VN + 5 world).
  - `fairytalesMore.js` (661 L) — 6 more tales (3 VN + 3 world).
  - `fairytalesShort.js` (185 L) — `FAIRY_TALES_SHORT` (22 keys matching page counts; 2–3 short sentences/page, ≤8 words/sentence) & `getShortPage(storyId, pageIdx)`.
  - `songs.js` (808 L) — **34 `SONGS`** (`9` `dongdao`, `5` `gaumay`, `5` `thegioi`, `15` `hatru`; 6 with explicit `melody`: `ngoi-sao-nho`, `be-ngu-day-chua`, `cheo-thuyen`, `trang-trai`, `cuu-con`, `ru-brahms`); `CUSTOM_SONG_LIMITS` (`title: 60`, `lines: 40`, `lineLength: 80`); `detectTone`, `isLullabySong`, `melodyForLine`, `melodyForSong`, `melodyForSongLine`, `getSongById`, `buildCustomSong`.
  - `parentTips.js` (105 L) — `DAILY_PARENT_TIPS` (7), `SPEECH_MILESTONES` (3 stages), `WHEN_TO_SEEK_HELP`.
- **`js/illustrations/` (1)**: `art.js` (563 L) — `ART_MAP` (**34** `160x160` inline SVGs), `colorArt`, `numberArt`, `emojiArt`, `getIllustration(id)` (fallback `ART_MAP.meo`).
- **`js/services/` (10)**:
  - `storage.js` (246 L) — `localStorage` + `IndexedDB` CRUD (`loadState`, `saveState`, custom songs, AI keys, `toggleSpokenWord`, `saveWordStat`, `markFairyTaleRead`, parent recordings, AI TTS cache).
  - `audio.js` (885 L) — `AI_VOICE_PRESETS`, Web Audio SFX/ambient lullaby, `scoreVietnameseVoice` ranking, `unlockBackgroundAudio`, `updateMediaSession`, `acquireWakeLock`, `speakText`, `speakNaturalParagraph`, `speakVocabCard`, `prefetchAiParagraph`, `resetAiVoiceSession`, `testAiVoice`.
  - `voice.js` (368 L) — `stopActiveListening`, `startToddlerListening`, `startParentRecording`, `isCommandListeningSupported`, `listenForCommand`.
  - `musicBox.js` (429 L) — Polyphonic Web Audio accompaniment (`marimba`, `musicBoxBell`, `softFlute`, `bassNote`, `chordStab`, `clapper`, procedural reverb + compressor, `0.6s` lookahead / `100ms` tick); `arrangeChords`, `playSong`, `startGroove`.
  - `intent.js` (610 L) — Offline VI rule-based NL parser (*Hỏi Gấu Mây*); `normalizeAccented`, `stripDiacritics`, `parseIntent`, `NL_SUGGESTIONS`.
  - `dialect.js` (139 L) — North/South substitution with contextual exclusions (`DIALECTS`, `localizeText`, `applyDialect`).
  - `speechMatch.js` (72 L) — Tone-sensitive matcher (`hòa` == `hoà`, rejects standalone fillers); `matchSpokenWord` → `'word' | 'sound' | 'near' | 'none'`.
  - `practice.js` (90 L) — Weighted SRS (`REVIEW_DAYS = [0, 1, 3, 7, 14]`), `LOOKALIKES` + `SAME_CATEGORY_ONLY` (`colors`, `numbers`) guards; `fitsStage`, `practiceWeight`, `canShareRound`, `pickRound`, `nextWordStat`.
  - `screenTime.js` (54 L) — Pure usage counter (`REST_MS = 30 min`, `EXTEND_MS = 5 min`, `MAX_STEP_MS = 3000 ms`).
  - `backup.js` (154 L) — Binary `.bibo` archive (`BIBOBK01` + uint32LE len + JSON manifest + raw blobs); `cleanBackupState`, `mergeBackupState`, `buildBackup`, `parseBackup`, `backupFileName`.
- **`js/views/` (8)**:
  - `home.js` (352 L), `cards.js` (360 L), `categoryTabs.js` (9 L, `centerActiveTab`), `listenGame.js` (136 L), `stories.js` (264 L), `fairytales.js` (1,245 L, incl. OLED blackout `Chỉ nghe`), `songs.js` (602 L, 4 modes: `music`/`read`/`file`/`parent`, max attachment `40 MB`), `parents.js` (874 L, 5 tabs: `settings`, `voice`, `diary`, `tips`, `backup`).

### `tests/` (3 files, `node:test`)
- `tests/content.test.mjs` (188 L) — Vocab word-lengths/SFX/art, quiz exclusions, short fairy-tale parity, dialect round-trip, songs/tone/melody validation.
- `tests/intent.test.mjs` (99 L) — NL intent parsing (accented/unaccented, sounds, categories, parent gate, custom songs, quotes).
- `tests/services.test.mjs` (187 L) — `matchSpokenWord`, `screenTime`, `practice` (3000-round fuzz/stage), `.bibo` round-trip/corruption/no-key check, VI-only voice ranking, `sw.js` completeness.

### `assets/` (39 files, 2.5 MB; zero audio files)
- `assets/icon.svg` (1 KB), `assets/icons/` (4 PNGs: `apple-touch-icon`, `icon-192`, `icon-512`, `icon-maskable-512`).
- `assets/fonts/` (4 `.woff2` + 2 `OFL-*.txt`).
- `assets/images/` (28 files: 15 `.webp`, 13 `.svg`): 2 mascots (`mascot-bear.webp`, `mascot-sleepy.webp`), 4 daily scenes (`scene-*.webp`), 22 fairy-tale covers (`fairy-<slug>.{webp|svg}` — 9 `.webp`, 13 `.svg`).

## 4. Architecture, State & Data Flow

- **`localStorage` keys**:
  - `bi_bo_state_v1` (`STATE_KEY`): `ageStage` (`'18-24'`), `speechRate` (`0.92`), `selectedVoiceURI`, `voiceProvider` (`'browser'`), `aiApiKey` (legacy), `aiApiKeys` (`{ google, openai, elevenlabs }`), `aiVoiceId` (`'nova'`), `storyAmbientMusic` (unused), `spokenWords`, `spokenDates`, `wordStats` (`{id: {streak, last}}`), `lastBackupAt`, `readFairyTales`, `fairyBedtimeMode`, `fairyShortMode` (`null`), `fairyStoryRate` (`0.94`), `timerMinutes` (`15`), `echoEnabled` (`true`), `dailyTipIndex`, `dialect` (`'goc'`), `customSongs`.
  - `bi_bo_screen_time_v1` (`USAGE_KEY`): `{ usedMs, lastActiveAt }`. Resets after 30 min idle or clock rollback.
- **IndexedDB `bi_bo_parent_voices_db` (v2)**:
  - `recordings`: keys `<vocabId>`, `ft_<storyId>_p<pageIdx>`, `song_<songId>`, `songfile_<songId>` (max `40 MB`).
  - `ai_tts_cache`: keys `${provider}::${voiceId}::${text.trim()}` → audio `Blob`.
- **Voice fallback chain**:
  - Cards: parent recording (skipped in slow mode) → AI TTS (if key & fail streak `< 3`, cache first) → top-ranked `vi*` browser voice.
  - Fairy tales: parent page recording (`startPara === 0 && !isShortMode()`) → AI TTS w/ prefetch → chunked sentence/dialogue speech.
  - Ranking (`scoreVietnameseVoice`): `vi*` +50, `natural`/`neural` +110, `premium`/`enhanced`/`siri` +85, `google` +75, `online` +45, `linh` +45, `hoaimy` +40, `namminh` +28; `espeak`/`festival` −60, legacy `microsoft an` −35.
- **Concurrency tokens**: `speechTurn` (`audio.js`), `narrationToken` (`fairytales.js`), `playToken` (`songs.js`).
- **Music box (`musicBox.js`)**: Vietnamese tones mapped to C major pentatonic (`G3..D5`: `nang:2, huyen:3, hoi:4, ngang:5, sac:6, nga:7`), max step `±2`, chords `C, G, F, Am, Dm, Em` ending on `C`. `startGroove` loops `C–Am–F–G` with `duck(true)` (`0.35` vs `0.9` gain) while reading.
- **Parent Gate**: Hold button OR random addition (`5..9 + 6..9`, 2s wrong lockout). Protects `parents` view, 5-min timer extension, and `PARENT_ONLY_WORDS` NL commands.
- **`.bibo` backup format**: `'BIBOBK01'` + uint32LE manifest length + UTF-8 JSON manifest (`{ app: 'bi-bo', version: 1, createdAt, state, recordings }`) + raw blobs. Unions `spokenWords`/`readFairyTales`, keeps earliest `spokenDates`, newest `wordStats.last`; excludes API keys & device voice settings.
- **`sw.js` caching**: `install` reloads all 74 `ASSETS` (`cache: 'reload'`); `activate` removes old caches; `fetch` (`GET`) uses cache-first for cross-origin, network-first (`cache: 'no-cache'`) for same-origin with cache → `./index.html` → `504 Offline` fallback.

## 5. Data Schemas (`js/data/`)

```js
// Vocab item (curriculum.js / vocabExtra.js / vocabMore.js)
{ id: 'meo', category: 'animals', word: 'Mèo', sound: 'Meo meo!', slowText: 'Meo... meo... Con... mèo',
  tint: '#FBECE6', sfx: 'cat',
  phrases: { '18-24': '...', '24-30': '...', '30-36': '...' },
  quizPrompt: { '18-24': '...', '24-30': '...', '30-36': '...' }, parentCue: '...' }
// Optional: emoji, swatch, count (1..5), quiz: false, minStage: '24-30'|'30-36', noise: false

// Song item (songs.js)
{ id: 'ngoi-sao-nho', title: '...', kind: 'thegioi', emoji: '✨', tempo: 96, credit: '...',
  lyrics: ['...'], melody: ['C4 C4 G4 G4 A4 A4 G4:2', ...], tip: '...' }

// Daily scene (stories.js)
{ id: 'morning', title: '...', subtitle: '...', image: './assets/images/scene-morning.webp', introVoice: '...',
  hotspots: [{ id: 'sun', x: 33, y: 26, icon: '☀️', word: 'Ông mặt trời', sfx: 'sparkle', lines: { '18-24': '...', '24-30': '...', '30-36': '...' }, prompt: '...' }] }

// Fairy tale (fairytales*.js + FAIRY_TALES_SHORT[id]: string[][])
{ id: 'cay-khe', title: '...', shortTitle: 'Cây Khế', origin: 'vietnam', originLabel: 'Cổ tích Việt Nam',
  bedtimeFriendly: true, readMinutes: 6, moralTag: '...', image: './assets/images/fairy-cay-khe.webp',
  themeColor: '#FDF4DE', accentColor: '#C58A21',
  pages: [{ title: '...', emoji: '🌳', sfx: 'warm', paragraphs: ['...'], funPhrase: '...', echoWord: '...', parentPrompt: { '18-24': '...', '24-30': '...', '30-36': '...' } }],
  ending: { moral: '...', questions: ['...'] } }
```

## 6. Build, Run & Test Commands

```bash
npm run dev    # python3 -m http.server 4173
npm start      # npx -y serve -l 4173 .
npm test       # node --test tests/*.test.mjs (verified: 100/100 pass, ~371 ms)
```
No build, lint, typecheck, or deploy scripts exist.

## 7. Coding Conventions & Authoring Rules

- **Mandatory `sw.js` sync**: Update `ASSETS` (enforced by `tests/services.test.mjs`) and bump `CACHE_NAME` (`'bi-bo-v15'`) whenever files under `js/`, `styles/`, or `assets/` (excl. `.txt`) change.
- **Content constraints** (enforced by `tests/content.test.mjs`):
  - Vocab: unique `id`, valid `category`, `phrases` max words (`18-24` ≤5, `24-30` ≤5, `30-36` ≤7), valid `sfx` from 32-item `VALID_SFX`, `parentCue`, illustration (`ART_MAP[id]`/`emoji`/`swatch`/`count`). Set `quiz: false` for abstract words and `noise: false` for non-sound cues.
  - Fairy tales: unique `id`, matching `FAIRY_TALES_SHORT[id]` page count (2–3 sentences/page, ≤8 words/sentence), ≥2 paragraphs/page, valid `sfx`, `parentPrompt` for all 3 stages, `ending.questions.length > 0`.
  - Songs: unique `id`, valid `kind`, ≥2 lyric lines, `tip`, `tempo > 40`. Explicit `melody` requires `credit`, line/syllable parity, notes in `KNOWN_NOTES` (`G3, A3, C4, D4, E4, F4, G4, A4, B4, C5, D5`).
- **UX tone**: Zero harsh errors for toddlers; praise every attempt; keep API keys, settings, and recording behind Parent Gate.

## 8. Verified Pitfalls & Edge Cases

1. **Stale fairy tale count** (`js/views/fairytales.js:608`): Voice drawer still reads *"16 truyện"* instead of **22**.
2. **Un-gated voice/API drawer** (`js/views/fairytales.js:540–615, 944–992`): Lets users alter provider/API keys without passing the Parent Gate (unlike `parents.js`/`intent.js`).
3. **Unescaped HTML interpolation**: `ft-voice-select` (`fairytales.js:573`) and `voiceInfo.label` (`parents.js:218`, `fairytales.js:551`) insert voice names/`aiVoiceId` unescaped; `parents.js:44` `escapeAttr` omits `'`.
4. **Hold-gate mismatch**: Labels say `"1,5 giây"` (`index.html:66`, `fairytales.js:183`), code divides by `1400` ms (`app.js:235`, `fairytales.js:226`).
5. **Blackout resume resets page** (`fairytales.js:204`): `stopNarration()` resets `activeParaIdx = -1`, so resuming in `Chỉ nghe` restarts at paragraph 0.
6. **Parent fairy-tale recordings skipped in short mode** (`fairytales.js:341`): Default `fairyShortMode: null` resolves to short mode for `ageStage !== '30-36'`.
7. **Unused state key**: `storyAmbientMusic` in `storage.js`/`backup.js` is unused by views.
8. **Combined recording count** (`parents.js:117, 150`): Counts all IndexedDB `recordings` keys together (`ft_*`, `song_*`, `songfile_*`, vocab).
9. **Empty `getVoices()` check** (`audio.js:307–311`): `hasDeviceVietnameseVoice()` returns `true` when `getVoices()` is `[]`.
10. **AI TTS circuit breaker** (`audio.js:680`): 3 consecutive errors silently fall back to device voice until `resetAiVoiceSession()`.
11. **`applyDialect()` scope**: Mutates `VOCABULARY`, `DAILY_STORIES`, `FAIRY_TALES`, `FAIRY_TALES_SHORT` in place (not `SONGS`); `intent.js` caches `VOCAB_ENTITIES` at import time.
12. **`musicBox.js` cached buffers**: `noiseBuffer`/`reverbBuffer` cache the first `AudioContext.sampleRate`.
13. **Minor quirks**: `songs.js` omits `centerActiveTab`; `songs.js:550,564` awaits IDB before bumping `playToken`; `audio.js:751–752` clamps rate to `[0.72, 1.15]` (comment says `>= 0.78`); `sw.js:85` swallows `cache.addAll` errors.
14. **Legacy migration** (`storage.js:44–53`): Old `aiApiKey` migrates into `aiApiKeys[provider]` (default `'google'`).

## 9. Account Migration & Setup Notes

- Zero `.env` files, secrets, or backend services. All user data stays in browser `localStorage` + `IndexedDB`.
- Optional Google Cloud TTS key is entered per device (restrict key to Cloud Text-to-Speech API + HTTP referrer; excluded from `.bibo` backups).
- Move user data across devices via *Góc Ba Mẹ → Sao lưu* (`.bibo` export/restore).
- `js/services/audio.js:561` mentions sibling project `English4kids` in a comment only (no code coupling).
- Dev/test requires only **Node.js** (`npm test`, no `npm install`).
