import { doc, scene, footer, badge } from '../engine/svg.js';
import { cornerLogo, photoFrame } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'noticia', name: 'Noticia / Titular', desc: 'Foto principal, etiqueta de zona, titular en banda de marca y fotos de apoyo.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const bandTop = Math.round(H * (wide ? 0.58 : tall ? 0.6 : 0.64));
    let s = scene(c, 0, 0, W, bandTop + 10);
    // banda de titular
    s += `<linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(b.primary, .1)}"/><stop offset="1" stop-color="${darken(b.primary, .35)}"/></linearGradient>`;
    s += `<rect x="0" y="${bandTop}" width="${W}" height="${H - bandTop}" fill="url(#nb)"/><rect x="0" y="${bandTop - 4}" width="${W}" height="6" fill="#fff"/>`;
    s += cornerLogo(c);
    // fotos de apoyo
    const ph = c.photos || [];
    const hasPhotos = ph.some(Boolean);
    if (hasPhotos || ph.length >= 2) {
      const count = Math.min(10, Math.max(ph.filter(Boolean).length ? ph.length : 0, 3));
      const extra = Array.from({ length: count }, (_, i) => ph[i] || '');
      if (count >= 3) {
        const gap = pad * 0.25, fw = Math.min((W - pad * 2 - gap * (count - 1)) / count, W * 0.2), fh2 = fw * 1.2, total = count * fw + (count - 1) * gap;
        extra.forEach((p, i) => {
          s += photoFrame(c, p, (W - total) / 2 + i * (fw + gap), bandTop - fh2 - pad * 1.7, fw, fh2, { r: 6, stroke: b.accent, sw: 4, blk: 'subphoto_' + i, label: `Foto ${i + 1}` });
        });
      } else {
        const fw = W * (wide ? 0.2 : 0.28), fh2 = fw * 0.72;
        extra.forEach((p, i) => {
          s += photoFrame(c, p, W - pad - fw, pad * 1.2 + (wide ? 0 : c.W * 0.14) + i * (fh2 + pad * 0.4), fw, fh2, { r: 8, stroke: '#fff', sw: 5, blk: 'subphoto_' + i, label: `Foto ${i + 1}` });
        });
      }
    }
    // etiqueta de zona
    const bd = badge(k.badge || '', 0, 0, c, { fill: lighten(b.primary, .05), ink: textOn(b.primary), size: Math.round(Math.min(W, H) * (wide ? 0.05 : 0.045)) });
    let y = bandTop + pad * 0.5;
    if (bd.w) {
      const bw = Math.max(bd.w * 1.25, W * 0.3), bh = bd.h * 1.15, bx = (W - bw) / 2, by = bandTop - bh / 2;
      s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="12" fill="${b.primary}" stroke="#fff" stroke-width="5" filter="url(#shs)"/>`;
      s += T(k.badge.toUpperCase(), W / 2, by + bh * 0.66, { size: bh * 0.52, weight: 900, fill: textOn(b.primary), anchor: 'middle', ls: 1.5 });
      y = by + bh + pad * 0.5;
    }
    // titular
    const fbh = c.fh * 0.78; // zona de marca al pie
    const t = fit(k.title, { maxW: W - pad * 2.4, maxH: H - fbh - y - pad * 0.3, max: wide ? 54 : tall ? 88 : 72, min: 20, weight: 900, lh: 1.08, upper: true });
    t.lines.forEach((l, i) => { s += T(l, W / 2, y + t.size * 0.84 + i * t.size * t.lh, { size: t.size, weight: 900, fill: textOn(darken(b.primary, .2)), anchor: 'middle' }); });
    // marca al pie (franja plana)
    const c2 = { ...c, fh: fbh };
    s += footer(c2, { flat: true });
    return doc(c, '', s);
  },
};
