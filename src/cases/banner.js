import { doc, scene, footer, badge } from '../engine/svg.js';
import { fit, lines, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'banner', name: 'Banner / Portada', desc: 'Composición panorámica: texto a un lado, imagen con corte diagonal.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    const dk = darken(b.primary, 0.1), ink = textOn(dk);
    let s = `<rect width="${W}" height="${H}" fill="${dk}"/>`;
    let tx, ty, tw, th;
    if (wide) {
      const px = W * 0.5, sl = W * 0.05;
      s += scene(c, px - sl, 0, W - px + sl, bot + 30);
      s += `<polygon points="0,0 ${px + sl},0 ${px - sl},${bot + 30} 0,${bot + 30}" fill="${b.accent}"/>`;
      s += `<polygon points="0,0 ${px + sl - 14},0 ${px - sl - 14},${bot + 30} 0,${bot + 30}" fill="${dk}" filter="url(#sh)"/>`;
      tx = pad; ty = pad; tw = px - sl - pad * 1.5; th = bot - pad * 2;
    } else {
      const ph = bot * (tall ? 0.46 : 0.5), sl = ph * 0.07;
      s += scene(c, 0, 0, W, ph + sl * 2);
      s += `<polygon points="0,${ph - sl} ${W},${ph + sl} ${W},${bot + 30} 0,${bot + 30}" fill="${b.accent}"/>`;
      s += `<polygon points="0,${ph - sl + 14} ${W},${ph + sl + 14} ${W},${bot + 30} 0,${bot + 30}" fill="${dk}" filter="url(#sh)"/>`;
      tx = pad; ty = ph + sl + pad * 0.8; tw = W - pad * 2; th = bot - ty - pad * 0.4;
    }
    let y = ty;
    const bd = badge(k.badge, tx, y, c); s += bd.svg; y += bd.h + (bd.h ? pad * 0.4 : 0);
    const bodyShare = k.body ? 0.34 : 0;
    const t = fit(k.title, { maxW: tw, maxH: (th - (y - ty)) * (1 - bodyShare), max: wide ? 70 : tall ? 120 : 86, min: 22, weight: 900, lh: 1.05, upper: true });
    t.lines.forEach((l, i) => { s += T(l, tx, y + t.size * 0.82 + i * t.size * t.lh, { size: t.size, weight: 900, fill: i === t.lines.length - 1 ? b.accent : ink }); });
    y += t.h + pad * 0.3;
    if (k.body) {
      const f = fit(k.body, { maxW: tw, maxH: Math.max(30, ty + th - y), max: wide ? 24 : 36, min: 12, weight: 600, lh: 1.22 });
      s += lines(f.lines, tx, y, f.size, f.lh, { weight: 600, fill: ink, opacity: 0.88 });
    }
    s += footer(c);
    return doc(c, '', s);
  },
};
