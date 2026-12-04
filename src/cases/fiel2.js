// Réplicas fieles de 139 (entrada de concierto), 140 (gira de medios) y P27 (objetos prohibidos).
import { doc } from '../engine/svg.js';
import { richPara, icon } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const CF = 'Barlow Condensed';
const PF = 'Playfair Display';
const photoAt = (c, i) => (c.photos || [])[i] || '';
const ph = (label, x, y, w, h, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#ffffff" fill-opacity=".14" stroke="#fff" stroke-opacity=".55" stroke-dasharray="12 9" stroke-width="3"/>` + T(label, x + w / 2, y + h / 2 + 8, { size: Math.max(14, Math.min(w, h) * 0.12), weight: 700, fill: '#fff', anchor: 'middle', opacity: 0.8 });
const STK = '<filter id="stk" x="-8%" y="-8%" width="116%" height="116%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
const sparkle = (x, y, r, col) => `<path d="M${x},${y - r} Q${x + r * 0.12},${y - r * 0.12} ${x + r},${y} Q${x + r * 0.12},${y + r * 0.12} ${x},${y + r} Q${x - r * 0.12},${y + r * 0.12} ${x - r},${y} Q${x - r * 0.12},${y - r * 0.12} ${x},${y - r}Z" fill="${col}"/>`;
const burst = (x, y, ang, len, col, sw) => { const a = (ang * Math.PI) / 180; return [0, 1, 2].map((i) => { const aa = a + (i - 1) * 0.35, r0 = len * 0.45, r1 = len * (0.9 + (i === 1 ? 0.35 : 0)); return `<line x1="${x + Math.cos(aa) * r0}" y1="${y + Math.sin(aa) * r0}" x2="${x + Math.cos(aa) * r1}" y2="${y + Math.sin(aa) * r1}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`; }).join(''); };

/* ───────────── 139 · Entrada de concierto ───────────── */
export const entrada = {
  id: 'entrada', name: 'Entrada de concierto / sorteo', desc: 'Título gigante, texto en rosa detrás del artista recortado, boleto con perforaciones, fecha, lugar y logos.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, pink = b.accent, navy = '#14226e', cyan = '#37e6f5';
    let s = `<linearGradient id="enb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${darken(b.primary, 0.05)}"/><stop offset=".7" stop-color="${b.primary}"/><stop offset="1" stop-color="${darken(b.primary, 0.25)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#enb)"/>`;
    s += `<radialGradient id="eng" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${pink}" stop-opacity=".55"/><stop offset="1" stop-color="${pink}" stop-opacity="0"/></radialGradient><ellipse cx="${W * 0.5}" cy="${H * 1.02}" rx="${W * 0.75}" ry="${H * 0.2}" fill="url(#eng)"/>`;
    // título negro gigante
    const tf = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.88, maxH: H * 0.115, max: 210 * m, min: 30, weight: 800, lh: 1, font: CF });
    s += `<g data-blk="title">` + T(String(k.title || '').toUpperCase(), W / 2, H * 0.012 + tf.size * 0.86, { size: tf.size, weight: 800, fill: '#050505', anchor: 'middle', font: CF }) + '</g>';
    // bloque rosa
    const lines = String(k.big || '').toUpperCase().split('\n').filter(Boolean), bf = fit(lines.join('\n'), { maxW: W * 0.78, maxH: H * 0.32, max: 190 * m, min: 40, weight: 800, lh: 0.92, font: CF });
    s += `<g data-blk="big">`;
    bf.lines.forEach((l, i) => { s += T(l, W / 2, H * 0.125 + bf.size * 0.85 + i * bf.size * bf.lh, { size: bf.size, weight: 800, fill: pink, anchor: 'middle', font: CF }); });
    s += '</g>';
    // artista recortado
    const art = photoAt(c, 0);
    s += `<defs>${STK.replace('flood-color="#ffffff"', 'flood-color="#ffffff"')}</defs><g data-blk="subphoto_0">` + (art ? `<image href="${art}" x="${W * 0.3}" y="${H * 0.09}" width="${W * 0.42}" height="${H * 0.4}" preserveAspectRatio="xMidYMax meet"/>` : ph('Foto del artista (PNG sin fondo)', W * 0.3, H * 0.13, W * 0.4, H * 0.32, 20)) + '</g>';
    if (k.badge) s += `<g data-blk="badge">` + T(String(k.badge).split('').join(' '), W * 0.865, H * 0.168, { size: 40 * m, weight: 800, fill: '#050505', anchor: 'middle', font: CF }) + '</g>';
    if (k.note) { const nf = fit(k.note, { maxW: W * 0.78, maxH: H * 0.09, max: 150 * m, min: 30, weight: 800, lh: 1, font: PF }); s += `<g data-blk="note">` + T(k.note, W / 2, H * 0.44 + nf.size * 0.5, { size: nf.size, weight: 800, fill: '#050505', anchor: 'middle', font: PF, extra: `font-style="italic" transform="rotate(-4 ${W / 2} ${H * 0.44})"` }) + '</g>'; }
    s += sparkle(W * 0.13, H * 0.15, 24 * m, '#d9a8ff') + sparkle(W * 0.92, H * 0.24, 40 * m, '#7ad8ff') + sparkle(W * 0.2, H * 0.32, 16 * m, '#ff9be6');
    // boleto
    const tx = W * 0.07, ty = H * 0.5, tw = W * 0.86, th = H * 0.255, notch = 16 * m, nn = 9;
    s += `<g data-blk="body" transform="rotate(-3 ${W / 2} ${ty + th / 2})">`;
    s += burst(tx - 6 * m, ty - 4 * m, -140, 70 * m, '#ff5db8', 8 * m) + burst(tx + tw + 6 * m, ty - 4 * m, -40, 70 * m, '#ff5db8', 8 * m) + burst(tx - 14 * m, ty + th * 0.55, 200, 60 * m, cyan, 7 * m) + burst(tx + tw + 14 * m, ty + th * 0.55, -20, 60 * m, cyan, 7 * m);
    s += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="${22 * m}" fill="#ecebfb" filter="url(#sh)"/>`;
    for (let i = 0; i < nn; i++) { const yy = ty + (th / nn) * (i + 0.5); s += `<circle cx="${tx}" cy="${yy}" r="${notch * 0.55}" fill="${b.primary}"/><circle cx="${tx + tw}" cy="${yy}" r="${notch * 0.55}" fill="${b.primary}"/>`; }
    const dx = tx + tw * 0.235; s += `<line x1="${dx}" y1="${ty + th * 0.1}" x2="${dx}" y2="${ty + th * 0.9}" stroke="${navy}" stroke-width="${4 * m}" stroke-dasharray="${12 * m} ${9 * m}"/>`;
    s += `<g transform="rotate(-20 ${tx + tw * 0.12} ${ty + th * 0.55})"><rect x="${tx + tw * 0.05}" y="${ty + th * 0.4}" width="${tw * 0.14}" height="${th * 0.34}" rx="${10 * m}" fill="${navy}"/><rect x="${tx + tw * 0.062}" y="${ty + th * 0.44}" width="${tw * 0.116}" height="${th * 0.26}" rx="${6 * m}" fill="none" stroke="#ecebfb" stroke-width="${3 * m}"/>${sparkle(tx + tw * 0.12, ty + th * 0.57, 11 * m, '#ecebfb')}</g>`;
    const [l1, l2] = String(k.body || '').toUpperCase().split('\n'), cx0 = tx + tw * 0.27, cw = tw * 0.69;
    const f1 = fit(l1 || '', { maxW: cw, maxH: th * 0.34, max: 130 * m, min: 24, weight: 900, lh: 1 });
    s += T(l1 || '', cx0 + cw / 2, ty + th * 0.1 + f1.size * 0.85, { size: f1.size, weight: 900, fill: navy, anchor: 'middle' });
    const py = ty + th * 0.1 + f1.size * 1.05, ph2 = th * 0.4;
    s += `<rect x="${cx0}" y="${py}" width="${cw}" height="${ph2}" rx="${ph2 * 0.3}" fill="${pink}"/>`;
    const f2 = fit(l2 || '', { maxW: cw - 40 * m, maxH: ph2 * 0.72, max: 120 * m, min: 20, weight: 900, lh: 1 });
    s += T(l2 || '', cx0 + cw / 2, py + (ph2 - f2.size) / 2 + f2.size * 0.82, { size: f2.size, weight: 900, fill: '#fff', anchor: 'middle' }) + '</g>';
    // fecha y lugar
    const pts = (k.points || []).map((p) => String(p).toUpperCase().split('\n')), iy = H * 0.835;
    const col = (i, ic, x0) => { const L = pts[i] || []; let g = `<g data-blk="p${i}">` + icon(ic, x0 + 50 * m, iy + 52 * m, 100 * m, { color: cyan, sw: 1.6 }); const f = fit(L[0] || '', { maxW: W * 0.3, maxH: 70 * m, max: 70 * m, min: 18, weight: 800, lh: 1, font: CF }); g += T(L[0] || '', x0 + 124 * m, iy + 42 * m, { size: f.size, weight: 800, fill: i ? cyan : '#fff', font: CF }); if (L[1]) { const g2 = fit(L[1], { maxW: W * 0.25, maxH: 60 * m, max: i ? 34 * m : 70 * m, min: 12, weight: 800, lh: 1, font: CF }); g += T(L[1], x0 + 124 * m, iy + 42 * m + g2.size * 1.05, { size: g2.size, weight: 800, fill: i ? cyan : '#fff', font: CF, ls: i ? 3 * m : 0 }); } return g + '</g>'; };
    s += col(0, 'calendar', W * 0.08) + `<line x1="${W * 0.51}" y1="${iy}" x2="${W * 0.51}" y2="${iy + 104 * m}" stroke="${cyan}" stroke-width="${3 * m}"/>` + col(1, 'pin', W * 0.54);
    if (k.sideText) { const st = String(k.sideText).toUpperCase().split('\n'); s += `<g data-blk="sideText">` + st.map((l, i) => T(l, W * 0.915, H * 0.925 + i * 36 * m, { size: 36 * m, weight: 800, fill: '#fff', anchor: 'middle', font: CF, extra: 'stroke="#050505" stroke-width="3" paint-order="stroke"' })).join('') + '</g>'; }
    // logos de patrocinadores
    const logos = (c.photos || []).slice(1, 7), n = Math.max(logos.length, 5), gx = W * 0.07, gw = W * 0.86, cw2 = gw / n;
    for (let i = 0; i < n; i++) { const x = gx + cw2 * i + cw2 * 0.1, w2 = cw2 * 0.8, y = H * 0.935, h2 = H * 0.04; s += `<g data-blk="subphoto_${i + 1}">` + (logos[i] ? `<image href="${logos[i]}" x="${x}" y="${y}" width="${w2}" height="${h2}" preserveAspectRatio="xMidYMid meet"/>` : `<rect x="${x}" y="${y}" width="${w2}" height="${h2}" rx="${8 * m}" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".5" stroke-dasharray="8 6"/>` + T('Logo ' + (i + 1), x + w2 / 2, y + h2 / 2 + 6 * m, { size: 15 * m, weight: 700, fill: '#fff', anchor: 'middle', opacity: 0.75 })) + '</g>'; }
    return doc(c, '', s);
  },
};

/* ───────────── 140 · Gira de medios ───────────── */
export const giraMedios = {
  id: 'giraMedios', name: 'Gira de medios / programación', desc: 'Degradé cálido, fecha, grupo y cantante recortados con borde blanco, título burbuja y píldoras con horario y radio.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, deep = darken(b.primary, 0.12), pill = darken(b.primary, 0.18);
    let s = `<linearGradient id="gmb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${deep}"/><stop offset=".55" stop-color="${b.primary}"/><stop offset="1" stop-color="${b.accent}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#gmb)"/>`;
    // marca de agua gigante + rayas
    if (k.sideText) s += `<g data-blk="sideText">` + T(String(k.sideText), W * 0.55, H * 0.55, { size: 520 * m, weight: 800, fill: '#fff', anchor: 'middle', font: PF, opacity: 0.09, extra: `font-style="italic" transform="rotate(-8 ${W * 0.55} ${H * 0.55})"` }) + '</g>';
    for (let y = 0; y < H; y += 8 * m) s += `<rect x="0" y="${y}" width="${W}" height="${2 * m}" fill="#000" opacity=".03"/>`;
    // fecha
    const bf = fit(String(k.badge || '').toUpperCase(), { maxW: W * 0.6, maxH: H * 0.06, max: 78 * m, min: 20, weight: 900, lh: 1 });
    s += `<g data-blk="badge">` + T(String(k.badge || '').toUpperCase(), W / 2, H * 0.1 + bf.size * 0.82, { size: bf.size, weight: 900, fill: '#fff', anchor: 'middle', extra: 'font-style="italic" filter="url(#shs)"' }) + '</g>';
    const tf = fit(String(k.title || '').toUpperCase(), { maxW: W * 0.5, maxH: H * 0.04, max: 44 * m, min: 14, weight: 900, lh: 1 });
    s += `<g data-blk="title">` + T(String(k.title || '').toUpperCase(), W / 2, H * 0.1 + bf.size * 0.82 + tf.size * 1.15, { size: tf.size, weight: 900, fill: b.accent, anchor: 'middle', extra: 'font-style="italic"' }) + '</g>';
    // grupo y cantante con borde blanco
    const grp = photoAt(c, 0), sg = photoAt(c, 1);
    s += `<defs>${STK}</defs>`;
    s += '<g data-blk="subphoto_0" filter="url(#stk)">' + (grp ? `<image href="${grp}" x="${W * 0.26}" y="${H * 0.2}" width="${W * 0.7}" height="${H * 0.58}" preserveAspectRatio="xMidYMax meet"/>` : '') + '</g>';
    if (!grp) s += ph('Foto del grupo (PNG sin fondo)', W * 0.3, H * 0.22, W * 0.62, H * 0.4, 24);
    s += '<g data-blk="subphoto_1" filter="url(#stk)">' + (sg ? `<image href="${sg}" x="${W * 0.04}" y="${H * 0.17}" width="${W * 0.46}" height="${H * 0.55}" preserveAspectRatio="xMidYMax meet"/>` : '') + '</g>';
    if (!sg) s += ph('Cantante (PNG)', W * 0.06, H * 0.3, W * 0.3, H * 0.28, 24);
    // título burbuja
    const lines = String(k.big || '').toUpperCase().split('\n').filter(Boolean), by = H * 0.52;
    s += `<radialGradient id="gmg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff4fa0"/><stop offset="1" stop-color="#ff7a1a"/></radialGradient><ellipse cx="${W * 0.5}" cy="${by + H * 0.1}" rx="${W * 0.27}" ry="${H * 0.11}" fill="url(#gmg)" opacity=".95"/>`;
    s += `<g data-blk="big">`;
    const f1 = fit(lines[0] || '', { maxW: W * 0.5, maxH: H * 0.09, max: 120 * m, min: 24, weight: 900, lh: 1 });
    s += T(lines[0] || '', W * 0.5, by + f1.size * 0.9, { size: f1.size, weight: 900, fill: '#ffd400', anchor: 'middle', extra: 'font-style="italic" stroke="#7a1f00" stroke-width="' + 7 * m + '" paint-order="stroke" stroke-linejoin="round"' });
    const f2 = fit(lines[1] || '', { maxW: W * 0.56, maxH: H * 0.12, max: 160 * m, min: 30, weight: 900, lh: 1 });
    s += `<linearGradient id="gmt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9bcc4"/></linearGradient>` + T(lines[1] || '', W * 0.5, by + f1.size * 0.95 + f2.size * 0.86, { size: f2.size, weight: 900, fill: 'url(#gmt)', anchor: 'middle', extra: 'font-style="italic" stroke="#7a1f00" stroke-width="' + 8 * m + '" paint-order="stroke" stroke-linejoin="round"' }) + '</g>';
    // píldoras con hora y logo de radio
    const rows = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 4), py0 = H * 0.735, rh = H * 0.075;
    rows.forEach((r, i) => {
      const left = i % 2 === 0, x = left ? W * 0.3 : W * 0.26, w = left ? W * 0.45 : W * 0.4, y = py0 + i * (rh + 14 * m), logo = photoAt(c, 2 + i);
      s += `<g data-blk="p${i}"><rect x="${x}" y="${y}" width="${w}" height="${rh}" rx="${rh / 2}" fill="${pill}"/>`;
      const f = fit(r.toUpperCase(), { maxW: w * 0.5, maxH: rh * 0.7, max: 56 * m, min: 16, weight: 900, lh: 1 });
      s += T(r.toUpperCase(), left ? x + w * 0.62 : x + w * 0.3, y + rh / 2 + f.size * 0.34, { size: f.size, weight: 900, fill: '#fff', anchor: 'middle' });
      const lx = left ? x - W * 0.07 : x + w - W * 0.12, lw = W * 0.2;
      s += (logo ? `<image href="${logo}" x="${lx}" y="${y - rh * 0.15}" width="${lw}" height="${rh * 1.3}" preserveAspectRatio="xMidYMid meet"/>` : `<rect x="${lx + lw * 0.05}" y="${y}" width="${lw * 0.9}" height="${rh}" rx="12" fill="#fff" fill-opacity=".9"/>` + T('Logo radio', lx + lw / 2, y + rh / 2 + 7 * m, { size: 17 * m, weight: 800, fill: '#7a1f00', anchor: 'middle' })) + '</g>';
    });
    // pie
    if (k.note) { String(k.note).split('\n').forEach((l, i) => { s += `<g data-blk="note">` + T(l, W * 0.085, H * 0.917 + i * 22 * m, { size: 19 * m, weight: 700, fill: pill }) + '</g>'; }); }
    ['i', 'f', 'y', 's', 't'].forEach((t, i) => { const x = W * 0.88 + i * 0; s += `<rect x="${W * 0.765 + i * 34 * m}" y="${H * 0.912}" width="${27 * m}" height="${27 * m}" rx="${7 * m}" fill="${pill}"/>`; });
    return doc(c, '', s);
  },
};

/* ───────────── P27 · Objetos prohibidos (tarjetas de vidrio) ───────────── */
export const prohibidos = {
  id: 'prohibidos', name: 'Normas / lista en tarjetas de vidrio', desc: 'Cielo azul, logos arriba, título en cursiva, lista a dos columnas con icono de prohibido, fecha y lugar.',
  render(c) {
    const { W, H, k, brand: b } = c, m = W / 1080, navy = b.accent;
    let s = `<linearGradient id="prb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lighten(b.primary, 0.55)}"/><stop offset=".5" stop-color="${lighten(b.primary, 0.25)}"/><stop offset="1" stop-color="${b.primary}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#prb)"/>`;
    s += `<circle cx="${W * 0.25}" cy="${H * 0.78}" r="${W * 0.55}" fill="#fff" opacity=".1"/><circle cx="${W * 0.85}" cy="${H * 0.25}" r="${W * 0.4}" fill="#fff" opacity=".08"/>`;
    // logos
    const l1 = photoAt(c, 0), l2 = photoAt(c, 1) || b.logo;
    s += '<g data-blk="subphoto_0">' + (l1 ? `<image href="${l1}" x="${W * 0.2}" y="${H * 0.03}" width="${W * 0.28}" height="${H * 0.1}" preserveAspectRatio="xMinYMid meet"/>` : (k.badge ? String(k.badge).split('\n').map((l, i) => T(l, W * 0.2, H * 0.055 + i * 52 * m, { size: 54 * m, weight: 800, fill: '#fff', font: PF })).join('') : '')) + '</g>';
    s += '<g data-blk="logo">' + (l2 ? `<image href="${l2}" x="${W * 0.55}" y="${H * 0.03}" width="${W * 0.28}" height="${H * 0.1}" preserveAspectRatio="xMidYMid meet"/>` : T((b.name || '').trim(), W * 0.69, H * 0.085, { size: 66 * m, weight: 900, fill: '#e62a2a', anchor: 'middle', extra: `font-style="italic" stroke="#fff" stroke-width="${6 * m}" paint-order="stroke"` })) + '</g>';
    // título
    const tl = String(k.title || '').toUpperCase().split('\n').filter(Boolean), tf = fit(tl.join('\n'), { maxW: W * 0.4, maxH: H * 0.12, max: 86 * m, min: 20, weight: 900, lh: 0.95 });
    s += `<g data-blk="title">`; tf.lines.forEach((l, i) => { s += T(l, W * 0.175, H * 0.138 + tf.size * 0.85 + i * tf.size * tf.lh, { size: tf.size, weight: 900, fill: navy, extra: 'font-style="italic"' }); }); s += '</g>';
    // tarjetas de vidrio a dos columnas
    const items = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 14), rows = Math.ceil(items.length / 2), gx = W * 0.175, gy = H * 0.232, gw = W * 0.65, cw = gw * 0.485, rh = Math.min(H * 0.07, (H * 0.5) / Math.max(rows, 1) - 12 * m);
    items.forEach((t, i) => {
      const col = i % 2, row = Math.floor(i / 2), x = gx + col * (cw + gw * 0.03), y = gy + row * (rh + 12 * m), a = 0.9 - row * 0.1;
      s += `<g data-blk="p${i}"><rect x="${x}" y="${y}" width="${cw}" height="${rh}" rx="${rh * 0.38}" fill="${b.primary}" fill-opacity="${Math.max(0.35, a)}" stroke="#fff" stroke-opacity=".75" stroke-width="${3 * m}"/>`;
      const rp = richPara(t, x + 26 * m, y + 8 * m, cw - rh * 1.4, rh - 16 * m, { max: 24 * m, min: 10, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, lh: 1.15 });
      s += rp.svg.replace(/<text /g, '<text font-style="italic" ');
      const r = rh * 0.34, cx = x + cw - rh * 0.55, cy = y + rh / 2;
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="${5 * m}"/><line x1="${cx - r * 0.7}" y1="${cy - r * 0.7}" x2="${cx + r * 0.7}" y2="${cy + r * 0.7}" stroke="#fff" stroke-width="${5 * m}"/></g>`;
    });
    // fecha y lugar
    let y = gy + rows * (rh + 12 * m) + H * 0.04;
    const df = fit(String(k.big || '').toUpperCase(), { maxW: W * 0.7, maxH: H * 0.07, max: 86 * m, min: 20, weight: 900, lh: 1 });
    s += `<g data-blk="big">` + T(String(k.big || '').toUpperCase(), W / 2, y + df.size * 0.85, { size: df.size, weight: 900, fill: darken(b.primary, 0.35), anchor: 'middle', opacity: 0.95 }) + '</g>'; y += df.size * 1.05;
    const bl = String(k.body || '').toUpperCase().split('\n').filter(Boolean);
    s += `<g data-blk="body">`; bl.forEach((l, i) => { const f = fit(l, { maxW: W * 0.7, maxH: H * 0.06, max: i ? 52 * m : 72 * m, min: 16, weight: 900, lh: 1 }); s += T(l, W / 2, y + f.size * 0.85, { size: f.size, weight: 900, fill: '#fff', anchor: 'middle' }); y += f.size * 0.98; }); s += '</g>';
    if (k.note) s += `<g data-blk="note">` + T(String(k.note).toUpperCase(), W / 2, y + 22 * m, { size: 17 * m, weight: 800, fill: b.accent === '#0a2a78' ? '#1d4fd8' : b.accent, anchor: 'middle', ls: 2 * m }) + '</g>';
    if (k.sideText) { const rp = richPara(String(k.sideText).toUpperCase(), W * 0.15, y + 48 * m, W * 0.7, 40 * m, { max: 22 * m, min: 10, weight: 500, fill: navy, acc: navy, accWeight: 900, anchor: 'middle', lh: 1.1 }); s += rp.svg.replace(/<text /g, '<text font-style="italic" '); }
    ['f', 'i', 'w', 't', 'y'].forEach((_, i) => { s += `<circle cx="${W / 2 - 80 * m + i * 40 * m}" cy="${y + 108 * m}" r="${13 * m}" fill="#fff" opacity=".9"/>`; });
    return doc(c, '', s);
  },
};
