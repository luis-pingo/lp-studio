import { doc, footer } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';
import { photoFrame } from '../engine/parts.js';

export default {
  id: 'boleto',
  name: 'Ticket / Sorteo de Entradas',
  desc: 'Boleto perforado de concierto con zona VIP, fecha con icono de calendario, ubicación y fondo de artista.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const pri = b.primary || '#0b40e0';
    const acc = b.accent || '#ff007a';

    let defs = `
      <linearGradient id="ticketBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#020826"/>
        <stop offset="50%" stop-color="#0a22a3"/>
        <stop offset="100%" stop-color="#020826"/>
      </linearGradient>
      <filter id="ticketShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#000000" flood-opacity="0.6"/>
      </filter>
    `;

    let s = `<rect width="${W}" height="${H}" fill="url(#ticketBg)"/>`;

    // Destellos / estrellas de concierto
    const stars = [
      [W * 0.12, H * 0.14, 18 * m],
      [W * 0.88, H * 0.22, 22 * m],
      [W * 0.08, H * 0.54, 14 * m],
      [W * 0.92, H * 0.65, 16 * m],
    ];
    stars.forEach(([sx, sy, sr]) => {
      s += `<path d="M${sx},${sy - sr} Q${sx},${sy} ${sx + sr},${sy} Q${sx},${sy} ${sx},${sy + sr} Q${sx},${sy} ${sx - sr},${sy} Q${sx},${sy} ${sx},${sy - sr} Z" fill="#00e5ff" opacity="0.65"/>`;
    });

    // 1. Artista y foto en la parte superior
    const photoH = H * (wide ? 0.38 : 0.35);
    const photoW = W * 0.75;
    const photoX = (W - photoW) / 2;
    const photoY = pad * 0.8;

    if (c.photo) {
      const p = c.pos || { x: 0.5, y: 0.5, z: 1 };
      s += `<g data-blk="photo">
        <image href="${c.photo}" x="${photoX + (1 - p.z) * photoW * 0.5}" y="${photoY + (1 - p.z) * photoH * 0.5}" width="${photoW * p.z}" height="${photoH * p.z}" preserveAspectRatio="xMidYMid meet" opacity="0.85"/>
      </g>`;
    }

    // Nombre del Artista / Gira
    const artistName = (k.title || 'ARTISTA / TOUR').toUpperCase();
    const af = fit(artistName, { maxW: W * 0.86, maxH: 120 * m, max: 62 * m, min: 28 * m, weight: 900, lh: 0.98 });
    let ty = photoY + 20 * m;
    s += `<g data-blk="title">`;
    af.lines.forEach((l, i) => {
      const lineY = ty + af.size * 0.86 + i * af.size * af.lh;
      s += T(l, W / 2, lineY, { size: af.size, weight: 900, fill: i % 2 === 0 ? '#111315' : acc, stroke: '#ffffff', extra: `stroke="#ffffff" stroke-width="${4 * m}" paint-order="stroke fill"`, anchor: 'middle', ls: 1 * m });
    });
    s += `</g>`;

    // 2. TICKET PERFORADO FÍSICO (Elemento estrella)
    const ticketW = W * 0.88;
    const ticketH = 220 * m;
    const ticketX = (W - ticketW) / 2;
    const ticketY = H * (wide ? 0.44 : 0.46);
    const notchR = 18 * m;

    // Path del ticket con muescas circulares en los costados y esquinas redondeadas
    let tPath = `M${ticketX + 16 * m},${ticketY} `;
    tPath += `H${ticketX + ticketW - 16 * m} Q${ticketX + ticketW},${ticketY} ${ticketX + ticketW},${ticketY + 16 * m} `;
    tPath += `V${ticketY + ticketH / 2 - notchR} `;
    tPath += `A${notchR},${notchR} 0 0 0 ${ticketX + ticketW},${ticketY + ticketH / 2 + notchR} `;
    tPath += `V${ticketY + ticketH - 16 * m} Q${ticketX + ticketW},${ticketY + ticketH} ${ticketX + ticketW - 16 * m},${ticketY + ticketH} `;
    tPath += `H${ticketX + 16 * m} Q${ticketX},${ticketY + ticketH} ${ticketX},${ticketY + ticketH - 16 * m} `;
    tPath += `V${ticketY + ticketH / 2 + notchR} `;
    tPath += `A${notchR},${notchR} 0 0 0 ${ticketX},${ticketY + ticketH / 2 - notchR} `;
    tPath += `V${ticketY + 16 * m} Q${ticketX},${ticketY} ${ticketX + 16 * m},${ticketY} Z`;

    const stubW = ticketW * 0.28;
    const lineX = ticketX + stubW;

    s += `<g data-blk="big" filter="url(#ticketShadow)">
      <!-- Cuerpo del boleto blanco -->
      <path d="${tPath}" fill="#fdfbf7"/>
      <!-- Línea punteada de desglosable -->
      <line x1="${lineX}" y1="${ticketY + 8 * m}" x2="${lineX}" y2="${ticketY + ticketH - 8 * m}" stroke="#333333" stroke-width="${2.5 * m}" stroke-dasharray="6,8"/>

      <!-- Icono de boleto en el talón izquierdo -->
      <g transform="translate(${ticketX + stubW / 2 - 28 * m} ${ticketY + ticketH / 2 - 28 * m})">
        <rect x="0" y="8" width="56" height="40" rx="6" fill="${pri}"/>
        <circle cx="28" cy="28" r="8" fill="#ffffff"/>
      </g>

      <!-- Textos del boleto principal -->
      ${(() => {
        const rawBig = k.big || '1 ENTRADA | CAMPO A';
        const parts = rawBig.split('|').map((p) => p.trim());
        const tTitle = parts[0] || '1 ENTRADA';
        const tZone = parts[1] || 'ZONA VIP';

        const textCenterX = ticketX + stubW + (ticketW - stubW) / 2;
        let ts = T(tTitle.toUpperCase(), textCenterX, ticketY + 70 * m, { size: 48 * m, weight: 900, fill: '#111315', anchor: 'middle', ls: 2 * m });

        const zw = (ticketW - stubW) * 0.82;
        const zh = 70 * m;
        const zx = textCenterX - zw / 2;
        const zy = ticketY + 105 * m;

        ts += `<rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="${16 * m}" fill="${acc}"/>`;
        ts += T(tZone.toUpperCase(), textCenterX, zy + 50 * m, { size: 42 * m, weight: 900, fill: '#ffffff', anchor: 'middle', ls: 2 * m });
        return ts;
      })()}
    </g>`;

    // 3. Fecha y Lugar en tarjetas estilizadas inferiores
    const rawDate = (k.points && k.points[0]) ? k.points[0] : 'SÁBADO 28 NOVIEMBRE';
    const rawPlace = (k.points && k.points[1]) ? k.points[1] : 'LIMA, PE / LURIN LIVE';

    const infoY = ticketY + ticketH + 36 * m;
    const midX = W / 2;

    s += `<g data-blk="p0">
      <!-- Icono de calendario -->
      <g transform="translate(${pad * 1.1} ${infoY - 10 * m})">
        <rect x="0" y="4" width="36" height="34" rx="6" fill="none" stroke="#00e5ff" stroke-width="3"/>
        <line x1="0" y1="14" x2="36" y2="14" stroke="#00e5ff" stroke-width="3"/>
        <circle cx="10" cy="24" r="2" fill="#00e5ff"/>
        <circle cx="18" cy="24" r="2" fill="#00e5ff"/>
        <circle cx="26" cy="24" r="2" fill="#00e5ff"/>
      </g>
      ${T(rawDate.toUpperCase(), pad * 1.1 + 46 * m, infoY + 16 * m, { size: 24 * m, weight: 900, fill: '#ffffff', font: 'Archivo' })}
    </g>`;

    // Línea separadora vertical
    s += `<line x1="${midX - 10 * m}" y1="${infoY - 10 * m}" x2="${midX - 10 * m}" y2="${infoY + 45 * m}" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>`;

    s += `<g data-blk="p1">
      <!-- Icono de ubicación (pin) -->
      <g transform="translate(${midX + 15 * m} ${infoY - 10 * m})">
        <path d="M16,0 C7.163,0 0,7.163 0,16 C0,28 16,40 16,40 C16,40 32,28 32,16 C32,7.163 24.837,0 16,0 Z" fill="#00e5ff"/>
        <circle cx="16" cy="15" r="6" fill="#020826"/>
      </g>
      ${T(rawPlace.toUpperCase(), midX + 58 * m, infoY + 16 * m, { size: 22 * m, weight: 900, fill: '#00e5ff', font: 'Archivo' })}
    </g>`;

    // Pie de auspiciadores / marca
    s += footer(c, { flat: true });

    return doc(c, defs, s);
  },
};
