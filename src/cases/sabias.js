import { doc, graphicBg, CHECK } from '../engine/svg.js';
import { cornerLogo, photoFrame, richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

const CF = 'Barlow Condensed';
const PIN = 'M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z';

export default {
  id: 'sabias', name: '¿Sabías qué?', desc: 'Dato curioso con globo de diálogo, fotos recortadas y lista con pines.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    let s = graphicBg('malla', 0, 0, W, H, b);
    const ph = (c.photos || []).filter(Boolean), main = c.photo || ph[0] || '', second = c.photo ? ph[0] : ph[1];
    if (wide) { // lámina horizontal: título + texto | foto
      const half = W * 0.5;
      s += photoFrame(c, main, W * 0.55, pad * 0.6, W * 0.4, H - pad * 1.2, { r: 28, stroke: b.accent, sw: 6 });
      const tf = fit(k.title, { maxW: half - pad * 2, maxH: H * 0.3, max: 90, min: 24, weight: 800, lh: 1, upper: true, font: CF });
      tf.lines.forEach((l, i) => { s += T(l, pad, pad + tf.size * 0.85 + i * tf.size, { size: tf.size, weight: 800, fill: i === tf.lines.length - 1 ? b.accent : '#fff', font: CF }); });
      const bp = richPara(k.body, pad, pad * 1.2 + tf.h, half - pad * 1.4, H - pad * 2.4 - tf.h, { max: 28, min: 12, weight: 600, fill: '#fff', acc: b.accent });
      s += bp.svg;
      return doc(c, '', s);
    }
    // título en globo
    const bx = pad, by = pad * 1.4, bw = W * 0.4, bh = H * (tall ? 0.15 : 0.22);
    s += `<path d="M${bx},${by} H${bx + bw} V${by + bh} H${bx + bw * 0.22} L${bx + bw * 0.1},${by + bh * 1.28} L${bx + bw * 0.12},${by + bh} H${bx} Z" fill="none" stroke="${b.accent}" stroke-width="6" stroke-linejoin="round"/>`;
    const tf = fit(k.title, { maxW: bw - pad * 0.7, maxH: bh - pad * 0.4, max: 120, min: 24, weight: 800, lh: 1, upper: true, font: CF });
    tf.lines.forEach((l, i) => { s += T(l, bx + bw / 2, by + (bh - tf.h) / 2 + tf.size * 0.84 + i * tf.size, { size: tf.size, weight: 800, fill: i === tf.lines.length - 1 ? b.accent : '#fff', font: CF, anchor: 'middle', extra: 'filter="url(#shs)"' }); });
    // foto principal (forma orgánica)
    const fx = 0, fy = by + bh * 1.2, fw = W * 0.52, fh2 = H * (tall ? 0.24 : 0.3);
    s += photoFrame(c, main, fx, fy, fw, fh2, { r: 60, stroke: 'none', sw: 0, label: 'Foto 1' });
    // texto derecha
    const tx = W * 0.58, tw = W - tx - pad;
    const pts = (k.points || []).filter((p) => p && p.trim()).slice(0, 5);
    const lgo = Math.min(W, H) * 0.15 * 1.02 + pad * 0.35;
    const bp = richPara(k.body, tx, Math.max(pad * 1.4, lgo), tw, H * (tall ? 0.22 : 0.26), { max: tall ? 36 : 30, min: 12, weight: 600, fill: '#fff', acc: b.accent, lh: 1.25 });
    s += bp.svg;
    let py = Math.max(pad * 1.4, lgo) + bp.h + pad * 0.6;
    const rowH = Math.min((H * 0.3 - bp.h) / Math.max(pts.length, 1) + 6, 70);
    pts.forEach((p, i) => {
      const yy = py + i * rowH;
      s += `<g transform="translate(${tx} ${yy + rowH * 0.1}) scale(${(rowH * 0.6) / 24})"><path d="${PIN}" fill="${b.accent}"/></g>`;
      const f = fit(p, { maxW: tw - rowH, maxH: rowH * 0.7, max: 32, min: 12, weight: 700, lh: 1.05 });
      s += T(f.lines[0] || '', tx + rowH * 0.75, yy + rowH * 0.55, { size: f.size, weight: 700, fill: '#fff' });
      s += `<rect x="${tx + rowH * 0.75}" y="${yy + rowH * 0.8}" width="${tw - rowH * 0.75}" height="2" fill="${b.accent}" opacity=".6"/>`;
    });
    // inferior: nota + foto circular
    const cr = Math.min(W * 0.27, H * 0.22), cx = W - cr - pad * 0.2, cy = H - cr - pad * 0.2;
    s += photoFrame(c, second || '', cx - cr, cy - cr, cr * 2, cr * 2, { circle: true, stroke: b.accent, sw: 6, label: 'Foto 2' });
    if (k.note) {
      const ix = pad * 1.3;
      s += `<rect x="${ix}" y="${H - H * 0.28}" width="40" height="40" rx="8" fill="${b.accent}"/><rect x="${ix + 6}" y="${H - H * 0.28 + 14}" width="28" height="20" rx="3" fill="${darken(b.primary, .4)}"/>`;
      s += `<rect x="${ix + 62}" y="${H - H * 0.29}" width="3" height="${H * 0.2}" fill="${b.accent}" opacity=".7"/>`;
      const np = richPara(k.note, ix + 84, H - H * 0.295, Math.max(W * 0.2, Math.min(W * 0.4, W - cr * 2 - pad - (ix + 84) - 16)), H * 0.24, { max: 32, min: 12, weight: 600, fill: '#fff', acc: b.accent });
      s += np.svg;
    }
    s += cornerLogo(c);
    return doc(c, '', s);
  },
};
