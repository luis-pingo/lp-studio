// Alerta con ficha, comunicado en tarjeta, cartel de participantes y oferta de empleo.
import { doc, graphicBg, footer, CHECK } from '../engine/svg.js';
import { richPara, richParas, photoFrame, icon, cornerLogo } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const CF = 'Barlow Condensed';

export const alerta = {
  id: 'alerta', name: 'Alerta con ficha de datos', desc: 'Cabecera de alerta, foto y lista de datos (nombre, edad, señas, lugar) con línea de contacto.',
  render(c) {
    const { W, H, pad, bot, k, brand: b } = c; const m = Math.min(W, H) / 1080, dk = darken(b.primary, 0.5);
    let s = `<rect width="${W}" height="${H}" fill="#e9ebef"/><rect width="${W}" height="${H * 0.2}" fill="${b.accent === '#111315' ? b.primary : b.primary}"/>`;
    const ti = String(k.badge || '').split('\n').filter(Boolean);
    const tf = fit(ti.join('\n') || 'ALERTA', { maxW: W * 0.7, maxH: H * 0.16, max: 130 * m, min: 30, weight: 900, lh: 0.98, upper: true });
    tf.lines.forEach((l, i) => { s += T(l, W / 2 + 40 * m, H * 0.02 + tf.size * 0.86 + i * tf.size, { size: tf.size, weight: 900, fill: textOn(b.primary), anchor: 'middle' }); });
    s += icon('warn', W / 2 - tf.w / 2 - 20 * m, H * 0.1, 110 * m, { color: textOn(b.primary), sw: 1.4 });
    const py = H * 0.215, ph = bot - py - pad * 0.3, pw = W * 0.5;
    s += photoFrame(c, c.photo || '', 0, py, pw, ph, { r: 0, stroke: 'none', sw: 0, label: 'Foto' });
    if (c.photo) { /* la foto ya está recortada por photoFrame */ }
    const rx = pw + pad * 0.7, rw = W - rx - pad * 0.6;
    const nf = fit(k.title, { maxW: rw, maxH: H * 0.12, max: 56 * m, min: 18, weight: 900, lh: 1.05, upper: true });
    nf.lines.forEach((l, i) => { s += T(l, rx + rw / 2, py + pad * 0.5 + nf.size * 0.84 + i * nf.size * nf.lh, { size: nf.size, weight: 900, fill: b.primary, anchor: 'middle' }); });
    const body = richParas(k.body, rx, py + pad * 0.7 + nf.h, rw, ph - nf.h - pad * 2.7, { max: 30 * m, min: 11, weight: 500, fill: '#111', acc: '#111', lh: 1.35, gap: 0.5, anchor: 'middle' });
    s += body.svg;
    if (k.note) { const f = fit(k.note, { maxW: rw, maxH: pad * 1.5, max: 26 * m, min: 11, weight: 700, lh: 1.1 }); f.lines.forEach((l, i) => { s += T(l, rx + rw / 2, bot - pad * 1.1 + f.size * 0.8 + i * f.size * 1.1, { size: f.size, weight: 700, fill: dk, anchor: 'middle' }); }); }
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};

export const tarjetaComunicado = {
  id: 'tarjetaComunicado', name: 'Comunicado en tarjeta blanca', desc: 'Fondo de color con tarjeta blanca redondeada, título en cursiva y megáfono.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080;
    let s = `<rect width="${W}" height="${H}" fill="${b.primary}"/>`;
    for (let i = 0; i < 5; i++) s += T((k.badge || 'Comunicado'), W * 0.3, H * (0.1 + i * 0.22), { size: 220 * m, weight: 900, fill: 'none', extra: `stroke="#fff" stroke-opacity=".16" stroke-width="3" font-style="italic" transform="rotate(-6 ${W / 2} ${H / 2})"` });
    const cx = pad * 1.4, cy = H * 0.13, cw = W - pad * 2.8, ch = H * 0.74;
    s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${50 * m}" fill="#fff" filter="url(#sh)"/>`;
    s += icon('megaphone', cx + 30 * m, cy - 10 * m, 190 * m, { color: '#9aa0a8', sw: 1.2 });
    const tf = fit(k.badge || 'Comunicado', { maxW: cw * 0.7, maxH: H * 0.1, max: 90 * m, min: 24, weight: 900, lh: 1 });
    s += T(k.badge || 'Comunicado', W / 2, cy + pad * 1.3 + tf.size * 0.8, { size: tf.size, weight: 900, fill: b.primary, anchor: 'middle', extra: 'font-style="italic"' });
    let y = cy + pad * 1.6 + tf.size;
    if (k.title) { const f = fit(k.title, { maxW: cw - pad * 2, maxH: H * 0.05, max: 34 * m, min: 12, weight: 500, lh: 1.2 }); s += T(k.title, cx + pad, y + f.size * 0.9, { size: f.size, weight: 500, fill: '#333' }); y += f.size * 1.8; }
    const bp = richParas(k.body, cx + pad, y, cw - pad * 2, cy + ch - y - pad * 1.5, { max: 32 * m, min: 11, weight: 500, fill: '#333', acc: b.primary, lh: 1.35, gap: 0.6 });
    s += bp.svg;
    if (k.note) { const f = fit(k.note, { maxW: cw * 0.6, maxH: pad, max: 28 * m, min: 12, weight: 800, lh: 1 }); s += T(k.note, cx + cw - pad, cy + ch - pad * 0.5, { size: f.size, weight: 800, fill: b.primary, anchor: 'end' }); }
    // esquina de marca
    const bw = W * 0.45, bh = H * 0.1;
    s += `<path d="M${W - bw},${H} Q${W - bw + 20},${H - bh} ${W - bw + 80},${H - bh + 10} H${W} V${H} Z" fill="#fff"/>`;
    s += T(b.name || '', W - pad, H - bh * 0.35, { size: bh * 0.42, weight: 900, fill: b.primary, anchor: 'end' });
    return doc(c, '', s);
  },
};

export const participantes = {
  id: 'participantes', name: 'Cartel de participantes (cuadrícula)', desc: 'Título, cuadrícula de hasta 16 fotos con nombre, final y lugar/fecha.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080;
    let s = graphicBg('malla', 0, 0, W, H, b);
    const px = W * 0.1, py = H * 0.15, pw = W * 0.8, ph = H * 0.69;
    s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="${b.accent}"/>`;
    const tf = fit(k.title || (b.name || ''), { maxW: W * 0.6, maxH: H * 0.12, max: 90 * m, min: 20, weight: 900, lh: 1, upper: true });
    tf.lines.forEach((l, i) => { s += T(l, W / 2, H * 0.03 + tf.size * 0.85 + i * tf.size, { size: tf.size, weight: 900, fill: '#fff', anchor: 'middle', extra: 'filter="url(#shs)"' }); });
    const names = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 16), n = Math.max(names.length, 4), cols = n <= 4 ? 2 : n <= 9 ? 3 : 4, rows = Math.ceil(n / cols);
    const gap = 16 * m, g0 = 28 * m, cw = (pw - g0 * 2 - gap * (cols - 1)) / cols, chh = (ph * 0.8 - g0 - gap * (rows - 1)) / rows, ph2 = (c.photos || []).filter(Boolean);
    names.forEach((nm, i) => { const x = px + g0 + (i % cols) * (cw + gap), y = py + g0 + Math.floor(i / cols) * (chh + gap); s += `<g data-blk="p${i}">` + photoFrame(c, ph2[i] || '', x, y, cw, chh, { r: 0, stroke: 'none', sw: 0 }) + `<path d="M${x},${y + chh} V${y + chh - 30 * m} H${x + Math.max(cw * 0.7, measure(nm.toUpperCase(), 20 * m, 900) + 30 * m)} L${x + Math.max(cw * 0.7, measure(nm.toUpperCase(), 20 * m, 900) + 30 * m) - 14 * m},${y + chh} Z" fill="${darken(b.primary, 0.2)}"/>` + T(nm.toUpperCase(), x + 12 * m, y + chh - 8 * m, { size: 18 * m, weight: 800, fill: '#fff' }) + '</g>'; });
    if (k.badge) { const bw = pw * 0.6, bh = 44 * m, by = py + ph * 0.84; s += `<rect x="${W / 2 - bw / 2}" y="${by}" width="${bw}" height="${bh}" fill="${b.primary}" transform="rotate(-1 ${W / 2} ${by})"/>` + T(k.badge.toUpperCase(), W / 2, by + bh * 0.7, { size: bh * 0.6, weight: 900, fill: textOn(b.primary), anchor: 'middle' }); }
    const lf = fit(k.note || '', { maxW: W * 0.4, maxH: H * 0.1, max: 120 * m, min: 24, weight: 900, lh: 1, upper: true });
    if (k.note) s += T(k.note.toUpperCase(), px + pad * 0.3, H * 0.955, { size: lf.size, weight: 900, fill: b.accent, extra: 'filter="url(#shs)"' });
    if (k.big) { const f = fit(k.big.toUpperCase(), { maxW: W * 0.4, maxH: H * 0.05, max: 34 * m, min: 12, weight: 800, lh: 1 }); s += T(k.big.toUpperCase(), W - px - pad * 0.3, H * 0.915, { size: f.size, weight: 800, fill: '#fff', anchor: 'end' }); }
    if (k.body) { const f = fit(k.body.toUpperCase(), { maxW: W * 0.4, maxH: H * 0.05, max: 22 * m, min: 10, weight: 800, lh: 1 }); s += T(k.body.toUpperCase(), W - px - pad * 0.3, H * 0.96, { size: f.size, weight: 800, fill: '#fff', anchor: 'end' }); }
    return doc(c, '', s);
  },
};

export const empleo = {
  id: 'empleo', name: 'Oferta de empleo / vacante', desc: 'Titular "buscamos tu talento", puesto en caja, funciones con viñetas, foto y barra para postular.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080, dk = darken(b.primary, 0.55);
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><polygon points="0,0 ${W * 0.2},0 0,${H * 0.1}" fill="${lighten(b.accent, 0.4)}"/>`;
    // foto derecha con corte diagonal
    const px = W * 0.58;
    s += `<clipPath id="emp"><polygon points="${px + W * 0.08},${H * 0.12} ${W},${H * 0.1} ${W},${H * 0.78} ${px - W * 0.02},${H * 0.78}"/></clipPath>`;
    if (c.photo) { const d = c.photoDim || { w: 4, h: 3 }, p = c.pos || { x: .5, y: .5, z: 1 }, aw = W - px + W * 0.1, ah = H * 0.7, k0 = Math.max(aw / d.w, ah / d.h) * p.z, dw = d.w * k0, dh = d.h * k0; s += `<g clip-path="url(#emp)"><image href="${c.photo}" x="${px - W * 0.02 + (aw - dw) * p.x}" y="${H * 0.1 + (ah - dh) * p.y}" width="${dw}" height="${dh}" preserveAspectRatio="none"/></g>`; } else s += `<g clip-path="url(#emp)"><rect x="${px - W * 0.02}" y="${H * 0.1}" width="${W}" height="${H * 0.7}" fill="${lighten(b.primary, 0.75)}"/></g>`;
    s += `<polygon points="${px + W * 0.08},${H * 0.12} ${px + W * 0.08 + 14 * m},${H * 0.12} ${px - W * 0.02 + 14 * m},${H * 0.78} ${px - W * 0.02},${H * 0.78}" fill="${b.accent}"/>`;
    // titular
    const ls = String(k.title || '').split('\n').filter(Boolean);
    let y = H * 0.05;
    ls.forEach((l, i) => { const f = fit(l.toUpperCase(), { maxW: W * 0.55, maxH: H * 0.1, max: 120 * m, min: 24, weight: 800, lh: 1, font: CF }); s += T(l.toUpperCase(), pad, y + f.size * 0.84, { size: f.size, weight: 800, fill: i === ls.length - 1 ? b.accent : dk, font: CF }); y += f.size * 0.92; });
    // puesto
    const by = y + pad * 0.5, bh = H * 0.12;
    s += `<rect x="${pad * 0.5}" y="${by}" width="${W * 0.62}" height="${bh}" rx="${40 * m}" fill="${dk}"/><rect x="${pad}" y="${by + bh - 14 * m}" width="${W * 0.5}" height="5" fill="${b.accent}"/>`;
    const pf = fit(k.badge || '', { maxW: W * 0.55, maxH: bh * 0.7, max: 56 * m, min: 16, weight: 800, lh: 1.05, upper: true });
    pf.lines.forEach((l, i) => { s += T(l, pad * 1.2, by + (bh - pf.h) / 2 + pf.size * 0.84 + i * pf.size * pf.lh, { size: pf.size, weight: 800, fill: '#fff' }); });
    // funciones
    let yy = by + bh + pad * 0.8;
    s += `<circle cx="${pad * 1.1}" cy="${yy + 30 * m}" r="${40 * m}" fill="${dk}"/>` + icon('check', pad * 1.1, yy + 30 * m, 40 * m, { color: '#fff', sw: 2 });
    if (k.body) s += T(k.body, pad * 2.2, yy + 30 * m, { size: 40 * m, weight: 800, fill: dk });
    const pts = (k.points || []).map((p) => String(p).trim()).filter(Boolean);
    const rp = richPara(pts.map((p) => '• ' + p).join('\n'), pad * 2.4, yy + 55 * m, W * 0.5, H * 0.78 - yy - 60 * m, { max: 30 * m, min: 11, weight: 500, fill: dk, acc: b.accent, lh: 1.25 });
    s += rp.svg;
    if (k.note) { const f = fit(k.note, { maxW: W * 0.5, maxH: H * 0.05, max: 28 * m, min: 12, weight: 800, lh: 1.1 }); s += `<rect x="${pad * 0.5}" y="${H * 0.78 + 14 * m}" width="${W * 0.62}" height="${H * 0.065}" rx="${30 * m}" fill="${lighten(b.accent, 0.8)}"/>`; f.lines.forEach((l, i) => { s += T(l, pad, H * 0.78 + 14 * m + H * 0.0325 - f.h / 2 + f.size * 0.84 + i * f.size * 1.1, { size: f.size, weight: 800, fill: dk, extra: 'font-style="italic"' }); }); }
    // barra inferior
    const bb = H * 0.14;
    s += `<rect x="0" y="${H - bb}" width="${W}" height="${bb}" fill="${dk}"/>`;
    if (k.big) { const f = fit(k.big.toUpperCase(), { maxW: W * 0.3, maxH: bb * 0.4, max: 38 * m, min: 12, weight: 900, lh: 1 }); s += `<rect x="${pad}" y="${H - bb + bb * 0.3}" width="${f.w + 60 * m}" height="${bb * 0.4}" rx="${bb * 0.2}" fill="${b.accent}"/>` + T(k.big.toUpperCase(), pad + (f.w + 60 * m) / 2, H - bb + bb * 0.3 + bb * 0.4 * 0.68, { size: f.size, weight: 900, fill: textOn(b.accent), anchor: 'middle' }); }
    const ph1 = (b.phone1 || '').trim();
    if (ph1) { s += T('Consultas al WhatsApp:', W * 0.55, H - bb + bb * 0.38, { size: 24 * m, weight: 500, fill: '#fff' }) + T(ph1, W * 0.55, H - bb + bb * 0.78, { size: 52 * m, weight: 900, fill: '#fff' }); }
    return doc(c, '', s);
  },
};
