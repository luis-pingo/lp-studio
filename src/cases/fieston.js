import { doc, footer } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';
import { photoFrame } from '../engine/parts.js';

export default {
  id: 'fieston',
  name: 'Fiestón / Concierto Musical',
  desc: 'Afiche de orquesta o concierto con calendario 3D flotante, foto de grupo en escenario, logo del grupo y franja de local.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const pri = b.primary || '#d6281c';
    const acc = b.accent || '#eab308';

    let defs = `
      <radialGradient id="fiestGlow" cx="50%" cy="30%" r="65%">
        <stop offset="0%" stop-color="${lighten(pri, 0.3)}" stop-opacity="0.9"/>
        <stop offset="45%" stop-color="${pri}" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="${darken(pri, 0.7)}" stop-opacity="1"/>
      </radialGradient>
      <linearGradient id="chromeGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff9d2"/>
        <stop offset="40%" stop-color="#eab308"/>
        <stop offset="50%" stop-color="#8a5300"/>
        <stop offset="100%" stop-color="#ffd54f"/>
      </linearGradient>
      <linearGradient id="cloudFadeF" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff" stop-opacity="0"/>
        <stop offset="25%" stop-color="#fff" stop-opacity="0.9"/>
        <stop offset="70%" stop-color="#fff" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <mask id="fiestCloudMask">
        <rect x="0" y="0" width="${W}" height="${H}" fill="url(#cloudFadeF)"/>
      </mask>
    `;

    let s = `<rect width="${W}" height="${H}" fill="url(#fiestGlow)"/>`;

    // Resplandor del escenario (haz de luces)
    s += `<circle cx="${W / 2}" cy="${H * 0.38}" r="${W * 0.45}" fill="#ffffff" opacity="0.18" filter="url(#shs)"/>`;

    // 1. Calendario 3D Flotante en esquina superior izquierda
    const calData = (k.points && k.points[0]) ? k.points[0].split('|') : ['DOM NOV 29', '4:00 PM'];
    const calDateStr = calData[0] || 'DOM NOV 29';
    const calTimeStr = calData[1] || 'HR. 4PM';
    const calParts = calDateStr.trim().split(/\s+/);
    const calDayName = (calParts[0] || 'DOM').toUpperCase();
    const calMonthName = (calParts[1] || 'NOV').toUpperCase();
    const calDayNum = calParts[2] || '29';

    const cw = 160 * m;
    const ch = 180 * m;
    const cx = pad * 0.8;
    const cy = pad * 0.8;

    s += `<g data-blk="p0">
      <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${20 * m}" fill="${darken(pri, 0.45)}" stroke="#ffffff" stroke-width="${3 * m}" filter="url(#shs)"/>
      <rect x="${cx}" y="${cy}" width="${cw}" height="${52 * m}" rx="${20 * m}" fill="${pri}"/>
      <rect x="${cx}" y="${cy + 36 * m}" width="${cw}" height="${16 * m}" fill="${pri}"/>
      ${T(calDayName, cx + cw / 2, cy + 24 * m, { size: 16 * m, weight: 900, fill: '#ffffff', anchor: 'middle', ls: 2 * m })}
      ${T(calMonthName, cx + cw / 2, cy + 44 * m, { size: 15 * m, weight: 900, fill: acc, anchor: 'middle', ls: 2 * m })}
      ${T(calDayNum, cx + cw / 2, cy + 124 * m, { size: 68 * m, weight: 900, fill: '#ffffff', anchor: 'middle' })}
      <rect x="${cx + 12 * m}" y="${cy + ch - 38 * m}" width="${cw - 24 * m}" height="${26 * m}" rx="${13 * m}" fill="#ffffff"/>
      ${T(calTimeStr.trim(), cx + cw / 2, cy + ch - 20 * m, { size: 13 * m, weight: 900, fill: '#111315', anchor: 'middle' })}
    </g>`;

    // 2. Encabezado de evento (badge + año gigante)
    const eventBadge = (k.badge || 'ULTIMO FIESTÓN DEL AÑO').toUpperCase();
    const bigYear = k.big || '2026';
    const headerX = W * 0.58;
    s += `<g data-blk="badge">${T(eventBadge, headerX, pad * 1.3, { size: 24 * m, weight: 900, fill: '#ffffff', anchor: 'middle', ls: 1.5 * m, extra: 'filter="url(#shs)"' })}</g>`;
    s += `<g data-blk="big">${T(bigYear, headerX, pad * 1.3 + 82 * m, { size: 84 * m, weight: 900, fill: 'url(#chromeGold)', anchor: 'middle', ls: 2 * m, extra: 'filter="url(#shs)"' })}</g>`;

    // 3. Foto de la agrupación / orquesta
    const photoH = H * (wide ? 0.46 : 0.44);
    const photoW = W * 0.88;
    const photoX = (W - photoW) / 2;
    const photoY = H * 0.24;

    if (c.photo) {
      const p = c.pos || { x: 0.5, y: 0.5, z: 1 };
      s += `<g data-blk="photo" mask="url(#fiestCloudMask)">
        <image href="${c.photo}" x="${photoX + (1 - p.z) * photoW * 0.5}" y="${photoY + (1 - p.z) * photoH * 0.5}" width="${photoW * p.z}" height="${photoH * p.z}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>
      </g>`;
    } else {
      s += photoFrame(c, '', photoX, photoY, photoW, photoH, { r: 24 * m, stroke: '#ffffff', sw: 3 * m, label: 'Sube la foto de la orquesta o grupo musical', blk: 'photo' });
    }

    // 4. Nombre de la orquesta / Grupo musical (con tipografía 3D festiva)
    const bandName = (k.title || 'ORQUESTA INTERNACIONAL').toUpperCase();
    const bandY = photoY + photoH + 16 * m;
    const bf = fit(bandName, { maxW: W * 0.88, maxH: 100 * m, max: 64 * m, min: 28 * m, weight: 900, lh: 1.02 });

    s += `<g data-blk="title">`;
    bf.lines.forEach((l, i) => {
      const ly = bandY + bf.size * 0.85 + i * bf.size * bf.lh;
      // Capa de sombra 3D
      s += T(l, W / 2 + 3 * m, ly + 4 * m, { size: bf.size, weight: 900, fill: '#000000', anchor: 'middle' });
      // Capa de borde blanco
      s += `<text x="${W / 2}" y="${ly}" font-family="'Archivo', sans-serif" font-size="${bf.size}" font-weight="900" fill="#ffffff" stroke="#ffffff" stroke-width="${8 * m}" stroke-linejoin="round" text-anchor="middle">${l}</text>`;
      // Capa principal en color rojo / primario vivo
      s += T(l, W / 2, ly, { size: bf.size, weight: 900, fill: pri, anchor: 'middle' });
    });
    s += `</g>`;

    // 5. Ciudad / Plaza y Local / Venue
    const city = (k.sideText || 'CIUDAD / PLAZA').toUpperCase();
    const venue = (k.note || 'LOCAL / CLUB / COMPLEJO').toUpperCase();
    let botY = bandY + bf.h + 24 * m;

    s += `<g data-blk="sideText">${T(city, W / 2, botY + 36 * m, { size: 48 * m, weight: 900, fill: 'url(#chromeGold)', anchor: 'middle', ls: 3 * m, extra: 'filter="url(#shs)"' })}</g>`;
    botY += 56 * m;

    // Caja de local en fondo blanco
    const vw = Math.min(W * 0.75, Math.max(340 * m, venue.length * 18 * m + 60 * m));
    s += `<g data-blk="note">
      <rect x="${W / 2 - vw / 2}" y="${botY}" width="${vw}" height="${48 * m}" rx="${10 * m}" fill="#ffffff" filter="url(#shs)"/>
      ${T(venue, W / 2, botY + 32 * m, { size: 22 * m, weight: 900, fill: '#111315', anchor: 'middle', ls: 1 * m })}
    </g>`;

    // 6. Contratos / Teléfonos
    const contactStr = (k.points && k.points[1]) ? k.points[1] : (b.phone1 ? `CONTRATOS: ${b.phone1}` : 'CONTRATOS AL WHATSAPP');
    const cPhoneY = H - pad * 0.65;
    s += `<g data-blk="p1">
      ${T(contactStr.toUpperCase(), pad * 0.9, cPhoneY, { size: 16 * m, weight: 900, fill: '#ffffff', extra: 'filter="url(#shs)"' })}
    </g>`;

    return doc(c, defs, s);
  },
};
