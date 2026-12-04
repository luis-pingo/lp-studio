import { doc, scene, footer, badge, highlightTitle } from '../engine/svg.js';
import { fit, lines, T, textOn, darken, esc } from '../engine/util.js';

export default {
  id: 'efemeride', name: 'Efeméride / Fecha especial', desc: 'Escena a sangre, titular con bloques resaltados y mensaje lateral.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide } = c;
    let defs = `<linearGradient id="shL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".72"/><stop offset=".62" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="shB" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>`;
    let s = scene(c, 0, 0, W, H);
    s += `<rect width="${W}" height="${H}" fill="url(#shL)"/><rect width="${W}" height="${H}" fill="url(#shB)"/>`;
    let y = pad;
    const bd = badge(k.badge, pad, y, c); s += bd.svg; y += bd.h + (bd.h ? pad * 0.55 : 0);
    const colW = wide ? W * 0.58 : W * 0.7;
    const bodyShare = k.body ? (wide ? 0.3 : 0.26) : 0;
    const tH = (bot - y - pad * 0.4) * (1 - bodyShare);
    const t = highlightTitle(c, k.title, pad, y, colW, tH, { max: wide ? 78 : c.tall ? 150 : 124 });
    s += t.svg; y += t.h + pad * 0.5;
    if (k.body) {
      const bw = wide ? W * 0.46 : W * 0.56, fs = fit(k.body, { maxW: bw - pad, maxH: Math.max(40, bot - y - pad * 0.3 - pad), max: wide ? 26 : 40, min: 14, weight: 600, lh: 1.25 });
      const bh = fs.h + pad * 0.9;
      s += `<rect x="${pad}" y="${y}" width="${bw}" height="${bh}" rx="14" fill="#000" opacity=".48"/><rect x="${pad}" y="${y}" width="8" height="${bh}" rx="4" fill="${b.accent}"/>`;
      s += lines(fs.lines, pad + pad * 0.55, y + pad * 0.45, fs.size, fs.lh, { weight: 600, fill: '#fff' });
    }
    s += footer(c);
    return doc(c, defs, s);
  },
};
