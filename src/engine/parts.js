// Piezas reutilizables para los casos: logo de esquina, marcos de foto, texto con acentos, fondos extra.
import { T, measure, fit, textOn, darken, lighten, mix, esc, FONT } from './util.js';

/** Cuadro de marca arriba a la derecha (como en las piezas de noticias). */
export function cornerLogo(c) {
  const { W, brand: b, pad } = c, sz = Math.min(c.W, c.H) * 0.15, x = W - sz - pad * 0.6, r = sz * 0.2, h = sz * 1.02, st = b.logoStyle || 'caja';
  let s = '';
  if (st === 'libre' && b.logo) {
    s = `<image href="${b.logo}" x="${x - sz * 0.1}" y="${pad * 0.5}" width="${sz * 1.2}" height="${sz * 1.2}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>`;
  } else if (st === 'circulo') {
    const cx = x + sz / 2, cy = sz * 0.58, rr = sz * 0.5;
    s = `<clipPath id="clc"><circle cx="${cx}" cy="${cy}" r="${rr}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${rr}" fill="${b.logo ? '#fff' : b.primary}" stroke="#fff" stroke-width="4" filter="url(#shs)"/>`;
    s += b.logo ? `<image href="${b.logo}" x="${cx - rr}" y="${cy - rr}" width="${rr * 2}" height="${rr * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clc)"/>` : T((b.name || '?').trim().slice(0, 1).toUpperCase(), cx, cy + rr * 0.34, { size: rr * 1.0, weight: 900, fill: textOn(b.primary), anchor: 'middle' });
  } else {
    s = `<path d="M${x},0 H${x + sz} V${h - r} Q${x + sz},${h} ${x + sz - r},${h} H${x + r} Q${x},${h} ${x},${h - r} Z" fill="${b.primary}" stroke="#fff" stroke-width="4" filter="url(#shs)"/>`;
    if (b.logo) s += `<image href="${b.logo}" x="${x + sz * .1}" y="${sz * .06}" width="${sz * .8}" height="${sz * .8}" preserveAspectRatio="xMidYMid meet"/>`;
    else s += T((b.name || '?').slice(0, 10), x + sz / 2, h * 0.55, { size: Math.min(sz * 0.26, (sz * 0.86) / Math.max(3, (b.name || '').length * 0.6)), weight: 900, fill: textOn(b.primary), anchor: 'middle' });
  }
  return '<g data-blk="logo">' + s + '</g>';
}

/** Marco de foto (rect redondeado o círculo). Sin imagen muestra un placeholder. */
export function photoFrame(c, src, x, y, w, h, { r = 14, circle = false, stroke = '#fff', sw = 5, gray = false, label = '', blk = 'photo' } = {}) {
  const id = `pf${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`;
  const shape = circle ? `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  let inner;
  if (src) {
    const p = c?.pos || { x: 0.5, y: 0.5, z: 1 };
    const z = p.z || 1;
    const zw = w * z, zh = h * z;
    const zx = x + (w - zw) * (p.x ?? 0.5);
    const zy = y + (h - zh) * (p.y ?? 0.5);
    inner = `<image href="${src}" x="${zx.toFixed(1)}" y="${zy.toFixed(1)}" width="${zw.toFixed(1)}" height="${zh.toFixed(1)}" preserveAspectRatio="xMidYMid slice"${gray ? ' filter="url(#gray)"' : ''}/>`;
  } else {
    const p = c.brand.primary;
    inner = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lighten(p, .82)}"/><circle cx="${x + w * .5}" cy="${y + h * .38}" r="${Math.min(w, h) * .16}" fill="${lighten(p, .55)}"/><path d="M${x},${y + h} L${x + w * .5},${y + h * .62} L${x + w},${y + h} Z" fill="${lighten(p, .55)}"/>`;
    if (label) inner += T(label, x + w / 2, y + h * 0.9, { size: Math.min(w, h) * 0.1, weight: 700, fill: darken(p, .2), anchor: 'middle', opacity: .75 });
  }
  const body = `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${inner}</g>` + (sw ? shape.replace('/>', ` fill="none" stroke="${stroke}" stroke-width="${sw}"/>`) : '');
  return `<g data-blk="${blk}">${body}</g>`;
}

let HL = '#ffe600';
export const setHighlight = (c) => { HL = c || '#ffe600'; };
export const getHighlight = () => HL;

/** Marcas: ==resaltado==  __subrayado__  **negrita**  *color de acento* */
function tokens(text) {
  const out = [], f = { a: false, h: false, u: false, b: false }, M = [['==', 'h'], ['__', 'u'], ['**', 'b'], ['*', 'a']];
  String(text || '').split('\n').forEach((para) => {
    para.split(/(\s+)/).filter((t) => t.trim()).forEach((raw) => {
      const lead = (raw.match(/^[¿¡(\["“«']+/) || [''])[0], tailM = (raw.slice(lead.length).match(/[.,;:!?)\]"”»']+$/) || [''])[0];
      let w = raw.slice(lead.length, raw.length - tailM.length), again = true;
      let pre = raw.slice(0, lead.length);
      while (again) { again = false; for (const [m, k] of M) if (w.length > m.length - 1 && w.startsWith(m)) { f[k] = true; w = w.slice(m.length); again = true; break; } }
      const cur = { ...f };
      again = true;
      while (again) { again = false; for (const [m, k] of M) if (w.length > m.length - 1 && w.endsWith(m)) { f[k] = false; w = w.slice(0, -m.length); again = true; break; } }
      // marcas de cierre detrás de la puntuación: "palabra,=="
      let tail = tailM;
      again = true;
      while (again) { again = false; for (const [m, k] of M) if (tail.length > m.length - 1 && tail.endsWith(m)) { f[k] = false; tail = tail.slice(0, -m.length); again = true; break; } }
      const full = pre + w + tail;
      if (full) out.push({ w: full, ...cur });
    });
    out.push({ br: true });
  });
  out.pop();
  return out;
}

const wOf = (t, weight, accW) => (t.b ? 900 : t.a ? accW : weight);

export function richWrap(text, size, weight, maxW, font = FONT, accW = weight) {
  const lines = [[]]; let cur = 0;
  const sp = measure(' ', size, weight, font);
  tokens(text).forEach((t) => {
    if (t.br) { lines.push([]); cur = 0; return; }
    const w = measure(t.w, size, wOf(t, weight, accW), font), L = lines[lines.length - 1];
    if (L.length && cur + sp + w > maxW) { lines.push([t]); cur = w; } else { L.push(t); cur += (L.length > 1 ? sp : 0) + w; }
  });
  return lines.filter((l) => l.length);
}

function drawLines(lines, x, y, size, lh, o) {
  const { weight, fill, acc, accW, anchor, maxW, font, justify } = o, sp0 = measure(' ', size, weight, font);
  let s = '';
  lines.forEach((L, i) => {
    const ws = L.map((t) => measure(t.w, size, wOf(t, weight, accW), font)), sum = ws.reduce((n, w) => n + w, 0), sp = justify && i < lines.length - 1 && L.length > 1 ? (maxW - sum) / (L.length - 1) : sp0, total = sum + sp * (L.length - 1);
    let cx = anchor === 'middle' ? x + (maxW - total) / 2 : anchor === 'end' ? x + maxW - total : x;
    const top = y + i * size * lh, by = top + size * 0.82;
    let rects = '', body = '';
    L.forEach((t, k) => {
      const w = ws[k], col = t.h ? '#111' : t.a ? acc : fill, nxt = L[k + 1];
      if (t.h) rects += `<rect x="${(cx - 3).toFixed(1)}" y="${(top + size * 0.04).toFixed(1)}" width="${(w + (nxt && nxt.h ? sp : 0) + 6).toFixed(1)}" height="${(size * lh * 0.95).toFixed(1)}" fill="${HL}"/>`;
      if (t.u) {
        const lineY = (by + Math.max(3, size * 0.14)).toFixed(1);
        const strokeColor = t.a ? acc : fill;
        rects += `<line x1="${cx.toFixed(1)}" y1="${lineY}" x2="${(cx + w).toFixed(1)}" y2="${lineY}" stroke="${strokeColor}" stroke-width="${Math.max(2, size * 0.08)}" stroke-linecap="round"/>`;
      }
      const uAttr = t.u ? ` text-decoration="underline" style="text-decoration:underline;text-underline-offset:3px"` : '';
      body += `<text x="${cx.toFixed(1)}" y="${by.toFixed(1)}" font-family="'${font || FONT}', sans-serif" font-size="${size}" font-weight="${wOf(t, weight, accW)}" fill="${col}"${uAttr}>${esc(t.w)}</text>`;
      cx += w + sp;
    });
    s += rects + body;
  });
  return s;
}

/** Párrafo con marcas que se ajusta a una caja. Devuelve { svg, h, size }. */
export function richPara(text, x, y, maxW, maxH, { max = 40, min = 12, weight = 700, fill = '#fff', acc = '#eab308', anchor = 'start', lh = 1.22, font, accWeight, justify = false } = {}) {
  const accW = accWeight || weight;
  let size = max, lines;
  for (; size >= min; size -= 2) { lines = richWrap(text, size, weight, maxW, font, accW); if (lines.length * size * lh <= maxH) break; }
  size = Math.max(size, min); lines = richWrap(text, size, weight, maxW, font, accW);
  return { svg: '<g data-rich="1">' + drawLines(lines, x, y, size, lh, { weight, fill, acc, accW, anchor, maxW, font, justify }) + '</g>', h: lines.length * size * lh, size };
}

/** Defs globales extra (escala de grises, sombras suaves). */
export const EXTRA_DEFS = `<filter id="gray"><feColorMatrix type="saturate" values="0"/></filter>
<linearGradient id="lazoG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c2c2e"/><stop offset=".45" stop-color="#141416"/><stop offset="1" stop-color="#050507"/></linearGradient>
<linearGradient id="lazoLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4f"/><stop offset=".5" stop-color="#1c1c1f"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient>
<linearGradient id="doveG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f0f5fa"/><stop offset="1" stop-color="#d6e4f0"/></linearGradient>`;

/** Lazo negro de luto satinado y elegante. */
export function mourningRibbon(cx, cy, size = 60, { shadow = true } = {}) {
  const s = size / 100;
  const sh = shadow ? ' filter="url(#shs)"' : '';
  return `<g transform="translate(${(cx - 50 * s).toFixed(1)} ${(cy - 55 * s).toFixed(1)}) scale(${s.toFixed(3)})"${sh}>
    <!-- Cola izquierda inferior -->
    <path d="M42,56 L18,98 L28,95 L48,68 Z" fill="url(#lazoG)"/>
    <!-- Cola derecha superior (cruzada) -->
    <path d="M52,56 L78,98 L68,95 L46,65 Z" fill="url(#lazoLight)"/>
    <!-- Lazo / bucle superior -->
    <path d="M36,24 C36,10 44,4 50,4 C56,4 64,10 64,24 C64,38 56,52 50,60 C44,52 36,38 36,24 Z" fill="url(#lazoG)"/>
    <!-- Centro / interior del bucle -->
    <path d="M43,24 C43,14 47,10 50,10 C53,10 57,14 57,24 C57,34 53,44 50,50 C47,44 43,34 43,24 Z" fill="#08080a" opacity=".95"/>
    <!-- Brillo satinado central -->
    <path d="M48,6 C49,5 51,5 52,6 C54,12 55,22 53,30 C51,32 49,32 48,30 C46,22 47,12 48,6 Z" fill="#ffffff" opacity=".18"/>
  </g>`;
}

/** Paloma blanca de la paz volando con alas desplegadas. */
export function dove(cx, cy, size = 120, { rot = 0, opacity = 0.92, flip = false, shadow = true } = {}) {
  const s = size / 120;
  const sx = flip ? -s : s;
  const sh = shadow ? ' filter="url(#shs)"' : '';
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot}) scale(${sx.toFixed(3)} ${s.toFixed(3)})"${sh} opacity="${opacity}">
    <!-- Ala trasera -->
    <path d="M-8,-12 C-20,-38 -38,-55 -60,-65 C-56,-50 -48,-35 -38,-24 C-46,-20 -54,-14 -60,-6 C-50,-4 -40,-4 -30,-6 C-22,-4 -15,-6 -8,-12 Z" fill="#e2ecf5" opacity=".9"/>
    <!-- Cola -->
    <path d="M-30,12 C-48,18 -68,26 -85,34 C-76,24 -65,16 -54,10 C-62,8 -72,8 -80,9 C-68,3 -54,2 -40,3 Z" fill="#e9f1f8"/>
    <!-- Cuerpo y cabeza -->
    <path d="M-22,6 C-12,12 6,15 22,10 C32,6 42,-2 48,-10 C54,-12 58,-12 64,-10 C58,-6 50,-2 46,2 C40,8 30,16 16,18 C-6,21 -24,16 -32,8 Z" fill="url(#doveG)"/>
    <!-- Pico -->
    <path d="M48,-10 L58,-11 L49,-7 Z" fill="#d97706"/>
    <!-- Ojo -->
    <circle cx="43" cy="-11" r="1.5" fill="#1e293b"/>
    <!-- Ala delantera principal -->
    <path d="M-4,-4 C-6,-24 4,-48 24,-72 C22,-52 14,-36 0,-24 C14,-30 28,-36 42,-40 C32,-26 20,-14 6,-4 C18,-6 30,-6 40,-4 C28,4 14,8 -2,6 Z" fill="#ffffff"/>
    <!-- Plumas y volumen del ala -->
    <path d="M6,-32 C14,-46 22,-58 24,-70 C16,-52 6,-38 -4,-26 Z" fill="#f8fafc" opacity=".85"/>
  </g>`;
}

/** Fondo de cielo celestial suave con nubes, rayos sutiles y palomas de la paz (homenajes y condolencias). */
export function celestialSky(W, H, b, { withDoves = true } = {}) {
  const p = b?.primary || '#1e3a8a';
  const m = Math.min(W, H);
  let s = `<linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${lighten(p, .55)}"/>
    <stop offset=".25" stop-color="${lighten(p, .78)}"/>
    <stop offset=".65" stop-color="#edf4fa"/>
    <stop offset="1" stop-color="#ffffff"/>
  </linearGradient>
  <radialGradient id="sunGlow" cx="50%" cy="32%" r="55%">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".75"/>
    <stop offset=".4" stop-color="#ffffff" stop-opacity=".35"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
  </radialGradient>
  <rect width="${W}" height="${H}" fill="url(#skyGrad)"/>
  <rect width="${W}" height="${H}" fill="url(#sunGlow)"/>`;

  // Rayos celestiales de luz tenue
  s += `<g opacity=".12">
    <polygon points="${W * .5},0 ${W * .2},${H} ${W * .28},${H}" fill="#ffffff"/>
    <polygon points="${W * .5},0 ${W * .42},${H} ${W * .52},${H}" fill="#ffffff"/>
    <polygon points="${W * .5},0 ${W * .68},${H} ${W * .78},${H}" fill="#ffffff"/>
  </g>`;

  // Nubes suaves acumuladas en niveles
  const clouds = [
    // [cx, cy, r, opacity]
    [W * .12, H * .18, m * .28, .6],
    [W * .88, H * .22, m * .32, .65],
    [W * .25, H * .48, m * .38, .75],
    [W * .75, H * .52, m * .42, .8],
    [W * .5, H * .68, m * .48, .92],
    [W * .15, H * .82, m * .45, .95],
    [W * .85, H * .84, m * .45, .95],
    [W * .5, H * .92, m * .52, 1],
  ];

  clouds.forEach(([cx, cy, r, op], i) => {
    s += `<radialGradient id="cloudG${i}" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="${op}"/>
      <stop offset=".6" stop-color="#ffffff" stop-opacity="${(op * .7).toFixed(2)}"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#cloudG${i})"/>`;
  });

  // Palomas volando en el cielo celestial
  if (withDoves) {
    // Paloma derecha ascendiendo
    s += dove(W * 0.78, H * 0.22, m * 0.22, { rot: -15, opacity: 0.95 });
    // Paloma izquierda flotando con alas altas
    s += dove(W * 0.18, H * 0.14, m * 0.26, { rot: 18, opacity: 0.72, flip: true });
  }

  return s;
}

/** Fondo de cielo suave (homenajes). */
export function skyBg(W, H, b) {
  return celestialSky(W, H, b, { withDoves: true });
}

/** Arcos concéntricos decorativos (menús). */
export function arcs(x, y, r, color, n = 4, sw = 12, gap = 22, flip = false) {
  let s = '';
  for (let i = 0; i < n; i++) { const rr = r - i * gap; if (rr <= 0) break; s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-dasharray="${rr * 4.2} ${rr * 2.2}" stroke-linecap="round" transform="rotate(${flip ? 200 : 20} ${x} ${y})"/>`; }
  return s;
}

export { mix };

/** Iconos de línea (cuadrícula 24). */
export const ICONS = {
  calendar: 'M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z',
  pin: 'M12 21s6-5.5 6-10.5a6 6 0 10-12 0C6 15.5 12 21 12 21z M12 12.5a2 2 0 100-4 2 2 0 000 4z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3.5 2',
  drop: 'M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z',
  mountain: 'M3 19l6-10 4 6 3-4 5 8z',
  warn: 'M12 3l10 18H2z M12 10v5 M12 18v.5',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 11-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9z',
  snow: 'M12 2v20 M3.5 7l17 10 M20.5 7l-17 10',
  id: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z M8 11a2 2 0 100-4 2 2 0 000 4z M5.5 16c.5-2 5-2 5 0 M14 9h5 M14 13h5',
  ribbon: 'M12 2C8 2 6 6 6 10c0 4 3 7 6 10l-4 11 4-2 4 2-4-11c3-3 6-6 6-10 0-4-2-8-6-8zm0 5c2 0 3 2 3 4s-1 4-3 6c-2-2-3-4-3-6s1-4 3-4z',
  dove: 'M4 14C6 9 10 5 16 3c-1 3-1 6 1 8 3-2 6-3 9-3-2 2-3 5-2 7 2-1 4-1 6 0-3 2-6 3-8 5 3 1 6 4 7 7-3-1-6-1-8-1-2 3-5 5-9 6 1-3 1-5-1-7-2 1-4 3-7 4 1-3 2-6 2-9-2 1-4 2-6 2 1-3 3-5 4-7z',
  check: 'M5 12.5l4.2 4.2L19 7',
  megaphone: 'M3 10v4h3l8 4.5V5.5L6 10H3z M17 9.5a3.5 3.5 0 010 5 M18.5 6.5a7.5 7.5 0 010 11',
};
export function icon(name, cx, cy, size, { color = '#fff', sw = 1.8 } = {}) {
  return `<g transform="translate(${(cx - size / 2).toFixed(1)} ${(cy - size / 2).toFixed(1)}) scale(${(size / 24).toFixed(3)})"><path d="${ICONS[name] || ICONS.check}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
/** Párrafos separados por línea en blanco, con marcas; ajusta el tamaño a la caja. */
export function richParas(text, x, y, maxW, maxH, { max = 40, min = 12, weight = 500, fill = '#111', acc = '#d6281c', accWeight = 800, lh = 1.3, gap = 0.7, anchor = 'start', font } = {}) {
  const paras = String(text || '').split(/\n\s*\n/).map((q) => q.trim()).filter(Boolean);
  let size = max, wr;
  for (; size >= min; size -= 2) { wr = paras.map((q) => richWrap(q, size, weight, maxW, font, accWeight)); const h = wr.reduce((n, l) => n + l.length * size * lh, 0) + (paras.length - 1) * size * gap; if (h <= maxH) break; }
  size = Math.max(size, min); wr = paras.map((q) => richWrap(q, size, weight, maxW, font, accWeight));
  let yy = y, s = '';
  wr.forEach((lines) => { s += drawLines(lines, x, yy, size, lh, { weight, fill, acc, accW: accWeight, anchor, maxW, font }); yy += lines.length * size * lh + size * gap; });
  return { svg: '<g data-rich="1">' + s + '</g>', h: yy - y - size * gap, size };
}

/** Marca de agua con el logo (o el nombre) sobre un área. Modos: centro, esquina, mosaico. */
export function watermark(c, x, y, w, h) {
  const wm = c.wm; if (!wm || wm.mode === 'off' || !wm.mode) return '';
  const src = wm.img || c.brand.logo, m = Math.min(c.W, c.H);
  const flt = wm.tone === 'blanco' ? ' filter="url(#wmw)"' : wm.tone === 'oscuro' ? ' filter="url(#wmd)"' : '';
  const op = Math.max(0.02, Math.min(0.9, wm.op ?? 0.14)), sz = (wm.size ?? 0.28) * m;
  const unit = (cx, cy, s) => src
    ? `<image href="${src}" x="${(cx - s / 2).toFixed(1)}" y="${(cy - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" preserveAspectRatio="xMidYMid meet"${flt}/>`
    : `<text x="${cx.toFixed(1)}" y="${(cy + s * 0.18).toFixed(1)}" text-anchor="middle" font-family="'${FONT}', sans-serif" font-size="${(s * 0.42).toFixed(1)}" font-weight="900" fill="${wm.tone === 'oscuro' ? '#000' : '#fff'}">${esc(c.brand.name || '')}</text>`;
  let body;
  if (wm.mode === 'mosaico') {
    const step = sz * 1.5;
    body = `<pattern id="wmp${Math.round(x + y)}" patternUnits="userSpaceOnUse" width="${step}" height="${step}" patternTransform="rotate(-20)">${unit(step / 2, step / 2, sz)}</pattern><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wmp${Math.round(x + y)})"/>`;
  } else if (wm.mode === 'esquina') body = unit(x + w - sz * 0.75, y + h - sz * 0.75, sz);
  else body = unit(x + w / 2, y + h / 2, sz * 1.8);
  return `<g data-wm="1" opacity="${op}" pointer-events="none">${body}</g>`;
}
