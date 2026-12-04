// Utilidades de color y de texto (medición con canvas, ajuste automático de tamaño).
export const FONT = 'Archivo';

export function hex2rgb(h) {
  h = String(h || '#000').replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export const rgb2hex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export function mix(a, b, t) {
  const A = hex2rgb(a), B = hex2rgb(b);
  return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
}
export const lighten = (h, t) => mix(h, '#ffffff', t);
export const darken = (h, t) => mix(h, '#000000', t);
export function luminance(h) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const [r, g, b] = hex2rgb(h);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
export function contrast(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
/** Color de texto (blanco o tinta) con mayor contraste sobre `bg`. */
export function textOn(bg, light = '#ffffff', dark = '#111315') {
  return contrast(bg, light) >= contrast(bg, dark) ? light : dark;
}

export function stripMarks(s) {
  return String(s ?? '').replace(/(==|__|\*\*|\*|\/\/)/g, '');
}

/** Divide un texto en fragmentos con formato (negrita, subrayado, acento, resaltado, cursiva). */
export function parseRichSpans(str) {
  if (!str) return [];
  const s = String(str);
  if (!/(==|__|\*\*|\*|\/\/)/.test(s)) {
    return [{ t: s, b: false, u: false, h: false, a: false, i: false }];
  }
  const tokens = [];
  const re = /(==|__|\*\*|\*|\/\/)/g;
  let lastIndex = 0;
  let match;
  const state = { b: false, u: false, h: false, a: false, i: false };

  while ((match = re.exec(s)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ t: s.slice(lastIndex, match.index), ...state });
    }
    const d = match[0];
    if (d === '==') state.h = !state.h;
    else if (d === '__') state.u = !state.u;
    else if (d === '**') state.b = !state.b;
    else if (d === '*') state.a = !state.a;
    else if (d === '//') state.i = !state.i;
    lastIndex = match.index + d.length;
  }
  if (lastIndex < s.length) {
    tokens.push({ t: s.slice(lastIndex), ...state });
  }
  return tokens.filter((tok) => tok.t.length > 0);
}

let _ctx;
export function measure(str, size, weight = 800, font = FONT) {
  _ctx ||= typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
  if (!_ctx) return stripMarks(str).length * size * 0.55;
  _ctx.font = `${weight} ${size}px '${font}', sans-serif`;
  return _ctx.measureText(stripMarks(str)).width;
}

/** Divide en líneas respetando saltos manuales y el ancho máximo, equilibrando etiquetas de formato. */
export function wrap(text, size, weight, maxW, font = FONT) {
  const out = [];
  String(text || '').split('\n').forEach((para) => {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) { if (para === '') out.push(''); return; }
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (measure(t, size, weight, font) <= maxW || !line) line = t; else { out.push(line); line = w; }
    }
    if (line) out.push(line);
  });

  // Balancear etiquetas que queden abiertas entre líneas consecutivas
  const tags = ['==', '__', '**', '*', '//'];
  for (let i = 0; i < out.length - 1; i++) {
    for (const tag of tags) {
      const count = tag === '*'
        ? (out[i].replace(/\*\*/g, '').split('*').length - 1)
        : (out[i].split(tag).length - 1);
      if (count % 2 === 1) {
        out[i] += tag;
        out[i + 1] = tag + out[i + 1];
      }
    }
  }

  return out.filter((l, i, a) => l !== '' || (i > 0 && i < a.length - 1));
}

/**
 * Busca el mayor tamaño (<= max) en que el texto cabe en maxW × maxH.
 * Devuelve { lines, size, lh, h, w }.
 */
export function fit(text, { maxW, maxH, max = 120, min = 14, weight = 800, lh = 1.08, upper = false, font = FONT }) {
  const src = upper ? String(text || '').toUpperCase() : String(text || '');
  let size = max, lines = [];
  for (; size >= min; size -= 2) {
    lines = wrap(src, size, weight, maxW, font);
    const ok = lines.length * size * lh <= maxH && lines.every((l) => measure(l, size, weight, font) <= maxW + 0.5);
    if (ok) break;
  }
  size = Math.max(size, min);
  lines = wrap(src, size, weight, maxW, font);
  const w = Math.max(0, ...lines.map((l) => measure(l, size, weight, font)));
  return { lines, size, lh, h: lines.length * size * lh, w };
}

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** <text> con soporte completo para formato de texto: negrita (**), subrayado (__), acento (*), cursiva (//) y resaltado (==). */
export function T(str, x, y, { size = 32, weight = 800, fill = '#111', anchor = 'start', ls = 0, opacity = 1, extra = '', font = FONT, acc = '#eab308', hl = '#ffe600' } = {}) {
  const spans = parseRichSpans(str);
  const hasFormatting = spans.some((s) => s.b || s.u || s.h || s.a || s.i);

  if (!hasFormatting) {
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="'${font}', sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${ls ? ` letter-spacing="${ls}"` : ''}${opacity < 1 ? ` opacity="${opacity}"` : ''} ${extra}>${esc(stripMarks(str))}</text>`;
  }

  // Medir cada span para calcular decoraciones precisas (subrayado y resaltador real en SVG)
  const spanMetrics = spans.map((s) => {
    const w = s.b ? 900 : weight;
    return { ...s, w: measure(s.t, size, w, font) };
  });
  const totalW = spanMetrics.reduce((sum, s) => sum + s.w, 0);

  let curX = anchor === 'middle' ? x - totalW / 2 : anchor === 'end' ? x - totalW : x;
  let bgRects = '';
  let underLines = '';
  let tspans = '';

  spanMetrics.forEach((s) => {
    if (s.h) {
      bgRects += `<rect x="${(curX - 2).toFixed(1)}" y="${(y - size * 0.82).toFixed(1)}" width="${(s.w + 4).toFixed(1)}" height="${(size * 1.05).toFixed(1)}" fill="${hl}" rx="${Math.max(2, size * 0.1)}" opacity="0.65"/>`;
    }
    if (s.u) {
      const lineY = (y + Math.max(3, size * 0.16)).toFixed(1);
      const strokeColor = s.a ? acc : fill;
      underLines += `<line x1="${curX.toFixed(1)}" y1="${lineY}" x2="${(curX + s.w).toFixed(1)}" y2="${lineY}" stroke="${strokeColor}" stroke-width="${Math.max(2, size * 0.08)}" stroke-linecap="round"/>`;
    }

    let attrs = '';
    if (s.b) attrs += ` font-weight="900"`;
    if (s.i) attrs += ` font-style="italic"`;
    if (s.u) attrs += ` text-decoration="underline" style="text-decoration:underline;text-underline-offset:3px"`;
    if (s.a) attrs += ` fill="${acc}"`;
    else if (s.h) attrs += ` fill="#111315" font-weight="800"`;
    tspans += `<tspan${attrs}>${esc(s.t)}</tspan>`;

    curX += s.w;
  });

  const textEl = `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="'${font}', sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${ls ? ` letter-spacing="${ls}"` : ''}${opacity < 1 ? ` opacity="${opacity}"` : ''} ${extra}>${tspans}</text>`;

  if (bgRects || underLines) {
    return `<g data-rich="1">${bgRects}${underLines}${textEl}</g>`;
  }
  return textEl;
}

/** Bloque de líneas; devuelve svg y la coordenada y final. */
export function lines(arr, x, y, size, lh, opts = {}) {
  let s = '';
  arr.forEach((l, i) => { s += T(l, x, y + size * 0.8 + i * size * lh, { size, ...opts }); });
  return s;
}

/** Generador pseudoaleatorio determinista. */
export function rnd(seed) { let s = (seed | 0) || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
/** Contorno irregular (papel rasgado / trazo de pincel) a partir de un polígono [[x,y],...]. */
export function jaggedPath(pts, amp = 6, step = 14, seed = 7) {
  const r = rnd(seed); let d = '';
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, k = Math.max(1, Math.round(len / step)), nx = -dy / len, ny = dx / len;
    for (let j = 0; j < k; j++) { const t = j / k, off = (r() - 0.5) * 2 * amp * (r() > 0.82 ? 2.2 : 1), x = a[0] + dx * t + nx * off, y = a[1] + dy * t + ny * off; d += (d ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }
  });
  return d + 'Z';
}
