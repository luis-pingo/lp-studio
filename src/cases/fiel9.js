// Familia mixta (P63, P90, P96): convocatoria con tabla, foto con titular y sorteo, pastel de salud con foto.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';

const PF = 'Playfair Display';
const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#777') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/* ───────────── P63 · Convocatoria con tabla ───────────── */
export const convocatoriaTabla = {
  id: 'convocatoriaTabla', name: 'Convocatoria con tabla (marco y pie granate)', desc: 'Marco de color, logos arriba, título en dos tamaños, tabla con encabezado, indicaciones con marca y pie con tres datos.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pr = b.primary;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${22 * m}" y="${22 * m}" width="${W - 44 * m}" height="${H - 44 * m}" fill="none" stroke="${pr}" stroke-width="${8 * m}"/>`;
    // cabecera
    const lg = at(c, 1) || b.logo;
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.1}" y="${H * 0.1}" width="${W * 0.3}" height="${H * 0.2}" preserveAspectRatio="xMidYMid meet"/>` : T((b.name || 'Institución').toUpperCase(), W * 0.25, H * 0.2, { size: 34 * m, weight: 700, fill: '#7a7a7a', anchor: 'middle', font: PF })) + '</g>';
    const hs = String(k.sideText || '').split('\n'), hf = fit(hs[0] || '', { maxW: W * 0.42, maxH: H * 0.12, max: 40 * m, min: 14, weight: 700, lh: 1.1, font: PF });
    s += `<g data-blk="badge">`; hf.lines.forEach((l, i) => { s += T(l, W * 0.7, H * 0.145 + i * hf.size * 1.1, { size: hf.size, weight: 700, fill: pr, anchor: 'middle', font: PF }); });
    s += `<path d="M${W * 0.57},${H * 0.22} q${W * 0.03},-${8 * m} ${W * 0.06},0 t${W * 0.06},0 t${W * 0.06},0" fill="none" stroke="#e6b422" stroke-width="${5 * m}" stroke-linecap="round"/>` + T(String(k.badge || ''), W * 0.7, H * 0.265, { size: 34 * m, weight: 700, fill: pr, anchor: 'middle', font: PF, extra: 'font-style="italic"' }) + '</g>';
    // título
    const tl = String(k.title || '').split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.5, maxH: H * 0.07, max: 78 * m, min: 18, weight: 800, lh: 1, font: PF }), f2 = fit(tl[1] || '', { maxW: W * 0.5, maxH: H * 0.13, max: 150 * m, min: 24, weight: 800, lh: 1, font: PF });
    s += `<g data-blk="title">` + T(tl[0] || '', W * 0.1, H * 0.385, { size: f1.size, weight: 800, fill: darken(pr, 0.05), font: PF }) + T(tl[1] || '', W * 0.1, H * 0.385 + f2.size * 0.9, { size: f2.size, weight: 800, fill: darken(pr, 0.05), font: PF }) + '</g>';
    const bl = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (bl ? `<image href="${bl}" x="${W * 0.62}" y="${H * 0.34}" width="${W * 0.3}" height="${H * 0.17}" preserveAspectRatio="xMidYMid meet"/>` : dashed('Sello / bolsa laboral', W * 0.64, H * 0.35, W * 0.26, H * 0.12)) + '</g>';
    const cv = String(k.body || '').split('\n');
    s += `<g data-blk="body">` + T(cv[0] || '', W * 0.77, H * 0.53, { size: 24 * m, weight: 700, fill: pr, anchor: 'middle', extra: 'text-decoration="underline"' }) + T(cv[1] || '', W * 0.77, H * 0.53 + 28 * m, { size: 21 * m, weight: 500, fill: '#333', anchor: 'middle' }) + '</g>';
    // tabla
    const heads = String(k.big || 'Prestación|Dependencia|N° proceso|Ret. econ. S/.|Cantidad').split('|').map((x) => x.trim()), cw = [0.2, 0.28, 0.22, 0.17, 0.13], tx = W * 0.09, tw = W * 0.82, ty = H * 0.585, hh = H * 0.058;
    s += `<rect x="${tx}" y="${ty}" width="${tw}" height="${hh}" fill="${pr}"/>`;
    let x = tx; heads.slice(0, 5).forEach((h, i) => { const w = tw * cw[i]; s += T(h.toUpperCase(), x + w / 2, ty + hh * 0.62, { size: Math.min(21 * m, (w - 14 * m) / Math.max(h.length * 0.62, 1)), weight: 700, fill: '#fff', anchor: 'middle' }); if (i) s += `<rect x="${x - 1.5 * m}" y="${ty}" width="${3 * m}" height="${hh}" fill="#fff"/>`; x += w; });
    const rows = (k.points || []).map((p) => String(p).split('|').map((q) => q.trim())).filter((a) => a[0]).slice(0, 4), rh = Math.min(H * 0.1, (H * 0.2) / Math.max(rows.length, 1)), ry = ty + hh;
    s += `<rect x="${tx}" y="${ry}" width="${tw}" height="${rh * Math.max(rows.length, 1)}" fill="none" stroke="#222" stroke-width="${3 * m}"/>`;
    rows.forEach((a, ri) => { let cx = tx; a.slice(0, 5).forEach((v, i) => { const w = tw * cw[i], rp = richPara(v, cx + (i >= 3 ? w / 2 : 22 * m), ry + ri * rh + 10 * m, w - 40 * m, rh - 20 * m, { max: 24 * m, min: 10, weight: i === 0 ? 800 : 700, fill: '#111', acc: pr, accWeight: 900, anchor: i >= 3 ? 'middle' : 'start', lh: 1.2 }); s += `<g data-blk="p${ri}_${i}">${rp.svg}</g>`; if (i) s += `<rect x="${cx - 1.5 * m}" y="${ry + ri * rh}" width="${3 * m}" height="${rh}" fill="#222"/>`; cx += w; }); });
    // indicaciones
    const ny = ry + rh * Math.max(rows.length, 1) + H * 0.05, rp2 = richPara(String(k.note || ''), W * 0.115, ny, W * 0.78, H * 0.1, { max: 27 * m, min: 12, weight: 700, fill: '#111', acc: pr, accWeight: 800, lh: 1.5, font: PF });
    s += `<g data-blk="note">${rp2.svg}</g>`;
    // pie
    const fy = H * 0.91, ft = String(k.sideText || '').split('\n').slice(1).join(' ').split('|').map((q) => q.trim()).filter(Boolean);
    s += `<g data-blk="footer"><rect x="${22 * m}" y="${fy}" width="${W - 44 * m}" height="${H - fy - 22 * m}" fill="${pr}"/>`;
    (ft.length ? ft : ['www.tu-sitio.pe', 'Tu página oficial', 'Tu cuenta oficial']).slice(0, 3).forEach((t, i) => { const cx = W * (0.14 + i * 0.3); s += `<circle cx="${cx}" cy="${fy + (H - fy - 22 * m) / 2}" r="${14 * m}" fill="none" stroke="#fff" stroke-width="${2 * m}"/>` + T(t, cx + 26 * m, fy + (H - fy - 22 * m) / 2 + 7 * m, { size: 20 * m, weight: 600, fill: '#fff', font: PF }); });
    s += '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P90 · Foto con titular, etiqueta inclinada y sorteo ───────────── */
export const fotoTitular = {
  id: 'fotoTitular', name: 'Foto con titular y etiqueta inclinada', desc: 'Foto oscura a sangre, titular en dos pesos, etiqueta con borde inclinada, nota vertical y firmas de marca arriba y abajo.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080;
    let s = scene(c, 0, 0, W, H) + `<linearGradient id="ftg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".35" stop-color="#000" stop-opacity=".1"/><stop offset=".85" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient><rect width="${W}" height="${H}" fill="url(#ftg)"/>`;
    const lg = at(c, 1) || b.logo;
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.5}" y="${H * 0.045}" width="${W * 0.42}" height="${H * 0.06}" preserveAspectRatio="xMaxYMid meet"/>` : T((b.name || 'MARCA').toUpperCase(), W * 0.92, H * 0.085, { size: 40 * m, weight: 800, fill: '#fff', anchor: 'end', ls: 3 * m })) + '</g>';
    const rp = richPara(String(k.title || ''), W * 0.08, H * 0.16, W * 0.8, H * 0.16, { max: 56 * m, min: 18, weight: 400, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.15 });
    s += `<g data-blk="title">${rp.svg.replace(/<text /g, '<text filter="url(#shs)" ')}</g>`;
    // etiqueta
    const ly = H * 0.36, lh = H * 0.085, lw = W * 0.48;
    s += `<g data-blk="body"><polygon points="${W * 0.065},${ly + lh} ${W * 0.09},${ly} ${W * 0.065 + lw},${ly} ${W * 0.065 + lw - 25 * m},${ly + lh}" fill="#000" fill-opacity=".35" stroke="#fff" stroke-width="${3 * m}"/>`;
    const lp = richPara(String(k.body || ''), W * 0.065 + 40 * m, ly + 12 * m, lw - 80 * m, lh - 20 * m, { max: 34 * m, min: 12, weight: 400, fill: '#fff', acc: '#fff', accWeight: 800, anchor: 'middle', lh: 1.15 });
    s += lp.svg + '</g>';
    // nota vertical
    s += '<g data-blk="sideText">' + T(String(k.sideText || '').toUpperCase(), W * 0.972, H * 0.62, { size: 18 * m, weight: 500, fill: '#fff', anchor: 'middle', ls: 5 * m, opacity: 0.85, extra: 'transform="rotate(-90 ' + W * 0.972 + ' ' + H * 0.62 + ')"' }) + '</g>';
    // firmas inferiores
    s += `<g data-blk="big">` + T(String(k.big || ''), W * 0.07, H * 0.95, { size: 56 * m, weight: 900, fill: '#fff', extra: 'font-style="italic"' }) + '</g>';
    s += `<g data-blk="note">` + T(String(k.note || ''), W * 0.93, H * 0.955, { size: 32 * m, weight: 500, fill: '#fff', anchor: 'end', ls: 1 * m }) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P96 · Pastel de salud con foto y titular en globos ───────────── */
export const saludPastel = {
  id: 'saludPastel', name: 'Salud pastel: foto y titular en globos', desc: 'Fondo lila suave, foto a la izquierda, titular de cuatro globos de color, ola inferior con contacto e institución.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pr = b.primary, ac = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="${lighten(pr, 0.88)}"/>` + scene(c, 0, 0, W * 0.62, H * 0.66);
    s += `<linearGradient id="spf" x1="0" y1="0" x2="1" y2="0"><stop offset=".75" stop-color="${lighten(pr, 0.88)}" stop-opacity="0"/><stop offset="1" stop-color="${lighten(pr, 0.88)}"/></linearGradient><rect width="${W * 0.64}" height="${H * 0.66}" fill="url(#spf)"/>`;
    s += `<path d="M${W * 0.78},0 Q${W * 0.9},${H * 0.06} ${W},${H * 0.04} V0 Z" fill="${lighten(pr, 0.3)}"/>`;
    // globos de título
    const tl = String(k.title || '').split('\n').filter(Boolean), x0 = W * 0.56, w0 = W * 0.4;
    const pills = [{ fill: lighten(pr, 0.05), tc: '#fff', y: 0.22, h: 0.075, rot: -4 }, { fill: '#f2a0a0', tc: '#fff', y: 0.31, h: 0.075, rot: 3 }, { fill: 'none', tc: darken(pr, 0.35), y: 0.395, h: 0.1, rot: -2, big: true }, { fill: lighten(pr, 0.6), tc: darken(pr, 0.35), y: 0.5, h: 0.058, rot: 0 }];
    s += `<g data-blk="title">`;
    tl.slice(0, 4).forEach((l, i) => { const p = pills[i], f = fit(l, { maxW: w0 - 40 * m, maxH: H * p.h * 0.7, max: (p.big ? 130 : 78) * m, min: 14, weight: 900, lh: 1, font: 'Barlow Condensed' }), pw = Math.min(w0, measure(l, f.size, 900, 'Barlow Condensed') + 56 * m), px = x0 + (i === 1 ? 40 * m : 0), py = H * p.y;
      s += `<g transform="rotate(${p.rot} ${px + pw / 2} ${py + H * p.h / 2})">` + (p.fill !== 'none' ? `<rect x="${px}" y="${py}" width="${pw}" height="${H * p.h}" rx="${H * p.h * 0.45}" fill="${p.fill}"/>` : '') + T(l, px + pw / 2, py + H * p.h * 0.5 + f.size * 0.34, { size: f.size, weight: 900, fill: p.tc, anchor: 'middle', font: 'Barlow Condensed' }) + '</g>'; });
    s += '</g>';
    // ola inferior
    const wy = H * 0.66;
    s += `<linearGradient id="spw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${darken(pr, 0.05)}"/><stop offset="1" stop-color="${lighten(pr, 0.25)}"/></linearGradient><path d="M0,${H * 0.76} Q${W * 0.3},${H * 0.72} ${W * 0.6},${wy + 20 * m} Q${W * 0.85},${wy - 6 * m} ${W},${wy + 10 * m} V${H} H0 Z" fill="url(#spw)"/><path d="M0,${H * 0.74} Q${W * 0.25},${H * 0.69} ${W * 0.58},${wy + 8 * m}" fill="none" stroke="#f2b8a0" stroke-width="${22 * m}" stroke-linecap="round" opacity=".75"/>`;
    // contacto
    s += `<g data-blk="body"><circle cx="${W * 0.64}" cy="${H * 0.725}" r="${26 * m}" fill="#fff"/>` + icon('check', W * 0.64, H * 0.725, 26 * m, { color: pr, sw: 2.4 }) + '</g>';
    const bp = richPara(String(k.body || ''), W * 0.69, H * 0.7, W * 0.28, H * 0.07, { max: 28 * m, min: 12, weight: 600, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.15 });
    s += `<g data-blk="body">${bp.svg}</g>`;
    const nt = String(k.note || ''), nf = fit(nt, { maxW: W * 0.32, maxH: 56 * m, max: 36 * m, min: 12, weight: 800, lh: 1 });
    s += `<g data-blk="note"><rect x="${W * 0.62}" y="${H * 0.785}" width="${W * 0.34}" height="${50 * m}" rx="${25 * m}" fill="${lighten(pr, 0.85)}"/>` + T(nt, W * 0.79, H * 0.785 + 35 * m, { size: nf.size, weight: 800, fill: darken(pr, 0.2), anchor: 'middle' }) + '</g>';
    // institución
    const lg = at(c, 1) || b.logo, ib = H * 0.87;
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.33}" y="${ib}" width="${W * 0.2}" height="${H * 0.11}" preserveAspectRatio="xMidYMid meet"/>` : icon('pin', W * 0.4, ib + H * 0.055, 70 * m, { color: '#fff', sw: 1.6 })) + `<rect x="${W * 0.545}" y="${ib + 8 * m}" width="${2 * m}" height="${H * 0.09}" fill="#fff" opacity=".7"/></g>`;
    const bg = richPara(String(k.big || ''), W * 0.56, ib + 16 * m, W * 0.3, H * 0.1, { max: 30 * m, min: 12, weight: 800, fill: '#fff', acc: '#fff', accWeight: 900, lh: 1.1 });
    s += `<g data-blk="big">${bg.svg}</g>`;
    return doc(c, '', s);
  },
};
