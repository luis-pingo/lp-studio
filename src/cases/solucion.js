import { doc, scene, footer, badge, CHECK } from '../engine/svg.js';
import { fit, lines, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'solucion', name: 'Problema → Solución', desc: 'Gancho urgente arriba y respuesta directa del negocio abajo.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    const ink = '#111315';
    let s = '';
    const topR = wide ? { x: 0, y: 0, w: W * 0.5, h: bot } : { x: 0, y: 0, w: W, h: bot * (tall ? 0.46 : 0.5) };
    const botR = wide ? { x: W * 0.5, y: 0, w: W * 0.5, h: bot + 30 } : { x: 0, y: topR.h, w: W, h: bot - topR.h + 30 };
    s += scene(c, topR.x, topR.y, topR.w, topR.h, { tint: c.photo ? 0.55 : 0 });
    s += `<rect x="${topR.x}" y="${topR.y}" width="${topR.w}" height="${topR.h}" fill="${darken(b.primary, .62)}" opacity="${c.photo ? 0.5 : 0.35}"/>`;
    s += `<rect x="${botR.x}" y="${botR.y}" width="${botR.w}" height="${botR.h}" fill="${lighten(b.primary, .94)}"/>`;
    // gancho
    let y = pad;
    const bd = badge(k.badge, pad, y, c, { fill: b.accent }); s += bd.svg; y += bd.h + (bd.h ? pad * 0.4 : 0);
    const t = fit(k.title, { maxW: topR.w - pad * 2, maxH: topR.h - y - pad * (wide ? 0.6 : 1.2), max: wide ? 66 : tall ? 130 : 104, min: 22, weight: 900, lh: 1.06, upper: true });
    t.lines.forEach((l, i) => { s += T(l, pad, y + t.size * 0.82 + i * t.size * t.lh, { size: t.size, weight: 900, fill: i === t.lines.length - 1 ? b.accent : '#fff' }); });
    // muesca/flecha
    if (wide) s += `<polygon points="${topR.w - 2},${bot / 2 - 40} ${topR.w + 36},${bot / 2} ${topR.w - 2},${bot / 2 + 40}" fill="${b.accent}"/>`;
    else s += `<polygon points="${W / 2 - 46},${topR.h - 1} ${W / 2 + 46},${topR.h - 1} ${W / 2},${topR.h + 40}" fill="${b.accent}"/>`;
    // respuesta
    const rx = botR.x + pad, rw = botR.w - pad * 2;
    let ry = wide ? pad * 1.3 : topR.h + pad * 1.1;
    const pts = (k.points || []).filter((p) => p && p.trim()).slice(0, 3);
    const availH = bot - ry - pad * 0.5;
    const bodyH = k.body ? availH * (pts.length ? 0.55 : 1) : 0;
    if (k.body) {
      const f = fit(k.body, { maxW: rw, maxH: bodyH, max: wide ? 40 : tall ? 80 : 62, min: 16, weight: 800, lh: 1.12 });
      f.lines.forEach((l, i) => { s += T(l, rx, ry + f.size * 0.82 + i * f.size * f.lh, { size: f.size, weight: 800, fill: darken(b.primary, .4) }); });
      ry += f.h + pad * 0.35;
    }
    if (pts.length) {
      const rowH = Math.min((bot - ry - pad * 0.5) / pts.length, wide ? 56 : 92), ic = rowH * 0.5;
      pts.forEach((p, i) => {
        const yy = ry + i * rowH + rowH / 2;
        s += `<circle cx="${rx + ic / 2}" cy="${yy}" r="${ic / 2}" fill="${b.primary}"/><g transform="translate(${rx + ic * .2} ${yy - ic * .3}) scale(${(ic * .6) / 24})"><path d="${CHECK}" fill="none" stroke="${textOn(b.primary)}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        const f = fit(p, { maxW: rw - ic - 14, maxH: rowH * 0.9, max: wide ? 22 : 34, min: 12, weight: 700, lh: 1.1 });
        s += lines(f.lines, rx + ic + 14, yy - f.h / 2, f.size, f.lh, { weight: 700, fill: ink });
      });
    }
    s += footer(c);
    return doc(c, '', s);
  },
};
