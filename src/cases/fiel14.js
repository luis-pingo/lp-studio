// Familia de consejos y ofertas (P107, P118): consejo numerado sobre foto y lista de precios con tarjeta azul.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';

const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#777') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });
const leaf = (x, y, r, rot, col) => `<path d="M0,0 C${r * 0.5},${-r * 0.55} ${r * 1.1},${-r * 0.2} ${r * 1.3},${r * 0.1} C${r * 0.9},${r * 0.45} ${r * 0.4},${r * 0.4} 0,0 Z" fill="${col}" transform="translate(${x} ${y}) rotate(${rot})"/>`;

/* ───────────── P107 · Consejo numerado con foto y hojas ───────────── */
export const consejoNumerado = {
  id: 'consejoNumerado', name: 'Consejo numerado sobre foto (con hojas)', desc: 'Fondo blanco con hojas, titular con parte en caja de color, lista con viñetas, foto a sangre con fundido y esquina oscura con marca.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, gr = b.primary, ink = darken(b.accent, 0.0);
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>` + scene(c, 0, H * 0.36, W, H * 0.64);
    s += `<linearGradient id="cnf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><rect x="0" y="${H * 0.33}" width="${W}" height="${H * 0.24}" fill="url(#cnf)"/>`;
    s += '<g data-blk="subphoto_2">' + leaf(W * 0.2, H * 0.1, 170 * m, 28, '#5aa83a') + leaf(W * 0.93, H * 0.015, 330 * m, 150, '#4d9a33') + leaf(0, H * 0.46, 260 * m, 40, '#6bb44a') + leaf(W * 0.82, H * 0.6, 150 * m, -20, '#5aa83a') + '</g>';
    // titular
    const tl = String(k.title || '').split('\n').filter(Boolean), l1 = tl[0] || '', l2p = String(tl[1] || '').split('|');
    const p1 = l1.split('**').join('');
    let sz = 100 * m; while (sz > 20 && Math.max(measure(p1, sz, 700), measure(l2p[0] || '', sz, 500) + 16 * m + measure(l2p[1] || '', sz, 800) + 50 * m) > W * 0.84) sz -= 3 * m;
    s += `<g data-blk="title">`;
    const r1 = richPara(l1, W * 0.09, H * 0.135, W * 0.8, sz * 1.2, { max: sz, min: sz, weight: 500, fill: '#2f3d44', acc: '#2f3d44', accWeight: 900, lh: 1.1 }); s += r1.svg;
    const y2 = H * 0.135 + sz * 1.1 + sz * 0.82, w2a = measure(l2p[0] || '', sz, 500) + 16 * m, w2b = measure(l2p[1] || '', sz, 800) + 50 * m;
    s += T(l2p[0] || '', W * 0.09, y2, { size: sz, weight: 500, fill: '#2f3d44' });
    if (l2p[1]) s += `<rect x="${W * 0.09 + w2a}" y="${y2 - sz * 0.88}" width="${w2b}" height="${sz * 1.1}" fill="${gr}"/>` + T(l2p[1], W * 0.09 + w2a + w2b / 2, y2, { size: sz, weight: 800, fill: '#fff', anchor: 'middle' });
    s += '</g>';
    // lista
    const items = String(k.body || '').split('\n').filter(Boolean), ly = y2 + sz * 0.5;
    const rp = richPara(items.map((t) => '• ' + t).join('\n'), W * 0.28, ly, W * 0.68, H * 0.16, { max: 38 * m, min: 12, weight: 400, fill: darken(gr, 0.1), acc: darken(gr, 0.1), accWeight: 800, lh: 1.12 });
    s += `<g data-blk="body">${rp.svg}</g>`;
    // esquina oscura con marca
    s += `<path d="M0,${H * 0.88} Q${W * 0.02},${H * 0.99} ${W * 0.2},${H} H0 Z" fill="#33454d"/><path d="M${W * 0.72},${H} Q${W * 0.8},${H * 0.93} ${W},${H * 0.945} V${H} Z" fill="#33454d"/>`;
    const lg = b.logo || at(c, 1);
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.78}" y="${H * 0.945}" width="${W * 0.19}" height="${H * 0.045}" preserveAspectRatio="xMaxYMid meet"/>` : T(b.name || 'Tu Marca', W * 0.95, H * 0.975, { size: 54 * m, weight: 900, fill: '#fff', anchor: 'end' })) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P118 · Lista de precios con tarjeta azul ───────────── */
export const listaPrecios = {
  id: 'listaPrecios', name: 'Lista de precios en tarjeta azul', desc: 'Foto de ambiente, logo y titular en cursiva, píldora, productos a la izquierda y tarjeta azul con filas de producto y precio.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, bl = '#1b57c8', rd = b.primary;
    let s = `<rect width="${W}" height="${H}" fill="#2a74c9"/>` + scene(c, 0, 0, W, H) + `<linearGradient id="lpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d4aa0" stop-opacity=".55"/><stop offset=".5" stop-color="#0d4aa0" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient><rect width="${W}" height="${H}" fill="url(#lpg)"/>`;
    const lg = b.logo || at(c, 2);
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.3}" y="${H * 0.04}" width="${W * 0.4}" height="${H * 0.09}" preserveAspectRatio="xMidYMid meet"/>` : T(b.name || 'Tu Marca', W / 2, H * 0.1, { size: 64 * m, weight: 900, fill: '#fff', anchor: 'middle' })) + '</g>';
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), f = fit(tl.reduce((a, q) => (q.length > a.length ? q : a), ''), { maxW: W * 0.78, maxH: H * 0.08, max: 96 * m, min: 20, weight: 900, lh: 1 });
    s += `<g data-blk="title">`; tl.forEach((l, i) => { s += T(l, W / 2, H * 0.185 + i * f.size * 1.02, { size: f.size, weight: 900, fill: '#fff', anchor: 'middle', extra: 'font-style="italic" filter="url(#sh)"' }); }); s += '</g>';
    const by = H * 0.185 + tl.length * f.size * 1.02 + 14 * m, bw = Math.max(W * 0.34, measure(String(k.badge || '').toUpperCase(), 32 * m, 800) + 80 * m);
    s += `<g data-blk="badge"><rect x="${(W - bw) / 2}" y="${by}" width="${bw}" height="${50 * m}" rx="${25 * m}" fill="${rd}" stroke="#fff" stroke-width="${3 * m}"/>` + T(String(k.badge || '').toUpperCase(), W / 2, by + 36 * m, { size: 32 * m, weight: 800, fill: '#fff', anchor: 'middle' }) + '</g>';
    const ps = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (ps ? `<image href="${ps}" x="${W * 0.03}" y="${H * 0.4}" width="${W * 0.5}" height="${H * 0.52}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Productos (PNG sin fondo)', W * 0.05, H * 0.45, W * 0.44, H * 0.4, '#ffffff')) + '</g>';
    // tarjeta
    const cx = W * 0.57, cy = H * 0.485, cw = W * 0.4, ch = H * 0.43;
    s += `<g data-blk="body"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${30 * m}" fill="${bl}" stroke="#fff" stroke-opacity=".7" stroke-width="${4 * m}" filter="url(#sh)"/><rect x="${cx + 28 * m}" y="${cy + 24 * m}" width="${cw - 56 * m}" height="${H * 0.07}" rx="${12 * m}" fill="${rd}" stroke="#fff" stroke-width="${3 * m}"/>`;
    const hd = String(k.big || '').toUpperCase().split('\n'), hf = fit(hd.reduce((a, q) => (q.length > a.length ? q : a), ''), { maxW: cw - 90 * m, maxH: H * 0.045, max: 38 * m, min: 12, weight: 900, lh: 1 });
    hd.forEach((l, i) => { s += T(l, cx + cw / 2, cy + 24 * m + H * 0.03 + i * hf.size * 0.95, { size: hf.size, weight: 900, fill: '#fff', anchor: 'middle' }); });
    s += '</g>';
    s += `<g data-blk="note">` + T(String(k.note || ''), cx + cw / 2, cy + H * 0.125, { size: 24 * m, weight: 400, fill: '#fff', anchor: 'middle' }) + '</g>';
    const rows = (k.points || []).map((p) => String(p).split('|').map((q) => q.trim())).filter((a) => a[0]).slice(0, 5), ry = cy + H * 0.155, rh = Math.min(H * 0.062, (ch - H * 0.175) / Math.max(rows.length, 1) - 8 * m);
    rows.forEach((a, i) => {
      const y = ry + i * (rh + 8 * m), lw = cw * 0.4;
      s += `<g data-blk="p${i}"><path d="M${cx + 14 * m},${y + rh} V${y + 14 * m} Q${cx + 14 * m},${y} ${cx + 30 * m},${y} H${cx + 14 * m + lw} V${y + rh} Z" fill="#fff"/>` + T(String(a[0]).toUpperCase(), cx + 14 * m + lw / 2, y + rh * 0.62, { size: Math.min(24 * m, (lw - 14 * m) / Math.max(String(a[0]).length * 0.62, 1)), weight: 600, fill: '#333', anchor: 'middle' }) + `<rect x="${cx + 14 * m + lw}" y="${y}" width="${cw - 28 * m - lw}" height="${rh}" fill="${rd}"/>` + T('S/' + String(a[1] || ''), cx + 14 * m + lw + 16 * m, y + rh * 0.55, { size: rh * 0.55, weight: 900, fill: '#fff', extra: 'font-style="italic"' }) + (a[2] ? T('Precio regular: S/' + a[2], cx + 14 * m + lw + 16 * m, y + rh * 0.9, { size: rh * 0.2, weight: 500, fill: '#fff' }) : '') + '</g>';
    });
    // pie
    const sd = String(k.sideText || ''), sw = measure(sd.toUpperCase(), 30 * m, 800) + 70 * m;
    s += `<g data-blk="sideText">` + icon('pin', W * 0.07, H * 0.953, 40 * m, { color: '#fff', sw: 2 }) + T('ENCUÉNTRALOS EN', W * 0.105, H * 0.96, { size: 28 * m, weight: 800, fill: '#fff' }) + `<rect x="${W * 0.44}" y="${H * 0.93}" width="${W * 0.5}" height="${H * 0.048}" rx="${H * 0.024}" fill="${rd}" stroke="#fff" stroke-width="${3 * m}"/>` + T(sd.toUpperCase(), W * 0.69, H * 0.96, { size: 30 * m, weight: 800, fill: '#fff', anchor: 'middle' }) + '</g>';
    return doc(c, '', s);
  },
};
