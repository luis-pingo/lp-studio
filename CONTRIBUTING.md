# Cómo colaborar en LP Studio

LP Studio es una herramienta abierta y comunitaria para crear publicidad con la marca real de cada negocio. Cualquiera puede aportar.

## Qué puedes aportar
- **Plantillas nuevas** (`src/cases/`): un archivo por familia; registra el caso en `src/cases/index.js`.
- **Campañas de temporada** (`src/seasons.js`) y **catálogos** (`src/data/`).
- **Herramientas del editor** (`src/editor/`, `src/main.js`) y accesibilidad.
- **Señalización SSOMA** (`src/ssoma/`): solo pictogramas oficiales (ISO 7010 / ISO 7001 / SGA), sin redibujarlos.

## Reglas del proyecto
1. **Nada dibujado a mano si ya existe oficial y libre**: banderas, escudos, mapas, pictogramas. Usa el archivo real y acredita la fuente y la licencia en el README.
2. **Sin datos personales ni de terceros** en el código, los textos de ejemplo o las imágenes. Los ejemplos usan «Tu negocio».
3. **Solo recursos con licencia clara** (dominio público, CC0, SIL OFL u otra compatible). Anota la licencia.
4. **100 % en el navegador**: sin servidor ni base de datos.
5. Cada texto de una plantilla debe poder editarse en el editor, con Enter para líneas nuevas.

## Probar en local
```bash
node serve.mjs   # http://localhost:5173
```

## Antes de enviar un cambio
- Abre la plantilla en el editor y prueba: editar cada texto, tamaño, negrita, color, tipografía, mover, capas, deshacer y exportar PNG.
- Revisa que no haya errores en la consola del navegador.
