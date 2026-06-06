/* ═══════════════════════════════════════════════
   IPA VOWELS — main.js
   Handles: sidebar toggle, vowel click,
            audio playback, tongue animation,
            lip shape update, info panel
   ═══════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────
   1. VOWEL DATA
   Each entry defines:
   - name      : Chinese name
   - eng       : English name
   - desc      : brief description
   - rounded   : boolean
   - tongue    : SVG path `d` for the tongue curve
                 (sagittal view, 300×260 viewBox)
   - tongueFill: SVG path `d` for tongue body fill
   - lipRx/Ry  : mouth opening half-axes (cx=100, cy=130)
   - teethVis  : teeth visibility (0–1)
   - upperLip  : SVG path for upper lip
   - lowerLip  : SVG path for lower lip
   - audio     : filename in audio/ folder
   ────────────────────────────────────────────── */

/* Tongue coordinate system (viewBox 300×260):
   Palate arch: M 80,95 Q 120,70 165,72 Q 200,74 220,95 Q 235,112 238,135
   Tongue tip starts near x=65, y≈175 (neutral)

   Heights map to y of tongue peak:
     Close     → peak y ≈ 82   (very high, near palate)
     Near-close→ peak y ≈ 95
     Close-mid → peak y ≈ 110
     Mid       → peak y ≈ 125
     Open-mid  → peak y ≈ 140
     Near-open → peak y ≈ 158
     Open      → peak y ≈ 175  (low, flat)

   Front/Central/Back maps to x of tongue peak:
     Front  → peak cx ≈ 160-170
     Central→ peak cx ≈ 185-195
     Back   → peak cx ≈ 210-225
*/

const VOWEL_DATA = {
  /* ── Close Front ── */
  'i': {
    name: '閉前展唇母音', eng: 'Close front unrounded',
    desc: '舌位最高、最前，嘴唇展開。英語 "see" 的 /iː/。',
    rounded: false,
    tongue:     'M 65,178 Q 110,170 155,80  Q 168,72  178,80',
    tongueFill: 'M 65,188 Q 110,180 155,88  Q 168,78  178,82 L 178,80 Q 168,72 155,80 Q 110,170 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 38, lipRy: 6, teethVis: 0.9,
    upperLip: 'M 62,125 Q 80,119 100,121 Q 120,119 138,125',
    lowerLip: 'M 62,125 Q 80,132 100,133 Q 120,132 138,125',
    audio: 'audio/i.mp3'
  },
  'y': {
    name: '閉前圓唇母音', eng: 'Close front rounded',
    desc: '舌位同 /i/，但嘴唇圓起。法語 "lune" 的 /y/。',
    rounded: true,
    tongue:     'M 65,178 Q 110,170 155,80  Q 168,72  178,80',
    tongueFill: 'M 65,188 Q 110,180 155,88  Q 168,78  178,82 L 178,80 Q 168,72 155,80 Q 110,170 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 16, lipRy: 14, teethVis: 0,
    upperLip: 'M 84,118 Q 93,112 100,111 Q 107,112 116,118',
    lowerLip: 'M 84,118 Q 93,125 100,127 Q 107,125 116,118',
    audio: 'audio/y.mp3'
  },

  /* ── Close Central ── */
  'ɨ': {
    name: '閉央展唇母音', eng: 'Close central unrounded',
    desc: '舌位高、居中，嘴唇展開。羅馬尼亞語 "înainte" 的 /ɨ/。',
    rounded: false,
    tongue:     'M 65,178 Q 105,172 150,100 Q 178,78  198,85',
    tongueFill: 'M 65,188 Q 105,182 150,108 Q 178,84  198,89 L 198,85 Q 178,78 150,100 Q 105,172 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 35, lipRy: 7, teethVis: 0.7,
    upperLip: 'M 65,124 Q 81,118 100,120 Q 119,118 135,124',
    lowerLip: 'M 65,124 Q 81,133 100,134 Q 119,133 135,124',
    audio: 'audio/ɨ.mp3'
  },
  'ʉ': {
    name: '閉央圓唇母音', eng: 'Close central rounded',
    desc: '舌位高、居中，嘴唇圓起。挪威語中出現。',
    rounded: true,
    tongue:     'M 65,178 Q 105,172 150,100 Q 178,78  198,85',
    tongueFill: 'M 65,188 Q 105,182 150,108 Q 178,84  198,89 L 198,85 Q 178,78 150,100 Q 105,172 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 18, lipRy: 15, teethVis: 0,
    upperLip: 'M 82,117 Q 92,110 100,109 Q 108,110 118,117',
    lowerLip: 'M 82,117 Q 92,126 100,128 Q 108,126 118,117',
    audio: 'audio/ʉ.mp3'
  },

  /* ── Close Back ── */
  'ɯ': {
    name: '閉後展唇母音', eng: 'Close back unrounded',
    desc: '舌位高、最後，嘴唇展開。土耳其語 "kız" 的 /ɯ/。',
    rounded: false,
    tongue:     'M 65,178 Q 100,175 140,115 Q 168,95  215,83',
    tongueFill: 'M 65,188 Q 100,185 140,123 Q 168,101 215,89 L 215,83 Q 168,95 140,115 Q 100,175 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 36, lipRy: 7, teethVis: 0.6,
    upperLip: 'M 64,124 Q 80,118 100,120 Q 120,118 136,124',
    lowerLip: 'M 64,124 Q 80,133 100,135 Q 120,133 136,124',
    audio: 'audio/ɯ.mp3'
  },
  'u': {
    name: '閉後圓唇母音', eng: 'Close back rounded',
    desc: '舌位高、最後，嘴唇圓起。英語 "boot" 的 /uː/。',
    rounded: true,
    tongue:     'M 65,178 Q 100,175 140,115 Q 168,95  215,83',
    tongueFill: 'M 65,188 Q 100,185 140,123 Q 168,101 215,89 L 215,83 Q 168,95 140,115 Q 100,175 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 14, lipRy: 14, teethVis: 0,
    upperLip: 'M 86,117 Q 94,109 100,108 Q 106,109 114,117',
    lowerLip: 'M 86,117 Q 94,128 100,130 Q 106,128 114,117',
    audio: 'audio/u.mp3'
  },

  /* ── Near-close ── */
  'ɪ': {
    name: '次閉次前展唇母音', eng: 'Near-close near-front unrounded',
    desc: '比 /i/ 稍低稍後。英語 "kit" 的 /ɪ/。',
    rounded: false,
    tongue:     'M 65,178 Q 108,173 155,93  Q 168,83  180,90',
    tongueFill: 'M 65,188 Q 108,183 155,101 Q 168,89  180,94 L 180,90 Q 168,83 155,93 Q 108,173 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 37, lipRy: 7, teethVis: 0.8,
    upperLip: 'M 63,124 Q 80,118 100,120 Q 120,118 137,124',
    lowerLip: 'M 63,124 Q 80,133 100,134 Q 120,133 137,124',
    audio: 'audio/ɪ.mp3'
  },
  'ʏ': {
    name: '次閉次前圓唇母音', eng: 'Near-close near-front rounded',
    desc: '比 /y/ 稍低。瑞典語中出現。',
    rounded: true,
    tongue:     'M 65,178 Q 108,173 155,93  Q 168,83  180,90',
    tongueFill: 'M 65,188 Q 108,183 155,101 Q 168,89  180,94 L 180,90 Q 168,83 155,93 Q 108,173 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 17, lipRy: 14, teethVis: 0,
    upperLip: 'M 83,118 Q 93,111 100,110 Q 107,111 117,118',
    lowerLip: 'M 83,118 Q 93,126 100,128 Q 107,126 117,118',
    audio: 'audio/ʏ.mp3'
  },
  'ʊ': {
    name: '次閉次後圓唇母音', eng: 'Near-close near-back rounded',
    desc: '比 /u/ 稍低稍前。英語 "foot" 的 /ʊ/。',
    rounded: true,
    tongue:     'M 65,178 Q 100,175 142,108 Q 170,90  215,90',
    tongueFill: 'M 65,188 Q 100,185 142,116 Q 170,96  215,96 L 215,90 Q 170,90 142,108 Q 100,175 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 16, lipRy: 14, teethVis: 0,
    upperLip: 'M 84,118 Q 93,111 100,110 Q 107,111 116,118',
    lowerLip: 'M 84,118 Q 93,126 100,128 Q 107,126 116,118',
    audio: 'audio/ʊ.mp3'
  },

  /* ── Close-mid ── */
  'e': {
    name: '半閉前展唇母音', eng: 'Close-mid front unrounded',
    desc: '舌位中高、偏前，嘴唇展開。法語 "été" 的 /e/。',
    rounded: false,
    tongue:     'M 65,178 Q 108,173 153,108 Q 165,98  175,105',
    tongueFill: 'M 65,188 Q 108,183 153,116 Q 165,104 175,109 L 175,105 Q 165,98 153,108 Q 108,173 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 36, lipRy: 9, teethVis: 0.7,
    upperLip: 'M 64,123 Q 80,116 100,118 Q 120,116 136,123',
    lowerLip: 'M 64,123 Q 80,134 100,136 Q 120,134 136,123',
    audio: 'audio/e.mp3'
  },
  'ø': {
    name: '半閉前圓唇母音', eng: 'Close-mid front rounded',
    desc: '舌位同 /e/，嘴唇圓起。法語 "feu" 的 /ø/。',
    rounded: true,
    tongue:     'M 65,178 Q 108,173 153,108 Q 165,98  175,105',
    tongueFill: 'M 65,188 Q 108,183 153,116 Q 165,104 175,109 L 175,105 Q 165,98 153,108 Q 108,173 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 19, lipRy: 16, teethVis: 0,
    upperLip: 'M 81,116 Q 91,108 100,107 Q 109,108 119,116',
    lowerLip: 'M 81,116 Q 91,127 100,129 Q 109,127 119,116',
    audio: 'audio/ø.mp3'
  },
  'ɘ': {
    name: '半閉央展唇母音', eng: 'Close-mid central unrounded',
    desc: '舌位中高、居中，嘴唇展開。',
    rounded: false,
    tongue:     'M 65,178 Q 105,174 148,115 Q 172,100 195,107',
    tongueFill: 'M 65,188 Q 105,184 148,123 Q 172,106 195,113 L 195,107 Q 172,100 148,115 Q 105,174 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 34, lipRy: 9, teethVis: 0.6,
    upperLip: 'M 66,123 Q 81,116 100,118 Q 119,116 134,123',
    lowerLip: 'M 66,123 Q 81,134 100,136 Q 119,134 134,123',
    audio: 'audio/ɘ.mp3'
  },
  'ɵ': {
    name: '半閉央圓唇母音', eng: 'Close-mid central rounded',
    desc: '舌位中高、居中，嘴唇圓起。瑞典語中出現。',
    rounded: true,
    tongue:     'M 65,178 Q 105,174 148,115 Q 172,100 195,107',
    tongueFill: 'M 65,188 Q 105,184 148,123 Q 172,106 195,113 L 195,107 Q 172,100 148,115 Q 105,174 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 20, lipRy: 16, teethVis: 0,
    upperLip: 'M 80,116 Q 91,108 100,107 Q 109,108 120,116',
    lowerLip: 'M 80,116 Q 91,127 100,129 Q 109,127 120,116',
    audio: 'audio/ɵ.mp3'
  },
  'ɤ': {
    name: '半閉後展唇母音', eng: 'Close-mid back unrounded',
    desc: '舌位中高、偏後，嘴唇展開。韓語 "으" (ㅡ) 的 /ɯ/ 接近此音。',
    rounded: false,
    tongue:     'M 65,178 Q 100,176 138,120 Q 165,103 212,100',
    tongueFill: 'M 65,188 Q 100,186 138,128 Q 165,109 212,106 L 212,100 Q 165,103 138,120 Q 100,176 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 34, lipRy: 9, teethVis: 0.5,
    upperLip: 'M 66,123 Q 81,116 100,118 Q 119,116 134,123',
    lowerLip: 'M 66,123 Q 81,134 100,136 Q 119,134 134,123',
    audio: 'audio/ɤ.mp3'
  },
  'o': {
    name: '半閉後圓唇母音', eng: 'Close-mid back rounded',
    desc: '舌位中高、偏後，嘴唇圓起。西班牙語 "no" 的 /o/。',
    rounded: true,
    tongue:     'M 65,178 Q 100,176 138,120 Q 165,103 212,100',
    tongueFill: 'M 65,188 Q 100,186 138,128 Q 165,109 212,106 L 212,100 Q 165,103 138,120 Q 100,176 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 20, lipRy: 17, teethVis: 0,
    upperLip: 'M 80,115 Q 91,107 100,106 Q 109,107 120,115',
    lowerLip: 'M 80,115 Q 91,128 100,130 Q 109,128 120,115',
    audio: 'audio/o.mp3'
  },

  /* ── Mid ── */
  'ə': {
    name: '中央母音（央元音）', eng: 'Mid central',
    desc: '舌位居中，嘴唇自然。英語 "about" 的弱讀 /ə/（schwa）。',
    rounded: false,
    tongue:     'M 65,178 Q 103,174 148,128 Q 172,115 195,120',
    tongueFill: 'M 65,188 Q 103,184 148,136 Q 172,121 195,126 L 195,120 Q 172,115 148,128 Q 103,174 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 30, lipRy: 11, teethVis: 0.4,
    upperLip: 'M 70,122 Q 83,114 100,116 Q 117,114 130,122',
    lowerLip: 'M 70,122 Q 83,135 100,137 Q 117,135 130,122',
    audio: 'audio/ə.mp3'
  },

  /* ── Open-mid ── */
  'ɛ': {
    name: '半開前展唇母音', eng: 'Open-mid front unrounded',
    desc: '舌位中低、偏前，嘴唇展開。英語 "bed" 的 /ɛ/。',
    rounded: false,
    tongue:     'M 65,178 Q 108,174 152,135 Q 163,128 172,133',
    tongueFill: 'M 65,188 Q 108,184 152,143 Q 163,134 172,137 L 172,133 Q 163,128 152,135 Q 108,174 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 33, lipRy: 12, teethVis: 0.5,
    upperLip: 'M 67,121 Q 81,113 100,115 Q 119,113 133,121',
    lowerLip: 'M 67,121 Q 81,136 100,138 Q 119,136 133,121',
    audio: 'audio/ɛ.mp3'
  },
  'œ': {
    name: '半開前圓唇母音', eng: 'Open-mid front rounded',
    desc: '舌位同 /ɛ/，嘴唇圓起。法語 "peur" 的 /œ/。',
    rounded: true,
    tongue:     'M 65,178 Q 108,174 152,135 Q 163,128 172,133',
    tongueFill: 'M 65,188 Q 108,184 152,143 Q 163,134 172,137 L 172,133 Q 163,128 152,135 Q 108,174 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 21, lipRy: 18, teethVis: 0,
    upperLip: 'M 79,114 Q 91,105 100,104 Q 109,105 121,114',
    lowerLip: 'M 79,114 Q 91,129 100,131 Q 109,129 121,114',
    audio: 'audio/œ.mp3'
  },
  'ɜ': {
    name: '半開央展唇母音', eng: 'Open-mid central unrounded',
    desc: '舌位中低、居中，嘴唇展開。英語 "bird" 的 /ɜː/。',
    rounded: false,
    tongue:     'M 65,178 Q 103,175 145,140 Q 168,130 192,133',
    tongueFill: 'M 65,188 Q 103,185 145,148 Q 168,136 192,139 L 192,133 Q 168,130 145,140 Q 103,175 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 31, lipRy: 12, teethVis: 0.4,
    upperLip: 'M 69,121 Q 82,113 100,115 Q 118,113 131,121',
    lowerLip: 'M 69,121 Q 82,136 100,138 Q 118,136 131,121',
    audio: 'audio/ɜ.mp3'
  },
  'ɞ': {
    name: '半開央圓唇母音', eng: 'Open-mid central rounded',
    desc: '舌位中低、居中，嘴唇圓起。',
    rounded: true,
    tongue:     'M 65,178 Q 103,175 145,140 Q 168,130 192,133',
    tongueFill: 'M 65,188 Q 103,185 145,148 Q 168,136 192,139 L 192,133 Q 168,130 145,140 Q 103,175 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 22, lipRy: 18, teethVis: 0,
    upperLip: 'M 78,114 Q 91,105 100,104 Q 109,105 122,114',
    lowerLip: 'M 78,114 Q 91,129 100,131 Q 109,129 122,114',
    audio: 'audio/ɞ.mp3'
  },
  'ʌ': {
    name: '半開後展唇母音', eng: 'Open-mid back unrounded',
    desc: '舌位中低、偏後，嘴唇展開。英語 "strut" 的 /ʌ/。',
    rounded: false,
    tongue:     'M 65,178 Q 100,176 135,143 Q 160,133 208,128',
    tongueFill: 'M 65,188 Q 100,186 135,151 Q 160,139 208,134 L 208,128 Q 160,133 135,143 Q 100,176 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 31, lipRy: 12, teethVis: 0.4,
    upperLip: 'M 69,121 Q 82,113 100,115 Q 118,113 131,121',
    lowerLip: 'M 69,121 Q 82,136 100,138 Q 118,136 131,121',
    audio: 'audio/ʌ.mp3'
  },
  'ɔ': {
    name: '半開後圓唇母音', eng: 'Open-mid back rounded',
    desc: '舌位中低、偏後，嘴唇圓起。英語 "thought" 的 /ɔː/。',
    rounded: true,
    tongue:     'M 65,178 Q 100,176 135,143 Q 160,133 208,128',
    tongueFill: 'M 65,188 Q 100,186 135,151 Q 160,139 208,134 L 208,128 Q 160,133 135,143 Q 100,176 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 23, lipRy: 19, teethVis: 0,
    upperLip: 'M 77,113 Q 90,104 100,103 Q 110,104 123,113',
    lowerLip: 'M 77,113 Q 90,130 100,132 Q 110,130 123,113',
    audio: 'audio/ɔ.mp3'
  },

  /* ── Near-open ── */
  'æ': {
    name: '次開前展唇母音', eng: 'Near-open front unrounded',
    desc: '舌位較低、偏前，嘴唇展開。英語 "trap" 的 /æ/。',
    rounded: false,
    tongue:     'M 65,178 Q 105,176 148,158 Q 162,153 170,157',
    tongueFill: 'M 65,188 Q 105,186 148,166 Q 162,159 170,161 L 170,157 Q 162,153 148,158 Q 105,176 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 32, lipRy: 14, teethVis: 0.6,
    upperLip: 'M 68,119 Q 81,110 100,112 Q 119,110 132,119',
    lowerLip: 'M 68,119 Q 81,137 100,140 Q 119,137 132,119',
    audio: 'audio/æ.mp3'
  },
  'ɐ': {
    name: '次開央母音', eng: 'Near-open central',
    desc: '舌位低、居中。德語 "besser" 弱讀的 /ɐ/。',
    rounded: false,
    tongue:     'M 65,178 Q 103,177 145,160 Q 168,155 192,158',
    tongueFill: 'M 65,188 Q 103,187 145,168 Q 168,161 192,164 L 192,158 Q 168,155 145,160 Q 103,177 65,178 Z',
    tipX: 65, tipY: 178,
    lipRx: 30, lipRy: 14, teethVis: 0.5,
    upperLip: 'M 70,119 Q 82,110 100,112 Q 118,110 130,119',
    lowerLip: 'M 70,119 Q 82,137 100,140 Q 118,137 130,119',
    audio: 'audio/ɐ.mp3'
  },

  /* ── Open ── */
  'a': {
    name: '開前展唇母音', eng: 'Open front unrounded',
    desc: '舌位最低、偏前，嘴唇展開。西班牙語 "pa" 的 /a/。',
    rounded: false,
    tongue:     'M 65,180 Q 108,178 150,172 Q 165,170 173,172',
    tongueFill: 'M 65,190 Q 108,188 150,180 Q 165,176 173,178 L 173,172 Q 165,170 150,172 Q 108,178 65,180 Z',
    tipX: 65, tipY: 180,
    lipRx: 30, lipRy: 16, teethVis: 0.8,
    upperLip: 'M 70,117 Q 82,108 100,110 Q 118,108 130,117',
    lowerLip: 'M 70,117 Q 82,140 100,143 Q 118,140 130,117',
    audio: 'audio/a.mp3'
  },
  'ɶ': {
    name: '開前圓唇母音', eng: 'Open front rounded',
    desc: '舌位最低、偏前，嘴唇圓起。極少見。',
    rounded: true,
    tongue:     'M 65,180 Q 108,178 150,172 Q 165,170 173,172',
    tongueFill: 'M 65,190 Q 108,188 150,180 Q 165,176 173,178 L 173,172 Q 165,170 150,172 Q 108,178 65,180 Z',
    tipX: 65, tipY: 180,
    lipRx: 24, lipRy: 20, teethVis: 0,
    upperLip: 'M 76,111 Q 90,101 100,100 Q 110,101 124,111',
    lowerLip: 'M 76,111 Q 90,132 100,135 Q 110,132 124,111',
    audio: 'audio/ɶ.mp3'
  },
  'ä': {
    name: '開央母音', eng: 'Open central unrounded',
    desc: '舌位最低、居中，嘴唇展開。',
    rounded: false,
    tongue:     'M 65,180 Q 105,178 147,172 Q 170,170 192,172',
    tongueFill: 'M 65,190 Q 105,188 147,180 Q 170,176 192,178 L 192,172 Q 170,170 147,172 Q 105,178 65,180 Z',
    tipX: 65, tipY: 180,
    lipRx: 29, lipRy: 16, teethVis: 0.7,
    upperLip: 'M 71,117 Q 83,108 100,110 Q 117,108 129,117',
    lowerLip: 'M 71,117 Q 83,140 100,143 Q 117,140 129,117',
    audio: 'audio/ä.mp3'
  },
  'ɑ': {
    name: '開後展唇母音', eng: 'Open back unrounded',
    desc: '舌位最低、偏後，嘴唇展開。英語 "father" 的 /ɑː/。',
    rounded: false,
    tongue:     'M 65,180 Q 100,178 135,172 Q 160,168 208,165',
    tongueFill: 'M 65,190 Q 100,188 135,180 Q 160,174 208,171 L 208,165 Q 160,168 135,172 Q 100,178 65,180 Z',
    tipX: 65, tipY: 180,
    lipRx: 29, lipRy: 16, teethVis: 0.7,
    upperLip: 'M 71,117 Q 83,108 100,110 Q 117,108 129,117',
    lowerLip: 'M 71,117 Q 83,140 100,143 Q 117,140 129,117',
    audio: 'audio/ɑ.mp3'
  },
  'ɒ': {
    name: '開後圓唇母音', eng: 'Open back rounded',
    desc: '舌位最低、偏後，嘴唇圓起。英式英語 "lot" 的 /ɒ/。',
    rounded: true,
    tongue:     'M 65,180 Q 100,178 135,172 Q 160,168 208,165',
    tongueFill: 'M 65,190 Q 100,188 135,180 Q 160,174 208,171 L 208,165 Q 160,168 135,172 Q 100,178 65,180 Z',
    tipX: 65, tipY: 180,
    lipRx: 25, lipRy: 21, teethVis: 0,
    upperLip: 'M 75,110 Q 90,100 100,99 Q 110,100 125,110',
    lowerLip: 'M 75,110 Q 90,133 100,136 Q 110,133 125,110',
    audio: 'audio/ɒ.mp3'
  }
};

/* ──────────────────────────────────────────────
   2. DOM REFERENCES
   ────────────────────────────────────────────── */
const sidebar        = document.getElementById('sidebar');
const sidebarToggle  = document.getElementById('sidebar-toggle');
const selectedSymbol = document.getElementById('selected-symbol');
const selectedDetails= document.getElementById('selected-details');
const audio          = document.getElementById('ipa-audio');
const tonguePath     = document.getElementById('tongue-path');
const tongueFill     = document.getElementById('tongue-fill');
const tongueTip      = document.getElementById('tongue-tip');
const upperLip       = document.getElementById('upper-lip');
const lowerLip       = document.getElementById('lower-lip');
const mouthBg        = document.getElementById('mouth-bg');
const teethArea      = document.getElementById('teeth-area');
const lipLabel       = document.getElementById('lip-label');

/* ──────────────────────────────────────────────
   3. SIDEBAR TOGGLE
   ────────────────────────────────────────────── */
sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
  sidebar.classList.toggle('open');
});

/* ──────────────────────────────────────────────
   4. VOWEL CLICK HANDLER
   ────────────────────────────────────────────── */
let activeVowel = null;

document.getElementById('ipa-chart').addEventListener('click', (e) => {
  const el = e.target.closest('.vowel');
  if (!el) return;

  const symbol = el.dataset.vowel;
  const data = VOWEL_DATA[symbol];
  if (!data) return;

  // Deactivate previous
  if (activeVowel) activeVowel.classList.remove('active');
  el.classList.add('active');
  activeVowel = el;

  updateInfoPanel(symbol, data);
  animateTongue(data);
  animateLips(data);
  playAudio(data.audio, symbol);
});

/* ──────────────────────────────────────────────
   5. INFO PANEL UPDATE
   ────────────────────────────────────────────── */
function updateInfoPanel(symbol, data) {
  selectedSymbol.textContent = symbol;
  selectedDetails.innerHTML =
    `<strong>${data.name}</strong><br>` +
    `<em style="font-size:0.74rem;color:#1a4a6b">${data.eng}</em><br><br>` +
    data.desc + `<br><br>` +
    `<span style="color:#2d6e3e">` +
    (data.rounded ? '⬤ 圓唇（Rounded）' : '◯ 展唇（Unrounded）') +
    `</span>`;
}

/* ──────────────────────────────────────────────
   6. TONGUE ANIMATION
   ────────────────────────────────────────────── */
function animateTongue(data) {
  // Use CSS transition (set in stylesheet) — just update the `d` attribute
  tonguePath.setAttribute('d', data.tongue);
  tongueFill.setAttribute('d', data.tongueFill);
  tongueTip.setAttribute('cx', data.tipX);
  tongueTip.setAttribute('cy', data.tipY);
}

/* ──────────────────────────────────────────────
   7. LIP ANIMATION
   ────────────────────────────────────────────── */
function animateLips(data) {
  // Mouth opening background
  mouthBg.setAttribute('rx', data.lipRx);
  mouthBg.setAttribute('ry', data.lipRy);

  // Teeth visibility
  teethArea.setAttribute('rx', data.lipRx - 8);
  teethArea.setAttribute('ry', Math.max(0, data.lipRy - 3));
  teethArea.style.opacity = data.teethVis;

  // Lip paths
  upperLip.setAttribute('d', data.upperLip);
  lowerLip.setAttribute('d', data.lowerLip);

  // Label
  lipLabel.textContent = data.rounded ? '圓唇（Rounded）' : '展唇（Unrounded）';
  lipLabel.style.fill = data.rounded ? '#b05070' : '#1a4a6b';
}

/* ──────────────────────────────────────────────
   8. AUDIO PLAYBACK
   Tries to load from audio/ folder.
   Shows a visual fallback if file not found.
   ────────────────────────────────────────────── */
function playAudio(src, symbol) {
  audio.pause();
  audio.src = src;
  audio.load();

  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Audio file not found — silent fallback
      // (user needs to add audio files to audio/ folder)
      console.info(`音檔未找到：${src}。請將音檔放入 audio/ 資料夾。`);
    });
  }
}

/* ──────────────────────────────────────────────
   9. INIT — set default neutral tongue position
   ────────────────────────────────────────────── */
(function init() {
  // Default neutral / schwa-like position
  const neutral = VOWEL_DATA['ə'];
  animateTongue(neutral);
  animateLips({ ...neutral,
    lipRx: 28, lipRy: 10, teethVis: 0,
    upperLip: 'M 72,122 Q 83,115 100,117 Q 117,115 128,122',
    lowerLip: 'M 72,122 Q 83,135 100,137 Q 117,135 128,122',
    rounded: false
  });
  lipLabel.textContent = '（請選擇音標）';
})();
