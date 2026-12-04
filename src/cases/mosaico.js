import { doc, graphicBg, badge } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

const CF = 'Barlow Condensed';
// Posiciones (fracciones del lienzo) de hasta 7 textos y su flecha: [x, y, alineación, ancho, flecha(M, Q, fin)]
const SLOTS = [
  [0.22, 0.15, 'l', 0.27, [0.06, 0.42, 0.05, 0.28, 0.12, 0.17]],
  [0.52, 0.04, 'l', 0.30, [0.40, 0.45, 0.45, 0.20, 0.49, 0.08]],
  [0.96, 0.195, 'r', 0.34, [0.55, 0.42, 0.80, 0.42, 0.90, 0.285]],
  [0.06, 0.855, 'l', 0.30, [0.07, 0.58, 0.03, 0.78, 0.07, 0.90]],
  [0.47, 0.73, 'r', 0.30, [0.40, 0.66, 0.50, 0.78, 0.46, 0.855]],
  [0.94, 0.73, 'r', 0.30, [0.93, 0.62, 0.97, 0.74, 0.97, 0.84]],
  [0.52, 0.855, 'l', 0.40, [0.58, 0.66, 0.50, 0.80, 0.50, 0.90]],
];

export default {
  id: 'mosaico', formats: ['mosaico'], name: 'Mosaico 4 fotos (Facebook)', desc: 'Una imagen grande que se corta en 4 cuadros: textos en las esquinas y flechas hacia la escena.',
  render(c) {
    const { W, H, k, brand: b } = c;
    const m = W / 1080;
    let s = graphicBg(c.bg || 'malla', 0, 0, W, H, b);
    // escena central
    const ax = W * 0.03, ay = H * 0.325, aw = W * 0.94, ah = H * 0.39;
    s += `<clipPath id="mza"><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="${W * 0.03}"/></clipPath>`;
    if (c.photo) {
      const d = c.photoDim || { w: 4, h: 3 }, p = c.pos || { x: .5, y: .5, z: 1 };
      const k0 = Math.max(aw / d.w, ah / d.h) * p.z, dw = d.w * k0, dh = d.h * k0;
      s += `<g clip-path="url(#mza)" filter="url(#shs)"><image href="${c.photo}" x="${ax + (aw - dw) * p.x}" y="${ay + (ah - dh) * p.y}" width="${dw}" height="${dh}" preserveAspectRatio="none"/></g>`;
    } else s += `<rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="${W * 0.03}" fill="${lighten(b.primary, .8)}"/>` + T('Tu ilustración o foto', W / 2, ay + ah / 2, { size: 60 * m, weight: 800, fill: darken(b.primary, .3), anchor: 'middle', opacity: .6 });
    // marca arriba a la izquierda
    const ls = H * 0.075;
    let gx = W * 0.05, gy = H * 0.045;
    s += '<g data-blk="logo">';
    if (b.logo) { s += `<image href="${b.logo}" x="${gx}" y="${gy}" width="${ls}" height="${ls}" preserveAspectRatio="xMidYMid meet"/>`; gx += ls * 1.15; }
    s += T(b.name || 'Tu marca', gx, gy + ls * 0.62, { size: ls * 0.5, weight: 800, fill: '#fff', font: CF, ls: 2 });
    s += '</g>';
    // fecha
    if (k.badge) { const bd = badge(k.badge, W * 0.02, H * 0.21, c, { size: Math.round(18 * m) }); s += bd.svg; }
    // textos + flechas
    const items = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, SLOTS.length);
    items.forEach((raw, i) => {
      const [fx, fy, al, fw, ar] = SLOTS[i];
      const [t, ...rest] = raw.split('|').map((x) => x.trim()), desc = rest.join(' ');
      const x = fx * W, y = fy * H, w = fw * W, anchor = al === 'r' ? 'end' : 'start';
      const tf = fit(t, { maxW: w, maxH: H * 0.05, max: 64 * m, min: 24 * m, weight: 800, lh: 1, font: CF });
      let g = `<g data-blk="p${i}">`;
      g += T(t, x, y + tf.size * 0.82, { size: tf.size, weight: 800, fill: '#fff', anchor, font: CF, extra: 'filter="url(#shs)"' });
      const tw = Math.min(w, tf.w);
      g += `<rect x="${al === 'r' ? x - tw : x}" y="${y + tf.size * 1.0}" width="${tw}" height="${Math.max(3, 4 * m)}" fill="#fff"/>`;
      if (desc) {
        const df = fit(desc, { maxW: w, maxH: H * 0.095, max: 26 * m, min: 14 * m, weight: 500, lh: 1.2 });
        df.lines.forEach((l, j) => { g += T(l, x, y + tf.size * 1.0 + 14 * m + df.size * 0.9 + j * df.size * df.lh, { size: df.size, weight: 500, fill: '#fff', anchor }); });
      }
      g += '</g>';
      s += g;
      // flecha curva con punta
      const [x0, y0, cx, cy, x1, y1] = ar.map((v, n) => v * (n % 2 ? H : W));
      const ang = Math.atan2(y1 - cy, x1 - cx), hl = 34 * m;
      const hx = (a) => x1 - Math.cos(ang + a) * hl, hy = (a) => y1 - Math.sin(ang + a) * hl;
      s += `<g data-blk="a${i}"><path d="M${x0},${y0} Q${cx},${cy} ${x1},${y1}" fill="none" stroke="#fff" stroke-width="${5 * m}" stroke-linecap="round"/><path d="M${x1},${y1} L${hx(0.45)},${hy(0.45)} L${hx(-0.45)},${hy(-0.45)} Z" fill="#fff"/></g>`;
    });
    return doc(c, '', s);
  },
};
