// Estilos e desenhos (SVG próprios) usados pelos dois kits.
const path = require('path');

const FONTS = path.join(__dirname, 'node_modules', '@fontsource');
const font = (pkg, file) => 'file://' + path.join(FONTS, pkg, 'files', file);

const C = {
  red: '#C0262D',
  redDark: '#8E1B22',
  green: '#1E5B3A',
  greenLight: '#3E8A5B',
  gold: '#D9A63A',
  goldLight: '#F2D27A',
  cream: '#FFF8EC',
  paper: '#FFFDF8',
  ink: '#3A2A22',
  line: '#CDBBA0',
  snow: '#FFFFFF',
  sky: '#4FB0E8',
  pink: '#F37EA9',
  orange: '#F7A440',
  yellow: '#FFD045',
  mint: '#5CC795',
  purple: '#9B7BD8',
};
// tons claros para fundos de cartas e casas do bingo
const P = { pink: '#FFE3EE', yellow: '#FFF3C9', mint: '#DDF5E8', sky: '#DDF0FB', lilac: '#ECE4FA', peach: '#FFE8D6' };
const PASTELS = [P.pink, P.yellow, P.mint, P.sky, P.lilac, P.peach];
const BRIGHTS = [C.red, C.sky, C.yellow, C.mint, C.pink, C.orange, C.purple, C.green];

function css() {
  const face = (fam, pkg, w) =>
    `@font-face{font-family:'${fam}';font-weight:${w};src:url('${font(pkg, `${pkg}-latin-${w}-normal.woff2`)}') format('woff2');}`;
  return `
${[400, 500, 600, 700].map((w) => face('Fredoka', 'fredoka', w)).join('\n')}
${[400, 600, 700, 800].map((w) => face('Nunito', 'nunito', w)).join('\n')}
${[600, 700].map((w) => face('Dancing Script', 'dancing-script', w)).join('\n')}
${face('Great Vibes', 'great-vibes', 400)}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 210mm; }
body { font-family: 'Nunito', 'Noto Color Emoji', sans-serif; color: ${C.ink}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; break-after: page; background: ${C.paper}; }
.page:last-child { page-break-after: auto; break-after: auto; }
.abs { position: absolute; }
.title { font-family: 'Fredoka', 'Noto Color Emoji', sans-serif; font-weight: 700; letter-spacing: .2px; }
.script { font-family: 'Dancing Script', cursive; font-weight: 700; }
.vibes { font-family: 'Great Vibes', cursive; font-weight: 400; }
.emoji { font-family: 'Noto Color Emoji', sans-serif; }
.blank { display: inline-block; border-bottom: 0.45mm dotted ${C.line}; vertical-align: bottom; }
.lines { --lh: 11mm; background-image: repeating-linear-gradient(to bottom, transparent 0, transparent calc(var(--lh) - .35mm), ${C.line} calc(var(--lh) - .35mm), ${C.line} var(--lh)); }
.cut { border: 0.35mm dashed #B9B0A4; }
.small { font-size: 8.5pt; }
.dots { background: radial-gradient(circle, rgba(79,176,232,.20) .9mm, transparent 1mm) 0 0 / 8mm 8mm, ${C.paper}; }
.dots-pink { background: radial-gradient(circle, rgba(243,126,169,.20) .9mm, transparent 1mm) 0 0 / 8mm 8mm, ${C.paper}; }
.dots-mint { background: radial-gradient(circle, rgba(92,199,149,.22) .9mm, transparent 1mm) 0 0 / 8mm 8mm, ${C.paper}; }
.panel { background: #fff; border-radius: 6mm; box-shadow: 0 0 0 .5mm #F0E4D2; }
`;
}

// ---------- desenhos ----------
const star = (cx, cy, r, fill = C.gold, rot = -90, inner = 0.45) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = ((rot + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke-linejoin="round"/>`;
};

const snowflake = (cx, cy, r, color = '#B7D3E6', w = 1.2) => {
  let s = `<g stroke="${color}" stroke-width="${w}" stroke-linecap="round" fill="none">`;
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}"/>`;
    for (const t of [0.5, 0.75]) {
      const bx = cx + r * t * Math.cos(a), by = cy + r * t * Math.sin(a);
      const len = r * (t === 0.5 ? 0.3 : 0.2);
      for (const d of [-1, 1]) {
        const b = a + (d * 45 * Math.PI) / 180;
        s += `<line x1="${bx.toFixed(2)}" y1="${by.toFixed(2)}" x2="${(bx + len * Math.cos(b)).toFixed(2)}" y2="${(by + len * Math.sin(b)).toFixed(2)}"/>`;
      }
    }
  }
  return s + '</g>';
};

// folha de azevinho com pontas
const hollyLeaf = (x, y, len, rot, fill = C.green) => {
  const W = len * 0.32, n = 4, top = [], bot = [];
  for (let i = 0; i <= n * 2; i++) {
    const t = i / (n * 2);
    const w = W * Math.sin(Math.PI * t) * (i % 2 === 1 ? 0.72 : 1);
    top.push([t * len, -w]);
    bot.push([t * len, w]);
  }
  const pts = [...top, ...bot.reverse()].map((p) => p.map((v) => v.toFixed(2)).join(',')).join(' ');
  return `<g transform="translate(${x},${y}) rotate(${rot})"><polygon points="${pts}" fill="${fill}" stroke="${fill}" stroke-width="1" stroke-linejoin="round"/><line x1="${len * 0.05}" y1="0" x2="${len * 0.92}" y2="0" stroke="#ffffff" stroke-opacity=".35" stroke-width="${len * 0.025}"/></g>`;
};

const holly = (x, y, s = 1, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
  ${hollyLeaf(0, 0, 46, -160)}${hollyLeaf(0, 0, 46, -20, C.greenLight)}${hollyLeaf(0, 0, 40, 95)}
  <circle cx="-5" cy="2" r="6" fill="${C.red}"/><circle cx="6" cy="0" r="6" fill="${C.red}"/><circle cx="1" cy="-8" r="6" fill="${C.redDark}"/>
  <circle cx="-7" cy="0" r="1.6" fill="#fff" opacity=".7"/><circle cx="4" cy="-2" r="1.6" fill="#fff" opacity=".7"/>
</g>`;

const ornament = (cx, cy, r, fill, band = null) => `<g>
  <rect x="${cx - r * 0.28}" y="${cy - r * 1.22}" width="${r * 0.56}" height="${r * 0.32}" rx="${r * 0.06}" fill="${C.gold}"/>
  <circle cx="${cx}" cy="${cy - r * 1.32}" r="${r * 0.14}" fill="none" stroke="${C.gold}" stroke-width="${r * 0.07}"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>
  ${band ? `<path d="M${cx - r * 0.97},${cy - r * 0.18} Q${cx},${cy + r * 0.1} ${cx + r * 0.97},${cy - r * 0.18} L${cx + r * 0.97},${cy + r * 0.18} Q${cx},${cy + r * 0.46} ${cx - r * 0.97},${cy + r * 0.18} Z" fill="${band}"/>` : ''}
  <path d="M${cx - r * 0.55},${cy - r * 0.35} Q${cx - r * 0.45},${cy - r * 0.68} ${cx - r * 0.12},${cy - r * 0.74}" stroke="#fff" stroke-opacity=".6" stroke-width="${r * 0.12}" fill="none" stroke-linecap="round"/>
</g>`;

// guirlanda de bolinhas penduradas no topo da página (largura em px do viewBox 794)
const garland = (w = 794) => {
  const cols = [C.red, C.green, C.gold, C.red, C.greenLight, C.gold, C.red, C.green, C.gold, C.red, C.green];
  let s = `<svg class="abs" style="left:0;top:0" width="210mm" height="38mm" viewBox="0 0 ${w} 144">`;
  s += `<path d="M-10,8 Q${w / 4},42 ${w / 2},10 T${w + 10},8" stroke="${C.green}" stroke-width="3" fill="none"/>`;
  const n = 11;
  for (let i = 0; i < n; i++) {
    const x = 40 + (i * (w - 80)) / (n - 1);
    const t = x / w;
    const yTop = 8 + 30 * Math.sin(Math.PI * ((t * 2) % 1)) * (1 - 0.05);
    const len = 30 + ((i * 37) % 5) * 12;
    s += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yTop + len}" stroke="${C.gold}" stroke-width="1.3"/>`;
    s += ornament(x, yTop + len + 18, 13 + (i % 3) * 2, cols[i], i % 2 ? '#ffffff55' : null);
  }
  return s + '</svg>';
};

const tree = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-9" y="92" width="18" height="18" rx="2" fill="#7A4A2A"/>
  <polygon points="0,10 -32,52 32,52" fill="${C.green}" stroke="${C.green}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="0,32 -42,78 42,78" fill="${C.green}" stroke="${C.green}" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="0,52 -50,96 50,96" fill="${C.greenLight}" stroke="${C.greenLight}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-26,48 Q0,58 24,44 M-34,74 Q0,86 36,70" stroke="${C.goldLight}" stroke-width="2.5" fill="none"/>
  <circle cx="-14" cy="62" r="4.5" fill="${C.red}"/><circle cx="18" cy="58" r="4.5" fill="${C.gold}"/>
  <circle cx="-26" cy="88" r="4.5" fill="${C.gold}"/><circle cx="6" cy="84" r="4.5" fill="${C.red}"/><circle cx="30" cy="90" r="4.5" fill="#fff"/>
  <circle cx="-4" cy="36" r="4" fill="#fff"/>
  ${star(0, 6, 13, C.gold)}
</g>`;

const gift = (x, y, s = 1, box = C.red, ribbon = C.gold) => `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-30" y="-10" width="60" height="44" rx="3" fill="${box}"/>
  <rect x="-34" y="-22" width="68" height="14" rx="3" fill="${box}" stroke="#00000022" stroke-width="1"/>
  <rect x="-6" y="-22" width="12" height="56" fill="${ribbon}"/>
  <ellipse cx="-12" cy="-28" rx="13" ry="7" transform="rotate(-25 -12 -28)" fill="none" stroke="${ribbon}" stroke-width="5"/>
  <ellipse cx="12" cy="-28" rx="13" ry="7" transform="rotate(25 12 -28)" fill="none" stroke="${ribbon}" stroke-width="5"/>
  <circle cx="0" cy="-23" r="5" fill="${ribbon}"/>
</g>`;

const santaHat = (x, y, s = 1, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
  <path d="M-40,10 C-30,-30 10,-55 45,-30 C30,-30 20,-15 30,10 Z" fill="${C.red}"/>
  <circle cx="47" cy="-30" r="10" fill="#fff" stroke="#E5E0D8" stroke-width="1.5"/>
  <rect x="-46" y="4" width="84" height="18" rx="9" fill="#fff" stroke="#E5E0D8" stroke-width="1.5"/>
</g>`;

// rosto do Papai Noel (desenho próprio), viewBox 200x200 centrado em (0,0)
const santaFace = (x, y, s = 1) => {
  const beard = [[-58, 10], [-62, 34], [-50, 58], [-30, 76], [-8, 86], [14, 84], [34, 74], [52, 56], [62, 32], [58, 10]]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="24"/>`).join('');
  return `<g transform="translate(${x},${y}) scale(${s})">
  <g fill="#fff" stroke="#E2DCD2" stroke-width="2">${beard}</g>
  <g fill="#fff">${beard}</g>
  <ellipse cx="0" cy="8" rx="50" ry="48" fill="#F7CFAE"/>
  <circle cx="-30" cy="22" r="11" fill="#F29C92" opacity=".7"/><circle cx="30" cy="22" r="11" fill="#F29C92" opacity=".7"/>
  <ellipse cx="-17" cy="2" rx="5" ry="7" fill="${C.ink}"/><ellipse cx="17" cy="2" rx="5" ry="7" fill="${C.ink}"/>
  <circle cx="-15" cy="-1" r="1.8" fill="#fff"/><circle cx="19" cy="-1" r="1.8" fill="#fff"/>
  <path d="M-26,-14 q9,-6 18,0 M8,-14 q9,-6 18,0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M0,34 C-14,24 -36,28 -42,40 C-28,44 -12,42 0,36 C12,42 28,44 42,40 C36,28 14,24 0,34 Z" fill="#fff" stroke="#E2DCD2" stroke-width="1.5"/>
  <ellipse cx="0" cy="20" rx="9" ry="8" fill="#EDA27F"/>
  <path d="M-62,-18 C-50,-80 30,-100 70,-60 C80,-48 84,-30 76,-20 C60,-40 40,-40 30,-30 Z" fill="${C.red}"/>
  <path d="M-55,-20 C-45,-60 20,-80 58,-50" stroke="${C.redDark}" stroke-width="4" fill="none" opacity=".35"/>
  <circle cx="82" cy="-16" r="14" fill="#fff" stroke="#E2DCD2" stroke-width="2"/>
  <rect x="-66" y="-34" width="132" height="26" rx="13" fill="#fff" stroke="#E2DCD2" stroke-width="2"/>
</g>`;
};

const reindeerFace = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <g stroke="#8A5A33" stroke-width="7" stroke-linecap="round" fill="none">
    <path d="M-22,-40 L-40,-80 M-34,-66 L-58,-74 M-38,-76 L-36,-98"/>
    <path d="M22,-40 L40,-80 M34,-66 L58,-74 M38,-76 L36,-98"/>
  </g>
  <ellipse cx="-44" cy="-30" rx="18" ry="9" transform="rotate(-25 -44 -30)" fill="#A86E43"/>
  <ellipse cx="44" cy="-30" rx="18" ry="9" transform="rotate(25 44 -30)" fill="#A86E43"/>
  <ellipse cx="0" cy="0" rx="40" ry="48" fill="#A86E43"/>
  <ellipse cx="0" cy="26" rx="26" ry="20" fill="#E8C9A6"/>
  <ellipse cx="-15" cy="-8" rx="5" ry="7" fill="${C.ink}"/><ellipse cx="15" cy="-8" rx="5" ry="7" fill="${C.ink}"/>
  <circle cx="-13" cy="-11" r="1.8" fill="#fff"/><circle cx="17" cy="-11" r="1.8" fill="#fff"/>
  <ellipse cx="0" cy="16" rx="11" ry="8" fill="#4A2E1E"/>
  <path d="M-8,34 q8,7 16,0" stroke="${C.ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <circle cx="-26" cy="14" r="6" fill="#F29C92" opacity=".55"/><circle cx="26" cy="14" r="6" fill="#F29C92" opacity=".55"/>
</g>`;

const candyCane = (x, y, s = 1, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" fill="none" stroke-linecap="round">
  <path d="M0,70 L0,12 A14,14 0 0 1 28,12 L28,20" stroke="#D8CBB8" stroke-width="13"/>
  <path d="M0,70 L0,12 A14,14 0 0 1 28,12 L28,20" stroke="#fff" stroke-width="11"/>
  <path d="M0,70 L0,12 A14,14 0 0 1 28,12 L28,20" stroke="${C.red}" stroke-width="11" stroke-dasharray="7 7" stroke-linecap="butt"/>
</g>`;

// selo dourado com texto em círculo
const seal = (x, y, r, text, centerSvg = '', color = C.gold, dark = '#A97A1E') => {
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const rr = i % 2 ? r : r * 0.92;
    const a = (i * 7.5 * Math.PI) / 180;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`);
  }
  const id = 'sp' + Math.random().toString(36).slice(2, 8);
  const tr = r * 0.66;
  return `<g>
  <polygon points="${pts.join(' ')}" fill="${color}"/>
  <circle cx="${x}" cy="${y}" r="${r * 0.82}" fill="none" stroke="${dark}" stroke-width="${r * 0.03}"/>
  <circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="none" stroke="${dark}" stroke-width="${r * 0.025}"/>
  <defs><path id="${id}" d="M${x - tr},${y} A${tr},${tr} 0 1 1 ${x + tr},${y} A${tr},${tr} 0 1 1 ${x - tr},${y}"/></defs>
  <text font-family="Fredoka" font-weight="700" font-size="${r * 0.17}" fill="${dark}" letter-spacing="${r * 0.01}"><textPath href="#${id}" startOffset="0">${text}</textPath></text>
  ${centerSvg}
</g>`;
};

// selo postal com bordinha picotada
const stamp = (x, y, w, h, inner, bg = C.cream) => {
  let holes = '';
  const r = 2.2, step = 6.5;
  for (let i = step / 2; i < w; i += step) holes += `<circle cx="${x + i}" cy="${y}" r="${r}" fill="${bg}"/><circle cx="${x + i}" cy="${y + h}" r="${r}" fill="${bg}"/>`;
  for (let j = step / 2; j < h; j += step) holes += `<circle cx="${x}" cy="${y + j}" r="${r}" fill="${bg}"/><circle cx="${x + w}" cy="${y + j}" r="${r}" fill="${bg}"/>`;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#E6DCCB" stroke-width=".6"/>
  <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="${C.red}"/>${inner}${holes}</g>`;
};

// moldura de bengalinha (listras) para cartas/certificados
const candyFrame = (inset = 7, thick = 4.5) => `<div class="abs" style="left:${inset}mm;top:${inset}mm;right:${inset}mm;bottom:${inset}mm;border:${thick}mm solid transparent;border-image: repeating-linear-gradient(45deg, ${C.red} 0 4mm, #fff 4mm 8mm) 10; border-radius:2mm;"></div>`;

const scatterSnow = (w, h, n, seed = 7, color = '#CFE1EE') => {
  let s = '';
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) s += snowflake(rnd() * w, rnd() * h, 6 + rnd() * 10, color, 1);
  return s;
};

// PRNG determinístico (para as cartelas sempre saírem iguais a cada geração)
function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- desenhos coloridos ----------
// bandeirinhas penduradas (em mm, para svg de página 210x297)
const bunting = (y = 4, n = 14, colors = BRIGHTS) => {
  let s = `<path d="M-2,${y} Q105,${y + 14} 212,${y}" stroke="${C.ink}" stroke-opacity=".5" stroke-width=".5" fill="none"/>`;
  for (let i = 0; i < n; i++) {
    const x = 4 + (i * 202) / n, x2 = x + 202 / n - 2;
    const t1 = x / 210, t2 = x2 / 210;
    const yy = (t) => y + 14 * 2 * t * (1 - t) * 1; // aproximação da curva
    const y1 = yy(t1), y2 = yy(t2);
    s += `<polygon points="${x},${y1} ${x2},${y2} ${(x + x2) / 2},${(y1 + y2) / 2 + 12}" fill="${colors[i % colors.length]}"/>`;
  }
  return s;
};

// confete só nas bordas da página (não atrapalha a escrita)
const confettiBand = (seed = 3, n = 60, band = 11, w = 210, h = 297, colors = BRIGHTS) => {
  const rnd = prng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const side = Math.floor(rnd() * 4);
    let x, y;
    if (side === 0) { x = rnd() * w; y = rnd() * band; }
    else if (side === 1) { x = rnd() * w; y = h - rnd() * band; }
    else if (side === 2) { x = rnd() * band; y = rnd() * h; }
    else { x = w - rnd() * band; y = rnd() * h; }
    const c = colors[Math.floor(rnd() * colors.length)];
    const k = rnd();
    if (k < 0.4) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + rnd() * 1.2).toFixed(2)}" fill="${c}"/>`;
    else if (k < 0.75) s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="3.2" height="1.4" rx=".6" fill="${c}" transform="rotate(${Math.floor(rnd() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    else s += star(x, y, 1.6 + rnd() * 1.4, c);
  }
  return s;
};

// rosto do duende (desenho próprio), centrado em (0,0)
const elfFace = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-46,-4 L-74,-22 L-50,14 Z" fill="#F7CFAE" stroke="#E8B48F" stroke-width="2" stroke-linejoin="round"/>
  <path d="M46,-4 L74,-22 L50,14 Z" fill="#F7CFAE" stroke="#E8B48F" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="8" rx="48" ry="46" fill="#F7CFAE"/>
  <circle cx="-26" cy="22" r="10" fill="#F29C92" opacity=".7"/><circle cx="26" cy="22" r="10" fill="#F29C92" opacity=".7"/>
  <g fill="#C98E62"><circle cx="-30" cy="14" r="1.6"/><circle cx="-24" cy="10" r="1.6"/><circle cx="-20" cy="16" r="1.6"/><circle cx="30" cy="14" r="1.6"/><circle cx="24" cy="10" r="1.6"/><circle cx="20" cy="16" r="1.6"/></g>
  <ellipse cx="-16" cy="2" rx="5" ry="7" fill="${C.ink}"/><ellipse cx="16" cy="2" rx="5" ry="7" fill="${C.ink}"/>
  <circle cx="-14" cy="-1" r="1.8" fill="#fff"/><circle cx="18" cy="-1" r="1.8" fill="#fff"/>
  <path d="M-24,-12 q8,-5 15,-1 M9,-13 q8,-4 15,1" stroke="#8A5A33" stroke-width="3" stroke-linecap="round" fill="none"/>
  <ellipse cx="0" cy="14" rx="6" ry="5" fill="#EDA27F"/>
  <path d="M-14,28 Q0,42 14,28" stroke="${C.ink}" stroke-width="3" fill="#B84A4A" stroke-linejoin="round"/>
  <path d="M-52,-20 C-40,-70 10,-110 70,-96 C40,-80 30,-50 50,-20 Z" fill="${C.greenLight}"/>
  <path d="M-30,-40 C-14,-70 20,-92 58,-92" stroke="${C.green}" stroke-width="5" fill="none" opacity=".4"/>
  <circle cx="72" cy="-96" r="9" fill="${C.gold}"/><circle cx="72" cy="-93" r="2.2" fill="#A97A1E"/>
  <rect x="-58" y="-30" width="116" height="20" rx="10" fill="${C.red}"/>
  <g fill="#fff">${[-46, -30, -14, 2, 18, 34, 48].map((cx) => `<circle cx="${cx}" cy="-20" r="3.2"/>`).join('')}</g>
</g>`;

// ---------- cartas e cartelas ----------
const svgPage = (inner) => `<svg class="abs" style="left:0;top:0" width="210mm" height="297mm" viewBox="0 0 210 297">${inner}</svg>`;

const cutGrid = (cols, rows, x0 = 10, y0 = 10, w = 190, h = 277) => {
  const st = 'stroke="#B9B0A4" stroke-width=".35" stroke-dasharray="2 1.5"';
  let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" ${st}/>`;
  for (let i = 1; i < cols; i++) s += `<line x1="${x0 + (i * w) / cols}" y1="${y0}" x2="${x0 + (i * w) / cols}" y2="${y0 + h}" ${st}/>`;
  for (let j = 1; j < rows; j++) s += `<line x1="${x0}" y1="${y0 + (j * h) / rows}" x2="${x0 + w}" y2="${y0 + (j * h) / rows}" ${st}/>`;
  return s + `<text x="${x0 - 1}" y="${y0 - 2}" font-size="4" fill="#B9B0A4">✂</text>`;
};

const cardsPage = (cards, cols, rows, bg = C.paper, deco = '') => `<section class="page" style="background:${bg}">
  ${svgPage(deco + cutGrid(cols, rows))}
  <div class="abs" style="left:10mm;top:10mm;width:190mm;height:277mm;display:grid;grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">
    ${cards.join('')}
  </div>
</section>`;

const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

// cartelas de bingo 4x4 sem repetir, sempre iguais a cada geração
function bingoPicks(nItems, nCards, seed) {
  const rnd = prng(seed);
  const seen = new Set();
  const cards = [];
  while (cards.length < nCards) {
    const idx = [...Array(nItems).keys()];
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const pick = idx.slice(0, 16);
    const key = [...pick].sort((a, b) => a - b).join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    cards.push(pick);
  }
  return cards;
}

const bingoCard = (items, pick, n, titulo, cores) => {
  const cor = cores[n % cores.length];
  return `<div style="padding:4mm 4.5mm;display:flex;flex-direction:column">
    <div style="background:${cor};border-radius:3mm 3mm 0 0;color:#fff;text-align:center;padding:2mm 2mm 1.5mm;position:relative">
      <div class="title" style="font-size:17pt;line-height:1;letter-spacing:1px">${titulo}</div>
      <div style="font-size:8.5pt;display:flex;justify-content:center;align-items:flex-end;gap:1mm;margin-top:1mm">
        <span style="opacity:.9">Família</span>${field('familia', { w: '46mm', h: '5.5mm', size: 9, color: 'white', style: 'border-bottom-color:#ffffffaa' })}
      </div>
      <div class="abs" style="right:2.5mm;top:1.5mm;font-size:7pt;opacity:.85">nº ${String(n).padStart(2, '0')}</div>
    </div>
    <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:1mm;padding:1mm;border:0.6mm solid ${cor};border-top:none;border-radius:0 0 3mm 3mm;background:#fff">
      ${pick.map((i, k) => `<div style="border-radius:2mm;display:flex;flex-direction:column;align-items:center;justify-content:center;background:${PASTELS[(k + n) % PASTELS.length]}">
        <div class="emoji" style="font-size:22pt;line-height:1.05">${items[i][0]}</div>
        <div style="font-size:7.5pt;font-weight:800;margin-top:1mm;text-align:center;line-height:1.05">${items[i][1]}</div>
      </div>`).join('')}
    </div>
  </div>`;
};

const fichasPage = (items, ring = C.red) => cardsPage(items.map(([e, t], i) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center">
  <div style="width:30mm;height:30mm;border-radius:50%;background:${PASTELS[i % PASTELS.length]};border:0.8mm solid ${BRIGHTS[i % BRIGHTS.length]};display:flex;flex-direction:column;align-items:center;justify-content:center">
    <div class="emoji" style="font-size:24pt;line-height:1">${e}</div>
    <div style="font-size:8pt;font-weight:800;margin-top:1mm;text-align:center;line-height:1.05;padding:0 2mm">${t}</div>
  </div></div>`), 5, 6, C.paper);

function doc(title, pages) {
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${title}</title><style>${css()}</style></head><body>${pages.join('\n')}</body></html>`;
}

// campo editável: o build lê a posição deste elemento e põe um campo de PDF por cima
const field = (name, { w = '80mm', h = '9mm', size = 14, align = 'left', multi = false, color = 'ink', style = '' } = {}) =>
  `<span class="blank" data-field="${name}" data-size="${size}" data-align="${align}" data-multi="${multi ? 1 : 0}" data-color="${color}" style="width:${w};height:${h};${style}"></span>`;

module.exports = { C, P, PASTELS, BRIGHTS, bunting, confettiBand, elfFace, svgPage, cutGrid, cardsPage, chunk, bingoPicks, bingoCard, fichasPage, css, doc, field, star, snowflake, holly, hollyLeaf, ornament, garland, tree, gift, santaHat, santaFace, reindeerFace, candyCane, seal, stamp, candyFrame, scatterSnow, prng };
