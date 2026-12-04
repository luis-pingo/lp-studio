import { doc, footer } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';
import { photoFrame } from '../engine/parts.js';

export default {
  id: 'itinerario',
  name: 'Gira de Medios / Itinerario de Entrevistas',
  desc: 'Afiche para orquestas y artistas con fecha superior, foto de grupo, badge 3D de Gira de Medios y lista de radios con horas.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const pri = b.primary || '#ff5500';
    const acc = b.accent || '#ffd500';

    let defs = `
      <radialGradient id="itinBg" cx="50%" cy="32%" r="70%">
        <stop offset="0%" stop-color="#ff6600"/>
        <stop offset="55%" stop-color="#ea580c"/>
        <stop offset="100%" stop-color="#ca3a00"/>
      </radialGradient>
      <linearGradient id="itinBadge" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="30%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </linearGradient>
      <linearGradient id="itinPill" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#b91c1c"/>
        <stop offset="50%" stop-color="#c2410c"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
    `;

    let s = `<rect width="${W}" height="${H}" fill="url(#itinBg)"/>`;

    // 1. Barra de Fecha en la parte superior
    const dateText = (k.badge || 'ESTE JUEVES 19 DE NOVIEMBRE').toUpperCase();
    const dateY = pad * 1.1;
    s += `<g data-blk="badge">
      ${T(dateText, W / 2, dateY, { size: 36 * m, weight: 900, fill: '#ffffff', anchor: 'middle', ls: 2 * m, extra: 'filter="url(#shs)"' })}
    </g>`;

    // 2. Foto de artista / orquesta (zona central superior)
    const photoH = H * (wide ? 0.44 : 0.42);
    const photoW = W * 0.88;
    const photoX = (W - photoW) / 2;
    const photoY = dateY + 20 * m;

    if (c.photo) {
      const p = c.pos || { x: 0.5, y: 0.5, z: 1 };
      s += `<g data-blk="photo">
        <image href="${c.photo}" x="${photoX + (1 - p.z) * photoW * 0.5}" y="${photoY + (1 - p.z) * photoH * 0.5}" width="${photoW * p.z}" height="${photoH * p.z}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>
      </g>`;
    } else {
      s += photoFrame(c, '', photoX, photoY, photoW, photoH, { r: 24 * m, stroke: '#ffffff', sw: 3 * m, label: 'Sube la foto del artista u orquesta', blk: 'photo' });
    }

    // 3. Insignia central 3D: "GIRA DE MEDIOS"
    const badgeW = Math.min(W * 0.72, 480 * m);
    const badgeH = 88 * m;
    const badgeX = (W - badgeW) / 2;
    const badgeY = photoY + photoH - 45 * m;

    s += `<g data-blk="title">
      <!-- Ovalo 3D de fondo -->
      <ellipse cx="${W / 2}" cy="${badgeY + badgeH / 2}" rx="${badgeW / 2}" ry="${badgeH / 2}" fill="url(#itinBadge)" stroke="#ffffff" stroke-width="${4 * m}" filter="url(#shs)"/>
      <!-- Notas musicales decorativas -->
      <path d="M${badgeX + 24 * m},${badgeY + 28 * m} v18 h6 v-14 h12 v14 h6 v-22 z" fill="${acc}" opacity="0.9"/>
      <path d="M${badgeX + badgeW - 46 * m},${badgeY + 28 * m} v18 h6 v-14 h12 v14 h6 v-22 z" fill="${acc}" opacity="0.9"/>
      <!-- Texto 3D con borde blanco -->
      <text x="${W / 2}" y="${badgeY + 58 * m}" font-family="'Archivo', sans-serif" font-size="${46 * m}" font-weight="900" fill="#ffffff" stroke="#111315" stroke-width="${6 * m}" paint-order="stroke fill" text-anchor="middle" letter-spacing="${2 * m}">GIRA DE MEDIOS</text>
    </g>`;

    // 4. Lista de Emisoras con Horarios (Píldoras interactivas p0..p3)
    const defaultStations = [
      ['RADIO MEGA MIX', '8:00 AM'],
      ['RADIO KARIBEÑA', '12:00 PM'],
      ['RADIO EXITOSA', '3:00 PM'],
      ['RADIO MODA', '6:00 PM']
    ];
    const rawPoints = (k.points || []).map((p) => String(p).trim()).filter(Boolean);
    const stations = Array.from({ length: Math.min(4, Math.max(2, rawPoints.length)) }, (_, i) => {
      if (rawPoints[i]) {
        const parts = rawPoints[i].split('|');
        return [parts[0].trim().toUpperCase(), (parts[1] || '').trim().toUpperCase()];
      }
      return defaultStations[i];
    });

    let rowY = badgeY + badgeH + 28 * m;
    const rowW = W * (wide ? 0.65 : 0.78);
    const rowX = (W - rowW) / 2;
    const rHeight = 52 * m;

    stations.forEach((st, i) => {
      const [stationName, timeStr] = st;
      const curY = rowY + i * (rHeight + 14 * m);

      s += `<g data-blk="p${i}">
        <!-- Fondo de la píldora -->
        <rect x="${rowX}" y="${curY}" width="${rowW}" height="${rHeight}" rx="${rHeight / 2}" fill="url(#itinPill)" stroke="#ffffff" stroke-width="${1.8 * m}" filter="url(#shs)"/>
        <!-- Emisora a la izquierda con fondo blanco o contraste -->
        <rect x="${rowX + 6 * m}" y="${curY + 6 * m}" width="${rowW * 0.56}" height="${rHeight - 12 * m}" rx="${rHeight / 2 - 6 * m}" fill="#ffffff"/>
        ${T(stationName, rowX + 24 * m, curY + 34 * m, { size: 17 * m, weight: 900, fill: '#b91c1c', ls: 1 * m })}
        <!-- Hora a la derecha destacada en blanco intenso -->
        ${T(timeStr, rowX + rowW - 24 * m, curY + 36 * m, { size: 24 * m, weight: 900, fill: '#ffffff', anchor: 'end', ls: 1 * m })}
      </g>`;
    });

    // 5. Hashtag / Eslogan en la base
    const hashText = k.note || b.slogan || '#DESDEPERUPARAELMUNDO';
    const botY = H - pad * 0.7;
    s += `<g data-blk="note">
      ${T(hashText.toUpperCase(), pad * 0.8, botY, { size: 16 * m, weight: 800, fill: '#ffffff', opacity: 0.85, ls: 1.5 * m })}
    </g>`;

    // Redes sociales genéricas a la derecha
    s += `<g data-blk="footer" opacity="0.85">
      ${T('SÍGUENOS EN REDES SOCIALES', W - pad * 0.8, botY, { size: 14 * m, weight: 800, fill: acc, anchor: 'end', ls: 1 * m })}
    </g>`;

    return doc(c, defs, s);
  },
};
