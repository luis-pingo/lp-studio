import { doc, graphicBg, footer } from '../engine/svg.js';
import { photoFrame } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const PHONE = 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z';

export default {
  id: 'promo', name: 'Promo con precios / combos', desc: 'Banner de oferta, hasta 4 combos con precio y botón de contacto.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    let s = graphicBg(c.bg === 'claro' ? 'claro' : 'puntos', 0, 0, W, H, b);
    s += `<rect width="${W}" height="${H}" fill="#000" opacity=".25"/>`;
    const dk = darken(b.primary, .45), cards = (k.points || []).filter((p) => p && p.trim()).slice(0, wide ? 3 : 4).map((p) => p.split('|').map((x) => x.trim()));
    const phone = (b.phone1 || '').trim();
    if (wide) {
      const lw = W * 0.4;
      s += T((b.name || '').toUpperCase(), pad, pad + 30, { size: 34, weight: 900, fill: '#fff', ls: 2 });
      const tf = fit(k.title, { maxW: lw - pad, maxH: H * 0.3, max: 54, min: 20, weight: 900, lh: 1.04, upper: true });
      tf.lines.forEach((l, i) => { s += T(l, pad, pad * 2.2 + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 900, fill: i === tf.lines.length - 1 ? b.accent : '#fff' }); });
      if (k.body) { const f = fit(k.body, { maxW: lw - pad, maxH: H * 0.18, max: 22, min: 12, weight: 600, lh: 1.2 }); s += T(f.lines.join(' '), pad, pad * 2.4 + tf.h + f.size, { size: f.size, weight: 600, fill: '#fff', opacity: .9, extra: 'font-style="italic"' }); }
      const n = Math.max(cards.length, 1), gap = pad * 0.35, cw = (W - lw - pad - gap * (n - 1)) / n;
      cards.forEach((cd, i) => { s += card(c, cd, lw + i * (cw + gap), pad, cw, c.bot - pad * 1.6, dk); });
      s += footer(c, { flat: true });
      return doc(c, '', s);
    }
    let y = pad * 0.9;
    const nm = fit(b.name || 'Tu marca', { maxW: W * 0.7, maxH: H * (tall ? 0.05 : 0.08), max: 84, min: 24, weight: 900, lh: 1 });
    s += T(b.name || 'Tu marca', W / 2, y + nm.size * 0.8, { size: nm.size, weight: 900, fill: '#fff', anchor: 'middle', extra: 'font-style="italic" filter="url(#shs)"' });
    y += nm.size * 1.05;
    if (b.slogan) { s += T(b.slogan.toUpperCase(), W / 2, y + 16, { size: Math.min(W, H) * 0.02, weight: 700, fill: '#fff', anchor: 'middle', ls: 4, opacity: .9 }); y += pad * 0.75; }
    // banner pincelada
    const bh = H * (tall ? 0.13 : 0.17), bx = pad * 0.6;
    s += `<path d="M${bx},${y + bh * .12} L${W - bx},${y} L${W - bx - 14},${y + bh * .5} L${W - bx},${y + bh * .92} L${bx + 10},${y + bh} L${bx + 22},${y + bh * .5} Z" fill="${b.primary}" filter="url(#sh)"/>`;
    const parts = String(k.title || '').split('\n').filter(Boolean);
    const tf = fit(parts.join('\n'), { maxW: W - pad * 2.6, maxH: bh * 0.78, max: tall ? 110 : 84, min: 20, weight: 900, lh: 1.02, upper: true });
    const tcol = textOn(b.primary);
    tf.lines.forEach((l, i) => { s += T(l, W / 2, y + (bh - tf.h) / 2 + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 900, fill: i === tf.lines.length - 1 && tf.lines.length > 1 ? b.accent : tcol, anchor: 'middle' }); });
    y += bh + pad * 0.2;
    if (k.body) { const f = fit(k.body, { maxW: W - pad * 2, maxH: H * 0.07, max: 34, min: 14, weight: 600, lh: 1.15 }); f.lines.forEach((l, i) => { s += T(l, W / 2, y + f.size * 0.85 + i * f.size * f.lh, { size: f.size, weight: 600, fill: '#fff', anchor: 'middle', extra: 'font-style="italic"' }); }); y += f.h + pad * 0.2; }
    // CTA
    const ctaH = H * (tall ? 0.07 : 0.1), ctaY = H - ctaH - pad * 1.5 - (b.slogan ? 0 : 0);
    // fotos + tarjetas
    const n = Math.max(cards.length, 1), gap = pad * 0.3, cw = (W - pad * 1.2 - gap * (n - 1)) / n, ph = (c.photos || []).filter(Boolean);
    const cardH = H * (tall ? 0.17 : 0.22), cardY = ctaY - pad * 0.5 - cardH, phY = y, phH = cardY - phY - pad * 0.2;
    cards.forEach((cd, i) => {
      const x = pad * 0.6 + i * (cw + gap);
      const r = Math.min(cw * 0.5, phH * 0.5);
      s += photoFrame(c, ph[i] || '', x + cw / 2 - r, phY + (phH - r * 2) / 2, r * 2, r * 2, { circle: true, stroke: '#fff', sw: 4, label: 'Foto ' + (i + 1), blk: 'subphoto_' + i });
      s += card(c, cd, x, cardY, cw, cardH, dk);
    });
    const cx = W / 2, cw2 = W * 0.82;
    s += `<rect x="${cx - cw2 / 2}" y="${ctaY}" width="${cw2}" height="${ctaH}" rx="${ctaH / 2}" fill="${b.accent}" filter="url(#sh)"/>`;
    const lab = k.note || 'Reserva por WhatsApp', lf = fit(lab, { maxW: cw2 * 0.8, maxH: ctaH * 0.3, max: 40, min: 12, weight: 800, lh: 1 });
    s += T(lab, cx, ctaY + ctaH * 0.36, { size: lf.size, weight: 800, fill: textOn(b.accent), anchor: 'middle' });
    if (phone) { const pf = fit(phone, { maxW: cw2 * 0.7, maxH: ctaH * 0.5, max: 90, min: 18, weight: 900, lh: 1 }); s += T(phone, cx, ctaY + ctaH * 0.85, { size: pf.size, weight: 900, fill: textOn(b.accent), anchor: 'middle' }); }
    return doc(c, '', s);
  },
};

function card(c, cd, x, y, w, h, dk) {
  const b = c.brand, [tag, name, detail, price] = [cd[0] || '', cd[1] || '', cd[2] || '', cd[3] || ''];
  let s = `<path d="M${x + 8},${y + 4} L${x + w - 4},${y} L${x + w},${y + h - 6} L${x},${y + h} Z" fill="${dk}" opacity=".95" filter="url(#shs)"/>`;
  let yy = y + h * 0.08;
  if (tag) { const fs = Math.min(w * 0.11, h * 0.11), tw = measure(tag.toUpperCase(), fs, 900) + fs * 1.4; s += `<rect x="${x + w / 2 - tw / 2}" y="${yy}" width="${tw}" height="${fs * 1.7}" rx="${fs * .85}" fill="${b.accent}"/>` + T(tag.toUpperCase(), x + w / 2, yy + fs * 1.2, { size: fs, weight: 900, fill: textOn(b.accent), anchor: 'middle' }); yy += fs * 2.1; }
  const nf = fit(name, { maxW: w * 0.88, maxH: h * 0.22, max: 44, min: 12, weight: 800, lh: 1.05 });
  nf.lines.forEach((l, i) => { s += T(l, x + w / 2, yy + nf.size * 0.85 + i * nf.size * nf.lh, { size: nf.size, weight: 800, fill: '#fff', anchor: 'middle' }); }); yy += nf.h + 4;
  if (detail) { const df = fit(detail, { maxW: w * 0.86, maxH: h * 0.2, max: 22, min: 10, weight: 500, lh: 1.1 }); df.lines.forEach((l, i) => { s += T(l, x + w / 2, yy + df.size * 0.85 + i * df.size * df.lh, { size: df.size, weight: 500, fill: '#fff', anchor: 'middle', opacity: .85 }); }); }
  if (price) { const ph = h * 0.28, py = y + h - ph - h * 0.04; s += `<path d="M${x + w * .04},${py + 6} L${x + w * .96},${py} L${x + w * .93},${py + ph} L${x + w * .07},${py + ph - 5} Z" fill="${b.primary}"/>`; const pf = fit(price, { maxW: w * 0.8, maxH: ph * 0.8, max: 64, min: 12, weight: 900, lh: 1 }); s += T(price, x + w / 2, py + ph * 0.5 + pf.size * 0.34, { size: pf.size, weight: 900, fill: textOn(b.primary), anchor: 'middle' }); }
  return s;
}
