import { doc, footer, badge, graphicBg } from '../engine/svg.js';
import { fit, lines, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'tips', name: 'Tip / Guía / Paso a paso', desc: 'Tarjetas numeradas para consejos, recetas o instrucciones.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    let s = graphicBg('claro', 0, 0, W, H, b);
    let y = pad;
    const dark = darken(b.primary, 0.35);
    const bd = badge(k.badge, pad, y, c); s += bd.svg;
    if (wide) {
      const tw = W * 0.3;
      y += bd.h + (bd.h ? pad * 0.4 : 0);
      const t = fit(k.title, { maxW: tw, maxH: bot - y - pad, max: 60, min: 20, weight: 900, lh: 1.06, upper: true });
      s += lines(t.lines, pad, y, t.size, t.lh, { weight: 900, fill: dark });
    } else {
      y += bd.h + (bd.h ? pad * 0.4 : 0);
      const t = fit(k.title, { maxW: W - pad * 2, maxH: (bot - y) * (tall ? 0.18 : 0.2), max: tall ? 110 : 90, min: 24, weight: 900, lh: 1.05, upper: true });
      t.lines.forEach((l, i) => { s += T(l, pad, y + t.size * 0.82 + i * t.size * t.lh, { size: t.size, weight: 900, fill: i === t.lines.length - 1 ? b.primary : dark }); });
      y += t.h + pad * 0.4;
    }
    const pts = (k.points || []).filter((p) => p && p.trim()).slice(0, 4);
    const n = Math.max(pts.length, 1), gap = pad * 0.45;
    const R = wide ? { x: W * 0.3 + pad * 1.4, y: pad, w: W - W * 0.3 - pad * 2.4, h: bot - pad * 1.6 } : { x: pad, y, w: W - pad * 2, h: bot - y - pad * 0.6 };
    const cols = wide ? n : tall ? 1 : Math.min(2, n), rows = Math.ceil(n / cols);
    const cw = (R.w - gap * (cols - 1)) / cols, ch = (R.h - gap * (rows - 1)) / rows;
    pts.forEach((p, i) => {
      const col = i % cols, row = Math.floor(i / cols), x = R.x + col * (cw + gap), yy = R.y + row * (ch + gap);
      s += `<rect x="${x}" y="${yy}" width="${cw}" height="${ch}" rx="22" fill="#fff" filter="url(#sh)"/>`;
      const nr = Math.min(ch * 0.2, cw * 0.18, 56);
      s += `<circle cx="${x + pad * 0.55 + nr}" cy="${yy + pad * 0.5 + nr}" r="${nr}" fill="${b.primary}"/>` + T(String(i + 1).padStart(2, '0'), x + pad * 0.55 + nr, yy + pad * 0.5 + nr + nr * 0.3, { size: nr * 0.85, weight: 900, fill: textOn(b.primary), anchor: 'middle' });
      const tx = x + pad * 0.55, ty = yy + pad * 0.5 + nr * 2 + pad * 0.25;
      const f = fit(p, { maxW: cw - pad * 1.1, maxH: yy + ch - ty - pad * 0.4, max: tall ? 50 : 36, min: 12, weight: 800, lh: 1.14 });
      s += lines(f.lines, tx, ty, f.size, f.lh, { weight: 800, fill: '#111315' });
      s += `<rect x="${x}" y="${yy + ch - 8}" width="${cw}" height="8" rx="4" fill="${b.accent}" opacity=".9"/>`;
    });
    if (k.body && !wide) { /* texto secundario va en pie de tarjetas solo si hay espacio */ }
    s += footer(c);
    return doc(c, '', s);
  },
};
