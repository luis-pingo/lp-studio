import { doc, scene, footer } from '../engine/svg.js';
import { cornerLogo } from '../engine/parts.js';
import { fit, T, textOn, darken } from '../engine/util.js';

export default {
  id: 'noticiaClara', name: 'Noticia con franja clara', desc: 'Foto grande, etiqueta lateral y titular sobre fondo blanco con línea de acento.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const ft = c.fh * 0.7, bandTop = Math.round(H * (wide ? 0.56 : tall ? 0.7 : 0.7));
    let s = scene(c, 0, 0, W, bandTop);
    s += `<rect x="0" y="${bandTop}" width="${W}" height="${H - bandTop}" fill="#f7f9fc"/>`;
    // etiqueta lateral (pegada a la izquierda)
    if (k.badge) {
      const fs = Math.min(W, H) * (wide ? 0.05 : 0.042), tw = fs * (k.badge.length * 0.62 + 2.4), th = fs * 1.9;
      s += `<path d="M0,${bandTop - th} H${tw} Q${tw + th * .2},${bandTop - th} ${tw + th * .25},${bandTop} H0Z" fill="${b.primary}"/>`;
      s += T(k.badge, pad * 0.7, bandTop - th * 0.3, { size: fs, weight: 800, fill: textOn(b.primary) });
    }
    const dk = darken(b.primary, 0.1), area = H - ft - bandTop - pad * 0.4;
    const tf = fit(k.title, { maxW: W - pad * 2, maxH: area - pad * 1.2, max: wide ? 44 : 62, min: 18, weight: 800, lh: 1.15 });
    const ty = bandTop + pad * 0.5;
    tf.lines.forEach((l, i) => { s += T(l, W / 2, ty + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: dk, anchor: 'middle' }); });
    const ly = Math.min(ty + tf.h + pad * 0.7, H - ft - pad * 0.5);
    s += `<rect x="${pad}" y="${ly}" width="${W - pad * 2}" height="3" fill="${b.accent}"/><circle cx="${pad}" cy="${ly + 1.5}" r="7" fill="${b.accent}"/><circle cx="${W - pad}" cy="${ly + 1.5}" r="7" fill="${b.accent}"/>`;
    s += footer({ ...c, fh: ft }, { flat: true, light: true });
    s += cornerLogo(c);
    return doc(c, '', s);
  },
};
