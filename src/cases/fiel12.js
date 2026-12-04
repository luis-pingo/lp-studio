// Familia de saludos y tecnología (P120, 165): saludo con equipo y ola, y producto gamer con marco biselado.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';

const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#777') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/* ───────────── P120 · Saludo con equipo, título con contorno y ola ───────────── */
export const saludoEquipo = {
  id: 'saludoEquipo', name: 'Saludo con equipo y título con contorno', desc: 'Fondo luminoso, fecha en píldora, saludo en dos líneas con contorno 3D, texto de apoyo, equipo recortado y ola de marca con logo.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, bl = b.primary, dk = darken(bl, 0.45), ac = b.accent;
    let s = `<linearGradient id="seb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${lighten(bl, 0.88)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#seb)"/>` + scene(c, 0, 0, W, H * 0.8) + `<rect width="${W}" height="${H * 0.8}" fill="#fff" opacity=".55"/>`;
    // fecha
    const bw = Math.max(W * 0.3, measure(String(k.badge || ''), 38 * m, 800) + 80 * m);
    s += `<g data-blk="badge"><rect x="${W * 0.27}" y="${H * 0.082}" width="${bw}" height="${H * 0.045}" rx="${H * 0.0225}" fill="${dk}"/>` + T(String(k.badge || ''), W * 0.27 + bw / 2, H * 0.082 + H * 0.032, { size: 38 * m, weight: 800, fill: '#fff', anchor: 'middle' }) + '</g>';
    // título
    const tl = String(k.title || '').split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.7, maxH: H * 0.08, max: 100 * m, min: 18, weight: 900, lh: 1 }), f2 = fit((tl[1] || '').toUpperCase(), { maxW: W * 0.82, maxH: H * 0.14, max: 190 * m, min: 30, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(tl[0] || '', W * 0.47, H * 0.2, { size: f1.size, weight: 900, fill: dk, anchor: 'middle', extra: 'font-style="italic"' });
    const y2 = H * 0.2 + f2.size * 0.88;
    s += T((tl[1] || '').toUpperCase(), W * 0.5 + 8 * m, y2 + 8 * m, { size: f2.size, weight: 900, fill: bl, anchor: 'middle', extra: `stroke="${bl}" stroke-width="${26 * m}" stroke-linejoin="round" font-style="italic"` }) + T((tl[1] || '').toUpperCase(), W * 0.5, y2, { size: f2.size, weight: 900, fill: '#fff', anchor: 'middle', extra: `stroke="${lighten(bl, 0.1)}" stroke-width="${12 * m}" paint-order="stroke" stroke-linejoin="round" font-style="italic"` }) + '</g>';
    const rp = richPara(String(k.body || ''), W * 0.15, y2 + 26 * m, W * 0.7, H * 0.09, { max: 36 * m, min: 12, weight: 400, fill: '#222', acc: bl, accWeight: 800, anchor: 'middle', lh: 1.25 });
    s += `<g data-blk="body">${rp.svg.replace(/<text /g, '<text ')}</g>`;
    // equipo
    const gp = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (gp ? `<image href="${gp}" x="0" y="${H * 0.48}" width="${W}" height="${H * 0.45}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del equipo (PNG sin fondo)', W * 0.08, H * 0.52, W * 0.84, H * 0.36)) + '</g>';
    // ola
    const wy = H * 0.84;
    s += `<linearGradient id="sew" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${bl}"/><stop offset="1" stop-color="${lighten(bl, 0.3)}"/></linearGradient><path d="M0,${wy + 30 * m} C${W * 0.2},${wy - 20 * m} ${W * 0.45},${wy + 50 * m} ${W * 0.7},${wy + 10 * m} S${W * 0.95},${wy - 30 * m} ${W},${wy - 10 * m} V${H} H0 Z" fill="url(#sew)"/><path d="M0,${wy + 70 * m} C${W * 0.25},${wy + 10 * m} ${W * 0.5},${wy + 90 * m} ${W * 0.75},${wy + 50 * m} S${W * 0.97},${wy + 30 * m} ${W},${wy + 40 * m} V${H} H0 Z" fill="${dk}"/>`;
    const lg = at(c, 1) || b.logo, nm = b.name || 'Tu Marca';
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.25}" y="${H * 0.9}" width="${W * 0.5}" height="${H * 0.08}" preserveAspectRatio="xMidYMid meet"/>` : T(nm, W / 2, H * 0.945, { size: 70 * m, weight: 800, fill: '#fff', anchor: 'middle' })) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── 165 · Producto gamer con marco biselado ───────────── */
export const productoGamer = {
  id: 'productoGamer', name: 'Producto gamer con marco biselado', desc: 'Fondo oscuro con ecualizador, marco de color con esquinas cortadas, número grande, título pesado, producto y caja de precio.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pk = b.primary, ac = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="#0a0a0c"/>`;
    for (let i = 0; i < 26; i++) { const bw = W / 26, h = (0.02 + ((i * 37) % 11) / 11 * 0.1) * H; s += `<rect x="${i * bw + 2 * m}" y="${H - h}" width="${bw - 6 * m}" height="${h}" fill="#1b1b22"/>`; }
    const cut = 90 * m, x0 = W * 0.04, y0 = H * 0.04, x1 = W * 0.96, y1 = H * 0.96;
    s += `<linearGradient id="pgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pk}"/><stop offset="1" stop-color="${lighten(pk, 0.25)}"/></linearGradient><path d="M${x0},${y0 + cut} L${x0 + cut},${y0} H${x1 - cut} L${x1},${y0 + cut} V${y1 - cut} L${x1 - cut},${y1} H${x0 + cut} L${x0},${y1 - cut} Z" fill="url(#pgb)"/><path d="M${x0 + 24 * m},${y0 + cut} L${x0 + cut},${y0 + 24 * m} H${x1 - cut} L${x1 - 24 * m},${y0 + cut} V${y1 - cut} L${x1 - cut},${y1 - 24 * m} H${x0 + cut} L${x0 + 24 * m},${y1 - cut} Z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${3 * m}"/>`;
    // número y marca
    s += `<g data-blk="badge">` + T(String(k.badge || ''), W * 0.035, H * 0.185, { size: 250 * m, weight: 900, fill: '#fff', extra: `stroke="#0a0a0c" stroke-width="${6 * m}" paint-order="stroke"` }) + '</g>';
    const lg = at(c, 1) || b.logo;
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.55}" y="${H * 0.065}" width="${W * 0.38}" height="${H * 0.09}" preserveAspectRatio="xMaxYMid meet"/>` : T(String(k.note || b.name || 'MARCA').toUpperCase(), W * 0.92, H * 0.12, { size: 52 * m, weight: 900, fill: '#fff', anchor: 'end' })) + '</g>';
    // título
    const tl = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.72, maxH: H * 0.18, max: 110 * m, min: 22, weight: 900, lh: 0.95 });
    s += `<g data-blk="title">`; tl.lines.forEach((l, i) => { s += T(l, W * 0.18, H * 0.24 + tl.size * 0.82 + i * tl.size * 0.95, { size: tl.size, weight: 900, fill: '#0a0a0c' }); });
    const ty = H * 0.24 + tl.size * 0.82 + tl.lines.length * tl.size * 0.95;
    s += `<rect x="${W * 0.18}" y="${ty - tl.size * 0.4}" width="${W * 0.5}" height="${2 * m}" fill="#fff"/>` + T(String(k.body || '').toUpperCase(), W * 0.18, ty + 36 * m, { size: 46 * m, weight: 900, fill: '#fff' }) + '</g>';
    // producto
    const ps = at(c, 0), py = ty + 60 * m, ph = H * 0.96 - py - 200 * m;
    s += '<g data-blk="subphoto_0">' + (ps ? `<image href="${ps}" x="${W * 0.18}" y="${py}" width="${W * 0.7}" height="${ph}" preserveAspectRatio="xMidYMid meet"/>` : dashed('Producto (PNG sin fondo)', W * 0.2, py + 20 * m, W * 0.66, ph - 40 * m, '#ffffff')) + '</g>';
    s += `<g data-blk="sideText">` + T(String(k.sideText || '').toUpperCase().split('').join(' '), W * 0.1, H * 0.6, { size: 70 * m, weight: 900, fill: '#0a0a0c', anchor: 'middle', extra: `transform="rotate(-90 ${W * 0.1} ${H * 0.6})"` }) + '</g>';
    // precio
    const pr = String(k.big || '').split('\n'), bx = W * 0.62, by = H * 0.8, bw = W * 0.31, bh = H * 0.13;
    s += `<g data-blk="big">` + T(String(pr[2] || 'Precio').split('|')[0], bx + bw / 2, by - 18 * m, { size: 32 * m, weight: 800, fill: '#0a0a0c', anchor: 'middle' }) + `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${26 * m}" fill="#fff"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh * 0.52}" rx="${26 * m}" fill="${lighten(pk, 0.2)}"/>` + T('SOLES', bx + 24 * m, by + 34 * m, { size: 22 * m, weight: 700, fill: '#0a0a0c' }) + T(pr[0] || '', bx + bw / 2, by + bh * 0.46, { size: 58 * m, weight: 900, fill: '#0a0a0c', anchor: 'middle' }) + T('DÓLARES', bx + 24 * m, by + bh * 0.76, { size: 22 * m, weight: 700, fill: '#0a0a0c' }) + T(pr[1] || '', bx + bw / 2 + 30 * m, by + bh * 0.92, { size: 42 * m, weight: 900, fill: pk, anchor: 'middle' }) + '</g>';
    return doc(c, '', s);
  },
};
