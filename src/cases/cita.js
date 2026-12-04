import { doc, footer } from '../engine/svg.js';
import { skyBg, richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'cita', name: 'Cita / Entrevista', desc: 'Título en tarjetas, cita en cursiva con comillas y retrato recortado.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    const dk = darken(b.primary, 0.15);
    let s = `<defs>
      <linearGradient id="citaBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="60%" stop-color="#f7f8fa"/>
        <stop offset="100%" stop-color="#eceef2"/>
      </linearGradient>
      <linearGradient id="citaAccent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${b.primary}"/>
        <stop offset="100%" stop-color="${dk}"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#citaBg)"/>
    <rect x="0" y="0" width="${W}" height="8" fill="url(#citaAccent)"/>
    <circle cx="${W * 0.9}" cy="${H * 0.1}" r="${W * 0.35}" fill="${b.primary}" opacity="0.035"/>`;
    // título en tarjetas blancas
    const lines = String(k.title || '').split('\n').filter((x) => x.trim());
    const tf = fit(lines.join('\n'), { maxW: W * (wide ? 0.6 : 0.62), maxH: H * (wide ? 0.34 : 0.2), max: wide ? 52 : 74, min: 18, weight: 900, lh: 1.1, upper: true });
    const th = tf.size * 1.25;
    tf.lines.forEach((l, i) => {
      const lw = Math.min(W * 0.66, tf.w + pad * 0.9), y = pad * 0.9 + i * (th + 6);
      s += `<path d="M0,${y} H${lw} Q${lw + 14},${y} ${lw + 14},${y + 14} V${y + th} H0Z" fill="#fff" filter="url(#shs)"/>`;
      s += T(l, pad * 0.7, y + th * 0.74, { size: tf.size, weight: 900, fill: dk, extra: 'font-style="italic"' });
    });
    // retrato
    const px = W * 0.54, py = H * (wide ? 0.08 : 0.33), pw = W - px, ph = bot - py, cr = Math.min(pw, ph) * 0.32;
    s += `<path d="M${px},${py + ph} V${py + cr} Q${px},${py} ${px + cr},${py} H${W} V${py + ph} Z" fill="${dk}"/>`;
    s += `<path d="M${px + 14},${py + ph} V${py + cr} Q${px + 14},${py + 14} ${px + cr},${py + 14} H${W} V${py + ph} Z" fill="#fff"/>`;
    s += `<clipPath id="cpt"><path d="M${px + 14},${py + ph} V${py + cr} Q${px + 14},${py + 14} ${px + cr},${py + 14} H${W} V${py + ph} Z"/></clipPath>`;
    if (c.photo) {
      const d = c.photoDim || { w: 4, h: 5 }, p = c.pos || { x: .5, y: .5, z: 1 };
      const k0 = Math.max((pw - 14) / d.w, (ph - 14) / d.h) * p.z, dw = d.w * k0, dh = d.h * k0;
      s += `<g clip-path="url(#cpt)"><image href="${c.photo}" x="${px + 14 + (pw - 14 - dw) * p.x}" y="${py + 14 + (ph - 14 - dh) * p.y}" width="${dw}" height="${dh}" preserveAspectRatio="none"/></g>`;
    } else s += `<g clip-path="url(#cpt)"><circle cx="${px + pw / 2}" cy="${py + ph * .42}" r="${pw * .17}" fill="#c7cfdc"/><path d="M${px + 20},${py + ph} Q${px + pw * .5},${py + ph * .5} ${W},${py + ph}Z" fill="#c7cfdc"/></g>`;
    // cita
    const qx = pad * 1.2, qw = W * 0.46, qy = H * (wide ? 0.2 : 0.36);
    const qp = richPara(k.body, qx, qy, qw, (wide ? bot * 0.5 : bot - qy - pad * 4), { max: wide ? 28 : 40, min: 13, weight: 600, fill: dk, acc: b.accent, anchor: 'middle', lh: 1.3 });
    s += qp.svg.replace(/<text /g, '<text font-style="italic" ');
    const ly = qy + qp.h + pad * 0.4;
    s += `<rect x="${qx}" y="${ly + 18}" width="${qw * 0.3}" height="3" fill="${dk}"/><rect x="${qx + qw * 0.7}" y="${ly + 18}" width="${qw * 0.3}" height="3" fill="${dk}"/>`;
    s += `<text x="${qx + qw / 2}" y="${ly + 62}" text-anchor="middle" font-family="'Playfair Display', serif" font-size="90" font-weight="800" fill="${dk}">“</text>`;
    if (k.note) {
      const nf = fit(k.note, { maxW: qw, maxH: bot * 0.1, max: 26, min: 12, weight: 600, lh: 1.15 });
      const bh = nf.h + 18, bw = nf.w + 30, bx = qx + (qw - bw) / 2, by = ly + 80;
      s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="#fff" stroke="${dk}" stroke-width="2.5"/>`;
      nf.lines.forEach((l, i) => { s += T(l, qx + qw / 2, by + 9 + nf.size * 0.84 + i * nf.size * nf.lh, { size: nf.size, weight: 600, fill: dk, anchor: 'middle', extra: 'font-style="italic"' }); });
    }
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};
