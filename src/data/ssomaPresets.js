// Catálogo SSOMA listo para usar: un cartel por insumo químico y por señal. Los diseños siguen NTP 399.010-1 / ISO 3864 / NFPA 704 / SGA.
import { SYMBOLS } from '../ssoma/symbols.js';

export const SS_ALBUMS = {
  ess: 'SSOMA · Esenciales del local',
  qui: 'SSOMA · Insumos químicos',
  pro: 'SSOMA · Prohibición',
  epp: 'SSOMA · Obligación (EPP)',
  adv: 'SSOMA · Advertencia',
  eme: 'SSOMA · Emergencia y evacuación',
  inc: 'SSOMA · Contra incendios',
  inf: 'SSOMA · Información (baños, puertas, áreas)',
  pan: 'SSOMA · Paneles y franjas',
  res: 'SSOMA · Residuos y tuberías',
  etq: 'SSOMA · Etiquetas SGA para envases',
  sec: 'SSOMA · Paneles por área de trabajo',
  gui: 'SSOMA · Guías y números de emergencia',
  ges: 'SSOMA · Gestión: tarjetas, tránsito y paneles de obra',
};
const NOTE_Q = 'Valores NFPA 704 referenciales: verifique con la Hoja de Datos de Seguridad (HDS) de su producto.';
const base = { badge: '', title: '', body: '', big: '', note: '', sideText: '', points: [], sym: '', nfpa: '' };
const P = (id, cs, rubro, label, fmt, content, bg = 'claro') => ({ id, case: cs, rubro, label, fmt, bg, content: { ...base, ...content } });

// [nombre, fórmula, NFPA salud|fuego|reactividad|especial, pictogramas SGA, nivel de peligro, indicaciones, nº UN]
const QUIM = [
  ['Cianuro de sodio', 'NaCN', '3|0|0|W', 'ghs-toxico,ghs-ambiente', 'ALTAMENTE TÓXICO', ['Mortal en caso de ingestión, contacto con la piel o inhalación.', 'Muy tóxico para los organismos acuáticos.', 'En contacto con ácidos libera gases muy tóxicos.'], 'UN 1689'],
  ['Cianuro de potasio', 'KCN', '3|0|0|W', 'ghs-toxico,ghs-ambiente', 'ALTAMENTE TÓXICO', ['Mortal en caso de ingestión, contacto con la piel o inhalación.', 'Muy tóxico para los organismos acuáticos.', 'En contacto con ácidos libera gases muy tóxicos.'], 'UN 1680'],
  ['Soda cáustica', 'NaOH', '3|0|1|', 'ghs-corrosivo', 'CORROSIVO', ['Puede causar quemaduras en la piel y lesiones oculares.', 'Puede ser corrosivo para metales.'], 'UN 1823'],
  ['Ácido sulfúrico', 'H₂SO₄', '3|0|2|W', 'ghs-corrosivo', 'CORROSIVO', ['Provoca quemaduras graves en la piel y lesiones oculares graves.', 'Reacciona violentamente con el agua.', 'Puede ser corrosivo para los metales.'], 'UN 1830'],
  ['Ácido clorhídrico', 'HCl', '3|0|1|', 'ghs-corrosivo,ghs-nocivo', 'CORROSIVO', ['Provoca quemaduras graves en la piel y lesiones oculares graves.', 'Puede irritar las vías respiratorias.', 'Puede ser corrosivo para los metales.'], 'UN 1789'],
  ['Ácido nítrico', 'HNO₃', '3|0|0|OX', 'ghs-comburente,ghs-corrosivo', 'CORROSIVO Y COMBURENTE', ['Provoca quemaduras graves en la piel y lesiones oculares graves.', 'Puede agravar un incendio: comburente.', 'Tóxico por inhalación de sus vapores.'], 'UN 2031'],
  ['Ácido fosfórico', 'H₃PO₄', '3|0|0|', 'ghs-corrosivo', 'CORROSIVO', ['Provoca quemaduras graves en la piel y lesiones oculares graves.', 'Puede ser corrosivo para los metales.'], 'UN 1805'],
  ['Ácido fluorhídrico', 'HF', '4|0|1|', 'ghs-toxico,ghs-corrosivo', 'ALTAMENTE TÓXICO Y CORROSIVO', ['Mortal en contacto con la piel o por inhalación.', 'Provoca quemaduras graves y lesiones oculares graves.'], 'UN 1790'],
  ['Ácido acético glacial', 'CH₃COOH', '2|2|1|', 'ghs-inflamable,ghs-corrosivo', 'CORROSIVO E INFLAMABLE', ['Líquido y vapores inflamables.', 'Provoca quemaduras graves en la piel y lesiones oculares graves.'], 'UN 2789'],
  ['Hipoclorito de sodio', 'NaClO', '2|0|1|OX', 'ghs-corrosivo,ghs-ambiente', 'CORROSIVO', ['Provoca quemaduras graves en la piel y lesiones oculares graves.', 'Muy tóxico para los organismos acuáticos.', 'En contacto con ácidos libera gas tóxico (cloro).'], 'UN 1791'],
  ['Amoníaco', 'NH₃', '3|1|0|', 'ghs-gas,ghs-toxico,ghs-corrosivo', 'TÓXICO Y CORROSIVO', ['Tóxico en caso de inhalación.', 'Provoca quemaduras graves en la piel y lesiones oculares graves.', 'Contiene gas a presión; puede explotar si se calienta.'], 'UN 1005'],
  ['Peróxido de hidrógeno', 'H₂O₂', '2|0|1|OX', 'ghs-comburente,ghs-corrosivo,ghs-nocivo', 'COMBURENTE Y CORROSIVO', ['Puede agravar un incendio: comburente.', 'Provoca lesiones oculares graves.', 'Nocivo en caso de ingestión o inhalación.'], 'UN 2014'],
  ['Cal viva', 'CaO', '3|0|1|W', 'ghs-corrosivo,ghs-nocivo', 'CORROSIVO', ['Provoca lesiones oculares graves.', 'Irrita la piel y las vías respiratorias.', 'Reacciona con el agua desprendiendo calor.'], 'UN 1910'],
  ['Cloro', 'Cl₂', '4|0|0|OX', 'ghs-gas,ghs-comburente,ghs-toxico', 'ALTAMENTE TÓXICO', ['Mortal en caso de inhalación.', 'Puede agravar un incendio: comburente.', 'Gas a presión: puede explotar si se calienta.'], 'UN 1017'],
  ['Acetona', 'C₃H₆O', '1|3|0|', 'ghs-inflamable,ghs-nocivo', 'INFLAMABLE', ['Líquido y vapores muy inflamables.', 'Provoca irritación ocular grave.', 'Mantener alejado de fuentes de ignición.'], 'UN 1090'],
  ['Gasolina', 'C₅–C₁₂', '1|3|0|', 'ghs-inflamable,ghs-salud,ghs-ambiente', 'INFLAMABLE', ['Líquido y vapores extremadamente inflamables.', 'Puede ser mortal en caso de ingestión y penetración en las vías respiratorias.', 'Tóxico para los organismos acuáticos.'], 'UN 1203'],
  ['Diésel', 'Combustible', '1|2|0|', 'ghs-inflamable,ghs-salud,ghs-nocivo', 'COMBUSTIBLE', ['Líquido y vapores inflamables.', 'Puede ser mortal en caso de ingestión y penetración en las vías respiratorias.'], 'UN 1202'],
  ['Metanol', 'CH₃OH', '1|3|0|', 'ghs-inflamable,ghs-toxico,ghs-salud', 'INFLAMABLE Y TÓXICO', ['Líquido y vapores muy inflamables.', 'Tóxico en caso de ingestión, contacto con la piel o inhalación.', 'Provoca daños en los órganos (nervio óptico).'], 'UN 1230'],
  ['Etanol', 'C₂H₅OH', '0|3|0|', 'ghs-inflamable,ghs-nocivo', 'INFLAMABLE', ['Líquido y vapores muy inflamables.', 'Provoca irritación ocular grave.'], 'UN 1170'],
  ['Alcohol isopropílico', 'C₃H₈O', '1|3|0|', 'ghs-inflamable,ghs-nocivo', 'INFLAMABLE', ['Líquido y vapores muy inflamables.', 'Provoca irritación ocular grave.', 'Puede provocar somnolencia o vértigo.'], 'UN 1219'],
  ['Tolueno', 'C₇H₈', '2|3|0|', 'ghs-inflamable,ghs-salud,ghs-nocivo', 'INFLAMABLE', ['Líquido y vapores muy inflamables.', 'Puede ser mortal en caso de ingestión y penetración en las vías respiratorias.', 'Se sospecha que perjudica al feto.'], 'UN 1294'],
  ['Xileno', 'C₈H₁₀', '2|3|0|', 'ghs-inflamable,ghs-nocivo,ghs-salud', 'INFLAMABLE', ['Líquido y vapores inflamables.', 'Nocivo en contacto con la piel o si se inhala.', 'Puede ser mortal si penetra en las vías respiratorias.'], 'UN 1307'],
  ['GLP / Propano', 'C₃H₈', '1|4|0|', 'ghs-inflamable,ghs-gas', 'EXTREMADAMENTE INFLAMABLE', ['Gas extremadamente inflamable.', 'Contiene gas a presión; puede explotar si se calienta.'], 'UN 1075'],
  ['Hidrógeno', 'H₂', '0|4|0|', 'ghs-inflamable,ghs-gas', 'EXTREMADAMENTE INFLAMABLE', ['Gas extremadamente inflamable.', 'Contiene gas a presión; puede explotar si se calienta.'], 'UN 1049'],
  ['Oxígeno', 'O₂', '0|0|0|OX', 'ghs-comburente,ghs-gas', 'COMBURENTE', ['Puede provocar o agravar un incendio: comburente.', 'Contiene gas a presión; puede explotar si se calienta.'], 'UN 1072'],
  ['Nitrato de amonio', 'NH₄NO₃', '2|0|3|OX', 'ghs-comburente,ghs-nocivo', 'COMBURENTE', ['Puede agravar un incendio: comburente.', 'Provoca irritación ocular grave.', 'Puede explotar con calor o contaminación.'], 'UN 1942'],
  ['Mercurio', 'Hg', '3|0|0|', 'ghs-toxico,ghs-salud,ghs-ambiente', 'ALTAMENTE TÓXICO', ['Mortal en caso de inhalación.', 'Provoca daños en los órganos tras exposiciones prolongadas.', 'Muy tóxico para los organismos acuáticos.'], 'UN 2809'],
  ['Permanganato de potasio', 'KMnO₄', '1|0|0|OX', 'ghs-comburente,ghs-nocivo,ghs-ambiente', 'COMBURENTE', ['Puede agravar un incendio: comburente.', 'Nocivo en caso de ingestión.', 'Muy tóxico para los organismos acuáticos.'], 'UN 1490'],
  ['Sulfato de cobre', 'CuSO₄', '2|0|0|', 'ghs-nocivo,ghs-ambiente', 'NOCIVO', ['Nocivo en caso de ingestión.', 'Provoca irritación cutánea y lesiones oculares graves.', 'Muy tóxico para los organismos acuáticos.'], 'UN 3077'],
  ['Carbonato de sodio', 'Na₂CO₃', '2|0|0|', 'ghs-nocivo', 'IRRITANTE', ['Provoca irritación ocular grave.'], ''],
];

const ALBUM_OF = { p: SS_ALBUMS.pro, m: SS_ALBUMS.epp, w: SS_ALBUMS.adv, f: SS_ALBUMS.inc, e: SS_ALBUMS.eme, i: SS_ALBUMS.inf };
const DANGER = ['w-electrico', 'w-toxico', 'w-explosivo', 'w-radiacion', 'w-caida', 'w-carga'];
// Cartel por señal: en advertencia se usa la rotulación habitual (ATENCIÓN / PELIGRO + descripción)
const cart = (id, album, sid, fmt = 'a3v') => {
  const s = SYMBOLS[sid], k = s.k, w = k === 'w';
  return P(id, 'ssCartel', album, s.n, fmt, { title: w ? (DANGER.includes(sid) ? 'PELIGRO' : 'ATENCIÓN') : s.n.toUpperCase(), body: w ? s.n.toUpperCase() : '', sym: sid, note: 'NTP 399.010-1' });
};
// Extintores por agente: [id, agente, sigla, clases]
const EXT = [['pqs', 'POLVO QUÍMICO SECO', 'PQS', 'A,B,C'], ['pqs-bc', 'POLVO QUÍMICO SECO (BC)', 'PQS', 'B,C'], ['co2', 'DIÓXIDO DE CARBONO', 'CO₂', 'B,C'], ['agua', 'AGUA PRESURIZADA', 'H₂O', 'A'], ['espuma', 'ESPUMA', 'AFFF', 'A,B'], ['k', 'ACETATO DE POTASIO (COCINAS)', 'K', 'K'], ['d', 'POLVO PARA METALES', 'D', 'D']];

export function buildSsomaPresets() {
  const out = [];
  const ES = SS_ALBUMS.ess, F = 'foto';
  // ── Esenciales de un local ──
  const sal = (id, label, sid, title, body, bg) => P(id, 'ssCartel', ES, label, 'a3v', { title, body, sym: sid, note: 'NTP 399.010-1' }, bg);
  out.push(sal('ss-es-salida-der', 'SALIDA →', 'e-flecha', 'SALIDA', '', 'claro'));
  out.push(sal('ss-es-salida-izq', 'SALIDA ←', 'e-flecha-izq', 'SALIDA', '', 'claro'));
  out.push(sal('ss-es-salida-arr', 'SALIDA ↑ (seguir recto)', 'e-flecha-arr', 'SALIDA', '', 'claro'));
  out.push(sal('ss-es-salida-der-f', 'SALIDA → (fotoluminiscente)', 'e-flecha', 'SALIDA', '', F));
  out.push(sal('ss-es-salida-em', 'SALIDA DE EMERGENCIA', 'e-salida', 'SALIDA DE EMERGENCIA', '', 'claro'));
  out.push(sal('ss-es-salida-em-f', 'SALIDA DE EMERGENCIA (fotoluminiscente)', 'e-salida', 'SALIDA DE EMERGENCIA', '', F));
  out.push(sal('ss-es-reunion', 'Punto de reunión', 'e-reunion', 'PUNTO DE REUNIÓN', '', 'claro'));
  out.push(sal('ss-es-sismo', 'Zona segura en caso de sismo', 'e-reunion', 'ZONA SEGURA EN CASO DE SISMO', '', 'claro'));
  out.push(P('ss-es-extintor', 'ssExtintor', ES, 'Extintor PQS (N° y clases ABC)', 'a3v', { badge: 'N° 01', title: 'EXTINTOR', body: 'POLVO QUÍMICO SECO', note: 'PQS', big: 'A,B,C', sideText: 'abajo', sym: 'f-extintor' }));
  out.push(P('ss-es-extintor-f', 'ssExtintor', ES, 'Extintor PQS (fotoluminiscente)', 'a3v', { badge: 'N° 01', title: 'EXTINTOR', body: 'POLVO QUÍMICO SECO', note: 'PQS', big: 'A,B,C', sideText: 'abajo', sym: 'f-extintor' }, F));
  out.push(P('ss-es-botiquin', 'ssCartel', ES, 'Botiquín de primeros auxilios', 'a3v', { title: 'BOTIQUÍN', body: 'PRIMEROS AUXILIOS', sym: 'e-botiquin', note: 'NTP 399.010-1' }));
  out.push(P('ss-es-luz', 'ssCartel', ES, 'Luz de emergencia', 'a3v', { title: 'LUZ DE EMERGENCIA', body: 'Equipo de iluminación de emergencia', sym: '' }));
  out.push(P('ss-es-alarma', 'ssCartel', ES, 'Alarma contra incendios', 'a3v', { title: 'ALARMA CONTRA INCENDIOS', sym: 'f-alarma', note: 'NTP 399.010-1' }));
  out.push(P('ss-es-fumar', 'ssCartel', ES, 'Prohibido fumar', 'a3v', { title: 'PROHIBIDO FUMAR', sym: 'p-fumar', note: 'NTP 399.010-1' }));
  out.push(P('ss-es-ascensor', 'ssCartel', ES, 'No usar el ascensor en caso de incendio', 'a3v', { title: 'NO USAR EL ASCENSOR EN CASO DE INCENDIO', sym: 'p-ascensor' }));
  out.push(P('ss-es-aforo', 'ssCartel', ES, 'Aforo máximo permitido', 'a3h', { title: 'AFORO MÁXIMO', body: 'personas', big: '50', sym: '' }));
  out.push(P('ss-es-telefono', 'ssCartel', ES, 'Teléfono de emergencia', 'a3v', { title: 'TELÉFONO DE EMERGENCIA', body: 'Bomberos 116 · Policía 105 · SAMU 106', sym: 'e-telefono' }));
  // ── Extintores por agente (en Contra incendios) ──
  EXT.forEach(([id, ag, sg, cl]) => out.push(P('ss-x-' + id, 'ssExtintor', SS_ALBUMS.inc, 'Extintor ' + ag.toLowerCase(), 'a3v', { badge: 'N° 01', title: 'EXTINTOR', body: ag, note: sg, big: cl, sideText: 'abajo', sym: 'f-extintor' })));
  // ── Insumos químicos ──
  QUIM.forEach(([name, formula, nfpa, ghs, level, bul, un], i) => out.push(P('ss-q-' + i, 'ssPeligroQuim', SS_ALBUMS.qui, name + ' (' + formula + ')', 'a3h', { badge: 'PELIGRO', title: name.toUpperCase() + '\n(' + formula + ')', big: level, nfpa, sym: ghs, sideText: un, points: bul, note: NOTE_Q })));
  // ── Un cartel por cada señal de la biblioteca ──
  Object.entries(SYMBOLS).forEach(([sid, sy]) => {
    if (sy.k === 'i') { out.push(P('ss-i7-' + sid, 'ssInfo', SS_ALBUMS.inf, sy.n, 'a3v', { title: sy.n.replace(/^Servicios higiénicos: /, '').toUpperCase(), note: ['PF004', 'PF005', 'PF003', 'PF079', 'PF081'].includes(sid) ? 'negro' : 'azul', sym: sid })); return; }
    if (sy.k === 'g' || sid === 'p-vacio' || sid.startsWith('e-flecha') || sid === 'f-extintor') return;
    out.push(cart('ss-s-' + sid, ALBUM_OF[sy.k], sid));
  });
  // ── Información (baños, puertas, áreas) ──
  const INFO = [['ss-i-ingreso', 'Puerta de ingreso', 'PUERTA DE\nINGRESO', 'celeste', ''], ['ss-i-salida', 'Puerta de salida', 'PUERTA DE\nSALIDA', 'celeste', ''], ['ss-i-oficina', 'Oficina', 'OFICINA', 'azul', ''], ['ss-i-almacen', 'Almacén', 'ALMACÉN', 'gris', ''], ['ss-i-recepcion', 'Recepción', 'RECEPCIÓN', 'azul', ''], ['ss-i-reuniones', 'Sala de reuniones', 'SALA DE\nREUNIONES', 'azul', ''], ['ss-i-caja', 'Caja', 'CAJA', 'verde', ''], ['ss-i-comedor', 'Comedor', 'COMEDOR', 'verde', ''], ['ss-i-estac', 'Estacionamiento', 'ESTACIONAMIENTO', 'azul', ''], ['ss-i-tablero', 'Tablero eléctrico', 'TABLERO\nELÉCTRICO', 'amarillo', ''], ['ss-i-autorizado', 'Solo personal autorizado', 'SOLO PERSONAL\nAUTORIZADO', 'rojo', '']];
  INFO.forEach(([id, label, title, color, sym]) => out.push(P(id, 'ssInfo', SS_ALBUMS.inf, label, sym ? 'a3v' : 'a3h', { title, note: color, sym })));
  // ── Paneles y franjas ──
  const PN = SS_ALBUMS.pan;
  out.push(P('ss-pn-epp', 'ssPanel', PN, 'Panel de EPP obligatorio', 'a3h', { title: 'USO DE EPP OBLIGATORIO', points: ['m-guantes|Guantes', 'm-mascarilla|Respirador', 'm-auditiva|Auditivos', 'm-ocular|Gafas', 'm-botas|Botas', 'm-casco|Casco', 'm-overol|Overol'] }));
  out.push(P('ss-pn-ghs', 'ssPanel', PN, 'Pictogramas de peligro SGA/GHS', 'a3h', { title: 'PICTOGRAMAS DE PELIGRO (SGA)', points: ['ghs-explosivo|Explosivo', 'ghs-inflamable|Inflamable', 'ghs-comburente|Comburente', 'ghs-gas|Gas a presión', 'ghs-corrosivo|Corrosivo', 'ghs-toxico|Toxicidad aguda', 'ghs-nocivo|Irritante / nocivo', 'ghs-salud|Peligro para la salud', 'ghs-ambiente|Medio ambiente'] }));
  out.push(P('ss-pn-multi', 'ssMultiple', PN, 'Cartel múltiple: zona de trabajo', 'a3v', { title: 'ZONA DE TRABAJO', note: 'Cumpla con las señales de seguridad.', points: ['w-general|Peligro: zona de trabajo', 'm-casco|Uso obligatorio de casco', 'm-ocular|Uso obligatorio de lentes', 'm-botas|Uso obligatorio de calzado de seguridad', 'p-celular|Prohibido usar celular'] }));
  out.push(P('ss-pn-fr-w', 'ssFranja', PN, 'Franja de peligro (amarillo/negro)', 'a3h', { title: 'ZONA DE PELIGRO', body: 'Acceso restringido a personal autorizado.', sym: 'w-general' }));
  out.push(P('ss-pn-fr-p', 'ssFranja', PN, 'Franja de prohibición (rojo/blanco)', 'a3h', { title: 'PROHIBIDO EL PASO', body: 'Área restringida.', sym: 'p-paso' }));
  out.push(P('ss-pn-fr-m', 'ssFranja', PN, 'Franja de obligación (azul/blanco)', 'a3h', { title: 'USO OBLIGATORIO DE EPP', body: 'En esta zona.', sym: 'm-casco' }));
  out.push(P('ss-pn-fr-e', 'ssFranja', PN, 'Franja de emergencia (verde/blanco)', 'a3h', { title: 'ZONA SEGURA', body: 'Mantenga libre esta zona.', sym: 'e-reunion' }));
  // ── Residuos por color (NTP 900.058) ──
  const RS = SS_ALBUMS.res, NR = 'Código de colores según NTP 900.058: verifique la versión vigente y la rotulación de su empresa.';
  [['azul', 'PAPEL Y CARTÓN', 'Papel, cartón, periódicos'], ['blanco', 'PLÁSTICO', 'Botellas, envases, bolsas'], ['amarillo', 'METAL', 'Latas, tapas, chatarra'], ['verde', 'VIDRIO', 'Botellas y frascos de vidrio'], ['marron', 'ORGÁNICOS', 'Restos de comida y jardín'], ['rojo', 'RESIDUOS PELIGROSOS', 'Pilas, aerosoles, tóner, trapos con aceite'], ['negro', 'NO APROVECHABLES', 'Residuos generales, servilletas, sanitarios']].forEach(([col, t, b]) => out.push(P('ss-r-' + col, 'ssResiduos', RS, 'Tacho ' + col + ': ' + t.toLowerCase(), 'a3v', { title: t, body: b, note: col })));
  out.push(P('ss-r-panel', 'ssResiduos', RS, 'Panel: segregación de residuos (7 colores)', 'a3h', { title: 'SEGREGACIÓN DE RESIDUOS', note: NR, points: ['azul|Papel y cartón|Papel, cartón', 'blanco|Plástico|Botellas, envases', 'amarillo|Metal|Latas, chatarra', 'verde|Vidrio|Botellas, frascos', 'marron|Orgánicos|Restos de comida', 'rojo|Peligrosos|Pilas, aerosoles, tóner', 'negro|No aprovechables|Residuos generales'] }));
  // ── Tuberías ──
  const NP = 'Verifique el color del fluido con NTP 399.012 / ANSI A13.1 y los requisitos de su planta.';
  [['rojo', 'AGUA CONTRA INCENDIO'], ['verde', 'AGUA'], ['azul', 'AIRE COMPRIMIDO'], ['amarillo', 'FLUIDO PELIGROSO'], ['naranja', 'ÁCIDOS Y ÁLCALIS'], ['marron', 'COMBUSTIBLE'], ['gris', 'VAPOR'], ['negro', 'AGUAS RESIDUALES']].forEach(([col, t]) => { out.push(P('ss-tu-' + col, 'ssTuberia', RS, 'Tubería: ' + t.toLowerCase(), 'a3h', { title: t, note: col, sideText: 'derecha', body: NP })); });
  // ── Tránsito interno ──
  const GS = SS_ALBUMS.ges;
  out.push(P('ss-v-pare', 'ssVial', GS, 'PARE (tránsito interno)', 'a3v', { title: 'PARE TOTAL', note: 'pare', body: 'Detenga el vehículo antes de continuar.' }));
  [10, 20, 30, 40].forEach((v) => out.push(P('ss-v-vel' + v, 'ssVial', GS, 'Velocidad máxima ' + v + ' km/h', 'a3v', { title: 'VELOCIDAD MÁXIMA', note: 'velocidad', big: String(v), body: 'km/h en toda el área.' })));
  out.push(P('ss-v-ceda', 'ssVial', GS, 'Ceda el paso', 'a3v', { title: 'CEDA EL PASO', note: 'ceda', body: 'Peatones y equipos en maniobra tienen prioridad.' }));
  // ── Tarjetas de bloqueo y estado ──
  out.push(P('ss-t-loto', 'ssTarjeta', GS, 'Tarjeta de bloqueo LOTO: no operar', 'a3v', { title: 'PELIGRO', body: 'NO OPERAR', note: 'rojo', sym: 'P031', points: ['Fecha', 'Equipo', 'Motivo', 'Responsable', 'Firma'] }));
  out.push(P('ss-t-fuera', 'ssTarjeta', GS, 'Equipo fuera de servicio', 'a3v', { title: 'FUERA DE SERVICIO', body: 'NO USAR', note: 'amarillo', points: ['Fecha', 'Equipo', 'Motivo', 'Responsable'] }));
  out.push(P('ss-t-and-ok', 'ssTarjeta', GS, 'Andamio habilitado (tarjeta verde)', 'a3v', { title: 'ANDAMIO HABILITADO', body: 'USO PERMITIDO', note: 'verde', points: ['Fecha de inspección', 'Carga máxima (kg)', 'Inspector', 'Firma'] }));
  out.push(P('ss-t-and-no', 'ssTarjeta', GS, 'Andamio inhabilitado (tarjeta roja)', 'a3v', { title: 'ANDAMIO INCOMPLETO', body: 'NO USAR', note: 'rojo', points: ['Fecha', 'Motivo', 'Inspector', 'Firma'] }));
  out.push(P('ss-t-personal', 'ssTarjeta', GS, 'Personal trabajando', 'a3v', { title: 'ATENCIÓN', body: 'PERSONAL TRABAJANDO', note: 'amarillo', sym: 'W001', points: ['Área', 'Responsable', 'Teléfono'] }));
  out.push(P('ss-t-mant', 'ssTarjeta', GS, 'Equipo en mantenimiento', 'a3v', { title: 'EN MANTENIMIENTO', body: 'NO ENERGIZAR', note: 'azul', points: ['Fecha', 'Técnico', 'Hasta'] }));
  // ── Áreas con permiso y riesgos naturales ──
  out.push(P('ss-pm-confinado', 'ssFranja', GS, 'Espacio confinado', 'a3h', { title: 'ESPACIO CONFINADO', body: 'Ingreso solo con permiso, medición de gases y vigía.', sym: 'W001' }));
  out.push(P('ss-pm-altura', 'ssFranja', GS, 'Trabajo en altura', 'a3h', { title: 'TRABAJO EN ALTURA', body: 'Arnés y línea de vida obligatorios.', sym: 'W008' }));
  out.push(P('ss-pm-caliente', 'ssFranja', GS, 'Trabajo en caliente', 'a3h', { title: 'TRABAJO EN CALIENTE', body: 'Requiere permiso y extintor a la mano.', sym: 'W021' }));
  out.push(P('ss-pm-restringida', 'ssFranja', GS, 'Área restringida', 'a3h', { title: 'ÁREA RESTRINGIDA', body: 'Solo personal autorizado.', sym: 'P080' }));
  out.push(P('ss-nat-tsunami', 'ssInfo', SS_ALBUMS.eme, 'Zona segura ante tsunami', 'a3h', { title: 'ZONA SEGURA\nANTE TSUNAMI', note: 'verde', body: 'Siga la ruta de evacuación hacia la zona alta.' }));
  out.push(P('ss-nat-inund', 'ssInfo', SS_ALBUMS.eme, 'Ruta de evacuación por inundación', 'a3h', { title: 'RUTA DE EVACUACIÓN\nPOR INUNDACIÓN', note: 'verde' }));
  // ── Plano de evacuación y paneles de obra ──
  out.push(P('ss-pl-evac-h', 'ssPlano', SS_ALBUMS.eme, 'Plano de evacuación (horizontal)', 'a3h', { title: 'PLANO DE EVACUACIÓN', body: 'USTED ESTÁ AQUÍ' }));
  out.push(P('ss-pl-evac-v', 'ssPlano', SS_ALBUMS.eme, 'Plano de evacuación (vertical)', 'a3v', { title: 'PLANO DE EVACUACIÓN', body: 'USTED ESTÁ AQUÍ' }));
  out.push(P('ss-d-dias', 'ssDias', GS, 'Días sin accidentes', 'a3h', { title: 'LLEVAMOS', big: '125', badge: 'DÍAS SIN ACCIDENTES', body: 'Meta del año: 365 días · Récord: 210' }));
  out.push(P('ss-d-oro', 'ssReglas', GS, 'Reglas de oro de seguridad', 'a3v', { title: 'REGLAS DE ORO', note: 'amarillo', points: ['Use siempre su EPP completo.', 'Nunca trabaje bajo los efectos del alcohol o drogas.', 'Bloquee y etiquete antes de intervenir equipos.', 'Reporte todo incidente y condición insegura.', 'Respete las señales y los límites de velocidad.', 'Ante una emergencia, siga la ruta de evacuación.'] }));
  out.push(P('ss-d-politica', 'ssReglas', GS, 'Política de seguridad y salud', 'a3v', { title: 'NUESTRO COMPROMISO SSOMA', note: 'azul', points: ['Cuidar la vida y la salud de todos.', 'Cumplir la normativa legal vigente.', 'Prevenir lesiones, enfermedades e impactos ambientales.', 'Mejorar continuamente el sistema de gestión.'] }));
  // ── Etiquetas SGA para envases (una por insumo químico) ──
  QUIM.forEach(([name, formula, nfpa, ghs, level, bul, un], i) => out.push(P('ss-e-' + i, 'ssEtiqueta', SS_ALBUMS.etq, 'Etiqueta SGA: ' + name, 'a4h', { badge: 'PELIGRO', title: name + ' (' + formula + ')', nfpa, sym: ghs, points: bul.slice(0, 3), body: 'Lea la hoja de datos de seguridad (HDS) antes de usar. Use el EPP indicado. Mantener fuera del alcance de los niños. En caso de contacto con ojos o piel, lave con abundante agua. ' + un + '.', note: 'Proveedor: ………………………………  ·  Teléfono de emergencia: ………………………………' })));
  // ── Paneles por área de trabajo ──
  const SE = SS_ALBUMS.sec, mu = (id, label, title, note, points) => out.push(P(id, 'ssMultiple', SE, label, 'a3v', { title, note, points }));
  mu('ss-sec-obra', 'Ingreso a obra (construcción)', 'INGRESO A OBRA', 'Cumpla con las normas de seguridad de la obra.', ['M014|Uso obligatorio de casco', 'M015|Uso obligatorio de chaleco reflectivo', 'M008|Uso obligatorio de botas de seguridad', 'M004|Uso obligatorio de lentes', 'W014|Cuidado con vehículos y maquinaria', 'P013|Prohibido usar celular en zona de trabajo']);
  mu('ss-sec-lab', 'Laboratorio', 'LABORATORIO', 'Antes de ingresar, lea las normas del laboratorio.', ['M059|Uso obligatorio de bata', 'M004|Uso obligatorio de lentes', 'M009|Uso obligatorio de guantes', 'M011|Lávese las manos al salir', 'P022|Prohibido comer o beber', 'W016|Sustancias tóxicas']);
  mu('ss-sec-cocina', 'Cocina / industria alimentaria', 'ÁREA DE ALIMENTOS', 'Buenas prácticas de manipulación.', ['M011|Lávese las manos', 'M061|Desinfecte sus manos', 'M010|Use ropa de protección', 'P002|Prohibido fumar', 'W017|Superficie caliente', 'W022|Objetos punzocortantes']);
  mu('ss-sec-taller', 'Taller mecánico', 'TALLER', 'Mantenga el orden y la limpieza.', ['M004|Uso obligatorio de lentes', 'M003|Protección auditiva obligatoria', 'M009|Uso obligatorio de guantes', 'M008|Calzado de seguridad', 'W019|Peligro de aplastamiento', 'W021|Materiales inflamables', 'P002|Prohibido fumar']);
  mu('ss-sec-soldadura', 'Soldadura / trabajo en caliente', 'ÁREA DE SOLDADURA', 'Trabajo en caliente con permiso.', ['M019|Máscara de soldador', 'M009|Guantes de protección', 'M026|Mandil de protección', 'W017|Superficie caliente', 'W021|Materiales inflamables', 'P003|Prohibido hacer fuego sin permiso']);
  mu('ss-sec-almacen', 'Almacén', 'ALMACÉN', 'Apile con seguridad.', ['M014|Uso obligatorio de casco', 'M008|Calzado de seguridad', 'M015|Chaleco reflectivo', 'W014|Tránsito de montacargas', 'W015|Cargas suspendidas', 'P002|Prohibido fumar']);
  mu('ss-sec-hospital', 'Hospital / bioseguridad', 'BIOSEGURIDAD', 'Aplique las precauciones estándar.', ['M016|Uso obligatorio de mascarilla', 'M009|Uso obligatorio de guantes', 'M061|Desinfecte sus manos', 'M011|Lávese las manos', 'W009|Riesgo biológico', 'M059|Bata de laboratorio']);
  mu('ss-sec-electrico', 'Cuarto eléctrico', 'CUARTO ELÉCTRICO', 'Acceso solo para personal calificado.', ['W012|Riesgo eléctrico', 'P080|Prohibido el acceso a personal no autorizado', 'M009|Guantes de protección', 'M004|Protección ocular', 'P011|No apagar con agua']);
  mu('ss-sec-quimicos', 'Almacén de químicos', 'ALMACÉN DE QUÍMICOS', 'Conozca la hoja de datos de seguridad (HDS).', ['W016|Sustancias tóxicas', 'W023|Sustancias corrosivas', 'W021|Materiales inflamables', 'M017|Protección respiratoria', 'M009|Guantes de protección', 'M004|Protección ocular', 'P002|Prohibido fumar']);
  mu('ss-sec-mina', 'Mina / superficie', 'ZONA DE OPERACIÓN MINA', 'Respete las reglas de seguridad de la operación.', ['M014|Casco', 'M004|Lentes', 'M003|Protección auditiva', 'M017|Protección respiratoria', 'M015|Chaleco reflectivo', 'M008|Botas de seguridad', 'W014|Vehículos pesados']);
  // ── Guías y números de emergencia ──
  const GU = SS_ALBUMS.gui, rg = (id, label, title, note, points) => out.push(P(id, 'ssReglas', GU, label, 'a3v', { title, note, points }));
  rg('ss-g-num', 'Números de emergencia (Perú)', 'NÚMEROS DE EMERGENCIA', 'rojo', ['Bomberos: 116', 'Policía Nacional: 105', 'SAMU (ambulancia): 106', 'Defensa Civil: 115', 'EsSalud emergencias: 117', 'Agregue aquí los de su empresa y su sede']);
  rg('ss-g-sismo', 'Qué hacer en caso de sismo', 'EN CASO DE SISMO', 'verde', ['Mantenga la calma y no corra.', 'Aléjese de ventanas, vidrios y estantes.', 'Ubíquese en la zona segura señalizada.', 'Terminado el movimiento, evacúe por la ruta señalizada.', 'No use el ascensor.', 'Diríjase al punto de reunión.']);
  rg('ss-g-incendio', 'Qué hacer en caso de incendio', 'EN CASO DE INCENDIO', 'rojo', ['Active la alarma y avise a su brigada.', 'Si el fuego es pequeño y sabe usarlo, use el extintor.', 'Corte la energía si es seguro hacerlo.', 'Evacúe por la ruta señalizada, sin correr.', 'Agáchese si hay humo; cubra su nariz.', 'No use el ascensor. Vaya al punto de reunión.']);
  rg('ss-g-extintor', 'Cómo usar un extintor (PASS)', 'USO DEL EXTINTOR', 'rojo', ['JALAR el seguro.', 'APUNTAR la boquilla a la base del fuego.', 'APRETAR la palanca.', 'BARRER de lado a lado, a 2–3 m del fuego.']);
  rg('ss-g-manos', 'Lavado de manos', 'LAVADO DE MANOS', 'azul', ['Moje sus manos con agua.', 'Aplique jabón y frote palmas, dorso y entre los dedos.', 'Frote uñas y muñecas durante 20 segundos.', 'Enjuague con abundante agua.', 'Seque con papel descartable.', 'Cierre el caño con el papel.']);
  rg('ss-g-primeros', 'Primeros auxilios: pasos básicos', 'PRIMEROS AUXILIOS', 'verde', ['Evalúe la escena: su seguridad primero.', 'Llame al 106 (SAMU) o a su brigada.', 'No mueva al herido si sospecha lesión de columna.', 'Controle sangrados con presión directa.', 'Mantenga a la persona abrigada y tranquila.', 'Espere a los equipos de emergencia.']);
  // ── Tarjetas adicionales ──
  const GS2 = SS_ALBUMS.ges;
  out.push(P('ss-t-ext-insp', 'ssTarjeta', GS2, 'Tarjeta de inspección de extintor', 'a3v', { title: 'EXTINTOR', body: 'INSPECCIÓN MENSUAL', note: 'rojo', sym: 'F001', points: ['N° de extintor', 'Fecha de inspección', 'Próxima recarga', 'Inspector'] }));
  out.push(P('ss-t-herr', 'ssTarjeta', GS2, 'Herramienta inspeccionada', 'a3v', { title: 'INSPECCIONADO', body: 'APTO PARA USO', note: 'verde', points: ['Equipo / herramienta', 'Mes y año', 'Inspector', 'Firma'] }));
  out.push(P('ss-t-personal-loto', 'ssTarjeta', GS2, 'Tarjeta personal de bloqueo', 'a3v', { title: 'PELIGRO', body: 'PERSONA TRABAJANDO · NO ENERGIZAR', note: 'rojo', points: ['Nombre', 'Área', 'Fecha', 'Teléfono'] }));
  return out.filter((p) => !p.content.sym || p.content.sym.split(',').every((q) => !q.trim() || SYMBOLS[q.trim()]));
}
