// Familia David Gas (P1–P12): foto a sangre, texto superpuesto y pie en dos tonos con ola.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

/** Pie de dos tonos: tramo blanco (logo, nombre, eslogan, hashtag) + tramo de marca (WhatsApp y teléfonos). */
export function olaDosTonos(c, { fh }) {
  const { W, H, brand: b } = c, m = W / 1080, y = H - fh, ac = b.accent, pr = b.primary;
  let s = '<g data-blk="footer">';
  s += `<path d="M${W * 0.46},${y + fh * 0.62} C${W * 0.62},${y - fh * 0.12} ${W * 0.84},${y + fh * 0.2} ${W},${y - fh * 0.02} V${H} H${W * 0.44} Z" fill="${pr}"/>`;
  s += `<path d="M0,${y + fh * 0.2} C${W * 0.16},${y - fh * 0.06} ${W * 0.36},${y + fh * 0.04} ${W * 0.48},${y + fh * 0.5} C${W * 0.54},${y + fh * 0.72} ${W * 0.5},${y + fh * 0.9} ${W * 0.44},${H} H0 Z" fill="#fff"/>`;
  // izquierda: logo + nombre
  const lx = W * 0.05, cy = y + fh * 0.62, ls = fh * 0.55;
  s += '<g data-blk="flogo">' + (b.logo ? `<image href="${b.logo}" x="${lx}" y="${cy - ls / 2}" width="${ls}" height="${ls}" preserveAspectRatio="xMidYMid meet"/>` : icon('flame', lx + ls / 2, cy, ls * 0.9, { color: pr, sw: 1.6 })) + '</g>';
  const parts = String(b.name || 'Tu Marca').trim().split(/\s+/), w1 = parts.shift(), rest = parts.join(' ');
  const nf = fit(b.name || 'Tu Marca', { maxW: W * 0.3, maxH: fh * 0.36, max: fh * 0.34, min: 14, weight: 900, lh: 1 }), nx = lx + ls + 12 * m, ny = cy - fh * 0.04;
  s += T(w1, nx, ny, { size: nf.size, weight: 900, fill: ac === '#ffffff' ? pr : darken(ac, 0.1) }) + (rest ? T(rest, nx + measure(w1 + ' ', nf.size, 900), ny, { size: nf.size, weight: 900, fill: pr }) : '');
  if (b.slogan) s += T(b.slogan, nx, ny + nf.size * 0.62, { size: nf.size * 0.4, weight: 500, fill: darken(pr, 0.2), extra: 'font-style="italic"' });
  if (c.k.sideText) s += T(c.k.sideText, nx, ny + nf.size * 1.12, { size: nf.size * 0.32, weight: 700, fill: darken(pr, 0.1) });
  // derecha: teléfonos
  const rx = W * 0.62, ph = [b.phone1, b.phone2].filter((p) => p && p.trim());
  s += T(c.k.note || 'Pide el tuyo al', rx, y + fh * 0.37, { size: fh * 0.17, weight: 600, fill: '#fff' });
  const pf = fit(ph[0] || '', { maxW: W * 0.3, maxH: fh * 0.3, max: fh * 0.27, min: 12, weight: 900, lh: 1 });
  s += `<circle cx="${rx + fh * 0.17}" cy="${y + fh * 0.7}" r="${fh * 0.17}" fill="#fff"/>` + icon('check', rx + fh * 0.17, y + fh * 0.7, fh * 0.2, { color: pr, sw: 3 });
  ph.forEach((p, i) => { s += T(p, rx + fh * 0.42, y + fh * 0.62 + i * pf.size * 1.12, { size: pf.size, weight: 900, fill: '#fff' }); });
  return s + '</g>';
}

/* ───────────── Foto con ola de marca (P1–P3, P5–P9, P11–P12) ───────────── */
export const fotoOla = {
  id: 'fotoOla', name: 'Foto con texto y pie de dos tonos (ola)', desc: 'Foto a sangre, titular y texto en 4 posiciones, y pie con ola: logo y eslogan a la izquierda, teléfonos a la derecha.',
  render(c) {
    const { W, H, pad, k, brand: b } = c, m = W / 1080, fh = H * 0.115, bot = H - fh;
    let s = scene(c, 0, 0, W, H);
    const pos = c.bg === 'diagonal' ? 'tr' : c.bg === 'olas' ? 'bl' : c.bg === 'puntos' ? 'box' : 'tl';
    const x = pos === 'tr' ? W * 0.42 : pad, w = pos === 'tr' ? W * 0.54 : W * 0.56, anchor = pos === 'tr' ? 'start' : 'start';
    let y = pos === 'bl' ? bot - H * 0.32 : pad * 1.3;
    if (pos === 'box') {
      const bw = W * 0.5, bx = W - bw - pad * 0.8, by = pad * 1.6, bh = H * 0.2;
      s += `<g data-blk="title"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${18 * m}" fill="#000" fill-opacity=".45"/>`;
      const rp = richPara(k.title, bx + 26 * m, by + 18 * m, bw - 52 * m, bh - 36 * m, { max: 40 * m, min: 14, weight: 800, fill: '#fff', acc: b.accent, accWeight: 900, lh: 1.15 });
      s += rp.svg + '</g>';
      if (k.body) { const r2 = richPara(k.body, bx, by + bh + 14 * m, bw, H * 0.12, { max: 24 * m, min: 12, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.25 }); s += `<g data-blk="body">${r2.svg}</g>`; }
    } else {
      if (k.badge) { const bf = fit(String(k.badge), { maxW: w, maxH: 40 * m, max: 28 * m, min: 12, weight: 700, lh: 1 }); s += `<g data-blk="badge">` + T(k.badge, x, y + bf.size, { size: bf.size, weight: 700, fill: '#fff', extra: 'filter="url(#shs)"' }) + '</g>'; y += bf.size * 1.5; }
      const rp = richPara(k.title, x, y, w, H * 0.3, { max: 84 * m, min: 18, weight: 800, fill: '#fff', acc: b.accent, accWeight: 900, lh: 1.1 });
      s += `<g data-blk="title">${rp.svg.replace(/<text /g, '<text filter="url(#shs)" ')}</g>`; y += rp.h + 14 * m;
      if (k.body) { const r2 = richPara(k.body, x, y, w * 0.9, H * 0.2, { max: 30 * m, min: 12, weight: 500, fill: '#fff', acc: b.accent, accWeight: 800, lh: 1.25 }); s += `<g data-blk="body">${r2.svg.replace(/<text /g, '<text filter="url(#shs)" ')}</g>`; }
    }
    if (k.big) { const bf = fit(String(k.big), { maxW: W * 0.4, maxH: 70 * m, max: 60 * m, min: 14, weight: 900, lh: 1 }); s += `<g data-blk="big"><rect x="${W - bf.w - pad * 1.6}" y="${bot - bf.size * 1.8}" width="${bf.w + pad * 0.9}" height="${bf.size * 1.4}" rx="${10 * m}" fill="${b.accent}"/>` + T(String(k.big), W - pad * 1.15 - bf.w / 2 - pad * 0.1, bot - bf.size * 0.8, { size: bf.size, weight: 900, fill: textOn(b.accent), anchor: 'middle' }) + '</g>'; }
    s += olaDosTonos(c, { fh });
    return doc(c, '', s);
  },
};
