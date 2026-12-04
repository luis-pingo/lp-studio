// Familia "afiches de presentaciones" (referencias P14–P25): presentación con grupo recortado y lista de próximas fechas.
import { doc } from '../engine/svg.js';
import { richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';
const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-opacity=".6" stroke-dasharray="14 10" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.min(w, h) * 0.07, weight: 700, fill: col, anchor: 'middle', opacity: 0.85 });
const social = (cx, y, r, col) => ['f', 'i', 'w', 't', 'y'].map((_, i) => `<circle cx="${cx - 2 * r * 2.4 + i * r * 2.4}" cy="${y}" r="${r}" fill="${col}"/>`).join('');

/** Logo de la banda: imagen subida o rótulo tipográfico rojo con borde blanco. */
function bandLogo(c, x, y, w, h, label) {
  const img = at(c, 1), m = c.W / 1080, k = c.k;
  if (img) return `<g data-blk="subphoto_1"><image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/></g>`;
  const ls = label != null ? [label] : String(k.title || '').split('\n').filter(Boolean), f = fit(ls[0] || '', { maxW: w, maxH: h * 0.62, max: 190 * m, min: 30, weight: 900, lh: 1 });
  let s = `<g data-blk="title">` + T(ls[0] || '', x + w / 2, y + f.size * 0.82, { size: f.size, weight: 900, fill: '#e8232a', anchor: 'middle', extra: `font-style="italic" stroke="#fff" stroke-width="${f.size * 0.09}" paint-order="stroke" stroke-linejoin="round" filter="url(#shs)"` });
  if (ls[1]) s += T(ls[1], x + w * 0.76, y + f.size * 1.18, { size: f.size * 0.33, weight: 800, fill: '#5a5a5a', anchor: 'middle', font: PF, extra: 'font-style="italic"' });
  return s + '</g>';
}

/* ───────────── Presentación (P15, P16, P20, P21, P24) ───────────── */
export const presentacion = {
  id: 'presentacion', name: 'Afiche de presentación (grupo + ciudad)', desc: 'Grupo recortado, logo de la banda, fecha, ciudad grande y lugar. Tema claro (fecha abajo) u oscuro (fecha arriba).',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, light = c.bg === 'claro', ac = b.accent;
    const baseTop = light ? lighten(b.primary, 0.1) : darken(b.primary, 0.1), baseBot = light ? lighten(b.primary, 0.75) : darken(b.primary, 0.55), base = baseBot;
    let s = `<linearGradient id="pgx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${baseTop}"/><stop offset=".75" stop-color="${light ? lighten(b.primary, 0.5) : darken(b.primary, 0.3)}"/><stop offset="1" stop-color="${baseBot}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#pgx)"/>`;
    if (c.photo) s += `<g filter="url(#bl)" opacity="${light ? 0.55 : 0.8}"><image href="${c.photo}" x="0" y="0" width="${W}" height="${H * 0.7}" preserveAspectRatio="xMidYMid slice"/></g>`;
    else s += `<radialGradient id="pgy" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${light ? '#fff' : ac}" stop-opacity="${light ? 0.7 : 0.55}"/><stop offset="1" stop-color="${light ? '#fff' : ac}" stop-opacity="0"/></radialGradient><ellipse cx="${W / 2}" cy="${H * 0.3}" rx="${W * 0.6}" ry="${H * 0.28}" fill="url(#pgy)"/>`;
    // hashtag y sello superior
    const hs = String(k.sideText || '').split('\n');
    if (hs[0]) s += `<g data-blk="sideText">` + T(hs[0], 62 * m, H * 0.067, { size: 26 * m, weight: 900, fill: light ? '#fff' : '#fff', extra: 'filter="url(#shs)"' }) + (hs[1] ? T(hs[1], 62 * m, H * 0.067 + 24 * m, { size: 20 * m, weight: 500, fill: '#fff' }) : '') + '</g>';
    const seal = at(c, 2);
    s += '<g data-blk="subphoto_2">' + (seal ? `<image href="${seal}" x="${W - 190 * m}" y="${H * 0.045}" width="${130 * m}" height="${70 * m}" preserveAspectRatio="xMaxYMid meet"/>` : T('55', W - 70 * m, H * 0.085, { size: 70 * m, weight: 900, fill: '#fff', anchor: 'end', extra: 'font-style="italic" opacity=".95"' })) + '</g>';
    // grupo recortado
    const grp = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (grp ? `<image href="${grp}" x="${W * 0.02}" y="${H * 0.11}" width="${W * 0.96}" height="${H * 0.6}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del grupo (PNG sin fondo)', W * 0.12, H * 0.2, W * 0.76, H * 0.4)) + '</g>';
    // difuminado del grupo hacia el fondo
    s += `<linearGradient id="pgz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${base}" stop-opacity="0"/><stop offset="1" stop-color="${base}"/></linearGradient><rect x="0" y="${H * (light ? 0.58 : 0.62)}" width="${W}" height="${H * (light ? 0.17 : 0.13)}" fill="url(#pgz)"/><rect x="0" y="${H * (light ? 0.75 : 0.75)}" width="${W}" height="${H * 0.25}" fill="${base}"/>`;
    // logo de la banda
    s += bandLogo(c, W * 0.2, H * (light ? 0.5 : 0.585), W * 0.6, H * 0.17);
    const txt = light ? ac : '#fff', big = String(k.big || '').toUpperCase();
    const venue = (k.points || []).map((p) => String(p).trim()).filter(Boolean);
    if (light) {
      // fecha en caja inferior
      const cw = W * 0.42, cx = W / 2 - cw / 2, cy = H * 0.665, ch = H * 0.075;
      s += `<g data-blk="badge"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${20 * m}" fill="${ac}"/>`;
      const df = fit(String(k.badge || '').toUpperCase(), { maxW: cw - 40 * m, maxH: ch * 0.5, max: 64 * m, min: 16, weight: 900, lh: 1 });
      s += T(String(k.badge || '').toUpperCase(), W / 2, cy + ch * 0.46, { size: df.size, weight: 900, fill: '#fff', anchor: 'middle' });
      if (k.body) s += T(String(k.body).toUpperCase(), W / 2, cy + ch * 0.84, { size: 22 * m, weight: 800, fill: '#fff', anchor: 'middle', ls: 3 * m });
      s += '</g>';
      const cf = fit(big, { maxW: W * 0.86, maxH: H * 0.09, max: 140 * m, min: 30, weight: 900, lh: 1 });
      s += `<g data-blk="big">` + T(big, W / 2, H * 0.745 + cf.size * 0.82, { size: cf.size, weight: 900, fill: txt, anchor: 'middle' }) + '</g>';
      let y = H * 0.745 + cf.size * 1.0;
      if (venue[0]) { s += `<g data-blk="p0">` + T('LUGAR:', W / 2, y + 22 * m, { size: 24 * m, weight: 800, fill: txt, anchor: 'middle' }); const vf = fit(venue[0].toUpperCase(), { maxW: W * 0.86, maxH: 70 * m, max: 52 * m, min: 16, weight: 900, lh: 1 }); s += T(venue[0].toUpperCase(), W / 2, y + 26 * m + vf.size * 0.95, { size: vf.size, weight: 900, fill: txt, anchor: 'middle' }) + '</g>'; y += 26 * m + vf.size * 1.05; }
      if (venue[1]) s += `<g data-blk="p1">` + T(venue[1].toUpperCase(), W / 2, y + 26 * m, { size: 23 * m, weight: 800, fill: txt, anchor: 'middle', ls: 3 * m }) + '</g>';
    } else {
      const cw = W * 0.26, cx = W / 2 - cw / 2, cy = H * 0.052, ch = H * 0.036;
      s += `<g data-blk="badge"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${8 * m}" fill="#fff"/>` + T(String(k.badge || '').toUpperCase(), W / 2, cy + ch * 0.72, { size: 30 * m, weight: 900, fill: darken(b.primary, 0.3), anchor: 'middle' }) + '</g>';
      const parts = big.split(' '), first = parts.shift() || '', rest = parts.join(' ');
      const cf = fit(big, { maxW: W * 0.86, maxH: H * 0.1, max: 150 * m, min: 30, weight: 900, lh: 1 }), w1 = measure(first + ' ', cf.size, 900), w2 = measure(rest, cf.size, 900), x0 = W / 2 - (w1 + w2) / 2;
      s += `<g data-blk="big">` + T(first, x0, H * 0.745 + cf.size * 0.82, { size: cf.size, weight: 900, fill: ac }) + T(rest, x0 + w1, H * 0.745 + cf.size * 0.82, { size: cf.size, weight: 900, fill: '#fff' }) + '</g>';
      let y = H * 0.745 + cf.size * 1.02;
      if (venue[0]) { s += `<g data-blk="p0">` + T('LUGAR:', W / 2, y + 20 * m, { size: 22 * m, weight: 800, fill: ac, anchor: 'middle' }); const vf = fit(venue[0].toUpperCase(), { maxW: W * 0.86, maxH: 70 * m, max: 56 * m, min: 16, weight: 900, lh: 1 }); s += T(venue[0].toUpperCase(), W / 2, y + 22 * m + vf.size * 0.95, { size: vf.size, weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>'; y += 22 * m + vf.size * 1.05; }
      if (venue[1]) s += `<g data-blk="p1">` + T(venue[1].toUpperCase(), W / 2, y + 24 * m, { size: 21 * m, weight: 800, fill: '#fff', anchor: 'middle', ls: 3 * m }) + '</g>';
    }
    if (k.note) { const rp = richPara(String(k.note).toUpperCase(), W * 0.1, H * 0.952, W * 0.8, 40 * m, { max: 20 * m, min: 10, weight: 500, fill: light ? ac : '#fff', acc: light ? ac : '#fff', accWeight: 900, anchor: 'middle', lh: 1 }); s += `<g data-blk="note">${rp.svg}</g>`; }
    s += social(W / 2, H * 0.982, 11 * m, light ? ac : '#fff');
    return doc(c, '', s);
  },
};

/* ───────────── Próximas presentaciones (P14, P22, P25) ───────────── */
export const proximas = {
  id: 'proximas', name: 'Próximas presentaciones (lista de fechas)', desc: 'Grupo recortado a la izquierda y tarjetas con fecha, ciudad y locales a la derecha (una o dos funciones por día).',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, navy = b.accent;
    let s = `<linearGradient id="pxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lighten(b.primary, 0.35)}"/><stop offset="1" stop-color="${b.primary}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#pxg)"/>`;
    s += T('Caribeños', W * 0.78, H * 0.5, { size: 330 * m, weight: 900, fill: '#fff', anchor: 'middle', opacity: 0.18, extra: `font-style="italic" transform="rotate(-18 ${W * 0.78} ${H * 0.5})"` });
    // grupo (izquierda)
    const grp = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (grp ? `<image href="${grp}" x="${-W * 0.04}" y="0" width="${W * 0.74}" height="${H}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del grupo (PNG sin fondo)', W * 0.04, H * 0.12, W * 0.52, H * 0.76, navy)) + '</g>';
    // encabezado
    const rx = W * 0.615, rw = W * 0.325, tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean);
    s += `<g data-blk="title">`; tl.forEach((l, i) => { const f = fit(l, { maxW: rw, maxH: H * 0.035, max: 44 * m, min: 14, weight: 900, lh: 1 }); s += T(l, rx - 10 * m, H * 0.1 + i * 40 * m, { size: f.size, weight: 900, fill: navy, anchor: 'start' }); }); s += '</g>';
    s += bandLogo(c, rx - W * 0.06, H * 0.137, W * 0.43, H * 0.075, (b.name || 'Tu banda').trim());
    // tarjetas: alturas naturales y escala para que todo quepa
    const items = (k.points || []).map((p) => String(p).split('|').map((x) => x.trim()).filter(Boolean)).filter((a) => a.length).slice(0, 9);
    const isSmall = (r) => /^(1ER|2DO|1RA|2DA|3ER)\b/i.test(r);
    const nat = (a) => { const [, , ...rest] = a; return 30 * m + 34 * m + rest.reduce((n, r) => n + (isSmall(r) ? 16 * m : 24 * m), 0) + 12 * m; };
    const gap = 8 * m, top = H * 0.243, avail = H * 0.7, sum = items.reduce((n, a) => n + nat(a) + gap, 0), sc = Math.min(1, avail / Math.max(sum, 1));
    let y = top;
    items.forEach((a, i) => {
      const [date, city, ...rest] = a, cap = 30 * m * sc, ch = (nat(a) - 30 * m) * sc, lw = rw * 0.5;
      s += `<g data-blk="p${i}"><rect x="${rx}" y="${y + cap * 0.55}" width="${rw}" height="${ch + cap * 0.45}" rx="${8 * m}" fill="#fff"/>`;
      s += `<rect x="${rx + rw / 2 - lw / 2}" y="${y}" width="${lw}" height="${cap}" rx="${6 * m}" fill="${navy}"/>` + T((date || '').toUpperCase(), rx + rw / 2, y + cap * 0.72, { size: cap * 0.64, weight: 900, fill: '#fff', anchor: 'middle' });
      let yy = y + cap + 4 * m * sc;
      const f = fit((city || '').toUpperCase(), { maxW: rw - 24 * m, maxH: 34 * m * sc, max: 30 * m * sc, min: 10, weight: 900, lh: 1 });
      s += T((city || '').toUpperCase(), rx + rw / 2, yy + f.size * 0.9, { size: f.size, weight: 900, fill: '#111', anchor: 'middle' }); yy += f.size * 1.12;
      rest.forEach((r) => { const sm = isSmall(r), sz = (sm ? 12 : 17) * m * sc, g = fit(r.toUpperCase(), { maxW: rw - 24 * m, maxH: sz * 1.4, max: sz, min: 7, weight: sm ? 600 : 800, lh: 1 }); s += T(r.toUpperCase(), rx + rw / 2, yy + g.size * 0.95, { size: g.size, weight: sm ? 600 : 800, fill: sm ? '#666' : '#111', anchor: 'middle' }); yy += (sm ? 16 : 24) * m * sc; });
      s += '</g>';
      y += cap * 0.55 + ch + cap * 0.45 + gap * sc;
    });
    if (k.note) { const rp = richPara(String(k.note).toUpperCase(), rx - 20 * m, H * 0.955, rw + 20 * m, 30 * m, { max: 13 * m, min: 8, weight: 500, fill: navy, acc: navy, accWeight: 900, anchor: 'middle', lh: 1.1 }); s += `<g data-blk="note">${rp.svg}</g>`; }
    s += social(W * 0.95, H * 0.045, 9 * m, navy).replace(/cx="[\d.]+"/g, (mm) => mm);
    return doc(c, '', s);
  },
};
