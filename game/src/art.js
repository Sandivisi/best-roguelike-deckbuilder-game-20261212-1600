// Original SVG art for Cinderpath: the Warden, the spire's creatures,
// the volcanic backdrop and the little glyph on each card. No image files.

const wrap = (inner, w = 300, h = 300) =>
  `<svg viewBox="0 0 300 300" width="${w}" height="${h}" role="img" aria-hidden="true">${inner}</svg>`;

function wardenArt() {
  return wrap(`
    <ellipse cx="150" cy="278" rx="82" ry="14" fill="#000" opacity=".45"/>
    <path d="M150 38 L196 96 L214 262 L86 262 L104 96 Z" fill="#175e63"/>
    <path d="M150 38 L196 96 L206 262 L150 262 Z" fill="#0e454b"/>
    <path d="M104 96 L150 150 L196 96 L186 78 L150 112 L114 78 Z" fill="#39d0c4"/>
    <circle cx="150" cy="66" r="30" fill="#e8b98a"/>
    <path d="M118 62 Q150 18 182 62 L182 46 Q150 6 118 46 Z" fill="#3a2430"/>
    <circle cx="139" cy="66" r="4" fill="#241219"/><circle cx="161" cy="66" r="4" fill="#241219"/>
    <path d="M140 82 Q150 88 160 82" stroke="#8a5a33" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M196 120 L252 66 L262 76 L212 146 Z" fill="#d8dee6"/>
    <path d="M252 66 L272 44 L266 82 Z" fill="#f5f8fb"/>
    <rect x="188" y="128" width="30" height="10" rx="4" transform="rotate(-42 203 133)" fill="#ffb347"/>
    <path d="M104 128 Q64 150 70 202 L96 196 Q92 162 112 146 Z" fill="#0e454b"/>
    <circle cx="82" cy="204" r="14" fill="#e8b98a"/>
    <path d="M126 176 h48 l-6 34 h-36 Z" fill="#ffb347"/>
    <path d="M150 182 q12 12 0 24 q-12-12 0-24" fill="#ff5a1f"/>
    <path d="M96 262 h108 l8 16 H88 Z" fill="#241219"/>`, 252, 252);
}

function impArt() {
  return wrap(`
    <ellipse cx="150" cy="272" rx="76" ry="13" fill="#000" opacity=".45"/>
    <path d="M96 150 Q40 110 34 52 Q84 78 112 118 Z" fill="#7a2d4d"/>
    <path d="M204 150 Q260 110 266 52 Q216 78 188 118 Z" fill="#7a2d4d"/>
    <ellipse cx="150" cy="196" rx="64" ry="72" fill="#c2410c"/>
    <ellipse cx="150" cy="216" rx="40" ry="46" fill="#ffb347"/>
    <circle cx="150" cy="112" r="52" fill="#ea580c"/>
    <path d="M108 78 Q92 34 62 26 Q88 62 96 92 Z" fill="#571f12"/>
    <path d="M192 78 Q208 34 238 26 Q212 62 204 92 Z" fill="#571f12"/>
    <circle cx="130" cy="108" r="9" fill="#fff7d6"/><circle cx="170" cy="108" r="9" fill="#fff7d6"/>
    <circle cx="130" cy="110" r="4.5" fill="#241219"/><circle cx="170" cy="110" r="4.5" fill="#241219"/>
    <path d="M122 142 Q150 160 178 142 L168 158 L156 146 L144 158 L132 146 Z" fill="#fff7d6"/>
    <path d="M92 196 Q52 216 58 252" stroke="#c2410c" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M208 196 Q248 216 242 252" stroke="#c2410c" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M150 262 q30 14 58 2" stroke="#7a2d0d" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M208 264 l16-14 l-2 22 Z" fill="#ffb347"/>`);
}

function houndArt() {
  return wrap(`
    <ellipse cx="150" cy="274" rx="104" ry="13" fill="#000" opacity=".45"/>
    <path d="M52 190 Q18 150 30 104 Q58 140 74 172 Z" fill="#571f12"/>
    <path d="M30 104 q-8-26 12-38 q4 24-12 38" fill="#ff7a2f"/>
    <ellipse cx="152" cy="198" rx="92" ry="56" fill="#3f2a20"/>
    <path d="M84 168 Q150 138 224 166 L216 196 Q150 172 92 196 Z" fill="#ff5a1f" opacity=".85"/>
    <path d="M214 150 L286 178 L282 208 L218 214 Q196 182 214 150" fill="#4a3226"/>
    <path d="M232 148 L224 102 L258 132 Z" fill="#2a1a12"/>
    <path d="M196 156 L182 112 L216 140 Z" fill="#2a1a12"/>
    <circle cx="246" cy="176" r="8" fill="#ffd34d"/><circle cx="248" cy="177" r="3.5" fill="#241219"/>
    <path d="M252 204 l8 16 l8-14 l8 14 l6-18" fill="#fff7d6"/>
    <circle cx="284" cy="192" r="9" fill="#160d14"/>
    <rect x="86" y="232" width="24" height="42" rx="9" fill="#33241a"/>
    <rect x="196" y="232" width="24" height="42" rx="9" fill="#33241a"/>
    <path d="M120 160 q10-22 4-38 q18 14 12 38" fill="#ffb347"/>
    <path d="M168 156 q12-24 6-42 q20 16 12 42" fill="#ff7a2f"/>`);
}

function wraithArt(crown) {
  return wrap(`
    <ellipse cx="150" cy="280" rx="72" ry="11" fill="#000" opacity=".4"/>
    <path d="M150 34 Q222 60 216 160 Q212 226 236 268 L196 240 L172 274 L146 238 L118 272 L98 238 L62 266 Q88 220 84 158 Q78 60 150 34"
      fill="#4c3a5e" opacity=".96"/>
    <path d="M150 34 Q222 60 216 160 Q214 200 226 236 L196 214 Q204 120 150 34" fill="#37284a"/>
    <ellipse cx="150" cy="112" rx="42" ry="50" fill="#191021"/>
    <circle cx="134" cy="106" r="8" fill="#a7f3ea"/><circle cx="166" cy="106" r="8" fill="#a7f3ea"/>
    <ellipse cx="150" cy="140" rx="11" ry="17" fill="#39d0c4" opacity=".8"/>
    <path d="M92 178 Q52 196 44 238" stroke="#4c3a5e" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M208 178 Q248 196 256 238" stroke="#37284a" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M44 238 l-12 26 M56 244 l-4 28 M256 238 l12 26 M244 244 l4 28" stroke="#a7f3ea" stroke-width="6" stroke-linecap="round"/>
    ${crown ? '<path d="M112 44 L122 8 L142 34 L152 2 L164 34 L182 8 L190 46 Q150 58 112 44" fill="#ffd34d" stroke="#b8860b" stroke-width="3"/>' : ''}
    <circle cx="112" cy="206" r="6" fill="#84cc16" opacity=".8"/><circle cx="188" cy="222" r="5" fill="#84cc16" opacity=".8"/>`);
}

function serpentArt() {
  return wrap(`
    <ellipse cx="150" cy="278" rx="100" ry="13" fill="#000" opacity=".45"/>
    <path d="M56 262 Q40 196 108 188 Q176 180 168 128 Q162 84 214 66" fill="none" stroke="#7a2d0d" stroke-width="46" stroke-linecap="round"/>
    <path d="M56 262 Q40 196 108 188 Q176 180 168 128 Q162 84 214 66" fill="none" stroke="#c2410c" stroke-width="34" stroke-linecap="round"/>
    <path d="M70 240 q22-14 44-6 M96 196 q26-8 48 2 M150 150 q20-16 16-38" stroke="#ffb347" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="232" cy="62" rx="44" ry="34" fill="#ea580c" transform="rotate(-18 232 62)"/>
    <path d="M204 38 Q196 8 172 2 Q190 26 192 46 Z" fill="#571f12"/>
    <circle cx="240" cy="52" r="8" fill="#ffd34d"/><circle cx="242" cy="53" r="3.5" fill="#241219"/>
    <path d="M262 74 l10 18 l8-16" fill="#fff7d6"/>
    <path d="M274 66 q26 2 30 18 M304 84 l14-8 M304 84 l16 4" stroke="#e5484d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M118 188 q6-26-8-42 q24 10 22 42 M168 128 q10-24 0-42 q22 14 14 44" fill="#ff7a2f"/>`);
}

function golemArt() {
  return wrap(`
    <ellipse cx="150" cy="280" rx="96" ry="13" fill="#000" opacity=".5"/>
    <path d="M84 128 L52 236 L96 248 L112 160 Z" fill="#2e2a33"/>
    <path d="M216 128 L248 236 L204 248 L188 160 Z" fill="#211e26"/>
    <path d="M92 96 L208 96 L226 252 L74 252 Z" fill="#3b3644"/>
    <path d="M150 96 L208 96 L226 252 L150 252 Z" fill="#2c2833"/>
    <path d="M104 140 l34 22 l-18 30 M196 132 l-28 30 l22 26 M128 216 l30-14" stroke="#ff7a2f" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M106 96 L118 44 L182 44 L194 96 Z" fill="#454050"/>
    <rect x="124" y="64" width="18" height="9" rx="4" fill="#ffb347"/>
    <rect x="158" y="64" width="18" height="9" rx="4" fill="#ffb347"/>
    <path d="M128 88 h44" stroke="#160d14" stroke-width="7" stroke-linecap="round"/>
    <path d="M84 104 L40 84 L56 140 L92 140 Z" fill="#454050"/>
    <path d="M216 104 L260 84 L244 140 L208 140 Z" fill="#332f3c"/>
    <circle cx="150" cy="176" r="17" fill="#ff5a1f"/><circle cx="150" cy="176" r="8" fill="#ffd34d"/>
    <path d="M96 252 h44 v22 H88 Z M162 252 h44 l8 22 h-52 Z" fill="#211e26"/>`);
}

function bruteArt() {
  return wrap(`
    <ellipse cx="150" cy="280" rx="100" ry="13" fill="#000" opacity=".5"/>
    <path d="M78 140 Q30 190 44 252 L86 244 Q76 196 100 162 Z" fill="#365314"/>
    <path d="M222 140 Q270 190 256 252 L214 244 Q224 196 200 162 Z" fill="#2a420f"/>
    <ellipse cx="150" cy="196" rx="82" ry="76" fill="#4d7c0f"/>
    <ellipse cx="150" cy="218" rx="50" ry="50" fill="#a3b86b"/>
    <circle cx="150" cy="104" r="48" fill="#65a30d"/>
    <path d="M112 72 Q96 30 64 22 Q92 52 98 84 Z M188 72 Q204 30 236 22 Q208 52 202 84 Z" fill="#d9c9a3"/>
    <circle cx="132" cy="100" r="8" fill="#fff7d6"/><circle cx="168" cy="100" r="8" fill="#fff7d6"/>
    <circle cx="132" cy="102" r="4" fill="#1a2e05"/><circle cx="168" cy="102" r="4" fill="#1a2e05"/>
    <path d="M116 132 Q150 150 184 132 L174 152 L160 138 L148 154 L134 138 L124 150 Z" fill="#fff7d6"/>
    <path d="M96 160 l-24-20 M204 160 l24-20 M110 226 l-28 6 M190 226 l28 6" stroke="#d9f99d" stroke-width="8" stroke-linecap="round"/>
    <path d="M128 58 q-6-26 10-40 q10 22 4 40 M164 56 q2-28 20-38 q4 24-8 40" fill="#365314"/>`);
}

function sovereignArt() {
  return wrap(`
    <ellipse cx="150" cy="284" rx="106" ry="13" fill="#000" opacity=".55"/>
    <path d="M70 120 Q14 170 26 262 L84 246 Q72 180 98 140 Z" fill="#571f12"/>
    <path d="M230 120 Q286 170 274 262 L216 246 Q228 180 202 140 Z" fill="#47180e"/>
    <path d="M150 66 L214 130 L228 272 L72 272 L86 130 Z" fill="#7a1f1f"/>
    <path d="M150 66 L214 130 L228 272 L150 272 Z" fill="#5c1518"/>
    <path d="M104 168 q46 26 92 0 l-8 44 q-38 20-76 0 Z" fill="#ffb347"/>
    <circle cx="150" cy="96" r="40" fill="#e8b98a"/>
    <path d="M108 82 L116 26 L140 62 L150 14 L162 62 L186 26 L194 84 Q150 98 108 82" fill="#ffd34d" stroke="#b8860b" stroke-width="4"/>
    <circle cx="136" cy="96" r="5" fill="#7a1f1f"/><circle cx="164" cy="96" r="5" fill="#7a1f1f"/>
    <path d="M134 118 Q150 108 166 118" stroke="#7a1f1f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M214 150 L264 92" stroke="#8a5a33" stroke-width="11" stroke-linecap="round"/>
    <circle cx="270" cy="84" r="21" fill="#ff5a1f"/><circle cx="270" cy="84" r="10" fill="#ffd34d"/>
    <path d="M86 156 Q48 182 54 226" stroke="#5c1518" stroke-width="24" fill="none" stroke-linecap="round"/>
    <path d="M122 226 q28-30 56 0 q-28 16-56 0" fill="#ff7a2f"/>`, 330, 330);
}

export function creatureArt(kind, crown = false) {
  if (kind === 'warden') return wardenArt();
  if (kind === 'imp') return impArt();
  if (kind === 'hound') return houndArt();
  if (kind === 'wraith') return wraithArt(crown);
  if (kind === 'serpent') return serpentArt();
  if (kind === 'golem') return golemArt();
  if (kind === 'brute') return bruteArt();
  return sovereignArt();
}

// Volcanic spire backdrop: layered ridges, lava falls, a smoking cone.
export function scenerySvg() {
  let embers = '';
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 173) % 1280;
    const y = 180 + ((i * 97) % 480);
    const r = 2 + (i % 3);
    embers += `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb347" opacity="${0.35 + (i % 4) * 0.14}"/>`;
  }
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="1060" cy="110" r="58" fill="#ffd9a0" opacity=".85"/>
    <circle cx="1060" cy="110" r="92" fill="#ffb347" opacity=".22"/>
    <path d="M0 470 L210 300 L390 440 L560 270 L760 450 L940 310 L1120 440 L1280 340 L1280 720 L0 720 Z" fill="#2a1420" opacity=".85"/>
    <path d="M470 720 L640 210 L700 160 L760 210 L940 720 Z" fill="#3d1a16"/>
    <path d="M640 210 L700 160 L760 210 L726 250 L700 224 L672 252 Z" fill="#571f12"/>
    <path d="M700 224 q-8 130 14 240 q16 84 4 170" stroke="#ff5a1f" stroke-width="15" fill="none" opacity=".8" stroke-linecap="round"/>
    <path d="M700 224 q-8 130 14 240" stroke="#ffd34d" stroke-width="5" fill="none" opacity=".85" stroke-linecap="round"/>
    <path d="M668 150 q-30-44 6-74 q40-32 30-72" stroke="#c9b294" stroke-width="20" fill="none" opacity=".28" stroke-linecap="round"/>
    <path d="M0 720 L0 580 L300 520 L620 600 L960 530 L1280 600 L1280 720 Z" fill="#241219"/>
    <path d="M120 660 q180-26 360-4 M760 640 q220-30 420 0" stroke="#ff5a1f" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/>
    ${embers}
  </svg>`;
}

// One bold glyph per card icon, drawn in the card's hue on a dark tile.
const GLYPHS = {
  blade: 'M14 50 L46 14 l6 6 L24 54 l-8 2 Z M18 42 l8 8',
  shield: 'M32 8 L52 16 V34 Q52 50 32 58 Q12 50 12 34 V16 Z',
  flame: 'M32 6 Q46 24 42 38 Q38 54 26 54 Q12 52 14 36 Q16 24 26 16 Q24 28 30 32 Q28 18 32 6',
  fangs: 'M16 10 Q20 38 14 54 Q30 40 30 12 Z M48 10 Q44 38 50 54 Q34 40 34 12 Z',
  dart: 'M8 54 L44 18 M44 8 v16 H28 M14 44 l6 6',
  rock: 'M14 46 L22 18 L44 12 L54 34 L46 52 L20 54 Z',
  wire: 'M8 44 Q22 16 32 40 Q42 62 56 22 M10 52 h44',
  wave: 'M6 42 Q18 18 30 40 Q42 60 58 30 M6 54 Q20 36 34 52 Q46 64 58 46',
  wind: 'M8 24 h34 q12 0 8-12 M8 38 h42 q12 0 8 12 M8 50 h24',
  briar: 'M32 56 V22 M32 34 L16 20 M32 30 L48 16 M16 20 l-4-10 M48 16 l4-10 M32 22 l0-14',
  drop: 'M32 6 Q50 30 46 44 Q42 58 30 58 Q16 56 16 42 Q18 28 32 6',
  hammer: 'M38 8 h18 v16 H38 Z M44 24 L22 56 M14 48 l10 8',
  cloud: 'M18 48 a12 12 0 1 1 4-23 a15 15 0 0 1 28 4 a11 11 0 1 1-2 19 Z',
  stance: 'M32 6 v22 M14 20 h36 M32 28 L16 56 M32 28 L48 56',
  mirror: 'M32 6 L52 18 V44 L32 58 L12 44 V18 Z M24 22 L40 40',
  soul: 'M32 8 a16 16 0 1 1-10 29 L18 56 l12-8 8 8 4-12 a16 16 0 0 0-10-36',
  heart: 'M32 54 Q8 36 12 18 Q16 6 28 12 Q32 15 32 20 Q32 15 36 12 Q48 6 52 18 Q56 36 32 54',
  burst: 'M32 32 L32 6 M32 32 L54 16 M32 32 L56 40 M32 32 L44 56 M32 32 L18 56 M32 32 L8 40 M32 32 L12 14',
  drum: 'M12 22 h40 v24 q-20 12-40 0 Z M16 10 l12 12 M48 10 L36 22',
  pyre: 'M14 56 L32 24 L50 56 Z M32 6 Q42 18 38 28 Q34 36 27 34 Q19 30 23 20 Q26 12 32 6',
  phoenix: 'M10 44 Q26 40 30 22 Q34 40 54 44 Q42 54 32 50 Q22 54 10 44 M32 22 q-4-12 6-18 q2 12-6 18',
  axe: 'M40 6 Q58 16 54 36 L38 30 L30 56 L20 52 L34 16 Z',
  spark: 'M36 4 L14 38 h14 L24 60 L50 24 H34 Z',
};

export function cardGlyph(icon, hue) {
  const d = GLYPHS[icon] || GLYPHS.flame;
  return `<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true">
    <path d="${d}" fill="${hue}" stroke="#2a1408" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity=".96"/>
  </svg>`;
}
