// SSOMA · gestión: residuos por color, tarjetas de bloqueo/estado, tránsito interno, plano de evacuación, paneles de obra y tuberías.
// Los pictogramas son los oficiales de la biblioteca; aquí solo se arman formas normadas (octógono PARE, aros, bandas) y texto.
import { doc } from '../engine/svg.js';
import { richPara, photoFrame } from '../engine/parts.js';
import { fit, T } from '../engine/util.js';
import { SYMBOLS } from '../ssoma/symbols.js';
import { signSvg, symOnly, nfpaSvg, COL } from '../ssoma/signs.js';

const symOf = (c, i = 0) => String(c.k.sym || '').split(',').map((s) => s.trim()).filter(Boolean)[i] || '';
const logo = (c, x, y, w, h) => (c.brand.logo ? `<g data-blk="logo"><image href="${c.brand.logo}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMaxYMid meet"/></g>` : '');
const para = (txt, x, y, w, h, o) => richPara(String(txt || ''), x, y, w, h, o);
const card = (W, H, m, bg = '#fff') => `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${10 * m}" y="${10 * m}" width="${W - 20 * m}" height="${H - 20 * m}" rx="${22 * m}" fill="${bg}" stroke="#111" stroke-width="${7 * m}"/>`;
const center = (txt, cx, y, w, h, o = {}) => { const f = fit(String(txt || ''), { maxW: w, maxH: h, max: o.max || 200, min: 16, weight: 900, lh: 1.04 }); let t = ''; f.lines.forEach((l, i) => { t += T(l, cx, y + f.size * 0.86 + i * f.size * 1.04, { size: f.size, weight: 900, fill: o.fill || '#111', anchor: 'middle' }); }); return { svg: t, h: f.lines.length * f.size * 1.04, size: f.size }; };
const splitPts = (k) => (k.points || []).map((p) => String(p).split('|').map((x) => x.trim()));

/* ───────────── Residuos: código de colores (NTP 900.058) ───────────── */
export const BINS = { azul: ['#0057b8', '#fff'], blanco: ['#ffffff', '#111'], amarillo: ['#f9c80e', '#111'], verde: ['#009a49', '#fff'], marron: ['#6b4226', '#fff'], rojo: ['#d71920', '#fff'], negro: ['#111111', '#fff'], gris: ['#8a9099', '#fff'] };
const binCol = (n) => BINS[String(n || 'azul').toLowerCase().replace('ó', 'o')] || BINS.azul;
export const ssResiduos = {
  id: 'ssResiduos', name: 'SSOMA · Residuos por color (tacho o panel de colores)', desc: 'Código de colores de residuos (NTP 900.058). Un tacho: elige color en «Nota», tipo en título y qué va en «Texto». Panel: lista de «color|Nombre|Contenido» en Puntos.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, pts = splitPts(k), sid = SYMBOLS.PF027 ? 'PF027' : (symOf(c) || '');
    let s = card(W, H, m);
    const x0 = 34 * m, y0 = 34 * m, iw = W - 68 * m, ih = H - 68 * m;
    if (pts.length) {
      const hh = ih * 0.16, tf = center(k.title || 'SEGREGACIÓN DE RESIDUOS', W / 2, y0 + hh * 0.18, iw - 80 * m, hh * 0.64, { max: 120 * m });
      s += `<g data-blk="title">${tf.svg}</g>`;
      const n = pts.length, gap = 18 * m, cw = (iw - 2 * 20 * m - gap * (n - 1)) / n, top = y0 + hh + 10 * m, chh = ih - hh - 30 * m;
      s += `<g data-blk="sign">`;
      const nsz = Math.min(...pts.map(([, name]) => fit(String(name || '').toUpperCase(), { maxW: cw - 14 * m, maxH: chh * 0.14, max: 64 * m, min: 16, weight: 900, lh: 1.04 }).size));
      pts.forEach(([col, name, what], i) => {
        const [bg, fg] = binCol(col), x = x0 + 20 * m + i * (cw + gap);
        s += `<rect x="${x}" y="${top}" width="${cw}" height="${chh}" rx="${16 * m}" fill="${bg}" stroke="#111" stroke-width="${5 * m}"/>`;
        if (sid) s += symOnly(sid, x + cw / 2, top + cw * 0.5 + 10 * m, cw * 0.62, fg, bg);
        const nf = center(String(name || '').toUpperCase(), x + cw / 2, top + cw * 0.9, cw - 14 * m, chh * 0.14, { fill: fg, max: nsz });
        s += nf.svg;
        const bp = para(what, x + 10 * m, top + cw * 0.9 + nf.h + 14 * m, cw - 20 * m, chh - cw * 0.9 - nf.h - 30 * m, { max: 34 * m, min: 10, weight: 700, fill: fg, acc: fg, accWeight: 900, anchor: 'middle', lh: 1.12 });
        s += `<g data-blk="body">${bp.svg}</g>`;
      });
      s += '</g>';
    } else {
      const [bg, fg] = binCol(k.note), th = ih * 0.3;
      s += `<rect x="${x0}" y="${y0}" width="${iw}" height="${ih - th - 14 * m}" fill="${bg}" stroke="#111" stroke-width="${6 * m}"/>`;
      if (sid) s += `<g data-blk="sign">${symOnly(sid, W / 2, y0 + (ih - th - 14 * m) / 2, Math.min(iw * 0.55, (ih - th) * 0.7), fg, bg)}</g>`;
      s += `<rect x="${x0}" y="${y0 + ih - th}" width="${iw}" height="${th}" fill="${bg}" stroke="#111" stroke-width="${6 * m}"/>`;
      const tf = center(String(k.title || 'RESIDUOS').toUpperCase(), W / 2, y0 + ih - th + th * 0.1, iw - 60 * m, th * (k.body ? 0.46 : 0.7), { fill: fg, max: 170 * m });
      s += `<g data-blk="title">${tf.svg}</g>`;
      const bp = para(k.body, x0 + 30 * m, y0 + ih - th + th * 0.1 + tf.h + 12 * m, iw - 60 * m, th * 0.4, { max: 58 * m, min: 12, weight: 700, fill: fg, acc: fg, accWeight: 900, anchor: 'middle', lh: 1.1 });
      s += `<g data-blk="body">${bp.svg}</g>`;
    }
    if (k.note && pts.length) s += `<g data-blk="note">` + T(String(k.note), W / 2, H - 20 * m, { size: 18 * m, weight: 500, fill: '#666', anchor: 'middle' }) + '</g>';
    return doc(c, '', s + logo(c, W - 250 * m, 44 * m, 200 * m, 80 * m));
  },
};

/* ───────────── Tarjeta de bloqueo / estado (LOTO, andamio, equipo fuera de servicio) ───────────── */
const TAG = { rojo: [COL.red, '#fff'], verde: [COL.green, '#fff'], amarillo: [COL.yellow, '#111'], azul: [COL.blue, '#fff'], negro: ['#111', '#fff'] };
export const ssTarjeta = {
  id: 'ssTarjeta', name: 'SSOMA · Tarjeta de bloqueo / estado (LOTO, andamio, equipo)', desc: 'Tarjeta con cabecera de color, mensaje grande y líneas para llenar (fecha, responsable, motivo…). Color en «Nota»; las líneas, en Puntos.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, [bg, fg] = TAG[String(k.note || 'rojo').toLowerCase()] || TAG.rojo, sid = symOf(c), fields = (k.points || []).length ? k.points : ['Fecha', 'Responsable', 'Motivo', 'Firma'];
    let s = card(W, H, m);
    const x0 = 34 * m, y0 = 34 * m, iw = W - 68 * m, ih = H - 68 * m, hh = ih * 0.2;
    s += `<rect x="${x0}" y="${y0}" width="${iw}" height="${hh}" fill="${bg}"/>`;
    const th = center(String(k.title || 'PELIGRO').toUpperCase(), W / 2, y0 + hh * 0.12, iw - 80 * m, hh * 0.76, { fill: fg, max: 230 * m });
    s += `<g data-blk="title">${th.svg}</g>`;
    const my = y0 + hh + 20 * m, mh = ih * 0.3;
    if (sid) s += `<g data-blk="sign">${signSvg(sid, x0 + iw * 0.2, my + mh / 2, Math.min(mh * 0.95, iw * 0.34))}</g>`;
    const mw = sid ? iw * 0.58 : iw - 40 * m, mx = sid ? x0 + iw * 0.4 : x0 + 20 * m, bf = center(String(k.body || '').toUpperCase(), mx + mw / 2, my, mw, mh, { max: 200 * m });
    s += `<g data-blk="body">${bf.svg}</g>`;
    const fy0 = my + mh + 24 * m, fh = (y0 + ih - fy0 - 40 * m) / fields.length;
    s += `<g data-blk="fields">`;
    fields.forEach((f, i) => { const y = fy0 + (i + 1) * fh - 8 * m; s += T(String(f), x0 + 20 * m, y - 6 * m, { size: Math.min(46 * m, fh * 0.42), weight: 800, fill: '#111' }) + `<line x1="${x0 + 20 * m}" y1="${y}" x2="${x0 + iw - 20 * m}" y2="${y}" stroke="#111" stroke-width="${3 * m}"/>`; });
    s += '</g>';
    return doc(c, '', s + logo(c, W - 250 * m, y0 + hh + 6 * m, 200 * m, 60 * m));
  },
};

/* ───────────── Tránsito interno (PARE, velocidad máxima, ceda el paso) ───────────── */
export const ssVial = {
  id: 'ssVial', name: 'SSOMA · Señal de tránsito interno (PARE, velocidad, ceda el paso)', desc: 'Señales viales de planta, obra o almacén con la geometría estándar. Tipo en «Nota»: pare, velocidad, ceda. En «Número grande» pon los km/h.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, tipo = String(k.note || 'pare').toLowerCase();
    let s = card(W, H, m, '#fff');
    const cx = W / 2, cy = H * 0.4, R = Math.min(W * 0.42, H * 0.3);
    s += `<g data-blk="sign">`;
    if (tipo.startsWith('vel')) {
      s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${COL.red}" stroke-width="${R * 0.2}"/>` + T(String(k.big || '20'), cx, cy + R * 0.3, { size: R * 0.95, weight: 900, fill: '#111', anchor: 'middle' });
    } else if (tipo.startsWith('ced')) {
      const t = R * 1.15, p = `${cx - t},${cy - t * 0.8} ${cx + t},${cy - t * 0.8} ${cx},${cy + t * 0.95}`;
      s += `<polygon points="${p}" fill="${COL.red}" stroke="${COL.red}" stroke-width="${R * 0.06}" stroke-linejoin="round"/><polygon points="${cx - t * 0.62},${cy - t * 0.62} ${cx + t * 0.62},${cy - t * 0.62} ${cx},${cy + t * 0.48}" fill="#fff"/>`;
    } else {
      const pts = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(cx + R * Math.cos(a) / Math.cos(Math.PI / 8)).toFixed(1)},${(cy + R * Math.sin(a) / Math.cos(Math.PI / 8)).toFixed(1)}`; }).join(' ');
      s += `<polygon points="${pts}" fill="${COL.red}" stroke="#fff" stroke-width="${R * 0.05}"/>` + T('PARE', cx, cy + R * 0.28, { size: R * 0.56, weight: 900, fill: '#fff', anchor: 'middle' });
    }
    s += '</g>';
    const def = tipo.startsWith('vel') ? 'VELOCIDAD MÁXIMA\nkm/h' : tipo.startsWith('ced') ? 'CEDA EL PASO' : 'PARE TOTAL', title = String(k.title || def).toUpperCase(), tf = center(title.replace('\n', ' '), cx, H * 0.4 + R * 1.3, W - 120 * m, H * 0.14, { max: 140 * m });
    s += `<g data-blk="title">${tf.svg}</g>`;
    const bp = para(k.body, 60 * m, H * 0.4 + R * 1.3 + tf.h + 20 * m, W - 120 * m, H * 0.12, { max: 56 * m, min: 12, weight: 700, fill: '#333', acc: '#111', accWeight: 900, anchor: 'middle', lh: 1.15 });
    return doc(c, '', s + `<g data-blk="body">${bp.svg}</g>` + logo(c, W - 250 * m, 44 * m, 200 * m, 80 * m));
  },
};

/* ───────────── Plano de evacuación ───────────── */
export const ssPlano = {
  id: 'ssPlano', name: 'SSOMA · Plano de evacuación (tu plano + leyenda oficial)', desc: 'Pon tu plano como foto (se ajusta al recuadro) y la leyenda con señales oficiales: salida, punto de reunión, extintor, botiquín, alarma. «Usted está aquí» marca la ubicación.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, wide = W > H * 1.1;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${10 * m}" y="${10 * m}" width="${W - 20 * m}" height="${H - 20 * m}" rx="${18 * m}" fill="#fff" stroke="#111" stroke-width="${7 * m}"/>`;
    const x0 = 30 * m, hh = H * (wide ? 0.13 : 0.09), iw = W - 60 * m;
    s += `<rect x="${x0}" y="${30 * m}" width="${iw}" height="${hh}" fill="${COL.green}"/>`;
    const tf = center(String(k.title || 'PLANO DE EVACUACIÓN').toUpperCase(), W / 2, 30 * m + hh * 0.14, iw - 80 * m, hh * 0.72, { fill: '#fff', max: 130 * m });
    s += `<g data-blk="title">${tf.svg}</g>`;
    const ty = 30 * m + hh + 16 * m, bh = H - ty - 30 * m, items = splitPts(k).length ? splitPts(k) : [['e-salida', 'Salida de emergencia'], ['e-reunion', 'Punto de reunión'], ['f-extintor', 'Extintor'], ['e-botiquin', 'Botiquín'], ['f-alarma', 'Pulsador de alarma']];
    const lw = wide ? iw * 0.24 : iw, ph = wide ? bh : bh * 0.7;
    s += photoFrame(c, c.photo || '', x0, ty, wide ? iw - lw - 16 * m : iw, ph, { r: 0, stroke: '#111', sw: 4 * m, label: 'Sube tu plano' });
    const lx = wide ? x0 + iw - lw : x0, ly = wide ? ty : ty + ph + 14 * m, lh = wide ? bh : bh - ph - 14 * m;
    s += `<g data-blk="legend"><rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" fill="#fff" stroke="#111" stroke-width="${4 * m}"/>`;
    const cols = wide ? 1 : 3, rows = Math.ceil((items.length + 1) / cols), cw = lw / cols, rh = Math.min(lh / rows, wide ? lh / 7 : lh / 2), isz = Math.min(rh * 0.82, cw * 0.28);
    items.concat([['__aqui', String(k.body || 'USTED ESTÁ AQUÍ')]]).forEach(([id, name], i) => {
      const col = i % cols, row = Math.floor(i / cols), x = lx + col * cw + 14 * m, y = ly + row * rh + rh / 2 + (wide ? 0 : 0);
      s += id === '__aqui' ? `<circle cx="${x + isz / 2}" cy="${y}" r="${isz * 0.36}" fill="${COL.red}" stroke="#fff" stroke-width="${isz * 0.06}"/>` : signSvg(id, x + isz / 2, y, isz);
      const f = fit(String(name).toUpperCase(), { maxW: cw - isz - 34 * m, maxH: rh * 0.8, max: 34 * m, min: 10, weight: 800, lh: 1.05 }); f.lines.forEach((l, j) => { s += T(l, x + isz + 12 * m, y - (f.lines.length - 1) * f.size * 0.52 + f.size * 0.34 + j * f.size * 1.05, { size: f.size, weight: 800, fill: '#111' }); });
    });
    s += '</g>';
    return doc(c, '', s + logo(c, W - 240 * m, 36 * m, 190 * m, hh * 0.8));
  },
};

/* ───────────── Panel de obra: días sin accidentes ───────────── */
export const ssDias = {
  id: 'ssDias', name: 'SSOMA · Panel «días sin accidentes»', desc: 'Contador grande de días sin accidentes con meta y récord. Cambia el número en «Número grande».',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080;
    let s = card(W, H, m, COL.green);
    const x0 = 34 * m, y0 = 34 * m, iw = W - 68 * m, ih = H - 68 * m;
    s += `<rect x="${x0}" y="${y0}" width="${iw}" height="${ih}" fill="none" stroke="#fff" stroke-width="${6 * m}" rx="${18 * m}"/>`;
    const tf = center(String(k.title || 'LLEVAMOS').toUpperCase(), W / 2, y0 + ih * 0.06, iw - 80 * m, ih * 0.13, { fill: '#fff', max: 120 * m });
    s += `<g data-blk="title">${tf.svg}</g>`;
    s += `<rect x="${x0 + iw * 0.12}" y="${y0 + ih * 0.22}" width="${iw * 0.76}" height="${ih * 0.4}" rx="${22 * m}" fill="#fff"/>`;
    const nf = center(String(k.big || '0'), W / 2, y0 + ih * 0.22 + ih * 0.02, iw * 0.7, ih * 0.36, { fill: '#111', max: 520 * m });
    s += `<g data-blk="big">${nf.svg}</g>`;
    s += `<g data-blk="sub">` + T(String(k.badge || 'DÍAS SIN ACCIDENTES'), W / 2, y0 + ih * 0.74, { size: Math.min(100 * m, (iw * 0.8) / Math.max(String(k.badge || 'DÍAS SIN ACCIDENTES').length * 0.62, 1)), weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    const bp = para(k.body, x0 + 40 * m, y0 + ih * 0.8, iw - 80 * m, ih * 0.15, { max: 52 * m, min: 12, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.15 });
    return doc(c, '', s + `<g data-blk="body">${bp.svg}</g>` + logo(c, W - 250 * m, 44 * m, 200 * m, 80 * m));
  },
};

/* ───────────── Panel de reglas / política / lista numerada ───────────── */
export const ssReglas = {
  id: 'ssReglas', name: 'SSOMA · Reglas de oro / política SSOMA (lista numerada)', desc: 'Título con banda de color y lista numerada grande. Color de la banda en «Nota» (rojo, azul, verde, amarillo, negro). Una regla por línea en Puntos.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, [bg, fg] = TAG[String(k.note || 'amarillo').toLowerCase()] || TAG.amarillo, pts = (k.points || []).map(String);
    let s = card(W, H, m);
    const x0 = 34 * m, y0 = 34 * m, iw = W - 68 * m, ih = H - 68 * m, hh = ih * 0.16;
    s += `<rect x="${x0}" y="${y0}" width="${iw}" height="${hh}" fill="${bg}"/>`;
    const tf = center(String(k.title || 'REGLAS DE ORO').toUpperCase(), W / 2, y0 + hh * 0.14, iw - 80 * m, hh * 0.72, { fill: fg, max: 130 * m });
    s += `<g data-blk="title">${tf.svg}</g>`;
    const top = y0 + hh + 24 * m, rh = (y0 + ih - top - 20 * m) / Math.max(pts.length, 1);
    s += `<g data-blk="list">`;
    pts.forEach((p, i) => {
      const y = top + i * rh, d = Math.min(rh * 0.7, 110 * m);
      s += `<circle cx="${x0 + 30 * m + d / 2}" cy="${y + rh / 2}" r="${d / 2}" fill="${bg}"/>` + T(String(i + 1), x0 + 30 * m + d / 2, y + rh / 2 + d * 0.18, { size: d * 0.55, weight: 900, fill: fg, anchor: 'middle' });
      const f = fit(p, { maxW: iw - d - 100 * m, maxH: rh * 0.86, max: 60 * m, min: 12, weight: 800, lh: 1.08 });
      f.lines.forEach((l, j) => { s += T(l, x0 + 30 * m + d + 24 * m, y + rh / 2 - (f.lines.length - 1) * f.size * 0.54 + f.size * 0.34 + j * f.size * 1.08, { size: f.size, weight: 800, fill: '#111' }); });
    });
    s += '</g>';
    return doc(c, '', s + logo(c, W - 250 * m, 44 * m, 200 * m, 70 * m));
  },
};

/* ───────────── Identificación de tuberías ───────────── */
export const PIPES = { rojo: [COL.red, '#fff'], verde: [COL.green, '#fff'], azul: [COL.blue, '#fff'], amarillo: [COL.yellow, '#111'], naranja: ['#f26b1d', '#111'], marron: ['#6b4226', '#fff'], gris: ['#8a9099', '#fff'], negro: ['#111', '#fff'] };
export const ssTuberia = {
  id: 'ssTuberia', name: 'SSOMA · Rótulo de tubería (color, contenido y flecha)', desc: 'Banda de color con el nombre del fluido y flecha de sentido del flujo. Color en «Nota»; sentido en «Texto lateral» (derecha / izquierda).',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, [bg, fg] = PIPES[String(k.note || 'azul').toLowerCase().replace('ó', 'o')] || PIPES.azul, left = String(k.sideText || 'derecha').toLowerCase().startsWith('i');
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    const ph = H * 0.5, py = (H - ph) / 2, ah = ph * 1.7, aw = Math.min(W * 0.2, ah * 0.9);
    const hy = H / 2, ty1 = hy - ah / 2, ty2 = hy + ah / 2, pts = left ? [[W, py], [aw, py], [aw, ty1], [0, hy], [aw, ty2], [aw, py + ph], [W, py + ph]] : [[0, py], [W - aw, py], [W - aw, ty1], [W, hy], [W - aw, ty2], [W - aw, py + ph], [0, py + ph]];
    s += `<g data-blk="sign"><polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${bg}" stroke="#111" stroke-width="${6 * m}" stroke-linejoin="round"/></g>`;
    const tx = left ? aw : 0, tw = W - aw, f = fit(String(k.title || 'AGUA').toUpperCase(), { maxW: tw - 100 * m, maxH: ph * 0.7, max: 300 * m, min: 18, weight: 900, lh: 1 });
    s += `<g data-blk="title">`; f.lines.forEach((l, i) => { s += T(l, tx + tw / 2, H / 2 - (f.lines.length - 1) * f.size * 0.5 + f.size * 0.34 + i * f.size, { size: f.size, weight: 900, fill: fg, anchor: 'middle' }); }); s += '</g>';
    if (k.body) s += `<g data-blk="body">` + T(String(k.body), W / 2, H - 40 * m, { size: Math.min(40 * m, (W - 100 * m) / Math.max(String(k.body).length * 0.56, 1)), weight: 700, fill: '#444', anchor: 'middle' }) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── Etiqueta SGA / GHS para envases y recipientes ───────────── */
export const ssEtiqueta = {
  id: 'ssEtiqueta', name: 'SSOMA · Etiqueta SGA para envases (pictogramas, palabra de advertencia, H y P)', desc: 'Etiqueta de recipiente según SGA: nombre del producto, rombo NFPA opcional, pictogramas oficiales, palabra de advertencia, indicaciones de peligro (Puntos), consejos de prudencia (Texto) y proveedor / teléfono de emergencia (Nota).',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1000, ids = String(k.sym || '').split(',').map((q) => q.trim()).filter((q) => SYMBOLS[q]).slice(0, 6), hz = (k.points || []).map(String);
    let s = card(W, H, m);
    const x0 = 30 * m, y0 = 30 * m, iw = W - 60 * m, ih = H - 60 * m, hh = ih * 0.2, warn = String(k.badge || 'PELIGRO').toUpperCase();
    let nx = x0 + 10 * m;
    if (k.nfpa) { const ds = hh * 0.92; s += `<g data-blk="nfpa">${nfpaSvg(String(k.nfpa).split('|'), x0 + 14 * m + ds / 2, y0 + hh / 2, ds)}</g>`; nx = x0 + ds + 40 * m; }
    const ww = Math.min(iw * 0.26, hh * 3.2), tw = x0 + iw - ww - 20 * m - nx, tf = center(String(k.title || 'PRODUCTO').toUpperCase().replace(/\n/g, ' '), nx + tw / 2, y0 + hh * 0.08, tw, hh * 0.84, { max: 130 * m });
    s += `<g data-blk="title">${tf.svg}</g>`;
    s += `<g data-blk="badge"><rect x="${x0 + iw - ww - 10 * m}" y="${y0 + hh * 0.12}" width="${ww}" height="${hh * 0.76}" fill="#fff" stroke="${COL.red}" stroke-width="${8 * m}" rx="${8 * m}"/>` + T(warn, x0 + iw - ww / 2 - 10 * m, y0 + hh * 0.12 + hh * 0.76 * 0.68, { size: Math.min(hh * 0.4, (ww * 0.88) / Math.max(warn.length * 0.66, 1)), weight: 900, fill: COL.red, anchor: 'middle' }) + '</g>';
    s += `<line x1="${x0}" y1="${y0 + hh}" x2="${x0 + iw}" y2="${y0 + hh}" stroke="#111" stroke-width="${5 * m}"/>`;
    const by = y0 + hh + 12 * m, foot = k.note ? ih * 0.1 : 0, bh = ih - hh - 24 * m - foot, lw = iw * (ids.length > 3 ? 0.46 : ids.length > 1 ? 0.4 : 0.28);
    const cols = Math.min(ids.length || 1, ids.length > 4 ? 3 : 2), rows = Math.ceil((ids.length || 1) / cols), ps = Math.min(lw / cols, bh / rows) * 0.94;
    s += `<g data-blk="sign">`;
    ids.forEach((id, i) => { const r = Math.floor(i / cols), inRow = Math.min(cols, ids.length - r * cols), cx = x0 + lw / 2 + (i % cols - (inRow - 1) / 2) * (lw / cols), cy = by + bh / rows * (r + 0.5); s += signSvg(id, cx, cy, ps * 1.05); });
    s += '</g>';
    const rx = x0 + lw + 24 * m, rw = iw - lw - 34 * m;
    s += `<g data-blk="points">` + T('INDICACIONES DE PELIGRO', rx, by + 34 * m, { size: 30 * m, weight: 900, fill: '#111' });
    const hl = Math.min(bh * 0.5 / Math.max(hz.length, 1), 70 * m);
    hz.forEach((h, i) => { const p = para(h, rx + 26 * m, by + 52 * m + i * hl, rw - 26 * m, hl, { max: 34 * m, min: 11, weight: 700, fill: '#111', acc: '#111', accWeight: 900, anchor: 'start', lh: 1.1 }); s += `<circle cx="${rx + 8 * m}" cy="${by + 52 * m + i * hl + 20 * m}" r="${7 * m}" fill="${COL.red}"/>` + p.svg; });
    s += '</g>';
    const py = by + 66 * m + Math.max(hz.length, 1) * hl;
    s += `<g data-blk="body">` + T('CONSEJOS DE PRUDENCIA', rx, py + 30 * m, { size: 30 * m, weight: 900, fill: '#111' }) + para(k.body, rx, py + 44 * m, rw, y0 + ih - foot - py - 50 * m, { max: 32 * m, min: 10, weight: 600, fill: '#222', acc: '#111', accWeight: 900, anchor: 'start', lh: 1.12 }).svg + '</g>';
    if (k.note) s += `<g data-blk="note"><line x1="${x0}" y1="${y0 + ih - foot}" x2="${x0 + iw}" y2="${y0 + ih - foot}" stroke="#111" stroke-width="${3 * m}"/>` + T(String(k.note), W / 2, y0 + ih - foot / 2 + 10 * m, { size: Math.min(30 * m, (iw - 40 * m) / Math.max(String(k.note).length * 0.52, 1)), weight: 700, fill: '#333', anchor: 'middle' }) + '</g>';
    return doc(c, '', s);
  },
};
