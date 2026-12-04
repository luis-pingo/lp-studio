// Fondo personalizado: color/degradado, división con borde (recto, rasgado, onda, curva), texturas y marco.
import { jaggedPath } from './util.js';

export const BGFX_DEFAULT = { on: false, hideTpl: true, type: 'solid', c1: '#f5f2eb', c2: '#d6281c', angle: 160, split: 'none', splitPos: 50, splitCol: '#d6281c', edge: 'recto', tex: 'none', texOp: 0.35, frame: false, frameCol: '#ffffff', frameInset: 40, frameR: 40 };

function edgePath(kind, edge, W, H, p) {
  const seed = 9;
  if (kind === 'diag') {
    const pts = [[W * (p + 0.25), 0], [W, 0], [W, H], [W * (p - 0.25), H]];
    return edge === 'rasgado' ? jaggedPath(pts, W * 0.008, W * 0.016, seed) : `M${pts.map((q) => q.join(',')).join('L')}Z`;
  }
  if (kind === 'v') {
    const x = W * p;
    if (edge === 'rasgado') return jaggedPath([[x, 0], [W, 0], [W, H], [x, H]], W * 0.008, W * 0.016, seed);
    if (edge === 'curva') return `M${x},0 C${x + W * 0.18},${H * 0.3} ${x - W * 0.18},${H * 0.7} ${x},${H} L${W},${H} L${W},0 Z`;
    if (edge === 'onda') { let d = `M${x},0`; const n = 4, h = H / n; for (let i = 0; i < n; i++) d += ` Q${x + (i % 2 ? -1 : 1) * W * 0.07},${i * h + h / 2} ${x},${(i + 1) * h}`; return d + ` L${W},${H} L${W},0 Z`; }
    return `M${x},0 L${W},0 L${W},${H} L${x},${H} Z`;
  }
  const y = H * p;
  if (edge === 'rasgado') return jaggedPath([[0, y], [W, y], [W, H], [0, H]], H * 0.006, H * 0.012, seed);
  if (edge === 'curva') return `M0,${y} C${W * 0.3},${y - H * 0.12} ${W * 0.7},${y + H * 0.12} ${W},${y} L${W},${H} L0,${H} Z`;
  if (edge === 'onda') { let d = `M0,${y}`; const n = 5, w = W / n; for (let i = 0; i < n; i++) d += ` Q${i * w + w / 2},${y + (i % 2 ? 1 : -1) * H * 0.05} ${(i + 1) * w},${y}`; return d + ` L${W},${H} L0,${H} Z`; }
  return `M0,${y} L${W},${y} L${W},${H} L0,${H} Z`;
}

/** Devuelve el SVG (como cadena) de las capas de fondo. */
export function bgLayers(f, W, H) {
  const a = ((f.angle ?? 160) * Math.PI) / 180, x2 = (0.5 + 0.5 * Math.sin(a)).toFixed(3), y2 = (0.5 - 0.5 * Math.cos(a)).toFixed(3), x1 = (1 - x2).toFixed(3), y1 = (1 - y2).toFixed(3);
  let s = '<defs>';
  if (f.type === 'linear') s += `<linearGradient id="bfxg" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${f.c1}"/><stop offset="1" stop-color="${f.c2}"/></linearGradient>`;
  if (f.type === 'radial') s += `<radialGradient id="bfxg" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="${f.c1}"/><stop offset="1" stop-color="${f.c2}"/></radialGradient>`;
  s += `<filter id="bfxp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .014" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 -.15"/></filter>`;
  s += `<filter id="bfxq" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".011 .019" numOctaves="4" seed="13"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 -.2"/></filter>`;
  s += `<filter id="bfxn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.1 -.3"/></filter>`;
  const u = Math.max(10, W / 54);
  s += `<pattern id="bfxd" width="${u}" height="${u}" patternUnits="userSpaceOnUse"><circle cx="${u / 2}" cy="${u / 2}" r="${u * 0.13}" fill="#000"/></pattern>`;
  s += `<pattern id="bfxl" width="${u * 0.8}" height="${u * 0.8}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${u * 0.12}" height="${u * 0.8}" fill="#000"/></pattern>`;
  s += `<pattern id="bfxc" width="${u * 2}" height="${u * 2}" patternUnits="userSpaceOnUse"><path d="M${u * 2},0 H0 V${u * 2}" fill="none" stroke="#000" stroke-width="${u * 0.06}"/></pattern></defs>`;
  s += `<rect width="${W}" height="${H}" fill="${f.type === 'solid' ? f.c1 : 'url(#bfxg)'}"/>`;
  if (f.split && f.split !== 'none') s += `<path d="${edgePath(f.split, f.edge || 'recto', W, H, (f.splitPos ?? 50) / 100)}" fill="${f.splitCol}"/>`;
  const op = f.texOp ?? 0.35;
  if (f.tex === 'arrugado') s += `<rect width="${W}" height="${H}" filter="url(#bfxp)" opacity="${op * 0.55}"/><rect width="${W}" height="${H}" filter="url(#bfxq)" opacity="${op * 0.45}"/>`;
  else if (f.tex === 'grano') s += `<rect width="${W}" height="${H}" filter="url(#bfxn)" opacity="${op}"/>`;
  else if (f.tex === 'puntos') s += `<rect width="${W}" height="${H}" fill="url(#bfxd)" opacity="${op * 0.6}"/>`;
  else if (f.tex === 'lineas') s += `<rect width="${W}" height="${H}" fill="url(#bfxl)" opacity="${op * 0.5}"/>`;
  else if (f.tex === 'cuadricula') s += `<rect width="${W}" height="${H}" fill="url(#bfxc)" opacity="${op * 0.5}"/>`;
  if (f.frame) { const i = f.frameInset ?? 40, m = W / 1080; s += `<rect x="${i * m}" y="${i * m}" width="${W - 2 * i * m}" height="${H - 2 * i * m}" rx="${(f.frameR ?? 40) * m}" fill="none" stroke="${f.frameCol}" stroke-width="${6 * m}"/>`; }
  return s;
}

/** Inserta las capas en el documento SVG ya analizado (debajo de todo) y, si se pide, quita el fondo de la plantilla. */
export function applyBgFx(doc, root, f, W, H) {
  if (!f || !f.on) return;
  const kids = () => [...root.children];
  if (f.hideTpl) {
    let guard = 0;
    for (const el of kids()) {
      if (el.tagName === 'defs' || el.tagName === 'clipPath') continue;
      const shape = ['rect', 'path', 'g', 'circle', 'ellipse', 'polygon', 'polyline', 'line'].includes(el.tagName);
      const onlyPhotoBlk = [...el.querySelectorAll('[data-blk]')].every((n) => n.getAttribute('data-blk') === 'photo'), own = el.getAttribute('data-blk');
      if (shape && (!own || own === 'photo') && onlyPhotoBlk && !el.querySelector('text,image') && ++guard < 14) { el.remove(); continue; }
      break;
    }
  }
  const frag = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${bgLayers(f, W, H)}</svg>`, 'image/svg+xml').documentElement;
  const defs = [...frag.children].filter((n) => n.tagName === 'defs'), rest = [...frag.children].filter((n) => n.tagName !== 'defs');
  const rd = root.querySelector('defs');
  defs.forEach((d) => [...d.children].forEach((n) => rd ? rd.appendChild(doc.importNode(n, true)) : root.insertBefore(doc.importNode(n, true), root.firstChild)));
  const anchor = kids().find((n) => n.tagName !== 'defs') || null;
  rest.forEach((n) => root.insertBefore(doc.importNode(n, true), anchor));
}
