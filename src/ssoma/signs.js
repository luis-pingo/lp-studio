// Señales de seguridad: se usan los pictogramas oficiales (ISO 7010 / ISO 7001 / SGA) sin redibujarlos. Aquí solo se colocan.
// Además: rombo NFPA 704 (geometría fija de la norma) y franjas de seguridad a 45°.
import { SYMBOLS } from './symbols.js';

export const COL = { red: '#d71920', blue: '#0057b8', yellow: '#f9c80e', green: '#009a49', black: '#111111', white: '#ffffff' };
/** Colores del portador (cartel) y del texto según el tipo de señal (NTP 399.010-1, tablas 1 y 2). */
export const kindStyle = (k) => ({ p: { bg: COL.red, fg: '#fff' }, f: { bg: COL.red, fg: '#fff' }, m: { bg: COL.blue, fg: '#fff' }, w: { bg: COL.yellow, fg: '#111' }, e: { bg: COL.green, fg: '#fff' }, g: { bg: '#fff', fg: '#111' }, i: { bg: '#fff', fg: '#111' } })[k] || { bg: '#fff', fg: '#111' };

const cache = new Map();
const b64 = (svg) => { let u = cache.get(svg); if (!u) { u = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))); cache.set(svg, u); } return u; };
/** Sustituye colores del SVG oficial (para versión fotoluminiscente o pictograma de un solo color). */
export const recolor = (svg, pairs) => pairs.reduce((s, [a, b]) => s.replace(new RegExp(a, 'gi'), b), svg);
const img = (svg, cx, cy, w, h, rot = 0) => `<image href="${b64(svg)}" x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="xMidYMid meet"${rot ? ` transform="rotate(${rot} ${cx.toFixed(1)} ${cy.toFixed(1)})"` : ''}/>`;

/** Señal oficial completa (forma + color + pictograma), centrada en (cx, cy) y encajada en `size`. */
export function signSvg(id, cx, cy, size) { const s = SYMBOLS[id]; return s ? img(s.svg, cx, cy, size, size, s.rot || 0) : ''; }

let uid = 0;
/**
 * Pictograma sobre un panel del mismo color (cartel de emergencia/incendio: panel rectangular completo).
 * Se recorta el borde blanco del cuadrado oficial para que el pictograma quede sobre el panel.
 * opts.foto: versión fotoluminiscente (fondo crema, trazo de color).
 */
export function symOnly(id, cx, cy, sz, fg, bg, opts = {}) {
  const s = SYMBOLS[id]; if (!s) return '';
  let svg = s.svg;
  if (opts.foto && s.col) svg = recolor(svg, [[s.col.replace('#', '#?'), bg || '#f1efc2'], ['#fff(fff)?\\b', fg], ['white', fg]]);
  if (s.k === 'e' || s.k === 'f') { const cid = 'ssc' + (++uid), inner = sz * 0.86; return `<clipPath id="${cid}"><rect x="${(cx - inner / 2).toFixed(1)}" y="${(cy - inner / 2).toFixed(1)}" width="${inner.toFixed(1)}" height="${inner.toFixed(1)}"/></clipPath><g clip-path="url(#${cid})">${img(svg, cx, cy, sz, sz, s.rot || 0)}</g>`; }
  if (s.k === 'i') svg = svg.replace(/<rect[^>]*fill:#ffffff[^>]*\/>/i, '');
  if (s.k === 'i') svg = svg.replace('<svg', `<svg fill="${fg}"`);
  if (s.k === 'i') svg = recolor(svg, [['#000(000)?\\b', fg], ['black', fg]]);
  return img(svg, cx, cy, sz, sz, s.rot || 0);
}

/** Rombo NFPA 704 con niveles [salud, fuego, reactividad, especial]. Salud azul (izq.), fuego rojo (arriba), reactividad amarillo (der.), especial blanco (abajo). */
export function nfpaSvg(vals, cx, cy, size) {
  const [h = '0', f = '0', r = '0', sp = ''] = vals, d = size / 2, q = d / 2, N = [cx, cy - d], E = [cx + d, cy], S = [cx, cy + d], W = [cx - d, cy], c = [cx, cy];
  const pt = (a) => a.join(','), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const quad = (pts, fill) => `<polygon points="${pts.map(pt).join(' ')}" fill="${fill}" stroke="#111" stroke-width="${size * 0.02}" stroke-linejoin="round"/>`;
  const num = (v, x, y, col) => `<text x="${x}" y="${y + size * 0.075}" font-family="Archivo,Arial" font-weight="900" font-size="${size * 0.22}" text-anchor="middle" fill="${col}">${v}</text>`;
  return quad([N, mid(N, E), c, mid(N, W)], '#e30613') + quad([mid(N, W), c, mid(S, W), W], '#0057b8') + quad([mid(N, E), E, mid(S, E), c], '#f9c80e') + quad([c, mid(S, E), S, mid(S, W)], '#fff')
    + num(f, cx, cy - q - size * 0.02, '#fff') + num(h, cx - q - size * 0.02, cy, '#fff') + num(r, cx + q + size * 0.02, cy, '#111') + (sp ? `<text x="${cx}" y="${cy + q + size * 0.07}" font-family="Archivo,Arial" font-weight="900" font-size="${size * 0.17}" text-anchor="middle" fill="#111" ${sp.toUpperCase() === 'W' ? 'text-decoration="line-through"' : ''}>${sp}</text>` : '');
}

/** Franjas de seguridad a 45° (NTP 399.010-1, cap. 16). */
export function stripePattern(id, c1, c2, w) {
  return `<pattern id="${id}" width="${w * 2}" height="${w * 2}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${w * 2}" height="${w * 2}" fill="${c2}"/><rect width="${w * 2}" height="${w}" fill="${c1}"/></pattern>`;
}
export const STRIPES = { w: ['#f9c80e', '#111'], p: ['#d71920', '#fff'], f: ['#d71920', '#fff'], m: ['#0057b8', '#fff'], e: ['#009a49', '#fff'] };
