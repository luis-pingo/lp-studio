// Libro SSOMA: carteles de seguridad según NTP 399.010-1 / ISO 3864 / ISO 7010 y SGA-GHS (A4/A3).
import { doc } from '../engine/svg.js';
import { richPara } from '../engine/parts.js';
import { fit, T, measure } from '../engine/util.js';
import { SYMBOLS } from '../ssoma/symbols.js';
import { signSvg, nfpaSvg, kindStyle, stripePattern, STRIPES, COL, symOnly } from '../ssoma/signs.js';

const symOf = (c, i = 0) => String(c.k.sym || '').split(',').map((s) => s.trim()).filter(Boolean)[i] || '';
const logo = (c, x, y, w, h) => (c.brand.logo ? `<g data-blk="logo"><image href="${c.brand.logo}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMaxYMid meet"/></g>` : '');
const para = (txt, x, y, w, h, o) => richPara(String(txt || ''), x, y, w, h, o);
const border = (W, H, m, col = '#111', rx = 28) => `<rect x="${12 * m}" y="${12 * m}" width="${W - 24 * m}" height="${H - 24 * m}" rx="${rx * m}" fill="none" stroke="${col}" stroke-width="${10 * m}"/>`;
const ring = (id, cx, cy, size) => signSvg(id, cx, cy, size * 1.12);

/* ───────────── Cartel de seguridad (portador según NTP 399.010-1, fig. 9 y 10) ───────────── */
const CREAM = '#f1efc2', FOTO = '#cc2229';
/** Paleta del cartel: normal o fotoluminiscente (fondo crema, trazos rojos/verdes). */
const pal = (kind, foto, col) => { const st = kindStyle(kind), main = col || (kind === 'i' ? '#111' : (kind === 'g' ? COL.red : st.bg)), tx = kind === 'e' ? '#0a7a3d' : FOTO; return foto ? { page: CREAM, panel: 'none', panelFg: tx, line: tx, box: 'none', boxFg: tx, main } : { page: '#fff', panel: main, panelFg: '#fff', line: '#111', box: kind === 'w' ? st.bg : (col || st.bg), boxFg: st.fg, main }; };
const frame = (W, H, m, P) => `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${10 * m}" y="${10 * m}" width="${W - 20 * m}" height="${H - 20 * m}" rx="${22 * m}" fill="${P.page}" stroke="#111" stroke-width="${7 * m}"/>`;
export const ssCartel = {
  id: 'ssCartel', name: 'SSOMA · Cartel de seguridad (señal + texto)', desc: 'Señal y texto en portador rectangular según NTP 399.010-1: señal arriba (o a la izquierda) y rótulo del color de la señal. Cambia el símbolo desde la galería. Admite versión fotoluminiscente.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, sid = symOf(c), kind = sid ? ((SYMBOLS[sid] || {}).k || 'w') : 'i', P = pal(kind, c.bg === 'foto', (SYMBOLS[sid] || {}).col), wide = W > H * 1.1, sw = 7 * m;
    let s = frame(W, H, m, P);
    const x0 = 34 * m, y0 = 34 * m, iw = W - 68 * m, ih = H - 68 * m, panelSolid = kind === 'e' || kind === 'f';
    const textBox = (x, y, w, h) => {
      let t = `<g data-blk="title"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.box}" stroke="${P.page === '#fff' ? 'none' : P.line}" stroke-width="${sw}"/>`;
      const tf = fit(String(k.title || '').toUpperCase(), { maxW: w - 50 * m, maxH: h * (k.body ? 0.56 : 0.78), max: 170 * m, min: 20, weight: 900, lh: 1.05 }), bm = para(k.body, 0, 0, w - 60 * m, h * 0.34, { max: 70 * m, min: 12, weight: 800, fill: P.boxFg, acc: P.boxFg, accWeight: 900, anchor: 'middle', lh: 1.1 }), tot = tf.lines.length * tf.size * 1.05 + (k.body ? 14 * m + bm.h : 0), top = y + Math.max(8 * m, (h - tot) / 2);
      tf.lines.forEach((l, i) => { t += T(l, x + w / 2, top + tf.size * 0.85 + i * tf.size * 1.05, { size: tf.size, weight: 900, fill: P.boxFg, anchor: 'middle' }); }); t += '</g>';
      const bp = para(k.body, x + 30 * m, top + tf.lines.length * tf.size * 1.05 + 14 * m, w - 60 * m, h * 0.34, { max: 70 * m, min: 12, weight: 800, fill: P.boxFg, acc: P.boxFg, accWeight: 900, anchor: 'middle', lh: 1.1 });
      return t + `<g data-blk="body">${bp.svg}</g>`;
    };
    const panelBox = (x, y, w, h) => {
      let t = panelSolid || P.panel === 'none' && panelSolid ? '' : '';
      if (panelSolid) t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.panel}" stroke="${P.page === '#fff' ? 'none' : P.line}" stroke-width="${sw}"/>`;
      else if (P.page !== '#fff') t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${P.line}" stroke-width="${sw}"/>`;
      const sz = Math.min(w, h) * (panelSolid ? 0.78 : 0.82), cx = x + w / 2, cy = y + h / 2;
      t += `<g data-blk="sign">`;
      if (!sid) t += T(String(k.big || ''), cx, cy + sz * 0.22, { size: sz * 0.7, weight: 900, fill: '#111', anchor: 'middle' });
      else if (panelSolid) t += symOnly(sid, cx, cy, sz, P.panelFg, P.page, { foto: c.bg === 'foto' });
      else t += signSvg(sid, cx, cy, sz);
      return t + '</g>';
    };
    if (wide) { const pw = iw * 0.4, gap = 14 * m; s += panelBox(x0, y0, pw, ih) + textBox(x0 + pw + gap, y0, iw - pw - gap, ih); }
    else { const th = ih * (k.body ? 0.34 : 0.28), gap = 14 * m; s += panelBox(x0, y0, iw, ih - th - gap) + textBox(x0, y0 + ih - th, iw, th); }
    if (k.note) s += `<g data-blk="note">` + T(String(k.note), W / 2, H - 16 * m, { size: 16 * m, weight: 500, fill: '#666', anchor: 'middle' }) + '</g>';
    s += logo(c, W - 250 * m, 44 * m, 200 * m, 80 * m);
    return doc(c, '', s);
  },
};

/* ───────────── Extintor: número, agente, clases de fuego y flecha (como en los locales) ───────────── */
const flameP = (x, y, s, fg) => `<path d="M0,0 q-8,-16 2,-28 q2,10 10,12 q4,-10 -2,-20 q16,12 12,36 z" fill="${fg}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})"/>`;
/** Icono de clase de fuego (A sólidos, B líquidos, C eléctrico, D metales, K grasas de cocina) con su marca geométrica. */
const clsIcon = (cl, x, y, w, h, fg, bg, line) => {
  const m = h / 100, cx = x + w / 2 - 4 * m, cy = y + h / 2 + 8 * m, f = (dx, dy) => flameP(cx + dx * m, cy + dy * m, m * 1.35, fg);
  const ic = {
    A: `<path d="M${cx - 30 * m},${cy - 6 * m} H${cx + 2 * m} L${cx - 3 * m},${cy + 34 * m} H${cx - 25 * m} Z" fill="${fg}"/><rect x="${cx - 33 * m}" y="${cy - 12 * m}" width="${38 * m}" height="${6 * m}" fill="${fg}"/>` + f(24, 34) + f(10, 36),
    B: `<path d="M${cx - 30 * m},${cy - 14 * m} H${cx + 4 * m} L${cx + 12 * m},${cy - 4 * m} V${cy + 34 * m} H${cx - 30 * m} Z" fill="${fg}"/><rect x="${cx - 24 * m}" y="${cy - 26 * m}" width="${12 * m}" height="${12 * m}" fill="${fg}"/>` + f(26, 34),
    C: `<rect x="${cx - 24 * m}" y="${cy - 8 * m}" width="${34 * m}" height="${26 * m}" rx="${6 * m}" fill="${fg}"/><rect x="${cx - 18 * m}" y="${cy - 26 * m}" width="${6 * m}" height="${20 * m}" fill="${fg}"/><rect x="${cx - 2 * m}" y="${cy - 26 * m}" width="${6 * m}" height="${20 * m}" fill="${fg}"/><path d="M${cx - 7 * m},${cy + 18 * m} q0,20 16,20" fill="none" stroke="${fg}" stroke-width="${6 * m}"/>` + f(24, 36),
    D: `<circle cx="${cx - 8 * m}" cy="${cy + 4 * m}" r="${24 * m}" fill="${fg}"/><circle cx="${cx - 8 * m}" cy="${cy + 4 * m}" r="${10 * m}" fill="${bg}"/>` + f(24, 36),
    K: `<rect x="${cx - 32 * m}" y="${cy - 6 * m}" width="${42 * m}" height="${32 * m}" rx="${6 * m}" fill="${fg}"/><rect x="${cx + 8 * m}" y="${cy + 2 * m}" width="${26 * m}" height="${7 * m}" fill="${fg}"/>` + f(22, 36),
  }[cl] || '';
  const mx = x + w - 16 * m, my = y + 16 * m, sk = `fill="${bg}" stroke="${line}" stroke-width="${3 * m}"`;
  const star = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const r = (i % 2 ? 6 : 14) * m, an = i * Math.PI / 5 - Math.PI / 2; return (mx + r * Math.cos(an)).toFixed(1) + ',' + (my + r * Math.sin(an)).toFixed(1); }).join(' ');
  const mk = { A: `<polygon points="${mx - 14 * m},${my + 12 * m} ${mx + 14 * m},${my + 12 * m} ${mx},${my - 14 * m}" ${sk}/>`, B: `<rect x="${mx - 12 * m}" y="${my - 12 * m}" width="${24 * m}" height="${24 * m}" ${sk}/>`, C: `<circle cx="${mx}" cy="${my}" r="${13 * m}" ${sk}/>`, D: `<polygon points="${star}" ${sk}/>`, K: `<polygon points="${mx - 14 * m},${my} ${mx - 7 * m},${my - 13 * m} ${mx + 7 * m},${my - 13 * m} ${mx + 14 * m},${my} ${mx + 7 * m},${my + 13 * m} ${mx - 7 * m},${my + 13 * m}" ${sk}/>` }[cl] || '';
  return ic + mk + T(cl, mx, my + 6 * m, { size: 15 * m, weight: 900, fill: line, anchor: 'middle' });
};
export const ssExtintor = {
  id: 'ssExtintor', name: 'SSOMA · Extintor con número, agente y clases de fuego', desc: 'Rótulo de ubicación de extintor como el usado en locales: número, pictograma, tipo de agente, clases de fuego (A, B, C, D, K) y flecha. Admite versión fotoluminiscente.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, foto = c.bg === 'foto', fg = foto ? FOTO : '#fff', bgc = foto ? CREAM : COL.red, sw = 6 * m, exc = (SYMBOLS['f-extintor'] || {}).col || '#c8102e';
    let s = `<rect width="${W}" height="${H}" fill="${foto ? CREAM : '#fff'}"/>`;
    if (foto) s += `<rect x="${10 * m}" y="${10 * m}" width="${W - 20 * m}" height="${H - 20 * m}" fill="none" stroke="${FOTO}" stroke-width="${sw}"/>`;
    const x0 = 30 * m, y0 = 30 * m, iw = W - 60 * m, ih = H - 60 * m, gap = 10 * m, hh = k.badge ? ih * 0.11 : 0, bh = ih * 0.285, ph = ih - hh - bh - gap * (k.badge ? 2 : 1);
    const box = (x, y, w, h) => foto ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${FOTO}" stroke-width="${sw}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${exc}"/>`;
    if (k.badge) s += `<g data-blk="badge">${box(x0, y0, iw, hh)}` + T(String(k.badge).toUpperCase(), W / 2, y0 + hh * 0.77, { size: hh * 0.8, weight: 900, fill: fg, anchor: 'middle' }) + '</g>';
    const py = y0 + hh + (k.badge ? gap : 0);
    s += box(x0, py, iw, ph) + `<g data-blk="sign">${symOnly(symOf(c) || 'f-extintor', W * 0.46, py + ph * 0.5, Math.min(iw * 0.86, ph * 0.98), fg, CREAM, { foto })}</g>`;
    if (k.note) s += `<g data-blk="note">` + T(String(k.note).toUpperCase(), x0 + iw - 40 * m, py + ph - 36 * m, { size: Math.min(ph * 0.085, 70 * m), weight: 700, fill: fg, anchor: 'end' }) + '</g>';
    const by = py + ph + gap;
    s += box(x0, by, iw, bh);
    const cls = String(k.big || '').split(',').map((q) => q.trim().toUpperCase()).filter((q) => 'ABCDK'.includes(q) && q).slice(0, 5), arw = k.sideText ? bh * 0.7 : 0, tw = iw - arw - 50 * m;
    const tf = fit(String(k.title || 'EXTINTOR').toUpperCase(), { maxW: tw, maxH: bh * 0.3, max: 100 * m, min: 16, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(String(k.title || 'EXTINTOR').toUpperCase(), x0 + 28 * m, by + 14 * m + tf.size * 0.84, { size: tf.size, weight: 900, fill: fg }) + '</g>';
    const bf = fit(String(k.body || '').toUpperCase(), { maxW: tw, maxH: bh * 0.13, max: 40 * m, min: 10, weight: 700, lh: 1 });
    s += `<g data-blk="body">` + T(String(k.body || '').toUpperCase(), x0 + 28 * m, by + 14 * m + tf.size + bf.size * 0.9, { size: bf.size, weight: 700, fill: fg }) + '</g>';
    const cy0 = by + 14 * m + tf.size + bf.size + 16 * m, ch = by + bh - cy0 - 20 * m, cell = Math.min(ch * 1.1, tw / Math.max(cls.length, 1)), cw = cell * cls.length;
    if (cls.length) { s += `<g data-blk="classes"><rect x="${x0 + 28 * m}" y="${cy0}" width="${cw}" height="${ch}" rx="${10 * m}" fill="none" stroke="${fg}" stroke-width="${4 * m}"/>`; cls.forEach((cl, i) => { if (i) s += `<rect x="${x0 + 28 * m + i * cell - 2 * m}" y="${cy0}" width="${4 * m}" height="${ch}" fill="${fg}"/>`; s += clsIcon(cl, x0 + 28 * m + i * cell + 6 * m, cy0 + 4 * m, cell - 12 * m, ch - 8 * m, fg, bgc, fg); }); s += '</g>'; }
    if (k.sideText) { const d = String(k.sideText).toLowerCase(), rot = ({ abajo: 90, derecha: 0, izquierda: 180, arriba: -90 })[d] ?? 90, ax = x0 + iw - 28 * m - arw / 2, ay = by + bh / 2, as = arw * 0.95; s += `<g data-blk="arrow"><g transform="rotate(${rot} ${ax} ${ay})"><polygon points="${ax - as / 2},${ay - as * 0.15} ${ax + as * 0.06},${ay - as * 0.15} ${ax + as * 0.06},${ay - as * 0.4} ${ax + as / 2},${ay} ${ax + as * 0.06},${ay + as * 0.4} ${ax + as * 0.06},${ay + as * 0.15} ${ax - as / 2},${ay + as * 0.15}" fill="${fg}"/></g></g>`; }
    return doc(c, '', s);
  },
};

/* ───────────── Cartel de información (baños, puertas, áreas) ───────────── */
const INFO_COL = { verde: [COL.green, '#fff'], azul: [COL.blue, '#fff'], celeste: ['#1aa6a0', '#fff'], negro: ['#111', '#fff'], rojo: [COL.red, '#fff'], amarillo: [COL.yellow, '#111'], gris: ['#5b6770', '#fff'] };
export const ssInfo = {
  id: 'ssInfo', name: 'SSOMA · Cartel de información (baños, puertas, áreas)', desc: 'Rótulo rectangular con texto grande y pictograma opcional: servicios higiénicos, puertas, oficinas, almacén. Elige el color en «Nota».',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, [bg, fg] = INFO_COL[String(k.note || 'celeste').toLowerCase()] || INFO_COL.celeste, sid = symOf(c);
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${10 * m}" y="${10 * m}" width="${W - 20 * m}" height="${H - 20 * m}" rx="${10 * m}" fill="#fff" stroke="#111" stroke-width="${4 * m}"/><rect x="${34 * m}" y="${34 * m}" width="${W - 68 * m}" height="${H - 68 * m}" fill="${bg}"/>`;
    const x0 = 34 * m, y0 = 34 * m, iw = W - 68 * m, ih = H - 68 * m;
    const lines = String(k.title || '').toUpperCase().split('\n').filter(Boolean);
    if (sid) {
      const th = ih * 0.28, sz = Math.min(iw * 0.6, (ih - th) * 0.82);
      s += `<rect x="${x0 + iw * 0.12}" y="${y0 + ih * 0.05}" width="${iw * 0.76}" height="${ih - th - ih * 0.08}" fill="none" stroke="${fg}" stroke-width="${8 * m}"/><g data-blk="sign">${symOnly(sid, W / 2, y0 + ih * 0.05 + (ih - th - ih * 0.08) / 2, sz, fg, bg)}</g>`;
      const f = fit(lines.join(' '), { maxW: iw - 80 * m, maxH: th * 0.7, max: 150 * m, min: 18, weight: 900, lh: 1 });
      s += `<g data-blk="title">` + T(lines.join(' '), W / 2, y0 + ih - th * 0.28, { size: f.size, weight: 900, fill: fg, anchor: 'middle' }) + '</g>';
    } else {
      const sz = Math.min(...lines.map((l) => fit(l, { maxW: iw - 90 * m, maxH: ih / (lines.length + 0.6), max: 260 * m, min: 18, weight: 900, lh: 1 }).size));
      s += `<g data-blk="title">`; lines.forEach((l, i) => { s += T(l, W / 2, y0 + (ih - lines.length * sz * 1.08) / 2 + sz * 0.86 + i * sz * 1.08, { size: sz, weight: 900, fill: fg, anchor: 'middle' }); }); s += '</g>';
    }
    if (k.body) s += `<g data-blk="body">` + T(String(k.body), W / 2, H - 52 * m, { size: 34 * m, weight: 600, fill: fg, anchor: 'middle', opacity: 0.9 }) + '</g>';
    s += logo(c, W - 240 * m, 46 * m, 190 * m, 70 * m);
    return doc(c, '', s);
  },
};

/* ───────────── Peligro de sustancia química (NFPA 704 + SGA) ───────────── */
export const ssPeligroQuim = {
  id: 'ssPeligroQuim', name: 'SSOMA · Peligro de sustancia química (NFPA 704)', desc: 'Encabezado de peligro, rombo NFPA 704, nombre de la sustancia, nivel de peligro, pictogramas SGA, indicaciones y número UN.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W / 1.4, H) / 760 * 1.0, mw = W / 1024, mh = H / 768, u = Math.min(mw, mh);
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    s += `<rect x="${14 * u}" y="${14 * u}" width="${W - 28 * u}" height="${H - 28 * u}" rx="${40 * u}" fill="#fff" stroke="#111" stroke-width="${10 * u}"/><path d="M${19 * u},${H * 0.22} V${64 * u} Q${19 * u},${19 * u} ${64 * u},${19 * u} H${W - 64 * u} Q${W - 19 * u},${19 * u} ${W - 19 * u},${64 * u} V${H * 0.22} Z" fill="${COL.yellow}"/><rect x="${19 * u}" y="${H * 0.22}" width="${W - 38 * u}" height="${4 * u}" fill="#111"/>`;
    const tri = `<g data-blk="sign9"><polygon points="${W * 0.14},${H * 0.045} ${W * 0.22},${H * 0.185} ${W * 0.06},${H * 0.185}" fill="${COL.yellow}" stroke="#111" stroke-width="${9 * u}" stroke-linejoin="round"/><rect x="${W * 0.134}" y="${H * 0.088}" width="${14 * u}" height="${H * 0.055}" rx="${6 * u}" fill="#111"/><circle cx="${W * 0.14}" cy="${H * 0.16}" r="${8 * u}" fill="#111"/></g>`;
    s += tri + `<g data-blk="badge">` + T(String(k.badge || 'PELIGRO').toUpperCase(), W * 0.62, H * 0.178, { size: Math.min(H * 0.17, (W * 0.64) / Math.max(String(k.badge || 'PELIGRO').length * 0.68, 1)), weight: 900, fill: '#111', anchor: 'middle' }) + '</g>';
    const nf = String(k.nfpa || '3|0|0|W').split('|');
    s += `<g data-blk="nfpa">${nfpaSvg(nf, W * 0.205, H * 0.455, Math.min(W * 0.36, H * 0.47))}</g>`;
    // nombre de la sustancia
    const bx = W * 0.44, bw = W * 0.525, by = H * 0.25, bh = H * 0.33;
    s += `<g data-blk="title"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${26 * u}" fill="${COL.yellow}"/>`;
        const lines = String(k.title || '').split('\n').filter(Boolean), sz = Math.min(...lines.map((l) => fit(l, { maxW: bw - 40 * u, maxH: bh / (lines.length + 0.3), max: 110 * u, min: 18, weight: 900, lh: 1 }).size));
    lines.forEach((l, i) => { s += T(l, bx + bw / 2, by + (bh - lines.length * sz * 1.02) / 2 + sz * 0.84 + i * sz * 1.02, { size: sz, weight: 900, fill: '#111', anchor: 'middle' }); }); s += '</g>';
    // barra de nivel
    const ny = H * 0.605, nh = H * 0.075;
    s += `<g data-blk="big"><rect x="${bx}" y="${ny}" width="${bw}" height="${nh}" rx="${nh * 0.3}" fill="#111"/>` + T(String(k.big || '').toUpperCase(), bx + bw / 2, ny + nh * 0.72, { size: Math.min(nh * 0.7, (bw - 40 * u) / Math.max(String(k.big || '').length * 0.66, 1)), weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    // pictogramas
    const ids = String(k.sym || 'ghs-toxico,ghs-ambiente').split(',').map((q) => q.trim()).filter(Boolean).slice(0, 3);
    const avail = W * 0.38, psz = Math.min(W * 0.18, H * 0.25, (avail / Math.max(ids.length, 1)) * 0.94), x0p = W * 0.035;
    ids.forEach((id, i) => { s += `<g data-blk="sign${i}">${ring(id, x0p + (avail / ids.length) * (i + 0.5), H * 0.82, psz)}</g>`; });
    // indicaciones
    const items = (k.points || []).map((p) => String(p)).filter(Boolean).slice(0, 4), tx = bx + 40 * u, ty = H * 0.7, th = H * 0.225;
    s += `<rect x="${bx - 6 * u}" y="${ty - 8 * u}" width="${4 * u}" height="${th + 16 * u}" fill="#111"/>`;
    const lh = th / Math.max(items.length, 1);
    items.forEach((t, i) => { const y = ty + i * lh; s += `<g data-blk="p${i}"><circle cx="${tx - 8 * u + 0}" cy="${y + lh * 0.2}" r="${11 * u}" fill="${COL.yellow}"/>` + para(t, tx + 18 * u, y, bw * 0.62 - 20 * u, lh, { max: 34 * u, min: 11, weight: 600, fill: '#111', acc: '#111', accWeight: 900, lh: 1.1 }).svg + '</g>'; });
    // UN
    if (k.sideText) { const ux = W * 0.8, uy = H * 0.76, uw = W * 0.175, uh = H * 0.165, gid = ids[0] || 'ghs-toxico', us = Math.min((uw * 0.4) / Math.max(String(k.sideText).length * 0.6, 1), uh * 0.28); s += `<g data-blk="sideText"><rect x="${ux}" y="${uy}" width="${uw}" height="${uh}" rx="${14 * u}" fill="#fff" stroke="#111" stroke-width="${4 * u}"/><g transform="translate(${ux + uw * 0.27} ${uy + uh * 0.5})">${signSvg(gid, 0, 0, uh * 0.78)}</g>` + T(String(k.sideText).toUpperCase(), ux + uw * 0.74, uy + uh * 0.6, { size: us, weight: 900, fill: '#111', anchor: 'middle' }) + '</g>'; }
    if (k.note) s += `<g data-blk="note">` + T(String(k.note), W / 2, H - 22 * u, { size: 14 * u, weight: 500, fill: '#555', anchor: 'middle' }) + '</g>';
    s += logo(c, W - 250 * u, 26 * u, 200 * u, 70 * u);
    return doc(c, '', s);
  },
};

/* ───────────── Señal múltiple (varias señales con su texto) ───────────── */
export const ssMultiple = {
  id: 'ssMultiple', name: 'SSOMA · Cartel múltiple (peligro, obligación, prohibición)', desc: 'Varias señales ordenadas por importancia, cada una con su texto, sobre un mismo portador rectangular.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${14 * m}" y="${14 * m}" width="${W - 28 * m}" height="${H - 28 * m}" rx="${34 * m}" fill="#fff" stroke="#111" stroke-width="${14 * m}"/>`;
    const head = H * 0.14;
    s += `<g data-blk="badge"><path d="M${14 * m},${head} V${48 * m} Q${14 * m},${14 * m} ${48 * m},${14 * m} H${W - 48 * m} Q${W - 14 * m},${14 * m} ${W - 14 * m},${48 * m} V${head} Z" fill="#111"/>` + T(String(k.title || 'ZONA DE TRABAJO').toUpperCase(), W / 2, head * 0.7, { size: Math.min(head * 0.58, (W * 0.88) / Math.max(String(k.title || 'ZONA DE TRABAJO').length * 0.64, 1)), weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    const rows = (k.points || []).map((p) => String(p).split('|').map((q) => q.trim())).filter((a) => SYMBOLS[a[0]]).slice(0, 6), n = Math.max(rows.length, 1), area = H - head - 60 * m, rh = Math.min(area / n, H * 0.22), y0 = head + 34 * m;
    rows.forEach((a, i) => {
      const y = y0 + i * rh, sz = rh * 0.84, st = kindStyle(SYMBOLS[a[0]].k);
      s += `<g data-blk="sign${i}">${signSvg(a[0], 60 * m + sz / 2, y + rh / 2, sz)}</g><g data-blk="p${i}"><rect x="${100 * m + sz}" y="${y + rh * 0.12}" width="${W - 150 * m - sz}" height="${rh * 0.76}" rx="${20 * m}" fill="${st.bg}" stroke="${st.bg === '#fff' ? COL.red : 'none'}" stroke-width="${6 * m}"/>`;
      const f = fit(String(a[1] || SYMBOLS[a[0]].n).toUpperCase(), { maxW: W - 220 * m - sz, maxH: rh * 0.62, max: 70 * m, min: 14, weight: 900, lh: 1.05 });
      f.lines.forEach((l, j) => { s += T(l, 100 * m + sz + (W - 150 * m - sz) / 2, y + rh / 2 - (f.lines.length - 1) * f.size * 0.52 + f.size * 0.34 + j * f.size * 1.05, { size: f.size, weight: 900, fill: st.fg, anchor: 'middle' }); }); s += '</g>';
    });
    if (k.note) s += `<g data-blk="note">` + T(String(k.note), W / 2, H - 24 * m, { size: 22 * m, weight: 500, fill: '#555', anchor: 'middle' }) + '</g>';
    s += logo(c, W - 250 * m, head + 6 * m, 200 * m, 70 * m);
    return doc(c, '', s);
  },
};

/* ───────────── Panel de EPP obligatorio / pictogramas en filas ───────────── */
export const ssPanel = {
  id: 'ssPanel', name: 'SSOMA · Panel de señales (EPP, GHS…)', desc: 'Título y filas de señales con su nombre debajo, centradas (3+4, 4+4…), con marco grueso del color de la señal. Sirve para EPP obligatorio, pictogramas SGA o zonas.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, items = (k.points || []).map((p) => String(p).split('|').map((q) => q.trim())).filter((a) => SYMBOLS[a[0]]).slice(0, 12), n = Math.max(items.length, 1);
    const kind = (items[0] && SYMBOLS[items[0][0]].k) || 'm', st = kindStyle(kind), band = kind === 'g' ? COL.red : (st.bg === '#fff' ? '#111' : st.bg), ink = kind === 'w' ? '#111' : band;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${16 * m}" y="${16 * m}" width="${W - 32 * m}" height="${H - 32 * m}" fill="#fff" stroke="${band}" stroke-width="${30 * m}"/>`;
    const head = H * 0.15, tf = fit(String(k.title || 'USO DE EPP OBLIGATORIO').toUpperCase(), { maxW: W * 0.82, maxH: head * 0.6, max: 110 * m, min: 18, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(String(k.title || 'USO DE EPP OBLIGATORIO').toUpperCase(), W / 2, 54 * m + head * 0.62, { size: tf.size, weight: 900, fill: ink, anchor: 'middle' }) + '</g>';
    const per = 4, rowsN = Math.ceil(n / per), sizes = Array.from({ length: rowsN }, (_, i) => Math.floor(n / rowsN) + (i >= rowsN - (n % rowsN) ? 1 : 0)), gy = 54 * m + head + 10 * m, gh = H - gy - 80 * m, ch = gh / rowsN, cw = (W - 120 * m) / per, sz = Math.min(cw * 0.76, ch * 0.66);
    let idx = 0;
    sizes.forEach((cnt, r) => {
      for (let j = 0; j < cnt; j++, idx++) {
        const a = items[idx]; if (!a) break;
        const cx = W / 2 + (j - (cnt - 1) / 2) * cw, cy = gy + r * ch + ch * 0.4;
        s += `<g data-blk="sign${idx}">${signSvg(a[0], cx, cy, sz)}</g><g data-blk="p${idx}">`;
        const f = fit(String(a[1] || SYMBOLS[a[0]].n).toUpperCase(), { maxW: cw - 14 * m, maxH: ch * 0.26, max: 44 * m, min: 10, weight: 800, lh: 1.05 });
        f.lines.forEach((l, q) => { s += T(l, cx, cy + sz / 2 + 14 * m + f.size * 0.85 + q * f.size * 1.05, { size: f.size, weight: 800, fill: ink, anchor: 'middle' }); }); s += '</g>';
      }
    });
    if (k.note) s += `<g data-blk="note">` + T(String(k.note), W / 2, H - 52 * m, { size: 24 * m, weight: 600, fill: '#333', anchor: 'middle' }) + '</g>';
    s += logo(c, W - 250 * m, H - 120 * m, 200 * m, 70 * m);
    return doc(c, '', s);
  },
};

/* ───────────── Franja de seguridad con señal ───────────── */
export const ssFranja = {
  id: 'ssFranja', name: 'SSOMA · Franjas de seguridad con señal y mensaje', desc: 'Marco de franjas a 45° (amarillo/negro para peligro, rojo/blanco para prohibición, azul o verde) con la señal y el mensaje en el centro.',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, id = symOf(c), kind = (SYMBOLS[id] || {}).k || 'w', [c1, c2] = STRIPES[kind] || STRIPES.w, st = kindStyle(kind), wide = W > H * 1.1;
    const fb = Math.min(W, H) * 0.075, sw = fb / 3;
    let s = `<defs>${stripePattern('ssfr', c1, c2, sw)}</defs><rect width="${W}" height="${H}" fill="url(#ssfr)"/><rect x="${fb}" y="${fb}" width="${W - 2 * fb}" height="${H - 2 * fb}" rx="${20 * m}" fill="#fff" stroke="#111" stroke-width="${8 * m}"/>`;
    const iw = W - 2 * fb, ih = H - 2 * fb;
    if (wide) {
      const sz = Math.min(ih * 0.72, iw * 0.38), cx = fb + iw * 0.06 + sz / 2, cy = H / 2;
      s += `<g data-blk="sign">${signSvg(id, cx, cy, sz)}</g>`;
      const tx = cx + sz / 2 + 50 * m, tw = W - fb - tx - 40 * m, tf = fit(String(k.title || '').toUpperCase(), { maxW: tw, maxH: ih * 0.5, max: 150 * m, min: 18, weight: 900, lh: 1.04 });
      s += `<g data-blk="title">`; tf.lines.forEach((l, i) => { s += T(l, tx + tw / 2, cy - tf.lines.length * tf.size * 0.52 + tf.size * 0.84 + i * tf.size * 1.04, { size: tf.size, weight: 900, fill: '#111', anchor: 'middle' }); }); s += '</g>';
      const bp = para(k.body, tx, cy + tf.lines.length * tf.size * 0.52 + 12 * m, tw, ih * 0.2, { max: 44 * m, min: 12, weight: 600, fill: '#333', acc: '#111', accWeight: 900, anchor: 'middle', lh: 1.15 });
      s += `<g data-blk="body">${bp.svg}</g>`;
    } else {
      const sz = Math.min(iw * 0.6, ih * 0.42), cx = W / 2, cy = fb + ih * 0.1 + sz / 2;
      s += `<g data-blk="sign">${signSvg(id, cx, cy, sz)}</g>`;
      const tf = fit(String(k.title || '').toUpperCase(), { maxW: iw - 60 * m, maxH: ih * 0.28, max: 150 * m, min: 18, weight: 900, lh: 1.04 });
      s += `<g data-blk="title">`; tf.lines.forEach((l, i) => { s += T(l, W / 2, cy + sz / 2 + 40 * m + tf.size * 0.84 + i * tf.size * 1.04, { size: tf.size, weight: 900, fill: '#111', anchor: 'middle' }); }); s += '</g>';
      const bp = para(k.body, fb + 40 * m, cy + sz / 2 + 60 * m + tf.lines.length * tf.size * 1.04, iw - 80 * m, ih * 0.16, { max: 46 * m, min: 12, weight: 600, fill: '#333', acc: '#111', accWeight: 900, anchor: 'middle', lh: 1.15 });
      s += `<g data-blk="body">${bp.svg}</g>`;
    }
    return doc(c, '', s);
  },
};

/* ───────────── Evacuación: salida / ruta con flecha ───────────── */
export const ssEvacuacion = {
  id: 'ssEvacuacion', name: 'SSOMA · Evacuación (salida, ruta o punto de reunión con flecha)', desc: 'Portador verde con pictograma, flecha direccional y texto en español (y opcional en inglés).',
  render(c) {
    const { W, H, k } = c, m = Math.min(W, H) / 1080, id = symOf(c) || 'e-salida', wide = W > H * 1.1, dir = String(k.note || 'izquierda').toLowerCase();
    let s = `<rect width="${W}" height="${H}" fill="#fff"/><rect x="${12 * m}" y="${12 * m}" width="${W - 24 * m}" height="${H - 24 * m}" rx="${40 * m}" fill="${COL.green}"/><rect x="${34 * m}" y="${34 * m}" width="${W - 68 * m}" height="${H - 68 * m}" rx="${28 * m}" fill="none" stroke="#fff" stroke-width="${6 * m}"/>`;
    const A = (cx, cy, size, d) => { const rot = ({ izquierda: 180, derecha: 0, arriba: -90, abajo: 90 })[d] ?? 180; return `<g transform="rotate(${rot} ${cx} ${cy})"><polygon points="${cx - size / 2},${cy - size * 0.18} ${cx + size * 0.1},${cy - size * 0.18} ${cx + size * 0.1},${cy - size * 0.4} ${cx + size / 2},${cy} ${cx + size * 0.1},${cy + size * 0.4} ${cx + size * 0.1},${cy + size * 0.18} ${cx - size / 2},${cy + size * 0.18}" fill="#fff"/></g>`; };
    const sz = Math.min(H * 0.5, W * 0.36);
    if (wide) {
      const sx = W * 0.2, cy = H * 0.43; s += `<g data-blk="sign"><rect x="${sx - sz * 0.5}" y="${cy - sz * 0.5}" width="${sz}" height="${sz}" rx="${sz * 0.06}" fill="#fff" fill-opacity="0"/>${signSvg(id, sx, cy, sz).replace(new RegExp(COL.green, 'g'), COL.green)}</g>`;
      s += `<g data-blk="arrow">${A(W * 0.64, cy, Math.min(W * 0.34, H * 0.44), dir)}</g>`;
    } else { s += `<g data-blk="sign">${signSvg(id, W / 2, H * 0.28, sz)}</g><g data-blk="arrow">${A(W / 2, H * 0.58, Math.min(W * 0.6, H * 0.3), dir)}</g>`; }
    const tf = fit(String(k.title || 'SALIDA DE EMERGENCIA').toUpperCase(), { maxW: W * 0.84, maxH: H * 0.16, max: 150 * m, min: 18, weight: 900, lh: 1.02 });
    s += `<g data-blk="title">`; tf.lines.forEach((l, i) => { s += T(l, W / 2, H * (wide ? 0.78 : 0.78) + i * tf.size * 1.02, { size: tf.size, weight: 900, fill: '#fff', anchor: 'middle' }); }); s += '</g>';
    if (k.body) s += `<g data-blk="body">` + T(String(k.body).toUpperCase(), W / 2, H * 0.78 + tf.lines.length * tf.size * 1.02 + 36 * m, { size: Math.min(60 * m, (W * 0.8) / Math.max(String(k.body).length * 0.62, 1)), weight: 600, fill: '#fff', anchor: 'middle', opacity: 0.92 }) + '</g>';
    return doc(c, '', s);
  },
};
