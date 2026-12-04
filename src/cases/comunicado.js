import { doc, footer, highlightTitle } from '../engine/svg.js';
import { richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'comunicado', name: 'Comunicado / Mensaje', desc: 'Fondo oscuro, titular en bloques inclinados y mensaje con palabras resaltadas.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    const bg = darken(b.primary, 0.6);
    let s = `<rect width="${W}" height="${H}" fill="${bg}"/><linearGradient id="cm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${darken(b.primary, .5)}"/><stop offset="1" stop-color="${darken(b.primary, .75)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#cm)"/>`;
    // anillos decorativos
    const ring = (x, y, r, rot) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${b.accent}" stroke-width="${r * 0.28}" stroke-dasharray="${r * 3.4} ${r * 3}" stroke-linecap="round" transform="rotate(${rot} ${x} ${y})" opacity=".9"/>`;
    s += ring(W * 0.2, -H * 0.02, Math.min(W, H) * 0.12, 30) + ring(W * 0.96, bot - H * 0.04, Math.min(W, H) * 0.14, 200);
    const cw = W - pad * 2 - (wide ? W * 0.3 : 0);
    const parts = String(k.title || '').split('\n').filter((x) => x.trim());
    const hello = parts.length > 1 ? parts[0] : '', rest = parts.length > 1 ? parts.slice(1).join('\n') : parts[0] || '';
    let y = bot * (wide ? 0.1 : 0.16);
    const cx = wide ? pad : W / 2;
    if (hello) {
      const f = fit(hello, { maxW: cw, maxH: bot * 0.09, max: wide ? 44 : 86, min: 18, weight: 600, lh: 1 });
      s += T(hello, cx, y + f.size * 0.82, { size: f.size, weight: 600, fill: '#fff', anchor: wide ? 'start' : 'middle', extra: 'font-style="italic"' });
      y += f.size * 1.2;
    }
    const tf = highlightTitle(c, rest, wide ? pad : (W - Math.min(cw, W * 0.82)) / 2 + 14, y, Math.min(cw, W * 0.82), bot * (tall ? 0.22 : 0.26), { max: wide ? 64 : 110, fillA: b.accent, fillB: b.accent, skew: -3 });
    s += tf.svg; y += tf.h + pad * 0.7;
    if (k.body) {
      const bp = richPara(k.body, wide ? pad : pad * 1.4, y, wide ? cw : W - pad * 2.8, bot - y - pad * (k.big ? 3.2 : 0.8), { max: wide ? 24 : 42, min: 13, weight: 700, fill: '#fff', acc: b.accent, anchor: wide ? 'start' : 'middle', lh: 1.28 });
      s += bp.svg; y += bp.h + pad * 0.4;
    }
    if (k.big) {
      const bw = Math.min(W * (wide ? 0.34 : 0.56), 560), bh = Math.min(bot - y - pad * 0.3, wide ? 120 : 190);
      const bx = wide ? W - bw - pad : (W - bw) / 2, by = wide ? (bot - bh) / 2 : bot - bh - pad * 0.3;
      s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="22" fill="none" stroke="#fff" stroke-width="4"/>`;
      const f = fit(k.big, { maxW: bw - pad, maxH: bh * 0.62, max: 110, min: 20, weight: 900, lh: 1, upper: true });
      s += T(f.lines[0] || '', bx + bw / 2, by + bh * 0.36 + f.size * 0.36, { size: f.size, weight: 900, fill: '#fff', anchor: 'middle' });
      if (k.note) s += T(k.note, bx + bw / 2, by + bh * 0.86, { size: Math.max(12, bh * 0.12), weight: 600, fill: '#fff', anchor: 'middle', opacity: .85 });
    }
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};
