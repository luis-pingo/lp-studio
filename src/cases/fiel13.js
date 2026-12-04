// Familia comercio y aniversarios (152, 176, P70): oferta sobre foto oscura, aniversario con foto grupal y producto con especificaciones.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';
const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#777') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/* ───────────── 152 · Oferta de temporada sobre foto oscura ───────────── */
export const ofertaProducto = {
  id: 'ofertaProducto', name: 'Oferta de temporada sobre foto oscura', desc: 'Foto oscura con luz de color, titular condensado en dos colores, subtítulo, producto en la esquina y logos de marca.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, ac = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="#0a0707"/>` + scene(c, 0, 0, W, H);
    s += `<linearGradient id="ofg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".55" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="${ac}" stop-opacity=".35"/></linearGradient><rect width="${W}" height="${H}" fill="url(#ofg)"/><polygon points="${W * 0.62},0 ${W * 0.98},${H * 0.45} ${W * 0.88},${H * 0.5} ${W * 0.55},${H * 0.05}" fill="${ac}" opacity=".16"/>`;
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.6, maxH: H * 0.12, max: 190 * m, min: 30, weight: 900, lh: 1, font: 'Barlow Condensed' }), f2 = fit(tl[1] || '', { maxW: W * 0.6, maxH: H * 0.12, max: 190 * m, min: 30, weight: 900, lh: 1, font: 'Barlow Condensed' });
    s += `<g data-blk="title">` + T(tl[0] || '', W * 0.075, H * 0.15 + f1.size * 0.82, { size: f1.size, weight: 900, fill: '#fff', font: 'Barlow Condensed' }) + T(tl[1] || '', W * 0.075, H * 0.15 + f1.size * 0.82 + f2.size * 0.9, { size: f2.size, weight: 900, fill: ac, font: 'Barlow Condensed', extra: 'font-style="italic"' }) + '</g>';
    const rp = richPara(String(k.body || ''), W * 0.08, H * 0.15 + f1.size * 0.82 + f2.size * 0.9 + 26 * m, W * 0.55, H * 0.12, { max: 46 * m, min: 14, weight: 400, fill: '#fff', acc: ac, accWeight: 800, lh: 1.2 });
    s += `<g data-blk="body">${rp.svg}</g>`;
    const ps = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (ps ? `<image href="${ps}" x="${W * 0.55}" y="${H * 0.46}" width="${W * 0.42}" height="${H * 0.46}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Producto (PNG sin fondo)', W * 0.58, H * 0.52, W * 0.36, H * 0.36, '#ffffff')) + '</g>';
    const pl = at(c, 1);
    s += '<g data-blk="subphoto_1">' + (pl ? `<image href="${pl}" x="${W * 0.7}" y="${H * 0.04}" width="${W * 0.24}" height="${H * 0.11}" preserveAspectRatio="xMaxYMid meet"/>` : T(String(k.sideText || '').toUpperCase(), W * 0.94, H * 0.1, { size: 64 * m, weight: 900, fill: '#fff', anchor: 'end', ls: 2 * m })) + '</g>';
    const lg = b.logo || at(c, 2);
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.05}" y="${H * 0.88}" width="${W * 0.3}" height="${H * 0.08}" preserveAspectRatio="xMinYMid meet"/>` : T((b.name || 'Tu Marca').toUpperCase(), W * 0.05, H * 0.93, { size: 54 * m, weight: 900, fill: '#fff', font: 'Barlow Condensed', extra: 'font-style="italic"' }) + T(String(k.note || ''), W * 0.052, H * 0.955, { size: 16 * m, weight: 700, fill: '#fff' })) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P70 · Aniversario con foto grupal y barra de logos ───────────── */
export const aniversarioCorte = {
  id: 'aniversarioCorte', name: 'Aniversario con foto grupal y barra de logos', desc: 'Foto a sangre con fundido a blanco arriba, saludo en tres niveles, cinta de fecha y barra inferior redondeada con logos.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, mar = b.primary, rd = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>` + scene(c, 0, H * 0.4, W, H * 0.54);
    s += `<linearGradient id="afg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><rect x="0" y="${H * 0.38}" width="${W}" height="${H * 0.16}" fill="url(#afg)"/>`;
    const tl = String(k.title || '').split('\n').filter(Boolean);
    const r0 = richPara(tl[0] || '', W * 0.1, H * 0.1, W * 0.8, H * 0.07, { max: 56 * m, min: 16, weight: 500, fill: darken(mar, 0.2), acc: darken(mar, 0.2), accWeight: 900, anchor: 'middle', lh: 1.1 });
    const f1 = fit(tl[1] || '', { maxW: W * 0.78, maxH: H * 0.06, max: 62 * m, min: 16, weight: 500, lh: 1 }), f2 = fit(tl[2] || '', { maxW: W * 0.55, maxH: H * 0.11, max: 190 * m, min: 30, weight: 900, lh: 1 });
    s += `<g data-blk="title">${r0.svg.replace(/<text /g, '<text font-style="italic" ')}` + T(tl[1] || '', W / 2, H * 0.2 + f1.size * 0.5, { size: f1.size, weight: 500, fill: '#111', anchor: 'middle' }) + T(tl[2] || '', W / 2, H * 0.2 + f1.size * 0.5 + f2.size * 0.85, { size: f2.size, weight: 900, fill: '#000', anchor: 'middle' }) + '</g>';
    const bw = W * 0.52, bx = (W - bw) / 2, bh = H * 0.036, by = H * 0.2 + f1.size * 0.5 + f2.size * 0.85 + 26 * m;
    s += `<g data-blk="badge"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${rd}"/>` + T(String(k.badge || ''), W / 2, by + bh * 0.72, { size: 38 * m, weight: 700, fill: '#fff', anchor: 'middle' }) + '</g>';
    // barra de logos
    const bar = H * 0.9;
    s += `<path d="M0,${H} V${bar + 40 * m} Q0,${bar} ${40 * m},${bar} H${W - 40 * m} Q${W},${bar} ${W},${bar + 40 * m} V${H} Z" fill="#fff" filter="url(#sh)"/>`;
    const l1 = at(c, 1) || b.logo, l2 = at(c, 2);
    s += '<g data-blk="logo">' + (l1 ? `<image href="${l1}" x="${W * 0.2}" y="${bar + 10 * m}" width="${W * 0.2}" height="${H * 0.085}" preserveAspectRatio="xMidYMid meet"/>` : T((b.name || 'Institución').toUpperCase(), W * 0.3, bar + H * 0.055, { size: 24 * m, weight: 700, fill: '#666', anchor: 'middle', font: PF })) + `<rect x="${W * 0.44}" y="${bar + 14 * m}" width="${2 * m}" height="${H * 0.075}" fill="#ddd"/>` + '</g>';
    s += '<g data-blk="subphoto_2">' + (l2 ? `<image href="${l2}" x="${W * 0.46}" y="${bar + 10 * m}" width="${W * 0.36}" height="${H * 0.085}" preserveAspectRatio="xMidYMid meet"/>` : dashed('Logo 2', W * 0.47, bar + 14 * m, W * 0.34, H * 0.075)) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── 176 · Producto con especificaciones en columnas y precio ───────────── */
export const productoSpecs = {
  id: 'productoSpecs', name: 'Producto con especificaciones en columnas', desc: 'Fondo de neón con marco biselado, título gigante de color, producto, columnas de especificaciones y caja de precio.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pk = b.accent, cy = b.primary;
    let s = `<linearGradient id="psb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a0f4a"/><stop offset=".5" stop-color="#5b1b78"/><stop offset="1" stop-color="#1a1650"/></linearGradient><rect width="${W}" height="${H}" fill="url(#psb)"/>` + scene(c, 0, 0, W, H) + `<rect width="${W}" height="${H}" fill="#12061f" opacity=".35"/>`;
    s += `<radialGradient id="psr" cx=".15" cy=".35" r=".5"><stop offset="0" stop-color="${pk}" stop-opacity=".55"/><stop offset="1" stop-color="${pk}" stop-opacity="0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#psr)"/><radialGradient id="psr2" cx=".88" cy=".45" r=".5"><stop offset="0" stop-color="${cy}" stop-opacity=".45"/><stop offset="1" stop-color="${cy}" stop-opacity="0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#psr2)"/>`;
    const cut = 70 * m;
    s += `<path d="M${W * 0.015},${H * 0.055} H${W * 0.985} V${H * 0.945} H${W * 0.015} Z" fill="none" stroke="${pk}" stroke-width="${6 * m}"/><path d="M0,0 H${W * 0.27} L${W * 0.3},${H * 0.055} H0 Z" fill="${pk}"/><path d="M${W},0 H${W * 0.73} L${W * 0.7},${H * 0.055} H${W} Z" fill="#3a3f9a"/>`;
    const lg = at(c, 2);
    s += '<g data-blk="note">' + T(String(k.note || '').toUpperCase(), W * 0.02, H * 0.045, { size: 50 * m, weight: 900, fill: '#fff' }) + '</g>';
    s += '<g data-blk="logo">' + (b.logo ? `<image href="${b.logo}" x="${W * 0.7}" y="${H * 0.008}" width="${W * 0.28}" height="${H * 0.045}" preserveAspectRatio="xMaxYMid meet"/>` : T((b.name || 'MARCA').toUpperCase(), W * 0.97, H * 0.042, { size: 40 * m, weight: 900, fill: '#fff', anchor: 'end', extra: 'font-style="italic"' })) + '</g>';
    s += `<g data-blk="badge">` + T(String(k.badge || '').toUpperCase(), W / 2 + 40 * m, H * 0.105, { size: 36 * m, weight: 600, fill: '#fff', anchor: 'middle', ls: 6 * m }) + '</g>';
    const tf = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.62, maxH: H * 0.12, max: 190 * m, min: 30, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(String(k.title || '').toUpperCase(), W / 2 + 40 * m, H * 0.115 + tf.size * 0.82, { size: tf.size, weight: 900, fill: cy, anchor: 'middle', extra: 'filter="url(#shs)"' }) + '</g>';
    const ps = at(c, 0), py = H * 0.25;
    s += '<g data-blk="subphoto_0">' + (ps ? `<image href="${ps}" x="${W * 0.16}" y="${py}" width="${W * 0.68}" height="${H * 0.5}" preserveAspectRatio="xMidYMid meet"/>` : dashed('Producto (PNG sin fondo)', W * 0.2, py + 20 * m, W * 0.6, H * 0.42, '#ffffff')) + '</g>';
    const sl = at(c, 1);
    s += '<g data-blk="subphoto_1">' + (sl ? `<image href="${sl}" x="${W * 0.05}" y="${H * 0.1}" width="${W * 0.11}" height="${H * 0.36}" preserveAspectRatio="xMidYMin meet"/>` : '') + '</g>';
    // columnas
    const cols = (k.points || []).map((p) => String(p).split('|').map((q) => q.trim())).filter((a) => a[0]).slice(0, 4), cw = W * 0.16, y0 = H * 0.8;
    s += `<rect x="${W * 0.016}" y="${H * 0.76}" width="${W * 0.968}" height="${H * 0.185}" fill="#08040f" opacity=".85"/>`;
    cols.forEach((a, i) => { const cx = W * (0.045 + i * 0.165) + cw / 2, fz = (t, mx) => Math.min(mx, (cw - 12 * m) / Math.max(String(t).length * 0.58, 1)); s += `<g data-blk="p${i}">` + T(a[0].toUpperCase(), cx, y0 + 30 * m, { size: fz(a[0], 36 * m), weight: 700, fill: '#fff', anchor: 'middle' }) + T(a[1] || '', cx, y0 + 66 * m, { size: fz(a[1] || '', 26 * m), weight: 900, fill: pk, anchor: 'middle' }) + T(a[2] || '', cx, y0 + 98 * m, { size: fz(a[2] || '', 24 * m), weight: 500, fill: '#fff', anchor: 'middle' }) + (i ? `<rect x="${cx - cw / 2 - 8 * m}" y="${y0 - 10 * m}" width="${2 * m}" height="${H * 0.12}" fill="${pk}" opacity=".7"/>` : '') + '</g>'; });
    // precio
    const pr = String(k.big || '').split('\n'), bx = W * 0.72, bw = W * 0.26, by = H * 0.79;
    s += `<g data-blk="big"><linearGradient id="psg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b3bd0"/><stop offset="1" stop-color="${pk}"/></linearGradient><rect x="${bx}" y="${by}" width="${bw}" height="${H * 0.1}" rx="${16 * m}" fill="url(#psg)"/>` + T(pr[0] || '', bx + bw / 2, by + H * 0.06, { size: Math.min(66 * m, (bw - 24 * m) / Math.max((pr[0] || '').length * 0.6, 1)), weight: 900, fill: '#fff', anchor: 'middle' }) + T('PRECIO EN SOLES', bx + bw / 2, by + H * 0.088, { size: 22 * m, weight: 600, fill: '#fff', anchor: 'middle' }) + T(pr[1] || '', bx + bw / 2, by + H * 0.13, { size: Math.min(28 * m, (W * 0.3) / Math.max((pr[1] || '').length * 0.58, 1)), weight: 600, fill: '#fff', anchor: 'middle' }) + '</g>';
    s += `<g data-blk="footer"><path d="M0,${H} V${H * 0.955} H${W} V${H} Z" fill="${pk}"/>` + T(String(k.sideText || '').split('').join(' '), W / 2, H * 0.985, { size: 38 * m, weight: 500, fill: '#fff', anchor: 'middle' }) + '</g>';
    return doc(c, '', s);
  },
};
