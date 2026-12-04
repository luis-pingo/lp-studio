import { doc, footer, graphicBg } from '../engine/svg.js';
import { photoFrame, arcs } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';

export default {
  id: 'menu', name: 'Menú del día / Carta', desc: 'Plato destacado, título serif y secciones (primeros, segundos…) con platos.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c;
    let s = `<rect width="${W}" height="${H}" fill="#f6f4ef"/><circle cx="${W * .5}" cy="${H * .4}" r="${Math.min(W, H) * .5}" fill="#fff" opacity=".7"/>`;
    const dkc = darken(b.primary, .3);
    s += arcs(0, H * 0.22, W * 0.12, b.accent, 3, 12, 26) + arcs(0, H * 0.6, W * 0.12, dkc, 3, 12, 26) + arcs(W, H * 0.4, W * 0.12, dkc, 3, 12, 26, true) + arcs(W, H * 0.8, W * 0.12, b.accent, 3, 12, 26, true);
    const left = wide ? W * 0.05 : 0, area = wide ? { x: W * 0.46, w: W * 0.5 } : { x: W * 0.14, w: W * 0.72 };
    // plato
    const pr = wide ? Math.min(W * 0.18, bot * 0.36) : Math.min(W * 0.17, H * 0.105), pcx = wide ? W * 0.24 : W / 2, pcy = wide ? bot * 0.38 : pr + pad * 0.8;
    s += `<circle cx="${pcx}" cy="${pcy}" r="${pr * 1.18}" fill="none" stroke="${b.accent}" stroke-width="${pr * 0.07}" stroke-dasharray="${pr * 5.2} ${pr * 2.4}" stroke-linecap="round" transform="rotate(-30 ${pcx} ${pcy})"/>`;
    s += photoFrame(c, c.photo || '', pcx - pr, pcy - pr, pr * 2, pr * 2, { circle: true, stroke: '#fff', sw: 8, label: 'Foto del plato' });
    // título
    const parts = String(k.title || '').split('\n').filter(Boolean);
    let ty = wide ? pad * 1.2 : pcy + pr + pad * 0.5, tx = wide ? area.x + area.w / 2 : W / 2;
    const full = parts.join(' ').toUpperCase();
    const tf = fit(full, { maxW: wide ? area.w : W * 0.7, maxH: H * 0.1, max: wide ? 64 : 84, min: 22, weight: 800, lh: 1, font: PF });
    const w1 = parts.length > 1 ? measure(parts.slice(0, -1).join(' ').toUpperCase() + ' ', tf.size, 800, PF) : 0, wall = measure(full, tf.size, 800, PF);
    const sx = tx - wall / 2;
    s += T(parts.slice(0, -1).join(' ').toUpperCase(), sx, ty + tf.size * 0.85, { size: tf.size, weight: 800, fill: dkc, font: PF });
    s += T((parts.length > 1 ? parts[parts.length - 1] : full).toUpperCase(), sx + w1, ty + tf.size * 0.85, { size: tf.size, weight: 800, fill: parts.length > 1 ? b.accent : dkc, font: PF });
    ty += tf.size * 1.12;
    // secciones
    const rows = (k.points || []).map((p) => p.trim()).filter(Boolean);
    const nSec = rows.filter((r) => r.startsWith('#')).length, nItem = rows.length - nSec;
    const avail = (wide ? bot - pad * 0.6 : bot - pad * 1.6) - ty - (k.note ? H * 0.05 : 0);
    const unit = Math.min(Math.max(avail / (nItem * 1.0 + nSec * 1.9 + 0.5), 14), tall ? 70 : 56);
    let y = ty;
    rows.forEach((r) => {
      if (r.startsWith('#')) {
        const label = r.replace(/^#\s*/, '').toUpperCase(), fs = unit * 0.78, pw = Math.max(area.w * 0.5, measure(label, fs, 800, PF) + fs * 2.4), ph = unit * 1.45;
        s += `<rect x="${tx - pw / 2}" y="${y}" width="${pw}" height="${ph}" rx="${ph * .28}" fill="${dkc}" stroke="${lighten(dkc, .35)}" stroke-width="3" filter="url(#shs)"/>`;
        s += T(label, tx, y + ph * 0.66, { size: fs, weight: 800, fill: textOn(dkc), anchor: 'middle', font: PF, ls: 1 });
        y += ph + unit * 0.45;
      } else {
        const f = fit(r.toUpperCase(), { maxW: area.w, maxH: unit, max: unit * 0.9, min: 10, weight: 600, lh: 1 });
        s += T(f.lines[0] || '', tx, y + unit * 0.7, { size: f.size, weight: 600, fill: dkc, anchor: 'middle' });
        y += unit * 1.0;
      }
    });
    if (k.note) s += T(k.note.toUpperCase(), W / 2, bot - pad * 0.45, { size: Math.min(W, H) * 0.022, weight: 700, fill: dkc, anchor: 'middle' });
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};
