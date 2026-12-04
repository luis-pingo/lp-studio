// Textos del diseño por tipo de letra.
// Cada plantilla dibuja sus textos como elementos <text> sueltos. Aquí se descubren, se agrupan por estilo (misma fuente, tamaño, peso, color y
// alineación dentro de un mismo bloque = un solo texto de varias líneas) y se pueden editar uno por uno, con saltos de línea reales.
// Los bloques que mezclan varios estilos se parten en bloques propios (`tx<n>`) para que cada texto se pueda seleccionar, mover y formatear solo.
import { parseRichSpans } from '../engine/util.js';
import { getHighlight } from '../engine/parts.js';
const NS = 'http://www.w3.org/2000/svg';
const SKIP = 'defs,clipPath,mask,pattern,symbol,marker,filter,linearGradient,radialGradient';
const attr = (el, name) => { for (let n = el; n && n.nodeType === 1; n = n.parentNode) { const v = n.getAttribute && n.getAttribute(name); if (v) return v; } return ''; };
const lineOf = (el) => { const ts = [...el.children].filter((c) => c.localName === 'tspan'); return ts.length > 1 ? ts.map((t) => t.textContent).join('\n') : el.textContent; };
const eligible = (el) => !el.closest('[data-rich]') && !el.closest(SKIP) && !el.querySelector('textPath') && !el.closest('[data-extra]');

function slotsOf(root) {
  const slots = [], seen = new Map();
  root.querySelectorAll('text').forEach((el) => {
    if (!eligible(el)) return;
    const text = lineOf(el); if (!text.trim()) return;
    const key = el.getAttribute('x') + '|' + el.getAttribute('y') + '|' + text;
    if (seen.has(key)) { seen.get(key).nodes.push(el); return; }
    const blk = el.closest('[data-blk]');
    const s = { text, nodes: [el], font: attr(el, 'font-family').split(',')[0].replace(/['"]/g, '').trim() || 'Archivo', size: +attr(el, 'font-size') || 0, weight: attr(el, 'font-weight') || '', fill: attr(el, 'fill') || '', anchor: attr(el, 'text-anchor') || 'start', x: el.getAttribute('x'), y: el.getAttribute('y'), blk: blk ? blk.getAttribute('data-blk') : '' };
    seen.set(key, s); slots.push(s);
  });
  return slots;
}
/** Une los textos del mismo bloque que comparten estilo (una frase partida en líneas) en un solo texto multilínea. */
function groupsOf(root) {
  const groups = [], byKey = new Map();
  slotsOf(root).forEach((s) => {
    const k = [s.blk, s.font, s.size, s.weight, s.fill, s.anchor, s.anchor === 'middle' ? '' : s.x].join('|');
    let g = s.blk && byKey.get(k);
    if (!g) { g = { i: groups.length, slots: [], font: s.font, size: s.size, weight: s.weight, fill: s.fill, x: s.x, y: s.y, blk: s.blk }; groups.push(g); if (s.blk) byKey.set(k, g); }
    g.slots.push(s);
  });
  groups.forEach((g) => { g.text = g.slots.map((s) => s.text).join('\n'); });
  return groups;
}
const parse = (svg) => { const doc = new DOMParser().parseFromString(svg, 'image/svg+xml'); const root = doc.documentElement; return !root || root.querySelector('parsererror') ? null : { doc, root }; };

/** Lista de textos (grupos por estilo) de una plantilla ya renderizada. */
export function scanTexts(svg) {
  const p = parse(svg); if (!p) return [];
  return groupsOf(p.root).map((g) => ({ i: g.i, text: g.text, font: g.font, size: g.size, weight: g.weight, fill: g.fill, x: g.x, y: g.y, blk: g.blk, lines: g.slots.length }));
}

function fillSpans(host, line, size, doc) {
  parseRichSpans(line).forEach((q) => {
    if (!q.b && !q.i && !q.u && !q.a && !q.h) { host.appendChild(doc.createTextNode(q.t)); return; }
    const ts = doc.createElementNS(NS, 'tspan');
    if (q.b) ts.setAttribute('font-weight', '900'); if (q.i) ts.setAttribute('font-style', 'italic'); if (q.u) ts.setAttribute('text-decoration', 'underline');
    if (q.a) ts.setAttribute('fill', '#eab308');
    if (q.h) { ts.setAttribute('fill', '#111315'); ts.setAttribute('stroke', getHighlight()); ts.setAttribute('stroke-width', (size * 0.2).toFixed(1)); ts.setAttribute('stroke-linejoin', 'round'); ts.setAttribute('paint-order', 'stroke'); }
    ts.appendChild(doc.createTextNode(q.t)); host.appendChild(ts);
  });
}
/** Párrafos con formato (titulares y textos largos que se parten solos en líneas): se editan desde su campo de contenido. */
export function scanRich(svg) {
  const p = parse(svg); if (!p) return [];
  const out = [];
  p.root.querySelectorAll('g[data-rich]').forEach((g) => {
    const ts = [...g.querySelectorAll('text')]; if (!ts.length) return;
    const t0 = ts[0], blk = g.closest('[data-blk]');
    out.push({ text: ts.map((t) => t.textContent).join(' ').replace(/\s+/g, ' ').trim(), font: attr(t0, 'font-family').split(',')[0].replace(/['"]/g, '').trim() || 'Archivo', size: +attr(t0, 'font-size') || 0, weight: attr(t0, 'font-weight') || '', fill: attr(t0, 'fill') || '', blk: blk ? blk.getAttribute('data-blk') : '' });
  });
  return out.filter((r) => r.text.length > 1);
}

function setText(el, text) {
  const size = parseFloat(attr(el, 'font-size')) || 40, x = el.getAttribute('x'), parts = String(text).split('\n'), doc = el.ownerDocument;
  while (el.firstChild) el.removeChild(el.firstChild);
  if (parts.length === 1) { fillSpans(el, parts[0], size, doc); return; }
  parts.forEach((t, i) => { const ts = doc.createElementNS(NS, 'tspan'); if (x != null) ts.setAttribute('x', x); if (i) ts.setAttribute('dy', (size * 1.12).toFixed(1)); fillSpans(ts, t, size, doc); el.appendChild(ts); });
}
function setGroup(g, text) {
  const lines = String(text).split('\n');
  if (lines.length === g.slots.length) { g.slots.forEach((s, i) => s.nodes.forEach((el) => setText(el, lines[i]))); return; }
  g.slots.forEach((s, i) => s.nodes.forEach((el) => { if (i === 0) setText(el, text); else el.remove(); }));
}

/**
 * Prepara los textos de la plantilla: aplica los editados (`ov[i] = { o: original, t: nuevo }`; si la plantilla cambió y el original ya no coincide, se ignora)
 * y parte en bloques propios los textos de bloques con varios estilos. `wrap = false` solo aplica los textos.
 */
export function prepareTexts(svg, ov, wrap = true) {
  const has = ov && Object.keys(ov).length;
  const p = parse(svg); if (!p) return svg;
  const groups = groupsOf(p.root);
  if (!has && !wrap) return svg;
  const perBlk = new Map(); groups.forEach((g) => { if (g.blk) perBlk.set(g.blk, (perBlk.get(g.blk) || 0) + 1); });
  groups.forEach((g) => {
    const o = ov && ov[g.i];
    const nodes = g.slots.flatMap((s) => s.nodes);
    if (o && o.o === g.text && typeof o.t === 'string') setGroup(g, o.t);
    if (wrap && g.blk && perBlk.get(g.blk) > 1) {
      g.slots.flatMap((s) => s.nodes).concat(nodes.filter(() => false)).forEach((el) => {
        if (!el.parentNode) return;
        const w = p.doc.createElementNS(NS, 'g'); w.setAttribute('data-blk', 'tx' + g.i); el.parentNode.insertBefore(w, el); w.appendChild(el);
      });
    }
  });
  return new XMLSerializer().serializeToString(p.root);
}
export const applyTextOverrides = (svg, ov) => prepareTexts(svg, ov, false);

export const BLOCK_NAMES = { title: 'Titular', big: 'Dato destacado', badge: 'Etiqueta', body: 'Texto secundario', note: 'Nota / llamada', sideText: 'Texto lateral', points: 'Lista', logo: 'Marca', footer: 'Pie', date: 'Fecha', cols: 'Columnas' };
