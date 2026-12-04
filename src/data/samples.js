// Imágenes de ejemplo ilustradas (vectoriales, propias del proyecto: sin licencias de terceros).
// Sirven para que el catálogo muestre piezas "terminadas"; el usuario las reemplaza con su foto.
export const SAMPLE_DIM = { w: 1600, h: 1200 };

const rnd = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const wrapSvg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;

const SCENES = {
  ciudad() {
    let s = `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa9e6"/><stop offset=".7" stop-color="#ffd9a8"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><circle cx="1250" cy="330" r="120" fill="#fff6d6" opacity=".95"/>`;
    s += `<path d="M0,760 Q300,600 620,720 T1250,700 T1600,640 V1200 H0Z" fill="#7fb38a" opacity=".8"/>`;
    const r = rnd(7); let x = 0;
    while (x < 1600) { const w = 120 + r() * 120, h = 220 + r() * 320, c = ['#e9d8b8', '#d9b99b', '#c9a98a', '#f0e2c8'][Math.floor(r() * 4)]; s += `<rect x="${x}" y="${900 - h}" width="${w}" height="${h + 300}" fill="${c}"/>`; for (let yy = 900 - h + 30; yy < 880; yy += 54) for (let xx = x + 18; xx < x + w - 30; xx += 44) s += `<rect x="${xx}" y="${yy}" width="22" height="30" fill="#6b8bb0" opacity=".75"/>`; x += w + 6; }
    s += `<rect x="700" y="360" width="170" height="640" fill="#f3e6c8"/><polygon points="700,360 785,250 870,360" fill="#b5452f"/><rect x="780" y="190" width="10" height="70" fill="#8a6a3a"/><rect x="760" y="210" width="50" height="10" fill="#8a6a3a"/><rect x="745" y="470" width="80" height="120" rx="40" fill="#5c4a3a"/><circle cx="785" cy="420" r="26" fill="#fff" stroke="#8a6a3a" stroke-width="5"/>`;
    s += `<rect y="940" width="1600" height="260" fill="#9b9488"/><rect y="1010" width="1600" height="10" fill="#c9c3b6"/>`;
    return wrapSvg(s);
  },
  plato() {
    let s = `<defs><radialGradient id="a" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#3a2a20"/><stop offset="1" stop-color="#0f0a07"/></radialGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><circle cx="1350" cy="260" r="160" fill="#7a1f2b" opacity=".5"/>`;
    s += `<ellipse cx="800" cy="820" rx="700" ry="330" fill="#201a17"/><ellipse cx="800" cy="800" rx="640" ry="290" fill="#2c2623"/>`;
    s += `<ellipse cx="900" cy="760" rx="300" ry="170" fill="#d9822b"/>`;
    const r = rnd(3); for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = r() * 260; s += `<ellipse cx="${900 + Math.cos(a) * d}" cy="${745 + Math.sin(a) * d * 0.5}" rx="${40 + r() * 40}" ry="${6 + r() * 6}" fill="${['#f2b25a', '#e8943a', '#c9661f'][i % 3]}" transform="rotate(${r() * 180} ${900 + Math.cos(a) * d} ${745 + Math.sin(a) * d * 0.5})"/>`; }
    s += `<ellipse cx="900" cy="660" rx="110" ry="40" fill="#f4e8c4"/><g fill="#3f8b3a"><circle cx="880" cy="620" r="30"/><circle cx="925" cy="610" r="34"/><circle cx="905" cy="585" r="28"/></g>`;
    s += `<g transform="rotate(-12 420 760)"><rect x="250" y="700" width="330" height="170" rx="70" fill="#d79a4c"/><rect x="270" y="720" width="290" height="110" rx="55" fill="#f1d38a"/></g><g transform="rotate(8 470 880)"><rect x="330" y="830" width="300" height="140" rx="60" fill="#c98a3f"/><rect x="350" y="848" width="260" height="95" rx="48" fill="#ecc878"/></g>`;
    return wrapSvg(s);
  },
  bowls() {
    let s = `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3626"/><stop offset="1" stop-color="#2a1b11"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/>`;
    for (let i = 0; i < 7; i++) s += `<rect x="0" y="${650 + i * 80}" width="1600" height="3" fill="#1c120b" opacity=".6"/>`;
    const bowl = (cx, cy, r, t) => { let b = `<ellipse cx="${cx}" cy="${cy + r * .35}" rx="${r}" ry="${r * .3}" fill="#000" opacity=".35"/><path d="M${cx - r},${cy} Q${cx},${cy + r * 1.1} ${cx + r},${cy} Z" fill="#c8995a"/><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .32}" fill="#e6c48a"/>`; const g = rnd(cx); for (let i = 0; i < 26; i++) b += `<circle cx="${cx + (g() - .5) * r * 1.6}" cy="${cy - r * .05 + (g() - .5) * r * .35}" r="${r * (0.06 + g() * .08)}" fill="${t[i % t.length]}"/>`; return b; };
    s += bowl(430, 700, 280, ['#6b2d1b', '#e07a2f', '#3f8b3a', '#f2d46a']) + bowl(1000, 650, 300, ['#f0e2b8', '#3f8b3a', '#e07a2f', '#c94a2a']) + bowl(1380, 760, 260, ['#6b2d1b', '#f0e2b8', '#3f8b3a', '#e07a2f']);
    return wrapSvg(s);
  },
  retrato() {
    return wrapSvg(`<defs>
      <linearGradient id="retBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3440"/><stop offset="100%" stop-color="#181d24"/></linearGradient>
      <linearGradient id="retBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#475569"/><stop offset="50%" stop-color="#64748b"/><stop offset="100%" stop-color="#334155"/></linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#retBg)"/>
    <ellipse cx="800" cy="500" rx="180" ry="210" fill="#94a3b8"/>
    <path d="M340,1200 Q380,820 800,800 Q1220,820 1260,1200 Z" fill="url(#retBody)"/>
    <path d="M680,800 L800,980 L920,800 Z" fill="#e2e8f0" opacity="0.9"/>
    <ellipse cx="800" cy="740" rx="70" ry="90" fill="#cbd5e1"/>`);
  },
  producto() {
    return wrapSvg(`<defs><radialGradient id="a" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cdd5de"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b64d8"/><stop offset=".5" stop-color="#4f8cff"/><stop offset="1" stop-color="#1b3f9c"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><ellipse cx="800" cy="1010" rx="360" ry="60" fill="#000" opacity=".18"/><rect x="560" y="360" width="480" height="640" rx="70" fill="url(#b)"/><rect x="670" y="250" width="260" height="130" rx="30" fill="#1b3f9c"/><rect x="600" y="560" width="400" height="230" rx="24" fill="#fff" opacity=".95"/><rect x="640" y="600" width="200" height="26" rx="10" fill="#1b3f9c"/><rect x="640" y="650" width="320" height="16" rx="8" fill="#9bb0d8"/><rect x="640" y="690" width="260" height="16" rx="8" fill="#9bb0d8"/><ellipse cx="640" cy="470" rx="36" ry="150" fill="#fff" opacity=".25"/>`);
  },
  carretera() {
    let s = `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5e8"/><stop offset="1" stop-color="#f1e2c4"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><path d="M0,620 Q400,520 800,600 T1600,560 V760 H0Z" fill="#7fa37a"/><rect y="700" width="1600" height="500" fill="#6e6a66"/><polygon points="0,1200 640,700 960,700 1600,1200" fill="#4a4846"/>`;
    for (let i = 0; i < 6; i++) { const t = i / 6, y = 760 + t * t * 440, w = 8 + t * 40; s += `<rect x="${800 - w / 2}" y="${y}" width="${w}" height="${30 + t * 120}" fill="#f4f0e0" opacity=".9"/>`; }
    s += `<rect x="1020" y="640" width="440" height="260" rx="30" fill="#e8e8e8"/><rect x="1060" y="670" width="360" height="90" rx="12" fill="#6fa3d8"/><rect x="1020" y="820" width="440" height="22" fill="#2a8a4a"/><circle cx="1110" cy="905" r="48" fill="#222"/><circle cx="1380" cy="905" r="48" fill="#222"/><rect x="180" y="760" width="360" height="150" rx="50" fill="#f09a2a"/><rect x="250" y="715" width="190" height="70" rx="26" fill="#f3b45a"/><circle cx="260" cy="915" r="40" fill="#222"/><circle cx="470" cy="915" r="40" fill="#222"/>`;
    return wrapSvg(s);
  },
  naturaleza() {
    return wrapSvg(`<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc4f0"/><stop offset="1" stop-color="#f5ecd0"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><circle cx="1180" cy="300" r="110" fill="#fff3c4"/><path d="M0,720 L330,380 L620,640 L880,300 L1260,720 L1600,500 V1200 H0Z" fill="#5f8f7a"/><path d="M0,860 L360,560 L700,820 L1040,520 L1600,880 V1200 H0Z" fill="#3f7a5a"/><path d="M0,1010 Q400,900 800,1010 T1600,990 V1200 H0Z" fill="#2c5f43"/><path d="M600,1200 Q760,1000 700,880 Q820,980 880,1200Z" fill="#6bb4e0" opacity=".9"/>` + Array.from({ length: 14 }, (_, i) => { const x = 60 + i * 110, y = 1020 + (i % 3) * 40; return `<polygon points="${x},${y - 140} ${x - 40},${y} ${x + 40},${y}" fill="#1f4a32"/>`; }).join(''));
  },
  gas() {
    return wrapSvg(`<defs><radialGradient id="a" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#fdf1dc"/><stop offset="1" stop-color="#e9c99a"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b01c14"/><stop offset=".45" stop-color="#e5483a"/><stop offset="1" stop-color="#8f130d"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><ellipse cx="800" cy="1040" rx="320" ry="55" fill="#000" opacity=".2"/><rect x="560" y="360" width="480" height="680" rx="200" fill="url(#b)"/><rect x="690" y="250" width="220" height="150" rx="40" fill="#555"/><circle cx="800" cy="310" r="38" fill="#c9c9c9"/><rect x="560" y="640" width="480" height="40" fill="#f4f0e0" opacity=".85"/><rect x="560" y="700" width="480" height="18" fill="#f4f0e0" opacity=".5"/>`);
  },
  salud() {
    return wrapSvg(`<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5f6ee"/><stop offset="1" stop-color="#b9e2d0"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><circle cx="1250" cy="260" r="260" fill="#fff" opacity=".5"/><circle cx="260" cy="960" r="220" fill="#fff" opacity=".5"/><rect x="660" y="340" width="280" height="520" rx="60" fill="#fff" filter="drop-shadow(0 20px 30px rgba(0,0,0,.2))"/><rect x="540" y="460" width="520" height="280" rx="60" fill="#fff"/><rect x="720" y="420" width="160" height="400" rx="30" fill="#2fa36b"/><rect x="620" y="520" width="360" height="160" rx="30" fill="#2fa36b"/>`);
  },
  flores() {
    let s = `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe4ec"/><stop offset="1" stop-color="#ffc9d8"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/>`;
    const r = rnd(11), cols = ['#e8365d', '#ff7a9c', '#ffb3c7', '#f7c948', '#ff5a7a'];
    for (let i = 0; i < 9; i++) { const x = 420 + i * 95, top = 380 + r() * 220; s += `<path d="M${x},${top + 70} Q${800 + (x - 800) * .3},900 800,1100" stroke="#3f8b4a" stroke-width="10" fill="none"/>`; }
    for (let i = 0; i < 9; i++) { const x = 420 + i * 95, top = 380 + r() * 220, c = cols[i % cols.length]; for (let p = 0; p < 7; p++) { const a = (p / 7) * 6.28; s += `<ellipse cx="${x + Math.cos(a) * 46}" cy="${top + Math.sin(a) * 46}" rx="36" ry="52" fill="${c}" transform="rotate(${a * 57.3 + 90} ${x + Math.cos(a) * 46} ${top + Math.sin(a) * 46})"/>`; } s += `<circle cx="${x}" cy="${top}" r="30" fill="#ffd96a"/>`; }
    s += `<path d="M640,1000 H960 L920,1180 H680Z" fill="#c8995a"/><rect x="640" y="985" width="320" height="30" rx="10" fill="#e6c48a"/>`;
    return wrapSvg(s);
  },
  personas() {
    let s = `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe7f5"/><stop offset="1" stop-color="#f4ead8"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/>`;
    [[430, '#e0805a', '#4a6fa5', 1], [800, '#c9926a', '#d9564a', 1.15], [1170, '#f0c09a', '#5aa56a', .95]].forEach(([x, sk, sh, k]) => { s += `<path d="M${x - 150 * k},1200 Q${x - 130 * k},780 ${x},760 Q${x + 130 * k},780 ${x + 150 * k},1200Z" fill="${sh}"/><circle cx="${x}" cy="${620 * (1 / k) + 30}" r="${110 * k}" fill="${sk}"/><path d="M${x - 110 * k},${600 / k + 30} Q${x},${460 / k + 30} ${x + 110 * k},${600 / k + 30}" fill="#2a2420"/>`; });
    return wrapSvg(s);
  },
};

// Un solo plato en primer plano (recorte cuadrado para marcos circulares).
const BOWL = (tones, bg) => () => {
  let s = `<rect width="1600" height="1200" fill="${bg}"/><ellipse cx="800" cy="900" rx="520" ry="110" fill="#000" opacity=".3"/><path d="M280,560 Q800,1180 1320,560Z" fill="#c8995a"/><ellipse cx="800" cy="560" rx="520" ry="150" fill="#e6c48a"/>`;
  const g = rnd(tones.length * 13 + bg.length); for (let i = 0; i < 40; i++) s += `<circle cx="${800 + (g() - .5) * 860}" cy="${545 + (g() - .5) * 190}" r="${28 + g() * 38}" fill="${tones[i % tones.length]}"/>`;
  s += '<path d="M640,430 Q700,330 760,430" stroke="#fff" stroke-width="10" fill="none" opacity=".35"/>';
  return wrapSvg(s);
};
SCENES.bowlA = BOWL(['#6b2d1b', '#e07a2f', '#3f8b3a', '#f2d46a'], '#3a2a1c');
SCENES.bowlB = BOWL(['#f0e2b8', '#3f8b3a', '#e07a2f', '#c94a2a'], '#2e2218');
SCENES.bowlC = BOWL(['#6b2d1b', '#f0e2b8', '#3f8b3a', '#e07a2f'], '#43301f');

SCENES.mar = () => wrapSvg('<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ec"/><stop offset=".55" stop-color="#dfeaf2"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><rect y="640" width="1600" height="560" fill="#1f3340"/><rect y="640" width="1600" height="6" fill="#cfe3ee"/><path d="M0,900 L1600,860 V1000 L0,1040Z" fill="#2a4a5a" opacity=".6"/><rect x="120" y="640" width="1380" height="150" rx="40" fill="#2d56b8"/><rect x="120" y="610" width="1380" height="40" fill="#cfd6dc"/><rect x="250" y="250" width="26" height="380" fill="#e8742a"/><rect x="250" y="250" width="420" height="24" fill="#e8742a"/><rect x="640" y="250" width="6" height="250" fill="#4a4a4a"/><rect x="560" y="470" width="150" height="300" rx="40" fill="#8a6a3a"/><rect x="760" y="440" width="110" height="330" rx="40" fill="#a07a42"/>');
SCENES.volcan = () => wrapSvg('<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb4e8"/><stop offset="1" stop-color="#e8eef6"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><circle cx="900" cy="330" r="190" fill="#c9ccd2" opacity=".85"/><circle cx="1060" cy="260" r="150" fill="#dfe2e8"/><circle cx="760" cy="420" r="130" fill="#b9bdc6" opacity=".9"/><path d="M300,980 L760,520 L860,520 L1300,980Z" fill="#a89c94"/><path d="M0,980 H1600 V1200 H0Z" fill="#b8a98c"/>');
const PERSON = (shirt, vest, skin, hair) => () => wrapSvg('<path d="M200,1200 Q230,830 800,800 Q1370,830 1400,1200Z" fill="' + shirt + '"/>' + (vest ? '<path d="M260,1200 Q290,880 560,830 L640,1200Z M1340,1200 Q1310,880 1040,830 L960,1200Z" fill="' + vest + '"/>' : '') + '<rect x="715" y="640" width="170" height="190" rx="50" fill="' + skin + '"/><ellipse cx="800" cy="470" rx="215" ry="260" fill="' + skin + '"/><path d="M570,470 Q580,190 800,180 Q1020,190 1030,470 Q980,330 800,330 Q620,330 570,470Z" fill="' + hair + '"/><circle cx="725" cy="500" r="15" fill="#2a2420"/><circle cx="875" cy="500" r="15" fill="#2a2420"/><path d="M730,640 Q800,700 870,640" stroke="#8a4a3a" stroke-width="12" fill="none" stroke-linecap="round"/>');
SCENES.cutoutA = PERSON('#f2f2f2', '#2b6fd8', '#d9a07c', '#1d1612');
SCENES.cutoutB = PERSON('#efe3cc', '', '#c98e6a', '#15100d');

SCENES.fiesta = () => {
  let s = '<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb0ee"/><stop offset=".6" stop-color="#cfe6f5"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#a)"/><path d="M0,560 L260,360 L520,520 L800,300 L1120,520 L1400,380 L1600,520 V760 H0Z" fill="#4f8f6a"/>';
  s += '<rect x="620" y="420" width="240" height="330" fill="#f1dca8"/><polygon points="620,420 740,320 860,420" fill="#b5452f"/><rect x="700" y="560" width="80" height="190" rx="40" fill="#5c4a3a"/><rect x="1000" y="470" width="300" height="280" fill="#d9a073"/><polygon points="980,470 1150,380 1320,470" fill="#9a4a2a"/>';
  s += '<rect y="740" width="1600" height="460" fill="#c9a06a"/>';
  for (let i = 0; i < 16; i++) s += '<polygon points="' + (60 + i * 100) + ',470 ' + (110 + i * 100) + ',470 ' + (85 + i * 100) + ',520" fill="' + ['#e8365d', '#f7c948', '#3f8b3a', '#2b6fd8'][i % 4] + '"/>';
  const cols = ['#e8365d', '#2b6fd8', '#f7c948', '#3f8b3a', '#8a3fc8', '#e8742a'];
  for (let i = 0; i < 9; i++) { const x = 140 + i * 165, y = 830 + (i % 3) * 40, c = cols[i % cols.length]; s += '<path d="M' + (x - 60) + ',' + (y + 250) + ' Q' + x + ',' + (y - 20) + ' ' + (x + 60) + ',' + (y + 250) + 'Z" fill="' + c + '"/><circle cx="' + x + '" cy="' + (y - 30) + '" r="42" fill="#d49a72"/><path d="M' + (x - 54) + ',' + (y - 40) + ' Q' + x + ',' + (y - 100) + ' ' + (x + 54) + ',' + (y - 40) + 'Z" fill="#2a2420"/><ellipse cx="' + x + '" cy="' + (y - 52) + '" rx="64" ry="12" fill="#c9a06a"/>'; }
  return wrapSvg(s);
};

SCENES.gpu = () => {
  let s = '<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa0a8"/><stop offset="1" stop-color="#4a4f57"/></linearGradient></defs><rect x="120" y="300" width="1360" height="520" rx="30" fill="#1c1f24"/><rect x="150" y="330" width="1300" height="460" rx="24" fill="url(#a)"/>';
  [[470, 560], [1130, 560]].forEach(([cx, cy]) => { s += '<circle cx="' + cx + '" cy="' + cy + '" r="205" fill="#15171b"/><circle cx="' + cx + '" cy="' + cy + '" r="185" fill="none" stroke="#cfd3d9" stroke-width="10"/>'; for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; s += '<path d="M' + cx + ',' + cy + ' Q' + (cx + Math.cos(a) * 150) + ',' + (cy + Math.sin(a) * 150) + ' ' + (cx + Math.cos(a + 0.5) * 175) + ',' + (cy + Math.sin(a + 0.5) * 175) + ' Q' + (cx + Math.cos(a + 0.2) * 90) + ',' + (cy + Math.sin(a + 0.2) * 90) + ' ' + cx + ',' + cy + 'Z" fill="#0c0d10"/>'; } s += '<circle cx="' + cx + '" cy="' + cy + '" r="46" fill="#2a2d33" stroke="#9aa0a8" stroke-width="4"/>'; });
  s += '<rect x="330" y="820" width="900" height="26" fill="#d9a521"/>';
  return wrapSvg(s);
};

SCENES.grupo = () => {
  let s = '';
  const fig = (x, y, k, suit, skin) => '<path d="M' + (x - 150 * k) + ',1200 Q' + (x - 130 * k) + ',' + (y + 230 * k) + ' ' + x + ',' + (y + 200 * k) + ' Q' + (x + 130 * k) + ',' + (y + 230 * k) + ' ' + (x + 150 * k) + ',1200Z" fill="' + suit + '"/><rect x="' + (x - 34 * k) + '" y="' + (y + 110 * k) + '" width="' + 68 * k + '" height="' + 110 * k + '" rx="' + 24 * k + '" fill="' + skin + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + 92 * k + '" ry="' + 112 * k + '" fill="' + skin + '"/><path d="M' + (x - 92 * k) + ',' + (y - 20 * k) + ' Q' + x + ',' + (y - 150 * k) + ' ' + (x + 92 * k) + ',' + (y - 20 * k) + ' Q' + x + ',' + (y - 80 * k) + ' ' + (x - 92 * k) + ',' + (y - 20 * k) + 'Z" fill="#241a14"/><circle cx="' + (x - 32 * k) + '" cy="' + (y + 6 * k) + '" r="' + 7 * k + '" fill="#241a14"/><circle cx="' + (x + 32 * k) + '" cy="' + (y + 6 * k) + '" r="' + 7 * k + '" fill="#241a14"/><path d="M' + (x - 36 * k) + ',' + (y + 52 * k) + ' Q' + x + ',' + (y + 84 * k) + ' ' + (x + 36 * k) + ',' + (y + 52 * k) + '" stroke="#8a4a3a" stroke-width="' + 8 * k + '" fill="none" stroke-linecap="round"/>';
  [[260, 330, .8], [540, 300, .8], [820, 320, .8], [1090, 340, .8], [400, 600, 1], [800, 590, 1], [1180, 610, 1]].forEach(([x, y, k], i) => { s += fig(x, y, k, i % 2 ? '#f1ece4' : '#fbfbf8', ['#d49a72', '#c98e6a', '#e0b08a'][i % 3]); });
  return wrapSvg(s);
};

const cache = {};
export function sampleUrl(id) {
  if (!id) return '';
  if (id.startsWith('data:') || id.startsWith('http')) return id;
  if (!SCENES[id]) return '';
  return (cache[id] ||= 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SCENES[id]()));
}
