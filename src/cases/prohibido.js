import { doc, footer } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'prohibido',
  name: 'Restricciones / Objetos Prohibidos',
  desc: 'Afiche de seguridad para conciertos y eventos con titular PROHIBIDO y lista de elementos no permitidos en cápsulas translúcidas.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const pri = b.primary || '#b30000';
    const acc = b.accent || '#ff9900';

    let defs = `
      <radialGradient id="prohibGlow" cx="50%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#ff2200" stop-opacity="0.85"/>
        <stop offset="40%" stop-color="#8a0000" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#2a0000" stop-opacity="1"/>
      </radialGradient>
      <linearGradient id="prohibPill" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(255,255,255,0.12)"/>
        <stop offset="50%" stop-color="rgba(255,255,255,0.06)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0.12)"/>
      </linearGradient>
      <linearGradient id="spotlightL" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    `;

    let s = `<rect width="${W}" height="${H}" fill="url(#prohibGlow)"/>`;

    // Efecto de focos de escenario cruzados en la base (spotlights)
    s += `<polygon points="${W * 0.1},${H} ${W * 0.3},${H * 0.65} ${W * 0.45},${H}" fill="url(#spotlightL)" opacity="0.35"/>`;
    s += `<polygon points="${W * 0.9},${H} ${W * 0.7},${H * 0.65} ${W * 0.55},${H}" fill="url(#spotlightL)" opacity="0.35"/>`;

    // Marca de agua gigante translúcida al fondo: "ANIVERSARIO"
    const ghostText = (k.big || b.name || 'ANIVERSARIO').toUpperCase();
    s += `<g data-blk="big" opacity="0.18">
      <text x="${W / 2}" y="${H - 40 * m}" font-family="'Archivo', sans-serif" font-size="${120 * m}" font-weight="900" fill="#ffffff" stroke="#ffffff" stroke-width="${3 * m}" text-anchor="middle" letter-spacing="${8 * m}">${ghostText}</text>
    </g>`;

    // 1. Encabezado superior espaciado: "F E L I Z   A N I V E R S A R I O"
    const badgeText = (k.badge || 'NORMAS DE SEGURIDAD / ACCESO').toUpperCase();
    const topY = pad * 0.9;
    s += `<g data-blk="badge">
      ${T(badgeText, W / 2, topY, { size: 18 * m, weight: 800, fill: '#ffcccc', anchor: 'middle', ls: 5 * m, extra: 'filter="url(#shs)"' })}
    </g>`;

    // Logo o nombre de marca en la parte superior central
    const logoY = topY + 22 * m;
    if (b.logo) {
      s += `<g data-blk="logo"><image href="${b.logo}" x="${W / 2 - 80 * m}" y="${logoY}" width="${160 * m}" height="${70 * m}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/></g>`;
    } else {
      s += `<g data-blk="logo">${T((b.name || 'TU EVENTO').toUpperCase(), W / 2, logoY + 45 * m, { size: 38 * m, weight: 900, fill: '#ffffff', anchor: 'middle', ls: 2 * m })}</g>`;
    }

    // 2. Fecha y Local (Píldora blanca)
    const venueText = k.note || 'Sábado 07 Noviembre · Puertas abiertas 4:00 PM';
    const noteY = logoY + 75 * m;
    const nw = Math.min(W * 0.82, Math.max(280 * m, venueText.length * 13 * m + 40 * m));

    s += `<g data-blk="note">
      <rect x="${W / 2 - nw / 2}" y="${noteY}" width="${nw}" height="${38 * m}" rx="${19 * m}" fill="#ffffff" filter="url(#shs)"/>
      ${T(venueText, W / 2, noteY + 25 * m, { size: 16 * m, weight: 900, fill: '#111315', anchor: 'middle' })}
    </g>`;

    // 3. Titular PROHIBIDO (Gigante, impactante)
    const titleText = (k.title || 'PROHIBIDO').toUpperCase();
    const titleY = noteY + 95 * m;
    s += `<g data-blk="title">
      <text x="${W / 2}" y="${titleY}" font-family="'Archivo', sans-serif" font-size="${78 * m}" font-weight="900" fill="#ffeedd" text-anchor="middle" letter-spacing="${3 * m}" filter="url(#shs)">${titleText}</text>
    </g>`;

    // 4. Lista de Elementos Prohibidos en Cápsulas Translúcidas (p0..p7)
    const defaultItems = [
      'Menores de edad',
      'Alimentos y bebidas',
      'Accesorios metálicos',
      'Punteros laser o led',
      'Artefactos pirotécnicos',
      'Objetos punzocortantes',
      'Armas de cualquier tipo',
      'Mochilas grandes y maletas'
    ];
    const rawPoints = (k.points || []).map((p) => String(p).trim()).filter(Boolean);
    const items = rawPoints.length ? rawPoints : defaultItems;

    const listY = titleY + 28 * m;
    const maxItems = Math.min(8, items.length);
    const pillW = W * (wide ? 0.62 : 0.74);
    const pillH = Math.min(42 * m, (H * 0.46) / maxItems);
    const pillX = (W - pillW) / 2;

    for (let i = 0; i < maxItems; i++) {
      const curY = listY + i * (pillH + 7 * m);
      s += `<g data-blk="p${i}">
        <!-- Cápsula con efecto vidrio / cristal translúcido -->
        <rect x="${pillX}" y="${curY}" width="${pillW}" height="${pillH}" rx="${pillH / 2}" fill="url(#prohibPill)" stroke="rgba(255,200,200,0.3)" stroke-width="${1.2 * m}" filter="url(#shs)"/>
        <!-- Icono prohibido circular tenue -->
        <circle cx="${pillX + 24 * m}" cy="${curY + pillH / 2}" r="${8 * m}" fill="none" stroke="${acc}" stroke-width="${1.8 * m}"/>
        <line x1="${pillX + 18 * m}" y1="${curY + pillH / 2 + 6 * m}" x2="${pillX + 30 * m}" y2="${curY + pillH / 2 - 6 * m}" stroke="${acc}" stroke-width="${1.8 * m}"/>
        <!-- Texto del elemento prohibido -->
        ${T(items[i], W / 2, curY + pillH * 0.68, { size: Math.min(20 * m, pillH * 0.48), weight: 700, fill: '#ffffff', anchor: 'middle' })}
      </g>`;
    }

    return doc(c, defs, s);
  },
};
