// Las plantillas de las campañas de temporada también viven en el catálogo de Plantillas (un libro por festividad).
import { SEASONS } from '../seasons.js';
import { LOOKS } from './looks.js';

export const CAMP_GROUP = 'Campañas';
export const CAMP_ALBUMS = Object.fromEntries(SEASONS.map((s) => [s.id, CAMP_GROUP + ' · ' + s.name]));
const base = { badge: '', title: '', body: '', big: '', note: '', sideText: '', points: [], sym: '', nfpa: '' };
const SAMPLE = { name: 'Tu negocio', slogan: 'Tu eslogan', phone: '999 000 000', address: 'Av. Principal 123', offer: '' };
const PHOTOS = ['grupo', 'plato', 'ciudad', 'flores'];

export function buildCampaignPresets() {
  const out = [];
  SEASONS.forEach((s) => s.recipes.forEach((r, i) => {
    const id = 'camp-' + s.id + '-' + i;
    out.push({ id, case: r.case, rubro: CAMP_ALBUMS[s.id], label: r.label, fmt: r.fmt, bg: r.bg, content: { ...base, ...r.c(SAMPLE) } });
    LOOKS[id] = { photo: r.photo ? PHOTOS[i % PHOTOS.length] : undefined, photos: r.photo ? [PHOTOS[(i + 1) % PHOTOS.length], PHOTOS[(i + 2) % PHOTOS.length]] : [], foot: 'ninguno', colors: s.own ? null : s.pal };
  }));
  return out;
}
