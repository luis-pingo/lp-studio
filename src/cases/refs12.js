// Black Friday · 9 plantillas por estilo de las referencias (rayos, PC armada, diagonal dorada, rojo gamer, naranja, azul, cinta amarilla, consola, mosaico de moda).
// El producto va siempre en un espacio de foto (idealmente PNG sin fondo): no se dibuja ningún producto.
import { doc } from '../engine/svg.js';
import { FX2, para, esc, socials } from './refs6.js';
import { img } from './refs8.js';
import { txt, fitW, lines, logoImg, grain, halo } from './navidad.js';

const pick = (c, i) => { const a = [c.photo, ...(c.photos || [])].filter(Boolean); return a.length ? a[i % a.length] : ''; };
/** Producto: imagen completa sin recortar (PNG sin fondo) o marcador punteado. */
const prod = (c, i, x, y, w, h, label = 'Foto del producto (PNG sin fondo)', col = '#fff') => { const src = pick(c, i); return src ? `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" filter="url(#r6sh)"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${col}" fill-opacity=".07" stroke="${col}" stroke-opacity=".5" stroke-width="3" stroke-dasharray="14 10"/>${txt(label, x + w / 2, y + h / 2, { size: Math.min(w, h) * 0.06, w: 700, anchor: 'middle', fill: col, op: 0.75 })}`; };
const rays = (W, H, cx, cy, col, n = 18, op = 0.14) => { let s = ''; for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / n / 2, R = Math.max(W, H) * 1.5; s += `<path d="M${cx} ${cy} L${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)}Z" fill="${col}" opacity="${op}"/>`; } return s; };
const price = (big, dec) => ({ big: String(big || 'S/ 999'), dec: dec || '' });

/* 1 · Rayos grises con brochazo y sello «Black Friday» */
export const bfRayos = {
  id: 'bfRayos', name: 'Black Friday · Producto sobre rayos con brochazo y sello', desc: 'Fondo negro con rayos de luz, título del producto con barra verde, marca arriba a la derecha, producto central, brochazo blanco, sello de marca abajo a la izquierda y «BLACK Friday» abajo a la derecha.', fonts: ['Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<radialGradient id="b1" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#050505"/></radialGradient><rect width="${W}" height="${H}" fill="url(#b1)"/>${rays(W, H, W * 0.5, H * 0.45, '#fff', 24, 0.07)}`;
    s += `<path d="M0 ${H * 0.72} C${W * 0.2} ${H * 0.66} ${W * 0.4} ${H * 0.8} ${W * 0.6} ${H * 0.74} C${W * 0.8} ${H * 0.68} ${W * 0.9} ${H * 0.72} ${W} ${H * 0.7} V${H} H0Z" fill="#ececec"/><path d="M0 ${H * 0.74} C${W * 0.25} ${H * 0.7} ${W * 0.5} ${H * 0.82} ${W} ${H * 0.72}" stroke="#fff" stroke-width="${22 * m}" fill="none" opacity=".9" stroke-linecap="round"/><path d="M0 ${H * 0.77} C${W * 0.25} ${H * 0.73} ${W * 0.5} ${H * 0.86} ${W} ${H * 0.76}" stroke="#bbb" stroke-width="${10 * m}" fill="none" opacity=".8"/>`;
    s += `<g data-blk="title"><rect x="${W * 0.055}" y="${H * 0.055}" width="${W * 0.025}" height="${H * 0.085}" fill="#4cff1a"/>${lines(k.title || 'PRODUCTO NOMBRE\nMODELO OC').map((l, i) => txt(l.toUpperCase(), W * 0.095, H * (0.092 + i * 0.047), { size: fitW(l, 50 * m, W * 0.46, 700), w: 700 })).join('')}</g><g data-blk="logo">${logoImg(c, W * 0.6, H * 0.04, W * 0.36, H * 0.1, 'xMaxYMid', '#fff', 54 * m)}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.07, H * 0.2, W * 0.86, H * 0.55)}</g>`;
    s += `<g data-blk="badge"><rect x="${W * 0.06}" y="${H * 0.865}" width="${W * 0.34}" height="${H * 0.1}" fill="#000"/><rect x="${W * 0.06}" y="${H * 0.865}" width="${W * 0.1}" height="${H * 0.1}" fill="#2dbe3c"/>${txt(String(k.badge || 'MARCA'), W * 0.28, H * 0.93, { size: fitW(k.badge || 'MARCA', 44 * m, W * 0.2, 800), w: 800, anchor: 'middle' })}</g><g data-blk="big">${txt('BLACK', W * 0.74, H * 0.915, { size: 120 * m, w: 900, anchor: 'middle', fill: '#111', ls: -4 * m })}${txt('Friday', W * 0.74, H * 0.965, { size: 100 * m, fam: 'Dancing Script', w: 700, anchor: 'middle', fill: '#c5162e', rot: -4 })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 2 · PC armada con lista de componentes, precio y producto recomendado */
export const bfPC = {
  id: 'bfPC', name: 'Black Friday · PC armada con componentes, precio y recomendado', desc: 'Fondo oscuro, logo arriba, título en caja azul inclinada, subtítulo, columna de componentes con píldoras de borde degradado, producto grande, bloque de precio rosa-violeta con sello «OFERTA BLACK», recomendado y barra de redes.', fonts: ['Anton'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#121214"/><rect x="0" y="${H * 0.155}" width="${W * 0.12}" height="${H * 0.52}" rx="${30 * m}" fill="#1019c8"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.04, H * 0.05, W * 0.3, H * 0.09, 'xMinYMid', '#fff', 50 * m)}</g>`;
    s += `<g data-blk="title"><rect x="${W * 0.42}" y="${H * 0.045}" width="${W * 0.52}" height="${H * 0.12}" rx="${22 * m}" fill="#1019c8" stroke="#3a46ff" stroke-width="${5 * m}"/>${txt(String(k.title || 'PC GAMER'), W * 0.68, H * 0.125, { size: fitW(k.title || 'PC GAMER', 100 * m, W * 0.46, 900), w: 900, anchor: 'middle', it: true })}${txt(String(k.badge || 'RYZEN 5 5500 - GTX 1650 4GB'), W * 0.68, H * 0.18, { size: fitW(k.badge || 'RYZEN 5 5500 - GTX 1650 4GB', 40 * m, W * 0.52, 900), w: 900, anchor: 'middle' })}</g>`;
    const pts = (k.points && k.points.length ? k.points : ['RYZEN 5 5500', 'Placa B550M', 'RAM 16GB DDR4 3600', 'SSD 500GB M.2', 'GTX 1650 4GB', 'Fuente 650W 80 Plus', 'Case Gamer RGB']).slice(0, 7);
    s += `<g data-blk="points">${pts.map((p, i) => { const y = H * (0.19 + i * 0.075); return `<linearGradient id="b2g${i}" x1="0" x2="1"><stop offset="0" stop-color="#ff2fb3"/><stop offset="1" stop-color="#6a2fff"/></linearGradient><rect x="${W * 0.055}" y="${y}" width="${W * 0.3}" height="${H * 0.058}" rx="${H * 0.029}" fill="#16161a" stroke="url(#b2g${i})" stroke-width="${3 * m}"/><rect x="${W * 0.07}" y="${y + H * 0.014}" width="${W * 0.04}" height="${H * 0.03}" rx="${4 * m}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="${2 * m}"/>${txt(p, W * 0.125, y + H * 0.038, { size: fitW(p, 28 * m, W * 0.22, 800), w: 800 })}`; }).join('')}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.38, H * 0.22, W * 0.58, H * 0.5)}</g>`;
    const pr = price(k.big, k.note);
    s += `<linearGradient id="b2p" x1="0" x2="1"><stop offset="0" stop-color="#ff2f9e"/><stop offset="1" stop-color="#6a2fff"/></linearGradient><g data-blk="big"><rect x="${W * 0.065}" y="${H * 0.745}" width="${W * 0.42}" height="${H * 0.15}" rx="${30 * m}" fill="url(#b2p)"/>${txt(pr.big, W * 0.27, H * 0.83, { size: fitW(pr.big, 120 * m, W * 0.34, 800), w: 800, anchor: 'middle' })}${txt(String(k.sideText || 'precio $ 559.68'), W * 0.27, H * 0.875, { size: fitW(k.sideText || 'precio $ 559.68', 40 * m, W * 0.3, 700), w: 700, anchor: 'middle' })}<circle cx="${W * 0.1}" cy="${H * 0.745}" r="${W * 0.05}" fill="#1019c8"/>${txt('OFERTA', W * 0.1, H * 0.74, { size: 22 * m, w: 900, anchor: 'middle', rot: -22 })}${txt('BLACK', W * 0.1, H * 0.758, { size: 22 * m, w: 900, anchor: 'middle', rot: -22 })}</g>`;
    s += `<g data-blk="body"><rect x="${W * 0.5}" y="${H * 0.78}" width="${W * 0.44}" height="${H * 0.075}" rx="${14 * m}" fill="#c5159a"/>${para(k.body || 'Producto recomendado: kit gaming teclado + mouse', W * 0.52, H * 0.785, W * 0.4, H * 0.065, { max: 28 * m, min: 12, weight: 700, fill: '#fff', anchor: 'start', lh: 1.1 }).svg}</g>`;
    s += `<g data-blk="footer"><rect x="${W * 0.055}" y="${H * 0.92}" width="${W * 0.89}" height="${H * 0.05}" rx="${14 * m}" fill="none" stroke="#ff6ad8" stroke-width="${3 * m}"/>${txt(String(k.note2 || c.brand.name || 'www.tunegocio.com'), W * 0.09, H * 0.9535, { size: 30 * m, w: 700 })}${socials(W * 0.55, H * 0.945, 14 * m, '#fff', '#121214')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 3 · Diagonal negro-dorado con oferta en caja */
export const bfDiagonal = {
  id: 'bfDiagonal', name: 'Black Friday · Diagonal negro y dorado con caja de oferta', desc: 'Fondo dividido en diagonal negro y dorado con confeti, «BLACK FRIDAY» enorme y «en tu marca» en cursiva, producto central, marca arriba a la derecha, nombre dorado abajo, tres datos y caja negra de oferta con precio y buscador.', fonts: ['Dancing Script'],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="b3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8a010"/><stop offset="1" stop-color="#a85a08"/></linearGradient><rect width="${W}" height="${H}" fill="#101010"/><path d="M${W * 0.55} 0 L${W} 0 V${H} H${W * 0.2} Z" fill="url(#b3)"/><path d="M${W * 0.5} ${H * 0.2} L${W * 0.78} ${H * 0.45} L${W * 0.3} ${H * 0.68}Z" fill="#101010" opacity=".5"/>`;
    s += `<g data-blk="title">${txt('BLACK', W * 0.06, H * 0.19, { size: 190 * m, w: 900, ls: -8 * m, rot: -6 })}${txt('FRIDAY', W * 0.06, H * 0.31, { size: 190 * m, w: 900, ls: -8 * m, rot: -6 })}${txt('en ' + String(k.badge || c.brand.name || 'tu marca'), W * 0.26, H * 0.36, { size: 70 * m, fam: 'Dancing Script', w: 700, rot: -6 })}</g><g data-blk="logo">${logoImg(c, W * 0.72, H * 0.06, W * 0.24, H * 0.08, 'xMaxYMid', '#fff', 40 * m)}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.27, H * 0.3, W * 0.5, H * 0.42)}${pick(c, 1) ? `<image href="${pick(c, 1)}" x="${W * 0.72}" y="${H * 0.16}" width="${W * 0.22}" height="${H * 0.14}" preserveAspectRatio="xMidYMid meet"/>` : ''}</g>`;
    s += `<g data-blk="body">${txt(String(k.title || 'NOMBRE DEL PRODUCTO'), W * 0.06, H * 0.8, { size: fitW(k.title || 'NOMBRE DEL PRODUCTO', 80 * m, W * 0.5, 900), w: 900, fill: '#e8a010' })}${txt(String(k.sideText || 'CASE GAMER'), W * 0.06, H * 0.86, { size: 56 * m, w: 900 })}${(k.points && k.points.length ? k.points : ['SOPORTA|9 FANS', 'M-ATX|M-ITX', 'INCLUYE|3 FANS']).slice(0, 3).map((p, i) => p.split('|').map((l, j) => txt(l, W * (0.12 + i * 0.17), H * (0.915 + j * 0.028), { size: 26 * m, w: 500, anchor: 'middle' })).join('')).join('')}</g>`;
    const pr = price(k.big, k.note);
    s += `<g data-blk="big">${txt('OFERTA', W * 0.8, H * 0.715, { size: 84 * m, w: 900, anchor: 'middle', stroke: '#000', sw: 8 * m })}<rect x="${W * 0.66}" y="${H * 0.725}" width="${W * 0.32}" height="${H * 0.2}" rx="${30 * m}" fill="#000"/>${txt(pr.big, W * 0.8, H * 0.835, { size: fitW(pr.big, 110 * m, W * 0.28, 900), w: 900, anchor: 'middle' })}${txt(String(k.body || 'DÓLARES $ 57.50'), W * 0.8, H * 0.89, { size: fitW(k.body || 'DÓLARES $ 57.50', 34 * m, W * 0.28, 800), w: 800, anchor: 'middle', fill: '#e8a010' })}<rect x="${W * 0.64}" y="${H * 0.955}" width="${W * 0.32}" height="${H * 0.035}" rx="${8 * m}" fill="none" stroke="#fff" stroke-width="${2 * m}"/>${txt(String(k.note2 || 'WWW.TUNEGOCIO.COM'), W * 0.78, H * 0.98, { size: 22 * m, w: 600, anchor: 'middle' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 4 · Línea gamer en rojo con precio antes/ahora */
export const bfRojo = {
  id: 'bfRojo', name: 'Black Friday · Línea gamer roja con precios antes/ahora y especificaciones', desc: 'Negro y rojo con destellos, «BLACK FRIDAY» enorme, línea de descuentos definitivos, etiqueta «LÍNEA GAMER», producto central, caja roja de datos, precio tachado y actual, sello de ahorro, seis especificaciones y botón «Desliza para ver más».', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#070707"/><path d="M0 ${H * 0.1} L${W * 0.2} ${H * 0.4} L0 ${H * 0.7}Z" fill="#c80000" opacity=".5"/><path d="M${W} ${H * 0.05} L${W * 0.8} ${H * 0.4} L${W} ${H * 0.75}Z" fill="#c80000" opacity=".45"/><radialGradient id="b4" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#d00" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#b4)"/>`;
    s += `<g data-blk="title">${txt('BLACK', W * 0.5, H * 0.125, { size: 190 * m, w: 900, anchor: 'middle', ls: -4 * m })}${txt('FRIDAY', W * 0.5, H * 0.235, { size: 190 * m, w: 900, anchor: 'middle', fill: '#ff1f1f', stroke: '#fff', sw: 3 * m, ls: -4 * m })}${txt(String(k.badge || 'LLEGARON LOS DESCUENTOS DEFINITIVOS'), W * 0.5, H * 0.275, { size: fitW(k.badge || 'LLEGARON LOS DESCUENTOS DEFINITIVOS', 30 * m, W * 0.62, 700), w: 700, anchor: 'middle', ls: 8 * m })}<line x1="${W * 0.04}" y1="${H * 0.268}" x2="${W * 0.16}" y2="${H * 0.268}" stroke="#ff1f1f" stroke-width="${3 * m}"/><line x1="${W * 0.84}" y1="${H * 0.268}" x2="${W * 0.96}" y2="${H * 0.268}" stroke="#ff1f1f" stroke-width="${3 * m}"/><path d="M${W * 0.33} ${H * 0.3} H${W * 0.67} L${W * 0.64} ${H * 0.345} H${W * 0.36}Z" fill="#000" stroke="#ff1f1f" stroke-width="${4 * m}"/>${txt('LÍNEA', W * 0.43, H * 0.335, { size: 40 * m, w: 900, anchor: 'middle', it: true })}${txt(String(k.sideText || 'GAMER'), W * 0.57, H * 0.335, { size: 40 * m, w: 900, anchor: 'middle', fill: '#ff1f1f', it: true })}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.28, H * 0.34, W * 0.46, H * 0.36)}</g>`;
    const t = lines(k.title || 'MODELO\nPRODUCTO');
    s += `<g data-blk="body">${t.map((l, i) => txt(l, W * 0.05, H * (0.4 + i * 0.045), { size: fitW(l, 54 * m, W * 0.24, 900), w: 900 })).join('')}<rect x="${W * 0.05}" y="${H * 0.49}" width="${W * 0.2}" height="${3 * m}" fill="#ff1f1f"/><rect x="${W * 0.72}" y="${H * 0.33}" width="${W * 0.23}" height="${H * 0.12}" rx="${12 * m}" fill="#d41a1a"/>${para(k.body || '15,6” - FHD IPS - 144HZ 1920 X 1080', W * 0.735, H * 0.335, W * 0.2, H * 0.11, { max: 32 * m, min: 12, weight: 800, fill: '#fff', anchor: 'start', lh: 1.1 }).svg}</g>`;
    const pr = price(k.big, k.note);
    s += `<g data-blk="big">${txt('Antes:', W * 0.05, H * 0.575, { size: 26 * m, w: 500 })}${txt(String(k.note2 || '$3.049.000'), W * 0.05, H * 0.605, { size: 40 * m, w: 700 })}<line x1="${W * 0.05}" y1="${H * 0.596}" x2="${W * 0.22}" y2="${H * 0.596}" stroke="#ff1f1f" stroke-width="${4 * m}"/><rect x="${W * 0.05}" y="${H * 0.63}" width="${W * 0.17}" height="${H * 0.04}" rx="${8 * m}" fill="#d41a1a"/>${txt('Ahora:', W * 0.06, H * 0.658, { size: 30 * m, w: 800 })}${txt(pr.big, W * 0.05, H * 0.72, { size: fitW(pr.big, 100 * m, W * 0.5, 900), w: 900 })}<circle cx="${W * 0.89}" cy="${H * 0.7}" r="${W * 0.09}" fill="#000" stroke="#ff1f1f" stroke-width="${6 * m}"/>${txt('AHORRA', W * 0.89, H * 0.665, { size: 30 * m, w: 800, anchor: 'middle' })}${txt(String(k.sideText2 || '18%'), W * 0.89, H * 0.725, { size: 90 * m, w: 900, anchor: 'middle', fill: '#ff1f1f', stroke: '#fff', sw: 2 * m })}</g>`;
    const pts = (k.points && k.points.length ? k.points : ['15,6” FHD|1920x1080', '512GB|SSD', '8GB|DDR5', 'RTX 3050|6GB GDDR6', 'RYZEN 7|7445HS', 'Windows 11|']).slice(0, 6);
    s += `<g data-blk="points">${pts.map((p, i) => { const [a, b] = p.split('|'), x = W * (0.09 + i * 0.165); return txt(a, x, H * 0.83, { size: fitW(a, 28 * m, W * 0.15, 800), w: 800, anchor: 'middle' }) + txt(b || '', x, H * 0.855, { size: 22 * m, w: 400, anchor: 'middle' }) + (i ? `<line x1="${x - W * 0.082}" y1="${H * 0.77}" x2="${x - W * 0.082}" y2="${H * 0.87}" stroke="#444"/>` : ''); }).join('')}<rect x="${W * 0.06}" y="${H * 0.9}" width="${W * 0.88}" height="${H * 0.065}" rx="${H * 0.0325}" fill="none" stroke="#ff1f1f" stroke-width="${4 * m}"/><circle cx="${W * 0.89}" cy="${H * 0.9325}" r="${H * 0.0325}" fill="#d41a1a"/>${txt('DESLIZA PARA VER MÁS', W * 0.46, H * 0.943, { size: 34 * m, w: 900, anchor: 'middle' })}${txt('›', W * 0.89, H * 0.945, { size: 50 * m, w: 900, anchor: 'middle' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 5 · Naranja con rayos y mascota */
export const bfNaranja = {
  id: 'bfNaranja', name: 'Black Friday · Rayos naranja con anillo luminoso y productos alrededor', desc: 'Negro con rayos naranja, marca arriba, «BLACK FRIDAY» cursiva enorme alrededor de un anillo luminoso con tu imagen central, sello verde de fechas, productos en las esquinas y oferta abajo.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#050505"/>${rays(W, H, W * 0.5, H * 0.5, '#ff6a00', 20, 0.28)}<radialGradient id="b5" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a1a" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#b5)"/>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.35, H * 0.07, W * 0.3, H * 0.07, 'xMidYMid', '#fff', 50 * m)}</g><g data-blk="deco"><ellipse cx="${W * 0.5}" cy="${H * 0.52}" rx="${W * 0.27}" ry="${W * 0.27}" fill="none" stroke="#ff8a1a" stroke-width="${22 * m}" opacity=".95" filter="url(#nvB4)"/><ellipse cx="${W * 0.5}" cy="${H * 0.52}" rx="${W * 0.27}" ry="${W * 0.27}" fill="none" stroke="#ffd27a" stroke-width="${8 * m}"/></g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.3, H * 0.3, W * 0.4, H * 0.45, 'Tu imagen central')}${pick(c, 1) ? `<image href="${pick(c, 1)}" x="${W * 0.03}" y="${H * 0.38}" width="${W * 0.22}" height="${H * 0.18}" preserveAspectRatio="xMidYMid meet"/>` : ''}${pick(c, 2) ? `<image href="${pick(c, 2)}" x="${W * 0.78}" y="${H * 0.38}" width="${W * 0.2}" height="${H * 0.22}" preserveAspectRatio="xMidYMid meet"/>` : ''}${pick(c, 3) ? `<image href="${pick(c, 3)}" x="${W * 0.03}" y="${H * 0.66}" width="${W * 0.26}" height="${H * 0.18}" preserveAspectRatio="xMidYMid meet"/>` : ''}</g>`;
    s += `<g data-blk="title" filter="url(#r6sh)">${txt('BLACK', W * 0.5, H * 0.4, { size: 200 * m, w: 900, anchor: 'middle', it: true, ls: -8 * m, rot: -4 })}${txt('FRIDAY', W * 0.5, H * 0.71, { size: 200 * m, w: 900, anchor: 'middle', it: true, ls: -8 * m, rot: -4 })}</g>`;
    s += `<g data-blk="badge"><ellipse cx="${W * 0.88}" cy="${H * 0.2}" rx="${W * 0.075}" ry="${W * 0.075}" fill="#44ff44" transform="rotate(-12 ${W * 0.88} ${H * 0.2})"/>${lines(k.note || '13.11-\n01.12').map((l, i) => txt(l, W * 0.88, H * (0.19 + i * 0.04), { size: 36 * m, w: 900, anchor: 'middle', fill: '#000', rot: -12 })).join('')}</g>`;
    s += `<g data-blk="body">${para(k.body || 'Hasta un **33%** de descuento\n+ un regalo sorpresa', W * 0.1, H * 0.86, W * 0.8, H * 0.12, { max: 46 * m, min: 16, weight: 700, fill: '#fff', acc: '#fff', accWeight: 900, anchor: 'middle', lh: 1.15 }).svg}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 6 · Producto con anillo naranja y etiqueta lima */
export const bfProductoNaranja = {
  id: 'bfProductoNaranja', name: 'Black Friday · Producto estrella con anillo naranja y sello lima', desc: 'Negro con rayos naranja y anillo luminoso, marca arriba, producto grande al centro, tarjeta o regalo arriba a la izquierda, sello lima de descuento y nombre del producto abajo en cursiva.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#060606"/>${rays(W, H, W * 0.5, H * 0.5, '#ff6a00', 14, 0.25)}<g data-blk="deco"><ellipse cx="${W * 0.55}" cy="${H * 0.5}" rx="${W * 0.45}" ry="${H * 0.2}" fill="none" stroke="#ff8a1a" stroke-width="${30 * m}" transform="rotate(-18 ${W * 0.55} ${H * 0.5})" filter="url(#nvB4)"/><ellipse cx="${W * 0.55}" cy="${H * 0.5}" rx="${W * 0.45}" ry="${H * 0.2}" fill="none" stroke="#ffd27a" stroke-width="${8 * m}" transform="rotate(-18 ${W * 0.55} ${H * 0.5})"/></g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.06, H * 0.05, W * 0.26, H * 0.07, 'xMinYMid', '#fff', 44 * m)}</g><g data-blk="photo">${prod(c, 0, W * 0.25, H * 0.35, W * 0.72, H * 0.4)}${pick(c, 1) ? `<image href="${pick(c, 1)}" x="${W * 0.14}" y="${H * 0.27}" width="${W * 0.3}" height="${H * 0.2}" preserveAspectRatio="xMidYMid meet"/>` : ''}</g>`;
    s += `<g data-blk="badge"><circle cx="${W * 0.17}" cy="${H * 0.6}" r="${W * 0.085}" fill="#d8ff3a" transform="rotate(-12 ${W * 0.17} ${H * 0.6})"/>${txt(String(k.big || '5%'), W * 0.17, H * 0.607, { size: 80 * m, w: 900, anchor: 'middle', fill: '#000', rot: -12 })}${txt('Off', W * 0.17, H * 0.65, { size: 50 * m, w: 900, anchor: 'middle', fill: '#000', rot: -12 })}${txt('+', W * 0.28, H * 0.55, { size: 70 * m, w: 900, anchor: 'middle' })}</g>`;
    s += `<g data-blk="title">${lines(k.title || 'NOMBRE DEL PRODUCTO\nMODELO 16G').map((l, i) => txt(l, W * 0.08, H * (0.86 + i * 0.075), { size: fitW(l, 80 * m, W * 0.84, 900), w: 900, it: true })).join('')}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 7 · Azul con resplandor y etiqueta amarilla (televisores) */
export const bfAzul = {
  id: 'bfAzul', name: 'Black Friday · Azul con resplandor, etiqueta amarilla y dos productos', desc: 'Degradado azul con destello arriba, «BLACK FRIDAY» en blanco con contorno, etiqueta amarilla inclinada, «TODO NOVIEMBRE» y dos fotos de producto con la marca en recuadro blanco.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<radialGradient id="b7" cx=".5" cy=".1" r=".9"><stop offset="0" stop-color="#2a7bff"/><stop offset=".4" stop-color="#0a3bb0"/><stop offset="1" stop-color="#02174f"/></radialGradient><rect width="${W}" height="${H}" fill="url(#b7)"/>${halo(W * 0.5, H * 0.15, 220 * m, '#bfe0ff', 0.7)}<rect y="${H * 0.62}" width="${W}" height="${H * 0.38}" fill="#0a2b8a" opacity=".6"/>`;
    s += `<g data-blk="title" filter="url(#r6sh)">${txt('BLACK FRIDAY', W * 0.5, H * 0.235, { size: fitW('BLACK FRIDAY', 190 * m, W * 0.82, 900), w: 900, anchor: 'middle', stroke: '#9ec8ff', sw: 4 * m, ls: -4 * m })}<path d="M${W * 0.27} ${H * 0.27} L${W * 0.73} ${H * 0.245} L${W * 0.7} ${H * 0.32} L${W * 0.24} ${H * 0.335}Z" fill="#fcd22a" transform="rotate(2 ${W / 2} ${H * 0.3})"/>${txt(String(k.badge || 'LAS OFERTAS MÁS'), W * 0.49, H * 0.292, { size: 42 * m, w: 900, anchor: 'middle', fill: '#10316e', rot: 2 })}${txt(String(k.sideText || 'ESPERADAS DEL AÑO'), W * 0.49, H * 0.322, { size: 30 * m, w: 800, anchor: 'middle', fill: '#10316e', rot: 2 })}</g>`;
    const t = String(k.title || 'TODO NOVIEMBRE').split(' ');
    s += `<g data-blk="note">${txt(t[0] || '', W * 0.44, H * 0.4, { size: 56 * m, w: 900, anchor: 'end', fill: '#fcd22a' })}${txt(t.slice(1).join(' '), W * 0.45, H * 0.4, { size: 56 * m, w: 900 })}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.15, H * 0.45, W * 0.55, H * 0.42)}${pick(c, 1) ? `<image href="${pick(c, 1)}" x="${W * 0.28}" y="${H * 0.56}" width="${W * 0.58}" height="${H * 0.36}" preserveAspectRatio="xMidYMid meet" filter="url(#r6sh)"/>` : ''}</g><g data-blk="logo"><rect x="${W * 0.72}" y="${H * 0.46}" width="${W * 0.17}" height="${H * 0.08}" fill="#fff"/>${logoImg(c, W * 0.73, H * 0.465, W * 0.15, H * 0.07, 'xMidYMid', '#0a2b8a', 36 * m)}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};

/* 8 · Cinta amarilla de precaución con producto y precio */
export const bfCinta = {
  id: 'bfCinta', name: 'Black Friday · Cintas amarillas cruzadas con producto, datos y precio', desc: 'Fondo gris claro con franja amarilla abajo, dos cintas amarillas que dicen BLACK FRIDAY cruzadas, logo arriba, producto grande, caja de datos, pastilla de precio y pie con redes y dirección.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<linearGradient id="b8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e9ec"/><stop offset="1" stop-color="#c9ccd3"/></linearGradient><rect width="${W}" height="${H}" fill="url(#b8)"/><path d="M0 ${H * 0.9} L${W} ${H * 0.78} V${H} H0Z" fill="#fcd400"/>`;
    const tape = (y, rot, off) => `<g transform="rotate(${rot} ${W / 2} ${y})"><rect x="-40" y="${y}" width="${W + 80}" height="${H * 0.04}" fill="#fcd400" filter="url(#r6sh)"/>${Array.from({ length: 7 }, (_, i) => `<text x="${i * W * 0.2 + off}" y="${y + H * 0.029}" font-family="Archivo,sans-serif" font-weight="900" font-size="${28 * m}" fill="#111">BLACK <tspan fill="#c5162e">FRIDAY</tspan>  |</text>`).join('')}</g>`;
    s += `<g data-blk="deco">${tape(H * 0.27, -4, 10)}${tape(H * 0.31, 3, 60)}</g>`;
    s += `<g data-blk="logo">${logoImg(c, W * 0.06, H * 0.05, W * 0.28, H * 0.12, 'xMinYMid', '#c5162e', 56 * m)}</g><g data-blk="badge">${txt('BLACK', W * 0.95, H * 0.1, { size: 92 * m, w: 900, anchor: 'end', fill: '#fcd400', it: true })}${txt('FRIDAY', W * 0.95, H * 0.15, { size: 84 * m, w: 900, anchor: 'end', it: true })}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.25, H * 0.34, W * 0.5, H * 0.5)}</g>`;
    const t = lines(k.title || 'Producto\nModelo');
    s += `<g data-blk="title"><rect x="${W * 0.035}" y="${H * 0.355}" width="${4 * m}" height="${H * 0.08}" fill="#fcd400"/>${txt(t[0] || '', W * 0.05, H * 0.385, { size: fitW(t[0] || '', 50 * m, W * 0.3, 800), w: 800, fill: '#111' })}${txt(t[1] || '', W * 0.05, H * 0.425, { size: 50 * m, w: 400, it: true, fill: '#111' })}</g>`;
    s += `<g data-blk="body"><rect x="${W * 0.04}" y="${H * 0.74}" width="${W * 0.29}" height="${H * 0.13}" rx="${28 * m}" fill="#f3f3f3" stroke="#111" stroke-width="${2 * m}"/>${lines(k.body || 'Memoria Ram: 4 GB\nAlmacenamiento: 128 GB\nCámara: 8 MP\nBatería: 5.200 mAh').map((l, i) => txt(l, W * 0.055, H * (0.762 + i * 0.027), { size: fitW(l, 22 * m, W * 0.26, 700), w: 700, fill: '#111' })).join('')}</g>`;
    const pr = price(k.big, k.note);
    s += `<g data-blk="big">${txt('Precio Black Friday', W * 0.84, H * 0.405, { size: 26 * m, w: 800, anchor: 'middle', fill: '#111' })}<rect x="${W * 0.7}" y="${H * 0.41}" width="${W * 0.29}" height="${H * 0.05}" rx="${H * 0.025}" fill="#fcd400" stroke="#111" stroke-width="${2 * m}"/>${txt(pr.big, W * 0.84, H * 0.451, { size: fitW(pr.big, 52 * m, W * 0.24, 900), w: 900, anchor: 'middle', it: true, fill: '#111' })}</g>`;
    s += `<g data-blk="footer">${socials(W * 0.06, H * 0.965, 13 * m, '#111', '#fcd400')}${txt(String(k.note2 || c.brand.name || 'Tu negocio'), W * 0.2, H * 0.972, { size: 34 * m, w: 700, fill: '#111' })}${txt(String(c.brand.address || 'Tu dirección'), W * 0.95, H * 0.972, { size: 28 * m, w: 700, anchor: 'end', fill: '#111' })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.03));
  },
};

/* 9 · Consola sobre negro con triángulo rojo y barra de ubicación */
export const bfConsola = {
  id: 'bfConsola', name: 'Black Friday · Producto sobre negro con triángulo rojo y barra de ubicación', desc: 'Negro con líneas rojas, «Black Friday» en cursiva roja y blanca dentro de un triángulo, marca arriba a la derecha, nombre grande del producto, foto, etiqueta de precio oscura, dos datos con ícono y barra roja con ubicación y envíos.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#050505"/><path d="M0 ${H * 0.12} L${W * 0.4} 0 L${W} 0 L${W} ${H * 0.03} L${W * 0.42} ${H * 0.09}Z" fill="#8a0a0a" opacity=".6"/><path d="M0 ${H * 0.9} L${W} ${H * 0.82}" stroke="#a00" stroke-width="${3 * m}" opacity=".7"/>`;
    s += `<g data-blk="deco"><path d="M${W * 0.28} ${H * 0.08} L${W * 0.43} ${H * 0.27} L${W * 0.13} ${H * 0.27}Z" fill="none" stroke="#e22" stroke-width="${3 * m}"/></g><g data-blk="badge">${txt('BLACK', W * 0.26, H * 0.17, { size: 100 * m, w: 900, anchor: 'middle', fill: '#e52222', it: true, rot: -8 })}${txt('Friday', W * 0.3, H * 0.235, { size: 90 * m, w: 700, anchor: 'middle', it: true, rot: -8 })}</g><g data-blk="logo">${logoImg(c, W * 0.56, H * 0.1, W * 0.38, H * 0.09, 'xMaxYMid', '#fff', 50 * m)}</g>`;
    s += `<g data-blk="title">${txt(String(k.title || 'NOMBRE DEL PRODUCTO'), W * 0.5, H * 0.35, { size: fitW(k.title || 'NOMBRE DEL PRODUCTO', 92 * m, W * 0.84, 900), w: 900, anchor: 'middle' })}${txt(String(k.badge || 'versión + accesorio'), W * 0.5, H * 0.395, { size: 44 * m, w: 400, anchor: 'middle' })}</g>`;
    s += `<g data-blk="photo">${prod(c, 0, W * 0.06, H * 0.43, W * 0.88, H * 0.4)}</g>`;
    const pr = price(k.big, '');
    s += `<g data-blk="big"><path d="M${W * 0.75} ${H * 0.425} L${W * 0.95} ${H * 0.435} L${W * 0.95} ${H * 0.5} L${W * 0.75} ${H * 0.51}Z" fill="#222"/>${txt('P.V.P BLACK FRIDAY', W * 0.85, H * 0.45, { size: 16 * m, w: 900, anchor: 'middle', fill: '#e22', rot: 2 })}${txt(pr.big, W * 0.85, H * 0.49, { size: fitW(pr.big, 60 * m, W * 0.18, 900), w: 900, anchor: 'middle', it: true })}</g>`;
    s += `<g data-blk="points">${(k.points && k.points.length ? k.points : ['Memoria RAM|16 GB', 'Almacenamiento|825 GB']).slice(0, 2).map((p, i) => { const [a, b] = p.split('|'); return `<rect x="${W * (0.27 + i * 0.28)}" y="${H * 0.865}" width="${W * 0.04}" height="${H * 0.04}" rx="${6 * m}" fill="none" stroke="#fff" stroke-width="${3 * m}"/>` + txt(a, W * (0.33 + i * 0.28), H * 0.88, { size: 24 * m, w: 400 }) + txt(b || '', W * (0.33 + i * 0.28), H * 0.905, { size: 24 * m, w: 400 }); }).join('')}</g>`;
    s += `<g data-blk="footer"><rect y="${H * 0.925}" width="${W}" height="${H * 0.075}" fill="#d41818"/><circle cx="${W * 0.06}" cy="${H * 0.96}" r="${14 * m}" fill="#fff"/>${para(k.body || 'Visítanos en ' + (c.brand.address || 'tu dirección'), W * 0.1, H * 0.936, W * 0.5, H * 0.055, { max: 24 * m, min: 12, weight: 500, fill: '#fff', anchor: 'start', lh: 1.15 }).svg}${txt(String(k.note || 'Envíos a nivel nacional'), W * 0.78, H * 0.966, { size: 22 * m, w: 500 })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.05));
  },
};

/* 10 · Mosaico de mosaicos redondeados (moda) */
export const bfModa = {
  id: 'bfModa', name: 'Black Friday · Mosaico de cuatro recuadros redondeados con sello y foto', desc: 'Marco negro con cuatro recuadros: degradado naranja con «BLACK FRIDAY» y sello morado, recuadro blanco con «UP TO 60% OFF», foto de producto en vertical y etiqueta negra de marca con borde ondulado.', fonts: [],
  render(c) {
    const { W, H, k } = c, m = W / 1080;
    let s = `<rect width="${W}" height="${H}" fill="#000"/><linearGradient id="b10" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0621f"/><stop offset="1" stop-color="#e8b7a8"/></linearGradient>`;
    const g = W * 0.026, tw = (W - g * 3) / 2, th = (H - g * 3) / 2, r = 36 * m;
    s += `<rect x="${g}" y="${g}" width="${tw}" height="${th}" rx="${r}" fill="url(#b10)"/><rect x="${g}" y="${g * 2 + th}" width="${tw}" height="${th}" rx="${r}" fill="#fff"/><g data-blk="photo"><clipPath id="b10c"><rect x="${g * 2 + tw}" y="${g}" width="${tw}" height="${H - g * 2}" rx="${r}"/></clipPath><g clip-path="url(#b10c)">${img(c, g * 2 + tw, g, tw, H - g * 2, 'Foto del producto', '#e4e1dc')}</g></g>`;
    s += `<g data-blk="title">${txt('BLACK', W * 0.1, H * 0.26, { size: 140 * m, w: 900, fill: '#000', ls: -6 * m })}${txt('FRIDAY', W * 0.1, H * 0.37, { size: 140 * m, w: 900, fill: '#000', ls: -6 * m })}${txt(String(k.sideText || '‘26'), W * 0.07, H * 0.1, { size: 36 * m, w: 900, fill: '#000' })}</g>`;
    s += `<g data-blk="badge"><path d="M${W * 0.3} ${H * 0.36} l${W * 0.28} ${-H * 0.04} l${W * 0.03} ${H * 0.11} l${-W * 0.28} ${H * 0.04}Z" fill="#b57bff" transform="rotate(-8 ${W * 0.43} ${H * 0.38})"/>${txt(String(k.badge || 'EARLY DEALS'), W * 0.43, H * 0.385, { size: 36 * m, w: 900, anchor: 'middle', fill: '#000', rot: -8 })}</g>`;
    s += `<g data-blk="big">${txt('UP TO', W * 0.1, H * 0.605, { size: 56 * m, w: 700, fill: '#000' })}${txt(String(k.big || '60%'), W * 0.1, H * 0.74, { size: 190 * m, w: 700, ls: -8 * m, fill: '#000' })}${txt('OFF', W * 0.1, H * 0.85, { size: 160 * m, w: 700, ls: -6 * m, fill: '#000' })}${lines(k.title || 'SELECTED\nBRANDS').map((l, i) => txt(l, W * 0.1, H * (0.9 + i * 0.047), { size: 58 * m, w: 700, fill: '#000' })).join('')}</g>`;
    s += `<g data-blk="logo"><path d="M${W * 0.76} ${H * 0.865} l${W * 0.18} ${-H * 0.02} l${W * 0.02} ${H * 0.1} l${-W * 0.18} ${H * 0.02}Z" fill="#000" transform="rotate(-5 ${W * 0.85} ${H * 0.9})"/>${txt(String(c.brand.name || 'MARCA').toUpperCase(), W * 0.855, H * 0.915, { size: fitW(String(c.brand.name || 'MARCA').toUpperCase(), 32 * m, W * 0.15, 900), w: 900, anchor: 'middle', rot: -5 })}</g>`;
    return doc(c, FX2, s + grain(W, H, 0.04));
  },
};
