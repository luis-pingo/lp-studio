import { readFileSync, writeFileSync } from 'node:fs';
const b = (f) => readFileSync(new URL('../src/assets/' + f, import.meta.url)).toString('base64');
writeFileSync(new URL('../src/fonts.js', import.meta.url), `// Generado por tools/embed-font.mjs · Archivo, Barlow Condensed y Playfair Display (SIL OFL 1.1), subconjunto latino.
export const FONT_B64 = '${b('archivo-latin.woff2')}';
export const FONTS = {
  Archivo: { b64: FONT_B64, weight: '100 900' },
  'Barlow Condensed': { b64: '${b('barlow-condensed-800.woff2')}', weight: '800' },
  'Playfair Display': { b64: '${b('playfair-800.woff2')}', weight: '800' },
};
`);
console.log('fonts.js listo');
