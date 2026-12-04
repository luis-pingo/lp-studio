import { doc } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';

export default {
  id: 'saludo', name: 'Saludo / Cumpleaños / Fichaje', desc: 'Fondo de color con retrato recortado, saludo serif, nombre y sello.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const bg = darken(b.primary, 0.45), cream = '#f5ecd9';
    let s = `<radialGradient id="sg" cx=".5" cy=".55" r=".8"><stop offset="0" stop-color="${b.primary}"/><stop offset="1" stop-color="${darken(b.primary, .78)}"/></radialGradient><rect width="${W}" height="${H}" fill="url(#sg)"/>`;
    // sello circular a la izquierda
    const sr = Math.min(W, H) * 0.16, scx = wide ? W * 0.06 : 0, scy = H * 0.5;
    s += `<circle cx="${scx}" cy="${scy}" r="${sr}" fill="none" stroke="${cream}" stroke-width="2" opacity=".22"/><circle cx="${scx}" cy="${scy}" r="${sr * .8}" fill="none" stroke="${cream}" stroke-width="1" opacity=".18"/>`;
    const big = String(k.big || '').trim();
    if (big) { const half = Math.ceil(big.length / 2), a = big.slice(0, half), z = big.slice(half), fs = sr * 0.62; s += T(a, scx + sr * 0.5, scy - fs * 0.05, { size: fs, weight: 800, fill: cream, anchor: 'middle', font: PF, opacity: .3 }) + T(z, scx + sr * 0.5, scy + fs * 0.85, { size: fs, weight: 800, fill: cream, anchor: 'middle', font: PF, opacity: .3 }); }
    // saludo
    const parts = String(k.title || '').split('\n').filter((x) => x.trim());
    const hello = parts.length > 1 ? parts[0] : '', main = parts.length > 1 ? parts.slice(1).join(' ') : parts[0] || '';
    let y = H * (wide ? 0.07 : 0.075);
    if (hello) { const hf = fit(hello, { maxW: W * 0.7, maxH: H * 0.1, max: wide ? 60 : 110, min: 20, weight: 800, lh: 1, upper: true, font: PF }); s += T(hello.toUpperCase(), W / 2, y + hf.size * 0.82, { size: hf.size, weight: 800, fill: cream, anchor: 'middle', font: PF, extra: 'font-style="italic"' }); y += hf.size * 0.95; }
    const mf = fit(main, { maxW: W * 0.88, maxH: H * 0.16, max: wide ? 96 : 190, min: 28, weight: 800, lh: 1, upper: true, font: PF });
    s += T(main.toUpperCase(), W / 2, y + mf.size * 0.82, { size: mf.size, weight: 800, fill: cream, anchor: 'middle', font: PF, extra: 'font-style="italic" filter="url(#shs)"' });
    y += mf.size * 1.0;
    // retrato recortado (fundido abajo)
    const pw = W * (wide ? 0.36 : 0.74), ph = H - y - pad * 0.8, px = W / 2 - pw / 2 + (wide ? W * 0.02 : 0);
    s += `<linearGradient id="pfg" x1="0" y1="0" x2="0" y2="1"><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="pfm"><rect x="${px}" y="${y}" width="${pw}" height="${ph}" fill="url(#pfg)"/></mask>`;
    if (c.photo) {
      const d = c.photoDim || { w: 4, h: 5 }, p = c.pos || { x: .5, y: .5, z: 1 };
      const k0 = Math.max(pw / d.w, ph / d.h) * p.z, dw = d.w * k0, dh = d.h * k0;
      s += `<g mask="url(#pfm)"><image href="${c.photo}" x="${px + (pw - dw) * p.x}" y="${y + (ph - dh) * p.y}" width="${dw}" height="${dh}" preserveAspectRatio="none"/></g>`;
    } else s += `<g mask="url(#pfm)"><circle cx="${W / 2}" cy="${y + ph * .3}" r="${pw * .17}" fill="${lighten(b.primary, .35)}"/><path d="M${px},${y + ph} Q${px + pw * .05},${y + ph * .52} ${W / 2},${y + ph * .52} Q${px + pw * .95},${y + ph * .52} ${px + pw},${y + ph}Z" fill="${lighten(b.primary, .35)}"/></g>`;
    // nombre a la derecha
    const nm = String(k.body || '').split('\n').filter(Boolean);
    if (nm.length) {
      const nx = wide ? W * 0.62 : W * 0.66, nw = W - nx - pad * 0.6, ny = y + ph * (wide ? 0.4 : 0.3);
      nm.slice(0, 2).forEach((l, i) => { const f = fit(l.toUpperCase(), { maxW: nw, maxH: H * 0.07, max: wide ? 40 : 58, min: 14, weight: 800, lh: 1, font: PF }); s += T(l.toUpperCase(), nx, ny + i * f.size * 1.15 + f.size * 0.8, { size: f.size, weight: 800, fill: cream, font: PF, extra: i === 0 ? 'font-style="italic"' : '' }); });
    }
    // estrellas + líneas
    const sy = H - pad * 0.8, ss = Math.min(W, H) * 0.02;
    s += `<rect x="${W * 0.26}" y="${sy}" width="${W * 0.2}" height="2" fill="${cream}" opacity=".8"/><rect x="${W * 0.54}" y="${sy}" width="${W * 0.2}" height="2" fill="${cream}" opacity=".8"/>`;
    [-1, 0, 1].forEach((i) => { const cx = W / 2 + i * ss * 2.6; let pts = ''; for (let q = 0; q < 10; q++) { const r = q % 2 ? ss * .45 : ss, a = (q * Math.PI) / 5 - Math.PI / 2; pts += `${(cx + Math.cos(a) * r).toFixed(1)},${(sy + Math.sin(a) * r).toFixed(1)} `; } s += `<polygon points="${pts}" fill="${b.accent}"/>`; });
    // confeti
    let seed = 99; const rn = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 16; i++) s += `<rect x="${rn() * W}" y="${rn() * H}" width="${10 + rn() * 26}" height="${6 + rn() * 8}" fill="${cream}" opacity="${0.35 + rn() * 0.5}" transform="rotate(${rn() * 180} ${rn() * W} ${rn() * H})"/>`;
    // escudo / marca arriba derecha
    const r = Math.min(W, H) * 0.052, cx = W - pad - r, cy = pad * 0.9 + r;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cream}" stroke="${b.accent}" stroke-width="4"/>`;
    if (b.logo) s += `<image href="${b.logo}" x="${cx - r * .7}" y="${cy - r * .7}" width="${r * 1.4}" height="${r * 1.4}" preserveAspectRatio="xMidYMid meet"/>`;
    else s += T((b.name || '?').trim().slice(0, 1).toUpperCase(), cx, cy + r * 0.34, { size: r * 1.05, weight: 800, fill: b.primary, anchor: 'middle', font: PF });
    return doc(c, '', s);
  },
};
