import { doc } from '../engine/svg.js';
import { mourningRibbon, dove, EXTRA_DEFS } from '../engine/parts.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

const PF = 'Playfair Display';

export default {
  id: 'homenaje',
  name: 'Homenaje / Condolencias (Palmeras TV)',
  desc: 'Fondo celestial azul con nubes y palomas distantes, cinta vertical con lazo negro, foto difuminada en nubes y tipografía solemne en serif.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const ink = '#111827';
    const cx = W / 2;

    // Color de la cinta: si el primario de marca es rojo fuerte, usar un azul solemne o el primario si es azul/oscuro
    const isReddish = /#(d6|c0|b0|e0|ff|8f)[0-9a-f]{4}/i.test(b.primary || '');
    const ribbonColor = isReddish ? '#1e40af' : (b.primary || '#1e40af');

    let defs = `
      ${EXTRA_DEFS}
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#91b9d8"/>
        <stop offset="28%" stop-color="#b6d2e6"/>
        <stop offset="58%" stop-color="#dceaf3"/>
        <stop offset="85%" stop-color="#f4f8fb"/>
        <stop offset="100%" stop-color="#ffffff"/>
      </linearGradient>
      <radialGradient id="sunGlow" cx="50%" cy="28%" r="48%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>
        <stop offset="45%" stop-color="#ffffff" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cloudFadeG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
        <stop offset="55%" stop-color="#ffffff" stop-opacity="1"/>
        <stop offset="82%" stop-color="#ffffff" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <mask id="cloudFadeM">
        <rect x="0" y="0" width="${W}" height="${H}" fill="url(#cloudFadeG)"/>
      </mask>
      <linearGradient id="p2Fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.1"/>
        <stop offset="20%" stop-color="#ffffff" stop-opacity="1"/>
        <stop offset="80%" stop-color="#ffffff" stop-opacity="1"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <mask id="p2Mask">
        <rect x="0" y="0" width="${W}" height="${H}" fill="url(#p2Fade)"/>
      </mask>
    `;

    // 1. Fondo cielo
    let s = `<rect width="${W}" height="${H}" fill="url(#skyGrad)"/>`;
    s += `<rect width="${W}" height="${H}" fill="url(#sunGlow)"/>`;

    // Nubes suaves al fondo
    const clouds = [
      [W * 0.15, H * 0.38, 220 * m, 0.45],
      [W * 0.85, H * 0.42, 240 * m, 0.45],
      [W * 0.30, H * 0.58, 280 * m, 0.65],
      [W * 0.70, H * 0.60, 300 * m, 0.70],
      [W * 0.50, H * 0.72, 340 * m, 0.85],
      [W * 0.20, H * 0.85, 320 * m, 0.95],
      [W * 0.80, H * 0.85, 320 * m, 0.95],
    ];
    clouds.forEach(([clx, cly, clr, clop], i) => {
      defs += `<radialGradient id="clg_${i}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="${clop}"/>
        <stop offset="70%" stop-color="#ffffff" stop-opacity="${(clop * 0.5).toFixed(2)}"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>`;
      s += `<circle cx="${clx}" cy="${cly}" r="${clr}" fill="url(#clg_${i})"/>`;
    });

    // 2. Palomas en el cielo (alejadas en las esquinas superiores, NUNCA detrás de la persona)
    // Paloma derecha ascendiendo
    s += dove(W * 0.78, H * 0.16, 120 * m, { rot: -12, opacity: 0.90, shadow: true });
    // Paloma izquierda distante en nubes altas
    s += dove(W * 0.14, H * 0.10, 140 * m, { rot: 16, opacity: 0.38, flip: true, shadow: false });

    // 3. Cinta azul superior central con logo y lazo negro (idéntico a Palmeras TV)
    const ribbonW = Math.min(160 * m, W * 0.18);
    const ribbonH = 145 * m;
    const ribbonX = cx - ribbonW / 2;

    s += `<g data-blk="topRibbon">
      <rect x="${ribbonX}" y="0" width="${ribbonW}" height="${ribbonH}" fill="${ribbonColor}" filter="url(#sh)"/>
      <rect x="${ribbonX}" y="${ribbonH - 3 * m}" width="${ribbonW}" height="${3 * m}" fill="rgba(255,255,255,0.4)"/>`;

    if (b.logo) {
      s += `<image href="${b.logo}" x="${ribbonX + 10 * m}" y="${20 * m}" width="${ribbonW - 44 * m}" height="${65 * m}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>`;
      // Lazo de luto a la derecha del logo
      s += mourningRibbon(ribbonX + ribbonW - 24 * m, 52 * m, 44 * m);
    } else {
      const brandShort = (b.name || 'Palmeras tv').toUpperCase();
      s += `${T(brandShort, ribbonX + (ribbonW - 28 * m) / 2, 48 * m, { size: 16 * m, weight: 900, fill: '#ffffff', anchor: 'middle', font: 'Archivo' })}`;
      s += mourningRibbon(ribbonX + ribbonW - 22 * m, 48 * m, 42 * m);
    }
    s += `</g>`;

    // 4. Retrato principal (Hombre / Persona en blanco y negro, difuminado en nubes)
    const pw = W * (wide ? 0.44 : 0.60);
    const ph = H * (wide ? 0.48 : 0.46);
    const px = cx - pw / 2;
    const py = ribbonH * 0.85;

    s += `<g data-blk="photo">`;
    if (c.photo) {
      s += `<g mask="url(#cloudFadeM)">
        <image href="${c.photo}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid meet" filter="url(#gray)"/>
      </g>`;
    } else {
      // Placeholder digno y elegante con borde suave y texto
      s += `<g mask="url(#cloudFadeM)">
        <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${16 * m}" fill="rgba(255,255,255,0.4)" stroke="rgba(255,255,255,0.8)" stroke-width="${2 * m}"/>
        <circle cx="${cx}" cy="${py + ph * 0.38}" r="${pw * 0.22}" fill="#94a3b8" opacity="0.6"/>
        <path d="M${cx - pw * 0.35},${py + ph} Q${cx - pw * 0.3},${py + ph * 0.58} ${cx},${py + ph * 0.58} Q${cx + pw * 0.3},${py + ph * 0.58} ${cx + pw * 0.35},${py + ph} Z" fill="#94a3b8" opacity="0.6"/>
        ${T('Sube la foto aquí (PNG o JPG)', cx, py + ph * 0.92, { size: 14 * m, weight: 700, fill: '#64748b', anchor: 'middle' })}
      </g>`;
    }
    s += `</g>`;

    // 5. Foto de apoyo secundaria (si existe, ej. carreta o foto familiar que se funde en la base)
    if (c.photos && c.photos[0]) {
      const p2w = pw * 0.88;
      const p2h = ph * 0.56;
      const p2x = cx - p2w / 2;
      const p2y = py + ph * 0.54;
      s += `<g data-blk="photo2" mask="url(#p2Mask)">
        <image href="${c.photos[0]}" x="${p2x}" y="${p2y}" width="${p2w}" height="${p2h}" preserveAspectRatio="xMidYMid meet"/>
      </g>`;
    }

    // 6. Textos solemnes al pie
    let textY = py + ph + 24 * m;

    // Etiqueta: DESCANSA EN PAZ
    const badgeText = (k.badge || 'DESCANSA EN PAZ').toUpperCase();
    s += `<g data-blk="badge">
      ${T(badgeText, cx, textY, { size: 21 * m, weight: 800, fill: '#334155', anchor: 'middle', font: PF, ls: 4 * m })}
    </g>`;
    textY += 34 * m;

    // Titular / Nombre del fallecido en serif grande (como "Remigio Purizaca Sánchez")
    const nameText = k.title || 'Remigio\nPurizaca Sánchez';
    const tf = fit(nameText, { maxW: W * 0.82, maxH: 150 * m, max: 62 * m, min: 28 * m, weight: 900, lh: 1.05, font: PF });

    s += `<g data-blk="title">`;
    tf.lines.forEach((line, idx) => {
      s += T(line, cx, textY + tf.size * 0.88 + idx * tf.size * tf.lh, { size: tf.size, weight: 900, fill: ink, anchor: 'middle', font: PF });
    });
    s += `</g>`;
    textY += tf.h + 20 * m;

    // Nota / Dedicatoria o web al pie
    const footerText = k.note || k.body || (b.slogan || 'palmerastv.com');
    if (footerText) {
      s += `<g data-blk="note">
        ${T(footerText, cx, H - 38 * m, { size: 16 * m, weight: 800, fill: '#1f2937', anchor: 'middle', font: 'Archivo' })}
      </g>`;
    }

    // 7. Textos laterales verticales editables (costados)
    const sideText = (k.sideText || `${b.name || 'PALMERAS TV'} - ${b.slogan || 'LA SEÑAL DEL ALTÍSIMO'}`).toUpperCase();
    const sideLx = 30 * m;
    const sideRx = W - 30 * m;
    const sideCy = H * 0.50;

    s += `<g data-blk="sideL">${T(sideText, sideLx, sideCy, { size: 11 * m, weight: 800, fill: '#64748b', anchor: 'middle', ls: 3 * m, extra: `transform="rotate(-90 ${sideLx} ${sideCy})"` })}</g>`;
    s += `<g data-blk="sideR">${T(sideText, sideRx, sideCy, { size: 11 * m, weight: 800, fill: '#64748b', anchor: 'middle', ls: 3 * m, extra: `transform="rotate(-90 ${sideRx} ${sideCy})"` })}</g>`;

    return doc(c, defs, s);
  },
};
