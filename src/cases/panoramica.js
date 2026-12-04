import { doc, graphicBg, badge, CHECK } from '../engine/svg.js';
import { richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

const CF = 'Barlow Condensed';

export default {
  id: 'panoramica', formats: ['mosaico2'], name: 'Doble lámina (Facebook 2 fotos)', desc: 'Panorámica que se corta en 2 cuadros: saludo y número a la izquierda, arte en la unión y dato curioso a la derecha.',
  render(c) {
    const { W, H, k, brand: b } = c;
    const m = H / 1080, pad = 70 * m;
    let s = graphicBg(c.bg || 'malla', 0, 0, W, H, b);
    // marca
    const ls = H * 0.085; let gx = pad, gy = pad * 0.8;
    s += '<g data-blk="logo">';
    if (b.logo) { s += `<image href="${b.logo}" x="${gx}" y="${gy}" width="${ls}" height="${ls}" preserveAspectRatio="xMidYMid meet"/>`; gx += ls * 1.15; }
    s += T(b.name || 'Tu marca', gx, gy + ls * 0.62, { size: ls * 0.5, weight: 800, fill: '#fff', font: CF, ls: 2 }) + '</g>';
    if (k.badge) s += badge(k.badge, pad * 0.5, H * 0.235, c, { size: Math.round(20 * m) }).svg;
    // columna izquierda
    const lines = String(k.title || '').split('\n').filter((x) => x.trim());
    const hello = lines.length > 2 ? lines[0] : '', mid = lines.length > 2 ? lines[1] : (lines.length > 1 ? lines[0] : ''), name = lines.length > 1 ? lines[lines.length - 1] : lines[0] || '';
    const lx = pad, lw = W * 0.31 - pad - 40 * m;
    let y = H * 0.33;
    if (hello) { const f = fit(hello, { maxW: lw, maxH: H * 0.09, max: 90 * m, min: 20, weight: 800, lh: 1, upper: true, font: CF }); s += T(hello.toUpperCase(), lx, y + f.size * 0.82, { size: f.size, weight: 800, fill: '#fff', font: CF, extra: 'font-style="italic"' }); y += f.size * 0.95; }
    if (k.big) { const f = fit(k.big, { maxW: lw, maxH: H * 0.26, max: 330 * m, min: 40, weight: 800, lh: 1, font: CF }); s += T(k.big, lx - 4, y + f.size * 0.82, { size: f.size, weight: 800, fill: b.accent, font: CF }); y += f.size * 0.88; }
    if (mid) { const f = fit(mid, { maxW: lw, maxH: H * 0.12, max: 130 * m, min: 24, weight: 800, lh: 1, upper: true, font: CF }); s += T(mid.toUpperCase(), lx, y + f.size * 0.82, { size: f.size, weight: 800, fill: '#fff', font: CF }); y += f.size * 0.95; }
    if (name) { const f = fit(name, { maxW: lw, maxH: H * 0.22, max: 250 * m, min: 30, weight: 800, lh: 1, upper: true, font: CF }); s += T(name.toUpperCase(), lx - 3, y + f.size * 0.82, { size: f.size, weight: 800, fill: b.accent, font: CF }); }
    // arte central sobre la unión
    const ax = W * 0.31, ay = H * 0.08, aw = W * 0.29, ah = H * 0.86;
    s += `<clipPath id="pna"><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="${34 * m}"/></clipPath>`;
    if (c.photo) {
      const d = c.photoDim || { w: 4, h: 3 }, p = c.pos || { x: .5, y: .5, z: 1 };
      const k0 = Math.max(aw / d.w, ah / d.h) * p.z, dw = d.w * k0, dh = d.h * k0;
      s += `<g clip-path="url(#pna)" filter="url(#sh)"><image href="${c.photo}" x="${ax + (aw - dw) * p.x}" y="${ay + (ah - dh) * p.y}" width="${dw}" height="${dh}" preserveAspectRatio="none"/></g>`;
    } else s += `<rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="${34 * m}" fill="${lighten(b.primary, .8)}"/>` + T('Tu arte', ax + aw / 2, ay + ah / 2, { size: 50 * m, weight: 800, fill: darken(b.primary, .3), anchor: 'middle', opacity: .6 });
    // columna derecha: globo + texto + puntos
    const rx = W * 0.645, rw = W - rx - pad;
    const bt = String(k.note || '').split('\n').filter(Boolean);
    if (bt.length) {
      const bw = Math.min(rw * 0.62, 400 * m * 1.4), bh = H * 0.27, bx = rx + (rw - bw) * 0.2, by = H * 0.07;
      s += `<g data-blk="bubble"><path d="M${bx},${by} H${bx + bw} V${by + bh} H${bx + bw * 0.2} L${bx + bw * 0.08},${by + bh * 1.2} L${bx + bw * 0.1},${by + bh} H${bx} Z" fill="none" stroke="${b.accent}" stroke-width="${5 * m}" stroke-linejoin="round"/>`;
      const f = fit(bt.join('\n'), { maxW: bw - 40 * m, maxH: bh - 30 * m, max: 120 * m, min: 24, weight: 800, lh: 1, upper: true, font: CF });
      f.lines.forEach((l, i) => { s += T(l, bx + bw / 2, by + (bh - f.h) / 2 + f.size * 0.84 + i * f.size, { size: f.size, weight: 800, fill: i === f.lines.length - 1 ? b.accent : '#fff', anchor: 'middle', font: CF, extra: 'font-style="italic"' }); });
      s += '</g>';
    }
    let ty = H * (bt.length ? 0.4 : 0.1);
    if (k.body) { const bp = richPara(k.body, rx, ty, rw, H * 0.16, { max: 42 * m, min: 14, weight: 600, fill: '#fff', acc: b.accent }); s += bp.svg; ty += bp.h + 26 * m; }
    const pts = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 3);
    const rowH = Math.min((H * 0.95 - ty) / Math.max(pts.length, 1), H * 0.2);
    pts.forEach((p, i) => {
      const yy = ty + i * rowH, ic = 62 * m;
      s += `<g data-blk="p${i}"><circle cx="${rx + ic / 2}" cy="${yy + ic / 2 + 6 * m}" r="${ic / 2}" fill="none" stroke="${b.accent}" stroke-width="${3 * m}"/><g transform="translate(${rx + ic * 0.22} ${yy + ic * 0.22 + 6 * m}) scale(${(ic * 0.56) / 24})"><path d="${CHECK}" fill="none" stroke="${b.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      const bp = richPara(p, rx + ic + 20 * m, yy, rw - ic - 20 * m, rowH - 18 * m, { max: 36 * m, min: 12, weight: 500, fill: '#fff', acc: b.accent, lh: 1.2 });
      s += bp.svg + '</g>';
    });
    return doc(c, '', s);
  },
};
