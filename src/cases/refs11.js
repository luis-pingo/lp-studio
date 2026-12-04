// Año Nuevo (y Año Nuevo Chino): 12 réplicas agrupadas por estilo (paquete de hotel, noche, fuegos, lujo dorado, disco, 3D, neón, brindis, azul-dorado, viaje, cyber, chino x2).
import { doc } from '../engine/svg.js';
import { FX2, para, esc, socials } from './refs6.js';
import { img } from './refs8.js';
import { txt, fitW, lines, logoImg, grain, halo, bokeh, star5, fir } from './navidad.js';

const GOLD = '#f2c94c';
const goldGrad = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#e8b23a"/><stop offset="1" stop-color="#9a6410"/></linearGradient>`;
const spark = (x, y, r, col = '#fff') => `<path transform="translate(${x} ${y})" d="M0 ${-r} Q${r * 0.1} ${-r * 0.1} ${r} 0 Q${r * 0.1} ${r * 0.1} 0 ${r} Q${-r * 0.1} ${r * 0.1} ${-r} 0 Q${-r * 0.1} ${-r * 0.1} 0 ${-r}Z" fill="${col}"/>`;
const burst = (x, y, r, col = '#ffd27a', n = 30) => { let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, r0 = r * 0.12, r1 = r * (0.65 + (i % 3) * 0.17); s += `<line x1="${(x + Math.cos(a) * r0).toFixed(1)}" y1="${(y + Math.sin(a) * r0).toFixed(1)}" x2="${(x + Math.cos(a) * r1).toFixed(1)}" y2="${(y + Math.sin(a) * r1).toFixed(1)}"/><circle cx="${(x + Math.cos(a) * r1).toFixed(1)}" cy="${(y + Math.sin(a) * r1).toFixed(1)}" r="${r * 0.018}" fill="${col}" stroke="none"/>`; } return `<g stroke="${col}" stroke-width="${Math.max(1.5, r * 0.014)}" stroke-linecap="round" opacity=".95">${halo(x, y, r * 0.5, col, 0.25)}${s}</g>`; };
const yr = (k) => String(k.big || new Date().getFullYear() + (new Date().getMonth() > 5 ? 1 : 0));
const photoBg = (c, W, H, col = '#1c2a55') => img(c, 0, 0, W, H, 'Tu foto de fondo', col);
const fade = (id, W, H, y0, y1, col = '#000', op = 1) => `<linearGradient id="${id}" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient>`;

/* 1 · Paquete de hotel con tarjetas por día */
export const anPaquete = {
  id: 'anPaquete', name: 'Año Nuevo · Paquete con tarjeta azul y programa por día', desc: 'Foto con cielo azul, «Elige tu» y cursiva dorada, tarjeta azul con adultos, fechas y «3/2», y panel translúcido con el programa día por día.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3fa8"/><stop offset=".45" stop-color="#4f8fe0"/><stop offset="1" stop-color="#d8b480"/></linearGradient><rect width="${W}" height="${H}" fill="url(#a1)"/>` + img(c, 0, 0, W, H, 'Tu foto del lugar', 'none');
    s += `<g data-blk="title">${txt(String(k.title || 'Elige tu'), W * 0.06, H * 0.09, { size: 96 * m, w: 900, ls: -3 * m })}${txt(String(k.badge || 'Experiencia'), W * 0.05, H * 0.175, { size: fitW(k.badge || 'Experiencia', 150 * m, W * 0.45, 400), fam: 'Great Vibes', w: 400, fill: '#f5d442' })}</g>`;
    const cx = W * 0.058, cy = H * 0.232, cw = W * 0.265, ch = H * 0.285;
    s += `<g data-blk="note"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${14 * m}" fill="#153a7a" opacity=".96"/><path d="M${cx} ${cy} h${cw} v${H * 0.04} h${-cw}z" fill="#c9b866"/><circle cx="${cx + cw * 0.28}" cy="${cy + H * 0.02}" r="${16 * m}" fill="#153a7a"/>${txt(String(k.sideText || '02 adultos'), cx + cw * 0.64, cy + H * 0.027, { size: 30 * m, w: 800, anchor: 'middle', fill: '#153a7a' })}${lines(k.note || '30 Dic - 1 Ene\nhabitación doble').map((l, i) => txt(l, cx + cw / 2, cy + H * (0.075 + i * 0.026), { size: fitW(l, 28 * m, cw * 0.9, 400), w: 400, anchor: 'middle' })).join('')}${txt(String(k.big || '3/2'), cx + cw / 2, cy + H * 0.2, { size: fitW(k.big || '3/2', 130 * m, cw * 0.85, 900), w: 900, anchor: 'middle' })}${txt('días / noches', cx + cw / 2, cy + H * 0.248, { size: 28 * m, w: 400, anchor: 'middle' })}<rect x="${cx + cw * 0.38}" y="${cy + ch - 4 * m}" width="${cw * 0.24}" height="${5 * m}" fill="#f5d442"/></g>`;
    const pts = (k.points && k.points.length ? k.points : ['Día 1|Cóctel de bienvenida y alojamiento.', 'Día 2|Desayuno buffet, alojamiento y cena especial de Año Nuevo.', 'Día 3|Desayuno buffet y check-out.']).slice(0, 4), px = W * 0.35, pw = W * 0.6, rh = ch / pts.length;
    s += `<g data-blk="points"><rect x="${px}" y="${cy}" width="${pw}" height="${ch}" rx="${14 * m}" fill="#fff" opacity=".22"/>${pts.map((p, i) => { const [a, b] = p.split('|'), y = cy + rh * i; return `<rect x="${px + 16 * m}" y="${y + rh * 0.12}" width="${W * 0.145}" height="${rh * 0.76}" rx="${12 * m}" fill="#153a7a"/>${txt(a || 'Día ' + (i + 1), px + 16 * m + W * 0.09, y + rh * 0.58, { size: 26 * m, w: 800, anchor: 'middle' })}` + para(b || '', px + W * 0.185, y + rh * 0.12, pw - W * 0.2, rh * 0.8, { max: 26 * m, min: 11, weight: 400, fill: '#fff', anchor: 'start', lh: 1.15 }).svg + (i < pts.length - 1 ? `<line x1="${px + W * 0.185}" y1="${y + rh}" x2="${px + pw - 16 * m}" y2="${y + rh}" stroke="#fff" stroke-opacity=".5" stroke-dasharray="${4 * m} ${3 * m}"/>` : ''); }).join('')}</g>`;
    s += `<g data-blk="footer"><rect y="${H * 0.994}" width="${W}" height="${H * 0.006}" fill="#e8b23a"/></g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 2 · «Más que una estadía» noche con botón amarillo */
export const anEstadia = {
  id: 'anEstadia', name: 'Año Nuevo · Noche azul con título grande y botón de reserva', desc: 'Fondo azul noche con tu foto en la parte inferior, logo y nombre arriba, título blanco con línea amarilla, cápsula con mensaje, botón amarillo de reserva y letra pequeña.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#060f2e"/><g data-blk="photo"><clipPath id="a2c"><rect x="0" y="${H * 0.42}" width="${W}" height="${H * 0.58}"/></clipPath><g clip-path="url(#a2c)">${img(c, 0, H * 0.42, W, H * 0.58, 'Tu foto de noche', '#1b3a7a')}</g></g>${fade('a2f', W, H, 0.42, 0.62, '#060f2e')}<rect y="${H * 0.42}" width="${W}" height="${H * 0.2}" fill="url(#a2f)"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.07, H * 0.04, W * 0.24, H * 0.08, 'xMinYMid', '#fff', 34 * m)}${txt(String(k.sideText || '★★★★'), W * 0.95, H * 0.052, { size: 26 * m, w: 700, anchor: 'end' })}${txt(String(k.note || c.brand.name || 'TU MARCA').toUpperCase(), W * 0.95, H * 0.085, { size: 30 * m, fam: 'Playfair Display', w: 500, anchor: 'end', ls: 2 * m })}</g>`;
    s += `<g data-blk="title">${lines(k.title || 'Más que\nuna estadía,').map((l, i) => txt(l, W * 0.06, H * (0.27 + i * 0.05), { size: fitW(l, 88 * m, W * 0.85, 900), w: 900, ls: -2 * m })).join('')}${lines(k.badge || 'una experiencia\nfrente al mar').map((l, i) => txt(l, W * 0.06, H * (0.37 + i * 0.054), { size: fitW(l, 92 * m, W * 0.85, 500), w: 500, fill: '#f6d54e', ls: -2 * m })).join('')}</g>`;
    s += `<g data-blk="body"><rect x="${W * 0.05}" y="${H * 0.475}" width="${W * 0.52}" height="${H * 0.075}" rx="${34 * m}" fill="#133a78" opacity=".92"/>${para(k.body || 'Elige tu paquete y prepárate para celebrar el **Año Nuevo.**', W * 0.07, H * 0.482, W * 0.48, H * 0.06, { max: 30 * m, min: 12, weight: 500, fill: '#fff', acc: '#fff', accWeight: 800, anchor: 'start', lh: 1.15 }).svg}<rect x="${W * 0.17}" y="${H * 0.855}" width="${W * 0.66}" height="${H * 0.05}" rx="${26 * m}" fill="#f6d54e"/>${txt(String(k.cta || 'RESERVA AHORA POR WHATSAPP ' + (c.brand.phone1 || '')), W * 0.5, H * 0.888, { size: fitW('RESERVA AHORA POR WHATSAPP ' + (c.brand.phone1 || ''), 30 * m, W * 0.6, 800), w: 800, anchor: 'middle', fill: '#10316e' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 3 · Brindis con fuegos artificiales */
export const anFuegos = {
  id: 'anFuegos', name: 'Año Nuevo · Brindis frente al mar con fuegos artificiales', desc: 'Fondo negro con tu foto, fuegos artificiales de colores, título serif blanco con cursiva dorada, texto pequeño, logo arriba y destellos dorados.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#050507"/><g data-blk="photo"><clipPath id="a3c"><rect x="0" y="${H * 0.45}" width="${W}" height="${H * 0.55}"/></clipPath><g clip-path="url(#a3c)">${img(c, 0, H * 0.45, W, H * 0.55, 'Tu foto', '#2a2438')}</g></g>${fade('a3f', W, H, 0.45, 0.62, '#050507')}<rect y="${H * 0.45}" width="${W}" height="${H * 0.2}" fill="url(#a3f)"/>`;
    s += `<g data-blk="deco">${burst(W * 0.28, H * 0.55, 190 * m, '#c9a0ff')}${burst(W * 0.72, H * 0.58, 200 * m, '#ffcf70')}${burst(W * 0.5, H * 0.5, 160 * m, '#9fe0ff')}<path d="M${W * 0.6} ${H * 0.84} C${W * 0.75} ${H * 0.76} ${W * 0.85} ${H * 0.92} ${W} ${H * 0.82}" stroke="#ffd870" stroke-width="${5 * m}" fill="none" opacity=".8"/><path d="M${W * 0.55} ${H * 0.88} C${W * 0.7} ${H * 0.8} ${W * 0.85} ${H * 0.96} ${W} ${H * 0.86}" stroke="#ffd870" stroke-width="${3 * m}" fill="none" opacity=".6"/>${spark(W * 0.78, H * 0.8, 20 * m)}${spark(W * 0.9, H * 0.88, 14 * m)}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.06, H * 0.035, W * 0.22, H * 0.08, 'xMinYMid', '#fff', 32 * m)}${txt(String(k.sideText || '★★★★'), W * 0.95, H * 0.05, { size: 24 * m, w: 700, anchor: 'end' })}${txt(String(k.note || c.brand.name || 'TU MARCA').toUpperCase(), W * 0.95, H * 0.08, { size: 28 * m, fam: 'Playfair Display', w: 500, anchor: 'end', ls: 3 * m })}</g>`;
    const t = String(k.title || '¡Recibe el ' + yr(k));
    s += `<g data-blk="title">${txt(t, W * 0.5, H * 0.235, { size: fitW(t, 120 * m, W * 0.8, 700), fam: 'Playfair Display', w: 700, anchor: 'middle', ls: -4 * m })}${txt(String(k.badge || 'frente al mar!'), W * 0.5, H * 0.31, { size: fitW(k.badge || 'frente al mar!', 150 * m, W * 0.7, 400), fam: 'Great Vibes', w: 400, anchor: 'middle', fill: '#f6d54e' })}</g><g data-blk="body">${para(k.body || 'Disfruta, descansa y celebra el inicio del año en **' + (c.brand.name || 'tu lugar') + '.**', W * 0.2, H * 0.33, W * 0.6, H * 0.06, { max: 30 * m, min: 12, weight: 400, fill: '#fff', acc: '#fff', accWeight: 800, anchor: 'middle', lh: 1.15 }).svg}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 4 · Lujo dorado con 2027 de puntos de luz */
export const anLujo = {
  id: 'anLujo', name: 'Año Nuevo · Noche de lujo con año en puntos de luz y «Año Nuevo» dorado', desc: 'Cielo azul noche con destellos, año formado por puntos de luz dorados y azules, rayos láser, tu foto del edificio, «Año Nuevo» en caligrafía dorada, líneas finas, botón dorado y contacto.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="a4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a24"/><stop offset=".6" stop-color="#0b1f5a"/><stop offset="1" stop-color="#071440"/></linearGradient><rect width="${W}" height="${H}" fill="url(#a4)"/>` + bokeh(W, H * 0.4, 20, '#7fb0ff', 14 * m, 0.4);
    s += `<g data-blk="photo"><clipPath id="a4c"><rect x="${W * 0.25}" y="${H * 0.3}" width="${W * 0.75}" height="${H * 0.7}"/></clipPath><g clip-path="url(#a4c)">${img(c, W * 0.25, H * 0.3, W * 0.75, H * 0.7, 'Tu foto del lugar', '#16295f')}</g></g>${fade('a4f', W, H, 0.3, 0.44, '#0b1f5a')}<rect x="${W * 0.25}" y="${H * 0.3}" width="${W * 0.75}" height="${H * 0.14}" fill="url(#a4f)"/>`;
    s += `<g data-blk="deco">${[[0.05, 0.75, -20], [0.12, 0.74, -10], [0.18, 0.74, 0], [0.24, 0.74, 10]].map(([x, y, a]) => `<path d="M${W * x} ${H * y} L${W * (x + a / 120)} ${H * 0.4}" stroke="#4a8cff" stroke-width="${6 * m}" opacity=".7" stroke-linecap="round" filter="url(#nvB4)"/>`).join('')}${burst(W * 0.07, H * 0.12, 110 * m, '#ffcf80')}${burst(W * 0.9, H * 0.28, 120 * m, '#ffcf80')}${burst(W * 0.82, H * 0.4, 70 * m, '#ffcf80', 22)}</g>`;
    const Y = yr(k);
    s += `<g data-blk="big"><text x="${W * 0.5}" y="${H * 0.22}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${300 * m}" fill="none" stroke="#e8a838" stroke-width="${9 * m}" stroke-linecap="round" stroke-dasharray="0.1 ${14 * m}" opacity=".95">${esc(Y)}</text><text x="${W * 0.5}" y="${H * 0.22}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${300 * m}" fill="none" stroke="#3f7bff" stroke-width="${6 * m}" stroke-linecap="round" stroke-dasharray="0.1 ${18 * m}" stroke-dashoffset="${7 * m}" opacity=".9">${esc(Y)}</text></g>`;
    const T = String(k.title || 'Año Nuevo');
    s += `<g data-blk="title">${goldGrad('a4g')}<text x="${W * 0.5}" y="${H * 0.655}" text-anchor="middle" font-family="'Great Vibes',Archivo,sans-serif" font-size="${fitW(T, 280 * m, W * 0.9, 400)}" fill="url(#a4g)" filter="url(#r6sh)">${esc(T)}</text></g>`;
    s += `<g data-blk="body"><line x1="${W * 0.1}" y1="${H * 0.725}" x2="${W * 0.24}" y2="${H * 0.725}" stroke="#e8c870" stroke-width="${2 * m}"/><line x1="${W * 0.76}" y1="${H * 0.725}" x2="${W * 0.9}" y2="${H * 0.725}" stroke="#e8c870" stroke-width="${2 * m}"/>${para(k.body || 'En la mejor fiesta y vista al show de **drones y láser ' + Y + '**', W * 0.23, H * 0.705, W * 0.54, H * 0.07, { max: 40 * m, min: 14, weight: 500, fill: '#fff', acc: '#e8c870', accWeight: 800, anchor: 'middle', lh: 1.15, font: "'Playfair Display',serif" }).svg}${txt(String(k.sideText || 'CENA + FIESTA'), W * 0.5, H * 0.835, { size: 44 * m, fam: 'Playfair Display', w: 400, anchor: 'middle', fill: '#e8c870', ls: 2 * m })}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.28}" y="${H * 0.875}" width="${W * 0.44}" height="${H * 0.065}" rx="${16 * m}" fill="#0a1a48" stroke="#e8c870" stroke-width="${3 * m}"/>${txt('RESERVA AHORA  ›', W * 0.5, H * 0.915, { size: 32 * m, fam: 'Playfair Display', w: 600, anchor: 'middle', fill: '#f3e2a8', ls: 5 * m })}${txt(String(k.note || c.brand.phone1 || 'Tu teléfono'), W * 0.5, H * 0.968, { size: 30 * m, w: 500, anchor: 'middle', fill: '#f3e2a8' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 5 · Fiesta con bola disco y año plateado */
export const anDisco = {
  id: 'anDisco', name: 'Año Nuevo · Fiesta con bola disco y año plateado', desc: 'Foto oscura de fiesta, bolas de espejos en las esquinas, «Fiesta de» en cursiva, «AÑO NUEVO» serif y año plateado con bola disco por cero, fecha con letras espaciadas, reservas y logos.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = photoBg(c, W, H, '#1a1020') + `<rect width="${W}" height="${H}" fill="#000" opacity=".4"/>${fade('a5f', W, H, 0.55, 0.75, '#000', 0)}<linearGradient id="a5g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient><rect y="${H * 0.5}" width="${W}" height="${H * 0.5}" fill="url(#a5g)"/>`;
    const ball = (x, y, r) => `<g><pattern id="mb${Math.round(x + y)}" width="${r * 0.16}" height="${r * 0.16}" patternUnits="userSpaceOnUse"><rect width="${r * 0.16}" height="${r * 0.16}" fill="#a9afb8"/><rect width="${r * 0.15}" height="${r * 0.15}" fill="#e8ecf2"/><rect x="${r * 0.08}" y="${r * 0.08}" width="${r * 0.07}" height="${r * 0.07}" fill="#6c7380"/></pattern><circle cx="${x}" cy="${y}" r="${r}" fill="url(#mb${Math.round(x + y)})"/><radialGradient id="mg${Math.round(x + y)}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#mg${Math.round(x + y)})"/></g>`;
    s += `<g data-blk="deco">${ball(0, 0, 200 * m)}${ball(W, 0, 190 * m)}${ball(W * 0.95, H * 0.15, 70 * m)}${ball(0, H * 0.87, 60 * m)}${spark(W * 0.06, H * 0.5, 14 * m)}${spark(W * 0.96, H * 0.88, 16 * m)}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'Fiesta de'), W * 0.4, H * 0.155, { size: 90 * m, fam: 'Great Vibes', w: 400, anchor: 'middle', rot: -6 })}${txt(String(k.title || 'AÑO NUEVO'), W * 0.5, H * 0.23, { size: fitW(k.title || 'AÑO NUEVO', 110 * m, W * 0.62, 600), fam: 'Playfair Display', w: 600, anchor: 'middle' })}</g>`;
    const d = Y.split('');
    const pos = [0.22, 0.4, 0.62, 0.8];
    s += `<linearGradient id="a5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b8bec8"/><stop offset="1" stop-color="#6a7180"/></linearGradient><g data-blk="big">${d.map((ch, i) => i === 1 ? ball(W * 0.45, H * 0.345, 105 * m) : `<text x="${W * pos[i]}" y="${H * 0.43}" text-anchor="middle" font-family="'Playfair Display',serif" font-weight="900" font-size="${300 * m}" fill="url(#a5s)" stroke="#fff" stroke-width="${3 * m}" font-style="italic">${esc(ch)}</text>`).join('')}</g>`;
    s += `<g data-blk="note">${txt(String(k.note || '31 DE DICIEMBRE 7PM - 2AM').split('').join(' ').replace(/ {2,}/g, '   '), W * 0.5, H * 0.51, { size: 24 * m, w: 700, anchor: 'middle' })}</g>`;
    s += `<g data-blk="body">${txt(String(k.sideText || 'reservas:'), W * 0.5, H * 0.755, { size: 80 * m, fam: 'Great Vibes', w: 400, anchor: 'middle', rot: -4 })}${txt(String(c.brand.phone1 || '999 000 000'), W * 0.52, H * 0.79, { size: 46 * m, w: 700, anchor: 'middle' })}</g><g data-blk="logo">${logoImg(c, W * 0.3, H * 0.88, W * 0.4, H * 0.08, 'xMidYMid', '#fff', 40 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 6 · Dígitos 3D dorados sobre verde petróleo */
export const an3D = {
  id: 'an3D', name: 'Año Nuevo · Dígitos 3D dorados sobre verde petróleo', desc: 'Fondo verde azulado con polvo dorado, «FELIZ AÑO NUEVO» con adornos, el año en dígitos 3D dorados con cinta, frase a la derecha y placa de marca blanca.', fonts: ['Anton'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = `<radialGradient id="a6" cx=".35" cy=".45" r=".9"><stop offset="0" stop-color="#0d9a98"/><stop offset=".6" stop-color="#0a5f66"/><stop offset="1" stop-color="#04242e"/></radialGradient><rect width="${W}" height="${H}" fill="url(#a6)"/>`;
    s += `<g data-blk="deco">${Array.from({ length: 70 }, (_, i) => `<circle cx="${(W * (0.55 + ((i * 37) % 45) / 100)).toFixed(0)}" cy="${(H * (0.65 + ((i * 53) % 34) / 100)).toFixed(0)}" r="${(1 + (i % 3)) * m}" fill="#e8b23a" opacity="${0.3 + (i % 5) * 0.12}"/>`).join('')}</g>`;
    s += `<g data-blk="title">${txt('FELIZ', W * 0.34, H * 0.19, { size: 130 * m, fam: 'Anton', w: 400, anchor: 'middle' })}${txt(String(k.title || 'AÑO NUEVO'), W * 0.34, H * 0.29, { size: fitW(k.title || 'AÑO NUEVO', 140 * m, W * 0.34, 400), fam: 'Anton', w: 400, anchor: 'middle', fill: '#e0a640' })}${[0.06, 0.62].map((x, i) => `<path d="M${W * x} ${H * 0.265} q${W * 0.04} ${-H * 0.03} ${W * 0.08} 0 q${-W * 0.04} ${H * 0.02} ${-W * 0.07} ${H * 0.015}Z" fill="#e0a640" transform="${i ? `scale(-1 1) translate(${-W * 1.24} 0)` : ''}"/>`).join('')}</g>`;
    s += goldGrad('a6g') + `<g data-blk="big" filter="url(#r6sh)">${[Y.slice(0, 2), Y.slice(2)].map((t, i) => { const y = H * (0.5 + i * 0.26), x = W * 0.38; return `<text x="${x + 14 * m}" y="${y + 14 * m}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${330 * m}" fill="#7a4a10" letter-spacing="${-14 * m}">${esc(t)}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${330 * m}" fill="url(#a6g)" stroke="#ffe9a0" stroke-width="${3 * m}" letter-spacing="${-14 * m}">${esc(t)}</text>`; }).join('')}<path d="M${W * 0.15} ${H * 0.9} C${W * 0.1} ${H * 0.8} ${W * 0.3} ${H * 0.75} ${W * 0.45} ${H * 0.82} S${W * 0.55} ${H * 0.9} ${W * 0.35} ${H * 0.92}" stroke="#d8b45a" stroke-width="${14 * m}" fill="none" stroke-linecap="round"/></g>`;
    s += `<g data-blk="body">${para(k.body || '“Juntos por un año lleno de éxitos”', W * 0.62, H * 0.52, W * 0.34, H * 0.34, { max: 60 * m, min: 16, weight: 600, fill: '#fff', anchor: 'middle', lh: 1.2 }).svg}</g>`;
    s += `<g data-blk="logo"><path d="M${W * 0.74} ${H * 0.115} Q${W * 0.74} ${H * 0.11} ${W * 0.75} ${H * 0.11} H${W} V${H * 0.18} H${W * 0.75} Q${W * 0.74} ${H * 0.18} ${W * 0.74} ${H * 0.175}Z" fill="#fff" filter="url(#r6sh)"/>${logoImg(c, W * 0.76, H * 0.12, W * 0.22, H * 0.05, 'xMidYMid', '#333', 26 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.06));
  },
};

/* 7 · Año en contorno dorado con línea y destellos */
export const anNeon = {
  id: 'anNeon', name: 'Año Nuevo · Año en contorno dorado con destellos sobre negro', desc: 'Fondo negro con luz ámbar, «HAPPY NEW YEAR» espaciado, año en contorno dorado con línea que lo recorre, destellos y bloque de datos (precios, fecha, direcciones).', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = `<radialGradient id="a7" cx=".5" cy=".4" r=".9"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient><rect width="${W}" height="${H}" fill="url(#a7)"/><rect x="${W * 0.6}" y="${H * 0.7}" width="${W * 0.4}" height="${H * 0.3}" fill="#6a3a08" opacity=".25" filter="url(#nvB24)"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.04, W * 0.4, H * 0.1, 'xMidYMid', '#fff', 54 * m)}</g>`;
    s += `<g data-blk="badge">${goldGrad('a7g')}${txt(String(k.badge || 'HAPPY NEW YEAR'), W * 0.5, H * 0.24, { size: fitW(k.badge || 'HAPPY NEW YEAR', 56 * m, W * 0.6, 800), w: 800, anchor: 'middle', fill: 'url(#a7g)', ls: 12 * m })}</g>`;
    s += `<g data-blk="big" filter="url(#nvB4)" opacity=".6"><text x="${W * 0.5}" y="${H * 0.54}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${400 * m}" fill="none" stroke="#f0b840" stroke-width="${8 * m}">${esc(Y)}</text></g><g data-blk="big"><text x="${W * 0.5}" y="${H * 0.54}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${400 * m}" fill="none" stroke="url(#a7g)" stroke-width="${6 * m}" stroke-linejoin="round">${esc(Y)}</text><line x1="0" y1="${H * 0.54}" x2="${W * 0.14}" y2="${H * 0.54}" stroke="#f0b840" stroke-width="${6 * m}"/><line x1="${W * 0.86}" y1="${H * 0.54}" x2="${W}" y2="${H * 0.54}" stroke="#f0b840" stroke-width="${6 * m}"/></g>`;
    s += `<g data-blk="deco">${[[0.17, 0.3, 24], [0.07, 0.43, 18], [0.93, 0.4, 18], [0.8, 0.5, 14], [0.06, 0.62, 22], [0.95, 0.62, 14], [0.32, 0.33, 12], [0.7, 0.33, 14]].map(([a, b, r]) => spark(W * a, H * b, r * m, '#ffe08a') + halo(W * a, H * b, r * 1.6 * m, '#f0b840', 0.4)).join('')}</g>`;
    s += `<g data-blk="body">${lines(k.body || 'ADULTO: S/ 179 · NIÑO: S/ 79 CENA BUFFET\n· COPA DE CHAMPAÑA · COTILLÓN\n· CORCHO LIBRE Y CHILCANOS').map((l, i) => txt(l, W * 0.5, H * (0.64 + i * 0.037), { size: fitW(l, 34 * m, W * 0.82, 800), w: 800, anchor: 'middle' })).join('')}${txt(String(k.sideText || 'DIC 31 / 10 PM'), W * 0.5, H * 0.79, { size: 50 * m, w: 800, anchor: 'middle', ls: 6 * m })}<line x1="${W * 0.35}" y1="${H * 0.815}" x2="${W * 0.65}" y2="${H * 0.815}" stroke="#e8b23a"/>${lines(k.note || (c.brand.address || 'TU DIRECCIÓN') + '\nTELÉFONO: ' + (c.brand.phone1 || '999 000 000')).map((l, i) => txt(l.toUpperCase(), W * 0.5, H * (0.855 + i * 0.033), { size: fitW(l, 28 * m, W * 0.8, 800), w: 800, anchor: 'middle' })).join('')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 8 · Brindis con velo anaranjado y año en contorno */
export const anBrindis = {
  id: 'anBrindis', name: 'Año Nuevo · Brindis con velo anaranjado y «FELIZ» gigante', desc: 'Tu foto con velo rojizo-anaranjado, guirnalda de luces con cruces, «Les deseamos» pequeño, «FELIZ» enorme blanco, el año en contorno y tu logo abajo.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = photoBg(c, W, H, '#6b3a28') + `<linearGradient id="a8" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a0a08" stop-opacity=".82"/><stop offset=".7" stop-color="#8a3a10" stop-opacity=".7"/><stop offset="1" stop-color="#c47a20" stop-opacity=".6"/></linearGradient><rect width="${W}" height="${H}" fill="url(#a8)"/>`;
    s += `<g data-blk="deco"><path d="M${W * 0.6} 0 Q${W * 0.8} ${H * 0.22} ${W} ${H * 0.2}" stroke="#fff" stroke-width="${2 * m}" fill="none"/>${[[0.66, 0.04], [0.72, 0.1], [0.8, 0.16], [0.9, 0.2], [0.76, 0.2], [0.18, 0.4], [0.74, 0.8], [0.8, 0.84]].map(([a, b], i) => `<text x="${W * a}" y="${H * b}" font-family="Archivo,sans-serif" font-weight="800" font-size="${40 * m}" fill="#fff" text-anchor="middle">${i % 2 ? '×' : '+'}</text>`).join('')}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'Les deseamos'), W * 0.28, H * 0.405, { size: 48 * m, w: 500 })}${txt(String(k.title || 'FELIZ'), W * 0.5, H * 0.6, { size: fitW(k.title || 'FELIZ', 330 * m, W * 0.7, 900), w: 900, anchor: 'middle', ls: -6 * m })}</g>`;
    s += `<g data-blk="big"><text x="${W * 0.5}" y="${H * 0.77}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="${260 * m}" fill="none" stroke="#fff" stroke-width="${4 * m}" stroke-linejoin="round">${esc(Y)}</text></g><g data-blk="logo">${logoImg(c, W * 0.3, H * 0.9, W * 0.4, H * 0.07, 'xMidYMid', '#fff', 50 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 9 · Azul marino con dígitos dorados brillantes */
export const anAzulDorado = {
  id: 'anAzulDorado', name: 'Año Nuevo · Azul marino con dígitos dorados de brillo y adornos', desc: 'Azul marino con ramas oscuras, esfera de nieve, estrellas y copo dorados, «Feliz» en cursiva fina, «AÑO NUEVO» en serif blanco, año dorado con brillo, «les desea» y logo.', fonts: ['Great Vibes'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = `<rect width="${W}" height="${H}" fill="#151d44"/>`;
    s += `<g data-blk="deco" opacity=".9">${fir(-W * 0.02, H * 0.02, 360 * m, 40, '#0f1736', 12)}${fir(-W * 0.02, H * 0.0, 300 * m, 60, '#1b2656', 10)}${fir(W * 1.02, H * 0.78, 340 * m, 190, '#0f1736', 12)}${star5(W * 0.2, H * 0.03, 34 * m, '#e8b23a')}${star5(W * 0.78, H * 0.9, 38 * m, '#e8b23a', 12)}<circle cx="${W * 0.03}" cy="${H * 0.28}" r="${48 * m}" fill="#2a3566" stroke="#8a96c8" stroke-width="${2 * m}"/><g stroke="#e8b23a" stroke-width="${6 * m}" stroke-linecap="round"><path d="M${W * 0.97} ${H * 0.74} l${60 * m} ${-30 * m} M${W * 0.97} ${H * 0.78} l${70 * m} 0 M${W * 0.97} ${H * 0.82} l${60 * m} ${30 * m}"/></g>${[[0.1, 0.42], [0.2, 0.55], [0.9, 0.6], [0.55, 0.14]].map(([a, b]) => `<rect x="${W * a}" y="${H * b}" width="${8 * m}" height="${14 * m}" fill="#e8b23a" transform="rotate(${a * 200} ${W * a} ${H * b})"/>`).join('')}</g>`;
    s += `<g data-blk="title">${txt(String(k.badge || 'Feliz'), W * 0.48, H * 0.2, { size: 150 * m, fam: 'Great Vibes', w: 400, anchor: 'middle', fill: '#e8b23a' })}${txt(String(k.title || 'AÑO NUEVO'), W * 0.5, H * 0.35, { size: fitW(k.title || 'AÑO NUEVO', 120 * m, W * 0.6, 700), fam: 'Playfair Display', w: 700, anchor: 'middle', ls: -2 * m })}</g>`;
    s += goldGrad('a9g') + `<pattern id="a9p" width="${6 * m}" height="${6 * m}" patternUnits="userSpaceOnUse"><rect width="${6 * m}" height="${6 * m}" fill="#c99a2c"/><circle cx="${2 * m}" cy="${2 * m}" r="${1.2 * m}" fill="#ffe9a0"/><circle cx="${5 * m}" cy="${4.5 * m}" r="${1 * m}" fill="#7a5410"/></pattern><g data-blk="big" filter="url(#r6sh)"><text x="${W * 0.5 + 8 * m}" y="${H * 0.63 + 10 * m}" text-anchor="middle" font-family="'Archivo',sans-serif" font-weight="900" font-size="${360 * m}" letter-spacing="${-12 * m}" fill="#6d4608">${esc(Y)}</text><text x="${W * 0.5}" y="${H * 0.63}" text-anchor="middle" font-family="'Archivo',sans-serif" font-weight="900" font-size="${360 * m}" letter-spacing="${-12 * m}" fill="url(#a9p)" stroke="url(#a9g)" stroke-width="${8 * m}">${esc(Y)}</text></g>`;
    s += `<g data-blk="body">${txt(String(k.sideText || 'les desea'), W * 0.5, H * 0.71, { size: 54 * m, w: 400, anchor: 'middle' })}</g><g data-blk="logo">${logoImg(c, W * 0.22, H * 0.74, W * 0.56, H * 0.12, 'xMidYMid', '#fff', 70 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 10 · Viaje de Año Nuevo con íconos incluidos */
const icon = (kind, x, y, s, col = '#fff') => { const o = `transform="translate(${x} ${y}) scale(${s})" fill="${col}" stroke="${col}" stroke-linejoin="round" stroke-linecap="round"`; return ({ plane: `<g ${o}><path d="M0 -26 L6 -8 L28 4 L28 10 L6 4 L4 18 L12 24 L12 28 L0 24 L-12 28 L-12 24 L-4 18 L-6 4 L-28 10 L-28 4 L-6 -8Z" stroke-width="2"/></g>`, car: `<g ${o}><path d="M-24 8 V-4 L-16 -18 H16 L24 -4 V8Z" fill="none" stroke-width="5"/><circle cx="-14" cy="12" r="6"/><circle cx="14" cy="12" r="6"/></g>`, hotel: `<g ${o}><path d="M-14 -22 V22 M14 -22 V22 M-14 0 H14" fill="none" stroke-width="8"/></g>`, cup: `<g ${o}><path d="M-22 0 H22 Q20 20 0 22 Q-20 20 -22 0Z" stroke-width="3"/><path d="M-6 -22 q8 8 0 16 M8 -22 q8 8 0 16" fill="none" stroke-width="3"/></g>`, pin: `<g ${o}><path d="M0 24 C-18 4 -20 -6 -20 -12 A20 20 0 0 1 20 -12 C20 -6 18 4 0 24Z" fill="none" stroke-width="5"/><circle cx="0" cy="-12" r="6"/></g>`, build: `<g ${o}><rect x="-18" y="-24" width="36" height="48" fill="none" stroke-width="4"/><path d="M-10 -14 h6 M4 -14 h6 M-10 -2 h6 M4 -2 h6 M-10 10 h6 M4 10 h6" stroke-width="4"/></g>` })[kind]; };
export const anViaje = {
  id: 'anViaje', name: 'Año Nuevo · Oferta de viaje con foto nocturna e íconos de lo incluido', desc: 'Foto nocturna con fuegos artificiales, etiquetas azul y amarilla de oferta, sello circular, título en caligrafía amarilla con «EN EL PERÚ» enorme y barra azul inferior con seis íconos de lo incluido.', fonts: ['Lobster'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = photoBg(c, W, H, '#0a1a44') + `<linearGradient id="a10" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1a44" stop-opacity=".5"/><stop offset=".5" stop-color="#0a1a44" stop-opacity=".1"/></linearGradient><rect width="${W}" height="${H * 0.8}" fill="url(#a10)"/>`;
    s += `<g data-blk="deco">${burst(W * 0.18, H * 0.3, 120 * m, '#7fe0ff')}${burst(W * 0.9, H * 0.45, 110 * m, '#ff9ac0')}${burst(W * 0.1, H * 0.5, 90 * m, '#ff6a8a')}${burst(W * 0.8, H * 0.2, 100 * m, '#ffe27a')}</g>`;
    s += `<g data-blk="badge"><path d="M0 ${H * 0.02} H${W * 0.22} Q${W * 0.26} ${H * 0.02} ${W * 0.25} ${H * 0.06} V${H * 0.095} H0Z" fill="#1c4fd8"/><path d="M0 ${H * 0.095} H${W * 0.45} L${W * 0.42} ${H * 0.145} H0Z" fill="#f5c518"/>${txt('¡SÚPER', W * 0.03, H * 0.075, { size: 46 * m, w: 900 })}${txt(String(k.sideText || 'OFERTA ESPECIAL!'), W * 0.03, H * 0.133, { size: 40 * m, w: 900, fill: '#12327a' })}<circle cx="${W * 0.89}" cy="${H * 0.1}" r="${W * 0.1}" fill="#1c3a80" stroke="#f5c518" stroke-width="${10 * m}"/>${lines(k.note || 'SALIDAS\nCONFIRMADAS\n' + Y).map((l, i) => txt(l, W * 0.89, H * (0.085 + i * 0.03), { size: fitW(l, 34 * m, W * 0.15, 900), w: 900, anchor: 'middle', fill: i === 1 ? '#f5c518' : '#fff' })).join('')}</g>`;
    const a = String(k.badge || 'Año Nuevo ' + Y);
    s += `<g data-blk="title">${txt(a, W * 0.5, H * 0.27, { size: fitW(a, 130 * m, W * 0.88, 400), fam: 'Lobster', w: 400, anchor: 'middle', fill: '#f5d442', stroke: '#1c2a60', sw: 8 * m })}${txt(String(k.title || 'EN EL PERÚ'), W * 0.5, H * 0.43, { size: fitW(k.title || 'EN EL PERÚ', 200 * m, W * 0.88, 900), w: 900, anchor: 'middle', ls: 2 * m })}</g>`;
    s += `<g data-blk="photo2"><clipPath id="a10c"><rect x="0" y="${H * 0.47}" width="${W}" height="${H * 0.33}"/></clipPath>${c.photos && c.photos[0] ? `<g clip-path="url(#a10c)"><image href="${c.photos[0]}" x="0" y="${H * 0.47}" width="${W}" height="${H * 0.33}" preserveAspectRatio="xMidYMid slice"/></g>` : ''}</g>`;
    const pts = (k.points && k.points.length ? k.points : ['AÉREO|plane', 'TRASLADOS|car', 'ALOJAMIENTO|hotel', 'DESAYUNO|cup', 'VISITAS Y EXCURSIONES|pin', 'USO DE INSTALACIONES|build']).slice(0, 6);
    s += `<g data-blk="points"><rect y="${H * 0.815}" width="${W}" height="${H * 0.16}" fill="#243b78"/><rect x="0" y="${H * 0.815}" width="${8 * m}" height="${H * 0.16}" fill="#f5c518"/><rect x="${W - 8 * m}" y="${H * 0.815}" width="${8 * m}" height="${H * 0.16}" fill="#f5c518"/>${pts.map((p, i) => { const [t, ic] = p.split('|'), w = W / 6.4, x = W * 0.04 + i * (w + 8 * m); return `<rect x="${x}" y="${H * 0.835}" width="${w}" height="${H * 0.12}" rx="${14 * m}" fill="none" stroke="#fff" stroke-width="${3 * m}"/>${icon(ic || ['plane', 'car', 'hotel', 'cup', 'pin', 'build'][i], x + w / 2, H * 0.875, 1.5 * m)}${lines(t.replace(/ (Y|DE) /, '\n$1 ')).slice(0, 2).map((l, j) => txt(l, x + w / 2, H * (0.925 + j * 0.017), { size: fitW(l, 18 * m, w * 0.9, 800), w: 800, anchor: 'middle' })).join('')}`; }).join('')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 11 · Cyber / descuento sobre foto */
export const anCyber = {
  id: 'anCyber', name: 'Año Nuevo · Oferta «Cyber» con porcentaje grande sobre foto', desc: 'Foto con velo oscuro, logo arriba, «EXTENDEMOS EL» y «CYBER» dorado con fuegos, cápsula contorneada con «AÑO NUEVO», fechas y «HASTA 50 % DCTO.» enorme en cápsula.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    const Y = yr(k);
    let s = photoBg(c, W, H, '#5a6a8a') + `<linearGradient id="a11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".45" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient><rect width="${W}" height="${H}" fill="url(#a11)"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.3, H * 0.03, W * 0.4, H * 0.1, 'xMidYMid', '#fff', 56 * m)}</g>`;
    s += goldGrad('a11g') + `<g data-blk="title">${txt(String(k.badge || 'EXTENDEMOS EL'), W * 0.5, H * 0.345, { size: 46 * m, w: 400, anchor: 'middle', ls: 1 * m })}${txt(String(k.title || 'CYBER'), W * 0.5, H * 0.43, { size: fitW(k.title || 'CYBER', 130 * m, W * 0.5, 900), w: 900, anchor: 'middle', fill: 'url(#a11g)', ls: 4 * m })}</g><g data-blk="deco" stroke="#fff" fill="none" stroke-width="${2 * m}" opacity=".9">${[-1, 1].map((d) => `<path d="M${W * (0.5 + d * 0.29)} ${H * 0.41} q${d * 40 * m} ${-40 * m} ${d * 70 * m} ${-50 * m} M${W * (0.5 + d * 0.29)} ${H * 0.41} q${d * 55 * m} ${-15 * m} ${d * 80 * m} ${-20 * m} M${W * (0.5 + d * 0.29)} ${H * 0.41} q${d * 40 * m} ${20 * m} ${d * 60 * m} ${15 * m}"/>`).join('')}</g>`;
    s += `<g data-blk="note"><rect x="${W * 0.3}" y="${H * 0.45}" width="${W * 0.4}" height="${H * 0.05}" rx="${H * 0.025}" fill="none" stroke="#fff" stroke-width="${3 * m}"/>${txt(String(k.sideText || 'AÑO NUEVO'), W * 0.45, H * 0.485, { size: 40 * m, w: 800, anchor: 'middle' })}${txt(Y, W * 0.62, H * 0.485, { size: 40 * m, w: 800, anchor: 'middle', fill: '#f5c518' })}${txt(String(k.note || 'DEL 06 AL 10 NOVIEMBRE'), W * 0.5, H * 0.535, { size: 30 * m, w: 700, anchor: 'middle' })}</g>`;
    s += `<g data-blk="big">${txt('HASTA', W * 0.5, H * 0.63, { size: 58 * m, w: 800, anchor: 'middle' })}<rect x="${W * 0.22}" y="${H * 0.64}" width="${W * 0.56}" height="${H * 0.19}" rx="${H * 0.09}" fill="#000" fill-opacity=".25" stroke="#fff" stroke-width="${3 * m}"/>${txt(String(k.big || '50%'), W * 0.45, H * 0.775, { size: fitW(k.big || '50%', 250 * m, W * 0.42, 900), w: 900, anchor: 'middle', ls: -6 * m })}${txt('DCTO.', W * 0.69, H * 0.77, { size: 46 * m, w: 800, anchor: 'middle' })}${txt(String(k.body || '+5% ADICIONAL PARA SOCIOS'), W * 0.5, H * 0.865, { size: 24 * m, w: 700, anchor: 'middle' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 12 · Año Nuevo Chino: dragón dorado sobre rojo con nubes */
const cloud = (x, y, s, fill, stroke) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" stroke="${stroke}" stroke-width="3"><path d="M-80 20 C-100 20 -100 -10 -78 -10 C-76 -34 -44 -40 -34 -20 C-22 -44 14 -40 18 -14 C40 -24 62 -6 52 14 C70 14 76 34 56 36 H-70 C-92 36 -96 20 -80 20Z"/><path d="M-30 6 a14 14 0 1 1 14 14 M20 2 a12 12 0 1 1 12 12" fill="none"/></g>`;
const lattice = (m, col = '#a50a0a') => `<pattern id="lat" width="${60 * m}" height="${60 * m}" patternUnits="userSpaceOnUse"><path d="M0 ${10 * m} h${50 * m} v${40 * m} h${-30 * m} v${-20 * m} h${10 * m}" fill="none" stroke="${col}" stroke-width="${3 * m}" opacity=".5"/></pattern>`;
const lantern = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="-120" x2="0" y2="-40" stroke="#d9a53a" stroke-width="3"/><rect x="-14" y="-44" width="28" height="10" fill="#d9a53a"/><ellipse cx="0" cy="0" rx="52" ry="62" fill="#c8101c" stroke="#e8b23a" stroke-width="2"/>${[-30, -14, 0, 14, 30].map((dx) => `<path d="M${dx} -58 Q${dx * 1.4} 0 ${dx} 58" stroke="#e8453a" stroke-width="2" fill="none" opacity=".8"/>`).join('')}<rect x="-14" y="58" width="28" height="10" fill="#d9a53a"/><g stroke="#d9a53a" stroke-width="2">${[-10, -4, 2, 8].map((dx) => `<line x1="${dx}" y1="68" x2="${dx}" y2="100"/>`).join('')}</g></g>`;
export const anChino = {
  id: 'anChino', name: 'Año Nuevo Chino · Dragón dorado sobre rojo con nubes y farol', desc: 'Fondo rojo con greca, nubes grandes, farol colgante, «FELIZ AÑO NUEVO CHINO» en dorado con adornos, año del animal en blanco y un dragón dorado enroscado (ilustración simplificada).', fonts: ['Anton'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="a12" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3020f"/><stop offset="1" stop-color="#7d0508"/></linearGradient><rect width="${W}" height="${H}" fill="url(#a12)"/>${lattice(m)}<rect width="${W}" height="${H}" fill="url(#lat)"/>`;
    s += `<g data-blk="deco">${cloud(W * 0.1, H * 0.22, 3.2 * m, '#d60f1c', '#8a0408')}${cloud(W * 0.08, H * 0.7, 3.6 * m, '#d60f1c', '#8a0408')}${cloud(W * 0.5, H * 0.88, 3.0 * m, '#d60f1c', '#8a0408')}${cloud(W * 0.9, H * 0.55, 0.9 * m, 'none', '#f0a830')}${lantern(W * 0.92, H * 0.15, 0.7 * m)}</g>`;
    s += goldGrad('a12g') + `<g data-blk="title">${txt('FELIZ', W * 0.7, H * 0.19, { size: 100 * m, fam: 'Anton', w: 400, anchor: 'middle', fill: 'url(#a12g)' })}${txt('AÑO NUEVO', W * 0.7, H * 0.29, { size: 100 * m, fam: 'Anton', w: 400, anchor: 'middle', fill: 'url(#a12g)' })}${txt(String(k.title || 'CHINO'), W * 0.66, H * 0.39, { size: 100 * m, fam: 'Anton', w: 400, anchor: 'middle', fill: 'url(#a12g)' })}${txt(String(k.big || new Date().getFullYear() + 1), W * 0.88, H * 0.39, { size: 100 * m, fam: 'Anton', w: 400, anchor: 'middle' })}${txt(String(k.badge || 'AÑO DEL ' + 'ANIMAL'), W * 0.72, H * 0.47, { size: 54 * m, fam: 'Anton', w: 400, anchor: 'middle' })}</g>`;
    const dr = `M${W * 0.2} ${H * 0.55} C${W * 0.15} ${H * 0.45} ${W * 0.3} ${H * 0.4} ${W * 0.5} ${H * 0.46} C${W * 0.7} ${H * 0.52} ${W * 0.55} ${H * 0.6} ${W * 0.3} ${H * 0.62} C${W * 0.1} ${H * 0.65} ${W * 0.2} ${H * 0.82} ${W * 0.45} ${H * 0.8} C${W * 0.7} ${H * 0.78} ${W * 0.7} ${H * 0.66} ${W * 0.62} ${H * 0.7}`;
    s += `<g data-blk="photo" filter="url(#r6sh)"><path d="${dr}" stroke="#d17a10" stroke-width="${82 * m}" fill="none" stroke-linecap="round"/><path d="${dr}" stroke="#f6b81e" stroke-width="${70 * m}" fill="none" stroke-linecap="round"/><path d="${dr}" stroke="#d92a10" stroke-width="${70 * m}" fill="none" stroke-linecap="round" stroke-dasharray="${2 * m} ${22 * m}" opacity=".6"/><g transform="translate(${W * 0.62} ${H * 0.7})"><path d="M0 -30 L${60 * m} -50 L${80 * m} -10 L${50 * m} 30 L${-20 * m} 20Z" fill="#f6b81e" stroke="#d92a10" stroke-width="${3 * m}"/><circle cx="${40 * m}" cy="${-12 * m}" r="${6 * m}" fill="#7a0a08"/><path d="M${60 * m} -50 q${30 * m} ${-30 * m} ${70 * m} ${-20 * m}" stroke="#f6b81e" stroke-width="${5 * m}" fill="none"/></g></g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.7, H * 0.9, W * 0.26, H * 0.07, 'xMaxYMid', '#fff', 36 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 13 · Año Nuevo Chino: farol, abanicos y texto */
export const anChino2 = {
  id: 'anChino2', name: 'Año Nuevo Chino · Farol, nubes y abanicos con texto blanco', desc: 'Rojo con greca y columna de celosía, nubes doradas, farol de papel, abanicos y flores abajo, «FELIZ AÑO NUEVO» blanco con «chino» dorado, mensaje en cursiva y logo.', fonts: ['Lilita One'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="a13" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4040f"/><stop offset="1" stop-color="#8a0408"/></linearGradient><rect width="${W}" height="${H}" fill="url(#a13)"/>${lattice(m)}<rect width="${W}" height="${H}" fill="url(#lat)"/><rect x="${W * 0.06}" width="${W * 0.2}" height="${H}" fill="#e63a12" opacity=".8"/>`;
    s += `<g data-blk="deco">${cloud(W * 0.14, H * 0.1, 2.6 * m, '#fbe08a', '#e8a838')}${cloud(W * 0.24, H * 0.2, 1.4 * m, '#c8101c', '#e8a838')}<g transform="translate(${W * 0.0} ${H * 0.28})"><rect x="0" y="0" width="${W * 0.15}" height="${H * 0.28}" fill="#d52a10"/>${Array.from({ length: 12 }, (_, i) => `<rect x="0" y="${i * H * 0.023}" width="${W * 0.15}" height="${3 * m}" fill="#ff6a30" opacity=".6"/>`).join('')}</g>${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${W * 0.18} ${H * 0.9}) rotate(${-90 + i * 28})"><path d="M0 0 L${-24 * m} ${-300 * m} Q0 ${-320 * m} ${24 * m} ${-300 * m}Z" fill="${i % 2 ? '#e63a2a' : '#c8101c'}" stroke="#f0a830" stroke-width="${2 * m}"/></g>`).join('')}<circle cx="${W * 0.2}" cy="${H * 0.97}" r="${10 * m}" fill="#f0a830"/>${[[0.34, 0.6, 40], [0.5, 0.93, 56]].map(([a, b, r]) => Array.from({ length: 8 }, (_, i) => `<ellipse cx="${W * a}" cy="${H * b - r * m}" rx="${r * 0.35 * m}" ry="${r * 0.6 * m}" fill="#e63a2a" stroke="#f0a830" stroke-width="${2 * m}" transform="rotate(${i * 45} ${W * a} ${H * b})"/>`).join('') + `<circle cx="${W * a}" cy="${H * b}" r="${r * 0.3 * m}" fill="#f6b81e"/>`).join('')}</g>`;
    s += `<g data-blk="title">${txt('FELIZ', W * 0.38, H * 0.21, { size: 100 * m, w: 900 })}${txt(String(k.badge || 'AÑO NUEVO'), W * 0.38, H * 0.31, { size: fitW(k.badge || 'AÑO NUEVO', 100 * m, W * 0.5, 900), w: 900 })}${txt(String(k.title || 'chino'), W * 0.38, H * 0.415, { size: 140 * m, fam: 'Lilita One', w: 400, fill: '#f8d870', stroke: '#e8a020', sw: 4 * m })}</g>`;
    s += `<g data-blk="body">${para(k.body || 'En este ciclo lunar, renovamos nuestro compromiso con el cuidado de la tierra, aspirando a un futuro en armonía y equilibrio entre nuestras culturas.', W * 0.38, H * 0.62, W * 0.55, H * 0.2, { max: 34 * m, min: 12, weight: 400, fill: '#fff', anchor: 'start', lh: 1.25 }).svg}</g><g data-blk="logo">${logoImg(c, W * 0.62, H * 0.92, W * 0.34, H * 0.06, 'xMaxYMid', '#fff', 40 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};
