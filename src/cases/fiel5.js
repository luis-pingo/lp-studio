// Familia institucional "Poder Judicial" (P59–P87): ponente, saludo con foto enmarcada y conferencia.
import { doc } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const CF = 'Barlow Condensed';
const PF = 'Playfair Display';
const at = (c, i) => (c.photos || [])[i] || '';
const dashed = (label, x, y, w, h, col = '#7a7a7a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.06), weight: 700, fill: col, anchor: 'middle', opacity: 0.9 });
const tagline = (b) => (b.slogan && b.slogan !== 'Tu eslogan aquí' ? b.slogan : 'Humanizando el servicio de justicia');

/** Papel arrugado claro (textura de ruido) o diagonales suaves. */
function paper(W, H, kind = 'arrugado') {
  if (kind === 'diagonal') {
    let s = `<linearGradient id="jpd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ececec"/></linearGradient><rect width="${W}" height="${H}" fill="url(#jpd)"/>`;
    for (let i = -4; i < 12; i++) s += `<rect x="${i * W * 0.14}" y="${-H * 0.1}" width="${W * 0.05}" height="${H * 1.4}" fill="#fff" opacity=".6" transform="rotate(32 ${W / 2} ${H / 2})"/>`;
    return s;
  }
  return `<rect width="${W}" height="${H}" fill="#e6e6e6"/><filter id="jpn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .014" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 -.15"/></filter><rect width="${W}" height="${H}" filter="url(#jpn)" opacity=".75"/>`;
}

/** Banda inferior oliva con iconos y lema espaciado. */
function banda(c, text) {
  const { W, H, brand: b } = c, m = W / 1080, h = H * 0.052, y = H - h, ol = b.accent;
  let s = `<g data-blk="footer"><polygon points="0,${y + h * 0.18} ${W * 0.2},${y + h * 0.18} ${W * 0.215},${y} ${W},${y} ${W},${H} 0,${H}" fill="${ol}"/>`;
  [0, 1, 2].forEach((i) => { s += `<circle cx="${W * 0.05 + i * 40 * m}" cy="${y + h * 0.6}" r="${15 * m}" fill="#fff"/>`; });
  s += T(String(text).toUpperCase(), W * 0.6, y + h * 0.66, { size: 25 * m, weight: 500, fill: '#fff', anchor: 'middle', font: PF, ls: 7 * m }) + '</g>';
  return s;
}

/** Bloque de logo institucional (imagen o nombre en serif). */
function inst(c, cx, y, w, h, anchor = 'middle') {
  const img = at(c, 1) || c.brand.logo, m = c.W / 1080, b = c.brand;
  if (img) return `<g data-blk="logo"><image href="${img}" x="${cx - (anchor === 'middle' ? w / 2 : 0)}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${anchor === 'middle' ? 'xMidYMid' : 'xMinYMid'} meet"/></g>`;
  return `<g data-blk="logo">` + T((b.name || 'Institución').toUpperCase(), cx, y + h * 0.5, { size: 30 * m, weight: 700, fill: darken(c.brand.primary, 0.1), anchor, font: PF }) + `<rect x="${cx - (anchor === 'middle' ? 50 * m : 0)}" y="${y + h * 0.62}" width="${100 * m}" height="${4 * m}" rx="2" fill="${c.brand.accent}"/></g>`;
}

/* ───────────── P62 · Ponente en medio círculo ───────────── */
export const judicialPonente = {
  id: 'judicialPonente', name: 'Programa con ponente (medio círculo)', desc: 'Papel arrugado, título de programa, ponente en arco, tarjeta de nombre, tema y fecha en píldora.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, mar = b.primary, gray = '#3a3a3c';
    let s = paper(W, H);
    // transmisión
    s += `<g data-blk="badge"><polygon points="0,${H * 0.086} ${W * 0.52},${H * 0.086} ${W * 0.57},${H * 0.108} ${W * 0.52},${H * 0.13} 0,${H * 0.13}" fill="${b.accent}"/>` + T(String(k.badge || '').toUpperCase(), W * 0.09, H * 0.119, { size: 36 * m, weight: 700, fill: '#fff', font: CF }) + `<circle cx="${W * 0.4}" cy="${H * 0.108}" r="${22 * m}" fill="#fff"/><rect x="${W * 0.44}" y="${H * 0.1}" width="${46 * m}" height="${32 * m}" rx="${9 * m}" fill="#fff"/></g>`;
    s += inst(c, W * 0.8, H * 0.06, W * 0.3, H * 0.1);
    // título del programa
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), f1 = fit(tl[0] || '', { maxW: W * 0.72, maxH: H * 0.1, max: 170 * m, min: 30, weight: 800, lh: 1, font: CF }), f2 = fit(tl[1] || '', { maxW: W * 0.74, maxH: H * 0.12, max: 200 * m, min: 30, weight: 800, lh: 1, font: CF });
    s += `<g data-blk="title">` + T(tl[0] || '', W * 0.5, H * 0.17 + f1.size * 0.82, { size: f1.size, weight: 800, fill: gray, anchor: 'middle', font: CF, extra: 'filter="url(#shs)"' }) + T(tl[1] || '', W * 0.54, H * 0.17 + f1.size * 0.82 + f2.size * 0.86, { size: f2.size, weight: 800, fill: mar, anchor: 'middle', font: CF, extra: 'filter="url(#shs)"' }) + '</g>';
    // ponente en arco
    const cx = W * 0.5, cy = H * 0.64, r = W * 0.29;
    s += `<g data-blk="subphoto_0"><path d="M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} Z" fill="#c8c8cc"/>`;
    const sp = at(c, 0);
    s += (sp ? `<image href="${sp}" x="${cx - r * 0.7}" y="${cy - r * 1.45}" width="${r * 1.4}" height="${r * 1.45}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del ponente (PNG sin fondo)', cx - r * 0.6, cy - r * 1.1, r * 1.2, r * 1.05)) + '</g>';
    // tarjeta con nombre
    const nx = W * 0.21, ny = H * 0.64, nw = W * 0.58, nh = H * 0.105;
    s += `<g data-blk="big"><path d="M${nx},${ny + nh} V${ny + 14 * m} Q${nx},${ny} ${nx + 14 * m},${ny} H${nx + nw - 14 * m} Q${nx + nw},${ny} ${nx + nw},${ny + 14 * m} V${ny + nh} Z" fill="#fff" filter="url(#sh)"/>`;
    const nf = fit(String(k.big || '').toUpperCase(), { maxW: nw - 30 * m, maxH: nh * 0.4, max: 46 * m, min: 14, weight: 800, lh: 1, font: CF });
    s += T(String(k.big || '').toUpperCase(), W / 2, ny + nh * 0.36, { size: nf.size, weight: 800, fill: '#111', anchor: 'middle', font: CF }) + '</g>';
    const rp = richPara(k.body || '', nx + 24 * m, ny + nh * 0.46, nw - 48 * m, nh * 0.5, { max: 24 * m, min: 10, weight: 500, fill: '#222', acc: mar, accWeight: 800, anchor: 'middle', lh: 1.1 });
    s += `<g data-blk="body">${rp.svg}</g>`;
    // tema
    const tf = fit(String(k.note || '').toUpperCase(), { maxW: W * 0.78, maxH: H * 0.17, max: 70 * m, min: 18, weight: 800, lh: 1.02, font: CF });
    s += `<g data-blk="note">`; tf.lines.forEach((l, i) => { s += T(l, W / 2, H * 0.755 + tf.size * 0.85 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#0b0b0b', anchor: 'middle', font: CF }); }); s += '</g>';
    s += `<rect x="${W * 0.18}" y="${H * 0.872}" width="${W * 0.64}" height="${2 * m}" fill="${mar}"/>`;
    // fecha en píldora
    const py = H * 0.888, ph = H * 0.052;
    s += `<g data-blk="sideText"><rect x="${W * 0.195}" y="${py}" width="${W * 0.61}" height="${ph}" rx="${ph * 0.35}" fill="${mar}"/>` + icon('calendar', W * 0.25, py + ph / 2, ph * 0.65, { color: '#fff', sw: 1.6 });
    const df = fit(String(k.sideText || '').toUpperCase(), { maxW: W * 0.5, maxH: ph * 0.62, max: 48 * m, min: 12, weight: 700, lh: 1, font: CF });
    s += T(String(k.sideText || '').toUpperCase(), W * 0.545, py + ph / 2 + df.size * 0.33, { size: df.size, weight: 700, fill: '#fff', anchor: 'middle', font: CF }) + '</g>';
    s += banda(c, tagline(b));
    return doc(c, '', s);
  },
};

/* ───────────── P72 · Saludo con foto enmarcada ───────────── */
export const judicialSaludo = {
  id: 'judicialSaludo', name: 'Saludo institucional con foto enmarcada', desc: 'Fondo de diagonales suaves, logo, saludo en cursiva, subtítulo, foto en marco granate con fecha dorada.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, mar = b.primary;
    let s = paper(W, H, 'diagonal');
    s += inst(c, W / 2, H * 0.06, W * 0.4, H * 0.11);
    const tf = fit(k.title || '', { maxW: W * 0.86, maxH: H * 0.12, max: 110 * m, min: 24, weight: 800, lh: 1, font: PF });
    s += `<g data-blk="title">` + T(k.title || '', W / 2, H * 0.19 + tf.size * 0.8, { size: tf.size, weight: 800, fill: mar, anchor: 'middle', font: PF, extra: 'font-style="italic" filter="url(#shs)"' }) + '</g>';
    const rp = richPara(k.body || '', W * 0.08, H * 0.19 + tf.size * 1.12, W * 0.84, H * 0.09, { max: 40 * m, min: 14, weight: 500, fill: '#111', acc: mar, accWeight: 800, anchor: 'middle', lh: 1.2 });
    s += `<g data-blk="body">${rp.svg}</g>`;
    // marco
    const fx = W * 0.09, fy = H * 0.37, fw = W * 0.82, fh = H * 0.45;
    s += `<g data-blk="subphoto_0"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="${mar}" filter="url(#sh)"/><rect x="${fx + fw * 0.02}" y="${fy + fh * 0.012}" width="${fw * 0.96}" height="${fh * 0.82}" fill="#fff"/>`;
    const ph = at(c, 0), ix = fx + fw * 0.035, iy = fy + fh * 0.04, iw = fw * 0.93, ih = fh * 0.75;
    s += (ph ? `<image href="${ph}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice"/>` : dashed('Foto del evento', ix, iy, iw, ih)) + '</g>';
    s += `<g data-blk="badge">` + T(String(k.badge || '').split('').join(' '), W / 2, fy + fh * 0.93, { size: 50 * m, weight: 500, fill: '#e0a82e', anchor: 'middle', font: PF }) + '</g>';
    s += `<g data-blk="footer">` + [0, 1, 2].map((i) => `<circle cx="${W * 0.08 + i * 40 * m}" cy="${H * 0.953}" r="${15 * m}" fill="#8b8b90"/>`).join('') + T(tagline(b).toUpperCase(), W * 0.62, H * 0.958, { size: 24 * m, weight: 500, fill: '#6c6c70', anchor: 'middle', font: PF, ls: 5 * m }) + '</g>';
    return doc(c, '', s);
  },
};

/* ───────────── P60 · Conferencia con panel diagonal ───────────── */
export const judicialConferencia = {
  id: 'judicialConferencia', name: 'Conferencia con ponente (panel diagonal)', desc: 'Panel crema con logos, encabezado dorado, banda, título granate, fecha en píldora, datos y ponente sobre panel diagonal.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, mar = b.primary, gold = '#a8821b';
    let s = `<rect width="${W}" height="${H}" fill="#f7efe6"/>`;
    // panel diagonal derecho con ponente
    s += `<polygon points="${W * 0.62},0 ${W},0 ${W},${H} ${W * 0.57},${H}" fill="${mar}"/><polygon points="${W * 0.62},0 ${W},0 ${W},${H} ${W * 0.57},${H}" fill="#fff" opacity=".07"/>`;
    const sp = at(c, 0);
    s += '<g data-blk="subphoto_0">' + (sp ? `<image href="${sp}" x="${W * 0.55}" y="${H * 0.17}" width="${W * 0.45}" height="${H * 0.57}" preserveAspectRatio="xMidYMax meet"/>` : dashed('Foto del ponente (PNG sin fondo)', W * 0.62, H * 0.22, W * 0.34, H * 0.45, '#ffffff')) + '</g>';
    // tarjeta de logos
    s += `<g data-blk="logo"><path d="M${W * 0.14},0 H${W * 0.44} V${H * 0.1} Q${W * 0.44},${H * 0.14} ${W * 0.4},${H * 0.14} H${W * 0.18} Q${W * 0.14},${H * 0.14} ${W * 0.14},${H * 0.1} Z" fill="#fff" filter="url(#shs)"/>`;
    const lg = at(c, 1) || b.logo; s += (lg ? `<image href="${lg}" x="${W * 0.16}" y="${H * 0.012}" width="${W * 0.26}" height="${H * 0.11}" preserveAspectRatio="xMidYMid meet"/>` : T((b.name || '').toUpperCase(), W * 0.29, H * 0.07, { size: 26 * m, weight: 700, fill: mar, anchor: 'middle', font: PF })) + '</g>';
    // encabezado dorado
    const hf = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.56, maxH: H * 0.1, max: 54 * m, min: 16, weight: 800, lh: 1.05, font: CF });
    s += `<g data-blk="title">`; hf.lines.forEach((l, i) => { s += T(l, W * 0.055, H * 0.2 + hf.size * 0.85 + i * hf.size * hf.lh, { size: hf.size, weight: 800, fill: gold, font: CF }); }); s += '</g>';
    // banda gris con tipo de evento
    const by = H * 0.3;
    s += `<g data-blk="badge"><rect x="0" y="${by}" width="${W * 0.58}" height="${H * 0.045}" fill="#e4e1dc"/><polygon points="${W * 0.055},${by + H * 0.012} ${W * 0.075},${by + H * 0.0225} ${W * 0.055},${by + H * 0.033}" fill="${mar}"/>` + T(String(k.badge || '').toUpperCase(), W * 0.1, by + H * 0.03, { size: 30 * m, weight: 700, fill: '#7a766c', font: CF }) + '</g>';
    // tema
    const tf = fit(String(k.body || '').toUpperCase(), { maxW: W * 0.54, maxH: H * 0.17, max: 56 * m, min: 16, weight: 800, lh: 1.05, font: CF });
    s += `<g data-blk="body">`; tf.lines.forEach((l, i) => { s += T(l, W * 0.055, H * 0.375 + tf.size * 0.85 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: mar, font: CF }); }); s += '</g>';
    // fecha
    const dy = H * 0.545, dh = H * 0.07;
    s += `<g data-blk="sideText"><rect x="${W * 0.065}" y="${dy}" width="${W * 0.5}" height="${dh}" rx="${dh * 0.5}" fill="#e3dcd5"/><rect x="${W * 0.065}" y="${dy}" width="${dh * 1.4}" height="${dh}" rx="${dh * 0.3}" fill="${mar}"/>` + icon('calendar', W * 0.065 + dh * 0.7, dy + dh / 2, dh * 0.6, { color: '#fff', sw: 1.6 });
    String(k.sideText || '').toUpperCase().split('\n').forEach((l, i, a) => { s += T(l, W * 0.34, dy + dh / 2 + (i - (a.length - 1) / 2) * 30 * m + 10 * m, { size: 28 * m, weight: 700, fill: '#7a766c', anchor: 'middle', font: CF }); });
    s += '</g>';
    // datos con línea dorada
    const items = (k.points || []).map((p) => String(p).split('|').map((x) => x.trim())).filter((a) => a[0]).slice(0, 4), ly = H * 0.64;
    s += `<rect x="${W * 0.056}" y="${ly}" width="${3 * m}" height="${H * 0.25}" fill="${gold}"/>`;
    let y = ly;
    items.forEach((a, i) => {
      const h = H * 0.25 / Math.max(items.length, 1);
      s += `<g data-blk="p${i}"><circle cx="${W * 0.0575}" cy="${y + 6 * m}" r="${5 * m}" fill="${mar}"/>` + T(String(a[0]).toUpperCase(), W * 0.085, y + 18 * m, { size: 27 * m, weight: 800, fill: mar, font: CF });
      const rp = richPara(a[1] || '', W * 0.085, y + 30 * m, W * 0.45, h - 34 * m, { max: 22 * m, min: 10, weight: 500, fill: '#222', acc: mar, accWeight: 800, lh: 1.2 });
      s += rp.svg + '</g>'; y += h;
    });
    // ponente
    const nx = W * 0.53, ny = H * 0.6;
    s += `<g data-blk="big"><rect x="${nx}" y="${ny}" width="${W - nx}" height="${H * 0.14}" fill="${darken(mar, 0.08)}"/>`;
    const nf = fit(String(k.big || ''), { maxW: W - nx - 50 * m, maxH: 50 * m, max: 36 * m, min: 12, weight: 800, lh: 1 });
    s += T(String(k.big || ''), nx + 28 * m, ny + 38 * m, { size: nf.size, weight: 800, fill: '#fff' }) + '</g>';
    const rp = richPara(k.note || '', nx + 28 * m, ny + 50 * m, W - nx - 56 * m, H * 0.085, { max: 20 * m, min: 9, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.2 });
    s += `<g data-blk="note">${rp.svg}</g>`;
    s += banda({ ...c, W, H }, tagline(b));
    return doc(c, '', s);
  },
};
