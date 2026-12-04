// Familia David Gas (P4, P10–P12): infografía de producto con llamadas y paso a paso sobre foto.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';
import { olaDosTonos } from './fiel4.js';

const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".6" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/* ───────────── P4 · Infografía del producto con llamadas ───────────── */
export const infoProducto = {
  id: 'infoProducto', name: 'Producto con llamadas (infografía)', desc: 'Fondo de marca con siluetas, título en 3 líneas, producto al centro con 4 llamadas con icono y pie con ola.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, fh = H * 0.11, ac = b.accent, pr = b.primary, dark = darken(pr, 0.25);
    let s = `<linearGradient id="ipb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${darken(pr, 0.1)}"/><stop offset="1" stop-color="${darken(pr, 0.4)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#ipb)"/>`;
    s += icon('flame', W * 0.14, H * 0.3, W * 0.4, { color: '#fff', sw: 0.5 }).replace('<g ', '<g opacity=".07" ') + icon('flame', W * 0.9, H * 0.37, W * 0.45, { color: '#fff', sw: 0.5 }).replace('<g ', '<g opacity=".07" ');
    // logo + hashtag
    const nm = b.name || 'Tu Marca', lf = fit(nm.toUpperCase(), { maxW: W * 0.3, maxH: 50 * m, max: 44 * m, min: 16, weight: 900, lh: 1 });
    s += `<g data-blk="logo">` + (b.logo ? `<image href="${b.logo}" x="${W * 0.05}" y="${H * 0.035}" width="${W * 0.09}" height="${W * 0.09}" preserveAspectRatio="xMidYMid meet"/>` : icon('flame', W * 0.075, H * 0.07, 62 * m, { color: '#fff', sw: 1.6 })) + T(nm.toUpperCase(), W * 0.125, H * 0.067, { size: lf.size, weight: 900, fill: '#fff' }) + '</g>';
    s += `<g data-blk="sideText">` + T(String(k.sideText || ''), W * 0.125, H * 0.067 + 26 * m, { size: 20 * m, weight: 600, fill: '#fff' }) + '</g>';
    // sello de seguridad
    const sx = W * 0.77, sy = H * 0.04, sf = richPara(String(k.big || ''), sx + 60 * m, sy, W * 0.17, H * 0.075, { max: 22 * m, min: 10, weight: 500, fill: '#fff', acc: '#111', accWeight: 800, lh: 1.15 });
    s += `<g data-blk="big"><path d="M${sx + 18 * m},${sy + 4 * m} L${sx + 40 * m},${sy + 14 * m} L${sx + 40 * m},${sy + 44 * m} Q${sx + 40 * m},${sy + 62 * m} ${sx + 18 * m},${sy + 72 * m} Q${sx - 4 * m},${sy + 62 * m} ${sx - 4 * m},${sy + 44 * m} L${sx - 4 * m},${sy + 14 * m} Z" fill="none" stroke="#fff" stroke-width="${3 * m}"/>` + icon('flame', sx + 18 * m, sy + 40 * m, 34 * m, { color: '#fff', sw: 1.8 }) + sf.svg + '</g>';
    // título
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), tys = H * 0.115;
    s += `<g data-blk="title">`;
    let y = tys;
    tl.forEach((l, i) => { const f = fit(l, { maxW: W * (0.62 + i * 0.05), maxH: H * 0.08, max: (i === 0 ? 84 : 76) * m, min: 18, weight: 900, lh: 1 }); y += f.size * 0.88; s += T(l, W / 2, y, { size: f.size, weight: 900, fill: i === tl.length - 1 ? '#eab308' : '#fff', anchor: 'middle' }); });
    s += '</g>';
    // producto
    const py = y + H * 0.06, ph = H - fh - py - 6 * m, pw = W * 0.42, ps = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (ps ? `<image href="${ps}" x="${(W - pw) / 2}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Producto (PNG sin fondo)', (W - pw) / 2, py + ph * 0.1, pw, ph * 0.8)) + '</g>';
    if (k.badge) { const bw = Math.max(200 * m, measure(String(k.badge), 22 * m, 600) + 40 * m); s += `<g data-blk="badge"><rect x="${W / 2 - bw / 2}" y="${py - 16 * m}" width="${bw}" height="${38 * m}" rx="${19 * m}" fill="#fff"/>` + T(String(k.badge), W / 2, py + 10 * m, { size: 22 * m, weight: 600, fill: dark, anchor: 'middle' }) + `<line x1="${W / 2}" y1="${py + 22 * m}" x2="${W / 2}" y2="${py + 70 * m}" stroke="#fff" stroke-width="${2 * m}"/></g>`; }
    // 4 llamadas
    const items = (k.points || []).map((p) => String(p)).filter(Boolean).slice(0, 4), icons = ['check', 'flame', 'check', 'drop'];
    const pos = [[0.14, 0.45, 'l'], [0.14, 0.64, 'l'], [0.86, 0.45, 'r'], [0.86, 0.64, 'r']];
    items.forEach((t, i) => {
      const [fx, fy, sd] = pos[i], cx = W * fx, cy = H * fy, r = 38 * m, tx = sd === 'l' ? W * 0.31 : W * 0.69, ty = cy + (i % 2 === 0 ? -6 * m : 4 * m);
      s += `<g data-blk="p${i}"><polyline points="${cx + (sd === 'l' ? r : -r)},${cy} ${tx},${cy} ${W * (sd === 'l' ? 0.335 : 0.665)},${cy + (i % 2 === 0 ? 40 : -20) * m}" fill="none" stroke="#fff" stroke-width="${2 * m}"/><circle cx="${W * (sd === 'l' ? 0.335 : 0.665)}" cy="${cy + (i % 2 === 0 ? 40 : -20) * m}" r="${6 * m}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${lighten(pr, 0.12)}"/>` + icon(icons[i % 4], cx, cy, 40 * m, { color: '#fff', sw: 1.7 });
      const rp = richPara(t, cx - W * 0.1, cy + r + 8 * m, W * 0.2, H * 0.08, { max: 26 * m, min: 10, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.12 });
      s += rp.svg + '</g>';
    });
    s += olaDosTonos(c, { fh });
    return doc(c, '', s);
  },
};

/* ───────────── P10 · Paso a paso sobre foto ───────────── */
export const pasoFoto = {
  id: 'pasoFoto', name: 'Paso a paso sobre foto (receta/tutorial)', desc: 'Foto a sangre, caja de título redondeada, cifras grandes con icono, tiempo destacado y marca en un pie verde.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pr = b.primary, ac = b.accent;
    let s = scene(c, 0, 0, W, H);
    s += `<linearGradient id="pfb" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="${lighten(pr, 0.6)}" stop-opacity="0"/><stop offset="1" stop-color="${darken(pr, 0.1)}" stop-opacity=".95"/></linearGradient><rect width="${W}" height="${H}" fill="url(#pfb)"/>`;
    // caja de título
    const tx = W * 0.25, ty = H * 0.17, tw = W * 0.52, th = H * 0.14, tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean);
    s += `<g data-blk="title"><path d="M${tx + 30 * m},${ty} H${tx + tw} V${ty + th - 36 * m} Q${tx + tw},${ty + th} ${tx + tw - 36 * m},${ty + th} H${tx} V${ty + 30 * m} Q${tx},${ty} ${tx + 30 * m},${ty} Z" fill="${lighten(ac, 0.15)}" filter="url(#sh)"/>`;
    tl.slice(0, 2).forEach((l, i, a) => { const f = fit(l, { maxW: tw - 50 * m, maxH: th * 0.42, max: 84 * m, min: 16, weight: 900, lh: 1 }); s += T(l, tx + tw / 2, ty + th * (a.length > 1 ? 0.4 + i * 0.4 : 0.62) + f.size * 0.2, { size: f.size, weight: 900, fill: darken(pr, 0.2), anchor: 'middle', extra: 'font-style="italic"' }); });
    s += '</g>';
    const rp = richPara(String(k.body || ''), W * 0.1, H * 0.335, W * 0.8, H * 0.05, { max: 34 * m, min: 14, weight: 500, fill: '#fff', acc: '#ffd400', accWeight: 900, anchor: 'middle', lh: 1.1 });
    s += `<g data-blk="body">${rp.svg.replace(/<text /g, '<text filter="url(#shs)" ')}</g>`;
    // cifras
    const items = (k.points || []).map((p) => String(p).split('|').map((x) => x.trim())).filter((a) => a[0]).slice(0, 3), ics = ['drop', 'check', 'flame'], px = [0.22, 0.5, 0.72];
    items.forEach((a, i) => {
      const cx = W * px[i], cy = H * (0.47 + (i % 2) * 0.03), n = fit(a[0], { maxW: 200 * m, maxH: 150 * m, max: 160 * m, min: 30, weight: 900, lh: 1 });
      s += `<g data-blk="p${i}">` + icon(ics[i % 3], cx - n.size * 0.5, cy - n.size * 0.55, n.size * 0.55, { color: '#fff', sw: 1.4 }) + T(a[0], cx, cy, { size: n.size, weight: 900, fill: '#fff', anchor: 'middle', extra: 'font-style="italic" filter="url(#shs)"' });
      const r2 = richPara(a[1] || '', cx - W * 0.14, cy + 14 * m, W * 0.28, H * 0.1, { max: 38 * m, min: 12, weight: 800, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.05 });
      s += r2.svg.replace(/<text /g, '<text font-style="italic" ') + '</g>';
    });
    // tiempo destacado
    const cy2 = H * 0.725;
    s += `<g data-blk="note">` + T(String(k.note || ''), W * 0.5, cy2 - 12 * m, { size: 38 * m, weight: 800, fill: '#fff', anchor: 'middle', extra: 'font-style="italic" filter="url(#shs)"' }) + '</g>';
    const bf = fit(String(k.big || '').toUpperCase(), { maxW: W * 0.5, maxH: H * 0.1, max: 120 * m, min: 24, weight: 900, lh: 1 });
    s += `<g data-blk="big">` + icon('clock', W * 0.5 - bf.w / 2 - 50 * m, cy2 + bf.size * 0.5, 80 * m, { color: '#ffd400', sw: 1.8 }) + T(String(k.big || '').toUpperCase(), W * 0.5 + 28 * m, cy2 + bf.size * 0.95, { size: bf.size, weight: 900, fill: '#ffd400', anchor: 'middle' }) + '</g>';
    const r3 = richPara(String(k.sideText || ''), W * 0.15, cy2 + bf.size * 1.12, W * 0.7, H * 0.05, { max: 32 * m, min: 12, weight: 500, fill: '#fff', acc: '#ffd400', accWeight: 900, anchor: 'middle', lh: 1.1 });
    s += `<g data-blk="sideText">${r3.svg.replace(/<text /g, '<text font-style="italic" ')}</g>`;
    // marca
    const nm = b.name || 'Tu Marca', parts = nm.split(/\s+/), w1 = parts.shift(), rest = parts.join(' '), nf = fit(nm.toUpperCase(), { maxW: W * 0.5, maxH: 80 * m, max: 76 * m, min: 18, weight: 900, lh: 1 }), by = H * 0.935;
    s += `<g data-blk="logo">` + (b.logo ? `<image href="${b.logo}" x="${W * 0.5 - nf.w / 2 - 80 * m}" y="${by - 60 * m}" width="${70 * m}" height="${90 * m}" preserveAspectRatio="xMidYMid meet"/>` : icon('flame', W * 0.5 - nf.w / 2 - 40 * m, by - 14 * m, 80 * m, { color: '#fff', sw: 1.6 })) + T(w1.toUpperCase(), W * 0.5 - nf.w / 2 + 6 * m, by, { size: nf.size, weight: 900, fill: '#ffd400' }) + (rest ? T(rest.toUpperCase(), W * 0.5 - nf.w / 2 + 6 * m + measure(w1.toUpperCase() + ' ', nf.size, 900), by, { size: nf.size, weight: 900, fill: '#fff' }) : '') + (b.slogan && b.slogan !== 'Tu eslogan aquí' ? T(b.slogan, W * 0.5 + 10 * m, by + 34 * m, { size: 28 * m, weight: 700, fill: '#fff', anchor: 'middle', extra: 'font-style="italic"' }) : '') + '</g>';
    return doc(c, '', s);
  },
};
