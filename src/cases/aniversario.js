import { doc, scene } from '../engine/svg.js';
import { cornerLogo, richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const CF = 'Barlow Condensed';

export default {
  id: 'aniversario', name: 'Aniversario / Fecha patria', desc: 'Número grande, saludo, nombre del lugar y dato curioso sobre foto.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    let s = scene(c, 0, 0, W, H);
    s += `<linearGradient id="an" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${darken(b.primary, .55)}" stop-opacity=".9"/><stop offset=".55" stop-color="${darken(b.primary, .25)}" stop-opacity=".6"/><stop offset="1" stop-color="${b.primary}" stop-opacity=".05"/></linearGradient><rect width="${W}" height="${H}" fill="url(#an)"/>`;
    s += `<linearGradient id="anb" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient><rect width="${W}" height="${H}" fill="url(#anb)"/>`;
    // logo de marca arriba izquierda (nombre) y fecha
    const left = pad, colW = W * (wide ? 0.55 : 0.62);
    let y = pad * 1.1;
    s += T((b.name || '').toUpperCase(), left, y + 22, { size: Math.min(W, H) * 0.032, weight: 800, fill: '#fff', ls: 2, font: CF });
    y += pad * 1.2;
    if (k.badge) {
      const fs = Math.round(Math.min(W, H) * 0.034), bw = measure(k.badge.toUpperCase(), fs, 800, CF) + fs * 3, bh = fs * 2;
      const bx = W - bw, by = H * (wide ? 0.12 : 0.23);
      s += `<linearGradient id="dp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b.accent}" stop-opacity=".9"/><stop offset="1" stop-color="${b.accent}" stop-opacity=".25"/></linearGradient>`;
      s += `<path d="M${bx + bh / 2},${by} H${W} V${by + bh} H${bx + bh / 2} Q${bx},${by + bh} ${bx},${by + bh / 2} Q${bx},${by} ${bx + bh / 2},${by} Z" fill="url(#dp)"/>`;
      s += T(k.badge.toUpperCase(), bx + fs * 1.5, by + bh * 0.68, { size: fs, weight: 800, fill: textOn(b.accent), font: CF, ls: 1 });
    }
    // número grande
    const bigTxt = (k.big || '').trim();
    if (bigTxt) {
      const bf = fit(bigTxt, { maxW: colW, maxH: H * (wide ? 0.26 : tall ? 0.2 : 0.26), max: wide ? 200 : 300, min: 40, weight: 800, lh: 1, font: CF });
      s += T(bigTxt, left - 6, y + bf.size * 0.82, { size: bf.size, weight: 800, fill: b.accent, font: CF, extra: 'style="paint-order:stroke" stroke="#000" stroke-opacity=".18" stroke-width="6"' });
      y += bf.size * 0.9 + pad * 0.15;
    }
    // saludo + nombre
    const parts = String(k.title || '').split('\n').filter((x) => x.trim());
    const hello = parts.length > 1 ? parts[0] : '', name = parts.length > 1 ? parts.slice(1).join('\n') : parts[0] || '';
    if (hello) {
      const hf = fit(hello, { maxW: colW, maxH: H * 0.08, max: wide ? 44 : 76, min: 18, weight: 800, lh: 1, upper: true, font: CF });
      s += T(hello.toUpperCase(), left, y + hf.size * 0.82, { size: hf.size, weight: 800, fill: '#fff', font: CF }); y += hf.size * 1.05;
    }
    const nf = fit(name, { maxW: colW + pad, maxH: H * (wide ? 0.26 : 0.2), max: wide ? 120 : 190, min: 30, weight: 800, lh: 0.98, upper: true, font: CF });
    nf.lines.forEach((l, i) => { s += T(l, left, y + nf.size * 0.82 + i * nf.size * nf.lh, { size: nf.size, weight: 800, fill: '#fff', font: CF, extra: 'filter="url(#shs)"' }); });
    y += nf.h + pad * 0.3;
    s += `<rect x="${left}" y="${y}" width="${Math.min(W * 0.28, 280)}" height="6" fill="${b.accent}"/>`; y += pad * 0.55;
    if (k.body) {
      const bp = richPara(k.body, left, y, colW * (wide ? 0.95 : 0.86), H - y - pad * 1.1 - (wide ? 0 : 0), { max: wide ? 24 : 40, min: 14, weight: 600, fill: '#fff', acc: b.accent });
      s += bp.svg;
    }
    s += cornerLogo(c);
    return doc(c, '', s);
  },
};
