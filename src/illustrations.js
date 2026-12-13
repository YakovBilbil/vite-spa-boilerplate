// Inline SVG illustrations. Each returns an <svg> string.
const svg = (vb, body, cls = '') =>
  `<svg class="art ${cls}" viewBox="${vb}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// A path that draws itself in (see .draw in style.css); delay in seconds.
const draw = (d, delay, extra = '') => `<path class="draw" pathLength="1" style="--d:${delay}s" d="${d}" ${extra}/>`
const floors = (x1, x2, top, bottom, step) =>
  Array.from({ length: Math.floor((bottom - top) / step) }, (_, i) => `M${x1} ${top + (i + 1) * step} H${x2}`).join(' ')
const lattice = (x1, x2, top, bottom, step) =>
  `M${x1} ${bottom} ` + Array.from({ length: Math.floor((bottom - top) / step) }, (_, i) => `L${i % 2 ? x1 : x2} ${bottom - (i + 1) * step}`).join(' ')
const windows = (x, y, cols, rows, w, h, gx, gy, seed) =>
  Array.from({ length: cols * rows }, (_, i) => {
    const r = (i * 37 + seed * 11) % 17
    return r % 3 ? '' : `<rect class="win" style="--w:${(r * 0.37).toFixed(2)}s" x="${x + (i % cols) * gx}" y="${y + Math.floor(i / cols) * gy}" width="${w}" height="${h}"/>`
  }).join('')

const art = {
  // Banner: blueprint skyline that draws itself, with a working crane and flickering windows
  skyline: () => svg('0 0 1200 380', `
    <g transform="translate(0 -10)" fill="none" stroke="#8fbfff" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      ${draw('M0 340 H1200', 0)}
      ${draw('M120 340 V110 H210 V340', 0.2)}
      ${draw(floors(120, 210, 110, 340, 23), 0.7, 'stroke-opacity=".35"')}
      ${draw('M150 110 V340 M180 110 V340', 0.8, 'stroke-opacity=".25"')}
      ${draw('M165 110 V70', 1.1)}
      ${draw('M260 340 V240 L330 185 L400 240 V340', 0.4)}
      ${draw('M300 340 V290 H330 V340 M350 255 H380 V285 H350 Z', 1.0, 'stroke-opacity=".6"')}
      ${draw(lattice(424, 436, 60, 340, 20), 0.9, 'stroke-opacity=".7"')}
      ${draw('M424 340 V50 M436 340 V50 M380 50 H660 M380 60 H436 M430 50 L430 30 L380 50 M430 30 L660 50', 1.3)}
      <rect x="382" y="58" width="22" height="14" fill="#8fbfff" fill-opacity=".25" class="fade" style="--d:2s"/>
      <g class="crane-trolley fade" style="--d:2.2s">
        <rect x="462" y="47" width="16" height="7" fill="#8fbfff" stroke="none"/>
        <path d="M470 54 V140" stroke-opacity=".7"/>
        <path d="M464 140 h12 M470 140 v6 a4 4 0 1 0 4 4" />
        <rect x="446" y="155" width="48" height="6" fill="#f2c38a" stroke="none"/>
      </g>
      ${draw('M470 340 V250 H660 V340', 0.5)}
      ${draw('M520 250 V180 H760 V250 H660', 0.8)}
      ${draw('M540 195 H740 V235 H540 Z M606 195 V235 M673 195 V235', 1.2, 'stroke-opacity=".6"')}
      ${draw('M490 270 H600 V340', 1.1, 'stroke-opacity=".6"')}
      ${draw('M820 340 V80 L860 50 L900 80 V340', 0.3)}
      ${draw(floors(820, 900, 80, 340, 26), 0.9, 'stroke-opacity=".3"')}
      ${draw('M960 340 V250 A60 60 0 0 1 1080 250 V340', 0.6)}
      ${draw('M990 340 V270 A30 30 0 0 1 1050 270 V340', 1.0, 'stroke-opacity=".6"')}
      ${draw('M1100 340 V280 H1180 V340 M1100 300 H1180', 0.7)}
      <g fill="#f2c38a" stroke="none">
        ${windows(128, 118, 3, 9, 18, 10, 28, 23, 1)}
        ${windows(828, 90, 3, 9, 16, 12, 24, 26, 4)}
        ${windows(548, 203, 3, 1, 50, 24, 67, 0, 2)}
      </g>
    </g>
    <g fill="none" stroke="#f2c38a" stroke-width="1" stroke-linecap="round">
      ${draw('M120 350 H210 M120 344 V356 M210 344 V356', 1.6)}
      ${draw('M915 70 V330 M909 70 H921 M909 330 H921', 1.8)}
      ${draw('M470 350 H760 M470 344 V356 M760 344 V356', 1.7)}
    </g>
    <g fill="#f2c38a" font-family="JetBrains Mono, monospace" font-size="11" class="fade" style="--d:2.4s">
      <text x="165" y="372" text-anchor="middle">9.00 m</text>
      <text x="615" y="372" text-anchor="middle">29.00 m</text>
      <text x="930" y="205">64.0 m</text>
      <text x="1180" y="372" text-anchor="end" fill-opacity=".6">PLAN 01 · ELEV. SOUTH · 1:200</text>
    </g>
  `, 'skyline'),

  house: () => svg('0 0 640 360', `
    <defs>
      <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe7ee"/><stop offset="1" stop-color="#f5f5f7"/></linearGradient>
      <linearGradient id="h-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb6c6"/><stop offset="1" stop-color="#5d7688"/></linearGradient>
    </defs>
    <rect x="40" y="20" width="560" height="300" rx="24" fill="url(#h-sky)"/>
    <rect x="40" y="300" width="560" height="20" fill="#cfd4d8"/>
    <!-- lower volume -->
    <rect x="120" y="190" width="380" height="110" fill="#efeae2"/>
    <rect x="140" y="205" width="200" height="95" fill="url(#h-glass)"/>
    <line x1="207" y1="205" x2="207" y2="300" stroke="#efeae2" stroke-width="4"/>
    <line x1="274" y1="205" x2="274" y2="300" stroke="#efeae2" stroke-width="4"/>
    <rect x="370" y="225" width="44" height="75" fill="#8a6f52"/>
    <rect x="430" y="210" width="50" height="40" fill="url(#h-glass)"/>
    <!-- cantilevered upper volume -->
    <rect x="200" y="110" width="340" height="80" fill="#2f2f33"/>
    <rect x="220" y="125" width="300" height="50" fill="url(#h-glass)" opacity=".9"/>
    <line x1="320" y1="125" x2="320" y2="175" stroke="#2f2f33" stroke-width="3"/>
    <line x1="420" y1="125" x2="420" y2="175" stroke="#2f2f33" stroke-width="3"/>
    <rect x="190" y="104" width="360" height="8" fill="#1d1d1f"/>
    <!-- tree -->
    <rect x="556" y="230" width="6" height="70" fill="#6b5640"/>
    <circle cx="559" cy="215" r="34" fill="#7f9a6e"/><circle cx="578" cy="238" r="22" fill="#6c8a5c"/>
    <!-- pool -->
    <rect x="70" y="302" width="150" height="10" rx="3" fill="#8cc3d6"/>
  `),

  living: () => svg('0 0 640 360', `
    <rect x="40" y="20" width="560" height="300" rx="24" fill="#f3ede4"/>
    <rect x="40" y="260" width="560" height="60" fill="#e2d6c5"/>
    <!-- window -->
    <rect x="90" y="60" width="150" height="170" rx="4" fill="#dfe8ec" stroke="#c8b9a5" stroke-width="6"/>
    <line x1="165" y1="60" x2="165" y2="230" stroke="#c8b9a5" stroke-width="4"/>
    <!-- art -->
    <rect x="330" y="80" width="120" height="80" fill="#fff" stroke="#b9a68d" stroke-width="5"/>
    <circle cx="375" cy="120" r="22" fill="#d38b5d"/><rect x="392" y="100" width="40" height="44" fill="#4c6475" opacity=".85"/>
    <!-- sofa -->
    <rect x="280" y="200" width="250" height="40" rx="14" fill="#a89c88"/>
    <rect x="270" y="225" width="270" height="45" rx="16" fill="#bcb09b"/>
    <rect x="285" y="270" width="8" height="14" fill="#6b5640"/><rect x="517" y="270" width="8" height="14" fill="#6b5640"/>
    <rect x="300" y="208" width="60" height="30" rx="10" fill="#d38b5d"/>
    <!-- lamp -->
    <line x1="560" y1="100" x2="560" y2="280" stroke="#1d1d1f" stroke-width="4"/>
    <path d="M535 100 h50 l-12 -34 h-26z" fill="#1d1d1f"/>
    <ellipse cx="560" cy="284" rx="18" ry="5" fill="#1d1d1f"/>
    <!-- plant -->
    <path d="M140 290 h40 l-6 -38 h-28z" fill="#8a6f52"/>
    <path d="M160 252 C130 210 120 200 128 180 C150 200 158 220 160 252 C165 215 175 195 196 178 C200 205 180 230 160 252" fill="#6c8a5c"/>
    <!-- rug + table -->
    <ellipse cx="400" cy="300" rx="140" ry="14" fill="#cdb79b"/>
    <rect x="360" y="272" width="80" height="8" rx="4" fill="#1d1d1f"/>
  `),

  blueprint: () => svg('0 0 400 300', `
    <defs><pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ffffff" stroke-opacity=".12"/></pattern></defs>
    <rect x="30" y="20" width="340" height="260" rx="10" fill="#2f4b63"/>
    <rect x="30" y="20" width="340" height="260" rx="10" fill="url(#bp-grid)"/>
    <g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">
      <rect x="70" y="60" width="260" height="180"/>
      <line x1="200" y1="60" x2="200" y2="160"/><line x1="70" y1="160" x2="170" y2="160"/>
      <line x1="230" y1="160" x2="330" y2="160"/>
      <path d="M170 160 a30 30 0 0 1 30 -30" stroke-dasharray="4 5"/>
    </g>
    <g fill="none" stroke="#f2c38a" stroke-width="3">
      <rect x="240" y="180" width="70" height="40" stroke-dasharray="6 5"/>
      <line x1="70" y1="255" x2="330" y2="255"/><line x1="70" y1="249" x2="70" y2="261"/><line x1="330" y1="249" x2="330" y2="261"/>
    </g>
    <text x="200" y="272" fill="#f2c38a" font-size="12" font-family="sans-serif" text-anchor="middle">12.40 m</text>
  `),

  tower: () => svg('0 0 400 300', `
    <defs><linearGradient id="t-g" x1="0" x2="1"><stop offset="0" stop-color="#3a4550"/><stop offset="1" stop-color="#7d93a4"/></linearGradient></defs>
    <rect x="120" y="40" width="110" height="240" fill="url(#t-g)"/>
    <rect x="230" y="90" width="70" height="190" fill="#2a3138"/>
    ${Array.from({ length: 11 }, (_, i) => `<line x1="120" y1="${60 + i * 20}" x2="230" y2="${60 + i * 20}" stroke="#d9e4ec" stroke-opacity=".35"/>`).join('')}
    ${Array.from({ length: 4 }, (_, i) => `<line x1="${142 + i * 22}" y1="40" x2="${142 + i * 22}" y2="280" stroke="#d9e4ec" stroke-opacity=".25"/>`).join('')}
    ${Array.from({ length: 8 }, (_, i) => `<rect class="win" style="--w:${(i * 0.9) % 4}s" x="244" y="${105 + i * 22}" width="42" height="10" fill="#f2c38a"/>`).join('')}
    <rect x="80" y="280" width="260" height="4" fill="#86868b"/>
  `),

  chair: () => svg('0 0 400 300', `
    <ellipse cx="200" cy="270" rx="110" ry="12" fill="#e3e3e6"/>
    <path d="M130 70 q70 -30 140 0 l-12 110 h-116z" fill="#c9783f"/>
    <rect x="118" y="170" width="164" height="34" rx="12" fill="#d88a50"/>
    <g stroke="#1d1d1f" stroke-width="7" stroke-linecap="round">
      <line x1="140" y1="204" x2="122" y2="266"/><line x1="260" y1="204" x2="278" y2="266"/>
      <line x1="165" y1="204" x2="172" y2="258"/><line x1="235" y1="204" x2="228" y2="258"/>
    </g>
  `),

  cube: () => svg('0 0 400 300', `
    <g fill="none" stroke="#0071e3" stroke-width="2.5" stroke-linejoin="round">
      <path d="M200 40 L320 100 L200 160 L80 100 Z" fill="#0071e3" fill-opacity=".08"/>
      <path d="M80 100 V210 L200 270 V160" fill="#0071e3" fill-opacity=".14"/>
      <path d="M320 100 V210 L200 270" fill="#0071e3" fill-opacity=".04"/>
      <path d="M140 70 L260 130 M260 70 L140 130 M200 40 V160" stroke-opacity=".35"/>
      <path d="M110 125 v95 M140 140 v95 M170 155 v95" stroke-opacity=".35"/>
    </g>
    <g fill="#1d1d1f" class="vertices"><circle cx="200" cy="40" r="5"/><circle cx="320" cy="100" r="5"/><circle cx="80" cy="100" r="5"/><circle cx="200" cy="160" r="5"/><circle cx="80" cy="210" r="5"/><circle cx="200" cy="270" r="5"/><circle cx="320" cy="210" r="5"/></g>
  `, 'art--float'),

  leaf: () => svg('0 0 400 300', `
    <path d="M60 220 L200 120 L340 220" fill="none" stroke="#1d1d1f" stroke-width="6" stroke-linejoin="round"/>
    <rect x="90" y="215" width="220" height="60" fill="#ebe6dd"/>
    <g transform="translate(205 140) rotate(-36)">
      ${[0, 1, 2].map(i => `<rect x="${i * 34}" y="0" width="30" height="18" fill="#2f4b63"/>`).join('')}
    </g>
    <path d="M200 40 C140 60 130 130 175 165 C230 150 250 90 200 40Z" fill="#7f9a6e"/>
    <path d="M200 40 C190 90 185 130 175 165" stroke="#56704a" stroke-width="3" fill="none"/>
    <circle cx="320" cy="60" r="22" fill="#f2c38a"/>
  `),

  sketch: () => svg('0 0 400 300', `
    <rect x="70" y="50" width="250" height="200" rx="6" fill="#fff" stroke="#d2d2d7" stroke-width="2" transform="rotate(-4 195 150)"/>
    <g fill="none" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round" transform="rotate(-4 195 150)">
      <path d="M110 200 L110 130 L170 95 L230 130 L230 200 Z"/>
      <path d="M150 200 v-40 h30 v40"/><rect x="195" y="145" width="22" height="22"/>
      <path d="M95 210 Q170 205 260 212" stroke="#86868b"/>
      <path d="M250 120 q20 -20 40 0 q-20 20 -40 0" stroke="#7f9a6e"/>
    </g>
    <g transform="rotate(38 300 210)">
      <rect x="250" y="200" width="120" height="14" rx="2" fill="#f2c38a"/>
      <path d="M370 200 l22 7 l-22 7z" fill="#e8d4b0"/><path d="M386 205 l6 2 l-6 2z" fill="#1d1d1f"/>
      <rect x="240" y="200" width="12" height="14" fill="#d38b5d"/>
    </g>
  `),

  // Project slides
  villa: () => svg('0 0 800 420', `
    <rect x="0" y="330" width="800" height="90" fill="#000" opacity=".12"/>
    <rect x="140" y="170" width="520" height="160" fill="#f4efe6"/>
    <rect x="160" y="190" width="300" height="140" fill="#3b4a55" opacity=".85"/>
    <rect x="260" y="100" width="340" height="70" fill="#f4efe6"/><rect x="250" y="94" width="360" height="8" fill="#1d1d1f"/>
    <rect x="290" y="115" width="280" height="40" fill="#3b4a55" opacity=".75"/>
    <rect x="80" y="330" width="320" height="14" fill="#8cc3d6"/>
  `),
  loft: () => svg('0 0 800 420', `
    ${[0, 1, 2, 3].map(i => `<rect x="${120 + i * 150}" y="40" width="120" height="200" fill="#eef1f2" stroke="#3a3a3c" stroke-width="6"/>`).join('')}
    <rect x="160" y="270" width="420" height="60" rx="18" fill="#efe9de"/><rect x="170" y="240" width="400" height="44" rx="16" fill="#e6dfd2"/>
    <rect x="620" y="200" width="6" height="140" fill="#1d1d1f"/><circle cx="623" cy="196" r="20" fill="#f2c38a"/>
  `),
  court: () => svg('0 0 800 420', `
    <rect x="100" y="120" width="600" height="230" fill="#efe9dc"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${150 + i * 110} 350 v-140 a40 40 0 0 1 80 0 v140" fill="#5f6e55" opacity=".55"/>`).join('')}
    <rect x="90" y="110" width="620" height="12" fill="#c9b79c"/>
    <rect x="392" y="230" width="10" height="120" fill="#6b5640"/><circle cx="397" cy="210" r="48" fill="#7f9a6e"/>
  `),
  harbour: () => svg('0 0 800 420', `
    <rect x="120" y="60" width="560" height="280" fill="#e8edf0"/>
    ${[0, 1, 2].map(i => `<rect x="${170 + i * 170}" y="210" width="120" height="10" fill="#3a3a3c"/><rect x="${180 + i * 170}" y="220" width="6" height="60" fill="#3a3a3c"/><rect x="${274 + i * 170}" y="220" width="6" height="60" fill="#3a3a3c"/>`).join('')}
    ${[0, 1, 2].map(i => `<circle cx="${230 + i * 170}" cy="120" r="26" fill="#f2c38a" opacity=".8"/><line x1="${230 + i * 170}" y1="60" x2="${230 + i * 170}" y2="94" stroke="#3a3a3c" stroke-width="3"/>`).join('')}
  `),
  dune: () => svg('0 0 800 420', `
    <path d="M0 330 Q200 270 400 320 T800 300 V420 H0Z" fill="#f4e6cf"/>
    <path d="M220 300 Q400 160 580 300Z" fill="#f7f1e7"/>
    <path d="M300 300 Q400 220 500 300Z" fill="#3b4a55" opacity=".8"/>
    <rect x="200" y="298" width="400" height="8" fill="#1d1d1f"/>
  `),
}

export const illustration = (name) => (art[name] ? art[name]() : '')
