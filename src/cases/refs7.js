// Fiestas Patrias · 5 réplicas más (número 28 con foto, programa oficial, cielo con mapa, rojo con globos, mapa-paisaje).
import { doc } from '../engine/svg.js';
import { FLAG_URI } from '../data/peruFlag.js';
import { FX2, para, esc, paper, peruPath, socials } from './refs6.js';
import { txt, fitW, lines, logoImg, grain, halo, bokeh } from './navidad.js';

const RED = '#d91023';
/** Cinta bicolor ondulada (rojo-blanco-rojo). */
const wave = (x0, y0, x1, y1, amp, n = 3) => { let p = `M${x0} ${y0}`; const dx = (x1 - x0) / (n * 2), dy = (y1 - y0) / (n * 2); for (let i = 0; i < n * 2; i++) p += ` Q${(x0 + dx * (i + 0.5)).toFixed(1)} ${(y0 + dy * (i + 0.5) + (i % 2 ? amp : -amp)).toFixed(1)} ${(x0 + dx * (i + 1)).toFixed(1)} ${(y0 + dy * (i + 1)).toFixed(1)}`; return p; };
const ribbon = (d, w, blur = false, col = RED) => `<g${blur ? ' filter="url(#nvB4)"' : ''}><path d="${d}" stroke="#000" stroke-opacity=".18" stroke-width="${w + 4}" fill="none" stroke-linecap="round" transform="translate(0 ${w * 0.18})"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="${w * 0.42}" fill="none" stroke-linecap="round"/></g>`;
/** Bandera oficial del Perú (archivo real, con escudo) con pliegues de sombra. */
const flag = (x, y, w, h, id) => `<g><clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id}c)"><image href="${FLAG_URI}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".18" stop-color="#fff" stop-opacity=".12"/><stop offset=".34" stop-color="#000" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#000" stop-opacity=".2"/><stop offset=".88" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/></g></g>`;
const leaf = (x, y, rx, ry, rot, c1 = '#58b04a', c2 = '#2f8a35') => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="${c1}"/><path d="M${-rx} 0 H${rx}" stroke="${c2}" stroke-width="${ry * 0.12}"/></g>`;
const confetti = (W, H, n, seed = 5) => { let s = '', a = seed; const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280); for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, c = ['#d91023', '#d91023', '#bdbdbd'][i % 3], rot = Math.floor(r() * 180); s += `<path d="M0 0 q${8 + r() * 8} ${-10} ${14 + r() * 12} 0 t${14 + r() * 12} 0" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${rot})" stroke="${c}" stroke-width="${3 + r() * 3}" fill="none" stroke-linecap="round" opacity=".8"/>`; } return `<g data-blk="deco">${s}</g>`; };
const balloon = (x, y, rx, ry, col, id, op = 1) => `<g opacity="${op}"><radialGradient id="${id}" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".18" stop-color="${col}"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/><path d="M${x - rx * 0.1} ${y + ry} l${rx * 0.12} ${ry * 0.1} l${-rx * 0.22} 0Z" fill="${col}"/></g>`;
const fireworks = (x, y, r, col = '#fff') => { let s = ''; for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, r0 = r * (0.18 + (i % 3) * 0.08), r1 = r * (0.7 + (i % 4) * 0.1); s += `<line x1="${(x + Math.cos(a) * r0).toFixed(1)}" y1="${(y + Math.sin(a) * r0).toFixed(1)}" x2="${(x + Math.cos(a) * r1).toFixed(1)}" y2="${(y + Math.sin(a) * r1).toFixed(1)}"/><circle cx="${(x + Math.cos(a) * r1 * 1.08).toFixed(1)}" cy="${(y + Math.sin(a) * r1 * 1.08).toFixed(1)}" r="${r * 0.025}" fill="${col}" stroke="none"/>`; } return `<g stroke="${col}" stroke-width="${r * 0.02}" stroke-linecap="round" opacity=".95">${halo(x, y, r * 0.5, col, 0.35)}${s}</g>`; };
const notch = (x, y, w, h, col, nt = 0.18) => `<path d="M${x} ${y} H${x + w} L${x + w - h * nt} ${y + h / 2} L${x + w} ${y + h} H${x} L${x + h * nt} ${y + h / 2}Z" fill="${col}"/>`;

/* ───────────── 1 · «28» con foto dentro de los números y bandera ───────────── */
export const patVeintiocho = {
  id: 'patVeintiocho', name: 'Fiestas Patrias · 28 con foto dentro y bandera', desc: 'Fondo gris con foto desvanecida, número 28 gigante relleno con tu foto, cinta verde «JULIO», frase con palabras resaltadas, «Perú» multicolor y bandera con pliegues a la derecha.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 2048;
    let s = `<linearGradient id="v1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#85878b"/><stop offset="1" stop-color="#c3c5c8"/></linearGradient><rect width="${W}" height="${H}" fill="url(#v1)"/>`;
    if (c.photo) s += `<mask id="v1m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><linearGradient id="v1g" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#000"/><stop offset=".6" stop-color="#fff"/></linearGradient><rect width="${W}" height="${H}" fill="url(#v1g)"/></mask><image href="${c.photo}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" opacity=".3" mask="url(#v1m)" style="filter:grayscale(.4)"/>`;
    s += `<g data-blk="deco">${confetti(W * 0.7, H, 16, 9)}</g>`;
    s += `<g data-blk="deco">${ribbon(wave(-30 * m, 20 * m, 330 * m, 40 * m, 40 * m, 2), 46 * m)}</g>`;
    const big = String(k.big || '28'), fs = H * 0.52, tx = W * 0.35, ty = H * 0.44;
    const T = (extra) => `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${fs}" letter-spacing="${-fs * 0.06}" ${extra}>${esc(big)}</text>`;
    s += `<g data-blk="big"><clipPath id="v1c">${T('')}</clipPath>` + (c.photo ? `<g filter="url(#r6sh)">${T('fill="#fff"')}</g><g clip-path="url(#v1c)"><image href="${c.photo}" x="${W * 0.08}" y="${H * 0.1}" width="${W * 0.55}" height="${H * 0.36}" preserveAspectRatio="xMidYMid slice"/></g>` : `<g filter="url(#r6sh)">${T('fill="#fff"')}</g><g clip-path="url(#v1c)"><rect x="${W * 0.08}" y="${H * 0.1}" width="${W * 0.55}" height="${H * 0.36}" fill="#d8d9dc"/><rect x="${W * 0.08}" y="${H * 0.1}" width="${W * 0.55}" height="${H * 0.14}" fill="${RED}" opacity=".85"/></g>`) + T(`fill="none" stroke="#fff" stroke-width="${10 * m}" stroke-linejoin="round"`) + '</g>';
    const jy = H * 0.465, jw = W * 0.3;
    s += `<g data-blk="badge">${notch(W * 0.35 - jw / 2, jy, jw, H * 0.075, '#0fa23a')}${txt(String(k.sideText || 'JULIO'), W * 0.35, jy + H * 0.056, { size: 84 * m, w: 900, anchor: 'middle' })}</g>`;
    s += `<g data-blk="body">${para(k.body || '“Somos tus hijos, y nos **uniremos.**\nY así **triunfaremos** contigo”', W * 0.06, H * 0.58, W * 0.56, H * 0.27, { max: 78 * m, min: 18, weight: 400, fill: '#14214b', acc: '#14214b', accWeight: 900, anchor: 'start', lh: 1.15 }).svg}</g>`;
    s += `<g data-blk="title">${txt(String(k.title || 'Perú'), W * 0.35, H * 0.95, { size: 190 * m, fam: 'Lilita One', w: 400, anchor: 'middle', fill: '#f0505e', stroke: '#2a2f6a', sw: 6 * m })}</g>`;
    const fx = W * 0.66; s += `<g data-blk="deco"><path d="M${fx} 0 H${W} V${H} H${W * 0.7} Q${W * 0.66} ${H * 0.5} ${fx} 0Z" fill="#fff"/>${flag(W * 0.58, 0, W * 0.44, H, 'v1f')}<path d="M${W * 0.66} 0 Q${W * 0.69} ${H * 0.55} ${W * 0.78} ${H * 0.52} L${W * 0.66} ${H}Z" fill="#000" opacity=".25"/></g>`;
    s += `<g data-blk="logo"><rect x="${W * 0.775}" y="${H * 0.05}" width="${W * 0.2}" height="${H * 0.13}" rx="${22 * m}" fill="#fff" filter="url(#r6sh)"/>${logoImg(c, W * 0.79, H * 0.065, W * 0.17, H * 0.1, 'xMidYMid', '#555', 32 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* ───────────── 2 · Programa oficial con banderas y laureles ───────────── */
export const patPrograma = {
  id: 'patPrograma', name: 'Fiestas Patrias · Programa oficial con banderas y 202 grande', desc: 'Blanco con cintas arriba, banderas cruzadas con laureles, cinta «Felices Fiestas Patrias», nombre en granate, número degradado con «AÑOS», programa con barras de fecha y hora y tres marcas abajo.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080, DR = '#7a1420';
    let s = `<radialGradient id="p2" cx=".5" cy=".4" r=".9"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eeeeee"/></radialGradient><rect width="${W}" height="${H}" fill="url(#p2)"/>`;
    s += `<g data-blk="deco">${ribbon(wave(-20 * m, 170 * m, 240 * m, 20 * m, 50 * m, 2), 30 * m)}${ribbon(wave(W * 0.7, 10 * m, W + 20 * m, 160 * m, 40 * m, 3), 30 * m)}</g>`;
    const cx = W * 0.5, fy = H * 0.07; let g = '';
    [[-1, -14], [1, 14]].forEach(([d, a]) => { g += `<g transform="translate(${cx + d * W * 0.05} ${fy + H * 0.12}) rotate(${a})"><line x1="0" y1="${H * 0.12}" x2="0" y2="${-H * 0.04}" stroke="#d3a94a" stroke-width="${5 * m}"/><g transform="translate(${d > 0 ? 0 : -W * 0.14} ${-H * 0.04})">${flag(0, 0, W * 0.14, H * 0.09, 'p2f' + (d > 0 ? 'a' : 'b'))}</g></g>`; });
    for (let i = 0; i < 4; i++) g += leaf(cx - W * 0.2 - i * 6 * m, fy + H * 0.06 + i * 18 * m, 54 * m, 22 * m, -35 + i * 14) + leaf(cx + W * 0.2 + i * 6 * m, fy + H * 0.06 + i * 18 * m, 54 * m, 22 * m, 215 - i * 14);
    for (let i = 0; i < 3; i++) g += leaf(cx - W * 0.06 + i * W * 0.06, fy + H * 0.21, 50 * m, 20 * m, i === 1 ? 90 : i === 0 ? 20 : 160);
    s += `<g data-blk="deco" filter="url(#r6sh)">${g}</g>`;
    const bw = W * 0.5, by = H * 0.285; s += `<g data-blk="badge">${notch(cx - bw / 2, by, bw, H * 0.043, DR, 0.2)}${txt(String(k.badge || 'FELICES FIESTAS PATRIAS'), cx, by + H * 0.032, { size: fitW(k.badge || 'FELICES FIESTAS PATRIAS', 36 * m, bw * 0.88, 900), w: 900, anchor: 'middle' })}</g>`;
    const t = String(k.title || c.brand.name || 'TU NEGOCIO').toUpperCase();
    s += `<g data-blk="title">${txt(t, cx, H * 0.375, { size: fitW(t, 70 * m, W * 0.7, 900), w: 900, anchor: 'middle', fill: DR })}</g>`;
    const num = String(k.big || '202');
    s += `<linearGradient id="p2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0152b"/><stop offset="1" stop-color="#7a1420"/></linearGradient><g data-blk="big">${txt(num, cx, H * 0.58, { size: fitW(num, 270 * m, W * 0.6, 900), w: 900, anchor: 'middle', fill: 'url(#p2g)' })}<rect x="${W * 0.7}" y="${H * 0.4}" width="${W * 0.075}" height="${H * 0.03}" rx="${8 * m}" fill="#f3c332"/>${txt('AÑOS', W * 0.7375, H * 0.423, { size: 22 * m, w: 900, anchor: 'middle', fill: '#fff' })}${txt(String(k.sideText || 'DE INDEPENDENCIA NACIONAL'), cx, H * 0.63, { size: fitW(k.sideText || 'DE INDEPENDENCIA NACIONAL', 46 * m, W * 0.55, 800), w: 800, anchor: 'middle', fill: DR })}</g>`;
    s += `<g data-blk="note">${txt(String(k.note || 'PROGRAMA OFICIAL'), cx, H * 0.695, { size: fitW(k.note || 'PROGRAMA OFICIAL', 58 * m, W * 0.6, 900), w: 900, anchor: 'middle', fill: '#4d0f16' })}${txt(String(k.body || 'Ceremonia Central por Fiestas Patrias'), cx, H * 0.735, { size: fitW(k.body || 'Ceremonia Central por Fiestas Patrias', 30 * m, W * 0.6, 800), w: 800, anchor: 'middle', fill: '#4d0f16' })}</g>`;
    const pt = (k.points && k.points.length ? k.points : ['LUNES 24 DE JULIO', 'HORA.- 09.00 A.M', 'Lugar.- Sede principal']), bx = W * 0.21, bwid = W * 0.58, by2 = H * 0.76, bh = H * 0.036;
    s += `<linearGradient id="p2y" x1="0" x2="1"><stop offset="0" stop-color="#f0c333"/><stop offset="1" stop-color="#e6b020"/></linearGradient><g data-blk="points"><rect x="${bx}" y="${by2}" width="${bwid * 0.5}" height="${bh}" fill="${DR}"/><rect x="${bx + bwid * 0.5}" y="${by2}" width="${bwid * 0.5}" height="${bh}" fill="url(#p2y)"/>${txt(pt[0] || '', bx + bwid * 0.25, by2 + bh * 0.72, { size: fitW(pt[0] || '', 28 * m, bwid * 0.44, 900), w: 900, anchor: 'middle' })}${txt(pt[1] || '', bx + bwid * 0.75, by2 + bh * 0.72, { size: fitW(pt[1] || '', 28 * m, bwid * 0.44, 900), w: 900, anchor: 'middle' })}${txt(pt[2] || '', cx, by2 + bh + H * 0.034, { size: fitW(pt[2] || '', 28 * m, bwid, 800), w: 800, anchor: 'middle', fill: '#4d0f16' })}</g>`;
    s += `<g data-blk="logo"><line x1="${W * 0.345}" y1="${H * 0.865}" x2="${W * 0.335}" y2="${H * 0.935}" stroke="#bbb" stroke-width="${2 * m}"/><line x1="${W * 0.655}" y1="${H * 0.865}" x2="${W * 0.645}" y2="${H * 0.935}" stroke="#bbb" stroke-width="${2 * m}"/>${c.brand.logo ? logoImg(c, W * 0.06, H * 0.87, W * 0.26, H * 0.06, 'xMinYMid', DR, 32 * m) : ''}${txt(c.brand.name || 'Tu marca', cx, H * 0.9, { size: 36 * m, w: 900, anchor: 'middle', fill: '#c28a1a' })}${txt(String(k.sideText2 || c.brand.slogan || 'a tu servicio'), cx, H * 0.925, { size: 22 * m, w: 700, anchor: 'middle', fill: '#6b5420' })}${txt('#' + String(c.brand.slogan || 'LaUniónHaceLaFuerza').replace(/\s+/g, ''), W * 0.72, H * 0.9, { size: 24 * m, w: 800, anchor: 'middle', fill: '#4d3a1a' })}</g>`;
    return doc(c, FX2, s + confetti(W, H * 0.8, 14, 3) + grain(W, H, 0.03));
  },
};

/* ───────────── 3 · Cielo con nubes, mapa con collage y textos serif ───────────── */
const sky = (W, H, m) => { let s = `<linearGradient id="s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1783d8"/><stop offset=".5" stop-color="#7fc3ee"/><stop offset=".62" stop-color="#e9edf0"/><stop offset="1" stop-color="#d9dadc"/></linearGradient><rect width="${W}" height="${H}" fill="url(#s3)"/>`; const cl = [[0.1, 0.16, 190, 40], [0.45, 0.07, 230, 48], [0.78, 0.2, 260, 60], [0.28, 0.33, 210, 50], [0.62, 0.4, 230, 50], [0.92, 0.4, 170, 40], [0.05, 0.42, 150, 34]]; cl.forEach(([a, b, rx, ry]) => { s += `<g filter="url(#nvB10)" fill="#fff" opacity=".85"><ellipse cx="${W * a}" cy="${H * b}" rx="${rx * m}" ry="${ry * m}"/><ellipse cx="${W * a + rx * 0.5 * m}" cy="${H * b - ry * 0.4 * m}" rx="${rx * 0.6 * m}" ry="${ry * 0.8 * m}"/></g>`; }); return s; };
export const patCielo = {
  id: 'patCielo', name: 'Fiestas Patrias · Cielo con nubes y mapa en collage', desc: 'Cielo azul con nubes difuminadas, pestaña azul con marca, mapa del Perú con tus fotos, «Felices» en cursiva roja, «Fiestas» gris y «Patrias» rojo en serif, barra de años, cintas y redes abajo.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = sky(W, H, m);
    s += `<g data-blk="logo"><rect x="${W * 0.4}" y="-4" width="${W * 0.2}" height="${H * 0.15}" fill="#1d4fa8" opacity=".92"/>${logoImg(c, W * 0.41, H * 0.03, W * 0.18, H * 0.08, 'xMidYMid', '#fff', 26 * m)}</g>`;
    const mx = W * 0.4, my = H * 0.2, mw = W * 0.5, mh = H * 0.62, mp = peruPath(mx, my, mw, mh), ps = [c.photo, ...(c.photos || [])].filter(Boolean);
    s += `<clipPath id="p3m"><path d="${mp}"/></clipPath><g data-blk="photo"><g clip-path="url(#p3m)">` + (ps.length ? ps.slice(0, 3).map((src, i, a) => `<image href="${src}" x="${mx}" y="${my + (mh / a.length) * i}" width="${mw}" height="${mh / a.length + 2}" preserveAspectRatio="xMidYMid slice"/>`).join('') : `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" fill="#79b8e8"/><rect x="${mx}" y="${my + mh * 0.5}" width="${mw}" height="${mh * 0.5}" fill="#6aa84a"/><line x1="${mx + mw * 0.62}" y1="${my + mh * 0.1}" x2="${mx + mw * 0.62}" y2="${my + mh * 0.6}" stroke="#bbb" stroke-width="${6 * m}"/><g transform="translate(${mx + mw * 0.63} ${my + mh * 0.12})">${flag(0, 0, mw * 0.3, mh * 0.2, 'p3f')}</g>${txt('Tus fotos', mx + mw * 0.55, my + mh * 0.75, { size: 46 * m, w: 700, anchor: 'middle', op: 0.9 })}`) + `</g></g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'Felices'), W * 0.06, H * 0.47, { size: 150 * m, fam: 'Great Vibes', w: 400, fill: '#e1111f', stroke: '#fff', sw: 4 * m })}${txt('Fiestas', W * 0.06, H * 0.58, { size: 140 * m, fam: 'Playfair Display', w: 900, fill: '#7a7a7a', stroke: '#fff', sw: 3 * m })}${txt('Patrias', W * 0.06, H * 0.69, { size: 150 * m, fam: 'Playfair Display', w: 900, fill: '#e1111f' })}</g>`;
    s += `<g data-blk="big"><rect x="${W * 0.1}" y="${H * 0.725}" width="${W * 0.4}" height="${H * 0.055}" fill="#4a4a4a"/>${txt(String(k.big || '205 AÑOS DE').toUpperCase(), W * 0.3, H * 0.7655, { size: fitW(k.big || '205 AÑOS DE', 54 * m, W * 0.36, 900), w: 900, anchor: 'middle' })}${txt(String(k.sideText || 'INDEPENDENCIA').toUpperCase(), W * 0.3, H * 0.83, { size: fitW(k.sideText || 'INDEPENDENCIA', 60 * m, W * 0.4, 900), w: 900, anchor: 'middle', fill: '#3d3d3d' })}</g>`;
    s += `<g data-blk="deco">${ribbon(wave(W * 0.34, -10, -20, H * 0.13, 40 * m, 1), 56 * m, true)}${ribbon(wave(W * 0.7, H * 1.0, W + 20, H * 0.93, 20 * m, 1), 44 * m, true)}<line x1="${W * 0.28}" y1="${H * 0.9}" x2="${W * 0.72}" y2="${H * 0.9}" stroke="#555" stroke-width="${3 * m}"/></g>`;
    s += `<g data-blk="footer">${socials(W * 0.37, H * 0.935, 17 * m, '#3b5998')}${txt(String(k.note || c.brand.name || 'Tu marca'), W * 0.5, H * 0.968, { size: 26 * m, w: 700, anchor: 'middle', fill: '#555', it: true })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* ───────────── 4 · Rojo con patrón, fuegos artificiales y globos ───────────── */
export const patRojoGlobos = {
  id: 'patRojoGlobos', name: 'Fiestas Patrias · Rojo con fuegos artificiales y globos', desc: 'Fondo rojo con patrón andino y olas, fuegos artificiales y cinta arriba, «FELIZ 28 DE JULIO» en blanco, PERÚ enorme con lema, globos rojos y blancos y marca abajo con greca.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<pattern id="r4p" width="${90 * m}" height="${60 * m}" patternUnits="userSpaceOnUse"><path d="M0 ${30 * m} l${15 * m} ${-14 * m} l${15 * m} ${14 * m} l${-15 * m} ${14 * m}Z M${45 * m} ${30 * m} l${15 * m} ${-14 * m} l${15 * m} ${14 * m} l${-15 * m} ${14 * m}Z" fill="#b30b1a" opacity=".45"/><path d="M0 ${4 * m} H${90 * m}M0 ${56 * m} H${90 * m}" stroke="#ff6b6b" stroke-opacity=".25" stroke-width="${3 * m}"/></pattern><radialGradient id="r4g" cx=".5" cy=".45" r=".85"><stop offset="0" stop-color="#ff2a2f"/><stop offset="1" stop-color="#d40f1d"/></radialGradient><rect width="${W}" height="${H}" fill="url(#r4g)"/><rect width="${W}" height="${H}" fill="url(#r4p)"/>`;
    s += `<g data-blk="deco">${fireworks(W * 0.27, H * 0.16, 130 * m)}${fireworks(W * 0.78, H * 0.32, 80 * m, '#ff9aa0')}${ribbon(wave(W * 0.36, H * 0.04, W * 0.34, H * 0.3, 30 * m, 2), 22 * m)}${balloon(W * 0.74, H * 0.1, 40 * m, 52 * m, '#c4101c', 'r4b1')}</g>`;
    s += `<g data-blk="badge">${txt(String(k.badge || 'FELIZ'), W * 0.54, H * 0.14, { size: 96 * m, w: 900, anchor: 'middle' })}</g><g data-blk="big">${txt(String(k.big || '28'), W * 0.54, H * 0.315, { size: 250 * m, w: 900, anchor: 'middle' })}${txt(String(k.sideText || 'DE JULIO'), W * 0.54, H * 0.375, { size: 62 * m, w: 900, anchor: 'middle' })}</g>`;
    s += balloon(W * 0.22, H * 0.4, 52 * m, 66 * m, '#f4f4f4', 'r4b2', 0.95) + balloon(W * 0.04, H * 0.66, 100 * m, 130 * m, '#c4101c', 'r4b3') + balloon(W * 0.83, H * 0.76, 74 * m, 96 * m, '#f4f4f4', 'r4b4', 0.7);
    const t = String(k.title || 'PERÚ');
    s += `<g data-blk="title">${txt(t, W * 0.5, H * 0.585, { size: fitW(t, 250 * m, W * 0.5, 900), w: 900, anchor: 'middle' })}</g><g data-blk="body">${lines(k.body || 'UNIDOS Y CON FE\nPOR UN PAÍS\nMEJOR').map((l, i) => txt(l, W * 0.5, H * (0.65 + i * 0.075), { size: fitW(l, i ? 78 * m : 62 * m, W * 0.55, 900), w: 900, anchor: 'middle' })).join('')}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.86, W * 0.4, H * 0.1, 'xMidYMid', '#fff', 48 * m)}<path d="M${W * 0.02} ${H * 0.975} q${W * 0.02} ${-H * 0.03} ${W * 0.04} 0 t${W * 0.04} 0 t${W * 0.04} 0 t${W * 0.04} 0 t${W * 0.04} 0 t${W * 0.04} 0 L${W * 0.28} ${H * 0.96}" stroke="#fff" stroke-width="${3 * m}" fill="none" opacity=".9"/><path d="M${W * 0.98} ${H * 0.975} q${-W * 0.02} ${-H * 0.03} ${-W * 0.04} 0 t${-W * 0.04} 0 t${-W * 0.04} 0 t${-W * 0.04} 0 t${-W * 0.04} 0 t${-W * 0.04} 0 L${W * 0.72} ${H * 0.96}" stroke="#fff" stroke-width="${3 * m}" fill="none" opacity=".9"/></g>`;
    return doc(c, FX2, s + grain(W, H, 0.08));
  },
};

/* ───────────── 5 · Mapa-paisaje con cinta roja y banda superior ───────────── */
export const patMapaPaisaje = {
  id: 'patMapaPaisaje', name: 'Fiestas Patrias · Mapa del Perú con paisaje y cintas rojas', desc: 'Blanco texturizado con banda roja y marca arriba, mapa del Perú relleno con tu foto, cintas rojas desenfocadas, «Felices» en tipografía redonda, «Fiestas Patrias» gris, PERÚ grande y cápsula de fecha.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = paper(W, H) + `<g filter="url(#nvB24)" opacity=".7"><ellipse cx="${W * 0.1}" cy="${H * 0.6}" rx="${W * 0.45}" ry="${H * 0.07}" fill="#d9d9d9" transform="rotate(-18 ${W * 0.1} ${H * 0.6})"/><ellipse cx="${W * 0.95}" cy="${H * 0.45}" rx="${W * 0.3}" ry="${H * 0.14}" fill="#d9d9d9"/></g>`;
    s += `<g data-blk="deco">${ribbon('M' + -20 + ' ' + H * 0.02 + ' C' + W * 0.1 + ' ' + H * 0.2 + ' ' + W * 0.22 + ' ' + H * 0.17 + ' ' + W * 0.3 + ' ' + H * 0.05, 90 * m, true)}${ribbon('M' + W * 1.02 + ' ' + H * 0.82 + ' C' + W * 0.88 + ' ' + H * 0.88 + ' ' + W * 0.86 + ' ' + H * 0.96 + ' ' + W * 0.98 + ' ' + H * 1.0, 90 * m, true)}</g>`;
    const mx = W * 0.17, my = H * 0.15, mw = W * 0.68, mh = H * 0.7, mp = peruPath(mx, my, mw, mh), ps = [c.photo, ...(c.photos || [])].filter(Boolean);
    s += `<rect x="${W * 0.35}" y="-4" width="${W * 0.3}" height="${H * 0.3}" fill="${RED}"/>`;
    s += `<clipPath id="p5m"><path d="${mp}"/></clipPath><g data-blk="photo" filter="url(#r6sh)"><g clip-path="url(#p5m)">` + (ps.length ? ps.slice(0, 4).map((src, i, a) => `<image href="${src}" x="${mx}" y="${my + (mh / a.length) * i}" width="${mw}" height="${mh / a.length + 2}" preserveAspectRatio="xMidYMid slice"/>`).join('') : ['#e9b27a', '#8fb8d8', '#b5885c', '#5c9a5c'].map((col, i) => `<rect x="${mx}" y="${my + mh * 0.25 * i}" width="${mw}" height="${mh * 0.25 + 2}" fill="${col}"/>`).join('') + txt('Tus fotos del Perú', mx + mw * 0.45, my + mh * 0.5, { size: 34 * m, w: 700, anchor: 'middle', op: 0.95 })) + `</g></g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.37, H * 0.03, W * 0.26, H * 0.09, 'xMidYMid', '#fff', 48 * m)}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'Felices'), W * 0.05, H * 0.765, { size: 125 * m, fam: 'Lilita One', w: 400, fill: RED, stroke: '#fff', sw: 8 * m })}${txt(String(k.title || 'Fiestas Patrias'), W * 0.055, H * 0.808, { size: fitW(k.title || 'Fiestas Patrias', 56 * m, W * 0.38, 600), w: 600, fill: '#4a4a4a' })}${txt(String(k.big || 'PERÚ'), W * 0.05, H * 0.9, { size: 150 * m, fam: 'Lilita One', w: 400, fill: RED, stroke: '#fff', sw: 8 * m })}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.06}" y="${H * 0.918}" width="${W * 0.34}" height="${H * 0.04}" rx="${12 * m}" fill="${RED}"/>${txt(String(k.note || '28 de Julio'), W * 0.23, H * 0.9465, { size: 28 * m, w: 600, anchor: 'middle', ls: 6 * m })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};
