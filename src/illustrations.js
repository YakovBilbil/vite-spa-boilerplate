// Inline SVG illustrations, drawn as architect's pencil sketches with watercolour washes.
// Lines use `currentColor`, so a drawing takes the text colour of the section it sits in.
// The #pencil, #wash, #hatch and #hatch-light definitions are rendered once by main.js.
const svg = (vb, body, cls = '') =>
  `<svg class="art ${cls}" viewBox="${vb}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

const SEPIA = '#8c4a2f'
const WASH = { sand: '#d8bf98', clay: '#c98a63', sage: '#94a983', sky: '#9fb9c8', stone: '#b9ae9e' }

// A straight line that overshoots its end points a little, as hand-drafted lines do.
const ln = (x1, y1, x2, y2, o = 3) => {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = ((x2 - x1) / len) * o
  const uy = ((y2 - y1) / len) * o
  return `M${(x1 - ux).toFixed(1)} ${(y1 - uy).toFixed(1)} L${(x2 + ux).toFixed(1)} ${(y2 + uy).toFixed(1)}`
}
const box = (x, y, w, h, o) => [ln(x, y, x + w, y, o), ln(x + w, y, x + w, y + h, o), ln(x + w, y + h, x, y + h, o), ln(x, y + h, x, y, o)].join(' ')

// A group of pencil lines; `w` is the stroke width.
const pencil = (d, w = 1.6, extra = '') =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)" ${extra}/>`
// A soft watercolour wash behind the lines.
const wash = (shape, color, opacity = 0.35) => `<g filter="url(#wash)" fill="${color}" fill-opacity="${opacity}">${shape}</g>`
const hatch = (x, y, w, h, light = false) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#hatch${light ? '-light' : ''})"/>`

// A dimension line with end ticks and a label, in sepia.
const dim = (x1, x2, y, label, size = 12) => `<g class="dim">
  <path d="${ln(x1, y, x2, y, 0)} M${x1} ${y - 6} V${y + 6} M${x2} ${y - 6} V${y + 6} M${x1 - 4} ${y + 4} l8 -8 M${x2 - 4} ${y + 4} l8 -8" fill="none" stroke="${SEPIA}" stroke-width="1" stroke-linecap="round"/>
  <text x="${(x1 + x2) / 2}" y="${y - 7}" text-anchor="middle" fill="${SEPIA}" font-size="${size}" font-family="Frank Ruhl Libre, Georgia, serif">${label}</text>
</g>`

// Tiny scale figures, the way architects populate a drawing.
const person = (x, y, s = 1) =>
  `M${x} ${y - 30 * s} a${3.5 * s} ${3.5 * s} 0 1 0 0.1 0 M${x} ${y - 26 * s} V${y - 12 * s} L${x - 4 * s} ${y} M${x} ${y - 12 * s} L${x + 4 * s} ${y} M${x - 6 * s} ${y - 21 * s} L${x} ${y - 24 * s} L${x + 6 * s} ${y - 19 * s}`
// A loose, cloud-like tree crown centred on (x, y) with radius r.
const crown = (x, y, r) =>
  `M${x - r} ${y + r * 0.2} q${-r * 0.2} ${-r * 0.8} ${r * 0.5} ${-r * 0.9} q${r * 0.3} ${-r * 0.6} ${r * 0.9} ${-r * 0.2} q${r * 0.7} ${r * 0.1} ${r * 0.6} ${r * 0.8} q${r * 0.4} ${r * 0.6} ${-r * 0.3} ${r * 1} q${-r * 0.5} ${r * 0.3} ${-r * 1.1} ${r * 0.1} q${-r * 0.6} ${-r * 0.1} ${-r * 0.6} ${-r * 0.8}z`
const tree = (x, ground, h, r) => `${ln(x, ground, x, ground - h, 0)} ${crown(x, ground - h - r * 0.3, r)}`

// A path that draws itself in (see .draw in style.css); delay in seconds.
const draw = (d, delay, extra = '') => `<path class="draw" pathLength="1" style="--d:${delay}s" d="${d}" ${extra}/>`
const floors = (x1, x2, top, bottom, step) =>
  Array.from({ length: Math.floor((bottom - top) / step) }, (_, i) => `M${x1} ${top + (i + 1) * step} H${x2}`).join(' ')
const lattice = (x1, x2, top, bottom, step) =>
  `M${x1} ${bottom} ` + Array.from({ length: Math.floor((bottom - top) / step) }, (_, i) => `L${i % 2 ? x1 : x2} ${bottom - (i + 1) * step}`).join(' ')

const art = {
  // Banner: a street elevation sketched in pencil, drawing itself line by line
  skyline: () => svg('0 0 1200 380', `
    <g transform="translate(0 -10)" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" filter="url(#pencil)">
      ${draw('M-10 340 H1210', 0)}
      ${draw('M120 344 V110 H210 V344', 0.2)}
      ${draw(floors(120, 210, 110, 340, 23), 0.7, 'stroke-opacity=".35"')}
      ${draw('M150 110 V340 M180 110 V340', 0.8, 'stroke-opacity=".25"')}
      ${draw('M165 110 V70', 1.1)}
      ${draw('M260 344 V240 L330 185 L400 240 V344', 0.4)}
      ${draw('M300 340 V290 H330 V340 M350 255 H380 V285 H350 Z', 1.0, 'stroke-opacity=".6"')}
      ${draw(lattice(424, 436, 60, 340, 20), 0.9, 'stroke-opacity=".6"')}
      ${draw('M424 344 V50 M436 344 V50 M376 50 H664 M380 60 H436 M430 50 L430 30 L380 50 M430 30 L660 50', 1.3)}
      <g class="crane-trolley fade" style="--d:2.2s">
        <path d="M462 47 h16 v7 h-16z M470 54 V140 M464 140 h12 M470 140 v6 a4 4 0 1 0 4 4 M446 155 h48 v6 h-48z"/>
      </g>
      ${draw('M470 344 V250 H660 V344', 0.5)}
      ${draw('M516 250 V180 H764 V250 H660', 0.8)}
      ${draw('M540 195 H740 V235 H540 Z M606 195 V235 M673 195 V235', 1.2, 'stroke-opacity=".6"')}
      ${draw('M490 270 H600 V340', 1.1, 'stroke-opacity=".6"')}
      ${draw('M820 344 V80 L860 50 L900 80 V344', 0.3)}
      ${draw(floors(820, 900, 80, 340, 26), 0.9, 'stroke-opacity=".3"')}
      ${draw('M960 344 V250 A60 60 0 0 1 1080 250 V344', 0.6)}
      ${draw('M990 340 V270 A30 30 0 0 1 1050 270 V340', 1.0, 'stroke-opacity=".6"')}
      ${draw('M1096 344 V280 H1184 V344 M1100 300 H1180', 0.7)}
      ${draw(`${tree(235, 340, 30, 18)} ${tree(790, 340, 34, 20)}`, 1.5, 'stroke-opacity=".7"')}
      ${draw(`${person(700, 340, 0.9)} ${person(718, 340, 0.85)} ${person(300, 340, 0.9)}`, 1.9, 'stroke-opacity=".7"')}
    </g>
    <g fill="none" stroke="${SEPIA}" stroke-width="1" stroke-linecap="round">
      ${draw('M120 356 H210 M120 350 V362 M210 350 V362', 1.6)}
      ${draw('M915 70 V330 M909 70 H921 M909 330 H921', 1.8)}
      ${draw('M470 356 H760 M470 350 V362 M760 350 V362', 1.7)}
    </g>
    <g fill="${SEPIA}" font-family="Frank Ruhl Libre, Georgia, serif" font-size="13" class="fade" style="--d:2.4s">
      <text x="165" y="378" text-anchor="middle">9.00</text>
      <text x="615" y="378" text-anchor="middle">29.00</text>
      <text x="930" y="205">64.00</text>
    </g>
  `, 'skyline'),

  house: () => svg('0 0 640 360', `
    ${wash('<ellipse cx="400" cy="170" rx="210" ry="95"/>', WASH.sky, 0.16)}
    ${wash('<rect x="124" y="194" width="372" height="104"/><rect x="204" y="114" width="332" height="74"/>', WASH.sand, 0.4)}
    ${wash('<path d="M528 222 q-6 -32 24 -40 q12 -24 36 -10 q28 0 26 26 q16 18 -4 36 q-14 18 -40 8 q-26 8 -40 -10z"/>', WASH.sage, 0.55)}
    ${wash('<rect x="70" y="302" width="150" height="10"/>', WASH.sky, 0.6)}
    ${hatch(140, 205, 200, 95)}${hatch(220, 125, 300, 50)}
    ${pencil(`${box(120, 190, 380, 110)} ${box(140, 205, 200, 95, 3)} ${ln(207, 205, 207, 300, 0)} ${ln(274, 205, 274, 300, 0)} ${box(370, 225, 44, 75, 3)} ${box(430, 210, 50, 40, 3)}`)}
    ${pencil(`${box(200, 110, 340, 80)} ${ln(184, 103, 556, 103, 4)} ${ln(184, 110, 556, 110, 2)} ${box(220, 125, 300, 50, 3)} ${ln(320, 125, 320, 175, 0)} ${ln(420, 125, 420, 175, 0)}`)}
    ${pencil(`${tree(559, 300, 66, 32)} ${person(450, 300)} ${box(70, 302, 150, 10, 3)}`, 1.3)}
    ${pencil(ln(30, 300, 610, 300, 10), 1.8)}
    ${dim(120, 500, 336, '19.00')}
  `),

  living: () => svg('0 0 640 360', `
    ${wash('<rect x="95" y="65" width="140" height="160"/>', WASH.sky, 0.4)}
    ${wash('<path d="M272 240 q0 -14 14 -14 h238 q14 0 14 14 v28 h-266z M282 228 v-18 q0 -10 10 -10 h226 q10 0 10 10 v18z"/>', WASH.sand, 0.55)}
    ${wash('<circle cx="375" cy="120" r="20"/><path d="M300 212 h56 v24 h-56z"/>', WASH.clay, 0.5)}
    ${wash('<ellipse cx="400" cy="300" rx="140" ry="14"/>', WASH.stone, 0.45)}
    ${wash('<path d="M160 252 C130 210 120 200 128 180 C150 200 158 220 160 252 C165 215 175 195 196 178 C200 205 180 230 160 252"/>', WASH.sage, 0.6)}
    ${pencil(`${ln(30, 262, 610, 262, 8)} ${box(90, 60, 150, 170)} ${ln(165, 60, 165, 230, 0)} ${ln(90, 140, 240, 140, 0)} ${box(330, 80, 120, 80, 3)} ${box(342, 92, 96, 56, 0)}`)}
    ${pencil('M280 228 v-16 q0 -12 12 -12 h226 q12 0 12 12 v16 M270 270 v-30 q0 -14 14 -14 h242 q14 0 14 14 v30 z M286 270 v14 M524 270 v14 M300 238 v-26 h58 v26')}
    ${pencil('M560 100 V280 M535 100 h50 l-12 -34 h-26z M542 284 h36 M140 290 h40 l-6 -38 h-28z M160 252 C130 210 120 200 128 180 C150 200 158 220 160 252 C165 215 175 195 196 178 C200 205 180 230 160 252 M350 272 h100 M362 272 v18 M438 272 v18', 1.4)}
    ${hatch(98, 232, 140, 26)}
  `),

  // Renovation: a floor plan with the new walls dashed in
  blueprint: () => svg('0 0 400 300', `
    ${pencil(`${box(70, 60, 260, 180)} ${box(77, 67, 246, 166, 2)}`, 1.8)}
    ${pencil(`${ln(200, 67, 200, 160, 2)} ${ln(77, 160, 170, 160, 2)} ${ln(230, 160, 323, 160, 2)} M170 160 a30 30 0 0 1 30 -30 M200 160 v-30`, 1.4)}
    ${pencil('M240 180 h70 v40 h-70z M270 180 v40', 1.4, 'stroke-dasharray="6 6" stroke-opacity=".85"')}
    ${pencil(`${ln(110, 100, 160, 100, 0)} ${ln(110, 100, 110, 130, 0)} M240 100 h50 M265 88 v24`, 1, 'stroke-opacity=".6"')}
    <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-opacity=".8">
      <path d="M70 262 H330 M70 256 V268 M330 256 V268 M66 266 l8 -8 M326 266 l8 -8"/>
    </g>
    <text x="200" y="284" fill="currentColor" font-size="13" font-family="Frank Ruhl Libre, Georgia, serif" text-anchor="middle">12.40</text>
  `),

  // Commercial: a tower elevation in pale pencil on charcoal
  tower: () => svg('0 0 400 300', `
    ${hatch(232, 92, 66, 186, true)}
    ${pencil(`${box(120, 40, 110, 240)} ${box(230, 90, 70, 190)} ${ln(112, 34, 238, 34, 3)}`, 1.6)}
    ${pencil(floors(120, 230, 40, 280, 20) + ' ' + [142, 164, 186, 208].map((x) => `M${x} 40 V280`).join(' '), 0.9, 'stroke-opacity=".5"')}
    ${pencil([0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(244, 104 + i * 22, 42, 10, 0)).join(' '), 1, 'stroke-opacity=".75"')}
    ${pencil(`${ln(50, 280, 350, 280, 10)} ${tree(84, 280, 26, 18)} ${tree(330, 280, 22, 15)} ${person(316, 280, 0.7)} ${person(104, 280, 0.75)}`, 1.3)}
  `),

  chair: () => svg('0 0 400 300', `
    ${wash('<path d="M134 74 q66 -28 132 0 l-12 104 h-108z"/><rect x="120" y="172" width="160" height="30" rx="12"/>', WASH.clay, 0.55)}
    ${wash('<ellipse cx="200" cy="270" rx="110" ry="12"/>', WASH.stone, 0.4)}
    ${pencil('M130 70 q70 -30 140 0 l-12 110 h-116z M118 182 q0 -12 12 -12 h140 q12 0 12 12 v10 q0 12 -12 12 h-140 q-12 0 -12 -12z M150 80 q50 -18 100 0')}
    ${pencil('M140 204 L122 266 M260 204 L278 266 M165 204 L172 258 M235 204 L228 258', 2.2)}
    ${pencil(ln(70, 268, 330, 268, 10), 1)}
  `),

  // 3D visualisation: an isometric box with its construction lines
  cube: () => svg('0 0 400 300', `
    ${wash('<path d="M200 40 L320 100 L200 160 L80 100 Z"/>', WASH.sky, 0.45)}
    ${wash('<path d="M80 100 V210 L200 270 V160z"/>', WASH.stone, 0.45)}
    ${pencil(`${ln(200, 40, 320, 100)} ${ln(320, 100, 200, 160)} ${ln(200, 160, 80, 100)} ${ln(80, 100, 200, 40)} ${ln(80, 100, 80, 210)} ${ln(80, 210, 200, 270)} ${ln(200, 270, 200, 160)} ${ln(320, 100, 320, 210)} ${ln(320, 210, 200, 270)}`, 1.7)}
    ${pencil('M200 160 L320 210 M80 210 L200 160', 1, 'stroke-dasharray="4 6" stroke-opacity=".55"')}
    ${pencil('M140 70 L260 130 M260 70 L140 130 M200 40 V160 M110 125 v95 M140 140 v95 M170 155 v95', 0.9, 'stroke-opacity=".4"')}
    ${pencil('M200 270 V292 M80 210 L52 224 M320 210 L348 224', 0.9, 'stroke-opacity=".4"')}
  `),

  // Sustainable design: a section showing the sun angle and cross-ventilation
  leaf: () => svg('0 0 400 300', `
    ${wash('<circle cx="320" cy="60" r="24"/>', '#e0b46c', 0.6)}
    ${wash('<path d="M70 220 L200 126 L330 220 V272 H70z"/>', WASH.sand, 0.45)}
    ${wash('<path d="M200 40 C140 60 130 130 175 165 C230 150 250 90 200 40Z"/>', WASH.sage, 0.55)}
    ${pencil(`M56 224 L200 118 L344 224 ${box(90, 215, 220, 60)} ${box(140, 232, 40, 26, 2)} ${box(220, 232, 40, 26, 2)} ${ln(40, 275, 360, 275, 8)}`)}
    ${pencil('M200 40 C140 60 130 130 175 165 C230 150 250 90 200 40Z M200 40 C190 90 185 130 175 165', 1.3)}
    ${pencil('M320 28 v-12 M320 104 v-12 M288 60 h-12 M364 60 h-12 M297 37 l-8 -8 M343 37 l8 -8 M297 83 l-8 8 M343 83 l8 8 M320 60 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0', 1.2)}
    ${pencil('M300 88 L245 238', 1, `stroke="${SEPIA}" stroke-dasharray="5 6"`)}
    ${pencil('M70 245 q40 -10 70 0 M260 245 q40 -10 70 0 m-8 -6 l8 6 l-8 5', 1, `stroke="${SEPIA}"`)}
  `),

  // Consultation: a sketch on a sheet of paper, with the pencil that drew it
  sketch: () => svg('0 0 400 300', `
    <g transform="rotate(-4 195 150)">
      <rect x="70" y="50" width="250" height="200" fill="#fffdf8" stroke="#d9d0c2" stroke-width="1.5"/>
      ${wash('<path d="M110 200 L110 130 L170 95 L230 130 L230 200 Z"/>', WASH.sand, 0.5)}
      ${wash('<path d="M250 120 q20 -20 40 0 q-20 20 -40 0"/>', WASH.sage, 0.6)}
      ${pencil('M110 200 L110 130 L170 95 L230 130 L230 200 Z M150 200 v-40 h30 v40 M195 145 h22 v22 h-22z M250 120 q20 -20 40 0 q-20 20 -40 0', 1.6)}
      ${pencil('M92 210 Q170 205 262 212', 1, 'stroke-opacity=".6"')}
    </g>
    <g transform="rotate(38 300 210)">
      ${wash('<rect x="250" y="200" width="120" height="14"/>', '#e0b46c', 0.7)}
      ${pencil('M240 200 h130 l22 7 l-22 7 h-130z M252 200 v14 M370 200 v14', 1.3)}
      <path d="M386 205 l6 2 l-6 2z" fill="currentColor"/>
    </g>
  `),

  // About: drafting tools on the desk (set square, compass, scale ruler, pencil) over a sketch
  tools: () => svg('0 0 480 360', `
    <g transform="rotate(-3 240 180)">
      <rect x="60" y="40" width="360" height="270" fill="#fffdf8" stroke="#d9d0c2" stroke-width="1.5"/>
      ${pencil(`${box(100, 120, 170, 120, 3)} ${ln(100, 180, 270, 180, 0)} ${ln(185, 120, 185, 240, 0)} M185 180 a40 40 0 0 1 40 -40`, 1.1, 'stroke-opacity=".55"')}
      ${pencil(`${ln(100, 262, 270, 262, 0)} M100 256 v12 M270 256 v12`, 0.9, `stroke="${SEPIA}"`)}
    </g>
    ${wash('<path d="M290 70 L410 250 L290 250 Z"/>', WASH.sky, 0.35)}
    ${pencil('M290 70 L410 250 L290 250 Z M308 130 L370 230 L308 230 Z', 1.5)}
    ${wash('<rect x="70" y="282" width="300" height="22" transform="rotate(-8 220 293)"/>', WASH.sand, 0.6)}
    ${pencil(`M70 282 h300 v22 h-300z ${[...Array(15)].map((_, i) => `M${85 + i * 20} 282 v${i % 5 ? 6 : 11}`).join(' ')}`, 1.2, 'transform="rotate(-8 220 293)"')}
    ${pencil('M190 60 L150 200 M190 60 L232 196 M184 52 h12 v12 h-12z M150 200 l-3 10 M232 196 l3 9 M190 64 v-16', 1.4)}
    <circle cx="190" cy="58" r="4" fill="currentColor"/>
    ${wash('<rect x="330" y="96" width="120" height="12" transform="rotate(62 390 102)"/>', '#e0b46c', 0.7)}
    ${pencil('M322 96 h128 l18 6 l-18 6 h-128z M334 96 v12', 1.3, 'transform="rotate(62 390 102)"')}
  `),

  // Project slides
  villa: () => svg('0 0 800 420', `
    ${wash('<rect x="144" y="174" width="512" height="152"/><rect x="264" y="104" width="332" height="62"/>', WASH.sand, 0.45)}
    ${wash('<rect x="80" y="330" width="320" height="14"/>', WASH.sky, 0.7)}
    ${wash('<path d="M694 300 q-10 -40 24 -50 q14 -30 44 -12 q34 4 28 36 q18 24 -8 40z"/>', WASH.sage, 0.55)}
    ${hatch(160, 190, 300, 140)}${hatch(290, 115, 280, 40)}
    ${pencil(`${box(140, 170, 520, 160)} ${box(160, 190, 300, 140, 3)} ${[220, 280, 340, 400].map((x) => ln(x, 190, x, 330, 0)).join(' ')}`)}
    ${pencil(`${box(260, 100, 340, 70)} ${ln(244, 93, 616, 93, 6)} ${ln(244, 101, 616, 101, 3)} ${box(290, 115, 280, 40, 3)} ${box(500, 220, 60, 110, 3)}`)}
    ${pencil(`${box(80, 330, 320, 14, 3)} ${tree(740, 330, 40, 38)} ${person(560, 330)} ${person(590, 330, 0.95)}`, 1.3)}
    ${pencil(ln(20, 330, 780, 330, 10), 1.8)}
    ${dim(140, 660, 372, '26.00', 14)}
  `),
  loft: () => svg('0 0 800 420', `
    ${wash([0, 1, 2, 3].map((i) => `<rect x="${126 + i * 150}" y="46" width="108" height="188"/>`).join(''), WASH.sky, 0.35)}
    ${wash('<path d="M164 284 q0 -14 14 -14 h388 q14 0 14 14 v44 h-416z"/>', WASH.sand, 0.55)}
    ${wash('<circle cx="623" cy="196" r="22"/>', '#e0b46c', 0.6)}
    ${pencil([0, 1, 2, 3].map((i) => `${box(120 + i * 150, 40, 120, 200)} ${ln(180 + i * 150, 40, 180 + i * 150, 240, 0)} ${ln(120 + i * 150, 110, 240 + i * 150, 110, 0)}`).join(' '))}
    ${pencil('M170 270 v-16 q0 -14 14 -14 h372 q14 0 14 14 v16 M160 330 v-46 q0 -14 14 -14 h392 q14 0 14 14 v46 z M176 330 v14 M564 330 v14')}
    ${pencil('M623 196 V344 M601 196 a22 22 0 0 1 44 0z M606 344 h34', 1.4)}
    ${pencil(`${ln(40, 344, 760, 344, 10)} ${person(700, 344)}`, 1.3)}
    ${hatch(40, 346, 720, 30)}
  `),
  court: () => svg('0 0 800 420', `
    ${wash('<rect x="104" y="124" width="592" height="222"/>', WASH.sand, 0.45)}
    ${wash([0, 1, 2, 3, 4].map((i) => `<path d="M${150 + i * 110} 350 v-140 a40 40 0 0 1 80 0 v140z"/>`).join(''), WASH.stone, 0.5)}
    ${wash('<path d="M346 214 q-10 -44 30 -54 q20 -34 54 -10 q34 10 22 44 q14 30 -20 40 q-30 18 -60 0z"/>', WASH.sage, 0.6)}
    ${pencil(`${box(100, 120, 600, 230)} ${ln(84, 108, 716, 108, 6)} ${ln(84, 120, 716, 120, 2)}`)}
    ${pencil([0, 1, 2, 3, 4].map((i) => `M${150 + i * 110} 350 v-140 a40 40 0 0 1 80 0 v140`).join(' '))}
    ${pencil(`${tree(397, 350, 120, 46)} ${person(250, 350)} ${person(560, 350, 0.95)}`, 1.3)}
    ${pencil(ln(30, 350, 770, 350, 10), 1.8)}
    ${dim(100, 700, 390, '32.00', 14)}
  `),
  harbour: () => svg('0 0 800 420', `
    ${wash('<rect x="126" y="66" width="548" height="268"/>', WASH.sky, 0.25)}
    ${wash([0, 1, 2].map((i) => `<circle cx="${230 + i * 170}" cy="120" r="24"/>`).join(''), '#e0b46c', 0.6)}
    ${wash([0, 1, 2].map((i) => `<rect x="${170 + i * 170}" y="206" width="120" height="12"/>`).join(''), WASH.clay, 0.5)}
    ${pencil(`${box(120, 60, 560, 280)} ${[260, 400, 540].map((x) => ln(x, 60, x, 340, 0)).join(' ')}`, 1.4, 'stroke-opacity=".7"')}
    ${pencil([0, 1, 2].map((i) => `${box(170 + i * 170, 208, 120, 10, 3)} M${183 + i * 170} 218 V282 M${277 + i * 170} 218 V282 M${230 + i * 170} 60 V94 M${206 + i * 170} 120 a24 24 0 0 1 48 0z`).join(' '))}
    ${pencil(`${person(330, 282, 1)} ${person(520, 282, 0.95)} ${ln(80, 282, 720, 282, 10)}`, 1.3)}
    ${hatch(80, 284, 640, 40)}
  `),
  dune: () => svg('0 0 800 420', `
    ${wash('<path d="M0 330 Q200 270 400 320 T800 300 V420 H0Z"/>', WASH.sand, 0.55)}
    ${wash('<path d="M220 300 Q400 160 580 300Z"/>', '#efe4d2', 0.8)}
    ${wash('<circle cx="640" cy="110" r="30"/>', '#e0b46c', 0.5)}
    ${hatch(300, 262, 200, 38)}
    ${pencil('M-10 330 Q200 270 400 320 T810 300 M220 300 Q400 160 580 300 M300 300 Q400 220 500 300 M196 298 H604 M196 306 H604')}
    ${pencil(`M80 360 q60 -20 120 0 M560 370 q70 -24 140 0 ${person(640, 300)}`, 1.1, 'stroke-opacity=".6"')}
    ${dim(220, 580, 250, '18.00', 14)}
  `),
}

export const illustration = (name) => (art[name] ? art[name]() : '')

// Shared SVG definitions every drawing refers to: rendered once, invisibly, at the top of the page.
export const sketchDefs = `
<svg class="sketch-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <filter id="pencil" filterUnits="userSpaceOnUse" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="1" seed="3" result="wobble"/>
      <feDisplacementMap in="SourceGraphic" in2="wobble" scale="0.8" xChannelSelector="R" yChannelSelector="G" result="line"/>
      <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="8" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.2 0 0 0 0.3" result="grainAlpha"/>
      <feComposite in="line" in2="grainAlpha" operator="in"/>
    </filter>
    <filter id="wash" filterUnits="userSpaceOnUse" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="5" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0V7" stroke="#2a2724" stroke-width="1" stroke-opacity=".4"/>
    </pattern>
    <pattern id="hatch-light" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0V7" stroke="#f3eee6" stroke-width="1" stroke-opacity=".35"/>
    </pattern>
  </defs>
</svg>`
