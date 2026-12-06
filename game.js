// PilahCepat — game.js
// Static, offline, no network. Data comes from items.js (embedded).
// Pure logic is exported for Node testing (module.exports guard at bottom);
// DOM wiring only runs when `document` exists.
'use strict';

/* ================= Pure logic (testable in Node) ================= */

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

/** Fall time in ms for one item at a given level (1-5). */
function fallDurationMs(level) {
  return 4200 - (Math.min(5, Math.max(1, level)) - 1) * 500;
}

/** Level (1-5) from elapsed ms in a 60s round: new level every 12s. */
function levelForElapsed(elapsedMs) {
  return Math.min(5, Math.floor(Math.max(0, elapsedMs) / 12000) + 1);
}

/** Score multiplier from current combo streak (after increment). */
function multiplierFor(combo) {
  return Math.min(3, 1 + Math.floor(Math.max(0, combo) / 5));
}

/** Points for a correct answer at the given combo. */
function pointsFor(combo) {
  return 100 * multiplierFor(combo);
}

/** Trap-spawn probability per level. */
function trapChance(level) {
  return [0, 0.15, 0.25, 0.4, 0.5, 0.6][Math.min(5, Math.max(1, level))];
}

/**
 * Pick the next item to spawn.
 * - Only items whose `level` <= current level.
 * - Trap items appear with probability trapChance(level).
 * - Never the same item twice in a row.
 */
function pickNextItem(items, level, rng, lastName) {
  const pool = items.filter((it) => it.level <= level);
  const traps = pool.filter((it) => it.trap);
  const plain = pool.filter((it) => !it.trap);
  let chosen = null;
  for (let attempt = 0; attempt < 8 && !chosen; attempt++) {
    const useTrap = traps.length > 0 && rng() < trapChance(level);
    const src = useTrap ? traps : (plain.length > 0 ? plain : traps);
    const cand = src[Math.floor(rng() * src.length)];
    if (cand.name !== lastName) chosen = cand;
  }
  if (!chosen) {
    const src = pool.filter((it) => it.name !== lastName);
    chosen = src[Math.floor(rng() * src.length)] || pool[0];
  }
  return chosen;
}

function accuracyPct(correct, answered) {
  return answered === 0 ? 0 : Math.round((correct / answered) * 100);
}

const PilahLogic = {
  mulberry32, shuffle, fallDurationMs, levelForElapsed,
  multiplierFor, pointsFor, trapChance, pickNextItem, accuracyPct,
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PilahLogic;
}

/* ================= i18n ================= */

const I18N = {
  id: {
    tagline: 'PILAH SAMPAH · 60 DETIK · INDONESIA',
    hud_score: 'Skor', hud_time: 'Waktu', hud_level: 'Level', hud_combo: 'Combo',
    stage_hint: 'Tekan “Mulai” untuk bermain.<br>Item sampah akan jatuh — masukkan ke tong yang benar!',
    bin_organik: 'Organik', bin_anorganik: 'Anorganik', bin_b3: 'B3', bin_residu: 'Residu',
    start_sub: 'Game arcade memilah sampah Indonesia. Seberapa cepat dan seberapa tepat kamu memilah?',
    howto_title: 'Cara main',
    howto_1: 'Item sampah jatuh satu per satu. Klik / ketuk item, lalu klik tong yang benar — atau seret item langsung ke tong.',
    howto_2: 'Jawaban benar beruntun menaikkan combo dan pengali poin (sampai ×3).',
    howto_3: 'Jawaban salah mereset combo — baca alasannya, itu yang bikin kamu makin jago.',
    howto_4: 'Awas item jebakan! Gelas kertas, struk belanja, dan sedotan bukan yang kamu kira.',
    howto_5: 'Ronde 60 detik, level 1–5. Tiap naik level, ada fakta sampah Indonesia.',
    start_play: '▶ Mulai main', start_practice: 'Mode latihan',
    start_note: 'Skor terbaik tersimpan di perangkat ini. Tanpa akun, tanpa internet.',
    fact_continue: 'Lanjut main', fact_kicker: 'Tahukah kamu? · Fakta Indonesia',
    end_title: 'Waktu habis!', end_sub: 'Ronde selesai. Ini hasilmu:',
    stat_correct: 'Benar', stat_accuracy: 'Akurasi', stat_maxcombo: 'Combo max',
    lb_title: 'Skor terbaik (perangkat ini)', end_again: 'Main lagi', end_menu: 'Menu utama',
    practice_next: 'Item berikutnya',
    pause_title: 'Jeda', pause_sub: 'Istirahat sebentar. Timer ikut berhenti.',
    pause_resume: 'Lanjut main', pause_btn: '⏸ Jeda',
    credit: 'Kategori mengikuti praktik pemilahan rumah tangga KLHK & bank sampah. Fakta bersumber dari KLHK/SIPSN & Jambeck dkk. (2015).',
    seconds: 'detik', streak: 'beruntun', sound_on: 'Suara: Nyala', sound_off: 'Suara: Mati',
    correct: 'Benar!', wrong: 'Salah —', missed: 'Terlewat!',
    correct_bin_is: 'masuk tong',
    new_best: 'Skor terbaik baru!',
    best_prefix: 'Terbaik:',
    practice_stats: (c, t) => `${c} / ${t} benar`,
    practice_title: 'Mode latihan',
    practice_hint: 'Tanpa timer. Jawab, baca alasannya, lanjut sesukamu.',
    level_up: (lvl) => `Level ${lvl}!`,
    item_falls: 'Sampah jatuh — pilih tongnya!',
    tap_item_first: 'Ketuk item dulu, lalu ketuk tong.',
    lb_empty: 'Belum ada skor. Main satu ronde dulu!',
    lb_entry: (score, acc) => `${score} poin · ${acc}% akurat`,
    source_prefix: 'Sumber: ',
  },
  en: {
    tagline: 'SORT WASTE · 60 SECONDS · INDONESIA',
    hud_score: 'Score', hud_time: 'Time', hud_level: 'Level', hud_combo: 'Combo',
    stage_hint: 'Press “Start” to play.<br>Waste items will fall — drop each into the right bin!',
    bin_organik: 'Organic', bin_anorganik: 'Recyclable', bin_b3: 'Hazardous', bin_residu: 'Residual',
    start_sub: 'An arcade game about sorting Indonesian waste. How fast — and how accurately — can you sort?',
    howto_title: 'How to play',
    howto_1: 'Waste items fall one by one. Click / tap an item, then click the right bin — or drag the item straight into a bin.',
    howto_2: 'Correct answers in a row build your combo and point multiplier (up to ×3).',
    howto_3: 'A wrong answer resets the combo — read the reason, that is how you get better.',
    howto_4: 'Watch out for trap items! Paper cups, receipts, and straws are not what you think.',
    howto_5: '60-second rounds, levels 1–5. Each level-up shows a fact about waste in Indonesia.',
    start_play: '▶ Start playing', start_practice: 'Practice mode',
    start_note: 'Best scores stay on this device. No account, no internet.',
    fact_continue: 'Keep playing', fact_kicker: 'Did you know? · Indonesia fact',
    end_title: 'Time’s up!', end_sub: 'Round over. Here is how you did:',
    stat_correct: 'Correct', stat_accuracy: 'Accuracy', stat_maxcombo: 'Max combo',
    lb_title: 'Best scores (this device)', end_again: 'Play again', end_menu: 'Main menu',
    practice_next: 'Next item',
    pause_title: 'Paused', pause_sub: 'Take a breather. The timer is stopped too.',
    pause_resume: 'Keep playing', pause_btn: '⏸ Pause',
    credit: 'Categories follow KLHK & waste-bank household sorting practice. Facts from KLHK/SIPSN & Jambeck et al. (2015).',
    seconds: 'sec', streak: 'streak', sound_on: 'Sound: On', sound_off: 'Sound: Off',
    correct: 'Correct!', wrong: 'Wrong —', missed: 'Missed!',
    correct_bin_is: 'goes in the',
    new_best: 'New best score!',
    best_prefix: 'Best:',
    practice_stats: (c, t) => `${c} / ${t} correct`,
    practice_title: 'Practice mode',
    practice_hint: 'No timer. Answer, read the reason, go at your own pace.',
    level_up: (lvl) => `Level ${lvl}!`,
    item_falls: 'Waste is falling — pick its bin!',
    tap_item_first: 'Tap the item first, then tap a bin.',
    lb_empty: 'No scores yet. Play one round first!',
    lb_entry: (score, acc) => `${score} pts · ${acc}% accurate`,
    source_prefix: 'Source: ',
  },
};

const BIN_LABEL_EN = { organik: 'Organic', anorganik: 'Recyclable', b3: 'Hazardous', residu: 'Residual' };
const BIN_LABEL_ID = { organik: 'Organik', anorganik: 'Anorganik', b3: 'B3', residu: 'Residu' };

/* ================= Audio (WebAudio synth, no files) ================= */

function createAudio() {
  let ctx = null;
  let muted = false;
  try { muted = localStorage.getItem('pilahcepat_muted') === '1'; } catch (e) { /* storage unavailable */ }

  function ensure() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) { ctx = null; }
    return ctx;
  }
  function tone(freq, delay, dur, type, vol) {
    if (muted) return;
    const a = ensure();
    if (!a) return;
    try {
      if (a.state === 'suspended') a.resume();
      const osc = a.createOscillator();
      const gain = a.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, a.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, a.currentTime + delay + dur);
      osc.connect(gain); gain.connect(a.destination);
      osc.start(a.currentTime + delay);
      osc.stop(a.currentTime + delay + dur);
    } catch (e) { /* sound is garnish; never break the game */ }
  }
  return {
    ensure,
    isMuted() { return muted; },
    setMuted(m) {
      muted = !!m;
      try { localStorage.setItem('pilahcepat_muted', muted ? '1' : '0'); } catch (e) { /* ignore */ }
    },
    click() { tone(440, 0, 0.06, 'sine', 0.12); },
    correct() { tone(660, 0, 0.09, 'sine', 0.18); tone(880, 0.08, 0.12, 'sine', 0.18); },
    wrong() { tone(160, 0, 0.25, 'sawtooth', 0.12); },
    levelUp() { tone(523, 0, 0.1, 'sine', 0.18); tone(659, 0.09, 0.1, 'sine', 0.18); tone(784, 0.18, 0.16, 'sine', 0.18); },
    end() { tone(523, 0, 0.12, 'sine', 0.18); tone(659, 0.12, 0.12, 'sine', 0.18); tone(784, 0.24, 0.2, 'sine', 0.18); tone(1047, 0.36, 0.28, 'sine', 0.18); },
  };
}

/* ================= Game (DOM) ================= */

if (typeof document !== 'undefined') {
  const $ = (sel) => document.querySelector(sel);
  const ROUND_MS = 60000;
  const LB_KEY = 'pilahcepat_scores_v1';
  const BEST_KEY = 'pilahcepat_best_v1';
  const LANG_KEY = 'pilahcepat_lang';

  const audio = createAudio();
  let lang = 'id';
  try { lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'id'; } catch (e) { /* ignore */ }

  const t = (key, ...args) => {
    const v = I18N[lang][key];
    return typeof v === 'function' ? v(...args) : v;
  };
  const itemName = (it) => (lang === 'en' ? it.name_en : it.name);
  const itemReason = (it) => (lang === 'en' ? it.reason_en : it.reason);
  const binLabel = (cat) => (lang === 'en' ? BIN_LABEL_EN[cat] : BIN_LABEL_ID[cat]);

  // ---- DOM refs ----
  const stage = $('#stage');
  const stageHint = $('#stage-hint');
  const feedbackEl = $('#feedback');
  const hudScore = $('#hud-score');
  const hudTime = $('#hud-time');
  const hudTimeSub = $('#hud-time-sub');
  const hudLevel = $('#hud-level');
  const hudCombo = $('#hud-combo');
  const hudComboSub = $('#hud-combo-sub');
  const timerCard = $('#hud-timer-card');
  const timebarFill = $('#timebar-fill');
  const startOverlay = $('#start-overlay');
  const factOverlay = $('#fact-overlay');
  const endOverlay = $('#end-overlay');
  const practiceBar = $('#practice-bar');
  const practiceStats = $('#practice-stats');
  const srStatus = $('#sr-status');

  // ---- State ----
  let mode = 'menu';            // 'menu' | 'round' | 'practice' | 'fact' | 'paused' | 'end'
  let modeBeforeFact = 'round';
  let modeBeforePause = 'round';
  let score = 0, combo = 0, maxCombo = 0, correct = 0, answered = 0;
  let level = 1, factIndex = 0;
  let roundStart = 0, pausedAt = 0, accumulatedPause = 0;
  let currentItem = null, lastItemName = null;
  let itemEl = null, itemY = 0, itemSpawnAt = 0, fallMs = 4200;
  let dragging = false, dragOffsetY = 0, selected = false;
  let answerLock = false;
  let rafId = 0, feedbackTimer = 0, rng = mulberry32(Date.now() % 2147483647);
  let practiceAwaitingNext = false;

  function storeGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  /* ---------- Language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    // D3 fix: translate <title> and aria-labels too (previously stayed Indonesian in EN mode).
    document.title = lang === 'en'
      ? 'PilahCepat — Indonesian Waste Sorting Game'
      : 'PilahCepat — Game Pilah Sampah Indonesia';
    $('#stage').setAttribute('aria-label', lang === 'en' ? 'Play area' : 'Area permainan');
    $('#bins').setAttribute('aria-label', lang === 'en' ? 'Waste bins' : 'Tong sampah');
    $('#lang-btn').setAttribute('aria-label', lang === 'en' ? 'Switch language' : 'Ganti bahasa');
    $('#mute-btn').setAttribute('aria-label', lang === 'en' ? 'Sound' : 'Suara');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[lang][key];
      if (typeof val === 'string') el.innerHTML = val;
    });
    // Bin names: main label follows language, sub-label shows the other one.
    document.querySelectorAll('.bin').forEach((bin) => {
      const cat = bin.getAttribute('data-category');
      bin.querySelector('.bin-name').textContent = binLabel(cat);
      bin.querySelector('.bin-name-en').textContent = lang === 'en' ? BIN_LABEL_ID[cat] : BIN_LABEL_EN[cat];
      bin.setAttribute('aria-label', lang === 'en' ? `${BIN_LABEL_EN[cat]} bin` : `Tong ${BIN_LABEL_ID[cat]}`);
    });
    $('#lang-btn').textContent = lang === 'id' ? 'EN' : 'ID';
    const muteBtn = $('#mute-btn');
    muteBtn.textContent = audio.isMuted() ? t('sound_off') : t('sound_on');
    muteBtn.setAttribute('aria-pressed', String(audio.isMuted()));
    updatePauseBtn();
    hudTimeSub.textContent = mode === 'practice' ? '—' : t('seconds');
    hudComboSub.textContent = `0 ${t('streak')}`;
    if (currentItem) renderItemCard();
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* ---------- Feedback ---------- */
  function showFeedback(title, titleClass, reason) {
    feedbackEl.innerHTML = '';
    const b = document.createElement('div');
    b.className = 'fb-title ' + titleClass;
    b.textContent = title;
    feedbackEl.appendChild(b);
    if (reason) {
      const r = document.createElement('div');
      r.className = 'fb-reason';
      r.textContent = reason;
      feedbackEl.appendChild(r);
    }
    feedbackEl.classList.add('show');
    srStatus.textContent = title + (reason ? ' ' + reason : '');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => feedbackEl.classList.remove('show'), 3200);
  }
  function hideFeedback() {
    feedbackEl.classList.remove('show');
    clearTimeout(feedbackTimer);
  }

  /* ---------- HUD ---------- */
  function renderHud() {
    hudScore.textContent = String(score);
    hudLevel.textContent = String(level);
    hudCombo.textContent = '×' + multiplierFor(combo);
    hudComboSub.textContent = `${combo} ${t('streak')}`;
    if (mode === 'practice') {
      hudTime.textContent = '∞';
      hudTimeSub.textContent = '—';
      timebarFill.style.width = '100%';
      timebarFill.classList.remove('low');
      timerCard.classList.remove('timer-low');
    }
  }

  /* ---------- Item card ---------- */
  function spawnItem() {
    if (mode !== 'round' && mode !== 'practice') return;
    currentItem = pickNextItem(PILAHCEPAT_ITEMS, mode === 'practice' ? 5 : level, rng, lastItemName);
    lastItemName = currentItem.name;
    fallMs = mode === 'practice' ? 4500 : fallDurationMs(level);
    itemY = -10;
    itemSpawnAt = performance.now();
    selected = false;
    dragging = false;
    stageHint.style.display = 'none';
    renderItemCard();
  }

  function renderItemCard() {
    if (!currentItem) return;
    if (!itemEl) {
      itemEl = document.createElement('div');
      itemEl.className = 'item-card';
      itemEl.setAttribute('role', 'button');
      itemEl.setAttribute('tabindex', '0');
      stage.appendChild(itemEl);
      wireItemCard(itemEl);
    }
    itemEl.innerHTML = '';
    const tag = document.createElement('span');
    tag.className = 'item-tag' + (currentItem.trap ? ' trap' : '');
    tag.textContent = currentItem.trap
      ? (lang === 'id' ? '⚠ Item jebakan' : '⚠ Trap item')
      : (lang === 'id' ? 'Sampah' : 'Waste item');
    const name = document.createElement('div');
    name.className = 'item-name';
    name.textContent = itemName(currentItem);
    const sub = document.createElement('div');
    sub.className = 'item-sub';
    sub.textContent = lang === 'id'
      ? 'Ketuk untuk memilih, lalu ketuk tong — atau seret ke tong.'
      : 'Tap to select, then tap a bin — or drag it into a bin.';
    itemEl.appendChild(tag);
    itemEl.appendChild(name);
    itemEl.appendChild(sub);
    itemEl.classList.toggle('selected', selected);
    itemEl.setAttribute('aria-label', itemName(currentItem));
    positionItemCard();
  }

  function positionItemCard() {
    if (!itemEl) return;
    itemEl.style.transform = `translate(-50%, ${itemY}px)`;
  }

  function removeItemCard() {
    if (itemEl) { itemEl.remove(); itemEl = null; }
    currentItem = null;
    selected = false;
    dragging = false;
    answerLock = false;
  }

  function wireItemCard(el) {
    // Click / tap: select the item.
    el.addEventListener('click', (e) => {
      if (dragging) return;
      e.stopPropagation();
      if (mode !== 'round' && mode !== 'practice') return;
      selected = !selected;
      el.classList.toggle('selected', selected);
      if (selected) { audio.ensure(); audio.click(); }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
    // Drag with Pointer Events (mouse + touch).
    el.addEventListener('pointerdown', (e) => {
      if (mode !== 'round' && mode !== 'practice') return;
      e.preventDefault();
      audio.ensure();
      dragging = true;
      selected = true;
      el.classList.add('dragging', 'selected');
      const rect = el.getBoundingClientRect();
      dragOffsetY = e.clientY - rect.top;
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const stageRect = stage.getBoundingClientRect();
      const cardRect = el.getBoundingClientRect();
      let x = e.clientX - stageRect.left - cardRect.width / 2;
      let y = e.clientY - stageRect.top - dragOffsetY;
      x = Math.max(-cardRect.width / 2 + 8, Math.min(stageRect.width - cardRect.width / 2 - 8, x));
      y = Math.max(-8, Math.min(stageRect.height - cardRect.height - 4, y));
      el.style.left = (x + cardRect.width / 2) + 'px';
      el.style.top = y + 'px';
      el.style.transform = 'translate(-50%, 0)';
      highlightBinUnder(e.clientX, e.clientY);
    });
    el.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');
      clearBinHighlight();
      const bin = binUnderPoint(e.clientX, e.clientY);
      if (bin) {
        answer(bin.getAttribute('data-category'));
      } else {
        // Dropped outside a bin: resume falling from current position.
        const stageRect = stage.getBoundingClientRect();
        const cardRect = el.getBoundingClientRect();
        itemY = Math.max(0, cardRect.top - stageRect.top);
        el.style.left = '50%';
        el.style.top = '0';
        itemSpawnAt = performance.now() - (itemY / Math.max(1, stageRect.height - cardRect.height)) * fallMs;
        selected = false;
        el.classList.remove('selected');
        positionItemCard();
      }
    });
    el.addEventListener('pointercancel', () => {
      dragging = false;
      el.classList.remove('dragging');
      clearBinHighlight();
    });
  }

  function binUnderPoint(x, y) {
    const bins = document.querySelectorAll('.bin');
    for (const bin of bins) {
      const r = bin.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return bin;
    }
    return null;
  }
  function highlightBinUnder(x, y) {
    clearBinHighlight();
    const bin = binUnderPoint(x, y);
    if (bin) bin.classList.add('drop-target');
  }
  function clearBinHighlight() {
    document.querySelectorAll('.bin.drop-target').forEach((b) => b.classList.remove('drop-target'));
  }

  /* ---------- Answering ---------- */
  function answer(category) {
    if (!currentItem) return;
    if (mode !== 'round' && mode !== 'practice') return;
    if (practiceAwaitingNext || answerLock) return;
    answerLock = true;
    const item = currentItem;
    const isCorrect = category === item.category;
    answered += 1;
    const binEl = document.querySelector(`.bin[data-category="${category}"]`);

    if (isCorrect) {
      combo += 1;
      maxCombo = Math.max(maxCombo, combo);
      const pts = pointsFor(combo);
      score += pts;
      correct += 1;
      audio.correct();
      if (itemEl) itemEl.classList.add('correct-pop');
      if (binEl) { binEl.classList.remove('bin-flash-good'); void binEl.offsetWidth; binEl.classList.add('bin-flash-good'); }
      const title = `${t('correct')} +${pts} · ${binLabel(item.category)}`;
      showFeedback(title, 'good', itemReason(item));
    } else {
      combo = 0;
      audio.wrong();
      if (itemEl) itemEl.classList.add('wrong-shake');
      if (binEl) { binEl.classList.remove('bin-flash-bad'); void binEl.offsetWidth; binEl.classList.add('bin-flash-bad'); }
      const title = `${t('wrong')} ${itemName(item)} ${t('correct_bin_is')} ${binLabel(item.category)}.`;
      showFeedback(title, 'bad', itemReason(item));
    }
    renderHud();

    if (mode === 'practice') {
      practiceAwaitingNext = true;
      practiceStats.textContent = t('practice_stats', correct, answered);
      practiceBar.classList.add('show');
      setTimeout(() => removeItemCard(), 350);
      return;
    }
    setTimeout(() => removeItemCard(), 350);
    setTimeout(spawnItem, 650);
  }

  /* ---------- Round flow ---------- */
  function startRound() {
    audio.ensure();
    score = 0; combo = 0; maxCombo = 0; correct = 0; answered = 0;
    level = 1; factIndex = 0;
    lastItemName = null;
    practiceAwaitingNext = false;
    practiceBar.classList.remove('show');
    rng = mulberry32((Date.now() ^ 0x9e3779b9) >>> 0);
    mode = 'round';
    roundStart = performance.now();
    accumulatedPause = 0;
    startOverlay.hidden = true;
    endOverlay.hidden = true;
    factOverlay.hidden = true;
    $('#pause-overlay').hidden = true;
    stageHint.style.display = 'none';
    hideFeedback();
    renderHud();
    updatePauseBtn();
    spawnItem();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function startPractice() {
    audio.ensure();
    score = 0; combo = 0; maxCombo = 0; correct = 0; answered = 0;
    level = 1;
    lastItemName = null;
    practiceAwaitingNext = false;
    mode = 'practice';
    startOverlay.hidden = true;
    endOverlay.hidden = true;
    factOverlay.hidden = true;
    $('#pause-overlay').hidden = true;
    stageHint.style.display = 'none';
    hideFeedback();
    practiceStats.textContent = t('practice_stats', 0, 0);
    practiceBar.classList.add('show');
    renderHud();
    updatePauseBtn();
    spawnItem();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function updatePauseBtn() {
    $('#pause-btn').hidden = !(mode === 'round' || mode === 'practice' || mode === 'paused');
    $('#pause-btn').textContent = t('pause_btn');
  }

  function pauseGame() {
    if (mode !== 'round' && mode !== 'practice') return;
    modeBeforePause = mode;
    mode = 'paused';
    pausedAt = performance.now();
    cancelAnimationFrame(rafId);
    $('#pause-overlay').hidden = false;
    updatePauseBtn();
    $('#resume-btn').focus();
  }

  function resumeGame() {
    if (mode !== 'paused') return;
    $('#pause-overlay').hidden = true;
    if (modeBeforePause === 'round') {
      accumulatedPause += performance.now() - pausedAt;
    }
    mode = modeBeforePause;
    reanchorItem();
    // A spawn scheduled while paused was swallowed (spawnItem refuses
    // unless playing) — make sure there is always an item on screen.
    if (!currentItem && !practiceAwaitingNext) spawnItem();
    updatePauseBtn();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  /** Re-anchor the falling item so it does not jump after a pause. */
  function reanchorItem() {
    if (!currentItem || !itemEl) return;
    const maxY = Math.max(1, stage.clientHeight - itemEl.offsetHeight);
    itemSpawnAt = performance.now() - ((itemY / maxY) * fallMs);
  }

  function showFactOverlay() {
    modeBeforeFact = mode;
    mode = 'fact';
    pausedAt = performance.now();
    const fact = PILAHCEPAT_FACTS[factIndex % PILAHCEPAT_FACTS.length];
    factIndex += 1;
    $('#fact-kicker').textContent = `${t('fact_kicker')} · ${t('level_up', level)}`;
    $('#fact-text').textContent = lang === 'en' ? fact.fact_en : fact.fact;
    const src = $('#fact-source');
    src.innerHTML = '';
    src.appendChild(document.createTextNode(t('source_prefix')));
    const a = document.createElement('a');
    a.href = fact.source.split(' — ').pop();
    a.textContent = fact.source.split(' — ')[0];
    a.target = '_blank';
    a.rel = 'noopener';
    src.appendChild(a);
    audio.levelUp();
    factOverlay.hidden = false;
    $('#fact-continue').focus();
  }

  function resumeFromFact() {
    factOverlay.hidden = true;
    accumulatedPause += performance.now() - pausedAt;
    mode = modeBeforeFact;
    reanchorItem();
    if (!currentItem && !practiceAwaitingNext) spawnItem();
    updatePauseBtn();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function endRound() {
    mode = 'end';
    cancelAnimationFrame(rafId);
    removeItemCard();
    hideFeedback();
    updatePauseBtn();
    audio.end();
    const acc = accuracyPct(correct, answered);
    const best = storeGet(BEST_KEY, 0);
    const isNewBest = score > best;
    if (isNewBest) storeSet(BEST_KEY, score);
    // Leaderboard (top 5, local only).
    const board = storeGet(LB_KEY, []);
    board.push({ score, acc, correct, total: answered, date: new Date().toISOString().slice(0, 10) });
    board.sort((a, b) => b.score - a.score);
    const top5 = board.slice(0, 5);
    storeSet(LB_KEY, top5);

    $('#end-score').textContent = String(score);
    $('#end-best').textContent = isNewBest
      ? `${t('new_best')} ${t('best_prefix')} ${score}`
      : `${t('best_prefix')} ${Math.max(best, score)}`;
    $('#end-correct').textContent = `${correct}/${answered}`;
    $('#end-accuracy').textContent = acc + '%';
    $('#end-maxcombo').textContent = '×' + multiplierFor(maxCombo);
    const list = $('#leaderboard-list');
    list.innerHTML = '';
    if (top5.length === 0) {
      const li = document.createElement('li');
      li.className = 'lb-empty';
      li.textContent = t('lb_empty');
      list.appendChild(li);
    } else {
      top5.forEach((entry, i) => {
        const li = document.createElement('li');
        const left = document.createElement('span');
        const rank = document.createElement('span');
        rank.className = 'lb-rank';
        rank.textContent = (i + 1) + '.';
        left.appendChild(rank);
        left.appendChild(document.createTextNode(t('lb_entry', entry.score, entry.acc)));
        const date = document.createElement('span');
        date.className = 'lb-date';
        date.textContent = entry.date;
        li.appendChild(left);
        li.appendChild(date);
        list.appendChild(li);
      });
    }
    endOverlay.hidden = false;
    $('#again-btn').focus();
  }

  function backToMenu() {
    mode = 'menu';
    cancelAnimationFrame(rafId);
    removeItemCard();
    hideFeedback();
    practiceBar.classList.remove('show');
    endOverlay.hidden = true;
    factOverlay.hidden = true;
    $('#pause-overlay').hidden = true;
    startOverlay.hidden = false;
    stageHint.style.display = 'flex';
    score = 0; combo = 0; level = 1;
    renderHud();
    updatePauseBtn();
    hudTime.textContent = '60';
    timebarFill.style.width = '100%';
    timebarFill.classList.remove('low');
    timerCard.classList.remove('timer-low');
  }

  /* ---------- Main loop ---------- */
  function tick(now) {
    if (mode !== 'round' && mode !== 'practice') return;
    if (mode === 'round') {
      const elapsed = Math.max(0, now - roundStart - accumulatedPause);
      const remaining = Math.max(0, ROUND_MS - elapsed);
      hudTime.textContent = String(Math.min(60, Math.ceil(remaining / 1000)));
      timebarFill.style.width = (remaining / ROUND_MS * 100) + '%';
      const low = remaining <= 10000;
      timebarFill.classList.toggle('low', low);
      timerCard.classList.toggle('timer-low', low);
      const newLevel = levelForElapsed(elapsed);
      if (newLevel > level) {
        level = newLevel;
        renderHud();
        showFactOverlay();
        return;
      }
      if (remaining <= 0) { endRound(); return; }
    }
    // Fall the current item.
    if (currentItem && itemEl && !dragging) {
      const stageH = stage.clientHeight;
      const cardH = itemEl.offsetHeight;
      const maxY = Math.max(0, stageH - cardH - 6);
      const progress = Math.min(1, (now - itemSpawnAt) / fallMs);
      itemY = progress * maxY;
      positionItemCard();
      if (progress >= 1) {
        // Missed: counts as answered, combo resets, reason shown.
        answered += 1;
        combo = 0;
        audio.wrong();
        const title = `${t('missed')} ${itemName(currentItem)} ${t('correct_bin_is')} ${binLabel(currentItem.category)}.`;
        showFeedback(title, 'bad', itemReason(currentItem));
        renderHud();
        const missedName = currentItem.name;
        lastItemName = missedName;
        removeItemCard();
        if (mode === 'practice') {
          practiceAwaitingNext = true;
          practiceStats.textContent = t('practice_stats', correct, answered);
          practiceBar.classList.add('show');
        } else {
          setTimeout(spawnItem, 650);
        }
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  /* ---------- Wiring ---------- */
  $('#start-btn').addEventListener('click', () => { audio.click(); startRound(); });
  $('#practice-btn').addEventListener('click', () => { audio.click(); startPractice(); });
  $('#again-btn').addEventListener('click', () => { audio.click(); startRound(); });
  $('#menu-btn').addEventListener('click', () => { audio.click(); backToMenu(); });
  $('#fact-continue').addEventListener('click', () => { audio.click(); resumeFromFact(); });
  $('#practice-next').addEventListener('click', () => {
    audio.click();
    practiceAwaitingNext = false;
    hideFeedback();
    spawnItem();
  });

  document.querySelectorAll('.bin').forEach((bin) => {
    bin.addEventListener('click', () => {
      if (mode !== 'round' && mode !== 'practice') return;
      if (!currentItem) return;
      if (!selected && !dragging) {
        // Tap a bin without selecting: still answer with the falling item
        // (mobile-friendly), but nudge the player about the select flow.
        answer(bin.getAttribute('data-category'));
        return;
      }
      answer(bin.getAttribute('data-category'));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
      if (mode === 'round' || mode === 'practice') { e.preventDefault(); pauseGame(); }
      else if (mode === 'paused') { e.preventDefault(); resumeGame(); }
      return;
    }
    if (mode !== 'round' && mode !== 'practice') return;
    const map = { 1: 'organik', 2: 'anorganik', 3: 'b3', 4: 'residu' };
    const cat = map[e.key];
    if (cat) { e.preventDefault(); answer(cat); }
  });

  $('#pause-btn').addEventListener('click', () => { audio.click(); pauseGame(); });
  $('#resume-btn').addEventListener('click', () => { audio.click(); resumeGame(); });
  $('#pause-menu-btn').addEventListener('click', () => { audio.click(); backToMenu(); });

  $('#lang-btn').addEventListener('click', () => {
    lang = lang === 'id' ? 'en' : 'id';
    audio.click();
    applyLang();
  });
  $('#mute-btn').addEventListener('click', () => {
    audio.setMuted(!audio.isMuted());
    applyLang();
    if (!audio.isMuted()) audio.click();
  });

  // Demo / test hooks: ?screen=play or ?screen=practice auto-starts.
  const params = new URLSearchParams(window.location.search);
  applyLang();
  renderHud();
  if (params.get('screen') === 'play') startRound();
  else if (params.get('screen') === 'practice') startPractice();
}
