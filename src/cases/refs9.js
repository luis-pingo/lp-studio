// Día del Padre · 10 réplicas agrupadas por estilo de las referencias (tres fotos azul, círculos, polaroids, naranja, gracias, crayón, superhéroe, cielo, dorado, acción).
import { doc } from '../engine/svg.js';
import { FX2, para, esc, paper, socials } from './refs6.js';
import { img, heart } from './refs8.js';
import { txt, fitW, lines, logoImg, grain, halo, bokeh, star5 } from './navidad.js';

const nth = (c, i) => { const a = [c.photo, ...(c.photos || [])].filter(Boolean); return a.length ? a[i % a.length] : ''; };
const slot = (c, i, x, y, w, h, label, col, extra = '') => { const src = nth(c, i); return src ? `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"${extra}/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/><circle cx="${x + w / 2}" cy="${y + h * 0.4}" r="${Math.min(w, h) * 0.13}" fill="#fff" opacity=".4"/><path d="M${x + w * 0.2} ${y + h} Q${x + w / 2} ${y + h * 0.5} ${x + w * 0.8} ${y + h}Z" fill="#fff" opacity=".35"/>${txt(label, x + w / 2, y + h * 0.62, { size: Math.min(w, h) * 0.07, w: 700, anchor: 'middle', op: 0.9 })}`; };
const sparkle = (x, y, r, col = '#f5d142', st = '#222') => `<path transform="translate(${x} ${y})" d="M0 ${-r} Q${r * 0.12} ${-r * 0.12} ${r} 0 Q${r * 0.12} ${r * 0.12} 0 ${r} Q${-r * 0.12} ${r * 0.12} ${-r} 0 Q${-r * 0.12} ${-r * 0.12} 0 ${-r}Z" fill="${col}" stroke="${st}" stroke-width="${r * 0.06}"/>`;
const mustache = (x, y, s, col = '#4a2a18') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-20 -22 -60 -24 -80 -4 C-70 6 -52 8 -40 2 C-26 10 -10 8 0 4 C10 8 26 10 40 2 C52 8 70 6 80 -4 C60 -24 20 -22 0 0Z" fill="${col}"/><path d="M-60 -8 q20 -8 40 2 M20 -6 q20 -10 40 -2" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"/></g>`;
const glasses = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#cfe9ee" fill-opacity=".7" stroke="#151515" stroke-width="8"><circle cx="-34" cy="0" r="26"/><circle cx="34" cy="0" r="26"/><path d="M-8 -4 q8 -8 16 0" fill="none"/><path d="M-60 -6 l-16 -8 M60 -6 l16 -8" fill="none"/></g>`;
const bowtie = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L-60 -30 Q-72 0 -60 30Z M0 0 L60 -30 Q72 0 60 30Z" fill="#1d1d1f"/><rect x="-14" y="-18" width="28" height="36" rx="8" fill="#2c2c30"/></g>`;
const balloonStar = (x, y, r, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><radialGradient id="bst${Math.round(x)}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#7fb4ff"/><stop offset=".5" stop-color="#2e6fe0"/><stop offset="1" stop-color="#0c2f8f"/></radialGradient><path d="${Array.from({ length: 10 }, (_, i) => { const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.55 : r; return (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ' ' + (rr * Math.sin(a)).toFixed(1); }).join(' ')}Z" fill="url(#bst${Math.round(x)})" stroke="#2e6fe0" stroke-width="${r * 0.12}" stroke-linejoin="round"/></g>`;
const sealRound = (x, y, r) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>${heart(x, y, r / 30, '#e5303a')}<path id="sr${Math.round(x)}" d="M${x - r * 0.78} ${y} a${r * 0.78} ${r * 0.78} 0 1 1 ${r * 1.56} 0 a${r * 0.78} ${r * 0.78} 0 1 1 ${-r * 1.56} 0" fill="none"/><text font-family="Archivo,sans-serif" font-weight="700" font-size="${r * 0.2}" fill="#555"><textPath href="#sr${Math.round(x)}">Te amo papá · Te amo papá · Te amo papá ·</textPath></text></g>`;
const polaroid = (x, y, w, h, rot, inner) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" filter="url(#r6sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#f5f0e6"/>${inner}</g>`;

/* 1 · Tres fotos arriba y texto sobre azul */
export const padTresFotos = {
  id: 'padTresFotos', name: 'Día del Padre · Tres fotos arriba y azul texturizado', desc: 'Marco celeste, tres fotos con borde blanco, franja diagonal, «FELIZ DÍA» celeste enorme, «Del padre» en serif blanco, saludo y cita.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#8cc4ff"/><rect x="${14 * m}" y="${14 * m}" width="${W - 28 * m}" height="${H - 28 * m}" rx="${20 * m}" fill="#1f5fd1"/><rect x="${14 * m}" y="${H * 0.46}" width="${W - 28 * m}" height="${H * 0.52}" fill="#1b55c0" opacity=".6"/>`;
    const pw = W * 0.3, gx = (W - 3 * pw) / 4;
    [0, 1, 2].forEach((i) => { const x = gx + i * (pw + gx * 0.85); s += `<g data-blk="photo${i}" filter="url(#r6sh)"><clipPath id="p1c${i}"><rect x="${x}" y="${H * 0.02}" width="${pw}" height="${H * 0.42}"/></clipPath><g clip-path="url(#p1c${i})">${slot(c, i, x, H * 0.02, pw, H * 0.42, 'Foto ' + (i + 1), ['#8a8f99', '#7b828f', '#9298a2'][i])}</g><rect x="${x}" y="${H * 0.02}" width="${pw}" height="${H * 0.42}" fill="none" stroke="#fff" stroke-width="${10 * m}"/></g>`; });
    s += `<path d="M${14 * m} ${H * 0.445} L${W - 14 * m} ${H * 0.415} L${W - 14 * m} ${H * 0.43} L${14 * m} ${H * 0.46}Z" fill="#fff"/>`;
    const a = String(k.badge || 'FELIZ DÍA'), b = String(k.title || 'Del padre');
    s += `<g data-blk="title" filter="url(#r6sh)">${txt(a, W * 0.5, H * 0.572, { size: fitW(a, 200 * m, W * 0.82, 900), w: 900, anchor: 'middle', fill: '#8fcaff' })}${txt(b, W * 0.5, H * 0.66, { size: fitW(b, 130 * m, W * 0.6, 900), fam: 'Playfair Display', w: 900, anchor: 'middle' })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Te saludamos con cariño en tu día. Que Dios te fortalezca, te conceda sabiduría y bendiga grandemente tu vida y tu hogar.', W * 0.08, H * 0.67, W * 0.84, H * 0.16, { max: 46 * m, min: 16, weight: 600, fill: '#fff', anchor: 'start', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="note">${txt(String(k.note || '(Proverbios 20:7)'), W * 0.5, H * 0.87, { size: 40 * m, w: 800, anchor: 'middle' })}</g><g data-blk="logo">${logoImg(c, W * 0.3, H * 0.9, W * 0.4, H * 0.07, 'xMidYMid', '#fff', 40 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.07));
  },
};

/* 2 · Círculos de foto con ola azul */
export const padCirculos = {
  id: 'padCirculos', name: 'Día del Padre · Tres fotos en círculo con ola azul', desc: 'Fondo claro con ola azul, logo cuadrado, pastilla con la fecha, título espaciado y tres fotos circulares con anillo gris. Pie con web y redes.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080, N = '#1f2f7a';
    let s = `<rect width="${W}" height="${H}" fill="#f1f2f5"/><path d="M${W} ${H * 0.35} L${W} ${H * 0.9} L${W * 0.25} ${H * 0.9} Q${W * 0.65} ${H * 0.82} ${W * 0.85} ${H * 0.55}Z" fill="${N}"/><path d="M0 ${H * 0.78} Q${W * 0.25} ${H * 0.72} ${W * 0.5} ${H * 0.88} L0 ${H * 0.9}Z" fill="#2b3a9a"/><rect y="${H * 0.905}" width="${W}" height="${6 * m}" fill="#e22b2b"/><rect y="${H * 0.912}" width="${W}" height="${H * 0.088}" fill="#fff"/>`;
    [[0.8, 0.19, 0.17, 0], [0.26, 0.66, 0.2, 1], [0.76, 0.72, 0.17, 2]].forEach(([cx, cy, r, i], j) => { s += `<g data-blk="photo${j}"><clipPath id="p2c${j}"><circle cx="${W * cx}" cy="${H * cy}" r="${W * r}"/></clipPath><g clip-path="url(#p2c${j})">${slot(c, i, W * (cx - r), H * cy - W * r, W * r * 2, W * r * 2, 'Foto ' + (i + 1), ['#c9a98f', '#d7b9a3', '#b9c3d6'][i])}</g><circle cx="${W * cx}" cy="${H * cy}" r="${W * r}" fill="none" stroke="#7b838f" stroke-width="${14 * m}"/></g>`; });
    s += `<g data-blk="logo"><rect x="${W * 0.05}" y="${H * 0.04}" width="${W * 0.16}" height="${W * 0.16}" fill="${N}"/>${logoImg(c, W * 0.06, H * 0.055, W * 0.14, W * 0.12, 'xMidYMid', '#fff', 30 * m)}</g>`;
    s += `<g data-blk="badge"><rect x="${W * 0.045}" y="${H * 0.215}" width="${W * 0.43}" height="${H * 0.055}" rx="${14 * m}" fill="${N}"/>${txt(String(k.badge || '3er domingo de junio'), W * 0.26, H * 0.2535, { size: fitW(k.badge || '3er domingo de junio', 38 * m, W * 0.38, 700), fam: 'Playfair Display', w: 700, anchor: 'middle' })}</g>`;
    s += `<g data-blk="title">${txt(String(k.title || 'DÍA DEL PADRE'), W * 0.05, H * 0.34, { size: fitW(k.title || 'DÍA DEL PADRE', 70 * m, W * 0.48, 900), w: 900, fill: N, ls: 6 * m })}</g>`;
    s += `<g data-blk="footer"><circle cx="${W * 0.06}" cy="${H * 0.955}" r="${22 * m}" fill="none" stroke="#223" stroke-width="${3 * m}"/>${txt(String(k.note || c.brand.name || 'www.tunegocio.com'), W * 0.1, H * 0.962, { size: 30 * m, fam: 'Playfair Display', w: 600, fill: N, it: true })}${socials(W * 0.72, H * 0.955, 22 * m, N)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 3 · Polaroids sobre azul con bigote, lentes y moño */
export const padPolaroid = {
  id: 'padPolaroid', name: 'Día del Padre · Polaroids en azul con bigote, lentes y moño', desc: 'Fondo azul brillante con globos de estrella, fotos tipo polaroid inclinadas, «Feliz» dorado, «Día del padre» blanco, mensaje y redes, con bigote, lentes y moño.', fonts: ['Lobster'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<radialGradient id="p3" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#1558e8"/><stop offset="1" stop-color="#062a8c"/></radialGradient><rect width="${W}" height="${H}" fill="url(#p3)"/>` + bokeh(W, H, 12, '#7fb4ff', 40 * m, 0.14);
    [[-0.02, 0.0, 0.36, 0.5, -8], [0.62, -0.03, 0.4, 0.46, 8], [-0.02, 0.52, 0.36, 0.46, 8], [0.66, 0.5, 0.4, 0.5, -8]].forEach(([a, b, w, h, r], i) => { const x = W * a, y = H * b, ww = W * w, hh = H * h; s += `<g data-blk="photo${i}">${polaroid(x, y, ww, hh, r, `<clipPath id="p3c${i}"><rect x="${x + ww * 0.05}" y="${y + hh * 0.05}" width="${ww * 0.9}" height="${hh * 0.9}" rx="6"/></clipPath><g clip-path="url(#p3c${i})">${slot(c, i, x + ww * 0.05, y + hh * 0.05, ww * 0.9, hh * 0.9, 'Foto ' + (i + 1), ['#7aa0d0', '#8a9ec0', '#96a8c8', '#7e96bd'][i])}</g>`)}</g>`; });
    s += `<g data-blk="logo"><ellipse cx="${W * 0.5}" cy="${H * 0.16}" rx="${W * 0.13}" ry="${H * 0.075}" fill="#fff"/>${logoImg(c, W * 0.38, H * 0.1, W * 0.24, H * 0.12, 'xMidYMid', '#223', 28 * m)}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'Feliz'), W * 0.5, H * 0.43, { size: 80 * m, fam: 'Lobster', w: 400, anchor: 'middle', fill: '#f0b43a' })}${lines(k.title || 'Día del\npadre').map((l, i) => txt(l, W * 0.5, H * (0.52 + i * 0.105), { size: fitW(l, 130 * m, W * 0.38, 900), w: 900, anchor: 'middle' })).join('')}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Gracias por tu amor, tu fuerza y tu ejemplo. Todo se lo debemos a ti, papá.', W * 0.31, H * 0.74, W * 0.38, H * 0.1, { max: 30 * m, min: 12, weight: 500, fill: '#bcd2ff', anchor: 'middle', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="deco">${balloonStar(W * 0.06, H * 0.9, 90 * m, -10)}${balloonStar(W * 0.95, H * 0.88, 80 * m, 20)}${mustache(W * 0.83, H * 0.6, 1.1 * m)}${glasses(W * 0.27, H * 0.04, 1.2 * m)}${bowtie(W * 0.5, H * 0.93, 1.3 * m)}${sealRound(W * 0.26, H * 0.55, 56 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.06));
  },
};

/* 4 · Naranja con foto y etiqueta de nombre */
export const padNaranja = {
  id: 'padNaranja', name: 'Día del Padre · Degradado naranja con foto y etiqueta de nombre', desc: 'Degradado naranja con rombos, logo blanco, mensaje de gracias, corte diagonal blanco, foto grande abajo y etiqueta roja con nombre y cargo.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="p4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8402a"/><stop offset=".6" stop-color="#f3891f"/><stop offset="1" stop-color="#f7ab1c"/></linearGradient><rect width="${W}" height="${H}" fill="url(#p4)"/><path d="M0 ${H * 0.58} L${W} ${H * 0.72} V${H} H0Z" fill="#f4f4f4"/>`;
    s += `<g data-blk="deco"><rect x="${W * 0.03}" y="${H * 0.03}" width="${100 * m}" height="${100 * m}" rx="${20 * m}" fill="#fff" opacity=".25" transform="rotate(45 ${W * 0.03 + 50 * m} ${H * 0.03 + 50 * m})"/><rect x="${W * 0.9}" y="${H * 0.03}" width="${90 * m}" height="${90 * m}" rx="${18 * m}" fill="none" stroke="#fff" stroke-width="${3 * m}" transform="rotate(45 ${W * 0.9 + 45 * m} ${H * 0.03 + 45 * m})"/></g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.32, H * 0.03, W * 0.36, H * 0.1, 'xMidYMid', '#fff', 46 * m)}</g>`;
    s += `<g data-blk="title">${para(k.title || 'Gracias por asumir la misión más importante de tu vida: ser papá.', W * 0.1, H * 0.17, W * 0.8, H * 0.16, { max: 50 * m, min: 18, weight: 800, fill: '#fff', anchor: 'middle', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="photo"><clipPath id="p4c"><path d="M${W * 0.12} ${H * 0.34} H${W * 0.95} V${H} H${W * 0.12}Z"/></clipPath><g clip-path="url(#p4c)">${slot(c, 0, W * 0.12, H * 0.34, W * 0.83, H * 0.66, 'Tu foto', '#e6c9a6')}</g></g>`;
    const nm = String(k.sideText || c.brand.name || 'Nombre Apellido');
    s += `<g data-blk="note"><rect x="${W * 0.48}" y="${H * 0.865}" width="${W * 0.44}" height="${H * 0.055}" rx="${14 * m}" fill="#e22b2b"/>${txt(nm, W * 0.7, H * 0.904, { size: fitW(nm, 40 * m, W * 0.4, 800), w: 800, anchor: 'middle' })}<rect x="${W * 0.48}" y="${H * 0.925}" width="${W * 0.28}" height="${H * 0.04}" rx="${10 * m}" fill="#f7a31c"/>${txt(String(k.note || 'Área / cargo'), W * 0.62, H * 0.954, { size: 26 * m, w: 500, anchor: 'middle' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 5 · «¡GRACIAS Papá!» en franja diagonal */
export const padGracias = {
  id: 'padGracias', name: 'Día del Padre · «¡GRACIAS Papá!» en franja diagonal', desc: 'Fondo claro con una gran franja diagonal en degradado rojo-naranja, logo arriba, «¡GRACIAS» gigante blanco, «Papá!» en cursiva y rombos decorativos.', fonts: ['Lobster'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="p5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e84028"/><stop offset=".6" stop-color="#f08a20"/><stop offset="1" stop-color="#f6a81c"/></linearGradient><rect width="${W}" height="${H}" fill="#f4f4f4"/><path d="M0 ${H * 0.18} L${W} ${H * 0.03} V${H * 0.77} L0 ${H * 0.91}Z" fill="url(#p5)"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.19, W * 0.4, H * 0.1, 'xMidYMid', '#fff', 46 * m)}</g>`;
    const a = String(k.title || '¡GRACIAS');
    s += `<g data-blk="title">${txt(a, W * 0.5, H * 0.5, { size: fitW(a, 190 * m, W * 0.72, 900), w: 900, anchor: 'middle' })}${txt(String(k.badge || 'Papá!'), W * 0.5, H * 0.65, { size: 190 * m, fam: 'Lobster', w: 400, anchor: 'middle' })}<path d="M${W * 0.37} ${H * 0.73} Q${W * 0.52} ${H * 0.69} ${W * 0.66} ${H * 0.72} Q${W * 0.5} ${H * 0.715} ${W * 0.37} ${H * 0.73}Z" fill="#c4202a"/></g>`;
    s += `<g data-blk="deco">${[[0.8, 0.92, 110, 0.3], [0.88, 0.96, 120, 0.2]].map(([a2, b2, r, o]) => `<rect x="${W * a2}" y="${H * b2}" width="${r * m}" height="${r * m}" rx="${14 * m}" fill="#f0a39a" opacity="${o}" transform="rotate(45 ${W * a2 + r * m / 2} ${H * b2 + r * m / 2})"/>`).join('')}<rect x="${W * 0.78}" y="${H * 0.86}" width="${100 * m}" height="${100 * m}" rx="${14 * m}" fill="none" stroke="#e8602a" stroke-width="${3 * m}" transform="rotate(45 ${W * 0.78 + 50 * m} ${H * 0.86 + 50 * m})"/></g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 6 · Crayón sobre celeste con foto */
export const padCrayon = {
  id: 'padCrayon', name: 'Día del Padre · Letras de crayón sobre celeste con foto', desc: 'Papel celeste acuarelado, «¡FELIZ DÍA DEL» negro condensado, «PADRE!» en crayón azul con borde claro, estrella garabateada y foto abajo.', fonts: ['Anton', 'Permanent Marker'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="p6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7cdf3"/><stop offset="1" stop-color="#c9dcf4"/></linearGradient><rect width="${W}" height="${H}" fill="url(#p6)"/><g filter="url(#nvB24)" opacity=".55"><ellipse cx="${W * 0.3}" cy="${H * 0.3}" rx="${W * 0.3}" ry="${H * 0.1}" fill="#fff"/><ellipse cx="${W * 0.8}" cy="${H * 0.55}" rx="${W * 0.25}" ry="${H * 0.1}" fill="#8cb8ec"/></g><path d="M0 ${H * 0.85} Q${W * 0.3} ${H * 0.8} ${W} ${H * 0.84} V${H} H0Z" fill="#c4d6f3"/>`;
    s += `<g data-blk="logo"><rect x="${W * 0.38}" y="${H * 0.04}" width="${W * 0.24}" height="${H * 0.07}" rx="${24 * m}" fill="#fff"/>${logoImg(c, W * 0.4, H * 0.045, W * 0.2, H * 0.06, 'xMidYMid', '#333', 26 * m)}</g>`;
    const t = String(k.badge || '¡FELIZ DÍA DEL'), p = String(k.title || 'PADRE!');
    s += `<g data-blk="title">${txt(t, W * 0.5, H * 0.255, { size: fitW(t, 120 * m, W * 0.7, 400), fam: 'Anton', w: 400, anchor: 'middle', fill: '#111' })}<rect x="${W * 0.1}" y="${H * 0.28}" width="${W * 0.8}" height="${H * 0.18}" rx="${28 * m}" fill="#d3e3f8" transform="rotate(-1 ${W / 2} ${H * 0.37})"/>${txt(p, W * 0.5, H * 0.43, { size: fitW(p, 260 * m, W * 0.78, 400), fam: 'Permanent Marker', w: 400, anchor: 'middle', fill: '#1f74d0' })}</g>`;
    s += `<g data-blk="photo"><clipPath id="p6c"><rect x="${W * 0.1}" y="${H * 0.5}" width="${W * 0.8}" height="${H * 0.5}"/></clipPath><g clip-path="url(#p6c)">${slot(c, 0, W * 0.1, H * 0.5, W * 0.8, H * 0.5, 'Tu foto con papá', '#d2b39a')}</g></g>`;
    s += `<g data-blk="deco">${star5(W * 0.89, H * 0.62, 58 * m, 'none')}<path d="M${W * 0.82} ${H * 0.63} l${70 * m} ${-40 * m} l${-20 * m} ${70 * m}z" fill="#2c72c8" opacity=".8"/>${sparkle(W * 0.15, H * 0.215, 22 * m, '#2c72c8', '#2c72c8')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 7 · Papá superhéroe ilustrado */
export const padSuper = {
  id: 'padSuper', name: 'Día del Padre · Papá superhéroe ilustrado sobre granate', desc: 'Fondo granate arrugado con estrellas, logo arriba, «FELIZ DÍA» fino, «PAPÁ» enorme con serif, frase manuscrita con flecha y papá con capa cargando a su hijo.', fonts: ['Caveat', 'Merriweather'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#5a0a18"/><rect width="${W}" height="${H}" fill="#fff" filter="url(#r6cr)" opacity=".22" style="mix-blend-mode:multiply"/>`;
    s += `<g data-blk="logo"><rect x="${W * 0.38}" y="${H * 0.015}" width="${W * 0.24}" height="${H * 0.115}" fill="#e22" stroke="#222" stroke-width="${6 * m}"/>${logoImg(c, W * 0.4, H * 0.025, W * 0.2, H * 0.095, 'xMidYMid', '#fff', 30 * m)}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'FELIZ DÍA'), W * 0.5, H * 0.19, { size: 60 * m, w: 300, anchor: 'middle', ls: 4 * m })}${txt(String(k.title || 'PAPÁ'), W * 0.5, H * 0.375, { size: fitW(k.title || 'PAPÁ', 290 * m, W * 0.78, 900), fam: 'Merriweather', w: 900, anchor: 'middle' })}${txt(String(k.body || 'Gracias por ser un gran ejemplo'), W * 0.5, H * 0.465, { size: fitW(k.body || 'Gracias por ser un gran ejemplo', 70 * m, W * 0.7, 700), fam: 'Caveat', w: 700, anchor: 'middle' })}</g>`;
    const bx = W * 0.5, by = H * 0.52;
    s += `<g data-blk="deco">${sparkle(W * 0.1, H * 0.06, 34 * m)}${sparkle(W * 0.05, H * 0.11, 18 * m)}${sparkle(W * 0.83, H * 0.78, 40 * m)}${sparkle(W * 0.73, H * 0.87, 28 * m)}${sparkle(W * 0.93, H * 0.9, 32 * m)}<g stroke="#f5d142" stroke-width="${10 * m}" stroke-linecap="round">${[[0.43, 0.58, 0.45, 0.64], [0.5, 0.58, 0.53, 0.65], [0.57, 0.6, 0.62, 0.66], [0.62, 0.66, 0.7, 0.7]].map(([a, b2, c2, d]) => `<line x1="${W * a}" y1="${H * b2}" x2="${W * c2}" y2="${H * d}"/>`).join('')}</g><path d="M${W * 0.79} ${H * 0.5} q${40 * m} ${60 * m} ${-20 * m} ${130 * m}" stroke="#fff" stroke-width="${3 * m}" stroke-dasharray="${10 * m} ${9 * m}" fill="none"/></g>`;
    s += `<g data-blk="photo"><path d="M${W * 0.0} ${H * 0.9} Q${W * 0.15} ${H * 0.72} ${W * 0.36} ${H * 0.66} L${W * 0.5} ${H * 0.7} Q${W * 0.75} ${H * 0.95} ${W} ${H * 0.88} V${H} H${W * 0.3} Q${W * 0.1} ${H * 0.98} 0 ${H * 0.9}Z" fill="#d93a2c"/><path d="M${W * 0.2} ${H * 0.68} Q${W * 0.35} ${H * 0.62} ${W * 0.5} ${H * 0.66} Q${W * 0.6} ${H * 0.8} ${W * 0.58} ${H} H${W * 0.15} Q${W * 0.1} ${H * 0.82} ${W * 0.2} ${H * 0.68}Z" fill="#f2f2f2"/><ellipse cx="${W * 0.36}" cy="${H * 0.6}" rx="${W * 0.08}" ry="${H * 0.075}" fill="#f6c9a2"/><path d="M${W * 0.27} ${H * 0.57} Q${W * 0.36} ${H * 0.5} ${W * 0.45} ${H * 0.57} L${W * 0.44} ${H * 0.55} Q${W * 0.36} ${H * 0.51} ${W * 0.28} ${H * 0.55}Z" fill="#4a2c20"/><ellipse cx="${W * 0.22}" cy="${H * 0.67}" rx="${W * 0.065}" ry="${H * 0.055}" fill="#f6c9a2"/><path d="M${W * 0.17} ${H * 0.62} Q${W * 0.22} ${H * 0.58} ${W * 0.27} ${H * 0.62}Z" fill="#5a3a2a"/><rect x="${W * 0.13}" y="${H * 0.72}" width="${W * 0.14}" height="${H * 0.14}" rx="${20 * m}" fill="#4aa0e0"/><rect x="${W * 0.22}" y="${H * 0.94}" width="${W * 0.34}" height="${H * 0.06}" fill="#2f5f86"/></g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 8 · Cielo con marco luminoso «Querido papá» */
export const padCielo = {
  id: 'padCielo', name: 'Día del Padre · Cielo con nubes y marco «Querido papá»', desc: 'Celeste con nubes difuminadas, marco luminoso azul con «QUERIDO PAPÁ», corazones dorados y plateados, tu foto grupal con degradado, saludo y cita en caja azul.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<radialGradient id="p8" cx=".5" cy=".35" r=".9"><stop offset="0" stop-color="#18c6ff"/><stop offset="1" stop-color="#0b8fe0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#p8)"/>`;
    [[0.9, 0.08, 150, 40], [0.08, 0.3, 130, 34], [0.97, 0.7, 100, 28]].forEach(([a, b, rx, ry]) => (s += `<g filter="url(#nvB4)" fill="#fff"><ellipse cx="${W * a}" cy="${H * b}" rx="${rx * m}" ry="${ry * m}"/><ellipse cx="${W * a - rx * 0.3 * m}" cy="${H * b - ry * 0.5 * m}" rx="${rx * 0.6 * m}" ry="${ry * 0.9 * m}"/></g>`));
    s += `<g data-blk="logo"><path d="M${W * 0.04} -4 H${W * 0.23} V${H * 0.16} Q${W * 0.23} ${H * 0.2} ${W * 0.135} ${H * 0.2} Q${W * 0.04} ${H * 0.2} ${W * 0.04} ${H * 0.16}Z" fill="#fff" filter="url(#r6sh)"/>${logoImg(c, W * 0.06, H * 0.03, W * 0.15, H * 0.13, 'xMidYMid', '#223', 24 * m)}</g>`;
    s += `<g data-blk="deco"><rect x="${W * 0.27}" y="${H * 0.03}" width="${W * 0.46}" height="${H * 0.2}" rx="${70 * m}" fill="#1b57c4" stroke="#f0c14a" stroke-width="${6 * m}"/><rect x="${W * 0.285}" y="${H * 0.045}" width="${W * 0.43}" height="${H * 0.17}" rx="${60 * m}" fill="none" stroke="#9fd2ff" stroke-width="${6 * m}" stroke-dasharray="${2 * m} ${22 * m}" stroke-linecap="round"/>${heart(W * 0.27, H * 0.12, 2.6 * m, '#d8dbe3')}${heart(W * 0.73, H * 0.12, 2.6 * m, '#d8dbe3')}${heart(W * 0.3, H * 0.215, 1.6 * m, '#f5c242')}${heart(W * 0.7, H * 0.215, 1.6 * m, '#f5c242')}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'QUERIDO'), W * 0.5, H * 0.11, { size: 68 * m, w: 900, anchor: 'middle', fill: '#ffe21a' })}${txt(String(k.title || 'PAPÁ'), W * 0.5, H * 0.19, { size: 120 * m, w: 900, anchor: 'middle' })}</g>`;
    s += `<g data-blk="badge"><rect x="${W * 0.36}" y="${H * 0.265}" width="${W * 0.28}" height="${H * 0.04}" rx="${18 * m}" fill="#2fd0ff"/>${txt(String(k.sideText || c.brand.name || 'TU MARCA').toUpperCase(), W * 0.5, H * 0.294, { size: fitW(String(k.sideText || c.brand.name || 'TU MARCA').toUpperCase(), 30 * m, W * 0.24, 900), w: 900, anchor: 'middle' })}</g>`;
    s += `<mask id="p8m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><linearGradient id="p8g" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset=".86" stop-color="#000"/></linearGradient><rect width="${W}" height="${H}" fill="url(#p8g)"/></mask><g data-blk="photo" mask="url(#p8m)">${slot(c, 0, W * 0.12, H * 0.33, W * 0.76, H * 0.5, 'Tu foto grupal', '#5f9fd0')}</g>`;
    s += `<g data-blk="note">${txt('¡FELIZ DÍA PAPÁ!', W * 0.5, H * 0.855, { size: fitW('¡FELIZ DÍA PAPÁ!', 80 * m, W * 0.7, 900), w: 900, anchor: 'middle' })}<rect x="${W * 0.16}" y="${H * 0.885}" width="${W * 0.68}" height="${H * 0.1}" rx="${34 * m}" fill="#0a5f9a" opacity=".8"/></g><g data-blk="body">${para(k.body || '“Entre cuadernos, enseñanzas y abrazos, un papá construye sueños, inspira generaciones y deja valores que duran para siempre.”', W * 0.19, H * 0.895, W * 0.62, H * 0.085, { max: 28 * m, min: 12, weight: 500, fill: '#fff', anchor: 'start', lh: 1.15 }).svg}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 9 · Panel dorado con persona y pastilla de fecha */
export const padDorado = {
  id: 'padDorado', name: 'Día del Padre · Fondo dorado desenfocado con panel y foto', desc: 'Fondo dorado difuminado, pastilla con la fecha, «¡Feliz Día del Padre!» grande, panel dorado con texto e íconos, foto de la persona a la derecha y caja blanca de gracias.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080, G = '#b8902f';
    let s = `<rect width="${W}" height="${H}" fill="#c4a04a"/><g filter="url(#nvB24)"><ellipse cx="${W * 0.5}" cy="${H * 0.5}" rx="${W * 0.5}" ry="${H * 0.35}" fill="#d9b85e" opacity=".7"/><rect x="${W * 0.55}" y="${H * 0.1}" width="${W * 0.4}" height="${H * 0.8}" fill="#a07a20" opacity=".4"/></g>`;
    s += `<g data-blk="photo"><clipPath id="p9c"><path d="M${W * 0.46} ${H * 0.5} Q${W * 0.5} ${H * 0.2} ${W * 0.76} ${H * 0.17} Q${W} ${H * 0.2} ${W} ${H * 0.4} V${H * 0.88} H${W * 0.46}Z"/></clipPath><g clip-path="url(#p9c)">${slot(c, 0, W * 0.42, H * 0.15, W * 0.58, H * 0.73, 'Tu foto', '#dcc795')}</g></g>`;
    s += `<g data-blk="badge"><rect x="${W * 0.17}" y="${H * 0.055}" width="${W * 0.64}" height="${H * 0.065}" rx="${14 * m}" fill="#fff" stroke="#222" stroke-width="${3 * m}"/><circle cx="${W * 0.17}" cy="${H * 0.0875}" r="${W * 0.06}" fill="#fff" stroke="#222" stroke-width="${5 * m}"/><rect x="${W * 0.145}" y="${H * 0.07}" width="${W * 0.05}" height="${H * 0.04}" rx="${5 * m}" fill="none" stroke="#333" stroke-width="${4 * m}"/>${txt(String(k.badge || '3er domingo de junio'), W * 0.5, H * 0.1, { size: fitW(k.badge || '3er domingo de junio', 40 * m, W * 0.48, 700), w: 700, anchor: 'middle', fill: G })}</g>`;
    s += `<g data-blk="title">${lines(k.title || '¡Feliz Día\ndel Padre!').map((l, i) => txt(l, W * 0.08, H * (0.215 + i * 0.075), { size: fitW(l, 100 * m, W * 0.62, 800), w: 800 })).join('')}</g>`;
    s += `<rect x="${W * 0.08}" y="${H * 0.405}" width="${W * 0.43}" height="${11 * m}" fill="#333"/><path d="M${W * 0.1} ${H * 0.425} H${W * 0.49} V${H * 0.72} Q${W * 0.49} ${H * 0.78} ${W * 0.43} ${H * 0.78} H${W * 0.16} Q${W * 0.1} ${H * 0.78} ${W * 0.1} ${H * 0.72}Z" fill="${G}" stroke="#f3e2b4" stroke-width="${4 * m}"/>`;
    s += `<g data-blk="body">${para(k.body || 'Reconocemos a quienes con dedicación y ejemplo inspiran dentro y fuera del trabajo.', W * 0.13, H * 0.445, W * 0.33, H * 0.17, { max: 36 * m, min: 14, weight: 600, fill: '#fff', anchor: 'start', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="deco">${[0.16, 0.26, 0.36].map((x, i) => `<circle cx="${W * x + 30 * m}" cy="${H * 0.72}" r="${30 * m}" fill="none" stroke="#fff" stroke-width="${3 * m}"/>${i === 0 ? star5(W * x + 30 * m, H * 0.72, 18 * m, '#fff') : i === 1 ? `<circle cx="${W * x + 30 * m}" cy="${H * 0.715}" r="${10 * m}" fill="#fff"/><path d="M${W * x + 12 * m} ${H * 0.735} q${18 * m} ${-14 * m} ${36 * m} 0" fill="#fff"/>` : heart(W * x + 30 * m, H * 0.72, 0.9 * m, '#fff')}`).join('')}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.11}" y="${H * 0.835}" width="${W * 0.8}" height="${H * 0.115}" rx="${34 * m}" fill="#fff" stroke="${G}" stroke-width="${5 * m}"/>${lines(k.note || '¡Gracias por su entrega y\ncompromiso constante!').map((l, i) => txt(l, W * 0.51, H * (0.88 + i * 0.045), { size: fitW(l, 44 * m, W * 0.7, 700), w: 700, anchor: 'middle', fill: G })).join('')}</g><g data-blk="logo">${logoImg(c, W * 0.9, H * 0.93, W * 0.08, H * 0.06, 'xMaxYMid', '#fff', 20 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 10 · Foto con diagonal blanca y título rojo inclinado */
export const padAccion = {
  id: 'padAccion', name: 'Día del Padre · Foto con diagonal y título rojo inclinado', desc: 'Foto a la izquierda cortada en diagonal, panel blanco a la derecha con título rojo inclinado, línea, frase en cursiva, franja roja inferior y logos.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080, R = '#d6101e';
    let s = `<rect width="${W}" height="${H}" fill="#f4f4f4"/><clipPath id="p10c"><path d="M0 0 H${W * 0.72} L${W * 0.5} ${H * 0.9} H0Z"/></clipPath><g data-blk="photo" clip-path="url(#p10c)">${slot(c, 0, 0, 0, W * 0.75, H * 0.95, 'Tu foto', '#9fb7d0')}</g><path d="M0 ${H * 0.93} L${W * 0.5} ${H * 0.8} L${W} ${H * 0.9} V${H} H0Z" fill="${R}"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.6, H * 0.05, W * 0.36, H * 0.09, 'xMaxYMid', '#111', 40 * m)}</g>`;
    s += `<g data-blk="title" transform="skewX(-8)">${lines(k.title || 'FELIZ DÍA\nDEL PADRE').map((l, i) => txt(l, W * 0.71 + 50 * m, H * (0.37 + i * 0.1), { size: fitW(l, 110 * m, W * 0.38, 900), w: 900, fill: R })).join('')}</g><rect x="${W * 0.56}" y="${H * 0.575}" width="${W * 0.38}" height="${3 * m}" fill="${R}"/>`;
    s += `<g data-blk="body">${para(k.body || 'Tu ejemplo de trabajo, tu amor incondicional y tu fortaleza son la base de nuestros sueños.', W * 0.57, H * 0.595, W * 0.38, H * 0.2, { max: 34 * m, min: 14, weight: 600, fill: '#222', anchor: 'start', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="note">${txt(String(k.note || c.brand.name || 'Tu marca'), W * 0.72, H * 0.965, { size: fitW(String(k.note || c.brand.name || 'Tu marca'), 46 * m, W * 0.4, 900), w: 900, anchor: 'middle', it: true })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};
