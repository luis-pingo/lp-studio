// Familia Caribeños (P28–P43): tarjetas de vidrio, shows en cajas rojas y polaroid sobre foto.
import { doc } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten } from '../engine/util.js';

const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-opacity=".6" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });
const social = (cx, y, r, col, ink) => [0, 1, 2, 3, 4].map((i) => `<circle cx="${cx + (i - 2) * r * 2.5}" cy="${y}" r="${r}" fill="${col}"/><circle cx="${cx + (i - 2) * r * 2.5}" cy="${y}" r="${r * 0.4}" fill="${ink}"/>`).join('');
const slogan = (b) => (b.slogan && b.slogan !== 'Tu eslogan aquí' ? b.slogan : 'El sonido original que recorre el Perú y el mundo');

/** Rótulo de marca: imagen o texto itálico rojo con borde blanco. */
function brandMark(c, x, y, w, h, idx = 1) {
  const img = at(c, idx) || c.brand.logo, nm = c.brand.name || 'Tu Marca';
  if (img) return `<g data-blk="logo"><image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/></g>`;
  const f = fit(nm, { maxW: w, maxH: h * 0.8, max: 170 * (c.W / 1080), min: 24, weight: 900, lh: 1 });
  return `<g data-blk="logo">` + T(nm, x + w / 2, y + h * 0.62, { size: f.size, weight: 900, fill: '#e8232a', anchor: 'middle', extra: 'font-style="italic" stroke="#fff" stroke-width="' + f.size * 0.09 + '" paint-order="stroke" stroke-linejoin="round"' }) + '</g>';
}

/** Fondo difuminado de curvas suaves (P28–P29). */
function softBg(c) {
  const { W, H, brand: b } = c;
  return `<linearGradient id="cvb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lighten(b.primary, 0.35)}"/><stop offset=".55" stop-color="${lighten(b.primary, 0.15)}"/><stop offset="1" stop-color="${lighten(b.primary, 0.5)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#cvb)"/>` +
    `<circle cx="${W * 0.1}" cy="${H * 0.55}" r="${W * 0.55}" fill="#fff" opacity=".1"/><circle cx="${W * 0.95}" cy="${H * 0.3}" r="${W * 0.5}" fill="${darken(b.primary, 0.1)}" opacity=".18"/><circle cx="${W * 0.5}" cy="${H * 0.95}" r="${W * 0.6}" fill="#fff" opacity=".12"/>`;
}

/* ───────────── P28–P29 · Recomendaciones con tarjetas de vidrio ───────────── */
export const cardsVidrio = {
  id: 'cardsVidrio', name: 'Recomendaciones con tarjetas de vidrio', desc: 'Fondo celeste difuminado, título en dos tonos, fecha, tarjetas translúcidas con icono, hora en píldora y logos del evento.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, navy = darken(b.primary, 0.45), mid = b.primary;
    let s = softBg(c);
    const hs = String(k.sideText || '').split('\n');
    s += `<g data-blk="sideText">` + T(hs[0] || '', W * 0.08, H * 0.1, { size: 26 * m, weight: 900, fill: '#fff' }) + T(hs[1] || '', W * 0.08, H * 0.1 + 24 * m, { size: 20 * m, weight: 800, fill: '#fff' }) + '</g>';
    const seal = at(c, 2);
    s += '<g data-blk="subphoto_2">' + (seal ? `<image href="${seal}" x="${W * 0.82}" y="${H * 0.07}" width="${W * 0.12}" height="${H * 0.06}" preserveAspectRatio="xMaxYMid meet"/>` : T('55', W * 0.93, H * 0.12, { size: 70 * m, weight: 900, fill: '#fff', anchor: 'end', opacity: 0.95 })) + '</g>';
    // título dos tonos
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.76, maxH: H * 0.08, max: 130 * m, min: 26, weight: 900, lh: 1 }), f2 = fit(tl[1] || '', { maxW: W * 0.82, maxH: H * 0.08, max: 130 * m, min: 26, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(tl[0] || '', W / 2, H * 0.115 + f1.size * 0.8, { size: f1.size, weight: 900, fill: mid, anchor: 'middle', extra: 'font-style="italic"' }) + T(tl[1] || '', W / 2, H * 0.115 + f1.size * 0.8 + f2.size * 0.92, { size: f2.size, weight: 900, fill: navy, anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    const dy = H * 0.115 + f1.size * 0.8 + f2.size * 0.92 + 36 * m;
    s += `<g data-blk="badge">` + T(String(k.badge || '').toUpperCase(), W / 2, dy, { size: 30 * m, weight: 800, fill: '#fff', anchor: 'middle', ls: 6 * m }) + '</g>';
    // tarjetas
    const items = (k.points || []).map((p) => String(p).split('|').map((x) => x.trim())).filter((a) => a[0]).slice(0, 6);
    const icons = ['id', 'warn', 'flame', 'calendar', 'id', 'pin'], cw = W * 0.4, gap = W * 0.025, ch = H * 0.078, y0 = dy + 40 * m;
    items.forEach((a, i) => {
      const last = i === items.length - 1 && items.length % 2 === 1, col = last ? 0.5 : i % 2, row = Math.floor(i / 2);
      const x = last ? (W - cw) / 2 : W * 0.5 - gap / 2 - cw + col * (cw + gap), y = y0 + row * (ch + 18 * m);
      s += `<g data-blk="p${i}"><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="${28 * m}" fill="${navy}" fill-opacity=".48" stroke="#fff" stroke-opacity=".6" stroke-width="${3 * m}"/>` + icon(icons[i % icons.length], x + 56 * m, y + ch / 2, 58 * m, { color: '#fff', sw: 1.5 });
      const rp = richPara(`**${a[0]}** ${a[1] || ''}`, x + 104 * m, y + 12 * m, cw - 124 * m, ch - 24 * m, { max: 21 * m, min: 9, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.15 });
      s += rp.svg + '</g>';
    });
    const rows = Math.ceil(items.length / 2), ty = y0 + rows * (ch + 18 * m) + 14 * m, th = H * 0.06;
    s += `<g data-blk="note"><rect x="${W * 0.36}" y="${ty}" width="${W * 0.28}" height="${th}" rx="${22 * m}" fill="${navy}" fill-opacity=".55" stroke="#fff" stroke-opacity=".5" stroke-width="${3 * m}"/>` + icon('clock', W * 0.41, ty + th / 2, 44 * m, { color: '#fff', sw: 1.6 }) + T(String(k.note || ''), W * 0.54, ty + th / 2 + 15 * m, { size: 46 * m, weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    // logos del evento
    const ly = ty + th + 30 * m, lh = H * 0.12, ev = String(k.big || '').split('\n').filter(Boolean);
    const l1 = fit(String(k.body || ''), { maxW: W * 0.34, maxH: lh * 0.8, max: 80 * m, min: 18, weight: 800, lh: 1, font: 'Playfair Display' });
    s += `<g data-blk="body">`; l1.lines.forEach((l, i) => { s += T(l, W * 0.08, ly + 56 * m + i * l1.size * 0.95, { size: l1.size, weight: 800, fill: '#fff', font: 'Playfair Display', extra: 'font-style="italic"' }); }); s += '</g>';
    s += `<g data-blk="big">`; ev.forEach((l, i) => { const f = fit(l.toUpperCase(), { maxW: W * 0.44, maxH: lh * 0.5, max: (i === 0 ? 54 : 60) * m, min: 12, weight: 900, lh: 1 }); s += T(l.toUpperCase(), W * 0.74, ly + 50 * m + i * 56 * m, { size: i < 2 ? f.size : 20 * m, weight: 900, fill: '#fff', anchor: 'middle' }); }); s += '</g>';
    s += brandMark(c, W * 0.3, ly + lh * 0.95, W * 0.4, H * 0.1);
    const fy = H * 0.945;
    s += `<g data-blk="footer">` + T(slogan(b).toUpperCase(), W / 2, fy, { size: 22 * m, weight: 700, fill: navy, anchor: 'middle', ls: 1 * m }) + social(W / 2, fy + 34 * m, 12 * m, '#fff', mid) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P33 · Hoy: grupo y shows en cajas rojas ───────────── */
export const showsRojos = {
  id: 'showsRojos', name: 'Hoy: grupo y shows en cajas rojas', desc: 'Fondo cálido con cortinas, palabra gigante, grupo recortado, logo de la banda y una caja roja por cada show.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pk = b.primary;
    let s = `<linearGradient id="shb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(pk, 0.1)}"/><stop offset="1" stop-color="${lighten(pk, 0.35)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#shb)"/>`;
    // cortinas
    [[0, 1], [W, -1]].forEach(([x0, d]) => { s += `<path d="M${x0},0 H${x0 + d * W * 0.2} Q${x0 + d * W * 0.08},${H * 0.3} ${x0 + d * W * 0.16},${H * 0.55} Q${x0 + d * W * 0.04},${H * 0.7} ${x0},${H * 0.75} Z" fill="${darken(pk, 0.05)}" opacity=".55"/><path d="M${x0},0 H${x0 + d * W * 0.1} Q${x0 + d * W * 0.03},${H * 0.35} ${x0 + d * W * 0.08},${H * 0.7} L${x0},${H * 0.75} Z" fill="#fff" opacity=".1"/>`; });
    const hs = String(k.sideText || '').split('\n');
    s += `<g data-blk="sideText">` + T(hs[0] || '', W * 0.14, H * 0.09, { size: 24 * m, weight: 900, fill: '#fff', extra: 'filter="url(#shs)"' }) + T(hs[1] || '', W * 0.14, H * 0.09 + 22 * m, { size: 18 * m, weight: 800, fill: '#fff' }) + '</g>';
    const seal = at(c, 2);
    s += '<g data-blk="subphoto_2">' + (seal ? `<image href="${seal}" x="${W * 0.78}" y="${H * 0.045}" width="${W * 0.14}" height="${H * 0.06}" preserveAspectRatio="xMaxYMid meet"/>` : T('55', W * 0.9, H * 0.095, { size: 62 * m, weight: 900, fill: '#fff', anchor: 'end' })) + '</g>';
    // palabra gigante
    const word = String(k.title || '').toUpperCase().split('\n')[0], wf = fit(word, { maxW: W * 0.74, maxH: H * 0.2, max: 330 * m, min: 60, weight: 900, lh: 1 });
    s += `<g data-blk="title"><linearGradient id="shw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${lighten(pk, 0.1)}"/></linearGradient>` + T(word, W / 2, H * 0.1 + wf.size * 0.82, { size: wf.size, weight: 900, fill: 'url(#shw)', anchor: 'middle', extra: `stroke="#fff" stroke-width="${6 * m}" paint-order="stroke" filter="url(#sh)"` }) + '</g>';
    const gy = H * 0.1 + wf.size * 0.5, gp = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (gp ? `<image href="${gp}" x="${W * 0.2}" y="${gy}" width="${W * 0.6}" height="${H * 0.46}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del grupo (PNG sin fondo)', W * 0.25, gy + H * 0.05, W * 0.5, H * 0.34)) + '</g>';
    s += brandMark(c, W * 0.22, H * 0.55, W * 0.56, H * 0.15);
    // cajas rojas
    const items = (k.points || []).map((p) => String(p).split('|').map((x) => x.trim())).filter((a) => a[0]).slice(0, 3), bh = items.length > 2 ? H * 0.082 : H * 0.098, y0 = H * 0.7;
    items.forEach((a, i) => {
      const y = y0 + i * (bh + 14 * m);
      s += `<g data-blk="p${i}"><rect x="${W * 0.24}" y="${y}" width="${W * 0.52}" height="${bh}" rx="${14 * m}" fill="#e8232a"/>` + T(String(a[0]).toUpperCase(), W / 2, y + bh * 0.26, { size: 26 * m, weight: 800, fill: '#fff', anchor: 'middle' });
      const mf = fit(String(a[1] || '').toUpperCase(), { maxW: W * 0.48, maxH: bh * 0.4, max: 54 * m, min: 14, weight: 900, lh: 1 });
      s += T(String(a[1] || '').toUpperCase(), W / 2, y + bh * 0.6, { size: mf.size, weight: 900, fill: '#fff', anchor: 'middle' }) + T(String(a[2] || '').toUpperCase(), W / 2, y + bh * 0.88, { size: 26 * m, weight: 800, fill: '#fff', anchor: 'middle' }) + '</g>';
    });
    const fy = H * 0.947;
    s += `<g data-blk="footer">` + T(slogan(b).toUpperCase(), W / 2, fy, { size: 19 * m, weight: 800, fill: '#fff', anchor: 'middle' }) + social(W / 2, fy + 30 * m, 11 * m, '#fff', pk) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P38 · Polaroid sobre foto con papel rasgado ───────────── */
function torn(W, H, side) {
  const x0 = side === 'l' ? 0 : W, d = side === 'l' ? 1 : -1, w = W * 0.022;
  let pts = `${x0},0`; for (let y = 0; y <= H; y += H / 60) pts += ` ${x0 + d * (w * (0.4 + 0.6 * Math.abs(Math.sin(y * 0.173) * Math.cos(y * 0.057))))},${y.toFixed(1)}`;
  return `<polygon points="${pts} ${x0},${H}" fill="#f2f2f2"/>`;
}
export const polaroid = {
  id: 'polaroid', name: 'Polaroid sobre foto (papel rasgado)', desc: 'Foto oscura inclinada de fondo, bordes de papel rasgado, marco polaroid con tu foto y lema al pie.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#050505"/>`;
    if (c.photo) s += `<g transform="rotate(-18 ${W / 2} ${H / 2})" opacity=".9"><image href="${c.photo}" x="${-W * 0.25}" y="${-H * 0.2}" width="${W * 1.5}" height="${H * 1.4}" preserveAspectRatio="xMidYMid slice"/></g><rect width="${W}" height="${H}" fill="#000" opacity=".25"/>`;
    s += torn(W, H, 'l') + torn(W, H, 'r');
    const fx = W * 0.18, fy = H * 0.14, fw = W * 0.64, fh = H * 0.72;
    s += `<g data-blk="subphoto_0"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="${8 * m}" fill="#f4f4f4" filter="url(#sh)"/>`;
    const ph = at(c, 0), ix = fx + fw * 0.07, iy = fy + fh * 0.075, iw = fw * 0.86, ih = fh * 0.72;
    s += (ph ? `<image href="${ph}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice"/>` : dashed('Tu foto del evento', ix, iy, iw, ih, '#777')) + '</g>';
    if (k.title) { const f = fit(String(k.title), { maxW: fw * 0.8, maxH: fh * 0.12, max: 48 * m, min: 14, weight: 800, lh: 1 }); s += `<g data-blk="title">` + T(String(k.title), W / 2, fy + fh * 0.915, { size: f.size, weight: 800, fill: '#222', anchor: 'middle' }) + '</g>'; }
    const hs = String(k.sideText || '').split('\n');
    s += `<g data-blk="sideText">` + T(hs[0] || '', W * 0.08, H * 0.1, { size: 28 * m, weight: 900, fill: '#fff', extra: 'filter="url(#shs)"' }) + T(hs[1] || '', W * 0.08, H * 0.1 + 22 * m, { size: 20 * m, weight: 800, fill: '#fff' }) + '</g>';
    s += `<g data-blk="footer">` + T(slogan(b).toUpperCase(), W / 2, H * 0.945, { size: 22 * m, weight: 800, fill: '#fff', anchor: 'middle', extra: 'filter="url(#shs)"' }) + '</g>';
    return doc(c, '', s);
  },
};
