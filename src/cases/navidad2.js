// Familia Navidad (2/2). Ver navidad.js para los motivos y filtros compartidos.
import { doc } from '../engine/svg.js';
import { richPara, photoFrame } from '../engine/parts.js';
import { measure } from '../engine/util.js';
import { FX, txt, fitW, lines, logoImg, snowflake, star5, ball, drop, tree, fir, gift, holly, glitter, bokeh, hills, santaHat, grain, halo, fadeMask, rnd } from './navidad.js';

const para = (t, x, y, w, h, o) => richPara(String(t || ''), x, y, w, h, o);
const pin = (x, y, s, col = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-12 -16 -14 -30 -14 -34 A14 14 0 1 1 14 -34 C14 -30 12 -16 0 0Z" fill="${col}"/><circle cx="0" cy="-34" r="5.5" fill="#0d4a31"/></g>`;

/* ───────────── 6 · Recomendaciones / info con ramas y bolas doradas ───────────── */
export const navInfo = {
  id: 'navInfo', name: 'Navidad · Recomendaciones con ramas y rótulo con borde blanco', desc: 'Fondo crema con brillos, ramas y bolas doradas. Título tipo sello con borde blanco, caja de datos y lista con separadores.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 2100; let s = `<radialGradient id="ni1" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#fffaf4"/><stop offset="1" stop-color="#f1e4d6"/></radialGradient><rect width="${W}" height="${H}" fill="url(#ni1)"/>` + halo(W * 0.5, H * 0.3, W * 0.28, '#fff', 0.9) + bokeh(W, H, 22, '#e8c36a', 26 * m * 2, 0.35);
    s += '<g data-blk="deco">' + fir(-W * 0.02, H * 0.0, 760 * m, 28, '#4f8a2c', 14) + fir(-W * 0.02, H * 0.05, 560 * m, 50, '#6a9a3a', 12) + fir(W * 1.02, H * 0.0, 760 * m, 152, '#4f8a2c', 14) + fir(W * 1.02, H * 0.05, 560 * m, 130, '#6a9a3a', 12) + ball(W * 0.08, H * 0.07, 54 * m, '#d4aa4a', 0) + ball(W * 0.29, H * 0.065, 38 * m, '#d4aa4a', 0) + ball(W * 0.71, H * 0.12, 44 * m, '#d4aa4a', 0) + ball(W * 0.92, H * 0.065, 46 * m, '#d4aa4a', 0) + [[0.06, 0.48], [0.97, 0.33], [0.36, 0.95]].map(([a, b]) => snowflake(W * a, H * b, 40 * m, '#d6b25a', 3 * m, 0.8)).join('') + '</g>';
    const stk = (t, x, y, sz, col, w2 = 800, sw = 22) => `<text x="${x}" y="${y}" font-family="Archivo,sans-serif" font-weight="${w2}" font-size="${sz}" text-anchor="middle" stroke="#fff" stroke-width="${sw * m}" stroke-linejoin="round" fill="#fff">${t}</text><text x="${x}" y="${y}" font-family="Archivo,sans-serif" font-weight="${w2}" font-size="${sz}" text-anchor="middle" fill="${col}">${t}</text>`;
    const t = lines(k.title || 'Recomendaciones\npara esta');
    s += `<g data-blk="title" filter="url(#nvSh)">` + t.map((l, i) => stk(l.replace(/&/g, '&amp;'), W * 0.5 - 60 * m, H * 0.155 + i * H * 0.085, fitW(l, Math.min(150 * m, H * 0.1), W * 0.6, 700), '#555a5e', 700)).join('');
    const big = String(k.badge || 'Navidad'), bsz = Math.min(fitW(big, 330 * m, W * 0.5, 900), H * 0.27); s += `<text x="${W * 0.5}" y="${H * 0.455}" font-family="'Playfair Display',serif" font-weight="900" font-size="${bsz}" text-anchor="middle" stroke="#fff" stroke-width="${26 * m}" stroke-linejoin="round" fill="#fff">${big}</text><text x="${W * 0.5}" y="${H * 0.455}" font-family="'Playfair Display',serif" font-weight="900" font-size="${bsz}" text-anchor="middle" fill="#e30613">${big}</text>`;
    s += stk(String(k.sideText || 'segura y con propósito'), W * 0.6, H * 0.53, 80 * m, '#f3a72b', 800, 16) + stk(String(k.big || 'en tu marca'), W * 0.66, H * 0.61, 110 * m, '#4ba53a', 900, 18) + '</g>';
    const lx = W * 0.115, ly = H * 0.69, lw = W * 0.38;
    s += `<g data-blk="note"><path d="M${lx} ${ly} h${lw} v${H * 0.04} h${-lw}z" fill="#55a638"/>` + txt(String(k.note || 'MEDIDAS PERMITIDAS'), lx + lw / 2, ly + H * 0.028, { size: 48 * m, w: 800, anchor: 'middle' }) + '</g>';
    const cols = lines(k.points && k.points.length ? k.points.slice(0, 2).join('\n') : '45 cm|Mayor afluencia\n62 cm|Menor afluencia');
    s += '<g data-blk="cols">' + cols.map((l, i) => { const [a, b2] = l.split('|'), cx = lx + lw * (0.25 + i * 0.5); return `<rect x="${cx - 120 * m}" y="${ly + H * 0.06}" width="${240 * m}" height="${230 * m}" rx="${28 * m}" fill="#55a638" opacity=".14"/>` + txt(a, cx, ly + H * 0.06 + 140 * m, { size: 90 * m, w: 900, fill: '#55a638', anchor: 'middle' }) + txt((b2 || '').toUpperCase(), cx, ly + H * 0.06 + 200 * m, { size: 32 * m, w: 800, fill: '#55a638', anchor: 'middle' }); }).join('') + '</g>';
    const rows = lines(k.body || 'Prohibido objetos inflamables y punzocortantes.\nLleva siempre a los niños de la mano.\nPasa la tarjeta solo una vez.'), rx = W * 0.56;
    s += '<g data-blk="body">' + rows.slice(0, 3).map((r, i) => { const y = H * 0.665 + i * H * 0.1; return `<circle cx="${rx + 50 * m}" cy="${y + 50 * m}" r="${42 * m}" fill="#55a638" opacity=".9"/><path d="M${rx + 32 * m} ${y + 52 * m} l${12 * m} ${12 * m} l${22 * m} ${-26 * m}" stroke="#fff" stroke-width="${8 * m}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + para(r, rx + 120 * m, y + 6 * m, W * 0.32, H * 0.09, { max: 46 * m, min: 14, weight: 600, fill: '#4a4f52', acc: '#e30613', accWeight: 800, lh: 1.12 }).svg + (i < 2 ? `<line x1="${rx}" y1="${y + H * 0.088}" x2="${W * 0.92}" y2="${y + H * 0.088}" stroke="#f3a72b" stroke-width="${3 * m}"/>` : ''); }).join('') + '</g>';
    s += `<g data-blk="logo">${logoImg(c, W * 0.38, H * 0.93, W * 0.24, H * 0.05, 'xMidYMid', '#55a638', 40 * m)}</g>` + grain(W, H, 0.07);
    return doc(c, FX, s);
  },
};

/* ───────────── 7 · Ruta navideña (cartel de evento) ───────────── */
export const navRuta = {
  id: 'navRuta', name: 'Navidad · Evento con guirnalda, cinta y cápsula naranja', desc: 'Verde con luces desenfocadas, estrellas, título en cursiva, cinta del año, cápsula naranja con lista y fecha con ubicación.', fonts: ['Lobster', 'Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 700; let s = `<radialGradient id="nu1" cx=".3" cy=".25" r="1"><stop offset="0" stop-color="#1c6a49"/><stop offset="1" stop-color="#0a3a28"/></radialGradient><rect width="${W}" height="${H}" fill="url(#nu1)"/>` + bokeh(W, H * 0.7, 18, '#ffd88a', 34 * m, 0.22);
    const arc = (y0, a) => { let p = `M-10 ${y0}`; for (let i = 1; i <= 10; i++) p += ` Q${(W / 10) * (i - 0.5)} ${y0 + a} ${(W / 10) * i + (i === 10 ? 10 : 0)} ${y0}`; return p; };
    s += `<g data-blk="deco"><path d="${arc(H * 0.02, 26 * m)}" stroke="#d6b25a" stroke-width="${3 * m}" fill="none"/><path d="${arc(H * 0.06, 34 * m)}" stroke="#d6b25a" stroke-width="${3 * m}" fill="none" opacity=".7"/>` + Array.from({ length: 22 }, (_, i) => { const x = (W / 22) * i + 14 * m, y = H * 0.02 + 18 * m * Math.sin((i / 22) * Math.PI * 5), col = ['#ff5a4a', '#ffd04a', '#7be26b', '#4ab8ff'][i % 4]; return `<circle cx="${x}" cy="${y + 14 * m}" r="${11 * m}" fill="${col}" opacity=".9" filter="url(#nvB4)"/><circle cx="${x}" cy="${y + 14 * m}" r="${5 * m}" fill="#fff" opacity=".9"/>`; }).join('') + [[0.88, 0.17, 30], [0.5, 0.09, 24], [0.72, 0.3, 20], [0.07, 0.34, 26], [0.94, 0.4, 22], [0.62, 0.55, 18]].map(([a, b2, r]) => star5(W * a, H * b2, r * m, '#ffd34a')).join('') + '</g>';
    s += `<g data-blk="logo"><circle cx="${W * 0.09}" cy="${H * 0.09}" r="${34 * m}" fill="#fff"/>${logoImg(c, W * 0.09 - 26 * m, H * 0.09 - 22 * m, 52 * m, 44 * m, 'xMidYMid', '#0a3a28', 12 * m)}</g>`;
    s += `<g data-blk="badge">${txt(String(k.badge || 'II'), W * 0.34, H * 0.155, { size: 74 * m, fam: 'Lobster', w: 400 })}${txt(String(k.sideText || 'Ruta'), W * 0.43, H * 0.155, { size: 74 * m, fam: 'Lobster', w: 400 })}</g>`;
    s += `<g data-blk="title">${txt(String(k.title || 'Navideña'), W * 0.5, H * 0.24, { size: fitW(String(k.title || 'Navideña'), 120 * m, W * 0.7, 400), fam: 'Dancing Script', w: 700, anchor: 'middle' })}</g>`;
    const yr = String(k.big || '2025'), rw = 190 * m; s += `<g data-blk="big"><path d="M${W / 2 - rw / 2 - 24 * m} ${H * 0.27} l${28 * m} ${15 * m} l${-28 * m} ${15 * m} l${14 * m} ${-15 * m}z" fill="#c97a10"/><path d="M${W / 2 + rw / 2 + 24 * m} ${H * 0.27} l${-28 * m} ${15 * m} l${28 * m} ${15 * m} l${-14 * m} ${-15 * m}z" fill="#c97a10"/><rect x="${W / 2 - rw / 2}" y="${H * 0.262}" width="${rw}" height="${H * 0.05}" rx="4" fill="#f2a22a"/>${txt(yr, W / 2, H * 0.3, { size: 34 * m, fam: 'Dancing Script', w: 700, anchor: 'middle', fill: '#fff' })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Te invitamos a vivir la magia de nuestra Ruta Navideña por todo tu barrio', W * 0.1, H * 0.345, W * 0.8, H * 0.1, { max: 22 * m, min: 12, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.15 }).svg}</g>`;
    const pl = lines(k.note || 'Regalos | Canastas | Panetones |\nDisfraces | Sorpresas'); s += `<g data-blk="note"><rect x="${W * 0.1}" y="${H * 0.45}" width="${W * 0.8}" height="${H * 0.08}" rx="${20 * m}" fill="#f2a22a"/>` + pl.map((l, i) => txt(l, W / 2, H * 0.478 + i * 26 * m, { size: 22 * m, w: 700, anchor: 'middle' })).join('') + '</g>';
    const dt = String(k.sideText2 || (k.points && k.points[0]) || '23 DE DIC.|05:30 P.M').split('|');
    s += `<g data-blk="date">${txt(dt[0] || '', W * 0.1, H * 0.6, { size: 62 * m, fam: 'Lobster', w: 400 })}<line x1="${W * 0.5}" y1="${H * 0.565}" x2="${W * 0.5}" y2="${H * 0.61}" stroke="#fff" stroke-opacity=".7"/>${txt(dt[1] || '', W * 0.53, H * 0.6, { size: 34 * m, w: 800 })}${pin(W * 0.1, H * 0.665, 1.0 * m)}${para((k.points && k.points[1]) || 'Iniciamos desde la plaza y culminamos en el mercado central', W * 0.15, H * 0.64, W * 0.7, H * 0.06, { max: 20 * m, min: 11, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, lh: 1.15 }).svg}</g>`;
    s += '<g data-blk="scene">' + hills(W, H * 0.82, H, '#0f5a3e', 40 * m) + tree(W * 0.12, H * 1.0, W * 0.2, H * 0.26, '#14764a', '#fff') + gift(W * 0.02, H * 0.9, 90 * m, 70 * m, '#f2a22a', '#c8202c') + gift(W * 0.17, H * 0.93, 70 * m, 60 * m, '#c8202c', '#ffd24a') + `<g stroke="#fff" stroke-width="${9 * m}" fill="none" stroke-linecap="round"><path d="M${W * 0.9} ${H * 0.73} V${H * 0.62} a${18 * m} ${18 * m} 0 0 1 ${36 * m} 0"/></g>` + '</g>';
    return doc(c, FX, s + grain(W, H, 0.1));
  },
};

/* ───────────── 8 · Feliz Navidad sobre foto ───────────── */
export const navFelizFoto = {
  id: 'navFelizFoto', name: 'Navidad · Feliz Navidad sobre foto con velo oscuro', desc: 'Foto a sangre con velo verde oscuro, bolas y copo, Feliz Navidad en cursiva con borde blanco, frase con esquinas y placa de marca.', fonts: ['Lobster'],
  render(c) {
    const { W, H, k } = c, m = W / 1080; let s = photoFrame(c, c.photo || '', 0, 0, W, H, { r: 0, stroke: 'none', sw: 0, label: 'Tu foto de fondo' });
    s += `<linearGradient id="nf8" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a2a1c" stop-opacity=".55"/><stop offset=".55" stop-color="#0a2a1c" stop-opacity=".78"/><stop offset="1" stop-color="#05150e" stop-opacity=".9"/></linearGradient><rect width="${W}" height="${H}" fill="url(#nf8)"/>` + bokeh(W, H, 16, '#ffd88a', 40 * m, 0.2);
    s += '<g data-blk="deco">' + ball(W * 0.56, H * 0.1, 52 * m, '#c42a31', 0) + ball(W * 0.82, H * 0.14, 58 * m, '#efe3cc', 0, '#d9b44a', true) + snowflake(W * 0.7, H * 0.07, 44 * m, '#c8a456', 3 * m, 0.85) + star5(W * 0.91, H * 0.07, 22 * m, '#ffd34a') + halo(W * 0.7, H * 0.12, 120 * m, '#ffd88a', 0.12) + '</g>';
    const a = String(k.badge || 'Felíz'), b = String(k.title || 'Navidad'), fl = (t2, x, y, sz, col) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Lobster',Archivo,sans-serif" font-size="${sz}" font-style="italic" stroke="#fff" stroke-width="${22 * m}" stroke-linejoin="round" fill="#fff" transform="rotate(-6 ${x} ${y})">${t2}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="'Lobster',Archivo,sans-serif" font-size="${sz}" font-style="italic" fill="${col}" transform="rotate(-6 ${x} ${y})">${t2}</text>`;
    s += `<pattern id="nf8g" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#2bb35a"/><circle cx="2" cy="2" r="1.4" fill="#aaf0c0"/><circle cx="6.5" cy="6" r="1.2" fill="#0d7a36"/></pattern><pattern id="nf8r" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#d3212b"/><circle cx="2" cy="2" r="1.4" fill="#ff9aa0"/><circle cx="6.5" cy="6" r="1.2" fill="#7a0a12"/></pattern>`;
    s += `<g data-blk="title" filter="url(#nvSh)">${fl(a, W * 0.66, H * 0.29, 170 * m, 'url(#nf8g)')}${fl(b, W * 0.66, H * 0.47, 160 * m, 'url(#nf8r)')}</g>`;
    s += `<g data-blk="note">${txt(String(k.note || '25 de diciembre'), W * 0.76, H * 0.6, { size: 38 * m, fam: 'Lobster', w: 400, anchor: 'middle', it: true })}<line x1="${W * 0.53}" y1="${H * 0.592}" x2="${W * 0.605}" y2="${H * 0.592}" stroke="#fff"/><line x1="${W * 0.915}" y1="${H * 0.592}" x2="${W * 0.97}" y2="${H * 0.592}" stroke="#fff"/></g>`;
    const bx = W * 0.58, by = H * 0.65, bw = W * 0.38, bh = H * 0.2, L = 26 * m;
    s += `<g data-blk="body"><path d="M${bx} ${by + L} V${by} H${bx + L} M${bx + bw - L} ${by} H${bx + bw} V${by + L} M${bx + bw} ${by + bh - L} V${by + bh} H${bx + bw - L} M${bx + L} ${by + bh} H${bx} V${by + bh - L}" stroke="#fff" stroke-width="${3 * m}" fill="none"/>${para(k.body || 'Que la paz, la unión y la esperanza llenen los hogares de todas las familias.', bx + 22 * m, by + 22 * m, bw - 44 * m, bh - 44 * m, { max: 38 * m, min: 14, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, lh: 1.18 }).svg}</g>`;
    s += `<g data-blk="logo"><path d="M${W * 0.14} ${H * 0.925} H${W * 0.84} L${W * 0.87} ${H * 0.995} H${W * 0.11}Z" fill="#fff" filter="url(#nvSh)"/><path d="M${W * 0.1} ${H * 0.935} L${W * 0.13} ${H * 0.995} H${W * 0.06}Z" fill="${c.brand.primary}" opacity=".9"/><path d="M${W * 0.9} ${H * 0.925} L${W * 0.93} ${H * 0.935} L${W * 0.96} ${H * 0.995} H${W * 0.87}Z" fill="${c.brand.primary}" opacity=".9"/>${logoImg(c, W * 0.3, H * 0.935, W * 0.4, H * 0.055, 'xMidYMid', '#173a28', 38 * m)}</g>`;
    return doc(c, FX, s + grain(W, H, 0.08));
  },
};

/* ───────────── 9 · Feliz Navidad verde con colinas nevadas ───────────── */
export const navFelizVerde = {
  id: 'navFelizVerde', name: 'Navidad · Feliz Navidad verde con colinas y pinos blancos', desc: 'Verde con textura de franjas orgánicas, titular condensado blanco, nieve cayendo, colinas blancas con pinos y mensaje inferior.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 595; let s = `<rect width="${W}" height="${H}" fill="#1f9d4d"/><g filter="url(#nvTex)" opacity=".42" style="mix-blend-mode:soft-light"><rect width="${W}" height="${H}" fill="#fff"/></g><linearGradient id="nv9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27ad57"/><stop offset=".7" stop-color="#14803c"/></linearGradient><rect width="${W}" height="${H * 0.64}" fill="url(#nv9)" opacity=".55"/>`;
    s += `<path d="M0 ${H * 0.46} C${W * 0.25} ${H * 0.38} ${W * 0.55} ${H * 0.5} ${W} ${H * 0.4} V${H * 0.66} H0Z" fill="#168a42" opacity=".7"/>`;
    for (let i = 0; i < 38; i++) s += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H * 0.56).toFixed(0)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="#fff" opacity="${(0.5 + rnd() * 0.5).toFixed(2)}"/>`;
    const t = lines(k.title || 'FELIZ NAVIDAD')[0], big = t.toUpperCase();
    s += `<g data-blk="title" filter="url(#nvSh)">${txt(big, W / 2, H * 0.275, { size: fitW(big, 112 * m, W * 0.86, 700), fam: 'Barlow Condensed', w: 700, anchor: 'middle' })}</g>`;
    s += `<g data-blk="badge">${txt('-' + String(k.badge || 'Y PRÓSPERO AÑO NUEVO').toUpperCase() + '-', W / 2, H * 0.37, { size: 19 * m, w: 500, anchor: 'middle', ls: 4 * m })}</g>`;
    s += '<g data-blk="scene">' + hills(W, H * 0.58, H, '#fff', 38 * m) + [[0.1, 0.62, 52, 96], [0.18, 0.6, 38, 70], [0.28, 0.59, 56, 110], [0.5, 0.66, 30, 60], [0.57, 0.64, 24, 50], [0.68, 0.6, 52, 100], [0.78, 0.6, 40, 80], [0.87, 0.58, 46, 96], [0.95, 0.63, 34, 70]].map(([fx, fy, w2, h2]) => tree(W * fx, H * 0.625, w2 * m * 1.1, h2 * m * 1.7, '#fff', '', '', '#fff')).join('') + '</g>';
    s += `<rect x="0" y="${H * 0.76}" width="${W}" height="${H * 0.24}" fill="#fff"/><rect x="${W * 0.115}" y="${H * 0.79}" width="${3 * m}" height="${H * 0.14}" fill="#7ad28f"/><rect x="${W * 0.885}" y="${H * 0.79}" width="${3 * m}" height="${H * 0.14}" fill="#7ad28f"/>`;
    s += `<g data-blk="note">${txt(String(k.note || '¿LISTO PARA CELEBRAR?').toUpperCase(), W / 2, H * 0.835, { size: fitW(String(k.note || '¿LISTO PARA CELEBRAR?'), 22 * m, W * 0.6, 800), w: 800, fill: '#1c2336', anchor: 'middle' })}</g>`;
    s += `<g data-blk="body">${para(String(k.body || '¡Gracias por todos tus logros en los proyectos de este año!').toUpperCase(), W * 0.18, H * 0.86, W * 0.64, H * 0.1, { max: 17 * m, min: 10, weight: 700, fill: '#1c2336', acc: '#1c2336', accWeight: 800, anchor: 'middle', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.38, H * 0.945, W * 0.24, H * 0.045, 'xMidYMid', '#1c2336', 20 * m)}</g>`;
    return doc(c, FX, s + grain(W, H, 0.06));
  },
};

/* ───────────── 10 · Felices fiestas con banda ornamental ───────────── */
export const navFiestas = {
  id: 'navFiestas', name: 'Navidad · Felices fiestas con banda de copos y hojas', desc: 'Rojo con marca de agua de copos, banda blanca de copos, hojas y bayas, saludo espaciado, doble línea y texto en serif.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 595; let s = `<rect width="${W}" height="${H}" fill="#b3282d"/>` + [[0.12, 0.7, 150], [0.5, 0.82, 190], [0.9, 0.7, 150], [0.3, 0.45, 120], [0.75, 0.5, 130]].map(([a, b2, r]) => snowflake(W * a, H * b2, r * m, '#c94a4f', 5 * m, 0.45)).join('') + grain(W, H, 0.08);
    let band = '';
    const row = (y, sc) => { let g = ''; const xs = [0.04, 0.16, 0.28, 0.5, 0.72, 0.84, 0.96]; xs.forEach((fx, i) => { const r = (i === 3 ? 74 : 30 + (i % 2) * 10) * m * sc; g += snowflake(W * fx, y + (i === 3 ? 0 : (i % 2 ? 12 : -8) * m), r, '#fff', (i === 3 ? 4 : 2.6) * m); if (i !== 3) { const lx2 = W * (fx + 0.06), ly2 = y + 14 * m; g += `<g fill="#fff"><ellipse cx="${lx2 - 16 * m * sc}" cy="${ly2}" rx="${22 * m * sc}" ry="${8 * m * sc}" transform="rotate(-35 ${lx2} ${ly2})"/><ellipse cx="${lx2 + 16 * m * sc}" cy="${ly2}" rx="${22 * m * sc}" ry="${8 * m * sc}" transform="rotate(35 ${lx2} ${ly2})"/><circle cx="${lx2 - 6 * m * sc}" cy="${ly2 + 12 * m * sc}" r="${6 * m * sc}"/><circle cx="${lx2 + 8 * m * sc}" cy="${ly2 + 12 * m * sc}" r="${6 * m * sc}"/><circle cx="${lx2}" cy="${ly2 + 2 * m * sc}" r="${6 * m * sc}"/></g>`; } }); return g; };
    band += row(H * 0.14, 1) + row(H * 0.29, 0.8); for (let i = 0; i < 34; i++) band += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H * 0.36).toFixed(0)}" r="${(1.4 + rnd() * 2.2).toFixed(1)}" fill="#fff"/>`;
    s += '<g data-blk="deco">' + band + '</g>';
    s += `<g data-blk="title">${txt(String(k.title || '¡FELICES FIESTAS!').toUpperCase(), W / 2, H * 0.6, { size: fitW(String(k.title || '¡FELICES FIESTAS!'), 25 * m, W * 0.7, 700), w: 700, anchor: 'middle', ls: 3.4 * m })}</g>`;
    s += `<g stroke="#fff" stroke-width="${2.4 * m}"><line x1="${W * 0.18}" y1="${H * 0.68}" x2="${W * 0.4}" y2="${H * 0.68}"/><line x1="${W * 0.6}" y1="${H * 0.69}" x2="${W * 0.82}" y2="${H * 0.69}"/></g>`;
    s += `<g data-blk="body">${para(k.body || 'Que pases una cálida Navidad en compañía de los que amas.', W * 0.2, H * 0.74, W * 0.6, H * 0.18, { max: 24 * m, min: 12, weight: 400, fill: '#fff', acc: '#fff', accWeight: 700, anchor: 'middle', lh: 1.25, font: 'Playfair Display' }).svg}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.34, H * 0.93, W * 0.32, H * 0.05, 'xMidYMid', '#fff', 18 * m)}</g>`;
    return doc(c, FX, s);
  },
};

/* ───────────── 11 · Aviso de cierre con Papá Noel ───────────── */
export const navCierre = {
  id: 'navCierre', name: 'Navidad · Aviso de horario con regalos y rayas', desc: 'Granate con rayas sutiles, marca arriba, texto de aviso, cursiva Feliz Navidad, caja blanca de regreso y horario.', fonts: ['Lobster'],
  render(c) {
    const { W, H, k } = c, m = W / 447; let s = `<radialGradient id="nz1" cx=".5" cy=".4" r=".9"><stop offset="0" stop-color="#8f1022"/><stop offset="1" stop-color="#5f0716"/></radialGradient><rect width="${W}" height="${H}" fill="url(#nz1)"/><g opacity=".1" stroke="#fff" stroke-width="${3 * m}">${Array.from({ length: 22 }, (_, i) => `<line x1="${-H + i * 40 * m}" y1="${H}" x2="${i * 40 * m}" y2="0"/>`).join('')}</g>` + halo(W * 0.3, H * 0.6, W * 0.4, '#ff3a52', 0.12);
    s += `<g data-blk="logo">${logoImg(c, W * 0.32, H * 0.02, W * 0.36, H * 0.12, 'xMidYMid', '#fff', 24 * m)}</g>`;
    s += `<g data-blk="badge">${txt(String(k.badge || 'A TODOS NUESTROS CLIENTES'), W / 2, H * 0.215, { size: fitW(String(k.badge || 'A TODOS NUESTROS CLIENTES'), 16 * m, W * 0.9, 800), w: 800, anchor: 'middle', ls: 0.5 * m })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'LES INFORMAMOS QUE EL DÍA DE HOY\n24 DE DICIEMBRE\nCERRAMOS A LAS 2PM', W * 0.08, H * 0.235, W * 0.84, H * 0.16, { max: 14.5 * m, min: 10, weight: 800, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.35 }).svg}</g>`;
    s += '<g data-blk="deco">' + gift(W * 0.4, H * 0.57, 60 * m, 50 * m, '#c8202c', '#fff') + gift(W * 0.31, H * 0.64, 52 * m, 46 * m, '#f6b333', '#c8202c') + gift(W * 0.46, H * 0.6, 54 * m, 48 * m, '#fff', '#2b7a8c') + '</g>';
    s += photoFrame(c, c.photo || '', W * 0.02, H * 0.42, W * 0.34, H * 0.46, { r: 0, stroke: 'none', sw: 0, label: 'Foto' });
    const ft = lines(k.title || '¡Feliz\nNavidad!'); s += `<g data-blk="title" filter="url(#nvSh)">${ft.map((l, i) => txt(l, W * (i ? 0.74 : 0.66), H * 0.5 + i * 52 * m, { size: 58 * m, fam: 'Lobster', w: 400, anchor: 'middle', it: true, rot: -4 })).join('')}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.5}" y="${H * 0.69}" width="${W * 0.5}" height="${H * 0.115}" fill="#fff"/>${para(k.note || '¡REGRESAMOS EL LUNES 28 DE DICIEMBRE!', W * 0.52, H * 0.7, W * 0.46, H * 0.1, { max: 15 * m, min: 10, weight: 900, fill: '#7a0a1c', acc: '#7a0a1c', accWeight: 900, anchor: 'middle', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="sideText">${para(k.sideText || 'EN NUESTRO HORARIO NORMAL DE 9AM - 7PM', W * 0.04, H * 0.9, W * 0.92, H * 0.08, { max: 15 * m, min: 10, weight: 800, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.3 }).svg}</g>`;
    return doc(c, FX, s + grain(W, H, 0.08));
  },
};

/* ───────────── 12 · Es Navidad (evento con foto, rojo con copos) ───────────── */
export const navEsNavidad = {
  id: 'navEsNavidad', name: 'Navidad · «Es Navidad» con foto, Papá Noel y redes', desc: 'Rojo vivo con copos grandes, marca arriba, titular blanco, foto recortada a la izquierda, bloque Papá Noel a la derecha y redes abajo.', fonts: ['Pacifico'],
  render(c) {
    const { W, H, k } = c, m = W / 554; let s = `<radialGradient id="ne1" cx=".5" cy=".4" r=".85"><stop offset="0" stop-color="#ee2a26"/><stop offset="1" stop-color="#c91a1b"/></radialGradient><rect width="${W}" height="${H}" fill="url(#ne1)"/>` + [[0.12, 0.2, 90], [0.88, 0.16, 110], [0.5, 0.5, 130], [0.85, 0.7, 120], [0.12, 0.72, 110]].map(([a, b2, r]) => snowflake(W * a, H * b2, r * m, '#ff6a5e', 5 * m, 0.4)).join('') + grain(W, H, 0.08);
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.025, W * 0.4, H * 0.09, 'xMidYMid', '#fff', 30 * m)}</g>`;
    const tl = String(k.title || '_ES NAVIDAD'), tw = fitW(tl, 74 * m, W * 0.78, 800);
    s += `<g data-blk="title">${txt(tl.toUpperCase(), W * 0.5, H * 0.235, { size: tw, w: 800, anchor: 'middle' })}${txt(String(k.badge || 'ven y disfruta'), W * 0.5, H * 0.29, { size: 30 * m, w: 300, anchor: 'middle' })}</g>`;
    s += `<defs>${fadeMask('nem', W, H, 0, 0.12)}</defs><g mask="url(#nem)">${photoFrame(c, c.photo || '', W * 0.02, H * 0.32, W * 0.52, H * 0.62, { r: 0, stroke: 'none', sw: 0, label: 'Foto (mejor sin fondo)' })}</g>`;
    s += `<g data-blk="sign"><circle cx="${W * 0.58}" cy="${H * 0.42}" r="${27 * m}" fill="none" stroke="#fff" stroke-width="${3 * m}"/><path d="M${W * 0.58 - 17 * m} ${H * 0.42 - 6 * m} q${17 * m} ${-26 * m} ${34 * m} 0z" fill="#fff"/><circle cx="${W * 0.58 + 15 * m}" cy="${H * 0.42 - 24 * m}" r="${5 * m}" fill="#fff"/><path d="M${W * 0.58 - 15 * m} ${H * 0.42 - 2 * m} q${15 * m} ${34 * m} ${30 * m} 0 q${-15 * m} ${-12 * m} ${-30 * m} 0z" fill="#fff"/></g>`;
    const nm = lines(k.big || 'PAPÁ\nNOEL'); s += `<g data-blk="big">${txt(nm[0] || '', W * 0.67, H * 0.425, { size: 42 * m, w: 900 })}${txt(nm[1] || '', W * 0.67, H * 0.425 + 42 * m, { size: 42 * m, w: 300 })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Además tendremos un Taller especial de Cartas', W * 0.57, H * 0.53, W * 0.4, H * 0.1, { max: 17 * m, min: 10, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, lh: 1.2 }).svg}</g>`;
    s += `<line x1="${W * 0.57}" y1="${H * 0.66}" x2="${W * 0.8}" y2="${H * 0.66}" stroke="#fff" stroke-width="${2.5 * m}"/><g data-blk="note">${txt(String(k.note || 'del 18 al 24 de Dic.'), W * 0.57, H * 0.7, { size: fitW(String(k.note || 'del 18 al 24 de Dic.'), 17 * m, W * 0.4, 800), w: 800 })}</g>`;
    s += `<g data-blk="sideText"><rect x="${W * 0.6}" y="${H * 0.925}" width="${18 * m}" height="${18 * m}" rx="${4 * m}" fill="#fff"/><rect x="${W * 0.6 + 26 * m}" y="${H * 0.925}" width="${18 * m}" height="${18 * m}" rx="${4 * m}" fill="#fff"/>${txt(String(k.sideText || 'consulta actividades en www.tumarca.com'), W * 0.6 + 54 * m, H * 0.94, { size: 10.5 * m, w: 600 })}</g>`;
    return doc(c, FX, s);
  },
};
