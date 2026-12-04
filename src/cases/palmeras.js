import { doc } from '../engine/svg.js';
import { celestialSky, mourningRibbon, EXTRA_DEFS } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

const PF = 'Playfair Display';

export default {
  id: 'palmeras',
  name: 'Homenaje Palmeras TV',
  desc: 'Homenaje estilo Palmeras TV: cielo azul degradado, foto difuminada, lazo negro, cinta azul con logo, nombre en serif grande y textos laterales.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const cx = W / 2;
    const ink = '#1a2030';

    // Fondo: cielo degradado azul→blanco
    const sky = `
<linearGradient id="palmSky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stop-color="#c5dff0"/>
  <stop offset="55%" stop-color="#ddeef8"/>
  <stop offset="100%" stop-color="#f0f4f8"/>
</linearGradient>
<rect width="${W}" height="${H}" fill="url(#palmSky)"/>`;

    // Nubes decorativas suaves
    const cloudOpacity = 0.55;
    const clouds = `
<ellipse cx="${W * 0.18}" cy="${H * 0.12}" rx="${W * 0.14}" ry="${H * 0.045}" fill="#fff" opacity="${cloudOpacity}"/>
<ellipse cx="${W * 0.28}" cy="${H * 0.09}" rx="${W * 0.1}" ry="${H * 0.035}" fill="#fff" opacity="${cloudOpacity * 0.8}"/>
<ellipse cx="${W * 0.75}" cy="${H * 0.08}" rx="${W * 0.13}" ry="${H * 0.04}" fill="#fff" opacity="${cloudOpacity}"/>
<ellipse cx="${W * 0.86}" cy="${H * 0.13}" rx="${W * 0.09}" ry="${H * 0.03}" fill="#fff" opacity="${cloudOpacity * 0.75}"/>
<ellipse cx="${W * 0.5}" cy="${H * 0.06}" rx="${W * 0.08}" ry="${H * 0.025}" fill="#fff" opacity="${cloudOpacity * 0.6}"/>`;

    // Paloma SVG decorativa arriba derecha
    const doveX = W * (wide ? 0.84 : 0.8);
    const doveY = H * 0.05;
    const doveS = Math.min(W, H) * 0.1 * m * 1.6;
    const dove = `<g opacity="0.75" transform="translate(${doveX} ${doveY}) scale(${doveS / 100})">
  <path d="M50,30 C35,20 15,25 5,35 C15,30 30,32 40,38 C30,40 20,45 15,55 C25,48 38,46 48,50 C42,58 40,68 45,76 C47,65 52,58 60,54 C68,58 73,65 75,76 C80,68 78,58 72,50 C82,46 95,48 105,55 C100,45 90,40 80,38 C90,32 105,30 115,35 C105,25 85,20 70,30 C65,22 58,18 50,18 C42,18 35,22 50,30Z" fill="white" opacity="0.9"/>
</g>`;

    let s = sky + clouds + dove;

    // Cinta vertical azul superior con logo (inspirado en Palmeras TV)
    const colW = Math.min(W * (wide ? 0.14 : 0.19), 200 * m);
    const colH = H * (wide ? 0.24 : 0.17);
    const rx = cx - colW / 2;

    let topR = `<g data-blk="topRibbon">
      <rect x="${rx}" y="0" width="${colW}" height="${colH}" fill="${b.primary}" filter="url(#sh)"/>`;

    if (b.logo) {
      topR += `<image href="${b.logo}" x="${rx + colW * 0.1}" y="${colH * 0.08}" width="${colW * 0.6}" height="${colH * 0.72}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>`;
      topR += mourningRibbon(rx + colW * 0.82, colH * 0.52, Math.min(colW * 0.38, 70 * m));
    } else {
      topR += T((b.name || '').slice(0, 10), rx + colW * 0.5, colH * 0.52, { size: Math.min(colW * 0.19, 32 * m), weight: 900, fill: textOn(b.primary), anchor: 'middle' });
      topR += mourningRibbon(rx + colW * 0.84, colH * 0.5, Math.min(colW * 0.38, 70 * m));
    }
    topR += '</g>';
    s += topR;

    // Retrato principal con difuminado suave hacia las nubes (efecto etéreo)
    const pw = W * (wide ? 0.38 : 0.6);
    const ph = H * (wide ? 0.52 : tall ? 0.44 : 0.46);
    const px = cx - pw / 2;
    const py = H * (wide ? 0.17 : 0.14);

    const fadeMask = `
<linearGradient id="palmFadeG" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
  <stop offset="65%" stop-color="#ffffff" stop-opacity="1"/>
  <stop offset="88%" stop-color="#ffffff" stop-opacity="0.35"/>
  <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>
<mask id="palmFadeM">
  <rect x="${px - 50}" y="${py - 20}" width="${pw + 100}" height="${ph + 60}" fill="url(#palmFadeG)"/>
</mask>`;

    let photoG = '<g data-blk="photo">';
    if (c.photo) {
      photoG += `<g mask="url(#palmFadeM)"><image href="${c.photo}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid meet"/></g>`;
    } else {
      // Placeholder: silueta de retrato con difuminado
      photoG += `<g mask="url(#palmFadeM)">
        <circle cx="${cx}" cy="${py + ph * 0.33}" r="${pw * 0.21}" fill="#94a3b8" opacity=".82"/>
        <path d="M${px + pw * 0.08},${py + ph} Q${px + pw * 0.15},${py + ph * 0.54} ${cx},${py + ph * 0.54} Q${px + pw * 0.85},${py + ph * 0.54} ${px + pw * 0.92},${py + ph} Z" fill="#94a3b8" opacity=".82"/>
      </g>`;
    }
    photoG += '</g>';
    s += photoG;

    // Área de texto debajo de la foto
    let y = py + ph + (wide ? pad * 0.08 : pad * 0.1);

    // "DESCANSA EN PAZ" – pequeño en serif con spacing
    const badgeText = (k.badge || 'DESCANSA EN PAZ').toUpperCase();
    const bSize = H * (wide ? 0.042 : 0.028) * m;
    s += `<g data-blk="badge">${T(badgeText, cx, y + bSize, { size: bSize, weight: 700, fill: ink, anchor: 'middle', font: PF, ls: Math.round(bSize * 0.25), acc: b.accent })}</g>`;
    y += bSize * 1.7 + pad * 0.1;

    // Nombre del fallecido – grande en Playfair serif
    const nameText = k.title || 'Nombre\nApellidos';
    const nf = fit(nameText, { maxW: W * (wide ? 0.76 : 0.8), maxH: H - y - pad * 2, max: wide ? 72 : tall ? 108 : 96, min: 28, weight: 800, lh: 1.06, font: PF });
    let titleSvg = '<g data-blk="title">';
    nf.lines.forEach((l, i) => {
      titleSvg += T(l, cx, y + nf.size * 0.86 + i * nf.size * nf.lh, { size: nf.size, weight: 800, fill: ink, anchor: 'middle', font: PF, acc: b.accent });
    });
    titleSvg += '</g>';
    s += titleSvg;
    y += nf.h + pad * 0.25;

    // Nota / web / dedicatoria al pie
    const footText = k.note || k.body || b.slogan || '';
    if (footText) {
      const fSize = H * (wide ? 0.036 : 0.023) * m;
      s += `<g data-blk="note">${T(footText, cx, H - pad * 0.65, { size: fSize, weight: 600, fill: ink, anchor: 'middle', font: PF, extra: 'font-style="italic"', acc: b.accent })}</g>`;
    }

    // Textos laterales verticales (izquierdo y derecho)
    const sideText = (k.sideText || `${b.name || 'PALMERAS TV'} · ${b.slogan || 'LA SEÑAL DE LA FE'}`).toUpperCase();
    const vs = Math.min(W, H) * 0.018 * m;
    const sideLx = pad * 0.42;
    const sideRx = W - pad * 0.42;
    const sideCy = H * 0.5;

    s += `<g data-blk="sideL">${T(sideText, sideLx, sideCy, { size: vs, weight: 700, fill: lighten(ink, 0.3), anchor: 'middle', ls: vs * 0.38, extra: `transform="rotate(-90 ${sideLx} ${sideCy})"` })}</g>`;
    s += `<g data-blk="sideR">${T(sideText, sideRx, sideCy, { size: vs, weight: 700, fill: lighten(ink, 0.3), anchor: 'middle', ls: vs * 0.38, extra: `transform="rotate(-90 ${sideRx} ${sideCy})"` })}</g>`;

    return doc(c, EXTRA_DEFS + fadeMask, s);
  },
};
