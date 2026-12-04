# LP Studio · Generador de flyers con marca real

**ES** · Genera flyers y publicaciones (1080×1080, 1080×1920, 1200×630) con tu logo, colores, eslogan y teléfonos **exactos**. Todo ocurre en el navegador: sin servidor, sin base de datos, costo $0. La IA es opcional (tu propia API key de Gemini) y nunca toca la marca.

**EN** · Browser-only flyer generator. Templates are plain SVG rendered to PNG at the exact format size; brand data (logo, colors, phones) is drawn deterministically, so nothing gets distorted. Optional BYOK Gemini for copy/scene.

## Probar en local

```bash
node serve.mjs        # http://localhost:5173
```

No hay dependencias ni paso de build: son módulos ES estáticos (sirve en GitHub Pages / Cloudflare Pages).

## Estructura

```
index.html · styles.css · serve.mjs
src/
  main.js            UI: catálogo, editor, exportación
  ai.js              Gemini BYOK (opcional)
  fonts.js           Archivo (SIL OFL) embebida en base64
  engine/            util (color, texto), svg (zócalo, fondos, escena), raster (SVG→PNG)
  cases/             una plantilla por caso: efemeride, panel, callouts, tips, solucion, banner
  data/              presets del catálogo, calendario de fechas peruanas
assets/fotos/        pack de fotos libres (manifest propio; sólo fotos con licencia clara)
legacy/              prototipo inicial
```

## Añadir un caso nuevo

Crea `src/cases/mi-caso.js` exportando `{ id, name, desc, render(ctx) }` (usa `scene`, `footer`, `badge`, `fit`…), regístralo en `src/cases/index.js` y añade muestras en `src/data/presets.js`.

## Privacidad

La marca se guarda en `localStorage`. La API key (si la usas) también y se envía directo a Google. "Quitar fondo" descarga un modelo desde jsDelivr la primera vez (opcional); la foto no sale de tu equipo.

## Créditos

- Pictogramas de seguridad: ISO 7010 / ISO 7001 / SGA (SVG de Wikimedia Commons, dominio público / CC0). NFPA 704 dibujado por código.
- Tipografías: Archivo, Barlow Condensed, Playfair Display (SIL OFL, embebidas); fuentes decorativas de Navidad (Google Fonts, SIL OFL) se descargan al generar la campaña.
- Bandera del Perú con escudo: «Flag of Peru (state).svg» de Wikimedia Commons (dominio público), embebida en `src/data/peruFlag.js`.
- Silueta del Perú: Natural Earth 1:50m (dominio público), simplificada en `src/data/peruMap.js`.
- Ilustraciones de Navidad y demás motivos: vectores propios dibujados por código.

## Contribuir

LP Studio es un proyecto abierto y comunitario. Lee [CONTRIBUTING.md](CONTRIBUTING.md) para empezar.
