import { doc, scene, footer, badge, highlightTitle, CHECK } from '../engine/svg.js';
import { fit, lines, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'panel', name: 'Panel lateral + beneficios', desc: 'Franja inclinada en color de marca, titular y 3 beneficios con ícono.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    const pw = W * (wide ? 0.52 : 0.6), sl = W * (wide ? 0.04 : 0.07);
    const ink = textOn(b.primary);
    let s = scene(c, 0, 0, W, bot + 40);
    s += `<polygon points="0,0 ${pw + sl},0 ${pw - sl},${bot + 30} 0,${bot + 30}" fill="${b.accent}" opacity=".95"/>`;
    s += `<polygon points="0,0 ${pw + sl - 16},0 ${pw - sl - 16},${bot + 30} 0,${bot + 30}" fill="${b.primary}" filter="url(#sh)"/>`;
    const inW = pw - sl - pad * 1.3;
    let y = pad;
    const bd = badge(k.badge, pad, y, c, { fill: b.accent }); s += bd.svg; y += bd.h + (bd.h ? pad * 0.5 : 0);
    const pts = (k.points || []).filter((p) => p && p.trim()).slice(0, 3);
    const listShare = pts.length ? (wide ? 0.5 : 0.42) : 0;
    const tH = (bot - y - pad) * (1 - listShare) - (k.body ? pad : 0);
    const t = highlightTitle(c, k.title, pad, y, inW, tH * (k.body ? 0.8 : 1), { max: wide ? 64 : tall ? 140 : 108, fillA: darken(b.primary, 0), fillB: b.accent });
    // título sobre primario: el bloque no-último se funde; usar texto sobre primario
    s += t.svg; y += t.h + pad * 0.35;
    if (k.body) {
      const f = fit(k.body, { maxW: inW, maxH: Math.max(36, tH * 0.22), max: wide ? 22 : 34, min: 13, weight: 600, lh: 1.22 });
      s += lines(f.lines, pad, y, f.size, f.lh, { weight: 600, fill: ink, opacity: 0.92 }); y += f.h + pad * 0.4;
    }
    if (pts.length) {
      const avail = bot - y - pad * 0.6, rowH = Math.min(avail / pts.length, (wide ? 70 : tall ? 150 : 120));
      const ic = Math.min(rowH * 0.56, 62);
      pts.forEach((p, i) => {
        const ry = y + i * rowH + rowH / 2;
        s += `<circle cx="${pad + ic / 2}" cy="${ry}" r="${ic / 2}" fill="${b.accent}"/><g transform="translate(${pad + ic * .2} ${ry - ic * .3}) scale(${(ic * .6) / 24})"><path d="${CHECK}" fill="none" stroke="${textOn(b.accent)}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        const f = fit(p, { maxW: inW - ic - pad * 0.4, maxH: rowH * 0.92, max: wide ? 24 : 38, min: 12, weight: 700, lh: 1.12 });
        s += lines(f.lines, pad + ic + pad * 0.4, ry - f.h / 2, f.size, f.lh, { weight: 700, fill: ink });
      });
    }
    s += footer(c);
    return doc(c, '', s);
  },
};
