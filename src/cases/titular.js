import { doc, scene } from '../engine/svg.js';
import { cornerLogo } from '../engine/parts.js';
import { fit, T, textOn, darken } from '../engine/util.js';

const CF = 'Barlow Condensed';

export default {
  id: 'titular', name: 'Titular sobre foto (impacto)', desc: 'Foto a sangre, degradé oscuro y titular condensado con icono de marca.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    let s = scene(c, 0, 0, W, H);
    const gh = H * (wide ? 0.75 : 0.55);
    s += `<linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#000" stop-opacity=".8"/><stop offset="1" stop-color="#000" stop-opacity=".97"/></linearGradient><rect x="0" y="${H - gh}" width="${W}" height="${gh}" fill="url(#tg)"/>`;
    const iz = Math.min(W, H) * 0.075, ix = pad * 1.2;
    const colW = W - ix - pad * (wide ? 4 : 2);
    const tf = fit(k.title, { maxW: colW, maxH: H * (wide ? 0.55 : tall ? 0.34 : 0.34), max: wide ? 78 : tall ? 150 : 124, min: 24, weight: 800, lh: 1.02, upper: true, font: CF });
    const lineY = H - pad * (wide ? 1.1 : 2.4), ty = lineY - pad * 0.7 - tf.h;
    const iy = ty - iz - pad * 0.5;
    s += `<rect x="${ix}" y="${iy}" width="${iz}" height="${iz}" rx="${iz * 0.28}" fill="${b.accent}" filter="url(#shs)"/>`;
    s += `<path d="M${ix + iz * .28},${iy + iz * .25} L${ix + iz * .5},${iy + iz * .5} L${ix + iz * .28},${iy + iz * .75} M${ix + iz * .55},${iy + iz * .25} L${ix + iz * .77},${iy + iz * .5} L${ix + iz * .55},${iy + iz * .75}" stroke="${textOn(b.accent)}" stroke-width="${iz * .1}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (k.badge) s += T(k.badge.toUpperCase(), ix + iz + pad * 0.4, iy + iz * 0.66, { size: iz * 0.5, weight: 800, fill: '#fff', font: CF, ls: 2 });
    tf.lines.forEach((l, i) => { s += T(l, ix, ty + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#fff', font: CF }); });
    s += `<rect x="${ix}" y="${lineY}" width="${Math.min(W * 0.18, 170)}" height="5" fill="${b.accent}"/>`;
    if (k.note || b.name) s += T((k.note || b.name).toUpperCase(), W - pad, lineY + 5, { size: Math.min(W, H) * 0.022, weight: 800, fill: '#fff', anchor: 'end', font: CF, ls: 2, opacity: 0.85 });
    s += cornerLogo(c);
    return doc(c, '', s);
  },
};
