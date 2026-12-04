import { signSvg, nfpaSvg } from '../ssoma/signs.js';
import { applyBgFx } from '../engine/bgfx.js';
import { jaggedPath } from '../engine/util.js';
// Bloques de texto movibles: agrupa los <text> del SVG según el campo que los originó
// (titular, texto, puntos…) y aplica desplazamiento/tamaño elegidos por el usuario.
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[*#|=_]/g, ' ').replace(/\s+/g, ' ').trim();

export const BLOCK_NAMES = {
  title: 'Titular',
  body: 'Texto secundario',
  badge: 'Etiqueta',
  points: 'Puntos',
  big: 'Dato destacado',
  note: 'Nota / dedicatoria',
  photo: 'Foto principal',
  photo2: 'Foto de apoyo',
  topRibbon: 'Cinta superior / Logo',
  sideL: 'Texto lateral izquierdo',
  sideR: 'Texto lateral derecho',
  sideText: 'Texto lateral',
  ribbon: 'Lazo de luto',
  logo: 'Logo de esquina',
  footer: 'Pie de marca',
  flogo: 'Logo del pie',
  subphoto_0: 'Foto de apoyo 1',
  subphoto_1: 'Foto de apoyo 2',
  subphoto_2: 'Foto de apoyo 3',
  subphoto_3: 'Foto de apoyo 4',
  subphoto_4: 'Foto de apoyo 5',
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => ['p' + i, 'Texto ' + (i + 1)])),
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => ['a' + i, 'Flecha ' + (i + 1)])),
};

import { measure } from '../engine/util.js';
import { ICONS } from '../engine/parts.js';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Elementos que añade el usuario (texto, imagen/logo, figuras, iconos). Posiciones como fracción del lienzo. */
export function extrasSvg(extras, W, H, photo = '') {
  const m = Math.min(W, H);
  return extras.map((e) => {
    const cx = e.fx * W, cy = e.fy * H, rot = e.rot || 0, op = e.op ?? 1;
    const fl = [e.blur ? `blur(${(e.blur * m / 540).toFixed(1)}px)` : '', e.gray ? 'grayscale(1)' : ''].filter(Boolean).join(' '), stl = (e.blend ? 'mix-blend-mode:multiply;' : '') + (fl ? 'filter:' + fl : '');
    const SHAPES = ['rect', 'circle', 'rasgado', 'pincel', 'triangle', 'star', 'arrow'];
    const wrap = (inner) => {
      let fill = '';
      if (e.img && SHAPES.includes(e.type)) { const w0 = e.w * m, h0 = Math.max(4, (e.h ?? e.w) * m), z = e.iz || 1, iw = w0 * z, ih = h0 * z, ix = cx - iw / 2 + (e.ix || 0) * w0, iy = cy - ih / 2 + (e.iy || 0) * h0, cid = 'ci_' + e.id; fill = `<clipPath id="${cid}">${inner}</clipPath><g clip-path="url(#${cid})"><image href="${e.img}" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice"/></g>`; }
      return `<g data-blk="${e.id}"><g transform="rotate(${rot} ${cx} ${cy})" opacity="${op}"${stl ? ` style="${stl}"` : ''}>${inner}${fill}</g></g>`;
    };
    if (e.type === 'text') {
      const fam = e.font || 'Archivo', sz = e.sz * m, ls = String(e.text || '').split('\n'), lh = sz * 1.15, y0 = cy - ((ls.length - 1) * lh) / 2 + sz * 0.35;
      const al = e.align || 'middle', ax = al === 'start' ? cx - (e.wbox || 0) / 2 : al === 'end' ? cx + (e.wbox || 0) / 2 : cx;
      const widths = ls.map((l) => measure(l, sz, e.weight || 800, fam)), maxW = Math.max(...widths, 1);
      let bg = '';
      if (e.bg) { const p = sz * 0.4; bg = `<rect x="${cx - maxW / 2 - p}" y="${cy - (ls.length * lh) / 2 - p * 0.2}" width="${maxW + p * 2}" height="${ls.length * lh + p * 0.4}" rx="${e.bgR ?? sz * 0.25}" fill="${e.bg}"/>`; }
      const stroke = e.stroke ? ` stroke="${e.stroke}" stroke-width="${sz * 0.1}" paint-order="stroke" stroke-linejoin="round"` : '';
      const u = e.underline ? ' text-decoration="underline" style="text-decoration:underline;text-underline-offset:3px"' : '';
      let underLine = '';
      if (e.underline) {
        underLine = ls.map((l, i) => {
          const lw = widths[i] || maxW;
          const ly = y0 + i * lh + sz * 0.18;
          return `<line x1="${cx - lw / 2}" y1="${ly}" x2="${cx + lw / 2}" y2="${ly}" stroke="${e.color}" stroke-width="${Math.max(2, sz * 0.08)}" stroke-linecap="round"/>`;
        }).join('');
      }
      return wrap(bg + underLine + `<text x="${cx}" y="${y0}" text-anchor="middle" font-family="'${fam}', sans-serif" font-size="${sz}" font-weight="${e.weight || 800}" fill="${e.color}"${e.italic ? ' font-style="italic"' : ''}${u}${stroke}${e.shadow ? ' filter="url(#shs)"' : ''}>${ls.map((l, i) => `<tspan x="${cx}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('')}</text>`);
    }
    if (e.type === 'image') { const w = e.w * m, h = w * (e.ar || 1); return wrap(`<image href="${e.src}" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"${e.shadow ? ' filter="url(#shs)"' : ''}/>`); }
    const w = e.w * m, h = Math.max(4, (e.h ?? e.w) * m), x0 = cx - w / 2, y0 = cy - h / 2, f = e.color, sh = e.shadow ? ' filter="url(#shs)"' : '';
    const st = e.stroke ? ` stroke="${e.stroke}" stroke-width="${Math.max(2, m * 0.006)}"` : '';
    if (e.type === 'rasgado' || e.type === 'pincel') {
      const seed = [...String(e.id)].reduce((a, ch) => a + ch.charCodeAt(0), 7), br = e.type === 'pincel', pts = br ? [[x0 + w * 0.03, y0 + h * 0.05], [x0 + w, y0 + h * 0.12], [x0 + w * 0.97, y0 + h * 0.95], [x0, y0 + h * 0.88]] : [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
      return wrap(`<path d="${jaggedPath(pts, (br ? 0.016 : 0.007) * m, (br ? 0.02 : 0.014) * m, seed)}" fill="${f}"${st}${sh}/>`);
    }
    if (e.type === 'ssoma') return wrap(signSvg(e.sid, cx, cy, e.w * m));
    if (e.type === 'nfpa') return wrap(nfpaSvg(e.vals || ['3', '0', '0', ''], cx, cy, e.w * m));
    if (e.type === 'cristal') {
      const cid = 'cr_' + e.id, isC = e.shape === 'circle', bl = ((e.blur ?? 18) * W / 1080).toFixed(1), rr = (e.r ?? 0.03) * m;
      const sh = isC ? `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}"/>` : `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="${rr}"/>`;
      const back = photo ? `<g clip-path="url(#${cid})"><image href="${photo}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" style="filter:blur(${bl}px)"/></g>` : '';
      const tint = (isC ? sh.replace('<ellipse', '<ellipse fill="' + f + '" fill-opacity=".22" stroke="#fff" stroke-opacity=".55" stroke-width="' + Math.max(2, m * 0.004) + '"') : sh.replace('<rect', '<rect fill="' + f + '" fill-opacity=".22" stroke="#fff" stroke-opacity=".55" stroke-width="' + Math.max(2, m * 0.004) + '"'));
      return wrap(`<clipPath id="${cid}">${sh}</clipPath>${back}${tint}`);
    }
    if (e.type === 'circle') return wrap(`<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}" fill="${f}"${st}${sh}/>`);
    if (e.type === 'triangle') return wrap(`<polygon points="${cx},${y0} ${x0 + w},${y0 + h} ${x0},${y0 + h}" fill="${f}"${st}${sh}/>`);
    if (e.type === 'star') { let pts = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.2 : 0.5, a = (i * Math.PI) / 5 - Math.PI / 2; pts += `${(cx + Math.cos(a) * r * w).toFixed(1)},${(cy + Math.sin(a) * r * h).toFixed(1)} `; } return wrap(`<polygon points="${pts}" fill="${f}"${st}${sh}/>`); }
    if (e.type === 'arrow') return wrap(`<polygon points="${x0},${cy - h * 0.2} ${x0 + w * 0.6},${cy - h * 0.2} ${x0 + w * 0.6},${y0} ${x0 + w},${cy} ${x0 + w * 0.6},${y0 + h} ${x0 + w * 0.6},${cy + h * 0.2} ${x0},${cy + h * 0.2}" fill="${f}"${st}${sh}/>`);
    if (e.type === 'icon') return wrap(`<g transform="translate(${x0} ${y0}) scale(${w / 24})"><path d="${ICONS[e.name] || ICONS.check}" fill="none" stroke="${f}" stroke-width="${e.sw || 1.8}" stroke-linecap="round" stroke-linejoin="round"/></g>`);
    return wrap(`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="${e.type === 'line' ? h / 2 : (e.r || 0) * m}" fill="${f}"${st}${sh}/>`);
  }).join('');
}

export function transformOf(o) {
  if (!o) return '';
  const { dx = 0, dy = 0, s = 1, cx = 0, cy = 0 } = o;
  return `translate(${dx.toFixed(1)} ${dy.toFixed(1)})` + (s !== 1 ? ` translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(3)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})` : '');
}

export function applyOffsets(root, offsets) {
  root.querySelectorAll('[data-blk]').forEach((el) => {
    const o = offsets[el.getAttribute('data-blk')];
    if (o) el.setAttribute('transform', transformOf(o)); else el.removeAttribute('transform');
  });
}

/** Devuelve el SVG con los textos agrupados en [data-blk] y los desplazamientos aplicados. */
export function arrange(svg, content, offsets = {}, opts = {}) {
  const { hide = {}, extras = [], layerOrder = [], imgFx = {}, txtFx = {}, photo = '', bgFx = null } = opts;
  if (extras.length) { const vb = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(svg); if (vb) svg = svg.replace(/<\/svg>\s*$/, extrasSvg(extras, +vb[1], +vb[2], photo) + '</svg>'); }
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  const root = doc.documentElement;
  if (!root || root.querySelector('parsererror') || root.nodeName === 'parsererror') return svg;
  if (bgFx && bgFx.on) { const vbm0 = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(svg); if (vbm0) applyBgFx(doc, root, bgFx, +vbm0[1], +vbm0[2]); }
  const src = {
    big: norm(content.big),
    badge: norm(content.badge),
    title: norm(content.title),
    body: norm(content.body),
    note: norm(content.note),
    sideText: norm(content.sideText),
  };
  const pts = (content.points || []).flatMap((p) => String(p).split('|')).map(norm).filter(Boolean);
  const match = (tx) => {
    for (const id of ['big', 'badge', 'title', 'body', 'note', 'sideText']) {
      if (src[id] && (src[id].includes(tx) || tx.includes(src[id]))) return id;
    }
    return pts.some((p) => p.includes(tx) || tx.includes(p)) ? 'points' : null;
  };
  [...root.querySelectorAll('g[data-rich]')].forEach((g) => {
    if (g.closest('[data-blk]')) return;
    const tx = norm([...g.querySelectorAll('text')].map((t) => t.textContent).join(' '));
    if (tx.length < 2) return;
    const id = match(tx); if (id) g.setAttribute('data-blk', id);
  });
  [...root.querySelectorAll('text')].forEach((t) => {
    if (t.closest('[data-blk]') || t.parentNode !== root) return;
    const tx = norm(t.textContent);
    if (tx.length < 2) return;
    const id = match(tx);
    if (!id) return;
    const g = doc.createElementNS(root.namespaceURI, 'g');
    g.setAttribute('data-blk', id);
    root.insertBefore(g, t); g.appendChild(t);
  });

  // Reordenar capas si el usuario las cambió (traer al frente, subir, bajar, enviar al fondo)
  if (layerOrder && layerOrder.length) {
    layerOrder.forEach((id) => {
      const els = root.querySelectorAll(`[data-blk="${id}"]`);
      els.forEach((el) => (el.parentNode || root).appendChild(el));
    });
  }

  const vbm = /viewBox="0 0 (\d+(?:\.\d+)?)/.exec(svg), sc = vbm ? +vbm[1] / 1080 : 1;
  Object.entries(imgFx || {}).forEach(([id, f]) => {
    if (!f) return;
    const flt = [f.blur ? `blur(${(f.blur * sc).toFixed(1)}px)` : '', f.gray ? 'grayscale(1)' : ''].filter(Boolean).join(' ');
    if ((f.z && f.z !== 1) || f.px || f.py) {
      root.querySelectorAll(`[data-blk="${id}"] image`).forEach((im, i) => {
        const x = +im.getAttribute('x') || 0, y = +im.getAttribute('y') || 0, w = +im.getAttribute('width'), h = +im.getAttribute('height'); if (!w || !h) return;
        const z = f.z || 1, nw = w * z, nh = h * z;
        if (!im.getAttribute('clip-path')) { let defs = root.querySelector('defs'); if (!defs) { defs = doc.createElementNS(root.namespaceURI, 'defs'); root.insertBefore(defs, root.firstChild); } const cp = doc.createElementNS(root.namespaceURI, 'clipPath'), rc = doc.createElementNS(root.namespaceURI, 'rect'), cid = `icp_${id}_${i}`; cp.setAttribute('id', cid); ['x', 'y', 'width', 'height'].forEach((k, j) => rc.setAttribute(k, [x, y, w, h][j])); cp.appendChild(rc); defs.appendChild(cp); im.setAttribute('clip-path', `url(#${cid})`); }
        im.setAttribute('width', nw); im.setAttribute('height', nh); im.setAttribute('x', x - (nw - w) / 2 + (f.px || 0) * w); im.setAttribute('y', y - (nh - h) / 2 + (f.py || 0) * h);
      });
    }
    root.querySelectorAll(`[data-blk="${id}"]`).forEach((el) => { let st = el.getAttribute('style') || ''; if (flt) st += ';filter:' + flt; if (f.op != null && f.op < 1) st += ';opacity:' + f.op; el.setAttribute('style', st); });
  });
  Object.entries(txtFx || {}).forEach(([id, f]) => { if (!f) return; root.querySelectorAll(`[data-blk="${id}"] text`).forEach((t) => { if (f.color) t.setAttribute('fill', f.color); if (f.font) t.setAttribute('font-family', `'${f.font}', sans-serif`); }); });
  Object.keys(hide).forEach((id) => { if (hide[id]) root.querySelectorAll('[data-blk="' + id + '"]').forEach((n) => n.remove()); });
  applyOffsets(root, offsets);
  return new XMLSerializer().serializeToString(root);
}

/** Caja (coordenadas locales del SVG vivo) que envuelve todos los elementos de un bloque. */
export function blockBox(svg, id, withTransform = true) {
  const els = [...svg.querySelectorAll(`[data-blk="${id}"]`)];
  if (!els.length) return null;
  const inv = svg.getScreenCTM()?.inverse();
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  els.forEach((el) => {
    if (withTransform && inv) {
      const r = el.getBoundingClientRect();
      [[r.left, r.top], [r.right, r.bottom]].forEach(([px, py]) => { const p = svg.createSVGPoint(); p.x = px; p.y = py; const q = p.matrixTransform(inv); x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y); });
    } else {
      const b = el.getBBox(); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
    }
  });
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
