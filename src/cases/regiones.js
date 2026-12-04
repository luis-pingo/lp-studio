import { doc, footer } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

export default {
  id: 'regiones',
  name: 'Mosaico 4 Tiras Angulares / Regiones',
  desc: 'Infografía o afiche institucional con titular en bloques inclinados y 4 fotos de apoyo en tiras diagonales contiguas.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const pri = b.primary || '#0d47a1';
    const acc = b.accent || '#ffd600';

    let defs = `
      <linearGradient id="regBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${lighten(pri, 0.15)}"/>
        <stop offset="100%" stop-color="${darken(pri, 0.4)}"/>
      </linearGradient>
    `;

    let s = `<rect width="${W}" height="${H}" fill="url(#regBg)"/>`;

    // Patrón sutil de fondo geométrico
    s += `<g opacity="0.06">
      <circle cx="${W * 0.15}" cy="${H * 0.18}" r="${160 * m}" fill="#ffffff"/>
      <circle cx="${W * 0.85}" cy="${H * 0.28}" r="${220 * m}" fill="#ffffff"/>
    </g>`;

    // 1. Titular en bloques de impacto estilo institucional (143.jpg)
    let y = pad * 1.1;

    // Caja blanca superior: "CUATRO REGIONES"
    const titleLines = String(k.title || 'CUATRO REGIONES\nNUEVO IMPULSO').toUpperCase().split('\n');
    const mainTitle = titleLines[0] || 'CUATRO REGIONES';
    const subTitle = titleLines[1] || (k.badge || 'MÁS OPORTUNIDADES');

    const tw1 = Math.min(W * 0.88, mainTitle.length * 42 * m + 80 * m);
    const th1 = 92 * m;
    const tx1 = (W - tw1) / 2;

    s += `<g data-blk="title">
      <rect x="${tx1}" y="${y}" width="${tw1}" height="${th1}" rx="${8 * m}" fill="#ffffff" filter="url(#shs)"/>
      ${T(mainTitle, W / 2, y + th1 * 0.72, { size: 54 * m, weight: 900, fill: pri, anchor: 'middle', ls: 2 * m })}
    </g>`;
    y += th1 + 14 * m;

    // Caja amarilla o de acento: "MÁS OPORTUNIDADES"
    const tw2 = Math.min(W * 0.78, subTitle.length * 36 * m + 60 * m);
    const th2 = 72 * m;
    const tx2 = (W - tw2) / 2;

    s += `<g data-blk="badge">
      <rect x="${tx2}" y="${y}" width="${tw2}" height="${th2}" rx="${6 * m}" fill="${acc}" filter="url(#shs)"/>
      ${T(subTitle, W / 2, y + th2 * 0.70, { size: 40 * m, weight: 900, fill: '#111315', anchor: 'middle', ls: 2 * m })}
    </g>`;
    y += th2 + 20 * m;

    // 2. Bajada / Párrafo secundario en recuadro con borde de acento
    if (k.body) {
      const bf = fit(k.body, { maxW: W * 0.82, maxH: 80 * m, max: 24 * m, min: 14 * m, weight: 700, lh: 1.25 });
      const bw = W * 0.86;
      const bh = bf.h + 24 * m;
      const bx = (W - bw) / 2;

      s += `<g data-blk="body">
        <rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="${8 * m}" fill="rgba(0,0,0,0.25)" stroke="${acc}" stroke-width="${2 * m}"/>
        <text x="${W / 2}" y="${y + 20 * m}" text-anchor="middle">`;
      bf.lines.forEach((l, i) => {
        s += `<tspan x="${W / 2}" dy="${i ? bf.size * bf.lh : bf.size * 0.8}" font-family="'Archivo', sans-serif" font-size="${bf.size}" font-weight="700" fill="#ffffff">${l}</tspan>`;
      });
      s += `</text></g>`;
      y += bh + 24 * m;
    }

    // 3. Cuatro Tiras Angulares con las 4 fotos de apoyo (subphoto_0 .. subphoto_3)
    const stripsY = Math.max(y + 10 * m, H * 0.44);
    const stripsH = H - stripsY;
    const numStrips = 4;
    const stripBaseW = W / numStrips;
    const slant = 36 * m; // Inclinación diagonal del corte

    const phs = c.photos || [];
    const regionNames = (k.points && k.points.length) ? k.points : ['Región 1', 'Región 2', 'Región 3', 'Región 4'];

    for (let i = 0; i < numStrips; i++) {
      const clipId = `stripClip_${i}`;
      const x0 = i * stripBaseW;
      const x1 = (i + 1) * stripBaseW;

      // Puntos del polígono inclinado
      const pTopL = `${x0 + (i > 0 ? slant : 0)},${stripsY}`;
      const pTopR = `${x1 + (i < numStrips - 1 ? slant : 0)},${stripsY}`;
      const pBotR = `${x1 - (i < numStrips - 1 ? 0 : 0)},${H}`;
      const pBotL = `${x0},${H}`;

      defs += `<clipPath id="${clipId}"><polygon points="${pTopL} ${pTopR} ${pBotR} ${pBotL}"/></clipPath>`;

      const photoSrc = phs[i] || '';
      const photoTag = photoSrc
        ? `<image href="${photoSrc}" x="${x0 - slant}" y="${stripsY}" width="${stripBaseW + slant * 2}" height="${stripsH}" preserveAspectRatio="xMidYMid slice"/>`
        : `<rect x="${x0 - slant}" y="${stripsY}" width="${stripBaseW + slant * 2}" height="${stripsH}" fill="${darken(pri, 0.2 + i * 0.1)}"/>
           ${T(`Foto ${i + 1}`, x0 + stripBaseW / 2, stripsY + stripsH * 0.45, { size: 20 * m, weight: 800, fill: '#ffffff', anchor: 'middle', opacity: 0.6 })}`;

      s += `<g data-blk="subphoto_${i}">
        <!-- Imagen con clip diagonal -->
        <g clip-path="url(#${clipId})">
          ${photoTag}
          <!-- Sombra interior en la parte inferior para lectura del texto -->
          <rect x="${x0 - slant}" y="${H - 90 * m}" width="${stripBaseW + slant * 2}" height="${90 * m}" fill="black" opacity="0.6"/>
        </g>
        <!-- Línea divisoria diagonal brillante entre tiras -->
        ${i > 0 ? `<line x1="${x0 + slant}" y1="${stripsY}" x2="${x0}" y2="${H}" stroke="#ffffff" stroke-width="${3 * m}" opacity="0.8"/>` : ''}
        <!-- Etiqueta con el nombre de la región al pie -->
        <g transform="translate(0 0)">
          ${T(String(regionNames[i] || `Sector ${i + 1}`).toUpperCase(), x0 + stripBaseW / 2, H - 24 * m, { size: 16 * m, weight: 900, fill: '#ffffff', anchor: 'middle', extra: 'filter="url(#shs)"' })}
        </g>
      </g>`;
    }

    return doc(c, defs, s);
  },
};
