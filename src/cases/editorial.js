import { doc, scene } from '../engine/svg.js';
import { fit, T, textOn } from '../engine/util.js';

const PF = 'Playfair Display';

export default {
  id: 'editorial', name: 'Titular editorial (serif)', desc: 'Foto panorámica, titular serif centrado y barra de marca inferior.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    let s = scene(c, 0, 0, W, H);
    const gh = H * (wide ? 0.7 : 0.4);
    s += `<linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></linearGradient><rect x="0" y="${H - gh}" width="${W}" height="${gh}" fill="url(#eg)"/>`;
    const bar = Math.max(18, H * 0.035);
    s += `<rect x="0" y="${H - bar}" width="${W}" height="${bar}" fill="${b.accent}"/>`;
    if (k.badge) s += T(k.badge.toUpperCase(), W / 2, H - bar - pad * (wide ? 0.4 : 0.5) - 0, { size: Math.min(W, H) * 0.024, weight: 800, fill: b.accent, anchor: 'middle', ls: 3, font: PF, opacity: 0 });
    const tf = fit(k.title, { maxW: W - pad * 2.2, maxH: gh * 0.62, max: wide ? 54 : tall ? 92 : 78, min: 20, weight: 800, lh: 1.14, font: PF });
    const ty = H - bar - pad * 0.9 - tf.h;
    tf.lines.forEach((l, i) => { s += T(l, W / 2, ty + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#fff', anchor: 'middle', font: PF }); });
    // logo circular arriba derecha
    const r = Math.min(W, H) * 0.062, cx = W - pad - r, cy = pad * 0.8 + r;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${b.accent}" filter="url(#sh)"/>`;
    if (b.logo) s += `<image href="${b.logo}" x="${cx - r * .72}" y="${cy - r * .72}" width="${r * 1.44}" height="${r * 1.44}" preserveAspectRatio="xMidYMid meet"/>`;
    else s += T((b.name || '?').trim().slice(0, 1).toUpperCase(), cx, cy + r * 0.33, { size: r * 1.0, weight: 800, fill: textOn(b.accent), anchor: 'middle', font: PF });
    return doc(c, '', s);
  },
};
