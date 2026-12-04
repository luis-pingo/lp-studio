// Familia de marcas (P44–P58): panel de color con foto superior, dato con ilustración y promo con sello pincelado.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, textOn, measure, jaggedPath } from '../engine/util.js';

const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-opacity=".6" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/* ───────────── P44 · Panel de color con foto superior (convocatoria) ───────────── */
export const panelFoto = {
  id: 'panelFoto', name: 'Panel de color con foto superior', desc: 'Foto arriba, panel de marca con esquinas redondeadas y logo circular, título en dos tamaños, lista a dos columnas y pie blanco con contacto.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pr = b.primary, ph = H * 0.34, py = H * 0.34, fy = H * 0.835;
    let s = `<rect width="${W}" height="${H}" fill="${pr}"/>` + scene(c, 0, 0, W, py + 40 * m);
    // panel
    s += `<path d="M0,${H} V${py + 90 * m} Q0,${py} ${90 * m},${py} H${W - 90 * m} Q${W},${py} ${W},${py + 90 * m} V${H} Z" fill="${pr}"/>`;
    // logo circular
    const lg = at(c, 1) || b.logo, cr = 62 * m;
    s += `<g data-blk="logo"><circle cx="${W / 2}" cy="${py}" r="${cr}" fill="#fff" filter="url(#sh)"/>` + (lg ? `<image href="${lg}" x="${W / 2 - cr * 0.78}" y="${py - cr * 0.78}" width="${cr * 1.56}" height="${cr * 1.56}" preserveAspectRatio="xMidYMid meet"/>` : T(b.name || 'Tu Marca', W / 2, py + 10 * m, { size: 30 * m, weight: 900, fill: pr, anchor: 'middle', maxW: cr * 1.7 })) + '</g>';
    // título
    const tl = String(k.title || '').split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.7, maxH: H * 0.06, max: 74 * m, min: 18, weight: 500, lh: 1 }), f2 = fit(tl[1] || '', { maxW: W * 0.86, maxH: H * 0.1, max: 120 * m, min: 22, weight: 900, lh: 1 });
    const ty = py + H * 0.135;
    s += `<g data-blk="title">` + T(tl[0] || '', W / 2, ty, { size: f1.size, weight: 500, fill: '#fff', anchor: 'middle' }) + T(tl[1] || '', W / 2, ty + f2.size * 0.95, { size: f2.size, weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    // lista a dos columnas
    const items = (k.points || []).map((p) => String(p)).filter(Boolean).slice(0, 8), half = Math.ceil(items.length / 2), ly = ty + f2.size * 0.95 + H * 0.06, lh = Math.min(H * 0.052, (fy - ly - 20 * m) / Math.max(half, 1));
    items.forEach((t, i) => {
      const col = i < half ? 0 : 1, row = i % half, x = W * (col ? 0.52 : 0.12), y = ly + row * lh;
      s += `<g data-blk="p${i}"><rect x="${x}" y="${y - 12 * m}" width="${12 * m}" height="${12 * m}" fill="#fff"/>`;
      const rp = richPara(t, x + 36 * m, y - 26 * m, W * 0.4, lh, { max: 32 * m, min: 12, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.1 });
      s += rp.svg + '</g>';
    });
    // pie blanco
    s += `<path d="M0,${H} V${fy + 80 * m} Q0,${fy} ${80 * m},${fy} H${W - 80 * m} Q${W},${fy} ${W},${fy + 80 * m} V${H} Z" fill="#fff"/>`;
    const nm = b.name || 'Tu Marca', nf = fit(nm, { maxW: W * 0.26, maxH: 60 * m, max: 64 * m, min: 16, weight: 900, lh: 1 });
    s += `<g data-blk="footer">` + T(nm, W * 0.06, fy + H * 0.075, { size: nf.size, weight: 900, fill: pr }) + T(String(k.big || '').toUpperCase(), W * 0.06, fy + H * 0.075 + 30 * m, { size: 24 * m, weight: 900, fill: pr, ls: 2 * m }) + `<rect x="${W * 0.34}" y="${fy + H * 0.04}" width="${2 * m}" height="${H * 0.06}" fill="#ddd"/>` + '</g>';
    const bd = String(k.badge || '').split('\n');
    s += `<g data-blk="badge">` + T(bd[0] || '', W * 0.36, fy + H * 0.065, { size: 26 * m, weight: 600, fill: pr, extra: 'font-style="italic"' }) + T(bd[1] || '', W * 0.36, fy + H * 0.065 + 40 * m, { size: 46 * m, weight: 900, fill: pr, extra: 'font-style="italic"' }) + '</g>';
    s += `<g data-blk="note">` + T(String(k.note || ''), W * 0.7, fy + H * 0.04, { size: 28 * m, weight: 800, fill: '#111', anchor: 'middle' }) + '</g>';
    const pill = (x, y, w, txt, blk) => `<g data-blk="${blk}"><rect x="${x}" y="${y}" width="${w}" height="${50 * m}" rx="${25 * m}" fill="${pr}"/>` + T(txt, x + w / 2 + 12 * m, y + 34 * m, { size: Math.min(28 * m, (w - 60 * m) / Math.max(txt.length * 0.55, 1)), weight: 800, fill: '#fff', anchor: 'middle' }) + '</g>';
    s += pill(W * 0.5, fy + H * 0.062, W * 0.3, String(k.body || ''), 'body') + pill(W * 0.815, fy + H * 0.062, W * 0.165, String(k.sideText || ''), 'sideText');
    return doc(c, '', s);
  },
};

/* ───────────── P50 · Dato con ilustración a la izquierda y texto a la derecha ───────────── */
export const datoIlustrado = {
  id: 'datoIlustrado', name: 'Dato con ilustración (texto a la derecha)', desc: 'Ilustración a sangre, titular blanco con palabra en caja, cifra destacada con resaltador, tarjeta de contexto y fuente.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pr = b.primary, ac = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="${pr}"/>` + scene(c, 0, 0, W * 0.62, H);
    s += `<linearGradient id="dib" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="${pr}" stop-opacity="0"/><stop offset="1" stop-color="${pr}"/></linearGradient><rect width="${W * 0.66}" height="${H}" fill="url(#dib)"/>`;
    const x = W * 0.56, w = W * 0.38;
    // titular: líneas blancas y última en caja
    const tl = String(k.title || '').split('\n').filter(Boolean), f = fit(tl.join(' '), { maxW: w, maxH: H * 0.16, max: 58 * m, min: 18, weight: 800, lh: 1.08 });
    s += `<g data-blk="title">`; const sz = Math.min(f.size, 58 * m); let y = H * 0.17;
    tl.forEach((l, i) => { const last = i === tl.length - 1 && tl.length > 1, tw = measure(l, sz, 800); if (last) s += `<rect x="${x + w - tw - 16 * m}" y="${y - sz * 0.84}" width="${tw + 28 * m}" height="${sz * 1.1}" fill="#3b1a8f"/>`; s += T(l, x + w, y, { size: sz, weight: 800, fill: '#fff', anchor: 'end' }); y += sz * 1.12; });
    s += '</g>';
    const rp = richPara(String(k.body || ''), x, y + 40 * m, w, H * 0.3, { max: 38 * m, min: 12, weight: 700, fill: '#fff', acc: '#fff', accWeight: 800, anchor: 'end', lh: 1.22 });
    s += `<g data-blk="body">${rp.svg}</g>`;
    // tarjeta
    const cy = H * 0.57, ch = H * 0.17, cw = w * 0.9, cx = x + w - cw, cp = at(c, 0);
    s += `<g data-blk="subphoto_0"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${14 * m}" fill="#fff" filter="url(#sh)"/>` + (cp ? `<image href="${cp}" x="${cx + 10 * m}" y="${cy + 8 * m}" width="${cw - 20 * m}" height="${ch * 0.62}" preserveAspectRatio="xMidYMid meet"/>` : dashed('Imagen de apoyo', cx + 14 * m, cy + 10 * m, cw - 28 * m, ch * 0.55, '#999')) + '</g>';
    const np = richPara(String(k.note || ''), cx + 30 * m, cy + ch * 0.62 + 8 * m, cw - 60 * m, ch * 0.36 - 12 * m, { max: 26 * m, min: 10, weight: 700, fill: '#fff', acc: '#fff', accWeight: 800, anchor: 'middle', lh: 1.1 });
    s += `<g data-blk="note"><rect x="${cx + 18 * m}" y="${cy + ch * 0.62}" width="${cw - 36 * m}" height="${ch * 0.36}" rx="${10 * m}" fill="#ef4e63"/>${np.svg}</g>`;
    // fuente
    const sf = String(k.sideText || ''), sw = measure(sf, 26 * m, 800) + 36 * m;
    s += `<g data-blk="sideText"><rect x="${x + w - sw}" y="${H * 0.86}" width="${sw}" height="${50 * m}" fill="#fff"/>` + T(sf, x + w - sw / 2, H * 0.86 + 35 * m, { size: 26 * m, weight: 800, fill: '#3b1a8f', anchor: 'middle' }) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P55 · Promoción con sello pincelado sobre foto ───────────── */
export const promoSello = {
  id: 'promoSello', name: 'Promoción con sello pincelado (foto a sangre)', desc: 'Foto a sangre con sello de pincel negro y rojo, cifra gigante, caja de logo en la esquina y nota legal al pie.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, red = b.primary;
    let s = scene(c, 0, 0, W, H);
    s += `<linearGradient id="psb" x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient><rect width="${W}" height="${H}" fill="url(#psb)"/>`;
    // sello pincelado: trazo rojo irregular con cuerpo negro y cerdas sueltas
    const sx = W * 0.06, sy = H * 0.075, sw = W * 0.56, sh = H * 0.25, rot = -5, cxm = sx + sw / 2, cym = sy + sh / 2;
    const redPts = [[sx - sw * 0.02, sy + sh * 0.3], [sx + sw * 0.1, sy - sh * 0.04], [sx + sw * 0.52, sy - sh * 0.02], [sx + sw * 1.02, sy + sh * 0.1], [sx + sw * 0.98, sy + sh * 0.6], [sx + sw * 0.94, sy + sh * 1.04], [sx + sw * 0.42, sy + sh * 0.98], [sx - sw * 0.01, sy + sh * 0.92]];
    const blkPts = [[sx + sw * 0.025, sy + sh * 0.3], [sx + sw * 0.08, sy + sh * 0.05], [sx + sw * 0.5, sy + sh * 0.03], [sx + sw * 0.985, sy + sh * 0.14], [sx + sw * 0.95, sy + sh * 0.58], [sx + sw * 0.915, sy + sh * 0.95], [sx + sw * 0.42, sy + sh * 0.92], [sx + sw * 0.04, sy + sh * 0.87]];
    let streaks = ''; [[0.02, 0.2, -0.12, 0.012], [0.0, 0.62, -0.14, 0.01], [0.99, 0.3, 0.12, 0.01], [0.96, 0.78, 0.13, 0.012], [0.3, 1.02, 0.01, 0.02]].forEach(([fx, fy, dx, th], i) => { const x1 = sx + sw * fx, y1 = sy + sh * fy; streaks += `<path d="M${x1},${y1} l${sw * dx},${-sh * 0.03} l0,${sh * th * 2.5} z" fill="${red}"/>`; });
    s += `<g data-blk="badge" transform="rotate(${rot} ${cxm} ${cym})"><path d="${jaggedPath(redPts, 9 * m, 17 * m, 11)}" fill="${red}"/>${streaks}<path d="${jaggedPath(blkPts, 6 * m, 13 * m, 23)}" fill="#0b0b0b"/>` + T(String(k.badge || '').toUpperCase(), sx + sw * 0.3, sy + sh * 0.27, { size: 30 * m, weight: 900, fill: '#fff', anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), bg = fit(tl[0] || '', { maxW: sw * 0.27, maxH: sh * 0.62, max: 220 * m, min: 40, weight: 900, lh: 1 });
    s += `<g data-blk="title" transform="rotate(${rot} ${cxm} ${cym})">` + T(tl[0] || '', sx + sw * 0.09, sy + sh * 0.78, { size: bg.size, weight: 900, fill: '#fff', extra: `font-style="italic" stroke="${red}" stroke-width="${7 * m}" paint-order="stroke" stroke-linejoin="round"` });
    const r2 = fit(tl[1] || '', { maxW: sw * 0.5, maxH: sh * 0.3, max: 92 * m, min: 18, weight: 900, lh: 1 });
    s += T(tl[1] || '', sx + sw * 0.64, sy + sh * 0.5, { size: r2.size, weight: 900, fill: '#fff', anchor: 'middle', extra: `font-style="italic" stroke="${red}" stroke-width="${4 * m}" paint-order="stroke"` }) + T(tl[2] || '', sx + sw * 0.66, sy + sh * 0.5 + r2.size * 0.88, { size: r2.size * 0.72, weight: 900, fill: '#fff', anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    if (k.big) s += `<g data-blk="big" transform="rotate(${rot} ${cxm} ${cym})">` + T(String(k.big).toUpperCase(), sx + sw * 0.68, sy + sh * 0.82, { size: 25 * m, weight: 800, fill: '#fff', anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    // caja de logo
    const lg = at(c, 1) || b.logo, bw = W * 0.18;
    s += `<g data-blk="logo"><rect x="${W - bw}" y="0" width="${bw}" height="${bw * 0.85}" fill="${red}"/>` + (lg ? `<image href="${lg}" x="${W - bw + 12 * m}" y="${12 * m}" width="${bw - 24 * m}" height="${bw * 0.85 - 24 * m}" preserveAspectRatio="xMidYMid meet"/>` : T((b.name || 'MARCA').toUpperCase(), W - bw / 2, bw * 0.5, { size: 30 * m, weight: 900, fill: '#fff', anchor: 'middle' })) + '</g>';
    const rp = richPara(String(k.note || ''), W * 0.05, H * 0.935, W * 0.9, H * 0.05, { max: 17 * m, min: 8, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, anchor: 'start', lh: 1.15 });
    s += `<g data-blk="note">${rp.svg}</g>`;
    return doc(c, '', s);
  },
};
