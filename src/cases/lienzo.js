import { doc, scene, footer } from '../engine/svg.js';

export default {
  id: 'lienzo', formats: ['retrato', 'cuadrado', 'historia', 'portada', 'mosaico', 'mosaico2'], name: 'Lienzo en blanco', desc: 'Empieza de cero: fondo, foto, textos, figuras, iconos y tu logo donde quieras.',
  render(c) {
    let s = scene(c, 0, 0, c.W, c.H);
    if (c.footerStyle && c.footerStyle !== 'auto' && c.footerStyle !== 'ninguno') s += footer(c, {});
    return doc(c, '', s);
  },
};
