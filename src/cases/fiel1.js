// Réplicas fieles de las referencias 142/143 (afiches azules de infraestructura) y 141 (anuncio de producto tecnológico).
import { doc } from '../engine/svg.js';
import { richPara } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const CF = 'Barlow Condensed';
const PF = 'Playfair Display';

/** Fondo azul con estrellas suaves (patrón de las referencias 142-145). */
function blueBg(W, H, b, id = 'stp') {
  const m = W / 1080, cell = 300 * m, bg = b.primary;
  const star = (cx, cy, r) => `M${cx},${cy - r} Q${cx + r * 0.1},${cy - r * 0.1} ${cx + r},${cy} Q${cx + r * 0.1},${cy + r * 0.1} ${cx},${cy + r} Q${cx - r * 0.1},${cy + r * 0.1} ${cx - r},${cy} Q${cx - r * 0.1},${cy - r * 0.1} ${cx},${cy - r} Z`;
  return `<rect width="${W}" height="${H}" fill="${bg}"/><pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><path d="${star(cell * 0.25, cell * 0.25, cell * 0.17)}" fill="#000" opacity=".085"/><path d="${star(cell * 0.75, cell * 0.75, cell * 0.17)}" fill="#000" opacity=".085"/></pattern><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
}

const ph = (c, i) => (c.photos || [])[i] || '';
const slot = (c, src, x, y, w, h, label) => src
  ? `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`
  : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lighten(c.brand.primary, 0.25)}"/>` + T(label, x + w / 2, y + h / 2, { size: Math.min(w, h) * 0.12, weight: 700, fill: '#ffffff', anchor: 'middle', opacity: 0.55 });

/* ───────────── 143 · Cuatro regiones (franjas inclinadas) ───────────── */
export const regionesFranjas = {
  id: 'regionesFranjas', name: 'Afiche azul con franjas de fotos', desc: 'Caja blanca con titular condensado, etiqueta lima, subtítulo y franjas inclinadas de fotos (las que quieras).',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, lime = b.accent, ink = b.primary;
    let s = blueBg(W, H, b);
    // caja blanca del titular
    const bx = W * 0.09, bw = W * 0.82, by = H * 0.137, bh = H * 0.127;
    s += `<g data-blk="title"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#f6f6f6"/>`;
    const tf = fit(String(k.title || '').toUpperCase(), { maxW: bw - 50 * m, maxH: bh - 24 * m, max: 150 * m, min: 30, weight: 800, lh: 1, font: CF });
    tf.lines.forEach((l, i) => { s += T(l, W / 2, by + (bh - tf.h) / 2 + tf.size * 0.82 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: ink, anchor: 'middle', font: CF }); });
    s += '</g>';
    // etiqueta lima
    const lw = W * 0.64, lx = (W - lw) / 2, ly = by + bh - 6 * m, lh2 = H * 0.082;
    s += `<g data-blk="badge"><rect x="${lx}" y="${ly}" width="${lw}" height="${lh2}" fill="${lime}"/>`;
    const lf = fit(String(k.badge || '').toUpperCase(), { maxW: lw - 40 * m, maxH: lh2 - 18 * m, max: 96 * m, min: 24, weight: 800, lh: 1, font: CF });
    s += T(String(k.badge || '').toUpperCase(), W / 2, ly + (lh2 - lf.h) / 2 + lf.size * 0.82, { size: lf.size, weight: 800, fill: ink, anchor: 'middle', font: CF }) + '</g>';
    // subtítulo con caja de contorno + párrafo
    let y = ly + lh2 + H * 0.05;
    if (k.note) {
      const nf = fit(k.note, { maxW: W * 0.78, maxH: 70 * m, max: 40 * m, min: 14, weight: 800, lh: 1 }), nw = nf.w + 36 * m, nh = nf.size * 1.5;
      s += `<g data-blk="note"><rect x="${W / 2 - nw / 2}" y="${y}" width="${nw}" height="${nh}" fill="none" stroke="${lime}" stroke-width="${2 * m}"/>` + T(k.note, W / 2, y + nh * 0.7, { size: nf.size, weight: 800, fill: lime, anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
      y += nh + 6 * m;
    }
    if (k.body) { const rp = richPara(k.body, W * 0.1, y, W * 0.8, H * 0.1, { max: 38 * m, min: 14, weight: 500, fill: '#fff', acc: lime, accWeight: 800, anchor: 'middle', lh: 1.25 }); s += rp.svg; y += rp.h; }
    // franjas inclinadas
    const n = Math.max(2, Math.min(8, (c.photos || []).length || 4)), top = Math.max(y + H * 0.02, H * 0.5), hh = H - top, lean = hh * 0.2, sw = W / n;
    s += '<defs>';
    for (let i = 0; i < n; i++) {
      const xl = i * sw, xr = (i + 1) * sw, tl = i === 0 ? 0 : xl + lean * 0.6, tr = i === n - 1 ? W : xr + lean * 0.6, bl = i === 0 ? 0 : xl - lean * 0.4, br = i === n - 1 ? W : xr - lean * 0.4;
      s += `<clipPath id="rg${i}"><polygon points="${tl},${top} ${tr},${top} ${br},${H} ${bl},${H}"/></clipPath>`;
    }
    s += '</defs>';
    for (let i = 0; i < n; i++) {
      const x0 = i * sw - lean * 0.5, ww = sw + lean * 1.1;
      s += `<g data-blk="subphoto_${i}"><g clip-path="url(#rg${i})">${slot(c, ph(c, i), x0, top, ww, hh, 'Foto ' + (i + 1))}</g></g>`;
    }
    for (let i = 1; i < n; i++) { const xl = i * sw; s += `<line x1="${xl + lean * 0.6}" y1="${top}" x2="${xl - lean * 0.4}" y2="${H}" stroke="#fff" stroke-width="${3 * m}" opacity=".9"/>`; }
    s += `<linearGradient id="rgf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.primary}"/><stop offset="1" stop-color="${b.primary}" stop-opacity="0"/></linearGradient><rect x="0" y="${top}" width="${W}" height="${hh * 0.22}" fill="url(#rgf)"/>`;
    return doc(c, '', s);
  },
};

/* ───────────── 142 · Cifra grande con foto en círculo ───────────── */
export const cifra = {
  id: 'cifra', name: 'Afiche azul con cifra gigante', desc: 'Etiqueta lima, cifra enorme, caja blanca, frase en cursiva, flecha y foto en óvalo con dos píldoras.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, lime = b.accent, ink = b.primary;
    let s = blueBg(W, H, b, 'stq');
    // foto principal (óvalo) + dos píldoras a la derecha
    const cx = W * 0.8, cy = H * 0.44, rx = W * 0.3, ry = H * 0.4;
    s += `<clipPath id="cf1"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g data-blk="photo"><g clip-path="url(#cf1)">${c.photo ? `<image href="${c.photo}" x="${cx - rx}" y="${cy - ry}" width="${rx * 2}" height="${ry * 2}" preserveAspectRatio="xMidYMid slice"/>` : `<rect x="${cx - rx}" y="${cy - ry}" width="${rx * 2}" height="${ry * 2}" fill="${lighten(b.primary, 0.25)}"/>` + T('Foto principal', cx, cy, { size: 40 * m, weight: 700, fill: '#fff', anchor: 'middle', opacity: 0.55 })}</g></g>`;
    [[0.755, 0.075, 0], [0.855, 0.075, 1]].forEach(([fy, fh, i]) => {
      const px = W * (0.65 + i * 0.02), pw = W - px + 20 * m, py = H * fy, pH = H * fh;
      s += `<clipPath id="cp${i}"><rect x="${px}" y="${py}" width="${pw}" height="${pH}" rx="${pH * 0.5}"/></clipPath><g data-blk="subphoto_${i}"><g clip-path="url(#cp${i})">${slot(c, ph(c, i), px, py, pw, pH, 'Foto ' + (i + 2))}</g></g>`;
    });
    // columna de texto
    const x0 = W * 0.12;
    const bf = fit(String(k.badge || '').toUpperCase(), { maxW: W * 0.4, maxH: H * 0.065, max: 76 * m, min: 20, weight: 800, lh: 1, font: CF }), bw = bf.w + 40 * m, bh = bf.size * 1.25;
    s += `<g data-blk="badge"><rect x="${x0}" y="${H * 0.118}" width="${bw}" height="${bh}" fill="${lime}"/>` + T(String(k.badge || '').toUpperCase(), x0 + bw / 2, H * 0.118 + bh * 0.82, { size: bf.size, weight: 800, fill: ink, anchor: 'middle', font: CF }) + '</g>';
    const tf = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.5, maxH: H * 0.06, max: 66 * m, min: 18, weight: 800, lh: 1, font: CF });
    s += `<g data-blk="title">` + T(String(k.title || '').toUpperCase(), x0 + 4 * m, H * 0.118 + bh + tf.size * 0.95, { size: tf.size, weight: 800, fill: '#fff', font: CF }) + '</g>';
    const bigY = H * 0.118 + bh + tf.size * 1.05, bigH = H * 0.3;
    const gf = fit(String(k.big || ''), { maxW: W * 0.44, maxH: bigH, max: 520 * m, min: 60, weight: 800, lh: 1, font: CF });
    s += `<g data-blk="big">` + T(String(k.big || ''), x0 - 6 * m, bigY + gf.size * 0.8, { size: gf.size, weight: 800, fill: '#f6f6f6', font: CF }) + '</g>';
    const pts = (k.points || []).map((p) => String(p).trim()).filter(Boolean);
    let y = bigY + gf.size * 0.86;
    if (pts[0]) {
      const mf = fit(pts[0].toUpperCase(), { maxW: W * 0.5, maxH: H * 0.1, max: 120 * m, min: 24, weight: 800, lh: 1, font: CF }), mw = mf.w + 36 * m, mh = mf.size * 1.12;
      s += `<g data-blk="p0"><rect x="${x0 - 4 * m}" y="${y}" width="${mw}" height="${mh}" fill="#f6f6f6"/>` + T(pts[0].toUpperCase(), x0 - 4 * m + mw / 2, y + mh * 0.82, { size: mf.size, weight: 800, fill: ink, anchor: 'middle', font: CF }) + '</g>'; y += mh;
    }
    if (pts[1]) { const sf = fit(pts[1], { maxW: W * 0.5, maxH: H * 0.08, max: 96 * m, min: 20, weight: 800, lh: 1, font: PF }); s += `<g data-blk="p1">` + T(pts[1], x0 + 8 * m, y + sf.size * 0.85, { size: sf.size, weight: 800, fill: '#f6f6f6', font: PF, extra: 'font-style="italic"' }) + '</g>'; y += sf.size * 1.0; }
    const ay = y + 6 * m, aw = W * 0.5;
    s += `<g data-blk="arrow"><rect x="${x0}" y="${ay}" width="${aw}" height="${6 * m}" fill="${lime}"/><polygon points="${x0 + aw},${ay - 20 * m} ${x0 + aw + 38 * m},${ay + 3 * m} ${x0 + aw},${ay + 26 * m}" fill="${lime}"/></g>`;
    y = ay + 70 * m;
    if (k.body) { const rp = richPara(k.body, x0, y, W * 0.46, H * 0.1, { max: 34 * m, min: 12, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.25 }); s += rp.svg.replace(/<text /g, '<text font-style="italic" '); }
    if (k.note) s += `<g data-blk="note">` + T(k.note, x0, H * 0.93, { size: 24 * m, weight: 500, fill: '#e8ecff', extra: 'font-style="italic"' }) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── 141 · Anuncio de producto tecnológico ───────────── */
export const productoTech = {
  id: 'productoTech', name: 'Anuncio de producto (tecnología)', desc: 'Producto grande con reflejo, título, modelo metálico, especificaciones con iconos, precio y web.',
  render(c) {
    const { W, H, pad, k, brand: b } = c, m = W / 1080, light = c.bg === 'claro', ac = b.accent;
    const base = light ? '#f2f3f5' : darken(b.primary, 0.82), ink = light ? '#111' : '#fff';
    let s = `<rect width="${W}" height="${H}" fill="${base}"/>`;
    // fondo de luces (foto de fondo difuminada o resplandores de marca)
    if (c.photo) s += `<g filter="url(#bl)" opacity=".85"><image href="${c.photo}" x="0" y="0" width="${W}" height="${H * 0.62}" preserveAspectRatio="xMidYMid slice"/></g>`;
    else s += `<radialGradient id="pg1" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${ac}" stop-opacity=".75"/><stop offset="1" stop-color="${ac}" stop-opacity="0"/></radialGradient><radialGradient id="pg2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${b.primary}" stop-opacity=".9"/><stop offset="1" stop-color="${b.primary}" stop-opacity="0"/></radialGradient><ellipse cx="${W * 0.2}" cy="${H * 0.2}" rx="${W * 0.5}" ry="${H * 0.3}" fill="url(#pg2)"/><ellipse cx="${W * 0.8}" cy="${H * 0.22}" rx="${W * 0.45}" ry="${H * 0.28}" fill="url(#pg1)"/>`;
    s += `<linearGradient id="pgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${base}" stop-opacity="0"/><stop offset=".72" stop-color="${base}"/></linearGradient><rect x="0" y="${H * 0.42}" width="${W}" height="${H * 0.58}" fill="url(#pgb)"/>`;
    // producto + reflejo
    const px = W * 0.1, pw = W * 0.8, py = H * 0.17, pH = H * 0.4, prod = (c.photos || [])[0];
    s += '<g data-blk="subphoto_0">';
    if (prod) {
      s += `<linearGradient id="pgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="pgm"><rect x="${px}" y="${py + pH}" width="${pw}" height="${pH * 0.5}" fill="url(#pgr)"/></mask>`;
      s += `<g mask="url(#pgm)"><g transform="translate(0 ${py * 2 + pH * 2}) scale(1 -1)"><image href="${prod}" x="${px}" y="${py}" width="${pw}" height="${pH}" preserveAspectRatio="xMidYMax meet"/></g></g>`;
      s += `<image href="${prod}" x="${px}" y="${py}" width="${pw}" height="${pH}" preserveAspectRatio="xMidYMax meet" filter="url(#sh)"/>`;
    } else s += `<rect x="${px}" y="${py}" width="${pw}" height="${pH}" rx="${24 * m}" fill="#fff" opacity=".08" stroke="#fff" stroke-opacity=".3" stroke-dasharray="14 10" stroke-width="${2 * m}"/>` + T('Producto (PNG sin fondo)', W / 2, py + pH / 2, { size: 40 * m, weight: 700, fill: ink, anchor: 'middle', opacity: 0.6 });
    s += '</g>';
    // logos superiores
    const mk = (c.photos || [])[1];
    s += '<g data-blk="subphoto_1">' + (mk ? `<image href="${mk}" x="${pad * 0.9}" y="${pad * 0.5}" width="${W * 0.3}" height="${H * 0.08}" preserveAspectRatio="xMinYMid meet"/>` : T('MARCA', pad, pad * 1.4, { size: 80 * m, weight: 900, fill: ink, opacity: 0.5, extra: 'font-style="italic"' })) + '</g>';
    s += '<g data-blk="logo">' + (b.logo ? `<image href="${b.logo}" x="${W - pad * 0.9 - W * 0.28}" y="${pad * 0.5}" width="${W * 0.28}" height="${H * 0.07}" preserveAspectRatio="xMaxYMid meet"/>` : T((b.name || '').toUpperCase(), W - pad * 0.9, pad * 1.3, { size: 54 * m, weight: 900, fill: ink, anchor: 'end', extra: 'font-style="italic"' }) + T((b.slogan || '').toUpperCase(), W - pad * 0.9, pad * 1.3 + 22 * m, { size: 14 * m, weight: 700, fill: ink, anchor: 'end', opacity: 0.8 })) + '</g>';
    if (k.badge) { const bf = fit(k.badge.toUpperCase(), { maxW: W * 0.3, maxH: 40 * m, max: 30 * m, min: 12, weight: 900, lh: 1 }); s += `<g data-blk="badge"><rect x="${pad * 0.9}" y="${H * 0.115}" width="${bf.w + 34 * m}" height="${bf.size * 1.8}" rx="${6 * m}" fill="${ac}"/>` + T(k.badge.toUpperCase(), pad * 0.9 + (bf.w + 34 * m) / 2, H * 0.115 + bf.size * 1.28, { size: bf.size, weight: 900, fill: textOn(ac), anchor: 'middle' }) + '</g>'; }
    // título y modelo
    const ty = H * 0.615;
    const tf = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.82, maxH: 70 * m, max: 50 * m, min: 14, weight: 500, lh: 1 });
    s += `<g data-blk="title">` + T(String(k.title || '').toUpperCase(), W / 2, ty + tf.size * 0.9, { size: tf.size, weight: 500, fill: ink, anchor: 'middle' }) + '</g>';
    const mf = fit(String(k.big || '').toUpperCase(), { maxW: W * 0.8, maxH: 190 * m, max: 190 * m, min: 30, weight: 900, lh: 1 });
    s += `<linearGradient id="pgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light ? '#222' : '#ffffff'}"/><stop offset="1" stop-color="${light ? '#666' : '#8e8e93'}"/></linearGradient><g data-blk="big">` + T(String(k.big || '').toUpperCase(), W / 2, ty + tf.size * 1.1 + mf.size * 0.86, { size: mf.size, weight: 900, fill: 'url(#pgt)', anchor: 'middle' }) + '</g>';
    // especificaciones (2 columnas) con iconos circulares
    const specs = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 6), sy = H * 0.775, colW = W * 0.31, rowH = H * 0.066;
    specs.forEach((p, i) => {
      const [lab, val] = p.split('|').map((x) => x.trim()), col = i % 2, row = Math.floor(i / 2), x = W * 0.08 + col * colW, y = sy + row * rowH, r = 26 * m;
      s += `<g data-blk="p${i}"><circle cx="${x + r}" cy="${y + r}" r="${r}" fill="none" stroke="${ink}" stroke-opacity=".7" stroke-width="${2 * m}"/><rect x="${x + r * 0.45}" y="${y + r * 0.55}" width="${r * 1.1}" height="${r * 0.9}" rx="${3 * m}" fill="none" stroke="${ink}" stroke-opacity=".85" stroke-width="${2 * m}"/>`;
      s += T((lab || '').toUpperCase(), x + r * 2 + 14 * m, y + r * 0.8, { size: 17 * m, weight: 400, fill: ink, opacity: 0.85 }) + T(val || '', x + r * 2 + 14 * m, y + r * 0.8 + 22 * m, { size: 21 * m, weight: 800, fill: ink }) + '</g>';
    });
    // precio
    if (k.body) {
      const [price, usd] = String(k.body).split('\n'), pw2 = W * 0.27, ph2 = H * 0.08, px2 = W * 0.69, py2 = H * 0.79;
      s += `<g data-blk="body"><rect x="${px2}" y="${py2}" width="${pw2}" height="${ph2}" rx="${10 * m}" fill="${ac}"/>`;
      const pf = fit(price || '', { maxW: pw2 - 30 * m, maxH: ph2 * 0.55, max: 44 * m, min: 14, weight: 900, lh: 1 });
      s += T(price || '', px2 + pw2 / 2, py2 + ph2 * 0.52, { size: pf.size, weight: 900, fill: textOn(ac), anchor: 'middle' }) + (usd ? T(usd, px2 + pw2 / 2, py2 + ph2 * 0.84, { size: 13 * m, weight: 700, fill: textOn(ac), anchor: 'middle', opacity: 0.9 }) : '') + '</g>';
    }
    // web + sello inferior derecho
    if (k.note) { const nf = fit(k.note, { maxW: W * 0.38, maxH: 30 * m, max: 22 * m, min: 10, weight: 700, lh: 1 }); s += `<g data-blk="note"><rect x="${pad * 0.9}" y="${H * 0.912}" width="${nf.w + 66 * m}" height="${38 * m}" rx="${19 * m}" fill="none" stroke="${ink}" stroke-width="${2 * m}"/>` + T(k.note, pad * 0.9 + 52 * m, H * 0.912 + 26 * m, { size: nf.size, weight: 700, fill: ink }) + '</g>'; }
    const st = (c.photos || [])[2];
    if (st) s += `<g data-blk="subphoto_2"><image href="${st}" x="${W * 0.74}" y="${H * 0.69}" width="${W * 0.22}" height="${H * 0.15}" preserveAspectRatio="xMidYMax meet"/></g>`;
    // marco de neón inferior
    s += `<clipPath id="pgc"><rect x="0" y="${H * 0.55}" width="${W}" height="${H * 0.45}"/></clipPath><rect x="${28 * m}" y="${28 * m}" width="${W - 56 * m}" height="${H - 56 * m}" rx="${60 * m}" fill="none" stroke="${ac}" stroke-width="${3 * m}" clip-path="url(#pgc)" opacity=".9"/>`;
    if (k.sideText) s += `<g data-blk="sideText">` + T(String(k.sideText).toUpperCase(), 54 * m, H * 0.7, { ls: 6 * m, size: 16 * m, weight: 500, fill: ink, anchor: 'middle', opacity: 0.35, extra: `transform="rotate(-90 ${54 * m} ${H * 0.7})"` }) + '</g>';
    return doc(c, '', s);
  },
};
