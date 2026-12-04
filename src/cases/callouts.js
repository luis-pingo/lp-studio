import { doc, scene, footer, badge, graphicBg } from '../engine/svg.js';
import { fit, lines, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'callouts', name: 'Producto con puntos clave', desc: 'Imagen central con líneas guía que señalan hasta 4 atributos.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    let s = graphicBg(c.bg === 'rayos' || !c.bg ? 'rayos' : c.bg, 0, 0, W, H, b);
    // título
    let y = pad;
    const dark = true;
    const bd = badge(k.badge, wide ? pad : W / 2 - 0, y, c);
    let region;
    if (wide) {
      const tw = W * 0.33;
      s += bd.svg; y += bd.h + (bd.h ? pad * 0.4 : 0);
      const t = fit(k.title, { maxW: tw, maxH: bot - y - pad, max: 64, min: 20, weight: 900, lh: 1.05, upper: true });
      s += lines(t.lines.slice(0, -1).length ? t.lines : t.lines, pad, y, t.size, t.lh, { weight: 900, fill: '#fff' });
      region = { x: tw + pad * 1.5, y: pad * 0.6, w: W - tw - pad * 2.5, h: bot - pad * 1.2 };
    } else {
      const tb = badge(k.badge, 0, y, c); // medir
      if (tb.w) { s += badge(k.badge, (W - tb.w) / 2, y, c).svg; y += tb.h + pad * 0.4; }
      const t = fit(k.title, { maxW: W - pad * 2, maxH: (bot - y) * (tall ? 0.2 : 0.22), max: tall ? 120 : 96, min: 24, weight: 900, lh: 1.05, upper: true });
      t.lines.forEach((l, i) => { const last = i === t.lines.length - 1; s += T(l, W / 2, y + t.size * 0.82 + i * t.size * t.lh, { size: t.size, weight: 900, fill: last ? b.accent : '#fff', anchor: 'middle' }); });
      y += t.h + pad * 0.3;
      region = { x: pad, y, w: W - pad * 2, h: bot - y - pad * 0.3 };
    }
    // producto
    const cx = region.x + region.w / 2, cy = region.y + region.h / 2;
    const r = Math.min(region.w * (wide ? 0.2 : 0.22), region.h * 0.36);
    s += `<circle cx="${cx}" cy="${cy}" r="${r * 1.12}" fill="#fff" opacity=".1"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" filter="url(#sh)"/>`;
    if (c.photo) {
      s += `<clipPath id="pc"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#pc)"><image href="${c.photo}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMid ${c.fitMode === 'cover' ? 'slice' : 'meet'}"/></g>`;
    } else {
      const u = r * 0.5; // caja genérica
      s += `<g transform="translate(${cx} ${cy})"><polygon points="0,${-u} ${u * 0.95},${-u * 0.5} 0,0 ${-u * 0.95},${-u * 0.5}" fill="${lighten(b.primary, .25)}"/><polygon points="${-u * 0.95},${-u * 0.5} 0,0 0,${u} ${-u * 0.95},${u * 0.5}" fill="${b.primary}"/><polygon points="${u * 0.95},${-u * 0.5} 0,0 0,${u} ${u * 0.95},${u * 0.5}" fill="${darken(b.primary, .3)}"/></g>`;
      s += T('Tu producto', cx, cy + r * 0.82, { size: r * 0.13, weight: 700, fill: darken(b.primary, .2), anchor: 'middle', opacity: 0.7 });
    }
    // callouts
    const pts = (k.points || []).filter((p) => p && p.trim()).slice(0, 4);
    const cw = Math.min(region.w * (wide ? 0.3 : 0.31), 340), side = [[-1, 0], [1, 0], [-1, 1], [1, 1]];
    const ch = Math.min(region.h * 0.2, wide ? 100 : 150);
    pts.forEach((p, i) => {
      const [sx, row] = side[i];
      const cardY = region.y + region.h * (row ? 0.64 : 0.12), cardX = sx < 0 ? region.x : region.x + region.w - cw;
      const ax = sx < 0 ? cardX + cw : cardX, ay = cardY + ch / 2;
      const tx = cx + sx * r * 0.62, ty = cy + (row ? 1 : -1) * r * 0.42;
      s += `<path d="M${ax},${ay} L${(ax + tx) / 2},${ay} L${tx},${ty}" fill="none" stroke="${b.accent}" stroke-width="4" stroke-linejoin="round"/>`;
      s += `<circle cx="${tx}" cy="${ty}" r="11" fill="${b.accent}" stroke="#fff" stroke-width="4"/>`;
      s += `<rect x="${cardX}" y="${cardY}" width="${cw}" height="${ch}" rx="16" fill="#fff" filter="url(#sh)"/><rect x="${cardX}" y="${cardY}" width="8" height="${ch}" rx="4" fill="${b.accent}" transform="${sx > 0 ? '' : `translate(${cw - 8} 0)`}"/>`;
      const f = fit(p, { maxW: cw - 44, maxH: ch - 22, max: wide ? 24 : 34, min: 12, weight: 800, lh: 1.1 });
      s += lines(f.lines, cardX + 22, cardY + (ch - f.h) / 2, f.size, f.lh, { weight: 800, fill: '#111315' });
    });
    s += footer(c);
    return doc(c, '', s);
  },
};
