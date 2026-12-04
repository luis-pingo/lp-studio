// Piezas institucionales y de campaña: campaña con foto, riesgos con iconos, informe, comunicado de texto, evento y afiche.
import { doc, scene, footer, badge, highlightTitle, graphicBg, CHECK } from '../engine/svg.js';
import { cornerLogo, photoFrame, richPara, richParas, icon } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten, measure } from '../engine/util.js';

const CF = 'Barlow Condensed';
const PAPER = '#f1f1ef';
const paper = (id, W, H) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f7f5"/><stop offset="1" stop-color="#e6e6e3"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;

export const campana = {
  id: 'campana', name: 'Campaña con foto (lema)', desc: 'Foto teñida con el color de marca, lema grande, subtítulo y pie con logos.',
  render(c) {
    const { W, H, pad, k, brand: b, wide } = c; const m = Math.min(W, H) / 1080;
    let s = scene(c, 0, 0, W, H);
    s += `<linearGradient id="cp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.primary}" stop-opacity=".96"/><stop offset=".42" stop-color="${b.primary}" stop-opacity=".85"/><stop offset=".62" stop-color="${b.primary}" stop-opacity="0"/></linearGradient><rect width="${W}" height="${H}" fill="url(#cp)"/>`;
    const ls = String(k.title || '').split('\n').filter(Boolean), small = ls.length > 1 ? ls[0] : '', big = ls.length > 1 ? ls.slice(1).join(' ') : ls[0] || '';
    let y = H * 0.06;
    if (small) { const f = fit(small, { maxW: W - pad * 2, maxH: H * 0.07, max: 90 * m, min: 18, weight: 800, lh: 1, font: CF }); s += T(small, W / 2, y + f.size * 0.82, { size: f.size, weight: 800, fill: darken(b.primary, 0.6), anchor: 'middle', font: CF }); y += f.size * 0.95; }
    const bf = fit(big.toUpperCase(), { maxW: W - pad * 2, maxH: H * 0.2, max: 190 * m, min: 30, weight: 800, lh: 1, font: CF });
    s += T(big.toUpperCase(), W / 2, y + bf.size * 0.82, { size: bf.size, weight: 800, fill: '#fff', anchor: 'middle', font: CF }); y += bf.size * 1.05;
    if (k.body) { const f = fit(k.body, { maxW: W * 0.7, maxH: H * 0.06, max: 50 * m, min: 14, weight: 700, lh: 1 }); const tw = f.w; s += T(k.body, W / 2 - 30 * m, y + f.size * 0.82, { size: f.size, weight: 700, fill: '#fff', anchor: 'middle' }); s += `<circle cx="${W / 2 + tw / 2 + 12 * m}" cy="${y + f.size * 0.5}" r="${f.size * 0.45}" fill="${darken(b.primary, 0.6)}"/><path d="M${W / 2 + tw / 2 + 6 * m},${y + f.size * 0.28} l${f.size * 0.2},${f.size * 0.22} l-${f.size * 0.2},${f.size * 0.22}" stroke="#fff" stroke-width="${3 * m}" fill="none" stroke-linecap="round"/>`; }
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};

export const riesgos = {
  id: 'riesgos', name: 'Lista con iconos (riesgos, pasos)', desc: 'Título en caja oscura con palabra resaltada, 4 ítems con iconos y foto con fundido.',
  render(c) {
    const { W, H, pad, k, brand: b, wide } = c; const m = Math.min(W, H) / 1080;
    let s = paper('pp', W, H);
    const photoTop = H * (wide ? 0.55 : 0.46);
    s += scene(c, 0, photoTop, W, H - photoTop);
    s += `<linearGradient id="pf2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ececea"/><stop offset=".4" stop-color="#ececea" stop-opacity="0"/></linearGradient><rect x="0" y="${photoTop}" width="${W}" height="${(H - photoTop) * 0.5}" fill="url(#pf2)"/>`;
    // título en caja oscura
    const dk = darken(b.primary, 0.75);
    const tf = fit(String(k.title || '').replace(/\*/g, ''), { maxW: W * 0.8, maxH: H * 0.08, max: 66 * m, min: 18, weight: 800, lh: 1 });
    const bw = tf.w + pad * 0.8, bh = tf.size * 1.4, bx = (W - bw) / 2, by = H * 0.06;
    s += `<g data-blk="title"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${dk}"/>`;
    const rp = richPara(k.title, bx + pad * 0.4, by + bh * 0.14, bw, bh, { max: tf.size, min: 14, weight: 800, fill: '#fff', acc: lighten(b.accent, 0.35), lh: 1 }); s += rp.svg + '</g>';
    if (k.body) { const f = fit(k.body, { maxW: W * 0.8, maxH: H * 0.06, max: 40 * m, min: 14, weight: 800, lh: 1 }); s += T(k.body, W / 2, by + bh + f.size * 1.5, { size: f.size, weight: 800, fill: dk, anchor: 'middle' }); }
    // ítems 2×2
    const pts = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 4), names = ['drop', 'mountain', 'warn', 'flame'];
    const gy = H * 0.23, colW = (W - pad * 2) / 2, rowH = H * 0.115, ic = Math.min(rowH * 0.78, 80 * m);
    pts.forEach((p, i) => {
      const col = i % 2, row = Math.floor(i / 2), x = pad + col * colW, y = gy + row * rowH;
      s += `<g data-blk="p${i}"><circle cx="${x + ic / 2}" cy="${y + ic / 2}" r="${ic / 2}" fill="${b.primary}"/>` + icon(names[i % names.length], x + ic / 2, y + ic / 2, ic * 0.55, { color: '#fff', sw: 1.6 });
      const rp2 = richPara(p, x + ic + 18 * m, y, colW - ic - 30 * m, rowH - 6 * m, { max: 34 * m, min: 12, weight: 500, fill: dk, acc: dk, accWeight: 800, lh: 1.15 });
      s += rp2.svg.replace(/<tspan fill="([^"]+)">/g, (mt, f) => (f === dk ? '<tspan fill="' + dk + '">' : mt)) + '</g>';
    });
    return doc(c, '', s);
  },
};

export const informe = {
  id: 'informe', name: 'Informe oficial con 2 fotos', desc: 'Papel claro, titular, viñeta con check, lema, dos fotos con corte diagonal y pie de logos.',
  render(c) {
    const { W, H, pad, bot, k, brand: b, wide, tall } = c; const m = Math.min(W, H) / 1080;
    let s = paper('pi', W, H);
    // logo/cabecera
    const ls = H * 0.09; let gx = W / 2 - 150 * m;
    s += '<g data-blk="logo">';
    if (b.logo) s += `<image href="${b.logo}" x="${gx}" y="${H * 0.05}" width="${ls}" height="${ls}" preserveAspectRatio="xMidYMid meet"/>`;
    s += T(b.name || '', b.logo ? gx + ls * 1.15 : W / 2, H * 0.05 + ls * 0.6, { size: ls * 0.42, weight: 900, fill: darken(b.primary, 0.5), anchor: b.logo ? 'start' : 'middle' }) + '</g>';
    let y = H * 0.19;
    const tf = fit(k.title, { maxW: W - pad * 2.6, maxH: H * 0.13, max: 56 * m, min: 18, weight: 800, lh: 1.15 });
    tf.lines.forEach((l, i) => { s += T(l, W / 2, y + tf.size * 0.84 + i * tf.size * tf.lh, { size: tf.size, weight: 800, fill: '#14161a', anchor: 'middle' }); }); y += tf.h + pad * 0.4;
    if (k.body) { const ic = 30 * m; s += `<circle cx="${pad * 1.7}" cy="${y + ic * 0.7}" r="${ic * 0.55}" fill="${b.accent}"/><g transform="translate(${pad * 1.7 - ic * 0.3} ${y + ic * 0.7 - ic * 0.3}) scale(${(ic * 0.6) / 24})"><path d="${CHECK}" fill="none" stroke="${textOn(b.accent)}" stroke-width="3.4" stroke-linecap="round"/></g>`; const rp = richPara(k.body, pad * 2.2, y, W - pad * 3.4, H * 0.16, { max: 34 * m, min: 12, weight: 500, fill: '#14161a', acc: '#14161a', lh: 1.3 }); s += rp.svg; y += rp.h + pad * 0.5; }
    const ls2 = String(k.note || '').split('\n').filter(Boolean);
    if (ls2.length) { const f0 = ls2.length > 1 ? ls2[0] : '', f1 = ls2[ls2.length - 1]; if (f0) { s += T(f0, W / 2, y + 40 * m, { size: 44 * m, weight: 800, fill: '#2a2f38', anchor: 'middle', font: CF }); y += 50 * m; } const f = fit(f1.toUpperCase(), { maxW: W - pad * 2, maxH: H * 0.09, max: 110 * m, min: 24, weight: 800, lh: 1, font: CF }); s += T(f1.toUpperCase(), W / 2, y + f.size * 0.84, { size: f.size, weight: 800, fill: b.accent === '#111315' ? b.primary : b.primary, anchor: 'middle', font: CF }); y += f.size * 1.0; }
    // dos fotos con corte diagonal
    const ay = Math.max(y + pad * 0.3, H * 0.5), ah = bot - ay, cut = W * 0.5, sl = W * 0.05;
    s += `<clipPath id="i1"><polygon points="0,${ay} ${cut + sl},${ay} ${cut - sl},${bot} 0,${bot}"/></clipPath><clipPath id="i2"><polygon points="${cut + sl + 10},${ay} ${W},${ay} ${W},${bot} ${cut - sl + 10},${bot}"/></clipPath>`;
    const im = (src, x, w, id) => src ? `<g clip-path="url(#${id})"><image href="${src}" x="${x}" y="${ay}" width="${w}" height="${ah}" preserveAspectRatio="xMidYMid slice"/></g>` : `<g clip-path="url(#${id})"><rect x="${x}" y="${ay}" width="${w}" height="${ah}" fill="${lighten(b.primary, 0.75)}"/></g>`;
    const ph = (c.photos || []).filter(Boolean);
    s += im(c.photo, 0, cut + sl, 'i1') + im(ph[0], cut - sl, W - cut + sl, 'i2');
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};

export const comunicadoTexto = {
  id: 'comunicadoTexto', name: 'Comunicado formal (texto largo)', desc: 'Fondo claro, etiqueta en la esquina, párrafos y pie con logos.',
  render(c) {
    const { W, H, pad, bot, k, brand: b } = c; const m = Math.min(W, H) / 1080;
    let s = paper('pc', W, H) + `<path d="M${W * 0.55},${bot} Q${W * 1.05},${H * 0.55} ${W * 0.78},${H * 0.05}" fill="none" stroke="#fff" stroke-width="${60 * m}" opacity=".5"/>`;
    const tag = String(k.badge || '').toUpperCase();
    if (tag) { const fs = 38 * m, tw = measure(tag, fs, 800) + fs * 3, th = fs * 2.2; s += `<g data-blk="badge"><path d="M0,0 H${tw} V${th - 40} Q${tw},${th} ${tw - 40},${th} H0 Z" fill="${b.primary}"/>` + T(tag, tw / 2, th * 0.66, { size: fs, weight: 800, fill: textOn(b.primary), anchor: 'middle' }) + '</g>'; }
    const heading = String(k.title || '').trim();
    let y = H * 0.17;
    if (heading) { const f = fit(heading, { maxW: W - pad * 2.4, maxH: H * 0.08, max: 42 * m, min: 16, weight: 800, lh: 1.1 }); f.lines.forEach((l, i) => { s += T(l, pad * 1.6, y + f.size * 0.84 + i * f.size * f.lh, { size: f.size, weight: 800, fill: '#14161a' }); }); y += f.h + pad * 0.5; }
    const rp = richParas(k.body, pad * 1.6, y, W - pad * 3.2, bot - y - pad * 0.6, { max: 40 * m, min: 12, weight: 500, fill: '#14161a', acc: '#14161a', lh: 1.35, gap: 0.55 });
    s += rp.svg;
    s += footer(c, { flat: true, light: true });
    return doc(c, '', s);
  },
};

export const evento = {
  id: 'evento', name: 'Evento / campaña con horarios', desc: 'Foto superior con borde ondulado, título, fecha-lugar-hora con iconos, recuadro con lista y fotos circulares.',
  render(c) {
    const { W, H, pad, k, brand: b } = c; const m = Math.min(W, H) / 1080, dk = darken(b.primary, 0.5);
    let s = `<rect width="${W}" height="${H}" fill="#f4f6f9"/>` + scene(c, 0, 0, W, H * 0.46);
    s += `<path d="M0,${H * 0.46} C${W * 0.15},${H * 0.4} ${W * 0.2},${H * 0.36} ${W * 0.35},${H * 0.4} S${W * 0.6},${H * 0.45} ${W * 0.72},${H * 0.4} S${W * 0.92},${H * 0.36} ${W},${H * 0.42} V${H * 0.5} H0 Z" fill="#f4f6f9"/>`;
    // título
    const parts = String(k.title || '').split('\n').filter(Boolean);
    if (k.badge) { const fs = 44 * m, tw = measure(k.badge.toUpperCase(), fs, 900) + fs * 2, th = fs * 1.9; s += `<g data-blk="badge"><polygon points="${W * 0.2},${H * 0.4} ${W * 0.2 + tw},${H * 0.4 - 8 * m} ${W * 0.2 + tw - 18},${H * 0.4 + th} ${W * 0.2 - 18},${H * 0.4 + th + 8 * m}" fill="${b.accent}"/>` + T(k.badge.toUpperCase(), W * 0.2 + tw / 2 - 8, H * 0.4 + th * 0.68, { size: fs, weight: 900, fill: textOn(b.accent), anchor: 'middle', extra: 'font-style="italic"' }) + '</g>'; }
    let y = H * 0.46;
    parts.forEach((l, i) => { const f = fit(l.toUpperCase(), { maxW: W * 0.7, maxH: H * 0.12, max: 150 * m, min: 30, weight: 900, lh: 1, upper: false }); s += `<g data-blk="title">` + T(l.toUpperCase(), W * 0.18 + i * W * 0.06, y + f.size * 0.82, { size: f.size, weight: 900, fill: i ? dk : b.primary, extra: `font-style="italic" stroke="#fff" stroke-width="${7 * m}" paint-order="stroke"` }) + '</g>'; y += f.size * 0.88; });
    // info
    const info = (k.points || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 3), names = ['calendar', 'pin', 'clock'], cw = (W - pad * 2) / 3, iy = Math.max(y + pad * 0.5, H * 0.66);
    info.forEach((p, i) => { const [a, bb] = p.split('|').map((x) => x.trim()); const x = pad + i * cw; s += `<g data-blk="p${i}">` + icon(names[i], x + 38 * m, iy + 40 * m, 72 * m, { color: b.accent === '#111315' ? b.primary : b.primary, sw: 1.3 }); const f = fit(a || '', { maxW: cw - 100 * m, maxH: 44 * m, max: 42 * m, min: 14, weight: 900, lh: 1 }); s += T(a || '', x + 84 * m, iy + 30 * m, { size: f.size, weight: 900, fill: dk, extra: 'font-style="italic"' }); if (bb) { const g = fit(bb, { maxW: cw - 100 * m, maxH: 40 * m, max: 36 * m, min: 12, weight: 800, lh: 1 }); s += T(bb, x + 84 * m, iy + 30 * m + g.size * 1.25, { size: g.size, weight: 800, fill: dk, extra: 'font-style="italic"' }); } s += '</g>'; });
    // caja con lista
    const bx = pad, by = iy + 110 * m, bw = W * 0.5, bh = H * 0.27;
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${40 * m}" fill="#fff" stroke="${b.accent}" stroke-width="${4 * m}"/>`;
    if (k.body) { const f = fit(k.body.toUpperCase(), { maxW: bw * 0.8, maxH: 40 * m, max: 30 * m, min: 12, weight: 900, lh: 1 }); s += `<polygon points="${bx + 40 * m},${by + 20 * m} ${bx + bw - 60 * m},${by + 14 * m} ${bx + bw - 76 * m},${by + 20 * m + f.size * 1.8} ${bx + 40 * m},${by + 26 * m + f.size * 1.8}" fill="${b.primary}"/>` + T(k.body.toUpperCase(), bx + 70 * m, by + 20 * m + f.size * 1.3, { size: f.size, weight: 900, fill: textOn(b.primary), extra: 'font-style="italic"' }); }
    const items = String(k.note || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const rp = richPara(items.map((t) => '• ' + t).join('\n'), bx + 50 * m, by + 100 * m, bw - 90 * m, bh - 120 * m, { max: 28 * m, min: 11, weight: 600, fill: dk, acc: b.accent, lh: 1.2 }); s += `<g data-blk="note">${rp.svg.replace(/font-weight="600"/g, 'font-weight="600" font-style="italic"')}</g>`;
    // fotos circulares
    const ph = (c.photos || []).filter(Boolean), r1 = Math.min(W * 0.14, H * 0.1), r2 = Math.min(W * 0.17, H * 0.12);
    s += photoFrame(c, ph[0] || '', W * 0.52, by - 10 * m, r1 * 2, r1 * 2, { circle: true, stroke: '#fff', sw: 8 * m }) + photoFrame(c, ph[1] || '', W * 0.7, by + bh - r2 * 1.5, r2 * 2, r2 * 2, { circle: true, stroke: '#fff', sw: 8 * m });
    // barra inferior
    if (k.big) { const bh2 = H * 0.085, by2 = H - bh2 - pad * 0.7; s += `<linearGradient id="ev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b.accent}"/><stop offset="1" stop-color="${b.primary}"/></linearGradient><path d="M0,${by2} H${W * 0.52} Q${W * 0.56},${by2} ${W * 0.56},${by2 + bh2 / 2} Q${W * 0.56},${by2 + bh2} ${W * 0.52},${by2 + bh2} H0 Z" fill="url(#ev)"/>`; const f = fit(k.big.toUpperCase(), { maxW: W * 0.5 - pad, maxH: bh2 * 0.8, max: 34 * m, min: 12, weight: 900, lh: 1.05 }); f.lines.forEach((l, i) => { s += T(l, pad * 0.9, by2 + (bh2 - f.h) / 2 + f.size * 0.84 + i * f.size * f.lh, { size: f.size, weight: 900, fill: '#fff', extra: 'font-style="italic"' }); }); }
    return doc(c, '', s + cornerLogo(c));
  },
};

export const afiche = {
  id: 'afiche', name: 'Afiche de campaña / impacto', desc: 'Fondo de color, figura recortada, mapa o foto, titular en bloques y lema.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c; const m = Math.min(W, H) / 1080, dk = darken(b.primary, 0.7);
    let s = `<radialGradient id="af" cx=".3" cy=".3" r="1"><stop offset="0" stop-color="${darken(b.primary, 0.4)}"/><stop offset="1" stop-color="${dk}"/></radialGradient><rect width="${W}" height="${H}" fill="url(#af)"/>`;
    // foto/mapa derecha
    const ph = (c.photos || []).filter(Boolean)[0];
    s += photoFrame(c, ph || '', W * 0.3, H * 0.16, W * 0.68, H * 0.36, { r: 14 * m, stroke: 'none', sw: 0, label: 'Mapa o foto' });
    // figura recortada izquierda
    if (c.photo) { const d = c.photoDim || { w: 4, h: 3 }, p = c.pos || { x: .5, y: .5, z: 1 }; const aw = W * 0.5, ah = H * 0.6, k0 = Math.max(aw / d.w, ah / d.h) * p.z, dw = d.w * k0, dh = d.h * k0; s += `<clipPath id="af1"><rect x="0" y="${H * 0.04}" width="${aw}" height="${ah}"/></clipPath><g clip-path="url(#af1)"><image href="${c.photo}" x="${(aw - dw) * p.x}" y="${H * 0.04 + (ah - dh) * p.y}" width="${dw}" height="${dh}" preserveAspectRatio="none"/></g>`; }
    // nombre
    const nm = fit((b.name || '').toUpperCase(), { maxW: W * 0.62, maxH: H * 0.08, max: 110 * m, min: 24, weight: 900, lh: 1, upper: true });
    s += `<g data-blk="logo">` + T((b.name || '').toUpperCase(), W / 2, H * 0.015 + nm.size * 0.85, { size: nm.size, weight: 900, fill: '#fff', anchor: 'middle', extra: `font-style="italic" stroke="${b.primary}" stroke-width="${10 * m}" paint-order="stroke"` });
    if (b.slogan) { const sw = measure(b.slogan.toUpperCase(), 34 * m, 900) + 60 * m; s += `<rect x="${W / 2 - sw / 2}" y="${H * 0.015 + nm.size * 0.95}" width="${sw}" height="${50 * m}" fill="${b.accent}"/>` + T(b.slogan.toUpperCase(), W / 2, H * 0.015 + nm.size * 0.95 + 36 * m, { size: 34 * m, weight: 900, fill: textOn(b.accent), anchor: 'middle' }); }
    s += '</g>';
    // bloque de titular
    const ls = String(k.title || '').split('\n').filter(Boolean), last = ls.length > 1 ? ls[ls.length - 1] : '', main = ls.length > 1 ? ls.slice(0, -1).join('\n') : ls[0] || '';
    let y = H * 0.55;
    if (k.badge) { const fs = 40 * m, tw = measure(k.badge.toUpperCase(), fs, 900) + fs * 2; s += `<g data-blk="badge"><rect x="${W * 0.08}" y="${y}" width="${Math.min(tw, W * 0.86)}" height="${fs * 1.8}" fill="${b.accent}" transform="skewX(-6)"/>` + T(k.badge.toUpperCase(), W * 0.08 + fs, y + fs * 1.3, { size: fs, weight: 900, fill: textOn(b.accent), extra: 'font-style="italic"' }) + '</g>'; y += fs * 2.1; }
    const mf = fit(main, { maxW: W * 0.84, maxH: H * (last ? 0.15 : 0.22), max: 104 * m, min: 26, weight: 900, lh: 1.02, upper: true });
    mf.lines.forEach((l, i) => { s += T(l, W / 2, y + mf.size * 0.84 + i * mf.size * mf.lh, { size: mf.size, weight: 900, fill: '#fff', anchor: 'middle' }); }); y += mf.h + 14 * m;
    if (last) { const lf = fit(last.toUpperCase(), { maxW: W * 0.86, maxH: H * 0.085, max: 100 * m, min: 24, weight: 900, lh: 1 }); s += `<rect x="${W * 0.04}" y="${y}" width="${W * 0.92}" height="${lf.size * 1.3}" fill="${b.accent}"/>` + T(last.toUpperCase(), W / 2, y + lf.size * 0.98, { size: lf.size, weight: 900, fill: textOn(b.accent), anchor: 'middle' }); y += lf.size * 1.4; }
    if (k.note || k.body) { const t = (k.note || k.body).toUpperCase(), f = fit(t, { maxW: W * 0.6, maxH: H * 0.09, max: 52 * m, min: 16, weight: 900, lh: 1 }); const sy = H - f.h - pad * 0.5; f.lines.forEach((l, i) => { s += T(l, W / 2, sy + f.size * 0.84 + i * f.size, { size: f.size, weight: 900, fill: '#fff', anchor: 'middle', extra: `font-style="italic" stroke="${b.accent}" stroke-width="${12 * m}" paint-order="stroke" transform="rotate(-3 ${W / 2} ${sy})"` }); }); }
    return doc(c, '', s);
  },
};
