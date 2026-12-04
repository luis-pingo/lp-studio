// Motor SVG: documento, fondo/escena (foto o gráfico) y zócalo curvo de marca.
import { FONTS } from '../fonts.js';
import { T, FONT, fit, textOn, lighten, darken, mix, measure, esc } from './util.js';
import { watermark } from './parts.js';

export const FORMATS = {
  retrato: { id: 'retrato', w: 1080, h: 1350, label: 'Instagram / FB vertical 4:5', dim: '1080×1350' },
  cuadrado: { id: 'cuadrado', w: 1080, h: 1080, label: 'Instagram / FB / WA', dim: '1080×1080' },
  historia: { id: 'historia', w: 1080, h: 1920, label: 'TikTok / Historia', dim: '1080×1920' },
  mosaico: { id: 'mosaico', w: 2160, h: 2160, label: 'Facebook 4 fotos (2×2)', dim: '2160×2160 → 4 piezas', grid: [2, 2] },
  mosaico2: { id: 'mosaico2', w: 2160, h: 1080, label: 'Facebook 2 fotos (1×2)', dim: '2160×1080 → 2 piezas', grid: [2, 1] },
  portada: { id: 'portada', w: 1200, h: 630, label: 'Portada / Banner', dim: '1200×630' },
  horizontal: { id: 'horizontal', w: 1920, h: 1080, label: 'Pantalla / YouTube 16:9', dim: '1920×1080', extra: true },
  pinterest: { id: 'pinterest', w: 1000, h: 1500, label: 'Pinterest 2:3', dim: '1000×1500', extra: true },
  cartel: { id: 'cartel', w: 1500, h: 2000, label: 'Cartel 3:4', dim: '1500×2000', extra: true },
  a4: { id: 'a4', w: 1240, h: 1754, label: 'Documento A4', dim: '1240×1754', extra: true },
  a3h: { id: 'a3h', w: 2480, h: 1754, label: 'Cartel A3 horizontal', dim: '2480×1754', extra: true },
  a3v: { id: 'a3v', w: 1754, h: 2480, label: 'Cartel A3 vertical', dim: '1754×2480', extra: true },
  a4h: { id: 'a4h', w: 1754, h: 1240, label: 'Documento A4 horizontal', dim: '1754×1240', extra: true },
  custom: { id: 'custom', w: 1080, h: 1080, label: 'Personalizado', dim: '1080×1080', extra: true },
};

export function makeCtx({ fmt, brand, content, photo, photos, fit: fitMode, bg, bgA, bgB, tint, pos, photoDim, footerStyle, wm, feather, fx }) {
  const f = FORMATS[fmt] || FORMATS.cuadrado;
  const W = f.w, H = f.h;
  const wide = W > H, tall = H > W * 1.3;
  const fh = Math.round(tall ? H * 0.15 : wide ? H * 0.23 : H * 0.17);
  return {
    W, H, wide, tall, fh, bot: H - fh, pad: Math.round(Math.min(W, H) * 0.06),
    brand: { ...brand, bgA, bgB }, k: content, photo, photos: photos || [], tint: tint || 0, pos, photoDim, footerStyle, wm, fitMode: fitMode || 'blur', bg: bg || 'rayos', fmt, feather: feather || 'none', fx: fx || {},
  };
}

/** Envuelve el contenido en un documento SVG con la fuente embebida. */
export function doc(c, defs, body) {
  const faces = Object.entries(FONTS).filter(([n]) => n === FONT || body.includes(`'${n}'`)).map(([n, f]) => `@font-face{font-family:'${n}';font-weight:${f.weight};src:url(data:font/woff2;base64,${f.b64}) format('woff2');}`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${c.W}" height="${c.H}" viewBox="0 0 ${c.W} ${c.H}">
<defs><style>${faces}</style>
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity=".28"/></filter>
<filter id="shs" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".3"/></filter>
<filter id="gray"><feColorMatrix type="saturate" values="0"/></filter>
<filter id="wmw"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter><filter id="wmd"><feColorMatrix type="matrix" values="0 0 0 0 .05  0 0 0 0 .05  0 0 0 0 .05  0 0 0 1 0"/></filter>
<filter id="bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="28"/></filter>${defs || ''}</defs>
${body}${(!body.includes('data-wm') && c.wm && c.wm.mode && c.wm.mode !== 'off') ? watermark(c, 0, 0, c.W, c.H) : ''}</svg>`;
}

/* ───────────── Fondos gráficos programáticos ───────────── */
export const BACKGROUNDS = [
  { id: 'rayos', label: 'Rayos' }, { id: 'diagonal', label: 'Diagonal' }, { id: 'puntos', label: 'Puntos' },
  { id: 'olas', label: 'Olas' }, { id: 'malla', label: 'Malla' }, { id: 'claro', label: 'Papel claro' }, { id: 'solido', label: 'Color sólido' }, { id: 'degrade', label: 'Degradé de 2 colores' },
];

export function graphicBg(id, x, y, w, h, brand) {
  const p = brand.primary, a = brand.accent;
  const g = `bg${Math.abs(x + y + w) % 997}`;
  const cx = x + w / 2, cy = y + h * 0.55, R = Math.hypot(w, h);
  let s = '';
  switch (id) {
    case 'solido':
      s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${brand.bgA || '#ffffff'}"/>`;
      break;
    case 'degrade':
      s = `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${brand.bgA || '#ffffff'}"/><stop offset="1" stop-color="${brand.bgB || '#111315'}"/></linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`;
      break;
    case 'diagonal':
      s = `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lighten(p, .08)}"/><stop offset="1" stop-color="${darken(p, .45)}"/></linearGradient>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
<polygon points="${x + w * .55},${y} ${x + w},${y} ${x + w},${y + h * .7}" fill="${a}" opacity=".18"/>
<polygon points="${x},${y + h * .75} ${x + w * .5},${y + h} ${x},${y + h}" fill="${a}" opacity=".22"/>`;
      break;
    case 'puntos': {
      const step = Math.max(26, Math.round(Math.min(w, h) / 22));
      s = `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${darken(p, .25)}"/><stop offset="1" stop-color="${darken(p, .6)}"/></linearGradient>
<pattern id="${g}p" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="${step / 2}" cy="${step / 2}" r="${step * .11}" fill="${a}" opacity=".35"/></pattern>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g}p)"/>`;
      break;
    }
    case 'olas':
      s = `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(p, .12)}"/><stop offset="1" stop-color="${darken(p, .4)}"/></linearGradient>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
${[0, 1, 2].map((i) => { const yy = y + h * (.45 + i * .18); return `<path d="M${x},${yy} C${x + w * .25},${yy - h * .1} ${x + w * .5},${yy + h * .1} ${x + w},${yy - h * .05} V${y + h} H${x} Z" fill="${i % 2 ? a : '#fff'}" opacity="${0.1 + i * 0.05}"/>`; }).join('')}`;
      break;
    case 'malla':
      s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${darken(p, .5)}"/>
<radialGradient id="${g}a"><stop offset="0" stop-color="${p}"/><stop offset="1" stop-color="${p}" stop-opacity="0"/></radialGradient>
<radialGradient id="${g}b"><stop offset="0" stop-color="${a}" stop-opacity=".75"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
<circle cx="${x + w * .2}" cy="${y + h * .25}" r="${R * .55}" fill="url(#${g}a)"/><circle cx="${x + w * .85}" cy="${y + h * .6}" r="${R * .5}" fill="url(#${g}b)"/>`;
      break;
    case 'claro':
      s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lighten(p, .93)}"/>
<circle cx="${x + w * .9}" cy="${y + h * .1}" r="${Math.min(w, h) * .4}" fill="${a}" opacity=".16"/>
<circle cx="${x + w * .05}" cy="${y + h * .9}" r="${Math.min(w, h) * .3}" fill="${p}" opacity=".10"/>`;
      break;
    default: { // rayos
      const n = 16, rays = [];
      for (let i = 0; i < n; i += 2) {
        const a1 = (i / n) * Math.PI * 2, a2 = ((i + 1) / n) * Math.PI * 2;
        rays.push(`${cx},${cy} ${(cx + Math.cos(a1) * R).toFixed(1)},${(cy + Math.sin(a1) * R).toFixed(1)} ${(cx + Math.cos(a2) * R).toFixed(1)},${(cy + Math.sin(a2) * R).toFixed(1)}`);
      }
      s = `<radialGradient id="${g}" cx="50%" cy="55%" r="75%"><stop offset="0" stop-color="${lighten(p, .15)}"/><stop offset="1" stop-color="${darken(p, .5)}"/></radialGradient>
<clipPath id="${g}c"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
<g clip-path="url(#${g}c)">${rays.map((r) => `<polygon points="${r}" fill="${a}" opacity=".13"/>`).join('')}</g>`;
    }
  }
  return s;
}

/** Escena: foto del usuario (ajuste + encuadre + zoom + oscurecido + desvanecido) o fondo gráfico, recortada al área. */
export function scene(c, x, y, w, h, { tint = 0 } = {}) {
  const id = `sc${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`;
  const clip = `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
  let inner;
  const total = Math.min(0.85, tint + (c.photo ? c.tint || 0 : 0));
  let featherDefs = '', featherMaskAttr = '';

  if (c.photo) {
    const d = c.photoDim || { w: 4, h: 3 }, p = c.pos || { x: 0.5, y: 0.5, z: 1 };

    // Fundido de bordes con intensidad ajustable (suave y gradual)
    const fth = c.feather || 'none', fxo = c.fx || {}, amt = Math.min(0.95, Math.max(0.06, fxo.fadeAmt ?? 0.32));
    const mid = `fth_${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`;
    const lin = { bottom: [0, 0, 0, 1], top: [0, 1, 0, 0], left: [1, 0, 0, 0], right: [0, 0, 1, 0] }[fth];
    const stops = `<stop offset="${(1 - amt).toFixed(2)}" stop-color="#fff"/><stop offset="${(1 - amt * 0.35).toFixed(2)}" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>`;
    if (lin) {
      featherDefs = `<linearGradient id="${mid}G" x1="${lin[0]}" y1="${lin[1]}" x2="${lin[2]}" y2="${lin[3]}">${stops}</linearGradient><mask id="${mid}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${mid}G)"/></mask>`;
      featherMaskAttr = ` mask="url(#${mid})"`;
    } else if (fth === 'soft' || fth === 'edges') {
      featherDefs = `<radialGradient id="${mid}G" cx="50%" cy="50%" r="${fth === 'soft' ? 50 : 62}%">${stops.replace(/offset="([0-9.]+)"/g, (m, o) => 'offset="' + (fth === 'soft' ? o : (+o * 0.9).toFixed(2)) + '"')}</radialGradient><mask id="${mid}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${mid}G)"/></mask>`;
      featherMaskAttr = ` mask="url(#${mid})"`;
    } else if (fth === 'topbottom') {
      featherDefs = `<linearGradient id="${mid}G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${amt.toFixed(2)}" stop-color="#fff"/><stop offset="${(1 - amt).toFixed(2)}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${mid}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${mid}G)"/></mask>`;
      featherMaskAttr = ` mask="url(#${mid})"`;
    }

    const place = (mode, z, extra = '') => {
      const k0 = mode === 'cover' ? Math.max(w / d.w, h / d.h) : Math.min(w / d.w, h / d.h);
      const dw = d.w * k0 * z, dh = d.h * k0 * z;
      return `<image href="${c.photo}" x="${(x + (w - dw) * p.x).toFixed(1)}" y="${(y + (h - dh) * p.y).toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" preserveAspectRatio="none" ${extra}/>`;
    };
    if (c.fitMode === 'cover') inner = place('cover', p.z);
    else if (c.fitMode === 'contain') inner = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${darken(c.brand.primary, .5)}"/>` + place('contain', p.z);
    else inner = `<g filter="url(#bl)" transform="translate(${x + w / 2} ${y + h / 2}) scale(1.25) translate(${-(x + w / 2)} ${-(y + h / 2)})">${place('cover', 1)}</g>` + place('contain', p.z);
  } else inner = graphicBg(c.bg, x, y, w, h, c.brand);

  const fxo2 = c.fx || {};
  if (c.photo && (fxo2.blur || fxo2.gray)) {
    const fid = `fxf_${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`;
    featherDefs += `<filter id="${fid}" x="-6%" y="-6%" width="112%" height="112%">${fxo2.gray ? '<feColorMatrix type="saturate" values="0"/>' : ''}${fxo2.blur ? `<feGaussianBlur stdDeviation="${(fxo2.blur * (c.W / 1080)).toFixed(1)}"/>` : ''}</filter>`;
    inner = `<g filter="url(#${fid})">${inner}</g>`;
  }
  if (c.photo && fxo2.op != null && fxo2.op < 1) inner = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.brand.bgA || '#ffffff'}"/><g opacity="${Math.max(0.05, fxo2.op)}">${inner}</g>`;
  if (c.photo && fxo2.veilOp > 0) inner += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fxo2.veil || '#ffffff'}" opacity="${Math.min(0.95, fxo2.veilOp)}"/>`;
  const tintS = total ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity="${total.toFixed(2)}"/>` : '';
  const photoWrapper = `<g data-blk="photo"${featherMaskAttr}>${inner}${tintS}</g>`;
  return clip + featherDefs + `<g clip-path="url(#${id})">${photoWrapper}${watermark(c, x, y, w, h)}</g>`;
}

const PHONE = 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z';
export const CHECK = 'M5 12.5l4.2 4.2L19 7';

/** Zócalo curvo de marca (logo, nombre, eslogan, teléfonos). */
export function footer(c, o = {}) {
  const { W, H, fh, brand: b } = c;
  const st = c.footerStyle && c.footerStyle !== 'auto' ? c.footerStyle : (o.flat ? 'plano' : 'curvo');
  if (st === 'ninguno') return '';
  const y = H - fh, cv = st === 'curvo' ? fh * 0.2 : 0, rr = fh * 0.22, dg = fh * 0.26, m = c.pad * 0.5;
  const bgc = o.light && st !== 'minimo' ? '#ffffff' : b.primary;
  const acc = b.accent;
  const dkm = darken(b.primary, 0.55);
  const ink = st === 'minimo' ? '#ffffff' : (o.light ? '#111315' : textOn(b.primary));
  let s = '', top, bottom = H;
  if (st === 'curvo') {
    const curve = (dy) => `M0,${y + cv + dy} Q${W / 2},${y - cv + dy} ${W},${y + cv + dy} V${H} H0 Z`;
    s += `<path d="${curve(-Math.max(8, fh * 0.07))}" fill="${acc}"/><path d="${curve(0)}" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + cv * 0.95;
  } else if (st === 'plano') {
    s += `<path d="M0,${y + rr} Q0,${y} ${rr},${y} H${W - rr} Q${W},${y} ${W},${y + rr} V${H} H0 Z" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + rr * 0.3;
  } else if (st === 'diagonal') {
    s += `<path d="M0,${y + dg - 12} L${W},${y - 12} V${y + 2} L0,${y + dg + 2} Z" fill="${acc}"/><path d="M0,${y + dg} L${W},${y} V${H} H0 Z" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + dg * 0.75;
  } else if (st === 'tarjeta') {
    const ch = fh * 0.8, cy0 = y + fh * 0.12;
    s += `<rect x="${m}" y="${cy0}" width="${W - m * 2}" height="${ch}" rx="${ch * 0.28}" fill="${bgc}" filter="url(#sh)"/><rect x="${m}" y="${cy0 + ch * 0.18}" width="9" height="${ch * 0.64}" rx="4" fill="${acc}"/>`;
    top = cy0 + ch * 0.05; bottom = cy0 + ch * 0.95;
  } else if (st === 'olas') {
    const a = fh * 0.17, w = (k0, dy) => `M0,${y + a + dy} C${W * 0.2},${y - a + dy} ${W * 0.4},${y + a * 1.6 + dy} ${W * 0.6},${y + a * 0.2 + dy} S${W * 0.9},${y - a * 0.6 + dy} ${W},${y + a * 0.4 + dy} V${H} H0 Z`;
    s += `<path d="${w(0, -a * 0.9)}" fill="${acc}" opacity=".9"/><path d="${w(0, 0)}" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + a * 1.3;
  } else if (st === 'cerros') {
    const hill = (pk, dy) => { let d = `M0,${y + dy + fh * 0.25}`; const n = pk.length; pk.forEach((h, i) => { const x1 = ((i + 0.5) / n) * W, x2 = ((i + 1) / n) * W; d += ` Q${x1 - W / n * 0.1},${y + dy + fh * (0.25 - h)} ${x1},${y + dy + fh * (0.22 - h)} T${x2},${y + dy + fh * 0.25}`; }); return d + ` V${H} H0 Z`; };
    s += `<path d="${hill([0.2, 0.08, 0.24, 0.12, 0.2, 0.1], -fh * 0.05)}" fill="${acc}" opacity=".85"/><path d="${hill([0.1, 0.22, 0.06, 0.18, 0.08, 0.2], fh * 0.02)}" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + fh * 0.3;
  } else if (st === 'zigzag') {
    const n = 16, d = fh * 0.13; let p = `M0,${y + d}`; for (let i = 0; i < n; i++) p += ` L${((i + 0.5) / n) * W},${y} L${((i + 1) / n) * W},${y + d}`;
    s += `<path d="${p} V${H} H0 Z" fill="${bgc}" filter="url(#shs)"/>`;
    s += `<rect x="0" y="${y + d + 6}" width="${W}" height="5" fill="${acc}"/>`;
    top = y + d + 10;
  } else if (st === 'feston') {
    const n = 12, r = W / n / 2; let p = `M0,${y}`; for (let i = 0; i < n; i++) p += ` A${r},${r} 0 0 0 ${(i + 1) * 2 * r},${y}`;
    s += `<path d="M0,${y - 2} H${W} V${H} H0 Z" fill="${bgc}" filter="url(#shs)"/>`;
    for (let i = 0; i < n; i++) s += `<circle cx="${(i + 0.5) * 2 * r}" cy="${y}" r="${r * 0.9}" fill="${bgc}"/><circle cx="${(i + 0.5) * 2 * r}" cy="${y + r * 0.9}" r="3.5" fill="${acc}"/>`;
    s += `<rect x="0" y="${y - 4}" width="${W}" height="${r * 1.2}" fill="${bgc}"/>`;
    top = y + r * 1.4;
  } else if (st === 'diagonalInv') {
    s += `<path d="M0,${y} L${W},${y + dg - 12} V${y + dg + 2} L0,${y + 14} Z" fill="${acc}"/><path d="M0,${y + 14} L${W},${y + dg} V${H} H0 Z" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + dg * 0.85;
  } else if (st === 'doble') {
    s += `<path d="M0,${y + fh * 0.2} C${W * 0.3},${y - fh * 0.2} ${W * 0.7},${y + fh * 0.4} ${W},${y} V${H} H0 Z" fill="${acc}"/><path d="M0,${y + fh * 0.32} C${W * 0.3},${y - fh * 0.05} ${W * 0.7},${y + fh * 0.5} ${W},${y + fh * 0.14} V${H} H0 Z" fill="${bgc}" filter="url(#shs)"/>`;
    top = y + fh * 0.38;
  } else if (st === 'separado') {
    const ch = fh * 0.66, cy0 = y + fh * 0.17, lw = W * 0.6 - m, rr2 = ch / 2;
    s += `<rect x="${m}" y="${cy0}" width="${lw}" height="${ch}" rx="${rr2}" fill="${bgc}" filter="url(#sh)"/><rect x="${W * 0.63}" y="${cy0}" width="${W - W * 0.63 - m}" height="${ch}" rx="${rr2}" fill="${acc}" filter="url(#sh)"/>`;
    top = cy0; bottom = cy0 + ch;
  } else { // minimo: degradé oscuro, sin banda
    s += `<linearGradient id="fmn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dkm}" stop-opacity="0"/><stop offset=".55" stop-color="${dkm}" stop-opacity=".82"/><stop offset="1" stop-color="${dkm}" stop-opacity=".95"/></linearGradient><rect x="0" y="${y - fh * 0.35}" width="${W}" height="${fh * 1.35}" fill="url(#fmn)"/>`;
    top = y + fh * 0.1;
  }
  const area = bottom - top, cy = top + area / 2, pad = c.pad;
  const logoS = Math.min(area * 0.78, fh * 0.62);
  let x = pad;
  const phones = [b.phone1, b.phone2].filter((p) => p && p.trim());
  // logo
  const lst = b.logoStyle || 'caja';
  s += '<g data-blk="flogo">';
  if (b.logo && lst === 'libre') {
    s += `<image href="${b.logo}" x="${x}" y="${cy - logoS / 2}" width="${logoS}" height="${logoS}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>`;
  } else if (b.logo && lst === 'circulo') {
    s += `<clipPath id="lgc"><circle cx="${x + logoS / 2}" cy="${cy}" r="${logoS / 2}"/></clipPath><circle cx="${x + logoS / 2}" cy="${cy}" r="${logoS / 2}" fill="#fff"/><image href="${b.logo}" x="${x}" y="${cy - logoS / 2}" width="${logoS}" height="${logoS}" preserveAspectRatio="xMidYMid slice" clip-path="url(#lgc)"/>`;
  } else if (b.logo) {
    s += `<rect x="${x}" y="${cy - logoS / 2}" width="${logoS}" height="${logoS}" rx="${logoS * 0.2}" fill="${o.light ? '#f1f1f1' : '#fff'}"/>`;
    s += `<image href="${b.logo}" x="${x + logoS * .08}" y="${cy - logoS / 2 + logoS * .08}" width="${logoS * .84}" height="${logoS * .84}" preserveAspectRatio="xMidYMid meet"/>`;
  } else {
    const ini = (b.name || '?').trim().slice(0, 1).toUpperCase();
    s += `<rect x="${x}" y="${cy - logoS / 2}" width="${logoS}" height="${logoS}" rx="${logoS * 0.2}" fill="${acc}"/>` + T(ini, x + logoS / 2, cy + logoS * 0.17, { size: logoS * 0.5, fill: textOn(acc), anchor: 'middle', weight: 900 });
  }
  s += '</g>';
  x += logoS + pad * 0.5;
  const phoneW = phones.length ? Math.min(W * 0.36, Math.max(...phones.map((p) => measure(p, fh * 0.2, 800))) + fh * 0.5) : 0;
  let nameW = W - pad - x - phoneW - (phones.length ? pad * 0.4 : 0);
  if (st === 'separado') nameW = Math.min(nameW, W * 0.6 - x - pad * 0.3);
  const hasSlogan = (b.slogan || '').trim();
  const nm = fit(b.name || 'Tu marca', { maxW: nameW, maxH: area * (hasSlogan ? 0.46 : 0.7), max: fh * 0.3, min: 14, weight: 900, lh: 1, upper: false });
  const sl = hasSlogan ? fit(b.slogan, { maxW: nameW, maxH: area * 0.3, max: fh * 0.16, min: 11, weight: 600, lh: 1.05 }) : null;
  const blockH = nm.h + (sl ? sl.h + fh * 0.04 : 0);
  let ty = cy - blockH / 2;
  nm.lines.forEach((l, i) => { s += T(l, x, ty + nm.size * 0.82 + i * nm.size * nm.lh, { size: nm.size, weight: 900, fill: ink }); });
  ty += nm.h + fh * 0.04;
  if (sl) sl.lines.forEach((l, i) => { s += T(l, x, ty + sl.size * 0.82 + i * sl.size * sl.lh, { size: sl.size, weight: 600, fill: ink, opacity: 0.85 }); });
  // teléfonos
  if (phones.length) {
    const ps = Math.min(fh * 0.21, 44), rowH = ps * 1.55, bh = phones.length * rowH;
    const rx = W - pad;
    phones.forEach((p, i) => {
      const ry = cy - bh / 2 + i * rowH + rowH / 2;
      const tw = measure(p, ps, 800);
      s += T(p, rx, ry + ps * 0.34, { size: ps, weight: 800, fill: ink, anchor: 'end' });
      const ix = rx - tw - ps * 0.9, r = ps * 0.62;
      s += `<circle cx="${ix}" cy="${ry}" r="${r}" fill="${acc}"/><g transform="translate(${ix - r * .6} ${ry - r * .6}) scale(${(r * 1.2) / 24})"><path d="${PHONE}" fill="${textOn(acc)}"/></g>`;
    });
  }
  return '<g data-blk="footer">' + s + '</g>';
}

/** Píldora de etiqueta (badge). Devuelve { svg, w, h }. */
export function badge(text, x, y, c, { fill, ink, size } = {}) {
  if (!text || !text.trim()) return { svg: '', w: 0, h: 0 };
  const fs = size || Math.round(Math.min(c.W, c.H) * 0.032);
  const t = text.toUpperCase(), w = measure(t, fs, 800) + fs * 1.6 + t.length * fs * 0.06, h = fs * 1.9;
  const f = fill || c.brand.accent;
  return { svg: '<g data-blk="badge">' + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${f}" filter="url(#shs)"/>` + T(t, x + w / 2, y + h / 2 + fs * 0.35, { size: fs, weight: 800, fill: ink || textOn(f), anchor: 'middle', ls: fs * 0.06 }) + '</g>', w, h };
}

/** Texto multilínea con la última línea resaltada con un bloque inclinado. */
export function highlightTitle(c, text, x, y, maxW, maxH, { max = 120, upper = true, fillA, fillB, skew = -7, font } = {}) {
  const r = fit(text, { maxW: maxW - 30, maxH, max, min: 22, weight: 900, lh: 1.14, upper, font });
  let s = '';
  const fa = fillA || c.brand.primary, fb = fillB || c.brand.accent;
  r.lines.forEach((l, i) => {
    const last = i === r.lines.length - 1, fill = last ? fb : fa;
    const lw = measure(l, r.size, 900, font), ly = y + i * r.size * r.lh;
    s += `<g data-blk="title"><g transform="translate(${x} ${ly}) skewX(${skew})"><rect x="-14" y="0" width="${lw + 28}" height="${r.size * 1.02}" fill="${fill}" filter="url(#shs)"/></g>`;
    s += T(l, x, ly + r.size * 0.78, { size: r.size, weight: 900, fill: textOn(fill), font }) + '</g>';
  });
  return { svg: s, h: r.lines.length * r.size * r.lh, size: r.size };
}

export { esc, mix };
