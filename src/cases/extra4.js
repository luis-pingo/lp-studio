// Requisitos con libreta, horario por días, caja de texto sobre foto, niveles (concurso) e infografía de dato.
import { doc, scene, graphicBg, CHECK } from '../engine/svg.js';
import { richPara, richParas, photoFrame, icon, cornerLogo } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const gold = '#f5b800';
const rough = (x0, x1, y, amp, n = 28, seed = 5) => { let s = seed, p = ''; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i <= n; i++) p += `${i ? 'L' : 'M'}${(x0 + ((x1 - x0) * i) / n).toFixed(1)},${(y + (r() - 0.5) * amp).toFixed(1)} `; return p; };

export const requisitos = {
  id: 'requisitos', name: 'Requisitos en libreta + oferta + enlace', desc: 'Papel rasgado, libreta con lista de requisitos, caja "te ofrecemos" y barra con enlace.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080, dk = darken(b.primary, 0.35), split = H * 0.6;
    let s = `<rect width="${W}" height="${H}" fill="#f2f2f0"/><path d="${rough(0, W, split, 26)} L${W},${H} L0,${H} Z" fill="${b.primary}"/>`;
    // logo
    s += '<g data-blk="logo">' + (b.logo ? `<image href="${b.logo}" x="${W - pad - 160 * m}" y="${pad * 0.6}" width="${160 * m}" height="${110 * m}" preserveAspectRatio="xMaxYMid meet"/>` : T(b.name || '', W - pad, pad * 1.4, { size: 56 * m, weight: 900, fill: b.primary, anchor: 'end' })) + '</g>';
    // libreta
    const nx = W * 0.2, ny = H * 0.2, nw = W * 0.6, nh = H * 0.4;
    s += `<rect x="${nx}" y="${ny}" width="${nw}" height="${nh}" rx="${28 * m}" fill="#fff" filter="url(#sh)"/>`;
    for (let i = 0; i < 10; i++) s += `<circle cx="${nx + nw * (0.07 + i * 0.095)}" cy="${ny + 18 * m}" r="${8 * m}" fill="#d7d9de"/>`;
    for (let y = ny + 90 * m; y < ny + nh - 24 * m; y += 30 * m) s += `<rect x="${nx + 10}" y="${y}" width="${nw - 20}" height="1.5" fill="#cfe0f5"/>`;
    if (k.badge) { const fs = 50 * m, tw = measure(k.badge.toUpperCase(), fs, 900) + fs * 2; s += `<g data-blk="badge"><rect x="${nx - 60 * m}" y="${ny + 46 * m}" width="${tw}" height="${fs * 1.9}" fill="${b.primary}" transform="rotate(-2 ${nx} ${ny})"/>` + T(k.badge.toUpperCase(), nx - 60 * m + fs, ny + 46 * m + fs * 1.35, { size: fs, weight: 900, fill: textOn(b.primary), extra: `font-style="italic" transform="rotate(-2 ${nx} ${ny})"` }) + '</g>'; }
    const items = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 5), ly = ny + 172 * m, rowH = (nh - 190 * m) / Math.max(items.length, 1);
    items.forEach((p, i) => { const yy = ly + i * rowH; s += `<g data-blk="p${i}">` + icon('check', nx + 50 * m, yy + 24 * m, 40 * m, { color: gold, sw: 3.2 }) + richPara(p, nx + 90 * m, yy, nw - 130 * m, rowH - 6 * m, { max: 30 * m, min: 11, weight: 600, fill: dk, acc: b.accent, lh: 1.12 }).svg + '</g>'; });
    // te ofrecemos
    const offers = String(k.note || '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 4), ox = W * 0.17, oy = H * 0.73, ow = W * 0.66, oh = H * 0.13, names = ['id', 'mountain', 'calendar', 'check'];
    s += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="#fff" filter="url(#shs)"/><rect x="${ox + 20 * m}" y="${oy - 26 * m}" width="${260 * m}" height="${44 * m}" fill="#fff" transform="rotate(-2 ${ox} ${oy})"/>` + T(k.body || 'Te ofrecemos', ox + 36 * m, oy + 6 * m, { size: 30 * m, weight: 900, fill: b.primary, extra: `font-style="italic" transform="rotate(-2 ${ox} ${oy})"` });
    const cw = ow / Math.max(offers.length, 1);
    offers.forEach((t, i) => { const cx = ox + cw * (i + 0.5); s += `<g data-blk="note">` + icon(names[i % 4], cx, oy + oh * 0.3, 54 * m, { color: b.primary, sw: 1.5 }); const f = fit(t, { maxW: cw - 20 * m, maxH: oh * 0.4, max: 24 * m, min: 10, weight: 800, lh: 1.05 }); f.lines.forEach((l, j) => { s += T(l, cx, oy + oh * 0.6 + f.size * 0.9 + j * f.size * f.lh, { size: f.size, weight: 800, fill: b.primary, anchor: 'middle' }); }); s += '</g>'; });
    // barra de enlace
    const by = H * 0.9, bh = H * 0.075, bx = pad * 0.9, bw = W - pad * 1.8, lw = bw * 0.42;
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${22 * m}" fill="${b.accent}" filter="url(#sh)"/><path d="M${bx},${by} H${bx + lw} V${by + bh} H${bx} Z" fill="${dk}"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${22 * m}" fill="none"/>`;
    const tf = fit(String(k.title || 'Postula aquí'), { maxW: lw - 40 * m, maxH: bh * 0.7, max: 30 * m, min: 10, weight: 700, lh: 1.05 }); tf.lines.forEach((l, i) => { s += T(l, bx + 24 * m, by + (bh - tf.h) / 2 + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: i ? 800 : 600, fill: '#fff', extra: i ? 'font-style="italic"' : '' }); });
    if (k.big) { const f = fit(k.big, { maxW: bw - lw - 40 * m, maxH: bh * 0.5, max: 38 * m, min: 10, weight: 700, lh: 1 }); s += T(k.big, bx + lw + (bw - lw) / 2, by + bh * 0.66, { size: f.size, weight: 700, fill: dk, anchor: 'middle' }); }
    return doc(c, '', s);
  },
};

export const horario = {
  id: 'horario', name: 'Programa por días (horario)', desc: 'Título, filas con día + actividad + hora y un icono redondo, lugar y transmisión.',
  render(c) {
    const { W, H, pad, bot, k, brand: b } = c; const m = Math.min(W, H) / 1080, dk = darken(b.primary, 0.55);
    let s = `<linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${lighten(b.accent, 0.7)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#hg)"/>`;
    const tf = fit(k.title || '', { maxW: W - pad * 2, maxH: H * 0.12, max: 66 * m, min: 18, weight: 800, lh: 1.05 });
    tf.lines.forEach((l, i) => { s += T(l, W / 2, pad * 0.9 + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: i === 0 ? 800 : 500, fill: dk, anchor: 'middle' }); });
    let y = pad * 0.9 + tf.h + pad * 0.4;
    if (k.big) { const f = fit(k.big.toUpperCase(), { maxW: W * 0.6, maxH: H * 0.12, max: 120 * m, min: 24, weight: 900, lh: 1 }); s += T(k.big.toUpperCase(), W / 2, y + f.size * 0.84, { size: f.size, weight: 900, fill: b.primary, anchor: 'middle', extra: 'filter="url(#shs)"' }); y += f.size * 1.05; }
    if (k.body) { const rp = richPara(k.body, pad * 1.4, y, W - pad * 2.8, H * 0.14, { max: 34 * m, min: 12, weight: 500, fill: '#444', acc: dk, accWeight: 800, anchor: 'middle', lh: 1.25 }); s += rp.svg; y += rp.h + pad * 0.5; }
    const rows = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 5), names = ['calendar', 'clock', 'pin', 'flame', 'check'];
    const area = Math.min(bot - y - H * 0.16, H * 0.5), rh = area / Math.max(rows.length, 1) - 10 * m, rx0 = W * 0.38, rw = W - rx0 - pad;
    rows.forEach((r, i) => {
      const [day, what, hour] = r.split('|').map((x) => x.trim()), yy = y + i * (rh + 10 * m);
      s += `<g data-blk="p${i}">` + T(day || '', rx0 - 24 * m, yy + rh * 0.62, { size: Math.min(rh * 0.38, 46 * m), weight: 800, fill: dk, anchor: 'end' });
      s += `<rect x="${rx0}" y="${yy}" width="${rw}" height="${rh}" rx="${22 * m}" fill="#fff" filter="url(#shs)"/>`;
      const f = fit(what || '', { maxW: rw - rh * 1.4, maxH: rh * 0.5, max: 32 * m, min: 10, weight: 700, lh: 1.05 }); f.lines.forEach((l, j) => { s += T(l, rx0 + 22 * m, yy + rh * 0.18 + f.size * 0.9 + j * f.size * f.lh, { size: f.size, weight: 700, fill: dk }); });
      if (hour) s += T(hour, rx0 + 22 * m, yy + rh - rh * 0.14, { size: Math.min(rh * 0.24, 28 * m), weight: 500, fill: '#555' });
      s += `<circle cx="${rx0 + rw - rh * 0.55}" cy="${yy + rh / 2}" r="${rh * 0.38}" fill="${b.primary}"/>` + icon(names[i % names.length], rx0 + rw - rh * 0.55, yy + rh / 2, rh * 0.4, { color: textOn(b.primary), sw: 1.8 }) + '</g>';
    });
    const place = String(k.note || '').split('\n').filter(Boolean);
    place.slice(0, 2).forEach((t, i) => { const yy = bot - H * 0.13 + i * 62 * m; s += `<g data-blk="note">` + icon(i ? 'check' : 'pin', rx0 + 22 * m, yy + 20 * m, 44 * m, { color: b.primary, sw: 2 }) + T(t, rx0 + 70 * m, yy + 30 * m, { size: 32 * m, weight: 600, fill: dk }) + '</g>'; });
    return doc(c, '', s + (c.photo ? '' : ''));
  },
};

export const cajaTexto = {
  id: 'cajaTexto', name: 'Caja de texto sobre foto (justificado)', desc: 'Foto a sangre con caja blanca translúcida, texto en mayúsculas justificado y sello inferior.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080;
    let s = scene(c, 0, 0, W, H) + `<linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient><rect width="${W}" height="${H}" fill="url(#cb)"/>`;
    const bx = pad * 0.8, bw = W - pad * 1.6, bh = H * 0.34, by = H - bh - H * 0.1;
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#fff" opacity=".9"/>`;
    const rp = richPara(String(k.body || '').toUpperCase(), bx + pad * 0.7, by + pad * 0.6, bw - pad * 1.4, bh - pad * 2.6, { max: 44 * m, min: 12, weight: 600, fill: '#111', acc: b.primary, accWeight: 800, lh: 1.25, justify: true });
    s += rp.svg;
    // sello
    s += `<rect x="${W / 2 - 40 * m}" y="${by + bh - pad * 1.5}" width="${80 * m}" height="${60 * m}" rx="${12 * m}" fill="${b.primary}"/><rect x="${W / 2 - 18 * m}" y="${by + bh - pad * 1.5}" width="${36 * m}" height="${60 * m}" fill="#fff"/>`;
    if (k.note) s += T(k.note.toUpperCase(), W / 2, H - H * 0.03, { size: 54 * m, weight: 900, fill: '#e8e8e8', anchor: 'middle', opacity: 0.92 });
    return doc(c, '', s);
  },
};

export const niveles = {
  id: 'niveles', name: 'Niveles de premio / concurso', desc: 'Fondo oscuro, etiqueta espaciada, título y tarjetas translúcidas con cifra grande.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080;
    let s = scene(c, 0, 0, W, H, { tint: 0.35 }) + `<rect width="${W}" height="${H}" fill="${darken(b.primary, 0.6)}" opacity=".55"/>`;
    if (k.badge) { const fs = 44 * m, tw = measure(k.badge.toUpperCase(), fs, 800) + fs * k.badge.length * 0.55 + fs * 2; s += `<g data-blk="badge"><rect x="${W / 2 - tw / 2}" y="${H * 0.08}" width="${tw}" height="${fs * 2.2}" fill="${b.primary}" fill-opacity=".5" stroke="${lighten(b.primary, 0.7)}" stroke-width="2"/>` + T(k.badge.toUpperCase().split('').join(' '), W / 2, H * 0.08 + fs * 1.5, { size: fs, weight: 800, fill: '#fff', anchor: 'middle', ls: 6 * m }) + '</g>'; }
    const tf = fit(k.title || '', { maxW: W * 0.86, maxH: H * 0.1, max: 100 * m, min: 24, weight: 700, lh: 1 });
    tf.lines.forEach((l, i) => { s += T(l, W / 2, H * 0.2 + tf.size * 0.84 + i * tf.size, { size: tf.size, weight: 700, fill: '#fff', anchor: 'middle' }); });
    const cards = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 4), cx = W * 0.36, cw = W - cx - pad * 1.1, top = H * 0.36, ch = (H * 0.5 - 8 * m * (cards.length - 1)) / Math.max(cards.length, 1);
    cards.forEach((p, i) => {
      const [intro, big, unit] = p.split('|').map((x) => x.trim()), y = top + i * (ch + 8 * m), mid = i === 1;
      s += `<g data-blk="p${i}"><rect x="${cx}" y="${y}" width="${cw}" height="${ch}" fill="${mid ? darken(b.primary, 0.2) : '#fff'}" fill-opacity="${mid ? 0.7 : 0.1}" stroke="${lighten(b.primary, 0.75)}" stroke-opacity=".6" stroke-width="2"/>`;
      const f = fit(intro || '', { maxW: cw - 60 * m, maxH: ch * 0.36, max: 32 * m, min: 10, weight: 500, lh: 1.12 }); f.lines.forEach((l, j) => { s += T(l, cx + cw / 2, y + ch * 0.1 + f.size * 0.9 + j * f.size * f.lh, { size: f.size, weight: 500, fill: '#fff', anchor: 'middle' }); });
      const bs = Math.min(ch * 0.4, mid ? 110 * m : 78 * m), full = (big || '') + ' ' + (unit || ''), tw = measure(big || '', bs, 800) + 18 * m + measure(unit || '', bs * 0.6, 700), sx = cx + cw / 2 - tw / 2, by = y + ch - ch * 0.14;
      s += T(big || '', sx, by, { size: bs, weight: 800, fill: '#fff' }) + T(unit || '', sx + measure(big || '', bs, 800) + 18 * m, by, { size: bs * 0.6, weight: 700, fill: '#fff' }) + '</g>';
    });
    const ph = (c.photos || []).filter(Boolean)[0];
    if (ph) s += `<image href="${ph}" x="${pad * 0.6}" y="${H * 0.58}" width="${W * 0.32}" height="${H * 0.3}" preserveAspectRatio="xMidYMax meet"/>`;
    if (k.note) { const f = fit(k.note, { maxW: W * 0.86, maxH: H * 0.07, max: 26 * m, min: 10, weight: 500, lh: 1.25 }); f.lines.forEach((l, i) => { s += T(l, W / 2, H - pad * 1.1 + i * f.size * f.lh, { size: f.size, weight: 500, fill: '#e9eef2', anchor: 'middle', opacity: 0.85 }); }); }
    return doc(c, '', s);
  },
};

export const infografia = {
  id: 'infografia', name: 'Infografía de dato con ilustración', desc: 'Fondo claro con formas decorativas, titular, tarjeta con cifra y texto de cierre.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080, dk = '#3a3a3d';
    let s = `<linearGradient id="ig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1f1f1"/></linearGradient><rect width="${W}" height="${H}" fill="url(#ig)"/>`;
    [[0.05, 0.06, 0.16, 0.8], [0.14, 0.02, 0.1, 0.4], [0.02, 0.2, 0.09, 0.6], [0.2, 0.15, 0.07, 1]].forEach(([fx, fy, fs, op], i) => { const x = W * fx, y = H * fy, r = Math.min(W, H) * fs; s += `<rect x="${x}" y="${y}" width="${r}" height="${r}" rx="${r * 0.28}" fill="${i === 3 ? b.accent : lighten(b.accent, 0.78)}" opacity="${op}" transform="rotate(${i * 12 - 10} ${x + r / 2} ${y + r / 2})"/>`; });
    const tf = fit(k.title || '', { maxW: W * 0.7, maxH: H * 0.22, max: 78 * m, min: 18, weight: 800, lh: 1.1 });
    tf.lines.forEach((l, i) => { s += T(l, W * 0.3 + pad * 0.1, H * 0.12 + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: b.primary }); });
    const cx = W * 0.36, cy = H * 0.31, cw = W * 0.58, ch = H * 0.2;
    s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${26 * m}" fill="${lighten(b.accent, 0.85)}" filter="url(#shs)"/><rect x="${cx + cw * 0.04}" y="${cy + ch * 0.12}" width="3" height="${ch * 0.76}" fill="${b.accent}"/>`;
    const rp = richPara(`**${k.big || ''}** ${k.body || ''}`, cx + cw * 0.08, cy + ch * 0.1, cw * 0.86, ch * 0.8, { max: 34 * m, min: 11, weight: 500, fill: dk, acc: b.primary, accWeight: 800, lh: 1.2 });
    s += rp.svg;
    if (k.note) { const f = fit(k.note, { maxW: W * 0.5, maxH: H * 0.06, max: 22 * m, min: 10, weight: 500, lh: 1.2 }); f.lines.forEach((l, i) => { s += T(l, cx - 10 * m, cy + ch + 40 * m + i * f.size * f.lh, { size: f.size, weight: 500, fill: '#666' }); }); }
    const ls2 = String(k.points && k.points[0] ? k.points[0] : '').trim();
    if (ls2) { const rp2 = richPara(ls2, W * 0.58 - pad, H * 0.6, W * 0.4, H * 0.2, { max: 44 * m, min: 14, weight: 500, fill: dk, acc: b.accent, accWeight: 800, lh: 1.25 }); s += rp2.svg; }
    // ilustración / foto
    if (c.photo) { const d = c.photoDim || { w: 4, h: 3 }, p = c.pos || { x: .5, y: .5, z: 1 }, aw = W * 0.55, ah = H * 0.5, ax = 0, ay = H - ah, k0 = Math.min(aw / d.w, ah / d.h) * p.z; s += `<clipPath id="ig1"><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}"/></clipPath><g clip-path="url(#ig1)"><image href="${c.photo}" x="${ax + (aw - d.w * k0) * p.x}" y="${ay + (ah - d.h * k0) * p.y}" width="${d.w * k0}" height="${d.h * k0}" preserveAspectRatio="none"/></g>`; }
    s += `<path d="M${W * 0.68},${H} Q${W * 0.8},${H * 0.82} ${W},${H * 0.78} V${H} Z" fill="${b.primary}"/>`;
    return doc(c, '', s + cornerLogo(c));
  },
};
