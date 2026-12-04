// Fechas comerciales frecuentes en Perú. `nth`: [n-ésimo, díaSemana(0=dom)] para fechas móviles.
const FIXED = [
  [1, 1, 'Año Nuevo'], [14, 2, 'San Valentín'], [8, 3, 'Día de la Mujer'], [1, 5, 'Día del Trabajo'],
  [24, 6, 'Día del Campesino'], [29, 6, 'San Pedro y San Pablo'], [28, 7, 'Fiestas Patrias'],
  [30, 8, 'Santa Rosa de Lima'], [8, 10, 'Combate de Angamos'], [31, 10, 'Día de la Canción Criolla'],
  [1, 11, 'Todos los Santos'], [8, 12, 'Inmaculada Concepción'], [25, 12, 'Navidad'], [31, 12, 'Fin de año'],
];
const NTH = [[5, 2, 'Día de la Madre'], [6, 3, 'Día del Padre'], [11, 4, 'Black Friday', 5]];

function nthWeekday(y, m, n, dow) {
  const d = new Date(y, m - 1, 1);
  const off = (dow - d.getDay() + 7) % 7;
  return new Date(y, m - 1, 1 + off + (n - 1) * 7);
}

export function upcoming(count = 6, from = new Date()) {
  const y = from.getFullYear(), out = [];
  for (const yy of [y, y + 1]) {
    FIXED.forEach(([d, m, name]) => out.push({ name, date: new Date(yy, m - 1, d) }));
    out.push({ name: 'Día de la Madre', date: nthWeekday(yy, 5, 2, 0) });
    out.push({ name: 'Día del Padre', date: nthWeekday(yy, 6, 3, 0) });
    out.push({ name: 'Black Friday', date: nthWeekday(yy, 11, 4, 5) });
  }
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return out.filter((e) => e.date >= start).sort((a, b) => a.date - b.date).slice(0, count);
}
export const fmtDate = (d) => d.toLocaleDateString('es-PE', { day: 'numeric', month: 'long' });
