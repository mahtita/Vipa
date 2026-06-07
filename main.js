/* =============================================
   IPA VOWELS — main.js  (complete rewrite)
   =============================================

   COORDINATE SYSTEM — matches official IPA trapezoid
   ────────────────────────────────────────────────────
   SVG viewBox: 0 0 500 460

   The trapezoid has:
     • Left edge  (Front column):  slants from top-left  → bottom-left
     • Right edge (Back column):   slants from top-right → bottom-right
     • The top is narrower than the bottom (like real IPA chart)

   Key anchor points (SVG px):
     Front-Close:      (108, 30)
     Central-Close:    (295, 30)
     Back-Close:       (460, 30)
     Front-Open:       ( 60, 415)
     Central-Open:     (295, 415)
     Back-Open:        (460, 415)

   Intermediate rows are linearly interpolated along
   the left edge (Front col) and right edge (Back col).
   Central col is always x=295 (vertical).

   The 7 rows and their t values (0=Close, 1=Open):
     Close:      t=0.000
     Near-close: t=0.140
     Close-mid:  t=0.285
     Mid:        t=0.430
     Open-mid:   t=0.570
     Near-open:  t=0.715
     Open:       t=1.000
   ============================================= */

const NS = 'http://www.w3.org/2000/svg';

/* ── Trapezoid anchors ── */
const TRAP = {
  frontClose:   { x: 108, y: 30  },
  frontOpen:    { x:  60, y: 415 },
  centralClose: { x: 295, y: 30  },
  centralOpen:  { x: 295, y: 415 },
  backClose:    { x: 460, y: 30  },
  backOpen:     { x: 460, y: 415 },
};

/* Row definitions: id, label, t (0=top=close, 1=bottom=open) */
const ROWS = [
  { id: 'close',     label: '閉 Close',      t: 0.000 },
  { id: 'near-close',label: '次閉 Near-close',t: 0.140 },
  { id: 'close-mid', label: '半閉 Close-mid', t: 0.285 },
  { id: 'mid',       label: '中 Mid',         t: 0.430 },
  { id: 'open-mid',  label: '半開 Open-mid',  t: 0.570 },
  { id: 'near-open', label: '次開 Near-open',  t: 0.715 },
  { id: 'open',      label: '開 Open',         t: 1.000 },
];

/* Column definitions */
const COLS = ['front', 'central', 'back'];

/* Get x,y for a column at a given t */
function getPos(col, t) {
  if (col === 'front') {
    return {
      x: TRAP.frontClose.x  + (TRAP.frontOpen.x  - TRAP.frontClose.x)  * t,
      y: TRAP.frontClose.y  + (TRAP.frontOpen.y  - TRAP.frontClose.y)  * t,
    };
  }
  if (col === 'back') {
    return {
      x: TRAP.backClose.x   + (TRAP.backOpen.x   - TRAP.backClose.x)   * t,
      y: TRAP.backClose.y   + (TRAP.backOpen.y   - TRAP.backClose.y)   * t,
    };
  }
  // central (vertical)
  return {
    x: TRAP.centralClose.x + (TRAP.centralOpen.x - TRAP.centralClose.x) * t,
    y: TRAP.centralClose.y + (TRAP.centralOpen.y - TRAP.centralClose.y) * t,
  };
}

/* ── Draw trapezoid grid ── */
function drawGrid() {
  const g = document.getElementById('svg-grid');
  if (!g) return;

  // ── Horizontal lines (one per row, connecting front→back) ──
  ROWS.forEach(row => {
    const f = getPos('front',   row.t);
    const b = getPos('back',    row.t);
    const c = getPos('central', row.t);

    // full horizontal line
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', f.x); line.setAttribute('y1', f.y);
    line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
    line.setAttribute('stroke', 'var(--grid-col)');
    line.setAttribute('stroke-width', '1');
    g.appendChild(line);
  });

  // ── Vertical / slanted column lines ──
  // Left edge (Front)
  addLine(g,
    getPos('front', 0),
    getPos('front', 1),
    'var(--grid-col)', 1.5);

  // Right edge (Back)
  addLine(g,
    getPos('back', 0),
    getPos('back', 1),
    'var(--grid-col)', 1.5);

  // Central column
  addLine(g,
    getPos('central', 0),
    getPos('central', 1),
    'var(--grid-col-light)', 1);

  // ── Dashed connectors (Close-mid ↔ Open-mid rows, front-central and central-back) ──
  // These represent the "stepping" lines in the official IPA chart
  // between adjacent columns at each row tier (shown as dashes in the reference)
  const dashedRows = ['close', 'near-close', 'close-mid', 'mid', 'open-mid', 'near-open', 'open'];
  // already drawn as solid lines above. The dashes are the horizontal lines.
}

function addLine(g, p1, p2, stroke, width) {
  const line = document.createElementNS(NS, 'line');
  line.setAttribute('x1', p1.x); line.setAttribute('y1', p1.y);
  line.setAttribute('x2', p2.x); line.setAttribute('y2', p2.y);
  line.setAttribute('stroke', stroke);
  line.setAttribute('stroke-width', width);
  g.appendChild(line);
}

/* ── Row labels (left side) ── */
function buildRowLabels() {
  const container = document.getElementById('row-labels');
  if (!container) return;

  // We position labels to match SVG row y positions
  // The SVG is rendered at a certain height; we use flex with manual top offsets
  // To align precisely we use absolute positioning relative to the SVG wrapper

  // We'll inject them as absolute-positioned items
  const wrap = container.parentElement; // .trapezoid-wrap
  wrap.style.position = 'relative';

  // Get SVG viewBox height = 460, actual rendered height computed later via ResizeObserver
  // Use percentage-based top for labels
  const svgEl = document.getElementById('vowel-svg');

  ROWS.forEach(row => {
    const f = getPos('front', row.t);
    // y fraction in viewBox (0 0 500 460)
    const yFrac = f.y / 460;

    const label = document.createElement('div');
    label.className = 'row-label-item';
    label.textContent = row.label;
    label.dataset.rowId = row.id;
    label.style.cssText = `
      position: absolute;
      right: calc(100% - ${TRAP.frontClose.x / 500 * 100}% + 8px);
      top: 0;
      transform: translateY(-50%);
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--text-muted);
      white-space: nowrap;
      text-align: right;
    `;
    // We'll position these via JS after mount using SVG bounding box
    container.appendChild(label);
  });

  // Position after layout using ResizeObserver
  positionRowLabels();
  new ResizeObserver(positionRowLabels).observe(svgEl);
}

function positionRowLabels() {
  const svgEl = document.getElementById('vowel-svg');
  const container = document.getElementById('row-labels');
  if (!svgEl || !container) return;
  const svgRect = svgEl.getBoundingClientRect();
  const wrapRect = container.parentElement.getBoundingClientRect();
  const svgH = svgRect.height;
  const svgW = svgRect.width;
  const scaleY = svgH / 460;
  const scaleX = svgW / 500;

  const items = container.querySelectorAll('.row-label-item');
  items.forEach((item, i) => {
    const row = ROWS[i];
    const f   = getPos('front', row.t);
    const absY = svgRect.top - wrapRect.top + f.y * scaleY;
    const absX = svgRect.left - wrapRect.left + f.x * scaleX;
    item.style.top  = absY + 'px';
    item.style.right = (wrapRect.width - absX + 6) + 'px';
    item.style.transform = 'translateY(-50%)';
  });
}

/* ── Vowel point rendering ── */
// Map data keys → row t and column id
const HEIGHT_T = {
  'close': 0.000,      '閉': 0.000,
  'near-close': 0.140, '次閉': 0.140,
  'close-mid': 0.285,  '半閉': 0.285,
  'mid': 0.430,        '中': 0.430,
  'open-mid': 0.570,   '半開': 0.570,
  'near-open': 0.715,  '次開': 0.715,
  'open': 1.000,       '開': 1.000,
};
const BACKNESS_COL = {
  'front': 'front',   '前': 'front',
  'central': 'central','央': 'central',
  'back': 'back',     '後': 'back',
};

function renderVowelPoints() {
  const g = document.getElementById('vowel-points');
  if (!g || !IPA_VOWEL_DATA) return;

  IPA_VOWEL_DATA.vowels.forEach(v => {
    const t   = HEIGHT_T[v.height];
    const col = BACKNESS_COL[v.backness];
    if (t === undefined || !col) return;

    const pos = getPos(col, t);

    // Horizontal nudge: unrounded left of intersection, rounded right
    // Gap of ~12px between pair
    const nudge = v.rounded ? 13 : -13;
    const cx = pos.x + nudge;
    const cy = pos.y;

    const color = v.rounded ? 'var(--pt-rounded)' : 'var(--pt-unrounded)';

    // Container group
    const grp = document.createElementNS(NS, 'g');
    grp.setAttribute('class', 'vbtn');
    grp.setAttribute('role', 'button');
    grp.setAttribute('tabindex', '0');
    grp.setAttribute('aria-label', `${v.symbol} ${v.name}`);
    grp.dataset.symbol = v.symbol;

    // Hit area
    const hit = document.createElementNS(NS, 'circle');
    hit.setAttribute('class', 'hit');
    hit.setAttribute('cx', cx); hit.setAttribute('cy', cy); hit.setAttribute('r', '18');
    grp.appendChild(hit);

    // Dot
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('class', 'dot');
    dot.setAttribute('cx', cx); dot.setAttribute('cy', cy);
    dot.setAttribute('r', '4');
    dot.setAttribute('fill', color);
    dot.setAttribute('opacity', '0.75');
    grp.appendChild(dot);

    // Label
    const txt = document.createElementNS(NS, 'text');
    txt.setAttribute('x', cx + (v.rounded ? 14 : -14));
    txt.setAttribute('y', cy);
    txt.setAttribute('text-anchor', v.rounded ? 'start' : 'end');
    txt.setAttribute('fill', color);
    txt.textContent = v.symbol;
    grp.appendChild(txt);

    // Events
    grp.addEventListener('click',   () => selectVowel(v.symbol));
    grp.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectVowel(v.symbol); }
    });
    g.appendChild(grp);
  });
}

/* ══════════════════════════════════════════════
   TONGUE ANIMATION
   ─────────────────────────────────────────────
   SVG viewBox: 0 0 420 380

   Oral cavity coordinate reference:
   • Front of mouth (lip): x≈80,  y≈170 (teeth area)
   • Hard palate arc:      x≈100-305, y≈50-170
   • Velum:                x≈270, y≈175-265
   • Tongue root:          x≈295, y≈300 (mostly fixed)

   For each vowel position we store:
   • peak  {x,y}  — highest point of tongue body (the coloured dot)
   • root  {x,y}  — tongue root (mostly static, ~x285 y300)
   • tip   {x,y}  — tongue tip (front edge)

   The tongue dorsum arc (coloured line like reference image 2)
   is drawn as a cubic bezier from tip through peak to root.
   ══════════════════════════════════════════════ */

const TONGUE_SHAPES = {
  /* ── FRONT COLUMN ── */
  'close-front': {
    tip:  { x: 108, y: 178 },
    peak: { x: 168, y:  68 },   // high front — close to hard palate
    root: { x: 290, y: 298 },
  },
  'near-close-front': {
    tip:  { x: 106, y: 180 },
    peak: { x: 165, y:  82 },
    root: { x: 290, y: 298 },
  },
  'close-mid-front': {
    tip:  { x: 104, y: 184 },
    peak: { x: 162, y:  98 },
    root: { x: 290, y: 300 },
  },
  'mid-front': {
    tip:  { x: 102, y: 188 },
    peak: { x: 158, y: 118 },
    root: { x: 290, y: 302 },
  },
  'open-mid-front': {
    tip:  { x: 100, y: 193 },
    peak: { x: 152, y: 140 },
    root: { x: 290, y: 304 },
  },
  'near-open-front': {
    tip:  { x:  98, y: 198 },
    peak: { x: 148, y: 158 },
    root: { x: 290, y: 306 },
  },
  'open-front': {
    tip:  { x:  96, y: 205 },
    peak: { x: 140, y: 178 },   // tongue flat, low in mouth
    root: { x: 290, y: 308 },
  },

  /* ── CENTRAL COLUMN ── */
  'close-central': {
    tip:  { x: 106, y: 186 },
    peak: { x: 210, y:  72 },
    root: { x: 292, y: 298 },
  },
  'near-close-central': {
    tip:  { x: 105, y: 188 },
    peak: { x: 210, y:  88 },
    root: { x: 292, y: 298 },
  },
  'close-mid-central': {
    tip:  { x: 104, y: 190 },
    peak: { x: 210, y: 108 },
    root: { x: 292, y: 300 },
  },
  'mid-central': {
    tip:  { x: 103, y: 194 },
    peak: { x: 210, y: 128 },
    root: { x: 292, y: 302 },
  },
  'open-mid-central': {
    tip:  { x: 101, y: 198 },
    peak: { x: 210, y: 148 },
    root: { x: 292, y: 304 },
  },
  'near-open-central': {
    tip:  { x:  99, y: 202 },
    peak: { x: 210, y: 165 },
    root: { x: 292, y: 306 },
  },
  'open-central': {
    tip:  { x:  96, y: 208 },
    peak: { x: 208, y: 182 },
    root: { x: 292, y: 308 },
  },

  /* ── BACK COLUMN ── */
  'close-back': {
    tip:  { x: 104, y: 192 },
    peak: { x: 262, y:  78 },   // high back — near velum
    root: { x: 295, y: 296 },
  },
  'near-close-back': {
    tip:  { x: 103, y: 194 },
    peak: { x: 260, y:  95 },
    root: { x: 295, y: 296 },
  },
  'close-mid-back': {
    tip:  { x: 102, y: 197 },
    peak: { x: 258, y: 112 },
    root: { x: 295, y: 298 },
  },
  'mid-back': {
    tip:  { x: 101, y: 200 },
    peak: { x: 255, y: 132 },
    root: { x: 295, y: 300 },
  },
  'open-mid-back': {
    tip:  { x: 100, y: 205 },
    peak: { x: 252, y: 150 },
    root: { x: 295, y: 302 },
  },
  'near-open-back': {
    tip:  { x:  98, y: 210 },
    peak: { x: 248, y: 168 },
    root: { x: 295, y: 304 },
  },
  'open-back': {
    tip:  { x:  96, y: 215 },
    peak: { x: 244, y: 186 },
    root: { x: 295, y: 308 },
  },
};

const H_NORM = { '閉':'close','次閉':'near-close','半閉':'close-mid','中':'mid','半開':'open-mid','次開':'near-open','開':'open' };
const B_NORM = { '前':'front','央':'central','後':'back' };

function tongueKey(height, backness) {
  const h = H_NORM[height]  || height;
  const b = B_NORM[backness] || backness;
  return `${h}-${b}`;
}

/* Build tongue body path (filled organic shape) */
function buildTongueBody(shape) {
  const { tip, peak, root } = shape;
  // Floor: from root along jaw to tip (below the dorsum)
  const floorMidX = (root.x * 0.4 + tip.x * 0.6);
  const floorMidY = Math.max(tip.y, root.y) + 28;
  const tipBotX   = tip.x - 4;
  const tipBotY   = tip.y + 16;
  // Dorsum (top surface)
  const d1x = tip.x  + (peak.x - tip.x)  * 0.4;
  const d1y = tip.y  + (peak.y - tip.y)  * 0.35 - 10;
  const d2x = peak.x + (root.x - peak.x) * 0.45;
  const d2y = peak.y + (root.y - peak.y) * 0.35;

  return [
    `M ${root.x} ${root.y}`,
    `C ${floorMidX+30} ${floorMidY+10}, ${floorMidX-20} ${floorMidY}, ${tipBotX} ${tipBotY}`,
    `C ${tipBotX-2} ${tip.y+4}, ${tip.x-2} ${tip.y}, ${tip.x} ${tip.y}`,
    `C ${d1x} ${d1y}, ${d2x} ${d2y}, ${root.x} ${root.y}`,
    'Z'
  ].join(' ');
}

/* Build dorsum arc (the coloured line — like the coloured curves in reference image 2) */
function buildTongueDorsum(shape) {
  const { tip, peak, root } = shape;
  const c1x = tip.x  + (peak.x - tip.x)  * 0.38;
  const c1y = tip.y  + (peak.y - tip.y)  * 0.3 - 12;
  const c2x = peak.x + (root.x - peak.x) * 0.42;
  const c2y = peak.y + (root.y - peak.y) * 0.32;
  return `M ${tip.x} ${tip.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${root.x} ${root.y}`;
}

let prevShape = null;

function animateTongue(height, backness) {
  const key   = tongueKey(height, backness);
  const shape = TONGUE_SHAPES[key];
  if (!shape) { console.warn('No tongue shape for', key); return; }

  const bodyEl  = document.getElementById('tongue-body');
  const dorsum  = document.getElementById('tongue-dorsum');
  const peakDot = document.getElementById('tongue-peak-dot');
  const idle    = document.getElementById('tongue-idle');

  if (idle) idle.setAttribute('opacity', '0');

  const toBody   = buildTongueBody(shape);
  const toDorsum = buildTongueDorsum(shape);

  // Animate via WAAPI if available
  if (prevShape && bodyEl && typeof bodyEl.animate === 'function') {
    try {
      bodyEl.animate([{ d: buildTongueBody(prevShape) }, { d: toBody }],
        { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
        .onfinish = () => bodyEl.setAttribute('d', toBody);
      if (dorsum) {
        dorsum.animate([{ d: buildTongueDorsum(prevShape) }, { d: toDorsum }],
          { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
          .onfinish = () => dorsum.setAttribute('d', toDorsum);
      }
    } catch(e) {
      // fallback
      if (bodyEl) bodyEl.setAttribute('d', toBody);
      if (dorsum) dorsum.setAttribute('d', toDorsum);
    }
  } else {
    if (bodyEl) bodyEl.setAttribute('d', toBody);
    if (dorsum) dorsum.setAttribute('d', toDorsum);
  }

  // Peak dot
  if (peakDot) {
    peakDot.setAttribute('cx', shape.peak.x);
    peakDot.setAttribute('cy', shape.peak.y);
    peakDot.setAttribute('opacity', '1');
  }

  prevShape = shape;
}

/* ══════════════════════════════════════════════
   LIP ANIMATION
   SVG viewBox: 0 0 220 180
   Center: cx=110, cy=100
   ══════════════════════════════════════════════ */
const OPENNESS_MAP = {
  'close': 0.06,     '閉':0.06,
  'near-close': 0.22,'次閉':0.22,
  'close-mid': 0.38, '半閉':0.38,
  'mid': 0.52,       '中':0.52,
  'open-mid': 0.66,  '半開':0.66,
  'near-open': 0.80, '次開':0.80,
  'open': 0.94,      '開':0.94,
};

function buildLipPaths(rounded, openness) {
  const cx = 110, cy = 100;

  // Opening size
  const half_h = rounded ? (5  + openness * 18) : (3  + openness * 24);
  const half_w = rounded ? (12 + openness * 16) : (28 + openness * 38);

  const top  = cy - half_h;
  const bot  = cy + half_h;
  const left = cx - half_w;
  const right= cx + half_w;

  // Bezier control offsets
  const vc = rounded ? half_h * 0.65 : half_h * 0.40;
  const hc = half_w  * 0.55;

  // Opening void
  const opening = `
    M ${left} ${cy}
    C ${left+hc} ${top-vc}, ${right-hc} ${top-vc}, ${right} ${cy}
    C ${right-hc} ${bot+vc}, ${left+hc} ${bot+vc}, ${left} ${cy} Z`;

  // Lip thickness
  const lt  = rounded ? 11 : 7;
  const lc  = rounded ? 15 : 9;

  // Upper lip
  const ulTop = top - lt - (rounded ? 7 : 2);
  const ul = `
    M ${left-5} ${cy}
    C ${left+hc*0.9} ${top-vc*0.8}, ${right-hc*0.9} ${top-vc*0.8}, ${right+5} ${cy}
    C ${right-hc*0.7} ${top-lc}, ${cx+10} ${ulTop}, ${cx} ${ulTop-4}
    C ${cx-10} ${ulTop}, ${left+hc*0.7} ${top-lc}, ${left-5} ${cy} Z`;

  // Lower lip
  const llBot = bot + lt + (rounded ? 6 : 2);
  const ll = `
    M ${left-5} ${cy}
    C ${left+hc*0.9} ${bot+vc*0.8}, ${right-hc*0.9} ${bot+vc*0.8}, ${right+5} ${cy}
    C ${right-hc*0.7} ${bot+lc}, ${cx+8} ${llBot}, ${cx} ${llBot+3}
    C ${cx-8} ${llBot}, ${left+hc*0.7} ${bot+lc}, ${left-5} ${cy} Z`;

  // Teeth visible if enough opening
  const showTeeth = openness > 0.18;
  const tw = Math.min(half_w - 10, half_w * 0.72);
  const teethU = showTeeth ? `M ${cx-tw} ${cy-2} L ${cx+tw} ${cy-2} L ${cx+tw} ${top+3} L ${cx-tw} ${top+3} Z` : '';
  const teethL = showTeeth ? `M ${cx-tw} ${cy+2} L ${cx+tw} ${cy+2} L ${cx+tw} ${bot-3} L ${cx-tw} ${bot-3} Z` : '';

  return { opening, ul, ll, teethU, teethL };
}

function animateLips(rounded, height) {
  const openness = OPENNESS_MAP[height] ?? 0.5;
  const paths = buildLipPaths(rounded, openness);
  const idle = document.getElementById('lip-idle');
  if (idle) idle.setAttribute('opacity', '0');

  setSVGPath('lip-opening', paths.opening);
  setSVGPath('lip-upper',   paths.ul);
  setSVGPath('lip-lower',   paths.ll);
  setSVGPath('lip-teeth-u', paths.teethU);
  setSVGPath('lip-teeth-l', paths.teethL);

  const tag = document.getElementById('lip-tag');
  if (tag) tag.textContent = rounded ? '圓唇 Rounded' : '展唇 Unrounded';
}

function setSVGPath(id, d) {
  const el = document.getElementById(id);
  if (el) el.setAttribute('d', d || '');
}

/* ══════════════════════════════════════════════
   SELECT VOWEL — master handler
   ══════════════════════════════════════════════ */
function selectVowel(symbol) {
  const vowel = IPA_VOWEL_DATA.vowels.find(v => v.symbol === symbol);
  if (!vowel) return;

  // Highlight active button
  document.querySelectorAll('.vbtn').forEach(b =>
    b.classList.toggle('active', b.dataset.symbol === symbol));

  // Header display
  const hsSym  = document.getElementById('hs-sym');
  const hsName = document.getElementById('hs-name');
  if (hsSym)  hsSym.textContent  = vowel.symbol;
  if (hsName) hsName.textContent = vowel.name;

  // Info strip
  setVal('v-height',   vowel.height);
  setVal('v-backness', vowel.backness);
  setVal('v-round',    vowel.rounded ? '圓唇' : '展唇');

  // Animate
  animateTongue(vowel.height, vowel.backness);
  animateLips(vowel.rounded, vowel.height);

  // Detail
  populateDetail(vowel);

  // Audio
  const pb = document.getElementById('play-btn');
  if (pb) { pb.disabled = !vowel.audio; }
  setupAudio(vowel.audio);
}

function setVal(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/* ── Detail panel ── */
function populateDetail(vowel) {
  document.getElementById('detail-empty').hidden  = true;
  document.getElementById('detail-content').hidden = false;
  document.getElementById('det-sym').textContent  = vowel.symbol;
  document.getElementById('det-name').textContent = vowel.name;
  document.getElementById('det-desc').textContent = vowel.description || '暫無說明資料。';

  const tags = document.getElementById('det-tags');
  tags.innerHTML = '';
  tags.appendChild(mkTag(vowel.height,   'dtag-h'));
  tags.appendChild(mkTag(vowel.backness, 'dtag-b'));
  tags.appendChild(mkTag(vowel.rounded ? '圓唇' : '展唇', vowel.rounded ? 'dtag-r' : 'dtag-ur'));

  const tbody = document.getElementById('det-ex');
  const noEx  = document.getElementById('det-no-ex');
  tbody.innerHTML = '';
  if (vowel.examples && vowel.examples.length) {
    vowel.examples.forEach(ex => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${ex.language}</td><td>${ex.word}</td><td>${ex.ipa}</td><td>${ex.note||''}</td>`;
      tbody.appendChild(tr);
    });
    tbody.parentElement.hidden = false;
    noEx.hidden = true;
  } else {
    tbody.parentElement.hidden = true;
    noEx.hidden = false;
  }
}

function mkTag(text, cls) {
  const s = document.createElement('span');
  s.className = `dtag ${cls}`;
  s.textContent = text;
  return s;
}

/* ── Sidebar ── */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggle  = document.getElementById('sidebar-toggle');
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

/* ── Audio ── */
const audioEl = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');

function setupAudio(src) {
  if (!audioEl) return;
  audioEl.pause();
  audioEl.src = src || '';
  playBtn?.classList.remove('playing');
}
function stopAudio() {
  audioEl?.pause();
  if (audioEl) audioEl.currentTime = 0;
  playBtn?.classList.remove('playing');
}
playBtn?.addEventListener('click', () => {
  if (!audioEl.src || audioEl.src === window.location.href) return;
  if (audioEl.paused) {
    audioEl.play().then(() => playBtn.classList.add('playing'))
      .catch(() => { playBtn.title = '無法播放音檔'; });
  } else {
    stopAudio();
  }
});
audioEl?.addEventListener('ended', () => playBtn?.classList.remove('playing'));

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof IPA_VOWEL_DATA === 'undefined') {
    console.error('IPA_VOWEL_DATA not found. Ensure data.js loads before main.js.');
    return;
  }
  drawGrid();
  buildRowLabels();
  renderVowelPoints();
  initSidebar();

  // Auto-select /i/ on load
  const first = IPA_VOWEL_DATA.vowels.find(v => v.symbol === 'i') || IPA_VOWEL_DATA.vowels[0];
  if (first) selectVowel(first.symbol);
});
