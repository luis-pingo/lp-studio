// Campaña automática: a partir de logo, fotos, colores y rubro arma un paquete de piezas con las plantillas existentes.
// Todo ocurre en el navegador. Los textos son borradores por rubro: el usuario los ajusta en el editor.
import { caseById } from './cases/index.js';
import { makeCtx } from './engine/svg.js';
import { loadImage } from './engine/raster.js';

/* ───────────── Paleta desde el logo ───────────── */
const hex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return [h, s, l]; }
/** Devuelve { primary, accent } con los colores más representativos de la imagen (ignora blancos, grises y transparencia). */
export async function extractPalette(url) {
  const img = await loadImage(url), W = 72, H = Math.max(1, Math.round(72 * (img.naturalHeight / img.naturalWidth) || 72)), cv = document.createElement('canvas');
  cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0, W, H);
  const d = cx.getImageData(0, 0, W, H).data, bins = new Map();
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 200) continue;
    const [h, s, l] = hsl(d[i], d[i + 1], d[i + 2]); if (l > 0.93 || l < 0.07 || s < 0.22) continue;
    const key = Math.round(h / 20) * 20 % 360 + ':' + Math.round(l * 3), b = bins.get(key) || { n: 0, r: 0, g: 0, b: 0, h, s };
    b.n += 1 + s * 2; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2]; b.cnt = (b.cnt || 0) + 1; bins.set(key, b);
  }
  const list = [...bins.values()].sort((a, b) => b.n - a.n).map((b) => ({ c: hex(b.r / b.cnt, b.g / b.cnt, b.b / b.cnt), h: b.h }));
  if (!list.length) return { primary: '#d6281c', accent: '#eab308', found: false };
  const primary = list[0], hueDist = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b)), second = list.find((x) => hueDist(x.h, primary.h) > 35);
  const accent = second ? second.c : '#eab308';
  return { primary: primary.c, accent, found: true };
}

/* ───────────── Recetas por rubro ───────────── */
export const SECTORS = [
  { id: 'comida', name: 'Comida y restaurante', icon: '🍽' },
  { id: 'producto', name: 'Tienda y productos', icon: '🛍' },
  { id: 'servicios', name: 'Servicios y oficios', icon: '🛠' },
  { id: 'salud', name: 'Salud y belleza', icon: '✚' },
];
const L = (s) => s.toUpperCase();
/** Oferta del usuario → titular corto (primera palabra, p. ej. «2x1») y texto de apoyo (el resto). Sin oferta usa los valores por defecto. */
const offerTB = (b, defTitle, defBig) => { const t = (b.offer || '').split(/\s+/).filter(Boolean); return t.length ? { title: t[0].toUpperCase(), big: t.slice(1).join(' ') || defBig } : { title: defTitle, big: defBig }; };
/** Cada receta: caso de plantilla, formato, fondo, si necesita foto y función que arma el contenido. `b`: { name, slogan, phone, offer }. */
const RECIPES = {
  comida: [
    { label: 'Promo de combos', case: 'promo', fmt: 'retrato', bg: 'puntos', c: (b) => ({ title: 'Promo especial\n' + (b.offer || 'Jueves y viernes'), body: '¡Mucho sabor a precios para compartir!', note: 'Pide por WhatsApp ' + (b.phone || ''), points: ['Combo 1 | Dúo clásico | 2 platos a elección | S/ 29', 'Combo 2 | Dúo especial | 2 platos + bebida | S/ 35', 'Combo 3 | Familiar | 4 platos para compartir | S/ 59'] }) },
    { label: 'Oferta con foto', case: 'promoSello', fmt: 'retrato', bg: 'oscuro', photo: true, c: (b) => ({ badge: 'Solo por hoy', ...offerTB(b, '2x1', 'en tus platos favoritos'), note: '*Válido hasta agotar stock. Consulta condiciones.' }) },
    { label: 'Menú del día', case: 'menu', fmt: 'retrato', bg: 'claro', c: () => ({ title: 'Menú\ndel día', note: 'Incluye postre y bebida', points: ['# Entradas', 'Sopa de la casa', 'Ensalada fresca', '# Segundos', 'Plato del día', 'Plato vegetariano', 'Plato especial'] }) },
    { label: 'Plato estrella', case: 'ofertaProducto', fmt: 'cuadrado', bg: 'oscuro', photo: true, c: (b) => ({ title: 'Nuestro plato\nestrella', body: 'Preparado al momento con **ingredientes frescos.**', sideText: L(b.name), note: b.slogan }) },
    { label: 'Nuevo en carta', case: 'banner', fmt: 'portada', bg: 'malla', c: (b) => ({ badge: 'Nuevo en carta', title: 'Sabor que\nte espera', body: 'Ven a ' + b.name + ' y pruébalo hoy.' }) },
    { label: 'Por qué elegirnos', case: 'callouts', fmt: 'cuadrado', bg: 'rayos', c: () => ({ badge: 'Calidad', title: 'Lo que nos\nhace únicos', points: ['Ingredientes frescos', 'Sazón de casa', 'Atención rápida', 'Delivery disponible'] }) },
    { label: 'Horario de atención', case: 'horario', fmt: 'retrato', bg: 'claro', c: (b) => ({ title: 'Nuestro\nhorario', big: b.name, body: 'Te esperamos con **el mejor sabor.**', note: (b.phone ? 'Reservas: ' + b.phone : 'Reserva tu mesa'), points: ['Lunes a viernes|Almuerzos y cenas|12:00 – 10:00 p. m.', 'Sábado|Todo el día|12:00 – 11:00 p. m.', 'Domingo|Platos para compartir|12:00 – 6:00 p. m.'] }) },
    { label: 'Historia con foto', case: 'fotoTitular', fmt: 'historia', bg: 'oscuro', photo: true, c: (b) => ({ title: '**SABOR** QUE SE COMPARTE', body: '¡Pídelo hoy en **' + b.name + '!**', sideText: '*Consulta zonas de reparto', big: 'Delivery', note: b.slogan }) },
  ],
  producto: [
    { label: 'Oferta de temporada', case: 'promoSello', fmt: 'retrato', bg: 'oscuro', photo: true, c: (b) => ({ badge: 'Ahora con', ...offerTB(b, '20% de\ndescuento', 'por tiempo limitado'), note: '*Promoción válida hasta agotar stock. Imágenes referenciales.' }) },
    { label: 'Producto con precio', case: 'productoPills', fmt: 'cuadrado', bg: 'claro', photo: true, c: (b) => ({ badge: 'Nuevo', title: 'PROMO\nde temporada', sideText: 'TU PRODUCTO\nEstrella', note: b.phone ? 'Pedidos: ' + b.phone : b.name, big: 'S/ 99.90', points: ['Característica 1', 'Característica 2', 'Característica 3', 'Garantía incluida'] }) },
    { label: 'Características', case: 'callouts', fmt: 'cuadrado', bg: 'rayos', c: () => ({ badge: 'Nuevo', title: 'Conoce lo que\nlo hace único', points: ['Material resistente', 'Diseño práctico', 'Garantía incluida', 'Listo para usar'] }) },
    { label: 'Banner de promoción', case: 'banner', fmt: 'portada', bg: 'diagonal', c: (b) => ({ badge: 'Por tiempo limitado', title: 'Gran promo\nde temporada', body: 'Descuentos en productos seleccionados en ' + b.name + '.' }) },
    { label: 'Producto destacado', case: 'ofertaProducto', fmt: 'cuadrado', bg: 'oscuro', photo: true, c: (b) => ({ title: 'Lo nuevo\nde la temporada', body: 'Descubre el producto que **todos buscan.**', sideText: L(b.name), note: b.slogan }) },
    { label: 'Panel de beneficios', case: 'panel', fmt: 'retrato', bg: 'malla', c: () => ({ badge: 'Compra fácil', title: 'Tu pedido\nllega\nsin demora', body: 'Atención todos los días.', points: ['Envíos a todo el país', 'Productos revisados', 'Pago seguro'] }) },
    { label: 'Historia con foto', case: 'fotoTitular', fmt: 'historia', bg: 'oscuro', photo: true, c: (b) => ({ title: '**LO QUE QUIERES,** AL MEJOR PRECIO', body: '¡Visítanos en **' + b.name + '!**', sideText: '*Stock limitado', big: 'Oferta', note: b.slogan }) },
    { label: 'Horario y contacto', case: 'horario', fmt: 'retrato', bg: 'claro', c: (b) => ({ title: 'Visítanos', big: b.name, body: 'Atención **personalizada.**', note: b.phone ? 'WhatsApp: ' + b.phone : 'Escríbenos', points: ['Lunes a sábado|Atención en tienda|9:00 a. m. – 8:00 p. m.', 'Domingo|Ventas por redes|10:00 a. m. – 4:00 p. m.'] }) },
  ],
  servicios: [
    { label: 'Problema → solución', case: 'solucion', fmt: 'retrato', bg: 'diagonal', c: (b) => ({ badge: '¿Te pasó?', title: '¿Necesitas\nayuda ahora?', body: b.name + ' lo resuelve rápido', points: ['Atención rápida', 'Presupuesto sin costo', 'Contáctanos hoy'] }) },
    { label: 'Servicios principales', case: 'callouts', fmt: 'cuadrado', bg: 'malla', c: () => ({ badge: 'Servicios', title: 'Todo lo que\nnecesitas', points: ['Atención profesional', 'Garantía en el trabajo', 'Precios claros', 'Respuesta inmediata'] }) },
    { label: 'Banner de servicio', case: 'banner', fmt: 'portada', bg: 'diagonal', c: (b) => ({ badge: 'Servicio garantizado', title: b.offer || 'Calidad que\nse nota', body: 'Pide tu cotización con ' + b.name + '.' }) },
    { label: 'Panel de beneficios', case: 'panel', fmt: 'retrato', bg: 'malla', c: () => ({ badge: 'Servicio rápido', title: 'Trabajo\nbien hecho,\nsin demoras', body: 'Atención todos los días.', points: ['Personal capacitado', 'Materiales de calidad', 'Cumplimos los plazos'] }) },
    { label: 'Equipo con foto', case: 'fotoTitular', fmt: 'cuadrado', bg: 'oscuro', photo: true, c: (b) => ({ title: '**CONFÍA** EN QUIENES SABEN HACERLO', body: 'Somos **' + b.name + '.**', sideText: '*Cotización sin compromiso', big: 'Expertos', note: b.slogan }) },
    { label: 'Oferta con foto', case: 'promoSello', fmt: 'retrato', bg: 'oscuro', photo: true, c: (b) => ({ badge: 'Este mes', ...offerTB(b, 'Primera\nvisita\ngratis', 'en servicios seleccionados'), note: '*Sujeto a disponibilidad. Consulta condiciones.' }) },
    { label: 'Horario de atención', case: 'horario', fmt: 'retrato', bg: 'claro', c: (b) => ({ title: 'Horario de\natención', big: b.name, body: 'Estamos **para ayudarte.**', note: b.phone ? 'Llámanos: ' + b.phone : 'Contáctanos', points: ['Lunes a viernes|Atención y visitas|8:00 a. m. – 6:00 p. m.', 'Sábado|Atención previa cita|9:00 a. m. – 1:00 p. m.'] }) },
    { label: 'Consejos', case: 'tips', fmt: 'retrato', bg: 'claro', c: () => ({ badge: 'Consejos', title: 'Cuida tu\ninstalación', points: ['Revisa periódicamente', 'Evita sobrecargas', 'Llama ante cualquier falla', 'Haz mantenimiento anual'], body: '' }) },
  ],
  salud: [
    { label: 'Cuida tu salud', case: 'panel', fmt: 'retrato', bg: 'olas', c: () => ({ badge: 'Cuida tu salud', title: 'Prevenir\nes mejor\nque curar', points: ['Atención con cita previa', 'Profesionales colegiados', 'Resultados en el día'], body: '' }) },
    { label: 'No lo ignores', case: 'solucion', fmt: 'retrato', bg: 'puntos', c: (b) => ({ badge: 'No lo ignores', title: '¿Molestias\nque no pasan?', body: 'Agenda tu cita en ' + b.name, points: ['Evaluación completa', 'Atención personalizada'] }) },
    { label: 'Servicios y beneficios', case: 'callouts', fmt: 'cuadrado', bg: 'malla', c: () => ({ badge: 'Bienestar', title: 'Tu bienestar,\nnuestra prioridad', points: ['Atención cálida', 'Equipo especializado', 'Ambientes cómodos', 'Citas flexibles'] }) },
    { label: 'Promoción con foto', case: 'promoSello', fmt: 'retrato', bg: 'claro', photo: true, c: (b) => ({ badge: 'Este mes', ...offerTB(b, 'Primera\nconsulta\ncon descuento', 'agenda tu cita'), note: '*Sujeto a disponibilidad. Consulta condiciones.' }) },
    { label: 'Dato de salud', case: 'saludBurbuja', fmt: 'cuadrado', bg: 'claro', photo: true, c: (b) => ({ title: 'Poquito\na poco,\ncuida tu\nsalud', body: '**Agenda** tu control con nosotros.', big: b.name }) },
    { label: 'Banner', case: 'banner', fmt: 'portada', bg: 'olas', c: (b) => ({ badge: 'Atención con cita', title: 'Tu salud\nes primero', body: 'Reserva en ' + b.name + (b.phone ? ' · ' + b.phone : '') + '.' }) },
    { label: 'Horario de atención', case: 'horario', fmt: 'retrato', bg: 'claro', c: (b) => ({ title: 'Horario de\natención', big: b.name, body: 'Atención con **cita previa.**', note: b.phone ? 'Reservas: ' + b.phone : 'Reserva tu cita', points: ['Lunes a viernes|Consultas|8:00 a. m. – 7:00 p. m.', 'Sábado|Controles|9:00 a. m. – 1:00 p. m.'] }) },
    { label: 'Consejos', case: 'tips', fmt: 'retrato', bg: 'claro', c: () => ({ badge: 'Tips', title: 'Cuida tu\nbienestar', points: ['Duerme bien', 'Hidrátate', 'Muévete a diario', 'Acude a tus controles'], body: '' }) },
  ],
};

/** Arma la campaña. `kit`: { name, slogan, phone, sector, offer, logo, primary, accent, photos: [{url,w,h}] }. */
export function buildCampaign(kit) {
  const b = { name: kit.name || 'Tu negocio', slogan: kit.slogan || '', phone: kit.phone || '', address: kit.address || '', offer: (kit.offer || '').trim() }, ph = kit.photos || [];
  let pi = 0;
  return (RECIPES[kit.sector] || RECIPES.producto).map((r, i) => {
    const pick = ph.length ? ph[pi++ % ph.length] : null, needs = !!r.photo;
    const content = { badge: '', title: '', body: '', points: [], big: '', note: '', sideText: '', sym: '', nfpa: '', ...r.c(b) };
    return { caption: captionOf(b, content, kit.sector), day: DAYS[i % DAYS.length], id: 'camp-' + i, label: r.label, case: r.case, fmt: r.fmt, bg: r.bg, content, photo: pick ? pick.url : '', photoDim: pick ? { w: pick.w, h: pick.h } : null, photos: ph.slice(0, 4).map((p) => p.url), needsPhoto: needs, hasPhoto: !!pick };
  });
}

/** SVG de una pieza con la marca del usuario. */
export function renderPiece(p, brand) {
  return caseById(p.case).render(makeCtx({ fmt: p.fmt, brand, content: p.content, photo: p.photo, photos: p.photos, photoDim: p.photoDim, pos: { x: 0.5, y: 0.5, z: 1 }, tint: p.photo ? 0.1 : 0, fit: 'cover', footerStyle: 'auto', wm: { mode: 'off' }, bg: p.bg, bgA: '#ffffff', bgB: '#111315' }));
}

/* ───────────── Textos listos para copiar y pegar ───────────── */
const EMO = { comida: '🍽️', producto: '🛍️', servicios: '🛠️', salud: '💚' };
const CTA = { comida: 'Haz tu pedido o reserva', producto: 'Escríbenos y compra hoy', servicios: 'Pide tu cotización sin compromiso', salud: 'Agenda tu cita' };
const TAGS = { comida: ['#comida', '#delivery', '#almuerzo', '#sabor', '#peru'], producto: ['#ofertas', '#promocion', '#tienda', '#compras', '#peru'], servicios: ['#servicios', '#calidad', '#confianza', '#cotizacion', '#peru'], salud: ['#salud', '#bienestar', '#cuidate', '#citas', '#peru'] };
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo', 'Lunes'];
const clean = (s) => String(s || '').replace(/\*\*|==|__|\*/g, '').replace(/^#\s*/, '').replace(/\s*\n+\s*/g, ' ').trim();
const brandTag = (n) => '#' + String(n || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]/g, '');
/** Texto de publicación (Facebook / Instagram / WhatsApp Status) a partir del contenido de la pieza. */
export function captionOf(b, c, sector, sx) {
  const out = [], title = clean(c.title);
  out.push(((sx && sx.emo) || EMO[sector] || '✨') + ' ' + (title || b.name));
  if (clean(c.body)) out.push(clean(c.body));
  const pts = (c.points || []).map((p) => String(p)).filter((p) => !/^#/.test(p)).slice(0, 4).map((p) => '✔ ' + p.split('|').map(clean).filter(Boolean).join(' – '));
  if (pts.length) out.push(pts.join('\n'));
  if (clean(c.big) && clean(c.big).length < 40 && /\d/.test(c.big)) out.push(clean(c.big));
  let cta = (sx && sx.cta) || CTA[sector] || 'Escríbenos';
  if (b.phone) cta += ' 📲 ' + b.phone;
  out.push(cta + (b.address ? '\n📍 ' + b.address : ''));
  out.push([brandTag(b.name), ...((sx && sx.tags) || TAGS[sector] || [])].filter((t) => t.length > 2).join(' '));
  return out.join('\n\n');
}
/** Descripciones de perfil y mensaje de bienvenida de WhatsApp. */
export function buildTexts(kit) {
  const b = { name: kit.name || 'Tu negocio', slogan: kit.slogan || '', phone: kit.phone || '', address: kit.address || '' }, s = kit.sector;
  const line = { comida: 'Sabor que se comparte', producto: 'Los mejores productos al mejor precio', servicios: 'Servicio profesional y confiable', salud: 'Tu bienestar es lo primero' }[s] || '';
  const bio = [b.name + ' · ' + (b.slogan || line), b.address ? '📍 ' + b.address : '', b.phone ? '📲 ' + b.phone : ''].filter(Boolean).join('\n');
  const wa = '¡Hola! 👋 Gracias por escribir a ' + b.name + '. ' + ({ comida: 'Cuéntanos qué se te antoja y te ayudamos con tu pedido.', producto: 'Dinos qué producto buscas y te enviamos precios y disponibilidad.', servicios: 'Cuéntanos qué necesitas y te enviamos una cotización.', salud: 'Dinos en qué te podemos ayudar y agendamos tu cita.' }[s] || '¿En qué te podemos ayudar?') + (b.address ? '\n📍 ' + b.address : '');
  return { bio, whatsapp: wa };
}
