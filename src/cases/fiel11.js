// Familia de comercio e institucional (P82, P103, P115): promo con pastillas, convocatoria con grupo y natalicio con retrato.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';
const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#777') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/* ───────────── P103 · Producto con pastillas de especificaciones y precio ───────────── */
export const productoPills = {
  id: 'productoPills', name: 'Producto con pastillas y precio grande', desc: 'Foto de ambiente, título con cursiva, producto, sello de calidad, cinco pastillas de especificaciones, logos y precio.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, or = b.accent, red = '#e11d1d';
    let s = scene(c, 0, 0, W, H);
    s += `<linearGradient id="ppf" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient><rect width="${W}" height="${H}" fill="url(#ppf)"/>`;
    const tl = String(k.title || '').split('\n').filter(Boolean), f1 = fit((tl[0] || '').toUpperCase(), { maxW: W * 0.3, maxH: 46 * m, max: 44 * m, min: 14, weight: 800, lh: 1 }), f2 = fit(tl[1] || '', { maxW: W * 0.6, maxH: H * 0.14, max: 190 * m, min: 30, weight: 900, lh: 1, font: PF });
    s += `<g data-blk="title">` + T((tl[0] || '').toUpperCase(), W / 2, H * 0.075, { size: f1.size, weight: 800, fill: '#fff', anchor: 'middle', ls: 22 * m, extra: 'filter="url(#shs)"' }) + T(tl[1] || '', W / 2, H * 0.075 + f2.size * 0.85, { size: f2.size, weight: 900, fill: '#fff', anchor: 'middle', font: PF, extra: 'font-style="italic" filter="url(#sh)"' }) + '</g>';
    const lg = b.logo || at(c, 3);
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.07}" y="${H * 0.16}" width="${W * 0.2}" height="${H * 0.05}" preserveAspectRatio="xMinYMid meet"/>` : T((b.name || 'Tu Marca').toLowerCase(), W * 0.07, H * 0.19, { size: 40 * m, weight: 700, fill: '#222' })) + '</g>';
    const ps = at(c, 0), pw = W * 0.58, ph = H * 0.44;
    s += '<g data-blk="subphoto_0">' + (ps ? `<image href="${ps}" x="${W * 0.27}" y="${H * 0.2}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid meet"/>` : dashed('Producto (PNG sin fondo)', W * 0.27, H * 0.22, pw, ph * 0.9)) + '</g>';
    const bd = String(k.badge || '').split('\n'), bx = W * 0.68, by = H * 0.29, bw = W * 0.16, bh = H * 0.1;
    s += `<g data-blk="badge"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${8 * m}" fill="#111" stroke="#f5b400" stroke-width="${6 * m}"/>` + T(bd[0] || '', bx + bw / 2, by + bh * 0.62, { size: 86 * m, weight: 900, fill: '#f5b400', anchor: 'middle' }) + `<rect x="${bx}" y="${by + bh * 0.68}" width="${bw}" height="${bh * 0.32}" fill="#f5b400"/>` + T(bd[1] || '', bx + bw / 2, by + bh * 0.93, { size: 30 * m, weight: 800, fill: '#111', anchor: 'middle' }) + '</g>';
    const sd = String(k.sideText || '').split('\n');
    s += `<g data-blk="sideText">`; sd.forEach((l, i) => { s += T(l, W * 0.14, H * 0.355 + i * 40 * m, { size: 38 * m, weight: i ? 500 : 800, fill: '#111', anchor: 'middle' }); }); s += '</g>';
    s += `<g data-blk="note">` + T(String(k.note || ''), W * 0.032, H * 0.3, { size: 24 * m, weight: 500, fill: '#222', anchor: 'middle', extra: `transform="rotate(-90 ${W * 0.032} ${H * 0.3})"` }) + T(String(k.note || ''), W * 0.972, H * 0.75, { size: 24 * m, weight: 500, fill: '#222', anchor: 'middle', extra: `transform="rotate(90 ${W * 0.972} ${H * 0.75})"` }) + '</g>';
    // pastillas
    const items = (k.points || []).map((p) => String(p)).filter(Boolean).slice(0, 6), ic = ['pin', 'check', 'flame', 'clock', 'drop', 'mountain'], rows = [items.slice(0, 3), items.slice(3, 6)];
    rows.forEach((row, r) => { const n = row.length, pw2 = W * 0.29, gap = W * 0.015, tw = n * pw2 + (n - 1) * gap, x0 = (W - tw) / 2, y = H * (0.725 + r * 0.075), h = H * 0.058;
      row.forEach((t, i) => { const x = x0 + i * (pw2 + gap), idx = r * 3 + i; s += `<g data-blk="p${idx}"><rect x="${x}" y="${y}" width="${pw2}" height="${h}" rx="${h * 0.38}" fill="${or}"/><rect x="${x}" y="${y}" width="${pw2}" height="${h}" rx="${h * 0.38}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${3 * m}"/>` + icon(ic[idx % 6], x + 34 * m, y + h / 2, 34 * m, { color: '#111', sw: 1.6 }); const f = fit(t, { maxW: pw2 - 76 * m, maxH: h * 0.62, max: 40 * m, min: 12, weight: 800, lh: 1, font: 'Barlow Condensed' }); s += T(t, x + pw2 / 2 + 22 * m, y + h / 2 + f.size * 0.34, { size: f.size, weight: 800, fill: '#111', anchor: 'middle', font: 'Barlow Condensed' }) + '</g>'; }); });
    // logos y precio
    [[1, W * 0.1], [2, W * 0.76]].forEach(([i, x]) => { const src = at(c, i), y = H * 0.855, w = W * 0.15, h = H * 0.12; s += `<g data-blk="subphoto_${i}">` + (src ? `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#111"/>` + T('Logo ' + i, x + w / 2, y + h / 2 + 8, { size: 28 * m, weight: 700, fill: '#999', anchor: 'middle' })) + '</g>'; });
    const pr = String(k.big || '').match(/^(\D*?)(\d[\d,.]*?)([.,]\d{2})?$/) || [null, '', String(k.big || ''), ''];
    const nf = fit(pr[2], { maxW: W * 0.34, maxH: H * 0.13, max: 200 * m, min: 30, weight: 900, lh: 1, font: 'Barlow Condensed' });
    s += `<g data-blk="big">` + T(pr[1] || '', W * 0.31, H * 0.94, { size: nf.size * 0.4, weight: 900, fill: red, anchor: 'middle', font: 'Barlow Condensed' }) + T(pr[2], W * 0.34 + nf.w / 2, H * 0.955, { size: nf.size, weight: 900, fill: red, anchor: 'middle', font: 'Barlow Condensed', extra: 'filter="url(#shs)"' }) + T(pr[3] || '', W * 0.34 + nf.w + 8 * m, H * 0.955 - nf.size * 0.1, { size: nf.size * 0.4, weight: 900, fill: red, font: 'Barlow Condensed' }) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P115 · Convocatoria con grupo, título inclinado y requisitos ───────────── */
export const reclutaFamilia = {
  id: 'reclutaFamilia', name: 'Convocatoria con grupo y requisitos', desc: 'Fondo crema con curva verde, título inclinado con contorno, grupo recortado, requisitos a la derecha y tarjeta de entrevista.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, gr = b.primary, br = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="#e9e1d4"/><path d="M0,${H} V${H * 0.64} Q${W * 0.06},${H * 0.68} ${W * 0.2},${H * 0.66} L${W * 0.55},${H * 0.56} Q${W * 0.8},${H * 0.5} ${W * 0.95},${H * 0.43} L${W},${H * 0.42} V${H} Z" fill="${gr}"/>`;
    const tl = String(k.title || '').split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.52, maxH: H * 0.08, max: 78 * m, min: 18, weight: 900, lh: 1 }), f2 = fit(tl[1] || '', { maxW: W * 0.62, maxH: H * 0.12, max: 112 * m, min: 20, weight: 900, lh: 1 });
    s += `<g data-blk="title" transform="rotate(-6 ${W * 0.35} ${H * 0.15})">` + T(tl[0] || '', W * 0.06, H * 0.115, { size: f1.size, weight: 900, fill: '#fff', extra: `font-style="italic" stroke="${gr}" stroke-width="${22 * m}" paint-order="stroke" stroke-linejoin="round"` }) + T(tl[1] || '', W * 0.1, H * 0.115 + f2.size * 0.95, { size: f2.size, weight: 900, fill: '#fff', extra: `font-style="italic" stroke="${gr}" stroke-width="${26 * m}" paint-order="stroke" stroke-linejoin="round"` }) + '</g>';
    const bw = Math.max(W * 0.28, measure(String(k.badge || ''), 34 * m, 800) + 70 * m);
    s += `<g data-blk="badge"><rect x="${W * 0.27}" y="${H * 0.205}" width="${bw}" height="${52 * m}" rx="${26 * m}" fill="${br}"/>` + T(String(k.badge || '').toUpperCase(), W * 0.27 + bw / 2, H * 0.205 + 38 * m, { size: 34 * m, weight: 800, fill: '#fff', anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    const gp = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (gp ? `<image href="${gp}" x="0" y="${H * 0.25}" width="${W * 0.62}" height="${H * 0.57}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del grupo (PNG sin fondo)', W * 0.05, H * 0.3, W * 0.5, H * 0.45)) + '</g>';
    // columna derecha
    const rx = W * 0.6, rw = W * 0.37;
    s += `<g data-blk="note">` + T(String(k.note || '').toUpperCase(), rx + rw, H * 0.245, { size: 38 * m, weight: 700, fill: br, anchor: 'end' }) + '</g>';
    const bl = String(k.big || '').split('\n').filter(Boolean), bf = fit(bl.reduce((a, q) => (q.length > a.length ? q : a), ''), { maxW: rw, maxH: H * 0.07, max: 78 * m, min: 18, weight: 900, lh: 1 });
    s += `<g data-blk="big">`; bl.forEach((l, i) => { s += T(l, rx + rw, H * 0.32 + i * bf.size * 1.05, { size: bf.size, weight: 900, fill: br, anchor: 'end' }); }); s += '</g>';
    s += `<g data-blk="sideText">` + T(String(k.sideText || '').toUpperCase(), rx + rw, H * 0.535, { size: 56 * m, weight: 900, fill: '#fff', anchor: 'end' }) + '</g>';
    const items = (k.points || []).map((p) => String(p)).filter(Boolean).slice(0, 5), ly = H * 0.58, lh = Math.min(H * 0.085, (H * 0.3) / Math.max(items.length, 1));
    items.forEach((t, i) => { const y = ly + i * lh; s += `<g data-blk="p${i}"><path d="M${rx - 8 * m},${y + 12 * m} l14,-14 l0,10 l-14,14 l14,14 l0,10 z" fill="${br}" transform="translate(${rx + rw * 0.26 + (i % 2 ? 10 : 0)} ${0}) scale(.9)" opacity="0"/>`; const rp = richPara(t, rx, y, rw - 36 * m, lh, { max: 30 * m, min: 10, weight: 500, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'end', lh: 1.1 }); s += rp.svg + `<path d="M${rx + rw - 22 * m},${y + 8 * m} l12,10 l-12,10" fill="none" stroke="${br}" stroke-width="${7 * m}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${-rw + 0} 0) translate(${rw} 0)" opacity="0"/></g>`; });
    // tarjeta de entrevista
    const parts = String(k.body || '').split('|'), cx = W * 0.05, cw = W * 0.55, cy = H * 0.77, ch = H * 0.19;
    s += `<g data-blk="body"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${30 * m}" fill="#fff"/><rect x="${cx + 20 * m}" y="${cy - 36 * m}" width="${cw - 40 * m}" height="${68 * m}" rx="${34 * m}" fill="${br}"/>` + T((parts[0] || '').toUpperCase(), cx + cw / 2, cy + 20 * m, { size: Math.min(38 * m, (cw - 90 * m) / Math.max((parts[0] || '').length * 0.68, 1)), weight: 900, fill: '#fff', anchor: 'middle' });
    const p1 = richPara(parts[1] || '', cx + 26 * m, cy + 50 * m, cw - 52 * m, ch * 0.33, { max: 26 * m, min: 10, weight: 500, fill: '#444', acc: '#444', accWeight: 900, anchor: 'middle', lh: 1.15 });
    const p2 = richPara(parts[2] || '', cx + 96 * m, cy + ch * 0.62, cw - 120 * m, ch * 0.34, { max: 26 * m, min: 10, weight: 700, fill: '#444', acc: br, accWeight: 900, lh: 1.15 });
    s += p1.svg + icon('pin', cx + 56 * m, cy + ch * 0.76, 56 * m, { color: br, sw: 2 }) + p2.svg + '</g>';
    const lg = at(c, 1) || b.logo;
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.7}" y="${H * 0.87}" width="${W * 0.26}" height="${H * 0.1}" preserveAspectRatio="xMaxYMid meet"/>` : T((b.name || 'Tu Marca').toUpperCase(), W * 0.96, H * 0.93, { size: 36 * m, weight: 900, fill: '#fff', anchor: 'end' })) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P82 · Natalicio con retrato, cintas y barra inferior ───────────── */
export const natalicio = {
  id: 'natalicio', name: 'Aniversario con retrato y cinta de nombre', desc: 'Retrato a sangre con fundido a papel, cintas de bandera, logo en tarjeta, número y título, cinta con nombre, fecha en calendario y barra inferior.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, mar = b.primary, paper = '#efe6df';
    let s = `<rect width="${W}" height="${H}" fill="${paper}"/>` + scene(c, 0, 0, W, H * 0.7);
    s += `<linearGradient id="nfd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${paper}" stop-opacity="0"/><stop offset="1" stop-color="${paper}"/></linearGradient><rect x="0" y="${H * 0.52}" width="${W}" height="${H * 0.2}" fill="url(#nfd)"/>`;
    // cintas
    const rib = (x0, y0, x1, y1, flip) => `<path d="M${x0},${y0} C${x0 + (x1 - x0) * 0.3},${y0 + 60 * m} ${x0 + (x1 - x0) * 0.6},${y1 - 80 * m} ${x1},${y1}" fill="none" stroke="#fff" stroke-width="${48 * m}" stroke-linecap="round"/><path d="M${x0},${y0} C${x0 + (x1 - x0) * 0.3},${y0 + 60 * m} ${x0 + (x1 - x0) * 0.6},${y1 - 80 * m} ${x1},${y1}" fill="none" stroke="#d8212f" stroke-width="${48 * m}" stroke-dasharray="${50 * m} ${50 * m}" stroke-linecap="butt"/>`;
    s += `<g data-blk="subphoto_2">${rib(W * 0.36, 0, 0, H * 0.17)}${rib(W * 0.64, 0, W, H * 0.17)}</g>`;
    const lg = at(c, 1) || b.logo;
    s += `<g data-blk="logo"><path d="M${W * 0.38},0 H${W * 0.62} V${H * 0.1} Q${W * 0.62},${H * 0.145} ${W * 0.58},${H * 0.145} H${W * 0.42} Q${W * 0.38},${H * 0.145} ${W * 0.38},${H * 0.1} Z" fill="#fff" filter="url(#shs)"/>` + (lg ? `<image href="${lg}" x="${W * 0.4}" y="${H * 0.015}" width="${W * 0.2}" height="${H * 0.11}" preserveAspectRatio="xMidYMid meet"/>` : T((b.name || 'Institución').toUpperCase(), W / 2, H * 0.08, { size: 24 * m, weight: 700, fill: mar, anchor: 'middle', font: PF })) + '</g>';
    // número y título
    const nf = fit(String(k.badge || ''), { maxW: W * 0.28, maxH: H * 0.12, max: 150 * m, min: 30, weight: 900, lh: 1, font: 'Barlow Condensed' });
    s += `<g data-blk="badge">` + T(String(k.badge || ''), W * 0.045, H * 0.772, { size: nf.size, weight: 900, fill: mar, font: 'Barlow Condensed', extra: 'font-style="italic"' }) + '</g>';
    const tl = fit(String(k.title || ''), { maxW: W * 0.6, maxH: H * 0.1, max: 54 * m, min: 16, weight: 800, lh: 1.08 });
    s += `<g data-blk="title">`; tl.lines.forEach((l, i) => { s += T(l, W * 0.32, H * 0.725 + i * tl.size * 1.08, { size: tl.size, weight: 800, fill: '#3b3b3b', font: 'Barlow Condensed' }); }); s += '</g>';
    // cinta de nombre
    const ry = H * 0.81, rh = H * 0.062, nf2 = fit(String(k.big || ''), { maxW: W * 0.6, maxH: rh * 0.7, max: 56 * m, min: 16, weight: 700, lh: 1, font: PF });
    s += `<g data-blk="big"><linearGradient id="nrb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(mar, 0.1)}"/><stop offset="1" stop-color="${darken(mar, 0.15)}"/></linearGradient><rect x="${W * 0.19}" y="${ry}" width="${W * 0.62}" height="${rh}" fill="url(#nrb)"/>` + T(String(k.big || ''), W / 2, ry + rh * 0.68, { size: nf2.size, weight: 700, fill: '#fff', anchor: 'middle', font: PF, extra: 'font-style="italic"' }) + '</g>';
    s += `<g data-blk="note">` + T(String(k.note || ''), W * 0.5, H * 0.918, { size: 30 * m, weight: 500, fill: '#222', anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    // calendario
    const dp = String(k.sideText || '').split('\n'), cx = W * 0.865, cy = H * 0.86;
    s += `<g data-blk="sideText"><rect x="${cx}" y="${cy}" width="${W * 0.1}" height="${H * 0.075}" rx="${14 * m}" fill="none" stroke="#444" stroke-width="${6 * m}"/>` + [0.25, 0.4, 0.55, 0.7].map((f) => `<rect x="${cx + W * 0.1 * f}" y="${cy - 8 * m}" width="${8 * m}" height="${16 * m}" rx="${4 * m}" fill="#444"/>`).join('') + T(dp[0] || '', cx + W * 0.05, cy + H * 0.038, { size: 42 * m, weight: 900, fill: '#333', anchor: 'middle' }) + T((dp[1] || '').toUpperCase(), cx + W * 0.05, cy + H * 0.062, { size: 24 * m, weight: 500, fill: '#333', anchor: 'middle' }) + '</g>';
    // barra inferior
    const bh = H * 0.045, by = H - bh;
    s += `<g data-blk="footer"><rect x="0" y="${by}" width="${W}" height="${bh}" fill="${mar}"/>` + [0, 1, 2].map((i) => `<circle cx="${W * 0.2 + i * 38 * m}" cy="${by + bh / 2}" r="${13 * m}" fill="#fff"/>`).join('') + T((b.slogan && b.slogan !== 'Tu eslogan aquí' ? b.slogan : 'Humanizando el servicio de justicia').toUpperCase(), W * 0.6, by + bh * 0.66, { size: 21 * m, weight: 500, fill: '#fff', anchor: 'middle', font: PF, ls: 5 * m }) + '</g>';
    return doc(c, '', s);
  },
};
