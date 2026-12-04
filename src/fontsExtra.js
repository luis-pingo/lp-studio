// Tipografías de diseño extra: se descargan de Google Fonts al elegirlas y se incrustan en la imagen exportada.
import { FONTS } from './fonts.js';

export const FONT_LIST = [
  { name: 'Archivo', tag: 'Moderna', builtin: true },
  { name: 'Barlow Condensed', tag: 'Condensada', builtin: true },
  { name: 'Playfair Display', tag: 'Serif elegante', builtin: true },
  { name: 'Anton', tag: 'Impacto', w: 400 },
  { name: 'Bebas Neue', tag: 'Cartel', w: 400 },
  { name: 'Oswald', tag: 'Titular', w: 700 },
  { name: 'Montserrat', tag: 'Geométrica', w: 800 },
  { name: 'Poppins', tag: 'Redonda', w: 700 },
  { name: 'Archivo Black', tag: 'Ultra negra', w: 400 },
  { name: 'Abril Fatface', tag: 'Revista', w: 400 },
  { name: 'Righteous', tag: 'Retro', w: 400 },
  { name: 'Bangers', tag: 'Cómic', w: 400 },
  { name: 'Permanent Marker', tag: 'Marcador', w: 400 },
  { name: 'Pacifico', tag: 'Cursiva', w: 400 },
  { name: 'Lobster', tag: 'Cursiva fuerte', w: 400 },
  { name: 'Dancing Script', tag: 'Caligrafía', w: 700 },
  { name: 'Caveat', tag: 'Manuscrita', w: 700 },
  { name: 'Lilita One', tag: 'Redonda gruesa', w: 400 },
  { name: 'Great Vibes', tag: 'Caligrafía fina', w: 400 },
  { name: 'Merriweather', tag: 'Serif lectura', w: 900 },
];

let linked = false;
/** Vista previa de los nombres en el selector (solo necesita internet; el diseño no depende de esto). */
export function linkPreviewFonts() {
  if (linked) return; linked = true;
  const fam = FONT_LIST.filter((f) => !f.builtin).map((f) => 'family=' + f.name.replace(/ /g, '+')).join('&');
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + fam + '&display=swap'; document.head.appendChild(l);
}

const b64 = (buf) => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };

/** Garantiza que la tipografía esté incrustable. Devuelve true si está lista. */
export async function ensureFont(name) {
  if (FONTS[name]) return true;
  const def = FONT_LIST.find((f) => f.name === name); if (!def) return false;
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + ':wght@' + def.w + '&display=swap')).text();
    let url = '', m; const re = /\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g;
    while ((m = re.exec(css))) { if (m[1] === 'latin') { const u = /url\(([^)]+)\)/.exec(m[2]); if (u) url = u[1].replace(/['"]/g, ''); } }
    if (!url) { const u = /url\(([^)]+)\)/.exec(css); if (u) url = u[1].replace(/['"]/g, ''); }
    if (!url) return false;
    const buf = await (await fetch(url)).arrayBuffer();
    FONTS[name] = { b64: b64(buf), weight: String(def.w) };
    return true;
  } catch { return false; }
}
