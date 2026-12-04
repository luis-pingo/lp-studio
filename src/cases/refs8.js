// Día de la Madre / de la Mujer · 6 réplicas de referencias (foto con degradado, floral, marco azul, silueta, violeta, rosa con cinta).
import { doc } from '../engine/svg.js';
import { FX2, para, esc, paper, socials } from './refs6.js';
import { txt, fitW, lines, logoImg, grain, halo } from './navidad.js';

export const img = (c, x, y, w, h, label = 'Tu foto', col = '#c9b79a') => (c.photo ? `<image href="${c.photo}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/><circle cx="${x + w * 0.5}" cy="${y + h * 0.42}" r="${Math.min(w, h) * 0.12}" fill="#fff" opacity=".35"/><path d="M${x + w * 0.2} ${y + h} Q${x + w * 0.5} ${y + h * 0.48} ${x + w * 0.8} ${y + h}Z" fill="#fff" opacity=".3"/>${txt(label, x + w / 2, y + h * 0.6, { size: Math.min(w, h) * 0.05, w: 700, anchor: 'middle', op: 0.85 })}`);
/** Flor de contorno (pétalos de línea). */
const lineFlower = (x, y, r, col, rot = 0) => { let s = ''; for (let i = 0; i < 8; i++) { const a = (i / 8) * 360; s += `<g transform="rotate(${a})"><path d="M0 0 C${r * 0.35} ${-r * 0.2} ${r * 0.3} ${-r * 0.8} 0 ${-r} C${-r * 0.3} ${-r * 0.8} ${-r * 0.35} ${-r * 0.2} 0 0Z"/><path d="M0 ${-r * 0.1} V${-r * 0.85}" /></g>`; } return `<g transform="translate(${x} ${y}) rotate(${rot})" fill="none" stroke="${col}" stroke-width="${Math.max(1.5, r * 0.018)}" stroke-linejoin="round">${s}</g>`; };
/** Peonía / rosa por capas. */
export const rose = (x, y, r, c1 = '#f6a9a0', c2 = '#fbc9bf') => { let s = `<circle cx="${x}" cy="${y}" r="${r * 1.08}" fill="#000" opacity=".1" filter="url(#nvB10)"/>`; for (let i = 0; i < 7; i++) { const rr = r * (1 - i * 0.13); s += `<circle cx="${x + (i % 2 ? 2 : -2)}" cy="${y + (i % 3) * 1.5}" r="${rr}" fill="${i % 2 ? c1 : c2}" stroke="${c1}" stroke-width="${r * 0.02}"/>`; } return s; };
export const leaf = (x, y, rx, ry, rot, col = '#6a8f5a') => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="${col}" opacity=".9"/><path d="M${-rx} 0 H${rx}" stroke="#fff" stroke-opacity=".35" stroke-width="${ry * 0.1}"/></g>`;
const petalFlower = (x, y, r, col = '#f7a8b4', cen = '#f2b134') => { let s = ''; for (let i = 0; i < 6; i++) s += `<ellipse cx="0" cy="${-r * 0.55}" rx="${r * 0.38}" ry="${r * 0.6}" fill="${col}" transform="rotate(${i * 60})" opacity=".95"/>`; return `<g transform="translate(${x} ${y})">${s}<circle r="${r * 0.2}" fill="${cen}"/></g>`; };
export const heart = (x, y, s, col, o = 1, stroke = false) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 20 C-30 -2 -22 -26 -8 -24 C-2 -23 0 -16 0 -14 C0 -16 2 -23 8 -24 C22 -26 30 -2 0 20Z" fill="${stroke ? 'none' : col}" stroke="${col}" stroke-width="${stroke ? 2.5 : 0}" opacity="${o}"/>`;

/* 1 · Foto a sangre con degradado marrón y «de la Madre» en cursiva */
export const madFotoDegradado = {
  id: 'madFotoDegradado', name: 'Día de la Madre · Foto a sangre con degradado y cursiva', desc: 'Tu foto a sangre con degradado cálido arriba, «Feliz Día» en letra fina y «de la Madre» en cursiva crema, marca abajo al centro.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = img(c, 0, 0, W, H, 'Tu foto de mamá', '#b89a68') + `<linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5648" stop-opacity=".96"/><stop offset=".26" stop-color="#7d6a62" stop-opacity=".85"/><stop offset=".36" stop-color="#8b7c78" stop-opacity="0"/></linearGradient><rect width="${W}" height="${H * 0.4}" fill="url(#m1)"/><linearGradient id="m1b" x1="0" y1="0" x2="0" y2="1"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3b2a14" stop-opacity=".45"/></linearGradient><rect y="${H * 0.6}" width="${W}" height="${H * 0.4}" fill="url(#m1b)"/>`;
    const a = String(k.badge || 'Feliz Día'), b = String(k.title || 'Madre');
    s += `<g data-blk="title">${txt(a, W * 0.5, H * 0.135, { size: fitW(a, 150 * m, W * 0.7, 300), fam: 'Archivo', w: 300, anchor: 'middle', fill: '#f6e4c4' })}${txt('de', W * 0.2, H * 0.195, { size: 54 * m, w: 300, fill: '#f6e4c4' })}${txt('la', W * 0.205, H * 0.235, { size: 54 * m, w: 300, fill: '#f6e4c4' })}${txt(b, W * 0.53, H * 0.255, { size: fitW(b, 290 * m, W * 0.62, 400), fam: 'Great Vibes', w: 400, anchor: 'middle', fill: '#f6e4c4' })}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.86, W * 0.4, H * 0.07, 'xMidYMid', '#fff', 44 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 2 · Día de la mujer con flores y acuarela */
export const mujerFloral = {
  id: 'mujerFloral', name: 'Día de la Mujer · Flores de línea, acuarela y rosas', desc: 'Papel claro con mancha de acuarela durazno, flores de contorno coral, titular morado con borde blanco, sello de fecha, tu foto grupal al centro y ramo de rosas abajo.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080, P = '#c0129f';
    let s = paper(W, H) + `<g filter="url(#nvB24)"><ellipse cx="${W * 0.55}" cy="${H * 0.4}" rx="${W * 0.4}" ry="${H * 0.28}" fill="#f9c8a8" opacity=".7"/><ellipse cx="${W * 0.6}" cy="${H * 0.62}" rx="${W * 0.38}" ry="${H * 0.2}" fill="#f7b995" opacity=".55"/></g>`;
    s += `<g data-blk="deco">${lineFlower(W * 0.1, H * 0.1, 190 * m, '#f08c8c', -20)}${lineFlower(W * 0.17, H * 0.33, 160 * m, '#f08c8c', 15)}${lineFlower(W * 0.02, H * 0.5, 130 * m, '#f08c8c', 40)}${lineFlower(W * 0.93, H * 0.92, 170 * m, '#f08c8c', 10)}${lineFlower(W * 0.8, H * 0.98, 120 * m, '#f08c8c', -30)}</g>`;
    const st = (t, x, y, sz, fill, rot, sw = 16) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Lilita One',Archivo,sans-serif" font-size="${sz}" stroke="#fff" stroke-width="${sw * m}" stroke-linejoin="round" fill="#fff" transform="rotate(${rot} ${x} ${y})">${esc(t)}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="'Lilita One',Archivo,sans-serif" font-size="${sz}" fill="${fill}" transform="rotate(${rot} ${x} ${y})">${esc(t)}</text>`;
    const t2 = String(k.title || 'MUJER');
    s += `<linearGradient id="m2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a1fb4"/><stop offset="1" stop-color="#e68de0"/></linearGradient><g data-blk="title" filter="url(#r6sh)">${st(String(k.badge || 'Feliz día'), W * 0.55, H * 0.2, 120 * m, 'url(#m2g)', -6)}${st('de la', W * 0.5, H * 0.285, 80 * m, '#d98ee6', -3)}${st(t2, W * 0.5, H * 0.425, fitW(t2, 230 * m, W * 0.7, 800), P, 0, 20)}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.83}" y="${H * 0.045}" width="${W * 0.15}" height="${H * 0.1}" rx="${28 * m}" fill="#fff" stroke="${P}" stroke-width="${6 * m}"/>${txt(String(k.sideText || '8'), W * 0.905, H * 0.092, { size: 40 * m, w: 900, anchor: 'middle', fill: P })}${txt(String(k.note || 'MARZO'), W * 0.905, H * 0.13, { size: 38 * m, w: 900, anchor: 'middle', fill: P })}</g>`;
    s += `<g data-blk="photo">${c.photo ? `<clipPath id="m2c"><rect x="${W * 0.04}" y="${H * 0.46}" width="${W * 0.92}" height="${H * 0.38}"/></clipPath><image href="${c.photo}" x="${W * 0.04}" y="${H * 0.46}" width="${W * 0.92}" height="${H * 0.38}" preserveAspectRatio="xMidYMax slice" clip-path="url(#m2c)"/>` : `<rect x="${W * 0.1}" y="${H * 0.5}" width="${W * 0.8}" height="${H * 0.34}" rx="${30 * m}" fill="#e9d2dc" opacity=".8"/>${txt('Tu foto del grupo', W * 0.5, H * 0.66, { size: 40 * m, w: 700, anchor: 'middle', fill: '#a05a85' })}`}</g>`;
    let fl = ''; [[0.04, 0.88, 70, -30], [0.2, 0.86, 80, 20], [0.8, 0.88, 80, 160], [0.96, 0.86, 70, 200], [0.35, 0.93, 80, 70], [0.65, 0.93, 80, 110], [0.5, 0.87, 70, 90]].forEach(([a, b, r, rot]) => (fl += leaf(W * a, H * b, r * 1.3 * m, r * 0.32 * m, rot, '#7f9a6a')));
    fl += rose(W * 0.14, H * 0.85, 82 * m) + rose(W * 0.3, H * 0.9, 90 * m, '#f7ab94', '#fbc8b4') + rose(W * 0.51, H * 0.875, 120 * m) + rose(W * 0.7, H * 0.89, 82 * m, '#f7ab94', '#fbc8b4') + rose(W * 0.85, H * 0.85, 78 * m) + rose(W * 0.95, H * 0.86, 40 * m, '#f8c1a4', '#fcd9c4');
    s += `<g data-blk="deco">${fl}</g><g data-blk="logo">${logoImg(c, W * 0.38, H * 0.915, W * 0.24, H * 0.075, 'xMidYMid', '#223', 40 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 3 · Foto con marco, pestaña de fecha azul y franja inferior */
export const madMarco = {
  id: 'madMarco', name: 'Día de la Madre · Foto con marco blanco y pestaña azul de fecha', desc: 'Foto a sangre con marco fino blanco, pestaña azul con día y mes, medallón de marca arriba a la derecha, franja azul translúcida con título y subtítulo, y redes.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080, N = '#142a55';
    let s = img(c, 0, 0, W, H, 'Tu foto', '#caa58a') + `<rect x="${W * 0.045}" y="${W * 0.045}" width="${W * 0.91}" height="${H - W * 0.09}" fill="none" stroke="#fff" stroke-width="${3 * m}"/>`;
    s += `<g data-blk="deco"><path d="M${W * 0.55} 0 H${W} V${H * 0.22} Q${W * 0.8} ${H * 0.2} ${W * 0.55} 0Z" fill="${N}" opacity=".92"/><path d="M0 ${H * 0.7} L${W} ${H * 0.62} V${H} H0Z" fill="${N}" opacity=".78"/></g>`;
    s += `<g data-blk="note"><rect x="${W * 0.05}" y="-4" width="${W * 0.2}" height="${H * 0.2}" fill="${N}"/>${txt(String(k.sideText || '10'), W * 0.15, H * 0.1, { size: 100 * m, w: 900, anchor: 'middle' })}${txt(String(k.note || 'MAYO'), W * 0.15, H * 0.15, { size: 40 * m, w: 900, anchor: 'middle' })}</g>`;
    s += `<g data-blk="logo"><circle cx="${W * 0.9}" cy="${H * 0.11}" r="${W * 0.085}" fill="#fff"/><circle cx="${W * 0.9}" cy="${H * 0.11}" r="${W * 0.075}" fill="${N}"/>${logoImg(c, W * 0.835, H * 0.075, W * 0.13, H * 0.07, 'xMidYMid', '#fff', 22 * m)}</g>`;
    const l = lines(k.title || 'DÍA DE LA\nMADRE');
    s += `<g data-blk="title">${l.map((t, i) => txt(t, W * 0.94, H * (0.82 + i * 0.075), { size: fitW(t, 96 * m, W * 0.5, 900), w: 900, anchor: 'end' })).join('')}${txt(String(k.body || 'HOMENAJE A VARIAS GENERACIONES'), W * 0.94, H * 0.945, { size: fitW(k.body || 'HOMENAJE A VARIAS GENERACIONES', 32 * m, W * 0.6, 500), w: 500, anchor: 'end' })}</g>`;
    s += `<g data-blk="footer">${socials(W * 0.09, H * 0.965, 14 * m, '#fff', N)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 4 · Silueta con foto dentro y textos serif */
export const madSilueta = {
  id: 'madSilueta', name: 'Día de la Madre · Silueta con paisaje y serif elegante', desc: 'Fondo gris claro, «FELIZ / DÍA DE LA / MADRE» en serif marrón con adornos y corazón, y una silueta de mujer caminando rellena con tu foto.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080, B = '#6b4a35';
    let s = `<radialGradient id="m4" cx=".4" cy=".35" r="1"><stop offset="0" stop-color="#f7f7f7"/><stop offset="1" stop-color="#dcdcdc"/></radialGradient><rect width="${W}" height="${H}" fill="url(#m4)"/>`;
    const sx = W * 0.44, sw = W * 0.5, sy = H * 0.05, sh = H * 0.92, X = (u) => (sx + u * sw).toFixed(1), Y = (v) => (sy + v * sh).toFixed(1);
    const sil = `M${X(0.22)} ${Y(0.27)} Q${X(0.56)} ${Y(0.2)} ${X(0.9)} ${Y(0.27)} L${X(0.97)} ${Y(0.62)} L${X(0.87)} ${Y(0.64)} L${X(0.84)} ${Y(0.4)} L${X(0.8)} ${Y(0.68)} L${X(0.32)} ${Y(0.68)} L${X(0.28)} ${Y(0.4)} L${X(0.25)} ${Y(0.64)} L${X(0.12)} ${Y(0.62)}Z M${X(0.3)} ${Y(0.58)} L${X(0.82)} ${Y(0.58)} L${X(0.95)} ${Y(0.8)} Q${X(0.56)} ${Y(0.85)} ${X(0.17)} ${Y(0.8)}Z M${X(0.36)} ${Y(0.8)} h${sw * 0.13} v${sh * 0.17} h${-sw * 0.13}Z M${X(0.58)} ${Y(0.8)} h${sw * 0.13} v${sh * 0.17} h${-sw * 0.13}Z`;
    s += `<clipPath id="m4c"><path d="${sil}"/><ellipse cx="${X(0.56)}" cy="${Y(0.1)}" rx="${sw * 0.22}" ry="${sh * 0.065}"/><ellipse cx="${X(0.56)}" cy="${Y(0.2)}" rx="${sw * 0.1}" ry="${sh * 0.06}"/><ellipse cx="${X(0.4)}" cy="${Y(0.985)}" rx="${sw * 0.1}" ry="${sh * 0.015}"/><ellipse cx="${X(0.66)}" cy="${Y(0.985)}" rx="${sw * 0.1}" ry="${sh * 0.015}"/></clipPath><g data-blk="photo"><g clip-path="url(#m4c)">${c.photo ? `<image href="${c.photo}" x="${sx}" y="${sy}" width="${sw}" height="${sh}" preserveAspectRatio="xMidYMid slice"/>` : `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh * 0.26}" fill="#86bdf0"/><rect x="${sx}" y="${sy + sh * 0.25}" width="${sw}" height="${sh * 0.4}" fill="#c9805a"/><rect x="${sx}" y="${sy + sh * 0.62}" width="${sw}" height="${sh * 0.4}" fill="#7d7a76"/>${txt('Tu foto', sx + sw * 0.5, sy + sh * 0.5, { size: 46 * m, w: 700, anchor: 'middle', op: 0.9 })}`}</g></g>`;
    const cx = W * 0.2, orn = (y) => `<g stroke="${B}" stroke-width="${2 * m}" fill="none"><path d="M${cx - 120 * m} ${y} q${50 * m} ${-24 * m} ${100 * m} 0 M${cx + 20 * m} ${y} q${50 * m} ${24 * m} ${100 * m} 0"/><circle cx="${cx}" cy="${y - 10 * m}" r="${6 * m}"/></g>`;
    const t = lines(k.title || 'FELIZ\nDÍA DE LA\nMADRE');
    s += `<g data-blk="title">${orn(H * 0.215)}${txt(t[0] || 'FELIZ', cx, H * 0.34, { size: 130 * m, fam: 'Playfair Display', w: 500, anchor: 'middle', fill: B, ls: 4 * m })}${txt(t[1] || 'DÍA DE LA', cx, H * 0.4, { size: 56 * m, fam: 'Playfair Display', w: 500, anchor: 'middle', fill: B, ls: 6 * m })}${txt(t[2] || 'MADRE', cx, H * 0.505, { size: fitW(t[2] || 'MADRE', 120 * m, W * 0.38, 500), fam: 'Playfair Display', w: 500, anchor: 'middle', fill: B })}${orn(H * 0.55)}${heart(cx, H * 0.505 + 70 * m, 1.2 * m, B)}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.05, H * 0.9, W * 0.3, H * 0.06, 'xMinYMid', B, 34 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 5 · Violeta con foto, pastilla roja de fecha y párrafo */
export const madVioleta = {
  id: 'madVioleta', name: 'Día de la Madre · Foto violeta, pastilla de fecha y párrafo', desc: 'Foto con velo violeta, logo arriba a la derecha, pastilla roja con la fecha, «FELIZ DÍA DE» y «LA MADRE» enormes con subrayado rojo y párrafo justificado.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = img(c, 0, 0, W, H, 'Tu foto', '#8c6fa0') + `<linearGradient id="m5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6ea0" stop-opacity=".8"/><stop offset=".55" stop-color="#6b4f98" stop-opacity=".75"/><stop offset="1" stop-color="#4b3a86" stop-opacity=".9"/></linearGradient><rect width="${W}" height="${H}" fill="url(#m5)"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.64, H * 0.06, W * 0.3, H * 0.07, 'xMaxYMid', '#fff', 46 * m)}</g>`;
    s += `<g data-blk="badge"><path d="M0 ${H * 0.34} H${W * 0.34} Q${W * 0.385} ${H * 0.34} ${W * 0.385} ${H * 0.385} Q${W * 0.385} ${H * 0.415} ${W * 0.34} ${H * 0.415} H0Z" fill="#ff3b5c"/>${txt(String(k.badge || '11 DE MAYO'), W * 0.065, H * 0.3965, { size: 40 * m, w: 500 })}</g>`;
    const l = lines(k.title || 'FELIZ DÍA DE\nLA MADRE');
    s += `<g data-blk="title">${txt(l[0] || '', W * 0.065, H * 0.5, { size: fitW(l[0] || '', 68 * m, W * 0.5, 500), w: 500 })}${txt(l[1] || '', W * 0.065, H * 0.605, { size: fitW(l[1] || '', 150 * m, W * 0.8, 800), w: 800 })}<rect x="${W * 0.065}" y="${H * 0.62}" width="${W * 0.14}" height="${5 * m}" fill="#ff3b5c"/></g>`;
    s += `<g data-blk="body">${para(k.body || 'Hoy celebramos a quienes, con amor, fortaleza y entrega, transforman el mundo todos los días. Gracias, mamás, por ser una fuente inagotable de inspiración.', W * 0.065, H * 0.66, W * 0.87, H * 0.25, { max: 36 * m, min: 14, weight: 300, fill: '#fff', acc: '#fff', accWeight: 700, lh: 1.3, justify: true }).svg}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 6 · Rosa con flores, logo, cursiva y cinta */
export const madRosa = {
  id: 'madRosa', name: 'Día de la Madre · Rosa con flores, cursiva y cinta', desc: 'Fondo rosa suave con flores en las esquinas, escudo/marca arriba, «Celebración por el», «Día de la Madre» en cursiva rosa, cinta con frase, corazones y cita.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080, R = '#e8546c';
    let s = `<radialGradient id="m6" cx=".5" cy=".4" r=".9"><stop offset="0" stop-color="#fff4f1"/><stop offset="1" stop-color="#fbdcd8"/></radialGradient><rect width="${W}" height="${H}" fill="url(#m6)"/>`;
    s += `<g data-blk="deco">${halo(W * 0.05, H * 0.06, 130 * m, '#f6a5b0', 0.5)}${leaf(W * 0.09, H * 0.12, 60 * m, 18 * m, -50)}${petalFlower(W * 0.05, H * 0.15, 78 * m)}${petalFlower(W * 0.96, H * 0.06, 60 * m, '#fbc3c9')}${leaf(W * 0.06, H * 0.82, 80 * m, 22 * m, -60)}${rose(W * 0.06, H * 0.95, 100 * m, '#f08fa0', '#f7b6c1')}${rose(W * 0.96, H * 0.96, 90 * m, '#f08fa0', '#f7b6c1')}${leaf(W * 0.93, H * 0.84, 60 * m, 16 * m, -120)}${petalFlower(W * 0.98, H * 0.86, 40 * m, '#f7a8b4')}${heart(W * 0.9, H * 0.31, 2.4 * m, '#f59aa8', 0.9)}${heart(W * 0.85, H * 0.42, 1.6 * m, '#f59aa8', 0.9)}${heart(W * 0.87, H * 0.51, 1.5 * m, '#e8546c', 0.8, true)}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.36, H * 0.045, W * 0.28, H * 0.22, 'xMidYMid', '#333', 50 * m)}</g>`;
    s += `<g data-blk="badge">${txt(String(k.badge || 'Celebración por el'), W * 0.5, H * 0.4, { size: 34 * m, w: 400, anchor: 'middle', fill: R })}</g>`;
    s += `<g data-blk="title">${txt('Día de la', W * 0.55, H * 0.505, { size: 100 * m, fam: 'Great Vibes', w: 400, anchor: 'middle', fill: R })}${txt(String(k.title || 'Madre'), W * 0.47, H * 0.63, { size: 250 * m, fam: 'Great Vibes', w: 400, anchor: 'middle', fill: R })}</g>`;
    const rb = String(k.sideText || 'Un homenaje al amor más grande');
    s += `<g data-blk="note"><path d="M${W * 0.2} ${H * 0.655} h${W * 0.6} v${H * 0.065} h${-W * 0.6}z" fill="${R}" opacity=".95"/><path d="M${W * 0.2} ${H * 0.655} l${-W * 0.03} ${H * 0.0325} l${W * 0.03} ${H * 0.0325}z M${W * 0.8} ${H * 0.655} l${W * 0.03} ${H * 0.0325} l${-W * 0.03} ${H * 0.0325}z" fill="#c63f58"/>${txt(rb + '  ♥', W * 0.5, H * 0.7, { size: fitW(rb, 44 * m, W * 0.52, 500), w: 500, anchor: 'middle', it: true })}</g>`;
    s += `<g data-blk="body">${para(k.body || '“Mamá: tu amor es el primer abrazo, el mejor refugio y la fuerza más grande del mundo”.', W * 0.25, H * 0.77, W * 0.5, H * 0.16, { max: 40 * m, min: 14, weight: 400, fill: '#5a4a48', acc: R, accWeight: 700, anchor: 'middle', lh: 1.25 }).svg}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};
