// Familia de eventos y salud (P75, P99, P110): feria con formas orgánicas, salud con burbuja y cuadrícula 2×2.
import { doc, scene } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, darken, lighten, measure } from '../engine/util.js';

const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#777') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });

/** Contorno suave cerrado a partir de puntos relativos [[fx,fy],...]. */
function blob(x, y, w, h, pts) {
  const P = pts.map(([a, b]) => [x + a * w, y + b * h]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], n = P.length;
  let d = 'M' + mid(P[n - 1], P[0]).map((v) => v.toFixed(1)).join(',');
  for (let i = 0; i < n; i++) { const m = mid(P[i], P[(i + 1) % n]); d += ` Q${P[i][0].toFixed(1)},${P[i][1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`; }
  return d + 'Z';
}
const BLOB_A = [[0.02, 0.34], [0.5, 0.0], [0.98, 0.3], [0.86, 0.98], [0.2, 0.94]];
const BLOB_B = [[0.02, 0.06], [0.98, 0.06], [0.98, 0.94], [0.02, 0.94]];

/** Foto con forma orgánica, borde blanco y sombra de color desplazada. */
function blobPhoto(c, i, x, y, w, h, pts, shadow, label) {
  const id = 'bp' + i, d = blob(x, y, w, h, pts), src = at(c, i);
  return `<g data-blk="subphoto_${i}"><path d="${blob(x + w * 0.03, y + h * 0.05, w, h, pts)}" fill="${shadow}"/><path d="${d}" fill="#fff" stroke="#fff" stroke-width="${w * 0.035}" stroke-linejoin="round" filter="url(#sh)"/><clipPath id="${id}"><path d="${d}"/></clipPath>` + (src ? `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` : `<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e7e7e7"/>${T(label, x + w / 2, y + h / 2 + 8, { size: 28, weight: 700, fill: '#999', anchor: 'middle' })}</g>`) + '</g>';
}

/* ───────────── P75 · Feria con formas orgánicas ───────────── */
export const feriaColor = {
  id: 'feriaColor', name: 'Evento con formas orgánicas y tarjetas', desc: 'Fondo blanco y verde con curvas, banda de color con número, fotos con formas suaves, fecha y lugar, y dos tarjetas con listas.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, gr = b.primary, or = b.accent;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><linearGradient id="fcg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${darken(gr, 0.25)}"/><stop offset="1" stop-color="${lighten(gr, 0.15)}"/></linearGradient>`;
    s += `<path d="M${W * 0.8},0 H${W} V${H} H0 V${H * 0.66} Q${W * 0.18},${H * 0.66} ${W * 0.4},${H * 0.5} Q${W * 0.62},${H * 0.34} ${W * 0.74},${H * 0.2} Q${W * 0.8},${H * 0.1} ${W * 0.8},0 Z" fill="url(#fcg)"/>`;
    // logos
    const lg = b.logo || at(c, 3);
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.04}" y="${H * 0.03}" width="${W * 0.2}" height="${H * 0.08}" preserveAspectRatio="xMinYMid meet"/>` : T((b.name || 'Institución').toUpperCase(), W * 0.05, H * 0.075, { size: 26 * m, weight: 800, fill: '#7a7a7a', font: 'Playfair Display' })) + '</g>';
    // banda
    const by = H * 0.135, bh = H * 0.15;
    s += `<linearGradient id="fcb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${darken(or, 0.1)}"/><stop offset="1" stop-color="${lighten(or, 0.25)}"/></linearGradient><rect x="${W * 0.14}" y="${by}" width="${W * 0.5}" height="${bh}" fill="url(#fcb)"/><rect x="${W * 0.045}" y="${by - H * 0.03}" width="${W * 0.1}" height="${H * 0.03}" fill="${lighten(gr, 0.2)}" opacity=".9"/>`;
    s += `<g data-blk="badge"><linearGradient id="fcn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b3205f"/><stop offset="1" stop-color="#4b2a9a"/></linearGradient><rect x="${W * 0.04}" y="${by + bh * 0.2}" width="${W * 0.14}" height="${bh * 0.9}" fill="url(#fcn)" filter="url(#sh)"/>` + T(String(k.badge || ''), W * 0.11, by + bh * 0.2 + bh * 0.72, { size: 108 * m, weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    const tl = String(k.title || '').split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.33, maxH: bh * 0.4, max: 60 * m, min: 16, weight: 500, lh: 1 }), f2 = fit(tl[1] || '', { maxW: W * 0.33, maxH: bh * 0.42, max: 70 * m, min: 16, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(tl[0] || '', W * 0.2, by + bh * 0.42, { size: f1.size, weight: 500, fill: '#fff' }) + T(tl[1] || '', W * 0.2, by + bh * 0.42 + f2.size * 0.95, { size: f2.size, weight: 900, fill: '#fff' }) + '</g>';
    // fotos
    s += blobPhoto(c, 0, W * 0.54, H * 0.11, W * 0.44, H * 0.31, BLOB_A, '#c9d400', 'Foto principal');
    s += blobPhoto(c, 1, W * 0.5, H * 0.35, W * 0.22, H * 0.15, BLOB_B, '#c9d400', 'Foto 2').replace(/<path d="[^"]*" fill="#c9d400"\/>/, '');
    s += blobPhoto(c, 2, W * 0.76, H * 0.35, W * 0.22, H * 0.15, BLOB_B, '#2f5a2a', 'Foto 3');
    // nombre grande del evento
    const bl = String(k.big || '').toUpperCase().split('\n').filter(Boolean), bf = fit(bl.reduce((a, q) => (q.length > a.length ? q : a), ''), { maxW: W * 0.42, maxH: H * 0.06, max: 76 * m, min: 18, weight: 900, lh: 1 });
    s += `<g data-blk="big">`; bl.forEach((l, i) => { s += T(l, W * 0.07, H * 0.5 + i * bf.size * 0.98, { size: bf.size, weight: 900, fill: '#111', font: 'Barlow Condensed' }); }); s += '</g>';
    // fecha y lugar
    const dp = String(k.sideText || '').split('|').map((q) => q.trim()), dy = H * 0.69;
    s += `<g data-blk="sideText">` + T(dp[0] || '', W * 0.14, dy + 70 * m, { size: 118 * m, weight: 900, fill: '#fff', anchor: 'middle' }) + T((dp[1] || '').toUpperCase(), W * 0.235, dy + 24 * m, { size: 44 * m, weight: 900, fill: '#fff' }) + T(dp[2] || '', W * 0.235, dy + 70 * m, { size: 38 * m, weight: 500, fill: '#fff' }) + `<rect x="${W * 0.49}" y="${dy - 20 * m}" width="${2 * m}" height="${90 * m}" fill="#fff" opacity=".7"/></g>`;
    s += `<g data-blk="body">` + icon('pin', W * 0.54, dy + 28 * m, 60 * m, { color: '#fff', sw: 2 });
    const pl = richPara(String(k.body || ''), W * 0.575, dy - 20 * m, W * 0.4, 110 * m, { max: 40 * m, min: 14, weight: 700, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.15 });
    s += pl.svg.replace(/<text /g, '<text font-style="italic" ') + '</g>';
    // tarjetas
    const cards = (k.points || []).map((p) => String(p).split('|')).filter((a) => a[0]).slice(0, 2), cy = H * 0.8, ch = H * 0.135;
    cards.forEach((a, i) => {
      const x = W * (i ? 0.56 : 0.07), w = W * (i ? 0.37 : 0.46), items = String(a[1] || '').split(';').map((q) => q.trim()).filter(Boolean);
      s += `<g data-blk="p${i}"><rect x="${x}" y="${cy}" width="${w}" height="${ch}" rx="${36 * m}" fill="#fff" filter="url(#sh)"/><rect x="${x + 20 * m}" y="${cy - 28 * m}" width="${Math.min(w - 40 * m, measure(a[0], 30 * m, 800) + 70 * m)}" height="${52 * m}" rx="${26 * m}" fill="url(#fcb)"/>` + T(a[0], x + 55 * m, cy + 8 * m, { size: 30 * m, weight: 800, fill: '#fff' });
      const rp = richPara(items.map((q) => '• ' + q).join('\n'), x + 24 * m, cy + 34 * m, w - 44 * m, ch - 46 * m, { max: 27 * m, min: 9, weight: 500, fill: '#222', acc: gr, accWeight: 800, lh: 1.2 });
      s += rp.svg + '</g>';
    });
    const sp = richPara(String(k.note || ''), W * 0.08, H * 0.965, W * 0.84, H * 0.04, { max: 40 * m, min: 14, weight: 400, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.1, font: 'Playfair Display' });
    s += `<g data-blk="note">${sp.svg.replace(/<text /g, '<text font-style="italic" ')}</g>`;
    return doc(c, '', s);
  },
};

/* ───────────── P99 · Salud con burbuja amarilla ───────────── */
export const saludBurbuja = {
  id: 'saludBurbuja', name: 'Salud: foto, titular en píldora y burbuja', desc: 'Fondo lila con ola, foto a la derecha, titular con la última línea en píldora, burbuja amarilla con aviso y pie institucional.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pr = b.primary, ink = darken(pr, 0.35);
    let s = `<linearGradient id="sbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lighten(pr, 0.9)}"/><stop offset="1" stop-color="${lighten(pr, 0.75)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#sbg)"/>` + scene(c, W * 0.28, 0, W * 0.72, H * 0.86);
    s += `<linearGradient id="sbf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${lighten(pr, 0.88)}"/><stop offset=".45" stop-color="${lighten(pr, 0.88)}" stop-opacity="0"/></linearGradient><rect width="${W}" height="${H * 0.86}" fill="url(#sbf)"/>`;
    s += `<path d="M0,${H * 0.67} Q${W * 0.18},${H * 0.62} ${W * 0.35},${H * 0.72} Q${W * 0.6},${H * 0.82} ${W},${H * 0.76} V${H} H0 Z" fill="${lighten(pr, 0.1)}" opacity=".95"/><path d="M${W * 0.4},0 Q${W * 0.6},${H * 0.09} ${W},${H * 0.03} V0 Z" fill="${lighten(pr, 0.55)}" opacity=".7"/>`;
    const tl = String(k.title || '').split('\n').filter(Boolean), last = tl.length > 1 ? tl.pop() : '', f = fit(tl.join(' '), { maxW: W * 0.45, maxH: H * 0.2, max: 84 * m, min: 18, weight: 800, lh: 1.05 });
    s += `<g data-blk="title">`; let y = H * 0.17; tl.forEach((l) => { s += T(l, W * 0.09, y, { size: f.size, weight: 800, fill: ink }); y += f.size * 1.08; });
    if (last) { const lf = fit(last, { maxW: W * 0.42, maxH: H * 0.08, max: 100 * m, min: 20, weight: 800, lh: 1 }), pw = Math.min(W * 0.5, measure(last, lf.size, 800) + 60 * m); s += `<rect x="${W * 0.045}" y="${y - lf.size * 0.55}" width="${pw}" height="${lf.size * 1.3}" rx="${lf.size * 0.65}" fill="#fff"/>` + T(last, W * 0.045 + pw / 2, y + lf.size * 0.4, { size: lf.size, weight: 800, fill: lighten(pr, 0.0), anchor: 'middle' }); }
    s += '</g>';
    const bx = W * 0.07, by = H * 0.42, bw = W * 0.3, bh = H * 0.28;
    s += `<g data-blk="body"><path d="${blob(bx, by, bw, bh, [[0.05, 0.1], [0.55, 0.0], [0.98, 0.3], [0.9, 0.9], [0.3, 1.0], [0.0, 0.6]])}" fill="#f6cf24"/>`;
    const bp = richPara(String(k.body || ''), bx + bw * 0.14, by + bh * 0.2, bw * 0.72, bh * 0.6, { max: 32 * m, min: 11, weight: 500, fill: ink, acc: ink, accWeight: 900, anchor: 'middle', lh: 1.15 });
    s += bp.svg + '</g>';
    s += icon('check', bx + bw * 0.5, by + bh * 1.12, 70 * m, { color: lighten(pr, 0.55), sw: 2 }).replace('<g ', '<g opacity=".0" ');
    // institución
    const lg = at(c, 1) || b.logo, iy = H * 0.88;
    s += '<g data-blk="logo">' + (lg ? `<image href="${lg}" x="${W * 0.3}" y="${iy}" width="${W * 0.16}" height="${H * 0.1}" preserveAspectRatio="xMidYMid meet"/>` : icon('pin', W * 0.38, iy + H * 0.05, 74 * m, { color: '#fff', sw: 1.6 })) + `<rect x="${W * 0.485}" y="${iy + 8 * m}" width="${2 * m}" height="${H * 0.085}" fill="#fff" opacity=".8"/></g>`;
    const ip = richPara(String(k.big || ''), W * 0.51, iy + 6 * m, W * 0.3, H * 0.1, { max: 34 * m, min: 12, weight: 800, fill: '#fff', acc: '#fff', accWeight: 900, lh: 1.08 });
    s += `<g data-blk="big">${ip.svg.replace(/<text /g, '<text filter="url(#shs)" ')}</g>`;
    return doc(c, '', s);
  },
};

/* ───────────── P110 · Cuadrícula 2×2 tipo meme ───────────── */
export const memeGrid = {
  id: 'memeGrid', name: 'Cuadrícula 2×2 con marco (meme / comparación)', desc: 'Fondo oscuro, frase arriba y marco blanco redondeado con cuatro imágenes en dos columnas.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, bg = c.bg === 'claro' ? '#f2f2f2' : '#121218';
    let s = `<rect width="${W}" height="${H}" fill="${bg}"/>`;
    const tl = fit(String(k.title || ''), { maxW: W * 0.86, maxH: H * 0.1, max: 54 * m, min: 16, weight: 600, lh: 1.1, font: 'Archivo' });
    s += `<g data-blk="title">`; tl.lines.forEach((l, i) => { s += T(l, W / 2, H * 0.1 + i * tl.size * 1.15, { size: tl.size, weight: 600, fill: bg === '#121218' ? '#fff' : '#111', anchor: 'middle', font: 'Archivo' }); }); s += '</g>';
    const fx = W * 0.115, fy = H * 0.172, fw = W * 0.77, fh = H * 0.8;
    s += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="${28 * m}" fill="#fff"/>`;
    const ix = fx + 18 * m, iy = fy + 18 * m, iw = fw - 36 * m, ih = fh - 36 * m, cw = iw / 2, chh = ih / 2, cols = [b.accent === '#ffffff' ? '#e0aa1a' : b.accent, '#fff'];
    for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) {
      const i = r * 2 + q, x = ix + q * cw, y = iy + r * chh, src = at(c, i);
      s += `<g data-blk="subphoto_${i}"><rect x="${x}" y="${y}" width="${cw}" height="${chh}" fill="${cols[q]}"/>` + (src ? `<image href="${src}" x="${x}" y="${y}" width="${cw}" height="${chh}" preserveAspectRatio="xMidYMid ${q ? 'meet' : 'slice'}"/>` : T('Imagen ' + (i + 1), x + cw / 2, y + chh / 2 + 8, { size: 28 * m, weight: 700, fill: '#999', anchor: 'middle' })) + '</g>';
    }
    s += `<rect x="${ix}" y="${iy + chh - 1.5 * m}" width="${iw}" height="${3 * m}" fill="#8a6a3a" opacity=".7"/><rect x="${ix + cw - 1.5 * m}" y="${iy}" width="${3 * m}" height="${ih}" fill="#8a6a3a" opacity=".25"/>`;
    return doc(c, '', s);
  },
};
