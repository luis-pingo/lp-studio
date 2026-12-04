// SVG → PNG en la resolución exacta del formato, 100 % en el navegador.
export function svgToUrl(svg) {
  return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
}

export function loadImage(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('No se pudo cargar la imagen'));
    im.src = url;
  });
}

export async function svgToPng(svg, w, h) {
  const url = svgToUrl(svg);
  try {
    const im = await loadImage(url);
    if (im.decode) await im.decode().catch(() => {});
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const x = cv.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(im, 0, 0, w, h);
    return await new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('Canvas vacío'))), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}

/** Lee un archivo de imagen y lo reduce (lado máximo) para mantener el SVG ligero.
 * Respeta transparencia para PNG, WebP y cualquier formato con alpha (evita poner fondo blanco).
 */
export async function fileToDataUrl(file, maxSide = 1800, type = null, q = 0.92) {
  const isStrictJpeg = (file.type === 'image/jpeg' || /\.jpe?g$/i.test(file.name || '')) && file.type !== 'image/png' && !/\.png$/i.test(file.name || '');
  const outType = type || (isStrictJpeg ? 'image/jpeg' : 'image/png');
  const url = URL.createObjectURL(file);
  try {
    const im = await loadImage(url);
    const k = Math.min(1, maxSide / Math.max(im.naturalWidth, im.naturalHeight));
    const cv = document.createElement('canvas');
    cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
    const x = cv.getContext('2d');
    x.clearRect(0, 0, cv.width, cv.height);
    x.drawImage(im, 0, 0, cv.width, cv.height);
    return cv.toDataURL(outType, q);
  } finally { URL.revokeObjectURL(url); }
}

export function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/** Corta un PNG en una cuadrícula n×n (izq→der, arriba→abajo). */
export async function sliceGrid(blob, cols = 2, rows = cols) {
  const bmp = await createImageBitmap(blob), w = bmp.width / cols, h = bmp.height / rows, out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    cv.getContext('2d').drawImage(bmp, c * w, r * h, w, h, 0, 0, w, h);
    out.push(await new Promise((res) => cv.toBlob(res, 'image/png')));
  }
  return out;
}
