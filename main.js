/* =============================================
   IPA VOWELS — main.js
   =============================================
   Sections:
   1. Constants: trapezoid coordinate system
   2. Grid drawing
   3. Vowel point rendering
   4. Tongue SVG animation
   5. Lip SVG animation
   6. Detail panel population
   7. Sidebar & nav
   8. Audio
   9. Init
   ============================================= */

/* ═══════════════════════════════════════════
   1. COORDINATE SYSTEM
   ───────────────────────────────────────────
   The IPA vowel trapezoid is a parallelogram-
   like shape. We map it onto the SVG viewBox
   (0 0 480 420).

   Five height rows (top→bottom):
     Close (row 0)      y = 30
     Close-mid (row 1)  y = 115
     Mid (row 2)        y = 200
     Open-mid (row 3)   y = 285
     Open (row 4)       y = 375

   Three backness columns (left→right).
   The left edge (Front) slants: top-left shifts
   right compared to bottom-left because the
   mouth narrows at the top front.
     Front:   top x=100, bottom x=48
     Central: top x=270, bottom x=262
     Back:    top x=440, bottom x=456
   ═══════════════════════════════════════════ */

const ROWS = [
  { name: "高 Close",       y: 30  },
  { name: "半高 Close-mid", y: 115 },
  { name: "中 Mid",         y: 200 },
  { name: "半低 Open-mid",  y: 285 },
  { name: "低 Open",        y: 375 },
];

// x coordinate for each column at each row
// Interpolated along the left and right edges
const COLS = ["front", "central", "back"];

// Control points for the three vertical lines
// (x at row 0 top, x at row 4 bottom)
const COL_X = {
  front:   { top: 100, bot: 48  },
  central: { top: 270, bot: 262 },
  back:    { top: 440, bot: 456 },
};

/** Get x coordinate for a column at a given row index (0–4) */
function colX(colName, rowIdx) {
  const { top, bot } = COL_X[colName];
  const t = rowIdx / 4;
  return top + (bot - top) * t;
}

/* ═══════════════════════════════════════════
   2. DRAW GRID
   ═══════════════════════════════════════════ */
function drawGrid() {
  const g = document.getElementById('svg-grid');
  if (!g) return;

  const ns = 'http://www.w3.org/2000/svg';

  // Horizontal lines (one per row)
  ROWS.forEach(row => {
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', colX('front',  ROWS.indexOf(row)));
    line.setAttribute('y1', row.y);
    line.setAttribute('x2', colX('back',   ROWS.indexOf(row)));
    line.setAttribute('y2', row.y);
    line.setAttribute('class', 'svg-grid-line');
    g.appendChild(line);
  });

  // Vertical lines (one per column)
  COLS.forEach(col => {
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', colX(col, 0));
    line.setAttribute('y1', ROWS[0].y);
    line.setAttribute('x2', colX(col, 4));
    line.setAttribute('y2', ROWS[4].y);
    line.setAttribute('class', 'svg-grid-line');
    g.appendChild(line);
  });

  // Row labels (right of the grid, at back column)
  ROWS.forEach((row, i) => {
    const txt = document.createElementNS(ns, 'text');
    txt.setAttribute('x', colX('back', i) + 10);
    txt.setAttribute('y', row.y + 4);
    txt.setAttribute('class', 'svg-row-label');
    txt.setAttribute('text-anchor', 'start');
    txt.textContent = row.name;
    g.appendChild(txt);
  });
}

/* ═══════════════════════════════════════════
   3. RENDER VOWEL POINTS
   ═══════════════════════════════════════════ */

// Map height/backness string to row/col index
const HEIGHT_TO_ROW = {
  "close":     0, "高": 0,
  "close-mid": 1, "半高": 1,
  "mid":       2, "中": 2,
  "open-mid":  3, "半低": 3,
  "open":      4, "低": 4,
};
const BACKNESS_TO_COL = {
  "front":   "front",   "前": "front",
  "central": "central", "央": "central",
  "back":    "back",    "後": "back",
};

let activeBtn = null;

function renderVowelPoints() {
  const g = document.getElementById('vowel-points');
  if (!g || !IPA_VOWEL_DATA) return;

  const ns = 'http://www.w3.org/2000/svg';

  IPA_VOWEL_DATA.vowels.forEach(v => {
    const rowIdx = HEIGHT_TO_ROW[v.height];
    const col    = BACKNESS_TO_COL[v.backness];
    if (rowIdx === undefined || !col) return;

    const cx = colX(col, rowIdx);
    const cy = ROWS[rowIdx].y;

    // Offset: unrounded left, rounded right (small horizontal nudge)
    const offsetX = v.rounded ? 12 : -12;
    const finalX  = cx + offsetX;

    // Color
    const fillColor  = v.rounded ? 'var(--pt-rounded)' : 'var(--pt-unrounded)';
    const textColor  = v.rounded ? 'var(--pt-rounded)' : 'var(--pt-unrounded)';

    // Group (button)
    const grp = document.createElementNS(ns, 'g');
    grp.setAttribute('class', 'vowel-btn');
    grp.setAttribute('role', 'button');
    grp.setAttribute('tabindex', '0');
    grp.setAttribute('aria-label', `${v.symbol} ${v.name}`);
    grp.dataset.symbol = v.symbol;

    // Invisible hit target
    const hit = document.createElementNS(ns, 'circle');
    hit.setAttribute('cx', finalX);
    hit.setAttribute('cy', cy);
    hit.setAttribute('r', '16');
    hit.setAttribute('fill', 'transparent');
    grp.appendChild(hit);

    // Visible dot
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', finalX);
    dot.setAttribute('cy', cy);
    dot.setAttribute('r', '4');
    dot.setAttribute('fill', fillColor);
    dot.setAttribute('opacity', '0.7');
    grp.appendChild(dot);

    // Symbol label
    const txt = document.createElementNS(ns, 'text');
    txt.setAttribute('x', finalX + (v.rounded ? 10 : -10));
    txt.setAttribute('y', cy);
    txt.setAttribute('text-anchor', v.rounded ? 'start' : 'end');
    txt.setAttribute('fill', textColor);
    txt.textContent = v.symbol;
    grp.appendChild(txt);

    // Events
    grp.addEventListener('click',   () => selectVowel(v.symbol));
    grp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') selectVowel(v.symbol); });

    g.appendChild(grp);
  });
}

/* ═══════════════════════════════════════════
   4. TONGUE ANIMATION
   ───────────────────────────────────────────
   The tongue SVG path is a filled shape.
   We predefine control-point sets for each
   height×backness combination and interpolate
   with a CSS transition or Web Animations API.

   Coordinate space: SVG viewBox 0 0 300 280
   Oral cavity reference:
     Upper boundary (palate): y≈22-80, x≈70-260
     Lower jaw:                y≈200-260, x≈30-200
     Front (teeth area):       x≈30-50
     Back (velum area):        x≈195-215

   Tongue body fills roughly between:
     - root at lower-back: always near (190,230)
     - body top: moves based on height (y) and
       backness (x)
     - tip: always near front (x≈60-75), y varies
   ═══════════════════════════════════════════ */

/**
 * Tongue shape control-points.
 * Each entry: { apex, body, root }
 *   apex  = { x, y }  — tongue tip/front
 *   peak  = { x, y }  — highest point of tongue body
 *   root  = { x, y }  — tongue root (mostly static)
 *
 * We build a smooth closed path from these.
 */
const TONGUE_SHAPES = {
  // ── HIGH ──────────────────────────────────
  "close-front": {
    apex: { x: 62, y: 130 },
    peak: { x: 100, y: 38 },   // very high, front
    root: { x: 190, y: 228 },
  },
  "close-central": {
    apex: { x: 62, y: 138 },
    peak: { x: 155, y: 42 },   // high, central
    root: { x: 192, y: 228 },
  },
  "close-back": {
    apex: { x: 62, y: 148 },
    peak: { x: 205, y: 50 },   // high back — near velum
    root: { x: 195, y: 228 },
  },
  // ── CLOSE-MID ─────────────────────────────
  "close-mid-front": {
    apex: { x: 62, y: 140 },
    peak: { x: 108, y: 68 },
    root: { x: 192, y: 228 },
  },
  "close-mid-central": {
    apex: { x: 62, y: 145 },
    peak: { x: 158, y: 72 },
    root: { x: 192, y: 228 },
  },
  "close-mid-back": {
    apex: { x: 62, y: 150 },
    peak: { x: 205, y: 80 },
    root: { x: 196, y: 228 },
  },
  // ── MID ───────────────────────────────────
  "mid-front": {
    apex: { x: 60, y: 150 },
    peak: { x: 112, y: 98 },
    root: { x: 190, y: 228 },
  },
  "mid-central": {
    apex: { x: 60, y: 155 },
    peak: { x: 160, y: 100 },
    root: { x: 192, y: 230 },
  },
  "mid-back": {
    apex: { x: 60, y: 158 },
    peak: { x: 205, y: 108 },
    root: { x: 196, y: 230 },
  },
  // ── OPEN-MID ──────────────────────────────
  "open-mid-front": {
    apex: { x: 58, y: 158 },
    peak: { x: 115, y: 122 },
    root: { x: 190, y: 232 },
  },
  "open-mid-central": {
    apex: { x: 58, y: 162 },
    peak: { x: 162, y: 128 },
    root: { x: 192, y: 232 },
  },
  "open-mid-back": {
    apex: { x: 58, y: 165 },
    peak: { x: 205, y: 135 },
    root: { x: 196, y: 232 },
  },
  // ── LOW / OPEN ────────────────────────────
  "open-front": {
    apex: { x: 55, y: 172 },
    peak: { x: 118, y: 155 },   // low — tongue flat
    root: { x: 192, y: 236 },
  },
  "open-central": {
    apex: { x: 55, y: 174 },
    peak: { x: 162, y: 158 },
    root: { x: 192, y: 236 },
  },
  "open-back": {
    apex: { x: 55, y: 176 },
    peak: { x: 205, y: 162 },   // low back
    root: { x: 196, y: 238 },
  },
};

function tongueKey(height, backness) {
  // normalise to English keys
  const hMap = { "高":"close","半高":"close-mid","中":"mid","半低":"open-mid","低":"open" };
  const bMap = { "前":"front","央":"central","後":"back" };
  const h = hMap[height] || height;
  const b = bMap[backness] || backness;
  return `${h}-${b}`;
}

/**
 * Build the tongue SVG path string from control points.
 * Creates a smooth organic shape:
 *  - starts at root
 *  - curves along the floor of mouth to the tip
 *  - arcs over the tongue top via peak
 *  - returns to root
 */
function buildTonguePath(shape) {
  const { apex, peak, root } = shape;

  // Floor: root → along jaw → tip (low, flat)
  const floor1x = (root.x + apex.x) * 0.6;
  const floor1y = Math.max(root.y, apex.y) + 18;
  const floor2x = apex.x + 5;
  const floor2y = apex.y + 22;

  // Dorsum (top of tongue): apex → peak → root
  const dors1x = (apex.x + peak.x) * 0.45;
  const dors1y = (apex.y + peak.y) * 0.45;
  const dors2x = (peak.x + root.x) * 0.58;
  const dors2y = (peak.y + root.y) * 0.52;

  return [
    `M ${root.x} ${root.y}`,
    `C ${floor1x} ${floor1y}, ${floor2x} ${floor2y}, ${apex.x} ${apex.y}`,
    `C ${dors1x} ${dors1y}, ${dors1x} ${dors1y - 8}, ${peak.x} ${peak.y}`,
    `C ${dors2x} ${dors2y - 5}, ${dors2x + 5} ${dors2y + 5}, ${root.x} ${root.y}`,
    `Z`
  ].join(' ');
}

let currentTongueShape = null;
const TONGUE_TRANSITION_MS = 420;

function animateTongue(height, backness) {
  const key   = tongueKey(height, backness);
  const shape = TONGUE_SHAPES[key];
  if (!shape) return;

  const path  = document.getElementById('tongue-path');
  const apex  = document.getElementById('tongue-apex');
  const idle  = document.getElementById('tongue-idle');
  if (!path) return;

  // Hide idle text
  if (idle) idle.setAttribute('opacity', '0');

  // Show apex dot
  if (apex) {
    apex.setAttribute('cx', shape.apex.x);
    apex.setAttribute('cy', shape.apex.y);
    apex.setAttribute('opacity', '1');
  }

  // If browser supports Web Animations, interpolate between paths
  // Otherwise just set the path directly
  if (currentTongueShape && typeof path.animate === 'function') {
    const fromD = buildTonguePath(currentTongueShape);
    const toD   = buildTonguePath(shape);
    path.animate(
      [{ d: fromD }, { d: toD }],
      { duration: TONGUE_TRANSITION_MS, easing: 'cubic-bezier(0.4,0,0.2,1)', fill: 'forwards' }
    ).onfinish = () => { path.setAttribute('d', toD); };
  } else {
    path.setAttribute('d', buildTonguePath(shape));
  }

  currentTongueShape = shape;
}

/* ═══════════════════════════════════════════
   5. LIP ANIMATION
   ───────────────────────────────────────────
   SVG viewBox 0 0 200 160. Center at (100,90).
   We define lip shapes for three states:
     - spread (展唇):    wide, thin opening
     - neutral (中性):   slight rounding
     - rounded (圓唇):   round/puckered opening
   Height affects the vertical opening size.
   ═══════════════════════════════════════════ */

/**
 * Generate lip paths based on:
 * @param {boolean} rounded
 * @param {number} openness  0.0 (closed/close) → 1.0 (open/low)
 */
function buildLipPaths(rounded, openness) {
  const cx = 100;
  const cy = 90;          // vertical center of mouth

  // Opening dimensions
  const hOpen = rounded
    ? 6  + openness * 14   // round: small-to-mid oval
    : 3  + openness * 20;  // spread: thin slit to wide

  const wOpen = rounded
    ? 14 + openness * 12   // round: stays more circular
    : 30 + openness * 30;  // spread: gets very wide

  const topY    = cy - hOpen;
  const botY    = cy + hOpen;
  const leftX   = cx - wOpen;
  const rightX  = cx + wOpen;

  // Control-point depth for Bezier curves
  const ctrlV = rounded ? hOpen * 0.6 : hOpen * 0.35;
  const ctrlH = wOpen   * 0.55;

  // Mouth opening (black void)
  const opening = `
    M ${leftX} ${cy}
    C ${leftX+ctrlH} ${topY-ctrlV}, ${rightX-ctrlH} ${topY-ctrlV}, ${rightX} ${cy}
    C ${rightX-ctrlH} ${botY+ctrlV}, ${leftX+ctrlH} ${botY+ctrlV}, ${leftX} ${cy}
    Z
  `;

  // Lip thickness
  const lipThick = rounded ? 10 : 6;
  const lipCtrl  = rounded ? 14 : 8;

  // Upper lip (the vermillion / visible red part above opening)
  const ulTop = topY - lipThick - (rounded ? 6 : 2);
  const upperLip = `
    M ${leftX - 4} ${cy}
    C ${leftX+ctrlH*0.9} ${topY - ctrlV*0.8},
      ${rightX-ctrlH*0.9} ${topY - ctrlV*0.8},
      ${rightX+4} ${cy}
    C ${rightX - ctrlH*0.7} ${topY - lipCtrl},
      ${cx+8} ${ulTop},
      ${cx} ${ulTop - 3}
    C ${cx-8} ${ulTop},
      ${leftX + ctrlH*0.7} ${topY - lipCtrl},
      ${leftX - 4} ${cy}
    Z
  `;

  // Lower lip
  const llBot = botY + lipThick + (rounded ? 5 : 2);
  const lowerLip = `
    M ${leftX - 4} ${cy}
    C ${leftX+ctrlH*0.9} ${botY + ctrlV*0.8},
      ${rightX-ctrlH*0.9} ${botY + ctrlV*0.8},
      ${rightX+4} ${cy}
    C ${rightX - ctrlH*0.7} ${botY + lipCtrl},
      ${cx+6} ${llBot},
      ${cx} ${llBot + 2}
    C ${cx-6} ${llBot},
      ${leftX + ctrlH*0.7} ${botY + lipCtrl},
      ${leftX - 4} ${cy}
    Z
  `;

  // Teeth (only visible when not too round and some openness)
  const teethVis = openness > 0.15;
  const teethH = Math.max(0, hOpen - 3);
  const teethW = Math.min(wOpen - 8, wOpen * 0.7);

  const teethUpper = teethVis ? `
    M ${cx - teethW} ${cy - 2}
    L ${cx + teethW} ${cy - 2}
    L ${cx + teethW} ${topY + 2}
    L ${cx - teethW} ${topY + 2}
    Z
  ` : '';

  const teethLower = teethVis ? `
    M ${cx - teethW} ${cy + 2}
    L ${cx + teethW} ${cy + 2}
    L ${cx + teethW} ${botY - 2}
    L ${cx - teethW} ${botY - 2}
    Z
  ` : '';

  return { opening, upperLip, lowerLip, teethUpper, teethLower };
}

const HEIGHT_TO_OPENNESS = {
  "close": 0.05, "高": 0.05,
  "close-mid": 0.28, "半高": 0.28,
  "mid": 0.50, "中": 0.50,
  "open-mid": 0.72, "半低": 0.72,
  "open": 0.95, "低": 0.95,
};

function animateLips(rounded, height) {
  const openness = HEIGHT_TO_OPENNESS[height] ?? 0.5;
  const paths = buildLipPaths(rounded, openness);

  const idle = document.getElementById('lip-idle');
  if (idle) idle.setAttribute('opacity', '0');

  setPath('mouth-opening', paths.opening);
  setPath('upper-lip',     paths.upperLip);
  setPath('lower-lip',     paths.lowerLip);
  setPath('teeth-upper',   paths.teethUpper);
  setPath('teeth-lower',   paths.teethLower);

  // Lip tag text
  const lipTag = document.getElementById('lip-tag');
  if (lipTag) lipTag.textContent = rounded ? '圓唇 Rounded' : '展唇 Unrounded';
}

function setPath(id, d) {
  const el = document.getElementById(id);
  if (el) el.setAttribute('d', d || '');
}

/* ═══════════════════════════════════════════
   6. SELECT VOWEL — master handler
   ═══════════════════════════════════════════ */
function selectVowel(symbol) {
  const vowel = IPA_VOWEL_DATA.vowels.find(v => v.symbol === symbol);
  if (!vowel) return;

  // Update active button
  document.querySelectorAll('.vowel-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.symbol === symbol);
  });

  // Header
  const hsSym  = document.getElementById('hs-sym');
  const hsName = document.getElementById('hs-name');
  if (hsSym)  hsSym.textContent  = vowel.symbol;
  if (hsName) hsName.textContent = vowel.name;

  // Info strip
  document.getElementById('vis-height-val').textContent   = vowel.height;
  document.getElementById('vis-backness-val').textContent = vowel.backness;
  document.getElementById('vis-rounding-val').textContent = vowel.rounded ? '圓唇' : '展唇';

  // Animate tongue & lips
  animateTongue(vowel.height, vowel.backness);
  animateLips(vowel.rounded, vowel.height);

  // Populate detail panel
  populateDetail(vowel);

  // Setup audio
  const playBtn = document.getElementById('play-btn');
  if (playBtn) {
    playBtn.disabled = !vowel.audio;
    playBtn.title    = vowel.audio ? '播放發音' : '音檔尚未提供';
  }
  setupAudio(vowel.audio);
}

/* ═══════════════════════════════════════════
   7. DETAIL PANEL
   ═══════════════════════════════════════════ */
function populateDetail(vowel) {
  const empty   = document.getElementById('detail-empty');
  const content = document.getElementById('detail-content');
  if (empty)   empty.hidden   = true;
  if (content) content.hidden = false;

  document.getElementById('detail-symbol').textContent      = vowel.symbol;
  document.getElementById('detail-name').textContent        = vowel.name;
  document.getElementById('detail-description').textContent = vowel.description || '暫無說明資料。';

  // Tags
  const tagsEl = document.getElementById('detail-tags');
  if (tagsEl) {
    tagsEl.innerHTML = '';
    tagsEl.appendChild(makeTag(vowel.height,   'tag-height'));
    tagsEl.appendChild(makeTag(vowel.backness, 'tag-backness'));
    tagsEl.appendChild(makeTag(vowel.rounded ? '圓唇' : '展唇',
                               vowel.rounded ? 'tag-rounded' : 'tag-unrounded'));
  }

  // Examples
  const tbody = document.getElementById('detail-examples-body');
  const noEx  = document.getElementById('detail-no-examples');
  if (tbody) tbody.innerHTML = '';

  if (vowel.examples && vowel.examples.length > 0) {
    vowel.examples.forEach(ex => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${ex.language}</td><td>${ex.word}</td><td>${ex.ipa}</td><td>${ex.note||''}</td>`;
      tbody.appendChild(tr);
    });
    if (noEx)   noEx.hidden = true;
    if (tbody)  tbody.parentElement.hidden = false;
  } else {
    if (noEx)   noEx.hidden = false;
    if (tbody)  tbody.parentElement.hidden = true;
  }
}

function makeTag(text, cls) {
  const span = document.createElement('span');
  span.className = `detail-tag ${cls}`;
  span.textContent = text;
  return span;
}

/* ═══════════════════════════════════════════
   8. SIDEBAR & NAV
   ═══════════════════════════════════════════ */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggle  = document.getElementById('sidebar-toggle');
  const main    = document.getElementById('main-content');

  toggle?.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    document.body.classList.toggle('sidebar-collapsed', !open);
    toggle.setAttribute('aria-label', open ? '收起側欄' : '展開側欄');
  });

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.sidebar-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      const sec = document.getElementById(`sec-${btn.dataset.section}`);
      if (sec) sec.classList.add('active');
    });
  });
}

/* ═══════════════════════════════════════════
   9. AUDIO
   ═══════════════════════════════════════════ */
const audioPlayer = document.getElementById('audio-player');
const playBtn     = document.getElementById('play-btn');
const playWave    = document.getElementById('play-wave');

function setupAudio(src) {
  if (!audioPlayer) return;
  audioPlayer.pause();
  audioPlayer.src = src || '';
  if (playBtn) playBtn.classList.remove('playing');
}

function stopAudio() {
  if (!audioPlayer) return;
  audioPlayer.pause();
  audioPlayer.currentTime = 0;
  if (playBtn) playBtn.classList.remove('playing');
}

playBtn?.addEventListener('click', () => {
  if (!audioPlayer.src || audioPlayer.src === window.location.href) return;
  if (audioPlayer.paused) {
    audioPlayer.play()
      .then(() => playBtn.classList.add('playing'))
      .catch(() => { playBtn.title = '無法播放音檔'; });
  } else {
    stopAudio();
  }
});

audioPlayer?.addEventListener('ended', () => {
  if (playBtn) playBtn.classList.remove('playing');
});

/* ═══════════════════════════════════════════
   10. INIT
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof IPA_VOWEL_DATA === 'undefined') {
    console.error('IPA_VOWEL_DATA not found. Make sure data.js is loaded.');
    return;
  }

  drawGrid();
  renderVowelPoints();
  initSidebar();

  // Auto-select first vowel for demonstration
  if (IPA_VOWEL_DATA.vowels.length > 0) {
    const first = IPA_VOWEL_DATA.vowels.find(v => v.symbol === 'i') || IPA_VOWEL_DATA.vowels[0];
    selectVowel(first.symbol);
  }
});
