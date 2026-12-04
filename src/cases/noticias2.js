// Variantes de noticia: "último minuto", con inserto circular, líneas resaltadas y editorial clara.
import { doc, scene, footer, highlightTitle } from '../engine/svg.js';
import { cornerLogo, photoFrame } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';

export const ultimo = {
  id: 'ultimo', name: 'Último minuto (etiqueta grande)', desc: 'Foto a sangre, etiqueta roja grande y titular sobre banda negra.',
  render(c) {
    const { W, H, pad, k, brand: b, wide } = c;
    const bandTop = H * (wide ? 0.62 : 0.62), m = Math.min(W, H) / 1080;
    let s = scene(c, 0, 0, W, bandTop + 4) + `<rect x="0" y="${bandTop}" width="${W}" height="${H - bandTop}" fill="#050505"/><rect x="0" y="${H - H * 0.03}" width="${W}" height="${H * 0.03}" fill="${b.accent}"/>`;
    s += `<linearGradient id="ug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient><rect x="0" y="${bandTop - H * 0.16}" width="${W}" height="${H * 0.16}" fill="url(#ug)"/>`;
    let ty = bandTop + pad * 0.7;
    if (k.badge) {
      const tf = fit(k.badge, { maxW: W * 0.4, maxH: H * 0.17, max: 100 * m, min: 24, weight: 900, lh: 1, upper: true }), th = tf.h + pad * 0.9, tw = tf.w + pad * 1.4, ry = bandTop - th * 0.18;
      s += `<g data-blk="badge"><path d="M0,${ry} H${tw - 40} Q${tw},${ry} ${tw},${ry + 40} V${ry + th - 40} Q${tw},${ry + th} ${tw - 40},${ry + th} H0 Z" fill="${b.primary}"/>`;
      tf.lines.forEach((l, i) => { s += T(l, pad * 0.8, ry + pad * 0.45 + tf.size * 0.84 + i * tf.size, { size: tf.size, weight: 900, fill: textOn(b.primary) }); });
      s += '</g>'; ty = ry + th + pad * 0.6;
    }
    const tf = fit(k.title, { maxW: W - pad * 2.4, maxH: H - ty - H * 0.03 - pad * 0.8, max: wide ? 52 : 82 * m, min: 20, weight: 800, lh: 1.15 });
    tf.lines.forEach((l, i) => { s += T(l, pad * 1.4, ty + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#fff', extra: 'filter="url(#shs)"' }); });
    return doc(c, '', s + cornerLogo(c));
  },
};

export const tvn = {
  id: 'tvn', name: 'Noticia con inserto circular', desc: 'Foto a sangre, foto circular de apoyo, etiqueta degradada y barra de marca.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    let s = scene(c, 0, 0, W, H);
    s += `<linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></linearGradient><rect x="0" y="${H * 0.55}" width="${W}" height="${H * 0.45}" fill="url(#tg)"/>`;
    const ph = (c.photos || []).filter(Boolean)[0], r = Math.min(W * 0.18, H * 0.14);
    s += photoFrame(c, ph || '', pad * 1.2, pad * 1.2, r * 2, r * 2, { circle: true, stroke: '#fff', sw: 8 * m, label: 'Foto apoyo' });
    const barH = H * 0.07, barY = H - barH - pad * 0.45;
    s += `<linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b.primary}"/><stop offset="1" stop-color="${b.accent}"/></linearGradient><rect x="${pad * 0.8}" y="${barY}" width="${W - pad * 1.6}" height="${barH}" rx="${barH / 2}" fill="url(#tb)"/>`;
    s += T(`${b.name || ''}${b.slogan ? '  ·  ' + b.slogan : ''}`, W / 2, barY + barH * 0.66, { size: barH * 0.5, weight: 800, fill: '#fff', anchor: 'middle' });
    const tf = fit(k.title, { maxW: W - pad * 2.4, maxH: H * (tall ? 0.2 : 0.2), max: 74 * m, min: 20, weight: 800, lh: 1.1, upper: true });
    const ty = barY - pad * 0.7 - tf.h;
    tf.lines.forEach((l, i) => { s += T(l, W / 2, ty + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#fff', anchor: 'middle' }); });
    if (k.badge) {
      const fs = 34 * m, tw = measure(k.badge.toUpperCase(), fs, 800) + fs * 2.6, th = fs * 1.9, ly = ty - th - pad * 0.45;
      s += `<g data-blk="badge"><rect x="${W / 2 - tw / 2}" y="${ly}" width="${tw}" height="${th}" rx="${th / 2}" fill="url(#tb)"/>` + T(k.badge.toUpperCase(), W / 2, ly + th * 0.68, { size: fs, weight: 800, fill: '#fff', anchor: 'middle', ls: 1.5 }) + '</g>';
    }
    return doc(c, '', s);
  },
};

export const lupa = {
  id: 'lupa', name: 'Titular con líneas resaltadas', desc: 'Foto con degradé, etiqueta y titular en bloques negros por línea.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    let s = scene(c, 0, 0, W, H) + `<linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient><rect width="${W}" height="${H}" fill="url(#lg)"/>`;
    const fh2 = H * 0.09, areaTop = H * (wide ? 0.4 : 0.58), areaBot = H - fh2 - pad * 0.6;
    let y = areaTop;
    if (k.badge) { const fs = 26 * m, tw = measure(k.badge.toUpperCase(), fs, 800) + fs * 2.2, th = fs * 2; s += `<g data-blk="badge"><rect x="${pad * 0.7}" y="${y}" width="${tw}" height="${th}" fill="#000"/>` + T(k.badge.toUpperCase(), pad * 0.7 + tw / 2, y + th * 0.68, { size: fs, weight: 800, fill: '#fff', anchor: 'middle', ls: 1 }) + '</g>'; y += th + 6 * m; }
    const t = highlightTitle(c, k.title, pad * 0.9, y, W - pad * 1.6, areaBot - y, { max: 70 * m, upper: false, fillA: '#000', fillB: '#000', skew: 0 });
    s += t.svg;
    s += footer({ ...c, fh: fh2, footerStyle: 'minimo' }, {});
    return doc(c, '', s + cornerLogo(c));
  },
};

export const republica = {
  id: 'republica', name: 'Noticia editorial clara (serif)', desc: 'Foto arriba, banda clara con titular serif y etiqueta de sección.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080, bandTop = H * (wide ? 0.55 : 0.67);
    let s = scene(c, 0, 0, W, bandTop) + `<rect x="0" y="${bandTop}" width="${W}" height="${H - bandTop}" fill="#f5f5f7"/>`;
    if (k.badge) { const fs = 30 * m, tw = measure(k.badge.toUpperCase(), fs, 800) + fs * 2, th = fs * 2.1; s += `<g data-blk="badge"><rect x="0" y="${bandTop - th}" width="${tw}" height="${th}" fill="${b.accent}"/>` + T(k.badge.toUpperCase(), tw / 2, bandTop - th + th * 0.66, { size: fs, weight: 800, fill: textOn(b.accent), anchor: 'middle' }) + '</g>'; }
    const nameH = H * 0.07;
    const tf = fit(k.title, { maxW: W - pad * 1.4, maxH: H - bandTop - nameH - pad * 0.8, max: 66 * m, min: 18, weight: 800, lh: 1.15, font: PF });
    tf.lines.forEach((l, i) => { s += T(l, W / 2, bandTop + pad * 0.5 + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#111', anchor: 'middle', font: PF }); });
    s += T(b.name || '', W - pad * 1.2, H - pad * 0.6, { size: nameH * 0.62, weight: 800, fill: b.accent === '#111315' ? b.primary : b.primary, anchor: 'end', font: PF });
    return doc(c, '', s);
  },
};
