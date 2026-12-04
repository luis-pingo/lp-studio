// Réplicas de 5 referencias: 2 de Navidad (cómo participar / premios) y 3 institucionales (trío de fotos, mapa del Perú, mujer afroperuana).
import { doc } from '../engine/svg.js';
import { PERU_PATH, PERU_ASPECT } from '../data/peruMap.js';
import { richPara, photoFrame } from '../engine/parts.js';
import { FX, txt, fitW, lines, logoImg, snowflake, star5, ball, fir, grain, halo, bokeh, dashedSlot, rnd } from './navidad.js';

export const para = (t, x, y, w, h, o) => richPara(String(t || ''), x, y, w, h, o);
export const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const FX2 = FX + '<filter id="r6cr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".011 .014" numOctaves="4" seed="6" result="n"/><feDiffuseLighting in="n" lighting-color="#ffffff" surfaceScale="2.4"><feDistantLight azimuth="40" elevation="64"/></feDiffuseLighting></filter><filter id="r6sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000" flood-opacity=".3"/></filter>';

/** Pestaña blanca de marca colgando arriba al centro. */
export const tab = (c, W, H, wFrac, hFrac, fs) => {
  const x0 = W * (0.5 - wFrac / 2), x1 = W * (0.5 + wFrac / 2), h = H * hFrac, r = Math.min(W * wFrac * 0.45, h * 0.7);
  return `<g data-blk="logo"><path d="M${x0} -4 V${h - r} Q${x0} ${h} ${x0 + r} ${h} H${x1 - r} Q${x1} ${h} ${x1} ${h - r} V-4Z" fill="#fff" filter="url(#r6sh)"/>${logoImg(c, x0 + W * wFrac * 0.12, h * 0.1, W * wFrac * 0.76, h * 0.72, 'xMidYMid', '#444', fs)}</g>`;
};
/** Icono de calendario con día y mes. */
export const cal = (x, y, s, day, mon, col, fillBg = 'none', tc = col) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="12" width="120" height="108" rx="16" fill="${fillBg}" stroke="${col}" stroke-width="9"/>${[22, 48, 74, 100].map((a) => `<rect x="${a - 5}" y="0" width="10" height="26" rx="5" fill="${col}"/>`).join('')}<text x="60" y="78" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="46" fill="${tc}">${esc(day)}</text><text x="60" y="104" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="24" fill="${tc}">${esc(mon)}</text></g>`;
/** Iconos de redes (f, instagram, web). */
export const socials = (x, y, r, col, ic = '#fff') => `<g fill="none" stroke="${col}" stroke-width="${r * 0.16}" stroke-linecap="round"><circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><text x="${x}" y="${y + r * 0.62}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${r * 1.7}" fill="${ic}" stroke="none">f</text><rect x="${x + r * 2.4 - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" rx="${r * 0.6}" fill="${col}"/><rect x="${x + r * 2.4 - r * 0.55}" y="${y - r * 0.55}" width="${r * 1.1}" height="${r * 1.1}" rx="${r * 0.32}" stroke="${ic}"/><circle cx="${x + r * 2.4}" cy="${y}" r="${r * 0.27}" stroke="${ic}"/><circle cx="${x + r * 4.8}" cy="${y}" r="${r}" fill="${col}" stroke="${ic}"/><ellipse cx="${x + r * 4.8}" cy="${y}" rx="${r * 0.42}" ry="${r}" stroke="${ic}"/><path d="M${x + r * 3.8} ${y}H${x + r * 5.8}" stroke="${ic}"/></g>`;

/** Guirnalda navideña superior: ramas, luces, bolas, copos y estrellas. */
const garland = (W, H, m) => {
  let s = '<g data-blk="deco">';
  [[-0.03, -0.01, 430, 14, '#2d6a3a'], [-0.03, 0.02, 330, 30, '#3a8040'], [1.03, -0.01, 430, 166, '#2d6a3a'], [1.03, 0.02, 330, 150, '#3a8040']].forEach(([a, b, l, an, col]) => (s += fir(W * a, H * b, l * m, an, col, 14)));
  [[0.2, -0.01, 360, 8], [0.62, -0.01, 360, 172]].forEach(([a, b, l, an]) => (s += fir(W * a, H * b, l * m, an, '#255a30', 12)));
  const pts = Array.from({ length: 9 }, (_, i) => [W * (i / 8), H * (0.075 + 0.05 * Math.sin((i / 8) * Math.PI))]);
  s += `<path d="M0 ${H * 0.045} Q${W * 0.5} ${H * 0.16} ${W} ${H * 0.045}" stroke="#fff" stroke-opacity=".8" stroke-width="${2.4 * m}" fill="none"/>`;
  for (let i = 1; i < 9; i++) { const x = W * (i / 9), y = H * 0.045 + (H * 0.115) * 4 * (i / 9) * (1 - i / 9) * 0.55 + 6 * m; s += halo(x, y, 28 * m, '#ffe08a', 0.8) + `<circle cx="${x}" cy="${y}" r="${9 * m}" fill="#fff6c8"/>`; }
  s += ball(W * 0.26, H * 0.105, 38 * m, '#d9ad4a', 0, '#caa13d') + ball(W * 0.74, H * 0.1, 36 * m, '#d9ad4a', 0, '#caa13d') + ball(W * 0.4, H * 0.025, 28 * m, '#b11a22', 0, '#caa13d') + ball(W * 0.62, H * 0.03, 26 * m, '#b11a22', 0, '#caa13d');
  s += ball(W * 0.09, H * 0.27, 62 * m, '#d9ad4a', 0, '#caa13d', true) + ball(W * 0.03, H * 0.37, 56 * m, '#d9ad4a', 0, '#caa13d', true) + ball(W * 0.91, H * 0.26, 62 * m, '#d9ad4a', 0, '#caa13d', true) + ball(W * 0.97, H * 0.36, 56 * m, '#d9ad4a', 0, '#caa13d', true);
  s += snowflake(W * 0.07, H * 0.12, 50 * m, '#e0b95a', 2.4 * m, 0.95) + snowflake(W * 0.93, H * 0.12, 50 * m, '#e0b95a', 2.4 * m, 0.95) + [[0.03, 0.04, 20], [0.28, 0.16, 20], [0.56, 0.17, 22], [0.84, 0.1, 22], [0.96, 0.05, 18]].map(([a, b, r]) => star5(W * a, H * b, r * m, '#f7d054')).join('') + '</g>';
  return s;
};
export const redBg = (W, H, id) => `<radialGradient id="${id}" cx=".5" cy=".48" r=".85"><stop offset="0" stop-color="#e8212c"/><stop offset=".55" stop-color="#b3101c"/><stop offset="1" stop-color="#62040d"/></radialGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;

/** QR de relleno (marcador visual hasta que subas el tuyo como foto). */
const fakeQr = (x, y, sz) => { const n = 25, u = sz / n; let s = `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="#fff"/>`; const fin = (a, b) => `<rect x="${x + a * u}" y="${y + b * u}" width="${7 * u}" height="${7 * u}" fill="#111"/><rect x="${x + (a + 1) * u}" y="${y + (b + 1) * u}" width="${5 * u}" height="${5 * u}" fill="#fff"/><rect x="${x + (a + 2) * u}" y="${y + (b + 2) * u}" width="${3 * u}" height="${3 * u}" fill="#111"/>`; s += fin(1, 1) + fin(17, 1) + fin(1, 17); let seed = 7; const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const inF = (i < 9 && j < 9) || (i > 15 && j < 9) || (i < 9 && j > 15); if (!inF && r() > 0.52) s += `<rect x="${x + i * u}" y="${y + j * u}" width="${u}" height="${u}" fill="#111"/>`; } return s; };

/* ───────────── 1 · Cómo participar (pasos + QR) ───────────── */
export const navParticipa = {
  id: 'navParticipa', name: 'Navidad · Cómo participar con pasos y QR', desc: 'Rojo con guirnalda de luces, bolas y copos dorados, pestaña de marca, título, dos pasos con números grandes y espacio para tu QR (súbelo como foto).', fonts: ['Poppins'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = redBg(W, H, 'rp1') + bokeh(W, H, 10, '#ff8a8a', 40 * m, 0.1) + garland(W, H, m) + tab(c, W, H, 0.27, 0.17, 30 * m);
    const t = String(k.title || '¿CÓMO PARTICIPAR?');
    s += `<g data-blk="title">${txt(t, W / 2, H * 0.265, { size: fitW(t, 90 * m, W * 0.8, 800), fam: 'Poppins', w: 700, anchor: 'middle' })}</g>`;
    const steps = (k.points && k.points.length ? k.points : ['Síguenos en redes sociales', 'Completa nuestra encuesta']).slice(0, 3);
    s += '<g data-blk="body">' + steps.map((p, i) => { const y = H * (0.33 + i * 0.13); return txt(String(i + 1), W * 0.27, y + 110 * m, { size: 170 * m, fam: 'Poppins', w: 300, anchor: 'middle' }) + para(p, W * 0.34, y + 14 * m, W * 0.44, 110 * m, { max: 52 * m, min: 18, weight: 500, fill: '#fff', lh: 1.15 }).svg; }).join('') + '</g>';
    const q = W * 0.36, qx = (W - q) / 2, qy = H * (steps.length > 2 ? 0.72 : 0.6);
    s += `<g data-blk="photo" filter="url(#r6sh)">${c.photo ? `<rect x="${qx - 14 * m}" y="${qy - 14 * m}" width="${q + 28 * m}" height="${q + 28 * m}" fill="#fff"/><image href="${c.photo}" x="${qx}" y="${qy}" width="${q}" height="${q}" preserveAspectRatio="xMidYMid meet"/>` : fakeQr(qx, qy, q)}</g>`;
    if (!c.photo) s += txt('Sube tu QR como foto', W / 2, qy + q + 40 * m, { size: 24 * m, w: 600, anchor: 'middle', op: 0.75 });
    return doc(c, FX2, s + grain(W, H, 0.07));
  },
};

/* ───────────── 2 · Regala momentos (dos premios) ───────────── */
export const navPremios = {
  id: 'navPremios', name: 'Navidad · Dos premios con fechas de participación', desc: 'Rojo con guirnalda y pestaña de marca, titular en cursiva blanco y dorado, dos fotos de premio y cápsulas naranjas con las fechas.', fonts: ['Lobster', 'Poppins'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = redBg(W, H, 'rp2') + garland(W, H, m) + tab(c, W, H, 0.27, 0.17, 30 * m);
    s += `<g data-blk="title">${txt(String(k.title || 'Regala momentos,'), W / 2, H * 0.285, { size: fitW(k.title || 'Regala momentos,', 118 * m, W * 0.8, 400), fam: 'Lobster', w: 400, anchor: 'middle' })}${txt(String(k.badge || 'comparte sonrisas'), W / 2, H * 0.355, { size: fitW(k.badge || 'comparte sonrisas', 118 * m, W * 0.8, 400), fam: 'Lobster', w: 400, anchor: 'middle', fill: '#ffb84d' })}</g>`;
    const pr = (k.points && k.points.length ? k.points : ['Premio noviembre|Gana un pack de chocolates|Participa del 10 al 31 noviembre', 'Premio diciembre|Gana una cámara instantánea|Participa del 1 al 31 diciembre']).slice(0, 2);
    const ph = [c.photo, (c.photos && c.photos[1]) || (c.photos && c.photos[0] !== c.photo ? c.photos[0] : '')];
    s += '<g data-blk="body">' + pr.map((p, i) => {
      const [a, b, d] = p.split('|'), cx = W * (i ? 0.73 : 0.27), bw = W * 0.4, bx = cx - bw / 2, by = H * 0.4, bh = H * 0.33;
      let g = ph[i] ? `<image href="${ph[i]}" x="${bx}" y="${by}" width="${bw}" height="${bh}" preserveAspectRatio="xMidYMid meet"/>` : dashedSlot('Foto del premio', bx, by, bw, bh);
      g += txt(a || '', cx, H * 0.8, { size: fitW(a || '', 70 * m, bw, 400), fam: 'Lobster', w: 400, anchor: 'middle', fill: '#ffb84d' }) + txt(b || '', cx, H * 0.835, { size: fitW(b || '', 32 * m, bw, 500), fam: 'Poppins', w: 400, anchor: 'middle' });
      const pw = Math.min(bw * 1.02, W * 0.44); g += `<rect x="${cx - pw / 2}" y="${H * 0.855}" width="${pw}" height="${H * 0.045}" rx="${H * 0.023}" fill="#ffb84d"/>` + txt(d || '', cx, H * 0.886, { size: fitW(d || '', 29 * m, pw * 0.8, 500), fam: 'Poppins', w: 500, anchor: 'middle', fill: '#5a1a0a' });
      return g;
    }).join('') + '</g>';
    return doc(c, FX2, s + grain(W, H, 0.07));
  },
};

/* ───────────── 3 · Día conmemorativo con tres fotos ───────────── */
export const paper = (W, H) => `<rect width="${W}" height="${H}" fill="#fff" filter="url(#r6cr)"/><rect width="${W}" height="${H}" fill="#efece8" opacity=".55" style="mix-blend-mode:multiply"/>`;
const stripes = (c, W, H, m, tag) => {
  const R = c.brand.primary;
  return `<g data-blk="footer"><rect y="${H * 0.93}" width="${W}" height="${H * 0.07}" fill="${R}"/><rect y="${H * 0.943}" width="${W}" height="${H * 0.044}" fill="#fff"/>${socials(W * 0.17, H * 0.965, 12.5 * m, R)}${txt(String(tag).toUpperCase(), W * 0.56, H * 0.9715, { size: 22 * m, fam: 'Playfair Display', w: 600, anchor: 'middle', fill: '#6b2a2a', ls: 5 * m })}</g>`;
};
export const patTrio = {
  id: 'patTrio', name: 'Fecha cívica · Tres fotos, cursiva y título rojo', desc: 'Papel arrugado claro, pestaña redonda con marca, tres fotos, «Día de la» en cursiva con calendario, título condensado rojo, párrafo y franja inferior con redes.', fonts: ['Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 1080, R = c.brand.primary;
    let s = paper(W, H);
    const x0 = W * 0.335, x1 = W * 0.665, hh = H * 0.185; s += `<g data-blk="logo"><path d="M${x0} -4 V${H * 0.09} Q${x0} ${hh} ${W * 0.5} ${hh} Q${x1} ${hh} ${x1} ${H * 0.09} V-4Z" fill="#fff" filter="url(#r6sh)"/>${logoImg(c, W * 0.38, H * 0.025, W * 0.24, H * 0.12, 'xMidYMid', '#444', 30 * m)}</g>`;
    const ps = [c.photo, ...(c.photos || [])].filter(Boolean), pw = W * 0.272, gp = W * 0.008, px0 = (W - 3 * pw - 2 * gp) / 2;
    s += '<g data-blk="photo" filter="url(#r6sh)">' + [0, 1, 2].map((i) => photoFrame(c, ps[i % Math.max(ps.length, 1)] || '', px0 + i * (pw + gp), H * 0.22, pw, H * 0.28, { r: 0, stroke: '#fff', sw: 4 * m, label: 'Foto ' + (i + 1) }).replace('data-blk="photo"', 'data-blk="photo' + i + '"')).join('') + '</g>';
    const cl = String(k.big || '23|JULIO').split('|');
    s += `<g data-blk="badge">${txt(String(k.badge || 'Día de la'), W * 0.5, H * 0.625, { size: fitW(k.badge || 'Día de la', 170 * m, W * 0.5, 700), fam: 'Dancing Script', w: 500, anchor: 'end', fill: '#6b6a5c' })}${cal(W * 0.665, H * 0.54, 0.95 * m, cl[0], cl[1] || '', '#6b6a5c', '#6b6a5c', '#fff')}</g>`;
    const t = String(k.title || 'Fuerza Aérea del Perú');
    s += `<g data-blk="title">${txt(t, W * 0.5, H * 0.755, { size: fitW(t, 190 * m, W * 0.9, 900), fam: 'Barlow Condensed', w: 900, anchor: 'middle', fill: R })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'En el marco de esta fecha, saludamos a sus integrantes y reconocemos la labor que realizan a diario a favor de nuestra nación.', W * 0.08, H * 0.785, W * 0.84, H * 0.13, { max: 36 * m, min: 14, weight: 500, fill: '#5b5a52', acc: R, accWeight: 800, lh: 1.25, justify: true }).svg}</g>`;
    return doc(c, FX2, s + stripes(c, W, H, m, k.note || c.brand.name || 'Tu marca') + grain(W, H, 0.05));
  },
};

/* ───────────── 4 · Fiestas Patrias con mapa del Perú ───────────── */
export const peruPath = (x, y, w, h) => { const k = Math.min(w / (1000 * PERU_ASPECT), h / 1000), ox = x + (w - 1000 * PERU_ASPECT * k) / 2, oy = y + (h - 1000 * k) / 2; return PERU_PATH.replace(/([ML])([0-9.]+) ([0-9.]+)/g, (_, c, px, py) => c + (ox + px * k).toFixed(1) + ' ' + (oy + py * k).toFixed(1)); };
export const rosette = (x, y, r, R) => { let s = ''; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; s += `<circle cx="${(x + Math.cos(a) * r * 0.82).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.82).toFixed(1)}" r="${r * 0.2}" fill="${R}"/>`; } return s + `<circle cx="${x}" cy="${y}" r="${r * 0.78}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r * 0.52}" fill="${R}"/><circle cx="${x}" cy="${y}" r="${r * 0.24}" fill="#fff"/>`; };
export const patMapa = {
  id: 'patMapa', name: 'Fiestas Patrias · Mapa del Perú con collage de fotos', desc: 'Papel arrugado con bandera desvanecida, mapa del Perú relleno con tus fotos, «Felices» en cursiva, titular rojo, años de independencia con escarapela, ola bicolor y tab de redes.', fonts: ['Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 1080, R = c.brand.primary;
    let s = paper(W, H) + `<g opacity=".5"><path d="M0 0 L${W * 0.5} 0 L${W * 0.18} ${H} L0 ${H}Z" fill="${R}" opacity=".16"/><path d="M${W * 0.5} 0 L${W} 0 L${W} ${H * 0.55} L${W * 0.6} ${H}Z" fill="${R}" opacity=".12"/></g>`;
    const mx = W * 0.1, my = H * 0.09, mw = W * 0.74, mh = H * 0.82, mp = peruPath(mx, my, mw, mh);
    const ps = [c.photo, ...(c.photos || [])].filter(Boolean), tints = ['#c8d6ea', '#d9c7c2', '#cfd4c8', '#d9d3c0'];
    s += `<clipPath id="rpm"><path d="${mp}"/></clipPath><g data-blk="photo"><g clip-path="url(#rpm)">` + [0, 1, 2, 3].map((i) => { const y0 = my + mh * [0, 0.3, 0.52, 0.76][i], y1 = my + mh * [0.3, 0.52, 0.76, 1][i], src = ps.length ? ps[i % ps.length] : ''; return `<clipPath id="rpb${i}"><rect x="${mx}" y="${y0}" width="${mw}" height="${y1 - y0 + 2}"/></clipPath><g clip-path="url(#rpb${i})">` + (src ? `<image href="${src}" x="${mx}" y="${y0}" width="${mw}" height="${y1 - y0 + 2}" preserveAspectRatio="xMidYMid slice"/>` : `<rect x="${mx}" y="${y0}" width="${mw}" height="${y1 - y0}" fill="${tints[i]}"/>${txt('Foto ' + (i + 1), mx + mw * 0.5, (y0 + y1) / 2, { size: 40 * m, w: 700, anchor: 'middle', fill: '#fff', op: 0.9 })}`) + '</g>'; }).join('') + `</g><path d="${mp}" fill="none" stroke="#fff" stroke-width="${6 * m}" stroke-linejoin="round" filter="url(#r6sh)"/></g>`;
    const ft = String(k.title || 'Fiestas Patrias');
    s += `<g data-blk="title">${txt(String(k.badge || 'Felices'), W * 0.78, H * 0.37, { size: 130 * m, fam: 'Dancing Script', w: 600, anchor: 'middle', fill: R })}${txt(ft, W * 0.78, H * 0.425, { size: fitW(ft, 110 * m, W * 0.4, 900), fam: 'Barlow Condensed', w: 900, anchor: 'middle', fill: R })}</g>`;
    const yr = String(k.big || '205 años');
    s += `<g data-blk="big">${txt(yr, W * 0.07, H * 0.81, { size: fitW(yr, 170 * m, W * 0.44, 700), fam: 'Dancing Script', w: 700, fill: R })}${txt(String(k.sideText || 'de Independencia').toUpperCase(), W * 0.07, H * 0.845, { size: 30 * m, w: 900, fill: R, ls: 8 * m })}</g>`;
    s += `<g data-blk="deco"><path d="M${W * 0.02} ${H * 0.9} C${W * 0.2} ${H * 0.85} ${W * 0.3} ${H * 0.95} ${W * 0.5} ${H * 0.9} S${W * 0.52} ${H * 0.9} ${W * 0.52} ${H * 0.9}" stroke="${R}" stroke-width="${12 * m}" fill="none" stroke-linecap="round"/><path d="M${W * 0.02} ${H * 0.912} C${W * 0.2} ${H * 0.862} ${W * 0.3} ${H * 0.962} ${W * 0.5} ${H * 0.912}" stroke="#fff" stroke-width="${6 * m}" fill="none" stroke-linecap="round"/></g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.74, H * 0.04, W * 0.22, H * 0.1, 'xMaxYMid', '#555', 30 * m)}</g>`;
    s += `<g data-blk="footer"><path d="M${W * 0.08} ${H} V${H * 0.945} Q${W * 0.08} ${H * 0.92} ${W * 0.13} ${H * 0.92} H${W * 0.87} Q${W * 0.92} ${H * 0.92} ${W * 0.92} ${H * 0.945} V${H}Z" fill="#fff" filter="url(#r6sh)"/>${socials(W * 0.17, H * 0.958, 12.5 * m, R)}${txt(String(k.note || c.brand.name || 'Tu marca').toUpperCase(), W * 0.6, H * 0.9645, { size: 21 * m, fam: 'Playfair Display', w: 600, anchor: 'middle', fill: '#6b2a2a', ls: 4 * m })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* ───────────── 5 · Día de la mujer afroperuana (perfil + patrón) ───────────── */
export const patAfro = {
  id: 'patAfro', name: 'Fecha cívica · Perfil ilustrado y patrón de trazos', desc: 'Fondo blanco con patrón de trazos, cabecera con marca, cursiva con calendario, título rojo enorme, zigzag con puntos, párrafo, silueta ilustrada a la derecha (o tu foto) y franja olivo.', fonts: ['Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 1080, R = c.brand.primary;
    let s = `<pattern id="rpa" width="${150 * m}" height="${90 * m}" patternUnits="userSpaceOnUse"><g stroke="#d5d2cc" stroke-width="${3 * m}" stroke-linecap="round"><path d="M${10 * m} ${20 * m}h${40 * m}M${10 * m} ${34 * m}h${40 * m}M${10 * m} ${48 * m}h${40 * m}M${66 * m} ${10 * m}v${30 * m}M${80 * m} ${10 * m}v${30 * m}M${94 * m} ${10 * m}v${30 * m}M${70 * m} ${62 * m}h${50 * m}M${70 * m} ${74 * m}h${50 * m}"/></g></pattern><rect width="${W}" height="${H}" fill="#fff"/><rect y="${H * 0.15}" width="${W}" height="${H * 0.85}" fill="url(#rpa)"/><rect y="${H * 0.15}" width="${W}" height="${6 * m}" fill="#000" opacity=".08"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.015, W * 0.4, H * 0.115, 'xMidYMid', '#555', 34 * m)}</g>`;
    const px = W * 0.5, py = H * 0.15;
    if (c.photo) s += `<clipPath id="rpap"><rect x="${px}" y="${py}" width="${W - px}" height="${H * 0.82}"/></clipPath><g data-blk="photo" clip-path="url(#rpap)"><image href="${c.photo}" x="${px}" y="${py}" width="${W - px}" height="${H * 0.82}" preserveAspectRatio="xMidYMid slice"/></g>`;
    else s += `<g data-blk="photo"><ellipse cx="${W * 0.86}" cy="${H * 0.31}" rx="${W * 0.27}" ry="${H * 0.17}" fill="#150a05"/><circle cx="${W * 0.72}" cy="${H * 0.37}" r="${W * 0.07}" fill="#150a05"/><path d="M${W * 0.72} ${H * 0.33} C${W * 0.7} ${H * 0.43} ${W * 0.66} ${H * 0.49} ${W * 0.6} ${H * 0.535} C${W * 0.572} ${H * 0.556} ${W * 0.585} ${H * 0.575} ${W * 0.6} ${H * 0.585} C${W * 0.58} ${H * 0.6} ${W * 0.585} ${H * 0.612} ${W * 0.605} ${H * 0.62} C${W * 0.59} ${H * 0.635} ${W * 0.6} ${H * 0.655} ${W * 0.635} ${H * 0.665} C${W * 0.66} ${H * 0.7} ${W * 0.7} ${H * 0.74} ${W * 0.77} ${H * 0.77} C${W * 0.8} ${H * 0.86} ${W * 0.78} ${H * 0.95} ${W * 0.74} ${H * 0.975} H${W} V${H * 0.5} C${W * 0.9} ${H * 0.4} ${W * 0.78} ${H * 0.3} ${W * 0.72} ${H * 0.33}Z" fill="#2d1608"/><path d="M${W * 0.78} ${H * 0.97} C${W * 0.8} ${H * 0.86} ${W * 0.8} ${H * 0.8} ${W * 0.74} ${H * 0.72} L${W} ${H * 0.62} V${H * 0.97}Z" fill="#4a2410"/><ellipse cx="${W * 0.8}" cy="${H * 0.5}" rx="${W * 0.06}" ry="${H * 0.03}" fill="#6d3a1f" opacity=".7"/><path d="M${W * 0.745} ${H * 0.42} Q${W * 0.78} ${H * 0.435} ${W * 0.82} ${H * 0.42}" stroke="#150a05" stroke-width="${5 * m}" fill="none"/><path d="M${W * 0.68} ${H * 0.385} Q${W * 0.73} ${H * 0.37} ${W * 0.78} ${H * 0.395}" stroke="#150a05" stroke-width="${9 * m}" fill="none" stroke-linecap="round"/><path d="M${W * 0.6} ${H * 0.585} Q${W * 0.62} ${H * 0.6} ${W * 0.65} ${H * 0.592}" stroke="#4a1f10" stroke-width="${10 * m}" fill="none" stroke-linecap="round"/></g>`;
    s += `<g data-blk="badge">${txt(String(k.badge || 'Día de la mujer'), W * 0.04, H * 0.345, { size: fitW(k.badge || 'Día de la mujer', 100 * m, W * 0.43, 600), fam: 'Dancing Script', w: 500, fill: '#6b6a5c' })}${cal(W * 0.465, H * 0.3, 0.8 * m, ...(String(k.big || '25|JULIO').split('|').concat(['']).slice(0, 2)), '#6b6a5c', '#6b6a5c', '#fff')}</g>`;
    const t = String(k.title || 'Afroperuana');
    s += `<g data-blk="title">${txt(t, W * 0.04, H * 0.455, { size: fitW(t, 190 * m, W * 0.55, 900), fam: 'Barlow Condensed', w: 900, fill: R })}</g>`;
    const zz = Array.from({ length: 12 }, (_, i) => `${i ? 'L' : 'M'}${W * 0.04 + (W * 0.55 / 11) * i} ${H * (i % 2 ? 0.5 : 0.52)}`).join(' ');
    s += `<g data-blk="deco"><path d="${zz}" stroke="${R}" stroke-width="${5 * m}" fill="none" stroke-linejoin="round"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${W * 0.04 + (W * 0.55 / 11) * i}" cy="${H * (i % 2 ? 0.54 : 0.495)}" r="${4.5 * m}" fill="${R}"/>`).join('')}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Hoy conmemoramos a quienes, a través de su gastronomía, tradiciones, lucha social, valentía y resiliencia, han construido un legado histórico que perdura y forma parte de la identidad de nuestro país.', W * 0.04, H * 0.56, W * 0.52, H * 0.3, { max: 38 * m, min: 14, weight: 500, fill: '#5b5a52', acc: R, accWeight: 800, lh: 1.25, justify: true }).svg}</g>`;
    s += `<g data-blk="footer"><rect y="${H * 0.965}" width="${W}" height="${H * 0.035}" fill="#625b4a"/><path d="M0 ${H * 0.965} H${W * 0.2} L${W * 0.22} ${H * 0.935} H0Z" fill="#625b4a"/><path d="M${W * 0.225} ${H * 0.965} L${W * 0.245} ${H * 0.935} H${W * 0.55} L${W * 0.54} ${H * 0.965}Z" fill="${R}" opacity=".95"/>${txt(String(k.note || c.brand.name || 'Tu marca').toUpperCase(), W * 0.62, H * 0.9885, { size: 19 * m, fam: 'Playfair Display', w: 600, anchor: 'middle', ls: 5 * m })}<g transform="translate(0 ${H * 0.065}) scale(1)">${socials(W * 0.06, H * 0.9, 13 * m, '#fff', '#625b4a')}</g></g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};
