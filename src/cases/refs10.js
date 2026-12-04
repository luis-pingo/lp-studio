// San Valentín (9 réplicas) + producto con fondo de playa.
import { doc } from '../engine/svg.js';
import { FX2, para, esc, paper, socials } from './refs6.js';
import { img } from './refs8.js';
import { txt, fitW, lines, logoImg, grain, halo, bokeh } from './navidad.js';

let HID = 0;
/** Corazón 3D con degradado y brillo. */
const heart3 = (x, y, s, c1 = '#ff4d5e', c2 = '#b0102a', rot = 0) => { const id = 'h3' + HID++; return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><radialGradient id="${id}" cx=".32" cy=".25" r=".9"><stop offset="0" stop-color="${c1}"/><stop offset=".6" stop-color="${c2}"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><path d="M0 48 C-70 0 -56 -58 -22 -56 C-8 -55 0 -42 0 -36 C0 -42 8 -55 22 -56 C56 -58 70 0 0 48Z" fill="url(#${id})"/><path d="M-32 -38 Q-46 -26 -42 -6" stroke="#fff" stroke-opacity=".5" stroke-width="7" fill="none" stroke-linecap="round"/></g>`; };
const wings = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M30 -20 C70 -50 110 -46 120 -26 C100 -30 84 -22 70 -6 C90 -10 104 -4 108 10 C80 6 60 8 40 20Z" fill="#ffc6c0" stroke="#f08a8a" stroke-width="2"/><path d="M-30 -20 C-70 -50 -110 -46 -120 -26 C-100 -30 -84 -22 -70 -6 C-90 -10 -104 -4 -108 10 C-80 6 -60 8 -40 20Z" fill="#ffc6c0" stroke="#f08a8a" stroke-width="2"/></g>${heart3(x, y, s * 0.9, '#ff7a8a', '#d0213a', rot)}`;
const blob = (x, y, w, h, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} ${flip})"><path d="M0 0 C${w * 0.5} ${-h * 0.2} ${w * 0.7} ${h * 0.5} ${w * 0.9} ${h * 0.6} C${w * 1.0} ${h * 0.9} ${w * 0.5} ${h * 1.1} ${w * 0.2} ${h * 0.9} C${-w * 0.05} ${h * 0.6} ${-w * 0.1} ${h * 0.2} 0 0Z" fill="#ee0f4a"/><path d="M${w * 0.15} 0 C${w * 0.6} ${h * 0.3} ${w * 0.9} ${h * 0.7} ${w * 0.95} ${h * 1.1}" stroke="#111" stroke-width="3" fill="none"/></g>`;
const sticker = (t, x, y, size, m) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Lilita One',Archivo,sans-serif" font-size="${size}" stroke="#fff" stroke-width="${30 * m}" stroke-linejoin="round" fill="#fff">${esc(t)}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="'Lilita One',Archivo,sans-serif" font-size="${size}" fill="#ee1c4e">${esc(t)}</text>`;
const stitched = (x, y, w, h, m) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${22 * m}" fill="#ee1c4e" filter="url(#r6sh)"/><rect x="${x + 22 * m}" y="${y + 12 * m}" width="${w - 44 * m}" height="${h - 24 * m}" rx="${14 * m}" fill="none" stroke="#fff" stroke-width="${2 * m}" stroke-dasharray="${7 * m} ${6 * m}" opacity=".7"/>`;
const ribbonTag = (x, y, w, h, t, m, col = '#d9213a') => `<g filter="url(#r6sh)"><path d="M${x} ${y + h * 0.1} Q${x + w * 0.5} ${y - h * 0.2} ${x + w} ${y + h * 0.1} L${x + w - w * 0.04} ${y + h * 0.45} L${x + w} ${y + h * 0.9} Q${x + w * 0.5} ${y + h * 0.6} ${x} ${y + h * 0.9} L${x + w * 0.04} ${y + h * 0.45}Z" fill="${col}"/></g>${txt(t, x + w / 2, y + h * 0.52, { size: fitW(t, h * 0.42, w * 0.8, 800), w: 800, anchor: 'middle', rot: -3 })}`;
const rays = (W, H, c1, c2) => { let s = `<rect width="${W}" height="${H}" fill="${c1}"/>`; for (let i = 0; i < 16; i += 2) { const a0 = (i / 16) * Math.PI * 2, a1 = ((i + 1) / 16) * Math.PI * 2, R = Math.max(W, H) * 1.4; s += `<path d="M${W * 0.5} ${H * 0.55} L${W * 0.5 + R * Math.cos(a0)} ${H * 0.55 + R * Math.sin(a0)} L${W * 0.5 + R * Math.cos(a1)} ${H * 0.55 + R * Math.sin(a1)}Z" fill="${c2}"/>`; } return s; };

/* 1 · Box con corazones alados y cinta de fecha */
export const valBox = {
  id: 'valBox', name: 'San Valentín · Box con corazones alados, cinta y foto inclinada', desc: 'Fondo rosa con corazones alados, cinta roja con la fecha, tu foto inclinada con marco carmesí, nombre del producto, globos corazón y datos de contacto.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="vb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0e6"/><stop offset="1" stop-color="#ffb3c4"/></linearGradient><rect width="${W}" height="${H}" fill="url(#vb)"/><path d="M${W * 0.45} ${H * 0.62} Q${W * 0.55} ${H * 0.5} ${W * 0.85} ${H * 0.45} Q${W * 1.05} ${H * 0.55} ${W * 0.95} ${H * 0.8} Q${W * 0.8} ${H * 1.0} ${W * 0.55} ${H * 0.9}Z" fill="#ffc8d6" opacity=".7"/>`;
    s += `<g data-blk="deco">${wings(W * 0.08, H * 0.1, 0.9 * m, -15)}${wings(W * 0.19, H * 0.16, 0.8 * m, 10)}${wings(W * 0.07, H * 0.21, 0.7 * m, -8)}${wings(W * 0.09, H * 0.93, 0.9 * m, 10)}</g>`;
    s += `<g data-blk="badge"><line x1="${W * 0.74}" y1="0" x2="${W * 0.74}" y2="${H * 0.04}" stroke="#d9213a" stroke-width="${3 * m}"/>${ribbonTag(W * 0.52, H * 0.04, W * 0.46, H * 0.1, String(k.badge || '14 DE FEBRERO'), m)}</g>`;
    s += `<g data-blk="photo" transform="rotate(-8 ${W * 0.37} ${H * 0.5})"><rect x="${W * 0.0}" y="${H * 0.2}" width="${W * 0.72}" height="${H * 0.62}" fill="#d8123e" filter="url(#r6sh)"/><clipPath id="vbc"><rect x="${W * 0.0}" y="${H * 0.215}" width="${W * 0.7}" height="${H * 0.575}"/></clipPath><g clip-path="url(#vbc)">${img(c, 0, H * 0.215, W * 0.7, H * 0.575, 'Tu foto del producto', '#e0b080')}</g></g>`;
    const t = lines(k.title || 'Box\nWafles');
    s += `<g data-blk="title" filter="url(#nvB4)" opacity=".0"></g><g data-blk="title">${t.map((l, i) => `<text x="${W * 0.82}" y="${H * (0.3 + i * 0.07)}" text-anchor="middle" font-family="'Lilita One',Archivo,sans-serif" font-size="${fitW(l, (i ? 90 : 130) * m, W * 0.3, 400)}" stroke="#fff" stroke-width="${10 * m}" stroke-linejoin="round" fill="#fff" opacity=".9">${esc(l)}</text><text x="${W * 0.82}" y="${H * (0.3 + i * 0.07)}" text-anchor="middle" font-family="'Lilita One',Archivo,sans-serif" font-size="${fitW(l, (i ? 90 : 130) * m, W * 0.3, 400)}" fill="#d8123e">${esc(l)}</text>`).join('')}</g>`;
    s += `<g data-blk="deco">${heart3(W * 0.87, H * 0.58, 1.5 * m, '#ff3f55', '#a50f27', 8)}${heart3(W * 0.92, H * 0.54, 1.2 * m, '#e62e45', '#8d0b20', 18)}${heart3(W * 0.88, H * 0.8, 1.7 * m)}${heart3(W * 0.94, H * 0.93, 1.1 * m, '#ff7a8a', '#d0213a', -10)}${heart3(W * 0.78, H * 0.96, 1.0 * m, '#ff9aa8', '#e04a60')}</g>`;
    s += `<g data-blk="note">${heart3(W * 0.37, H * 0.925, 0.38 * m, '#d8123e', '#a50f27')}${txt(String(k.note || c.brand.name || '@tunegocio'), W * 0.4, H * 0.935, { size: 36 * m, w: 500, fill: '#c01438' })}${txt(String(k.sideText || c.brand.phone1 || '986 188 630'), W * 0.4, H * 0.975, { size: 36 * m, w: 500, fill: '#c01438' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 2 · Catálogo / contacto con letras tipo sticker */
export const valCatalogo = {
  id: 'valCatalogo', name: 'San Valentín · Letras sticker con etiqueta cosida y manchas rojas', desc: 'Fondo rosa pálido con manchas rojas y línea negra, corazones 3D, título tipo sticker con borde blanco, etiqueta roja cosida y cápsula con tu usuario. Sirve para catálogo o contacto.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#f0d9e2"/>${blob(W * 0.68, 0, W * 0.5, H * 0.34)}${blob(W * -0.05, H * 0.78, W * 0.5, H * 0.3)}`;
    const body = k.body || '';
    s += `<g data-blk="deco">${heart3(W * 0.12, H * 0.12, 2.3 * m, '#ff3040', '#a50f20', -8)}${heart3(W * 0.3, H * 0.07, 1.0 * m, '#ff3040', '#b01025', 12)}${heart3(W * 0.26, H * 0.19, 1.5 * m, '#ff8aa0', '#e05070', -6)}${heart3(W * 0.17, H * 0.31, 0.8 * m)}${heart3(W * 0.27, H * 0.33, 1.1 * m)}${heart3(W * 0.84, H * 0.76, 2.0 * m, '#ff3040', '#a50f20', -8)}${heart3(W * 0.96, H * 0.72, 1.0 * m, '#ff8aa0', '#e05070', 20)}${heart3(W * 0.82, H * 0.9, 1.2 * m, '#ff8aa0', '#e05070', -10)}${heart3(W * 0.92, H * 0.86, 0.8 * m)}</g>`;
    const t = String(k.title || 'CATÁLOGO');
    s += `<g data-blk="title">${stitched(W * 0.235, H * (body ? 0.4 : 0.5), W * 0.53, H * 0.15, m)}${sticker(t, W * 0.5, H * (body ? 0.37 : 0.47), fitW(t, 150 * m, W * 0.8, 400), m)}${txt(String(k.badge || 'SAN VALENTÍN'), W * 0.5, H * (body ? 0.4 : 0.5) + H * 0.1, { size: fitW(k.badge || 'SAN VALENTÍN', 62 * m, W * 0.44, 700), fam: 'Lilita One', w: 400, anchor: 'middle', ls: 2 * m })}</g>`;
    if (body) s += `<g data-blk="body">${lines(body).map((l, i) => txt(l, W * 0.5, H * 0.64 + i * 58 * m, { size: fitW(l, 56 * m, W * 0.75, 400), fam: 'Lilita One', w: 400, anchor: 'middle', fill: '#111' })).join('')}</g>`;
    else s += `<g data-blk="note"><rect x="${W * 0.26}" y="${H * 0.79}" width="${W * 0.5}" height="${H * 0.075}" rx="${H * 0.0375}" fill="#fff" filter="url(#r6sh)"/><circle cx="${W * 0.31}" cy="${H * 0.8275}" r="${H * 0.03}" fill="#e04a4a"/>${heart3(W * 0.31, H * 0.8275, 0.2 * m, '#fff', '#fff')}${txt(String(k.note || '@' + String(c.brand.name || 'tunegocio').toLowerCase().replace(/\s+/g, '')), W * 0.375, H * 0.84, { size: 44 * m, w: 700, fill: '#e04a4a' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 3 · Sorteo rojo con fotos rasgadas */
const torn = (x, y, w, h, seed) => { let a = seed, r = () => ((a = (a * 9301 + 49297) % 233280) / 233280), p = `M${x} ${y}`; for (let i = 1; i <= 12; i++) p += ` L${x + (w / 12) * i} ${y + (r() - 0.5) * 18}`; for (let i = 1; i <= 8; i++) p += ` L${x + w + (r() - 0.5) * 18} ${y + (h / 8) * i}`; for (let i = 11; i >= 0; i--) p += ` L${x + (w / 12) * i} ${y + h + (r() - 0.5) * 18}`; for (let i = 7; i >= 0; i--) p += ` L${x + (r() - 0.5) * 18} ${y + (h / 8) * i}`; return p + 'Z'; };
export const valSorteoRojo = {
  id: 'valSorteoRojo', name: 'San Valentín · Sorteo rojo con fotos de papel rasgado', desc: 'Fondo rojo texturizado, «Sorteo San Valentín» en crema, dos fotos con bordes rasgados, corazones dibujados y textos de premios y fecha.', fonts: ['Pacifico'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#c4121c"/><rect width="${W}" height="${H}" fill="#fff" filter="url(#r6cr)" opacity=".22" style="mix-blend-mode:multiply"/>`;
    s += `<clipPath id="vs1"><path d="${torn(W * 0.5, 0, W * 0.52, H * 0.5, 3)}"/></clipPath><clipPath id="vs2"><path d="${torn(W * 0.56, H * 0.52, W * 0.46, H * 0.5, 7)}"/></clipPath><g data-blk="photo0" clip-path="url(#vs1)" filter="url(#r6sh)">${img(c, W * 0.5, 0, W * 0.52, H * 0.5, 'Foto 1', '#b8603c')}</g><g data-blk="photo1" clip-path="url(#vs2)">${c.photos && c.photos[0] ? `<image href="${c.photos[0]}" x="${W * 0.56}" y="${H * 0.52}" width="${W * 0.46}" height="${H * 0.5}" preserveAspectRatio="xMidYMid slice"/>` : `<rect x="${W * 0.56}" y="${H * 0.52}" width="${W * 0.46}" height="${H * 0.5}" fill="#e0a070"/>${txt('Foto 2', W * 0.79, H * 0.78, { size: 36 * m, w: 700, anchor: 'middle' })}`}</g>`;
    s += `<g data-blk="logo"><rect x="${W * 0.16}" y="${H * 0.03}" width="${W * 0.28}" height="${H * 0.15}" fill="#fff"/>${logoImg(c, W * 0.17, H * 0.04, W * 0.26, H * 0.13, 'xMidYMid', '#333', 26 * m)}${txt(String(k.sideText || 'Mes del amor'), W * 0.3, H * 0.215, { size: 36 * m, w: 400, anchor: 'middle', fill: '#fbe9d0' })}</g>`;
    s += `<g data-blk="title">${lines(k.title || 'Sorteo San\nValentín').map((l, i) => txt(l, W * 0.04, H * (0.34 + i * 0.13), { size: fitW(l, 120 * m, W * 0.5, 400), fam: 'Pacifico', w: 400, fill: '#fbe9d0' })).join('')}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Serán 4 premios y 2 ganadores', W * 0.1, H * 0.66, W * 0.45, H * 0.12, { max: 50 * m, min: 16, weight: 500, fill: '#fbe9d0', anchor: 'start', lh: 1.15 }).svg}${para(k.note || 'Fecha de sorteo\n12 de febrero', W * 0.1, H * 0.84, W * 0.45, H * 0.12, { max: 50 * m, min: 16, weight: 500, fill: '#fbe9d0', anchor: 'start', lh: 1.1 }).svg}</g>`;
    s += `<g data-blk="deco">${heart3(W * 0.93, H * 0.5, 0.7 * m, '#fbe9d0', '#f2cfae', 12)}${heart3(W * 0.56, H * 0.9, 0.55 * m, '#fbe9d0', '#f2cfae', -8)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 4 · Participa y gana (sorteo con listones y corazones) */
export const valParticipa = {
  id: 'valParticipa', name: 'San Valentín · Participa y gana con listones y corazones', desc: 'Rosa-rojo con corazones brillantes, «¡Participa & Gana!» en blanco con borde rojo, «Sorteo por San Valentín», fecha a la izquierda, tu foto del premio y banda inferior con la lista de premios.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<radialGradient id="vp" cx=".5" cy=".4" r=".9"><stop offset="0" stop-color="#ff5a74"/><stop offset="1" stop-color="#d11a3c"/></radialGradient><rect width="${W}" height="${H}" fill="url(#vp)"/>` + bokeh(W, H, 14, '#ffb0c0', 40 * m, 0.16);
    const ribbonS = (d) => `<path d="${d}" stroke="#c8101e" stroke-width="${10 * m}" fill="none" stroke-linecap="round" filter="url(#r6sh)"/>`;
    s += `<g data-blk="deco">${ribbonS(`M${W * 0.12} ${H * 0.2} q${W * 0.1} ${-H * 0.04} ${W * 0.1} ${H * 0.1}`)}${ribbonS(`M${W * 0.18} ${H * 0.36} q${W * 0.1} ${-H * 0.05} ${W * 0.16} ${-H * 0.02}`)}${ribbonS(`M${W * 0.68} ${H * 0.3} q${W * 0.1} ${-H * 0.05} ${W * 0.2} ${H * 0.04}`)}${heart3(W * 0.1, H * 0.74, 2.3 * m, '#ff3040', '#a50f20', -10)}${heart3(W * 0.94, H * 0.7, 2.6 * m, '#ff3040', '#a50f20', 10)}${heart3(W * 0.08, H * 0.88, 2.0 * m)}${heart3(W * 0.93, H * 0.9, 1.7 * m, '#ff6a7a', '#c0182e')}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.03, H * 0.03, W * 0.2, H * 0.07, 'xMinYMid', '#fff', 30 * m)}${txt('SÍGUENOS', W * 0.92, H * 0.05, { size: 20 * m, w: 500, anchor: 'end' })}${socials(W * 0.78, H * 0.075, 10 * m, '#fff', '#e0203c')}</g>`;
    const l = lines(k.title || '¡Participa\n& Gana!');
    s += `<g data-blk="title">${l.map((t, i) => sticker(t, W * 0.5, H * (0.115 + i * 0.1), fitW(t, 120 * m, W * 0.6, 400), m).replace(/#ee1c4e/g, '#fff').replace(/stroke="#fff" stroke-width="\d+(\.\d+)?"/, `stroke="#d11a3c" stroke-width="${22 * m}"`)).join('')}${txt(String(k.badge || 'SORTEO POR SAN VALENTÍN'), W * 0.5, H * 0.295, { size: fitW(k.badge || 'SORTEO POR SAN VALENTÍN', 48 * m, W * 0.7, 900), w: 900, anchor: 'middle' })}</g>`;
    s += `<g data-blk="note">${lines(k.note || '12\nFEBRERO').map((t, i) => txt(t, W * 0.09, H * (0.37 + i * 0.04), { size: 26 * m, w: 900, anchor: 'middle', stroke: '#c8101e', sw: 6 * m })).join('')}</g>`;
    s += `<g data-blk="photo"><clipPath id="vpc"><rect x="${W * 0.18}" y="${H * 0.3}" width="${W * 0.64}" height="${H * 0.5}" rx="${40 * m}"/></clipPath><g clip-path="url(#vpc)">${img(c, W * 0.18, H * 0.3, W * 0.64, H * 0.5, 'Foto del premio', '#e8a0b0')}</g></g>`;
    s += `<g data-blk="body"><path d="M${W * 0.18} ${H * 0.8} L${W * 0.84} ${H * 0.76} L${W * 0.82} ${H * 0.96} L${W * 0.16} ${H * 0.98}Z" fill="#d11a4a" filter="url(#r6sh)"/>${lines(k.body || '- Juego de joyas\n- Detalle personalizado\n- Ramo tejido eterno').map((t, i) => txt(t, W * 0.5, H * (0.835 + i * 0.045), { size: fitW(t, 44 * m, W * 0.55, 800), w: 800, anchor: 'middle', stroke: '#8c0f2a', sw: 5 * m })).join('')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 5 · Foto rosada con letrero colgante y serif */
export const valPalmeras = {
  id: 'valPalmeras', name: 'San Valentín · Foto rosada con letrero colgante y «San Valentín» serif', desc: 'Tu foto tintada de rosa y difuminada, letrero de madera colgado con tu logo, fecha en caja roja, «Feliz Día de» y «San Valentín» en serif blanco, franja con promoción y redes.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#fbe3e6"/>${c.photo ? `<image href="${c.photo}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" opacity=".9"/>` : `<rect width="${W}" height="${H}" fill="#e9a4ae"/>${txt('Tu foto (pareja / producto)', W * 0.5, H * 0.45, { size: 44 * m, w: 700, anchor: 'middle', op: 0.9 })}`}<linearGradient id="vpa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a78" stop-opacity=".45"/><stop offset=".5" stop-color="#ff7a90" stop-opacity=".5"/><stop offset=".75" stop-color="#ff5a74" stop-opacity=".95"/><stop offset="1" stop-color="#e83a5c"/></linearGradient><rect width="${W}" height="${H}" fill="url(#vpa)"/>`;
    s += `<g data-blk="logo"><line x1="${W * 0.34}" y1="0" x2="${W * 0.34}" y2="${H * 0.06}" stroke="#ccc" stroke-width="${4 * m}" stroke-dasharray="${8 * m} ${3 * m}"/><line x1="${W * 0.66}" y1="0" x2="${W * 0.66}" y2="${H * 0.06}" stroke="#ccc" stroke-width="${4 * m}" stroke-dasharray="${8 * m} ${3 * m}"/><rect x="${W * 0.32}" y="${H * 0.06}" width="${W * 0.36}" height="${H * 0.12}" rx="${8 * m}" fill="#7a4a25" filter="url(#r6sh)"/><rect x="${W * 0.32}" y="${H * 0.1}" width="${W * 0.36}" height="${6 * m}" fill="#5e3818" opacity=".5"/>${logoImg(c, W * 0.34, H * 0.075, W * 0.32, H * 0.09, 'xMidYMid', '#ffe34a', 34 * m)}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.85}" y="${H * 0.1}" width="${W * 0.12}" height="${H * 0.06}" fill="#d51a3a"/>${txt(String(k.sideText || 'Sábado'), W * 0.91, H * 0.145, { size: 34 * m, fam: 'Playfair Display', w: 800, anchor: 'middle' })}${txt(String(k.big || '14'), W * 0.91, H * 0.255, { size: 140 * m, fam: 'Playfair Display', w: 900, anchor: 'middle', fill: '#d51a3a' })}${txt(String(k.note || 'Feb'), W * 0.91, H * 0.31, { size: 64 * m, fam: 'Playfair Display', w: 900, anchor: 'middle', fill: '#d51a3a' })}</g>`;
    s += `<g data-blk="badge"><rect x="${W * 0.23}" y="${H * 0.63}" width="${W * 0.17}" height="${H * 0.05}" fill="#d51a3a"/>${txt('Feliz', W * 0.315, H * 0.667, { size: 40 * m, fam: 'Playfair Display', w: 800, anchor: 'middle', it: true })}${txt('Día de', W * 0.23, H * 0.725, { size: 50 * m, fam: 'Playfair Display', w: 800, fill: '#8c0f2a' })}</g>`;
    s += `<g data-blk="title">${txt(String(k.title || 'San Valentín'), W * 0.5, H * 0.82, { size: fitW(k.title || 'San Valentín', 190 * m, W * 0.82, 400), fam: 'Playfair Display', w: 400, anchor: 'middle', ls: -4 * m })}</g>`;
    s += `<g data-blk="body"><path d="M${W * 0.3} ${H * 0.88} L${W * 0.72} ${H * 0.88} L${W * 0.7} ${H * 0.94} L${W * 0.3} ${H * 0.94}Z" fill="#c8173a"/>${para(k.body || '*Si vienes con tu pareja o tu mejor amigo, **RECLAMA GRATIS** tu detalle', W * 0.31, H * 0.885, W * 0.4, H * 0.055, { max: 26 * m, min: 12, weight: 600, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'start', lh: 1.1 }).svg}${socials(W * 0.465, H * 0.965, 11 * m, '#c8173a')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 6 · Catálogo regalos (rayos rosa, título globo) */
export const valCatRegalos = {
  id: 'valCatRegalos', name: 'San Valentín · Catálogo de regalos con rayos rosa y letras globo', desc: 'Rayos rosa, medallón de marca, «Catálogo» y «SAN VALENTÍN» en letras inflables, texto rojo, tu foto del producto, caja de regalo y cápsula roja con tu web.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = rays(W, H, '#fde3e8', '#fbd0d9');
    s += `<g data-blk="deco"><path d="M${W * 0.65} 0 C${W * 0.8} ${H * 0.02} ${W * 0.95} ${H * 0.12} ${W * 0.9} ${H * 0.2} C${W * 0.85} ${H * 0.28} ${W * 0.95} ${H * 0.3} ${W} ${H * 0.25}" stroke="#ff7aa0" stroke-width="${60 * m}" fill="none" stroke-linecap="round"/>${heart3(W * 0.93, H * 0.1, 0.5 * m, '#ffa0c0', '#e0508a')}${heart3(W * 0.06, H * 0.36, 0.5 * m, '#ffa0c0', '#e0508a')}</g>`;
    s += `<g data-blk="logo"><circle cx="${W * 0.16}" cy="${W * 0.16}" r="${W * 0.145}" fill="#ee3a8a" stroke="#fff" stroke-width="${8 * m}"/>${logoImg(c, W * 0.045, W * 0.07, W * 0.23, W * 0.18, 'xMidYMid', '#fff', 36 * m)}</g>`;
    s += `<g data-blk="badge">${txt(String(k.badge || 'Catálogo'), W * 0.6, H * 0.12, { size: 90 * m, fam: 'Lilita One', w: 400, anchor: 'middle', fill: '#d81f45' })}</g>`;
    const T = lines(k.title || 'SAN\nVALEN\nTIN');
    s += `<g data-blk="title">${T.map((l, i) => { const y = H * (0.255 + i * 0.1), x = W * 0.35; return `<text x="${x}" y="${y}" font-family="'Lilita One',Archivo,sans-serif" font-size="${150 * m}" letter-spacing="${6 * m}" stroke="#8c0f1c" stroke-width="${14 * m}" stroke-linejoin="round" fill="#8c0f1c" transform="translate(${4 * m} ${6 * m})">${esc(l)}</text><text x="${x}" y="${y}" font-family="'Lilita One',Archivo,sans-serif" font-size="${150 * m}" letter-spacing="${6 * m}" fill="#e8213c" stroke="#ff6a7c" stroke-width="${2 * m}">${esc(l)}</text>`; }).join('')}</g>`;
    s += `<g data-blk="body">${para(k.body || '**TENEMOS**\nEL REGALO IDEAL\nPARA ESTA FECHA\nTAN ESPECIAL', W * 0.07, H * 0.5, W * 0.34, H * 0.22, { max: 40 * m, min: 16, weight: 900, fill: '#d81f45', acc: '#d81f45', anchor: 'start', lh: 1.1 }).svg}</g>`;
    s += `<g data-blk="photo"><clipPath id="vcr"><rect x="${W * 0.45}" y="${H * 0.5}" width="${W * 0.55}" height="${H * 0.43}"/></clipPath><g clip-path="url(#vcr)">${img(c, W * 0.45, H * 0.5, W * 0.55, H * 0.43, 'Foto del producto', '#e9c9c0')}</g></g>`;
    s += `<g data-blk="deco"><g transform="translate(${W * 0.04} ${H * 0.8})"><path d="M0 40 L${W * 0.3} 0 L${W * 0.36} ${H * 0.1} L${W * 0.04} ${H * 0.17}Z" fill="#ffc2cf"/><path d="M${W * 0.02} 70 L${W * 0.1} 55 L${W * 0.12} ${H * 0.1} L${W * 0.03} ${H * 0.13}Z" fill="#e8283f"/></g></g>`;
    s += `<g data-blk="note"><path d="M0 ${H * 0.935} H${W * 0.62} Q${W * 0.66} ${H * 0.935} ${W * 0.66} ${H * 0.955} V${H * 0.98} Q${W * 0.66} ${H} ${W * 0.62} ${H} H0Z" fill="#d6203e"/>${txt(String(k.note || c.brand.name || 'www.tunegocio.com'), W * 0.08, H * 0.975, { size: 40 * m, w: 400, fam: 'Archivo' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 7 · Producto del catálogo (título, viñetas, contacto, banda) */
export const valProducto = {
  id: 'valProducto', name: 'San Valentín · Ficha de producto con viñetas, flecha y contacto', desc: 'Rayos rosa, web arriba, nombre del producto en rojo grueso, tu foto grande al centro, viñetas con flecha dibujada, caja de contacto roja y banda inferior.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = rays(W, H, '#fde3e8', '#fbd0d9');
    s += `<g data-blk="deco"><path d="M${W * 0.68} 0 C${W * 0.82} ${H * 0.03} ${W * 0.98} ${H * 0.1} ${W * 0.9} ${H * 0.18}" stroke="#ff7aa0" stroke-width="${60 * m}" fill="none" stroke-linecap="round"/>${heart3(W * 0.9, H * 0.07, 0.8 * m, '#ff3040', '#b01025')}${heart3(W * 0.97, H * 0.07, 0.4 * m, '#ffa0c0', '#e0508a')}</g>`;
    s += `<g data-blk="logo">${txt(String(c.brand.name || 'WWW.TUNEGOCIO.COM').toUpperCase(), W * 0.5, H * 0.075, { size: fitW(String(c.brand.name || 'WWW.TUNEGOCIO.COM').toUpperCase(), 34 * m, W * 0.5, 800), w: 800, anchor: 'middle', fill: '#d81f45' })}</g>`;
    s += `<g data-blk="title">${lines(k.title || 'Ramo Rosas\nNaturales').map((l, i) => txt(l, W * 0.1, H * (0.2 + i * 0.075), { size: fitW(l, 120 * m, W * 0.7, 400), fam: 'Lilita One', w: 400, fill: '#d81f45' })).join('')}</g>`;
    s += `<g data-blk="photo"><clipPath id="vpr"><path d="M${W * 0.3} ${H * 0.35} Q${W * 0.6} ${H * 0.3} ${W * 0.95} ${H * 0.36} L${W * 0.95} ${H * 0.95} L${W * 0.3} ${H * 0.95}Z"/></clipPath><g clip-path="url(#vpr)">${img(c, W * 0.3, H * 0.3, W * 0.65, H * 0.65, 'Foto del producto', '#e9b0b0')}</g></g>`;
    s += `<g data-blk="points">${lines((k.points && k.points.length ? k.points : ['Tarjeta', 'Fotito']).join('\n')).map((l, i) => `<circle cx="${W * 0.08}" cy="${H * (0.655 + i * 0.05)}" r="${8 * m}" fill="#333"/>` + txt(l, W * 0.12, H * (0.67 + i * 0.05), { size: 56 * m, w: 400, fill: '#d81f45' })).join('')}<path d="M${W * 0.17} ${H * 0.62} Q${W * 0.15} ${H * 0.5} ${W * 0.28} ${H * 0.45}" stroke="#d81f45" stroke-width="${5 * m}" fill="none" stroke-linecap="round"/><path d="M${W * 0.28} ${H * 0.45} l${-24 * m} ${4 * m} M${W * 0.28} ${H * 0.45} l${-8 * m} ${22 * m}" stroke="#d81f45" stroke-width="${5 * m}" stroke-linecap="round"/></g>`;
    s += `<g data-blk="note"><rect x="0" y="${H * 0.835}" width="${W * 0.38}" height="${H * 0.1}" rx="${28 * m}" fill="#dc2442"/>${txt('¡Contáctanos!', W * 0.03, H * 0.865, { size: 30 * m, w: 800 })}${txt(String(k.note || c.brand.phone1 || '999 000 000'), W * 0.03, H * 0.91, { size: fitW(String(k.note || c.brand.phone1 || '999 000 000'), 56 * m, W * 0.32, 800), w: 800 })}</g>`;
    s += `<g data-blk="footer"><rect y="${H * 0.945}" width="${W}" height="${H * 0.055}" fill="#d6203e"/>${txt('✦  Catálogo San Valentín', W * 0.22, H * 0.9805, { size: 32 * m, w: 400 })}${txt(String(c.brand.name || 'Tu negocio'), W * 0.68, H * 0.9805, { size: 26 * m, w: 400 })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 8 · Cena para dos (tablones blancos, cubiertos y cinta) */
export const valCena = {
  id: 'valCena', name: 'San Valentín · Sorteo con tablones blancos, cubiertos y cinta roja', desc: 'Madera blanca desgastada, tenedor y cuchillo atados con cinta roja, corazones de tela, título «SORTEO» en capitales finas y cursiva, caja roja con el premio, texto y logos, franja roja inferior.', fonts: ['Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#eef3f4"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="0" y="${(H * 0.93 / 6) * i}" width="${W}" height="${H * 0.93 / 6 - 4 * m}" fill="${i % 2 ? '#f4f7f7' : '#e8eef0'}"/><rect x="0" y="${(H * 0.93 / 6) * (i + 1) - 6 * m}" width="${W}" height="${5 * m}" fill="#9aa6a8" opacity=".5"/>`;
    s += `<g data-blk="deco"><path d="M${W * 0.2} ${H * 0.1} L${W * 0.27} ${H * 0.1} L${W * 0.3} ${H * 0.5} Q${W * 0.3} ${H * 0.56} ${W * 0.25} ${H * 0.56} Q${W * 0.2} ${H * 0.56} ${W * 0.2} ${H * 0.5}Z" fill="#b8bec2" stroke="#6a7276" stroke-width="${3 * m}" filter="url(#r6sh)"/><path d="M${W * 0.04} ${H * 0.18} L${W * 0.14} ${H * 0.18} L${W * 0.2} ${H * 0.6} L${W * 0.16} ${H * 0.9} L${W * 0.12} ${H * 0.9} L${W * 0.12} ${H * 0.58}Z" fill="#c8ced1" stroke="#6a7276" stroke-width="${3 * m}" filter="url(#r6sh)"/><path d="M${-10 * m} ${H * 0.62} Q${W * 0.15} ${H * 0.45} ${W * 0.26} ${H * 0.55} Q${W * 0.5} ${H * 0.8} ${W * 0.7} ${H * 0.72} Q${W * 0.9} ${H * 0.62} ${W + 10 * m} ${H * 0.75}" stroke="#d42a35" stroke-width="${32 * m}" fill="none" stroke-linecap="round" filter="url(#r6sh)"/>${[[0.1, 0.78, 0.9], [0.18, 0.86, 0.7]].map(([a, b, sc]) => `<g transform="translate(${W * a} ${H * b}) scale(${sc * m * 1.2})"><path d="M0 40 C-60 0 -50 -50 -20 -50 C-8 -50 0 -40 0 -34 C0 -40 8 -50 20 -50 C50 -50 60 0 0 40Z" fill="#d84048" opacity=".95"/></g>`).join('')}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'SORTEO'), W * 0.7, H * 0.2, { size: fitW(k.badge || 'SORTEO', 130 * m, W * 0.45, 300), fam: 'Archivo', w: 300, anchor: 'middle', fill: '#c01c2a', ls: 3 * m })}${txt(String(k.title || 'San Valentín'), W * 0.7, H * 0.31, { size: fitW(k.title || 'San Valentín', 90 * m, W * 0.42, 700), fam: 'Dancing Script', w: 700, anchor: 'middle', fill: '#c01c2a' })}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.47}" y="${H * 0.45}" width="${W * 0.3}" height="${H * 0.055}" fill="#c01c2a"/>${txt(String(k.note || 'CENA PARA DOS'), W * 0.62, H * 0.485, { size: 32 * m, w: 400, anchor: 'middle' })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Celebra contigo el Día del amor y la amistad. Participa y gana una cena romántica para ti y tu persona especial.', W * 0.45, H * 0.525, W * 0.35, H * 0.17, { max: 27 * m, min: 12, weight: 500, fill: '#b8202c', anchor: 'start', lh: 1.25 }).svg}</g>`;
    s += `<g data-blk="logo"><rect x="${W * 0.52}" y="${H * 0.73}" width="${W * 0.2}" height="${H * 0.17}" fill="#fff" filter="url(#r6sh)"/>${logoImg(c, W * 0.53, H * 0.745, W * 0.18, H * 0.14, 'xMidYMid', '#223', 26 * m)}</g>`;
    s += `<g data-blk="footer"><rect y="${H * 0.93}" width="${W}" height="${H * 0.07}" fill="#d01c1c"/>${txt(String(k.sideText || 'Válido del 14 al 21 de febrero'), W * 0.5, H * 0.9735, { size: fitW(k.sideText || 'Válido del 14 al 21 de febrero', 36 * m, W * 0.85, 400), w: 400, anchor: 'middle' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 9 · Producto sobre fondo de playa con precio */
export const prodPlaya = {
  id: 'prodPlaya', name: 'Producto · Oferta sobre fondo de playa con precio y marca', desc: 'Cielo y mar con arena y palmera, título del producto arriba en blanco, tu foto del producto al centro, etiqueta naranja de oferta con precio y precio de referencia, y marca abajo con redes.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="pp1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8fe0"/><stop offset=".45" stop-color="#7cc8f0"/><stop offset=".55" stop-color="#1fa9d8"/></linearGradient><rect width="${W}" height="${H}" fill="url(#pp1)"/><g filter="url(#nvB10)" fill="#fff" opacity=".85"><ellipse cx="${W * 0.1}" cy="${H * 0.25}" rx="${W * 0.09}" ry="${H * 0.025}"/><ellipse cx="${W * 0.18}" cy="${H * 0.45}" rx="${W * 0.06}" ry="${H * 0.015}"/><ellipse cx="${W * 0.55}" cy="${H * 0.3}" rx="${W * 0.1}" ry="${H * 0.02}"/></g>`;
    s += `<rect y="${H * 0.52}" width="${W}" height="${H * 0.1}" fill="#17b1d6"/><path d="M0 ${H * 0.62} Q${W * 0.3} ${H * 0.58} ${W * 0.6} ${H * 0.64} Q${W * 0.85} ${H * 0.68} ${W} ${H * 0.64} V${H} H0Z" fill="#f2c987"/><path d="M0 ${H * 0.62} Q${W * 0.3} ${H * 0.58} ${W * 0.6} ${H * 0.64} Q${W * 0.85} ${H * 0.68} ${W} ${H * 0.64}" stroke="#fff" stroke-width="${8 * m}" fill="none" opacity=".7"/>`;
    s += `<g data-blk="deco"><path d="M${W * 0.93} ${H * 0.62} q${-W * 0.02} ${-H * 0.12} ${W * 0.01} ${-H * 0.22}" stroke="#7a5a3a" stroke-width="${12 * m}" fill="none"/>${[[-70, -20], [40, -40], [-30, -60], [60, -10]].map(([dx, dy]) => `<path d="M${W * 0.94} ${H * 0.4} q${dx * m} ${dy * m} ${dx * 1.6 * m} ${(dy + 50) * m}" stroke="#2f9a4a" stroke-width="${14 * m}" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
    s += `<g data-blk="title">${lines(k.title || 'PRODUCTO NOMBRE\nMODELO 8GB').map((l, i) => txt(l.toUpperCase(), W * 0.03, H * (0.075 + i * 0.065), { size: fitW(l, 64 * m, W * 0.78, 900), w: 900 })).join('')}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.72, H * 0.02, W * 0.26, H * 0.07, 'xMaxYMid', '#fff', 36 * m)}</g>`;
    s += `<g data-blk="photo">${c.photo ? `<image href="${c.photo}" x="${W * 0.12}" y="${H * 0.25}" width="${W * 0.78}" height="${H * 0.45}" preserveAspectRatio="xMidYMid meet" filter="url(#r6sh)"/>` : `<rect x="${W * 0.18}" y="${H * 0.3}" width="${W * 0.64}" height="${H * 0.38}" rx="${24 * m}" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-dasharray="${14 * m} ${10 * m}" stroke-width="${4 * m}"/>${txt('Foto del producto (PNG sin fondo)', W * 0.5, H * 0.5, { size: 36 * m, w: 700, anchor: 'middle' })}`}</g>`;
    const pr = String(k.big || 'S/ 648'), old = String(k.note || '');
    s += `<g data-blk="big"><path d="M${W * 0.04} ${H * 0.9} Q${W * 0.0} ${H * 0.82} ${W * 0.08} ${H * 0.78} Q${W * 0.15} ${H * 0.75} ${W * 0.2} ${H * 0.8}L${W * 0.5} ${H * 0.8} V${H * 0.97} H${W * 0.1}Z" fill="#f8931f" filter="url(#r6sh)"/>${txt(String(k.badge || 'OFERTA'), W * 0.1, H * 0.85, { size: 34 * m, w: 900, rot: -30 })}${txt(pr, W * 0.34, H * 0.9, { size: fitW(pr, 100 * m, W * 0.28, 900), w: 900, anchor: 'middle' })}${old ? `<rect x="${W * 0.12}" y="${H * 0.925}" width="${W * 0.38}" height="${3 * m}" fill="#fff" opacity=".8"/>${txt(old, W * 0.31, H * 0.96, { size: 34 * m, w: 700, anchor: 'middle' })}` : ''}</g>`;
    s += `<g data-blk="footer">${txt(String(c.brand.name || 'Tu marca'), W * 0.75, H * 0.92, { size: fitW(String(c.brand.name || 'Tu marca'), 60 * m, W * 0.34, 900), w: 900, anchor: 'middle', fill: '#222' })}${txt(String(c.brand.slogan || 'Tu eslogan'), W * 0.75, H * 0.945, { size: 22 * m, w: 700, anchor: 'middle', fill: '#222' })}${socials(W * 0.64, H * 0.975, 11 * m, '#333')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};
