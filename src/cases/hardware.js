import { doc, footer } from '../engine/svg.js';
import { fit, T, textOn, darken, lighten } from '../engine/util.js';

function vectorGpuCard(cx, cy, w, h, acc) {
  const rx = cx - w / 2, ry = cy - h / 2;
  const fanR = h * 0.36;
  const fan1X = cx - w * 0.25;
  const fan2X = cx + w * 0.25;

  let fansBlades1 = '';
  let fansBlades2 = '';
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI * 2) / 9;
    const x2 = Math.cos(a) * (fanR - 4);
    const y2 = Math.sin(a) * (fanR - 4);
    fansBlades1 += `<path d="M0,0 Q${Math.cos(a + 0.3) * fanR * 0.6},${Math.sin(a + 0.3) * fanR * 0.6} ${x2},${y2}" stroke="#3a4454" stroke-width="3" fill="none"/>`;
    fansBlades2 += `<path d="M0,0 Q${Math.cos(a + 0.3) * fanR * 0.6},${Math.sin(a + 0.3) * fanR * 0.6} ${x2},${y2}" stroke="#3a4454" stroke-width="3" fill="none"/>`;
  }

  let fins = '';
  for (let i = 0; i < 22; i++) {
    const fx = rx + 30 + i * ((w - 60) / 22);
    fins += `<line x1="${fx}" y1="${ry + 16}" x2="${fx}" y2="${ry + h - 16}"/>`;
  }

  return `
    <g filter="url(#shs)">
      <!-- Chasis exterior oscuro con borde biselado -->
      <rect x="${rx}" y="${ry}" width="${w}" height="${h}" rx="14" fill="#131720" stroke="#2c3545" stroke-width="2.5"/>
      <!-- Hueco interno con disipador -->
      <rect x="${rx + 10}" y="${ry + 8}" width="${w - 20}" height="${h - 16}" rx="10" fill="#0b0e14"/>
      <!-- Aletas disipadoras de aluminio -->
      <g stroke="#1e2533" stroke-width="2">${fins}</g>
      <!-- Heatpipes de cobre curvados -->
      <path d="M${rx + 36},${ry + 18} Q${cx},${ry + 8} ${rx + w - 36},${ry + 18}" stroke="#d97706" stroke-width="6" fill="none" opacity="0.85" stroke-linecap="round"/>
      <path d="M${rx + 44},${ry + h - 18} Q${cx},${ry + h - 8} ${rx + w - 44},${ry + h - 18}" stroke="#d97706" stroke-width="6" fill="none" opacity="0.85" stroke-linecap="round"/>

      <!-- Ventilador 1 (Izquierdo) -->
      <g transform="translate(${fan1X} ${cy})">
        <circle cx="0" cy="0" r="${fanR}" fill="#0f131a" stroke="${acc}" stroke-width="2.5" opacity="0.9"/>
        <circle cx="0" cy="0" r="${fanR - 3}" fill="#080b10"/>
        ${fansBlades1}
        <circle cx="0" cy="0" r="${fanR * 0.36}" fill="#1e2533" stroke="#4a5568" stroke-width="2"/>
        <circle cx="0" cy="0" r="${fanR * 0.12}" fill="${acc}"/>
      </g>

      <!-- Ventilador 2 (Derecho) -->
      <g transform="translate(${fan2X} ${cy})">
        <circle cx="0" cy="0" r="${fanR}" fill="#0f131a" stroke="${acc}" stroke-width="2.5" opacity="0.9"/>
        <circle cx="0" cy="0" r="${fanR - 3}" fill="#080b10"/>
        ${fansBlades2}
        <circle cx="0" cy="0" r="${fanR * 0.36}" fill="#1e2533" stroke="#4a5568" stroke-width="2"/>
        <circle cx="0" cy="0" r="${fanR * 0.12}" fill="${acc}"/>
      </g>

      <!-- Franja Neón superior RGB -->
      <rect x="${rx + 30}" y="${ry + 8}" width="${w - 60}" height="4" rx="2" fill="${acc}" opacity="0.95"/>
      <!-- Conector PCIe dorado abajo -->
      <rect x="${cx - w * 0.22}" y="${ry + h}" width="${w * 0.44}" height="8" rx="1.5" fill="#f59e0b"/>
      <!-- Etiqueta técnica sobre el chasis -->
      <text x="${cx}" y="${ry + h - 7}" font-family="'Archivo', sans-serif" font-size="11" font-weight="900" fill="#64748b" text-anchor="middle" letter-spacing="1.5">GEFORCE RTX · CLIC PARA CAMBIAR FOTO</text>
    </g>
  `;
}

function vectorSsdDrive(cx, cy, w, h, acc) {
  const dw = Math.min(w * 0.72, h * 1.35);
  const dh = dw * 0.74;
  const rx = cx - dw / 2, ry = cy - dh / 2;
  return `
    <g filter="url(#shs)">
      <!-- Carcasa SSD 2.5 pulgadas -->
      <rect x="${rx}" y="${ry}" width="${dw}" height="${dh}" rx="10" fill="#151922" stroke="#2d3748" stroke-width="2.5"/>
      <!-- Textura de aluminio cepillado / recuadro central -->
      <rect x="${rx + 14}" y="${ry + 12}" width="${dw - 28}" height="${dh - 24}" rx="6" fill="#0d1117" stroke="#1f2937" stroke-width="1.5"/>
      <!-- Tornillos esquineros -->
      <circle cx="${rx + 10}" cy="${ry + 10}" r="2.5" fill="#4b5563"/>
      <circle cx="${rx + dw - 10}" cy="${ry + 10}" r="2.5" fill="#4b5563"/>
      <circle cx="${rx + 10}" cy="${ry + dh - 10}" r="2.5" fill="#4b5563"/>
      <circle cx="${rx + dw - 10}" cy="${ry + dh - 10}" r="2.5" fill="#4b5563"/>
      <!-- Franja decorativa neón de velocidad -->
      <path d="M${rx + 24},${ry + dh * 0.35} L${rx + dw * 0.45},${ry + dh * 0.35} L${rx + dw * 0.55},${ry + dh * 0.65} L${rx + dw - 24},${ry + dh * 0.65}" fill="none" stroke="${acc}" stroke-width="3" stroke-linecap="round"/>
      <!-- Logo o etiqueta central -->
      <rect x="${cx - dw * 0.28}" y="${cy - 22}" width="${dw * 0.56}" height="28" rx="4" fill="#1e293b"/>
      <text x="${cx}" y="${cy - 3}" font-family="'Archivo', sans-serif" font-size="14" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="2">SOLID STATE DRIVE</text>
      <text x="${cx}" y="${cy + 18}" font-family="'Archivo', sans-serif" font-size="11" font-weight="800" fill="${acc}" text-anchor="middle" letter-spacing="1">SATA 6Gb/s · HIGH SPEED</text>
      <!-- Conector SATA abajo -->
      <rect x="${cx - dw * 0.3}" y="${ry + dh}" width="${dw * 0.22}" height="7" rx="1" fill="#eab308"/>
      <rect x="${cx - dw * 0.04}" y="${ry + dh}" width="${dw * 0.34}" height="7" rx="1" fill="#eab308"/>
      <!-- Clic para cambiar foto -->
      <text x="${cx}" y="${ry + dh - 16}" font-family="'Archivo', sans-serif" font-size="10" font-weight="700" fill="#64748b" text-anchor="middle">CLIC PARA SUBIR FOTO PROPIA</text>
    </g>
  `;
}

export default {
  id: 'hardware',
  name: 'Ficha Técnica / Producto Tech Gamer',
  desc: 'Producto de cómputo en pedestal con brillo neón, 4 especificaciones técnicas circulares y caja de precio dual.',
  render(c) {
    const { W, H, pad, k, brand: b, wide, tall } = c;
    const m = Math.min(W, H) / 1080;
    const pri = b.primary || '#d6281c';
    const acc = b.accent || '#00e5ff';

    let defs = `
      <linearGradient id="hwBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#07090e"/>
        <stop offset="50%" stop-color="#0f141d"/>
        <stop offset="100%" stop-color="#05070a"/>
      </linearGradient>
      <radialGradient id="hwGlow" cx="50%" cy="42%" r="48%">
        <stop offset="0%" stop-color="${acc}" stop-opacity="0.32"/>
        <stop offset="55%" stop-color="${pri}" stop-opacity="0.10"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="hwPedestal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000" stop-opacity="0"/>
        <stop offset="25%" stop-color="${acc}" stop-opacity="0.6"/>
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="75%" stop-color="${acc}" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </linearGradient>
    `;

    let s = `<rect width="${W}" height="${H}" fill="url(#hwBg)"/>`;
    s += `<rect width="${W}" height="${H}" fill="url(#hwGlow)"/>`;

    // Marco exterior con esquinas tecnológicas biseladas
    const inset = pad * 0.4;
    s += `<rect x="${inset}" y="${inset}" width="${W - inset * 2}" height="${H - inset * 2}" rx="${24 * m}" fill="none" stroke="${acc}" stroke-width="${1.5 * m}" opacity="0.45"/>`;

    // Encabezado con logos
    const topY = pad * 0.8;
    if (b.logo) {
      s += `<g data-blk="logo"><image href="${b.logo}" x="${pad}" y="${topY}" width="${130 * m}" height="${55 * m}" preserveAspectRatio="xMidYMid meet"/></g>`;
    } else {
      s += `<g data-blk="logo">${T((b.name || 'TECH STORE').toUpperCase(), pad, topY + 36 * m, { size: 30 * m, weight: 900, fill: '#ffffff', font: 'Archivo' })}</g>`;
    }

    // Logo o marca secundaria a la derecha (distribuidor oficial)
    s += `<g data-blk="topRibbon" opacity="0.9">
      <rect x="${W - pad - 190 * m}" y="${topY - 4 * m}" width="${190 * m}" height="${48 * m}" rx="${8 * m}" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" stroke-width="${1 * m}"/>
      ${T('DISTRIBUIDOR OFICIAL', W - pad - 95 * m, topY + 28 * m, { size: 13 * m, weight: 800, fill: acc, anchor: 'middle', ls: 1.5 * m })}
    </g>`;

    // Zona central: Producto hero con reflejo en pedestal
    const heroH = H * (wide ? 0.44 : 0.40);
    const heroY = topY + 50 * m;
    const heroW = W * (wide ? 0.60 : 0.74);
    const heroX = (W - heroW) / 2;

    s += `<g data-blk="photo">`;
    // Pedestal luminoso siempre presente
    s += `<ellipse cx="${W / 2}" cy="${heroY + heroH * 0.95}" rx="${heroW * 0.46}" ry="${18 * m}" fill="url(#hwPedestal)"/>`;

    if (c.photo) {
      const p = c.pos || { x: 0.5, y: 0.5, z: 1 };
      const imgW = heroW * p.z;
      const imgH = heroH * p.z;
      const imgX = heroX + (heroW - imgW) * 0.5;
      const imgY = heroY + (heroH - imgH) * 0.5;
      s += `<image href="${c.photo}" x="${imgX}" y="${imgY}" width="${imgW}" height="${imgH}" preserveAspectRatio="xMidYMid meet" filter="url(#shs)"/>`;
    } else {
      // Si no hay foto, renderizar producto tecnológico vectorial de alta calidad
      const isSsd = /ssd|disco|s[oó]lido|almacenamiento/i.test(`${k.title || ''} ${k.badge || ''}`);
      s += isSsd
        ? vectorSsdDrive(W / 2, heroY + heroH * 0.48, heroW * 0.88, heroH * 0.75, acc)
        : vectorGpuCard(W / 2, heroY + heroH * 0.48, heroW * 0.88, heroH * 0.75, acc);
    }
    s += `</g>`;

    // Línea luminosa del pedestal
    s += `<line x1="${W * 0.15}" y1="${heroY + heroH + 8 * m}" x2="${W * 0.85}" y2="${heroY + heroH + 8 * m}" stroke="url(#hwPedestal)" stroke-width="${2.5 * m}"/>`;

    // Título y categoría del producto
    let y = heroY + heroH + 34 * m;
    const cat = (k.badge || 'COMPONENTE GAMER').toUpperCase();
    s += `<g data-blk="badge">${T(cat, W / 2, y, { size: 20 * m, weight: 800, fill: '#94a3b8', anchor: 'middle', ls: 2 * m })}</g>`;
    y += 26 * m;

    const titleText = (k.title || 'PRODUCTO HIGH-END').toUpperCase();
    const tf = fit(titleText, { maxW: W * 0.85, maxH: 90 * m, max: 48 * m, min: 24 * m, weight: 900, lh: 1.05 });
    s += `<g data-blk="title">`;
    tf.lines.forEach((l, i) => {
      s += T(l, W / 2, y + tf.size * 0.86 + i * tf.size * tf.lh, { size: tf.size, weight: 900, fill: i === tf.lines.length - 1 ? acc : '#ffffff', anchor: 'middle', ls: 1 * m, extra: 'filter="url(#shs)"' });
    });
    s += `</g>`;
    y += tf.h + 22 * m;

    // 4 Especificaciones técnicas circulares
    const defaultSpecs = [
      ['MEMORIA', '16GB DDR5'],
      ['FRECUENCIA', '6000 MT/S'],
      ['CONECTOR', 'PCI-E GEN 5'],
      ['GARANTÍA', '36 MESES']
    ];
    const rawPoints = (k.points || []).map((p) => String(p).trim()).filter(Boolean);
    const specs = Array.from({ length: 4 }, (_, i) => {
      if (rawPoints[i]) {
        const parts = rawPoints[i].split('|');
        return [parts[0].trim().toUpperCase(), (parts[1] || '').trim().toUpperCase()];
      }
      return defaultSpecs[i];
    });

    const gridW = W * (wide ? 0.52 : 0.56);
    const gx = pad * 1.1;
    const cw = (gridW - 16 * m) / 2;
    const rowH = 46 * m;

    specs.forEach((sp, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = gx + col * (cw + 16 * m);
      const cy = y + row * (rowH + 12 * m);
      const [lbl, val] = sp;

      s += `<g data-blk="p${i}">
        <circle cx="${cx + 20 * m}" cy="${cy + 20 * m}" r="${18 * m}" fill="rgba(255,255,255,0.05)" stroke="${acc}" stroke-width="${1.8 * m}"/>
        <path d="M${cx + 14 * m},${cy + 20 * m} L${cx + 18 * m},${cy + 24 * m} L${cx + 26 * m},${cy + 16 * m}" fill="none" stroke="${acc}" stroke-width="${2.2 * m}" stroke-linecap="round" stroke-linejoin="round"/>
        ${T(lbl, cx + 46 * m, cy + 14 * m, { size: 12 * m, weight: 700, fill: '#8899a6' })}
        ${T(val, cx + 46 * m, cy + 30 * m, { size: 16 * m, weight: 900, fill: '#ffffff' })}
      </g>`;
    });

    // Caja de Precio destacada a la derecha
    const priceText = k.big || 'S/ 1,450.00';
    const priceParts = priceText.split('|').map((p) => p.trim());
    const mainPrice = priceParts[0] || 'S/ 1,450.00';
    const subPrice = priceParts[1] || (b.phone1 ? `WhatsApp: ${b.phone1}` : 'DOLAR: $ 395.00');

    const pw = W * (wide ? 0.32 : 0.30);
    const ph = 88 * m;
    const px = W - pad - pw;
    const py = y + 4 * m;

    s += `<g data-blk="big">
      <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${14 * m}" fill="${pri}" filter="url(#shs)"/>
      <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${14 * m}" fill="none" stroke="${acc}" stroke-width="${2 * m}"/>
      <rect x="${px + pw * 0.1}" y="${py - 12 * m}" width="${pw * 0.8}" height="${22 * m}" rx="${11 * m}" fill="#111315" stroke="${acc}" stroke-width="${1.2 * m}"/>
      ${T('SUPER PRECIO', px + pw / 2, py + 3 * m, { size: 11 * m, weight: 900, fill: acc, anchor: 'middle', ls: 1.5 * m })}
      ${T(mainPrice, px + pw / 2, py + 48 * m, { size: 30 * m, weight: 900, fill: textOn(pri), anchor: 'middle', ls: 0.5 * m })}
      ${T(subPrice, px + pw / 2, py + 72 * m, { size: 12 * m, weight: 800, fill: textOn(pri), anchor: 'middle', opacity: 0.9 })}
    </g>`;

    // Barra inferior: Web / Contacto
    const webText = k.note || b.slogan || 'www.tutienda.com';
    const botY = H - pad * 0.7;
    s += `<g data-blk="note">
      <rect x="${pad}" y="${botY - 26 * m}" width="${240 * m}" height="${34 * m}" rx="${17 * m}" fill="rgba(255,255,255,0.06)" stroke="${acc}" stroke-width="${1.2 * m}"/>
      <circle cx="${pad + 18 * m}" cy="${botY - 9 * m}" r="${8 * m}" fill="${acc}"/>
      ${T(webText, pad + 36 * m, botY - 4 * m, { size: 14 * m, weight: 800, fill: '#ffffff' })}
    </g>`;

    // Texto lateral vertical: "IMAGEN REFERENCIAL"
    const sideText = (k.sideText || 'IMAGEN REFERENCIAL').toUpperCase();
    const sx = pad * 0.35;
    const sy = H * 0.45;
    s += `<g data-blk="sideL">${T(sideText, sx, sy, { size: 12 * m, weight: 800, fill: '#556677', anchor: 'middle', ls: 3 * m, extra: `transform="rotate(-90 ${sx} ${sy})"` })}</g>`;

    return doc(c, defs, s);
  },
};
