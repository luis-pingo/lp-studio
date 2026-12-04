import { SYMBOLS, KINDS } from './ssoma/symbols.js';
import { signSvg } from './ssoma/signs.js';
import { FONT_LIST, ensureFont, linkPreviewFonts } from './fontsExtra.js';
import { BGFX_DEFAULT } from './engine/bgfx.js';
import { CASES, caseById } from './cases/index.js';
import { PRESETS, RUBROS } from './data/presets.js';
import { upcoming, fmtDate } from './data/holidays.js';
import { FORMATS, BACKGROUNDS, makeCtx } from './engine/svg.js';
import { svgToUrl, svgToPng, fileToDataUrl, download, loadImage, sliceGrid } from './engine/raster.js';
import { makeZip } from './engine/zip.js';
import { contrast, textOn } from './engine/util.js';
import { FONTS } from './fonts.js';
import * as ai from './ai.js';
import { LOOKS, FOOTERS } from './data/looks.js';
import { setHighlight } from './engine/parts.js';
import { initHome } from './home.js';
let addExtraRef = null, ctxKey = "";
const SLIDE_KEYS = ['caseId', 'content', 'photo', 'photos', 'photoDim', 'pos', 'tint', 'fitMode', 'bg', 'bgA', 'bgB', 'footer', 'off', 'hide', 'extras', 'xid', 'isSample', 'layerOrder', 'feather', 'fx', 'imgFx', 'txtFx', 'bgFx', 'txtOv'];
const DEEP = new Set(['txtOv', 'content', 'pos', 'off', 'hide', 'extras', 'layerOrder', 'fx', 'imgFx', 'txtFx', 'bgFx']);
import { arrange, applyOffsets, blockBox, BLOCK_NAMES } from './editor/blocks.js';
const withFonts = (svg) => { const used = new Set([...Object.values(S.txtFx || {}).map((f) => f && f.font), ...(S.extras || []).map((e) => e.font)].filter(Boolean)); let add = ''; used.forEach((n) => { const f = FONTS[n]; if (f && !svg.includes("font-family:'" + n + "'")) add += "@font-face{font-family:'" + n + "';font-weight:" + f.weight + ";src:url(data:font/woff2;base64," + f.b64 + ") format('woff2')}"; }); return add ? svg.replace('</style>', add + '</style>') : svg; };
const arr = () => { setHighlight(S.hl); return withFonts(arrange(prepareTexts(renderSvg(S.caseId), S.txtOv), S.content, S.off, { hide: S.hide, extras: S.extras, layerOrder: S.layerOrder, imgFx: S.imgFx || {}, txtFx: S.txtFx || {}, photo: S.photo || '', bgFx: S.bgFx || null })); };
import { scanTexts, scanRich, prepareTexts, BLOCK_NAMES as TS_BLOCKS } from './editor/textslots.js';
import { sampleUrl, SAMPLE_DIM } from './data/samples.js';

const $ = (s, r = document) => r.querySelector(s);
const BRAND_KEY = 'lps_brand_v1';
const DEFAULT_BRAND = { name: 'Tu Marca', slogan: 'Tu eslogan aquí', phone1: '999 000 000', phone2: '', logo: '', logoStyle: 'caja', primary: '#d6281c', accent: '#eab308' };
const PALETTES = [['Identidad LP', '#d6281c', '#eab308'], ['Azul y lima', '#2447b8', '#e6ee1d'], ['Neón rojo y violeta', '#7a1fd1', '#e5173f'], ['Tinta y rojo', '#111315', '#d6281c'], ['Rojo y tinta', '#d6281c', '#111315'], ['Granate y oro', '#8f1d14', '#eab308'], ['Negro y dorado', '#111315', '#eab308'], ['Rojo y crema', '#d6281c', '#f3e6c8'], ['Azul y oro', '#1d4ed8', '#eab308'], ['Verde y lima', '#0f6b4f', '#a3c63a'], ['Naranja y marrón', '#e86a10', '#5a2d0c'], ['Morado y rosa', '#5b2a86', '#f0529c'], ['Celeste y rojo', '#0b7fb8', '#e0382d'], ['Naranja y amarillo', '#e8430a', '#ffc400'], ['Celeste y marino', '#3b82e6', '#0a2a78'], ['Azul eléctrico y rosa', '#2b19d9', '#ff2e93'], ['Crema y marino', '#fbe1a0', '#16275f'], ['Crema y dorado', '#fbe9c4', '#c98a1b'], ['Vino y amarillo', '#7a0f2a', '#ffd400'], ['Verde y amarillo', '#0f6b2f', '#f2c200'], ['Granate y oliva', '#8d1a1a', '#6b6a52'], ['Durazno y rojo', '#f0a283', '#e8232a'], ['Verde David', '#0f6b2f', '#eab308'], ['Naranja vivo', '#ff4a12', '#ffffff'], ['Turquesa y violeta', '#0fbdbd', '#3b1a8f'], ['Rojo Honda', '#d4101c', '#ffffff'], ['Lila y rosa', '#6f55b0', '#f2a0a0'], ['Cobre oscuro', '#3a2417', '#d9a15a'], ['Verde y naranja', '#4f8a2b', '#f08a1c'], ['Lila salud', '#7b5fb5', '#f6cf24'], ['Verde y marrón', '#8dc63f', '#6b4423'], ['Naranja pastilla', '#1a1a1a', '#f9a21b'], ['Azul corporativo', '#1565d8', '#f2b705'], ['Rosa gamer', '#ff1b8d', '#25d9c4'], ['Rosa fiesta', '#e0526f', '#ffd1dc'], ['Naranja gamer', '#1a0d08', '#ff6a13'], ['Neón cian y rosa', '#16e0f0', '#ff3fb4'], ['Verde consejo', '#4aa63a', '#2f3d44'], ['Rojo y azul tienda', '#e0171f', '#1b57c8']];
const BLANK = { badge: '', title: '', body: '', points: [], big: '', note: '', sideText: '', sym: '', nfpa: '' };

const loadBrand = () => { try { return { ...DEFAULT_BRAND, ...JSON.parse(localStorage.getItem(BRAND_KEY) || '{}') }; } catch { return { ...DEFAULT_BRAND }; } };
const WM_KEY = 'lps_wm_v1';
const DEFAULT_WM = { mode: 'off', op: 0.14, size: 0.28, tone: 'original', img: '' };
function loadWm() { try { return { ...DEFAULT_WM, ...JSON.parse(localStorage.getItem(WM_KEY) || '{}') }; } catch { return { ...DEFAULT_WM }; } }
const saveWm = () => { try { localStorage.setItem(WM_KEY, JSON.stringify(S.wm)); } catch { /* sin almacenamiento */ } };
const hasSavedBrand = () => { try { return !!localStorage.getItem(BRAND_KEY); } catch { return false; } };
const saveBrand = () => { S.brandCustom = true; try { localStorage.setItem(BRAND_KEY, JSON.stringify(S.brand)); } catch { /* sin almacenamiento */ } };

const S = { txtOv: {}, view: 'home', fmt: 'retrato', rubro: 'Todos', group: '', q: '', brand: loadBrand(), brandCustom: hasSavedBrand(), footer: 'auto', isSample: false, preset: null, content: null, hl: '#ffe600', bgA: '#ffffff', bgB: '#111315', wm: loadWm(), off: {}, hide: {}, extras: [], xid: 0, sel: null, photo: '', photos: [], photoDim: null, pos: { x: 0.5, y: 0.5, z: 1 }, tint: 0, fitMode: 'blur', feather: 'none', fx: { blur: 0, gray: false, op: 1, veil: '#ffffff', veilOp: 0, fadeAmt: 0.32 }, bg: 'rayos', caseId: 'efemeride', layerOrder: [] };

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); }

async function ready() {
  await Promise.all(Object.entries(FONTS).map(async ([n, f]) => { const ff = new FontFace(n, `url(data:font/woff2;base64,${f.b64})`, { weight: f.weight }); document.fonts.add(await ff.load()); }));
}

const ctxFor = (over = {}) => makeCtx({ fmt: S.fmt, brand: S.brand, content: S.content, photo: S.photo, photos: S.photos, photoDim: S.photoDim, pos: S.pos, tint: S.tint, fit: S.fitMode, feather: S.feather, fx: S.fx, bg: S.bg, footerStyle: S.footer, wm: S.wm, bgA: S.bgA, bgB: S.bgB, ...over });
const renderSvg = (caseId, over) => caseById(caseId).render(ctxFor(over));

/* ───────────── Catálogo ───────────── */
function chips(el, items, cur, on) {
  el.innerHTML = items.map(([v, l]) => `<button class="chip" type="button" aria-pressed="${v === cur}" data-v="${v}">${l}</button>`).join('');
  el.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) on(b.dataset.v); };
}

const snap = () => { const o = {}; SLIDE_KEYS.forEach((k) => { o[k] = DEEP.has(k) ? JSON.parse(JSON.stringify(S[k])) : S[k]; }); return o; };
const restore = (o) => { SLIDE_KEYS.forEach((k) => { S[k] = DEEP.has(k) ? JSON.parse(JSON.stringify(o[k])) : o[k]; }); };
function renderSlides() {
  const el = $('#slides'); if (!el) return;
  el.innerHTML = S.slides.map((_, i) => '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === S.cur) + '">Lámina ' + (i + 1) + '</button>').join('') + '<button type="button" class="btn ghost" data-act="add" title="Añade una lámina copia de la actual">+ Lámina</button>' + (S.slides.length > 1 ? '<button type="button" class="btn ghost" data-act="del">Quitar esta</button>' : '');
  el.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    S.slides[S.cur] = snap();
    if (b.dataset.act === 'add') { S.slides.splice(S.cur + 1, 0, snap()); S.cur++; }
    else if (b.dataset.act === 'del') { S.slides.splice(S.cur, 1); S.cur = Math.max(0, S.cur - 1); restore(S.slides[S.cur]); }
    else if (b.dataset.i != null) { S.cur = +b.dataset.i; restore(S.slides[S.cur]); }
    S.sel = null; syncInputs(); draw(); renderSlides();
  };
  $('#dlDim').textContent = S.slides.length > 1 ? S.slides.length + ' láminas (.zip)' : FORMATS[S.fmt].dim;
}
const urls = [];
function blankCard() {
  const f = FORMATS[S.fmt], m = Math.min(f.w, f.h);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + f.w + ' ' + f.h + '" width="' + f.w + '" height="' + f.h + '"><rect width="100%" height="100%" fill="#fff"/><rect x="' + m * 0.04 + '" y="' + m * 0.04 + '" width="' + (f.w - m * 0.08) + '" height="' + (f.h - m * 0.08) + '" rx="' + m * 0.03 + '" fill="none" stroke="#d6281c" stroke-width="' + m * 0.008 + '" stroke-dasharray="' + m * 0.03 + ' ' + m * 0.02 + '"/><path d="M' + f.w / 2 + ',' + (f.h / 2 - m * 0.1) + ' V' + (f.h / 2 + m * 0.1) + ' M' + (f.w / 2 - m * 0.1) + ',' + f.h / 2 + ' H' + (f.w / 2 + m * 0.1) + '" stroke="#d6281c" stroke-width="' + m * 0.022 + '" stroke-linecap="round"/></svg>';
}
const lookBrand = (lk) => (S.brandCustom ? S.brand : lk.colors ? { ...S.brand, ...lk.colors } : lk.pal == null ? S.brand : { ...S.brand, primary: PALETTES[lk.pal][1], accent: PALETTES[lk.pal][2] });
let catIO = null;
function renderCatalog() {
  renderCrumbs(); if (S.afterShow) S.afterShow();
  if (FORMATS[S.fmt] && FORMATS[S.fmt].extra) S.fmt = 'retrato';
  chips($('#fFormat'), Object.values(FORMATS).filter((f) => !f.extra).map((f) => [f.id, `${f.label} ${f.dim}`]), S.fmt, (v) => { S.fmt = v; renderCatalog(); });
  const grpOf = (r) => (r.includes(' · ') ? r.split(' · ')[0] : ''), chipItems = []; RUBROS.forEach((r) => { const g = grpOf(r); if (!g) chipItems.push([r, r]); else if (!chipItems.some((x) => x[0] === 'grp:' + g)) chipItems.push(['grp:' + g, g]); });
  chips($('#fRubro'), chipItems, S.group ? 'grp:' + S.group : (grpOf(S.rubro) ? 'grp:' + grpOf(S.rubro) : S.rubro), (v) => { if (v.startsWith('grp:')) { S.group = v.slice(4); S.rubro = 'Todos'; S.flat = false; } else { S.group = ''; S.rubro = v; if (v === 'Todos') S.flat = false; } renderCatalog(); });
  const q = S.q.trim().toLowerCase();
  const list = PRESETS.filter((p) => { const fm = caseById(p.case).formats; return fm ? fm.includes(S.fmt) : !FORMATS[S.fmt].grid; }) .filter((p) => (S.rubro === 'Todos' || p.rubro === S.rubro || p.rubro === '*') && (!q || [p.label, p.rubro, caseById(p.case).name, p.content.title].join(' ').toLowerCase().includes(q)));
  urls.splice(0).forEach(URL.revokeObjectURL);
  const grid = $('#grid');
  if (!list.length) { grid.innerHTML = '<p class="empty">Sin resultados. Prueba con otro rubro o palabra.</p>'; return; }
  grid.innerHTML = '';
  grid.classList.remove('shelf'); setDark(!lampOn);
  if (catIO) catIO.disconnect();
  if (S.rubro === 'Todos' && !q && !S.flat) { grid.classList.add('shelf'); renderShelf(list, grid); return; }
  if (S.rubro !== 'Todos' && !q) { const back = document.createElement('div'); back.className = 'album-back'; const g0 = S.rubro.includes(' · ') ? S.rubro.split(' · ')[0] : ''; back.innerHTML = '<button type="button" class="btn">← ' + (g0 || 'Todos los álbumes') + '</button>'; back.firstChild.onclick = () => { S.rubro = 'Todos'; S.flat = false; S.group = g0; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); }; grid.appendChild(back); }
  const fm0 = FORMATS[S.fmt], ratio0 = fm0.w && fm0.h ? fm0.w / fm0.h : 4 / 5, ratioOf = (p) => { const f = FORMATS[p.fmt || S.fmt] || fm0; return f.w && f.h ? f.w / f.h : ratio0; };
  if (catIO) catIO.disconnect();
  const paint = (b, p) => {
    const lk = LOOKS[p.id] || {};
    const svg = p.case === 'lienzo' ? blankCard() : renderSvg(p.case, { content: { ...BLANK, ...p.content }, brand: lookBrand(lk), photo: sampleUrl(lk.photo), photoDim: SAMPLE_DIM, photos: (lk.photos || []).map(sampleUrl), pos: { x: 0.5, y: 0.5, z: 1 }, tint: lk.photo ? 0.1 : 0, fit: 'cover', footerStyle: lk.foot || 'auto', wm: { mode: 'off' }, bg: p.bg, fmt: p.fmt || S.fmt });
    const u = svgToUrl(svg); urls.push(u);
    const img = new Image(); img.alt = 'Muestra: ' + p.label; img.decoding = 'async';
    img.onload = () => { b.classList.add('ready'); };
    img.src = u; b.querySelector('.thumb').appendChild(img);
  };
  const jobs = new Map();
  catIO = new IntersectionObserver((ents) => {
    ents.filter((x) => x.isIntersecting).forEach((x) => { catIO.unobserve(x.target); const j = jobs.get(x.target); if (j) { jobs.delete(x.target); setTimeout(() => paint(x.target, j), (j._d || 0)); } });
  }, { rootMargin: '400px 0px' });
  const grouped = S.rubro === 'Todos' && !q;
  if (grouped) { const ord = RUBROS.slice(1), ix = (r) => (r === '*' ? -1 : ord.indexOf(r) < 0 ? 99 : ord.indexOf(r)); list.sort((x, y) => ix(x.rubro) - ix(y.rubro)); }
  let seq = 0;
  const mkCard = (p) => {
    const b = document.createElement('button');
    b.className = 'card'; b.type = 'button';
    b.innerHTML = `<div class="thumb" style="aspect-ratio:${ratioOf(p)}"></div><div class="meta"><b>${p.label}</b><span class="mono">${caseById(p.case).name.split(' ')[0]}</span></div>`;
    b.style.setProperty('--d', (seq++ % 6) * 55 + 'ms');
    b.onclick = () => openEditor(p);
    p._d = (seq % 6) * 20; jobs.set(b, p); return b;
  };
  const ordR = [...new Set(list.map((p) => p.rubro))];
  const FIRST = 5, STEP = 6;
  ordR.forEach((r, gi) => {
    const items = list.filter((p) => p.rubro === r);
    if (!grouped || r === '*') { items.forEach((p) => { const b = mkCard(p); grid.appendChild(b); catIO.observe(b); }); return; }
    const n = items.length, h = document.createElement('div'); h.className = 'album-h';
    h.innerHTML = `<span class="mono">Álbum ${String(gi).padStart(2, '0')}</span><h3>${[...r].map((ch, k) => `<i style="--i:${k}">${ch === ' ' ? '&nbsp;' : ch}</i>`).join('')}</h3><span class="mono cnt">${n} diseño${n > 1 ? 's' : ''}</span><button type="button" class="album-all"><span class="pages"><i></i><i></i><i></i></span>Ver todos<b>→</b></button>`;
    h.querySelector('.album-all').onclick = () => { S.rubro = r; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); };
    grid.appendChild(h);
    let shown = 0, more = null;
    const showMore = (k) => {
      items.slice(shown, shown + k).forEach((p) => { const b = mkCard(p); more ? grid.insertBefore(b, more) : grid.appendChild(b); catIO.observe(b); });
      shown = Math.min(n, shown + k);
      if (shown >= n) { more && more.remove(); more = null; return; }
      if (!more) { more = document.createElement('button'); more.type = 'button'; more.className = 'album-more'; more.onclick = () => showMore(STEP); }
      more.innerHTML = `<span class="stack"><i></i><i></i><i></i></span><b>+${n - shown}</b><span class="mono">ver ${Math.min(STEP, n - shown)} más</span>`;
      grid.appendChild(more); // mantiene el "+" al final del álbum
    };
    showMore(FIRST);
  });
}


const COVERS = ['#111315', '#d6281c', '#1d3b6f', '#5b2a6e', '#0f6b2f', '#b45309', '#0e7490', '#7c1d2e', '#374151'];
function miniUrl(p) {
  const lk = LOOKS[p.id] || {};
  const svg = p.case === 'lienzo' ? blankCard() : renderSvg(p.case, { content: { ...BLANK, ...p.content }, brand: lookBrand(lk), photo: sampleUrl(lk.photo), photoDim: SAMPLE_DIM, photos: (lk.photos || []).map(sampleUrl), pos: { x: 0.5, y: 0.5, z: 1 }, tint: lk.photo ? 0.1 : 0, fit: 'cover', footerStyle: lk.foot || 'auto', wm: { mode: 'off' }, bg: p.bg, fmt: p.fmt || S.fmt });
  const u = svgToUrl(svg); urls.push(u); return u;
}
let lampOn = (() => { try { return localStorage.getItem('lp-theme') !== 'dark'; } catch { return true; } })(), shelfCols = 0, shelfRz = 0;
function setDark(on) {
  document.body.classList.toggle('lights-off', !!on);
  const tb = document.getElementById('themeBtn'); if (tb) { tb.classList.toggle('on', !on); tb.setAttribute('aria-pressed', String(!on)); tb.title = on ? 'Jala la cuerda: encender la luz' : 'Jala la cuerda: apagar la luz'; }
}
/** Enciende o apaga la luz en toda la app (lámpara grande y botón de la barra superior). */
function toggleLamp() {
  lampOn = !lampOn; document.body.classList.add('theme-anim');
  { const tb = document.getElementById('themeBtn'); if (tb) { tb.classList.add('flick'); setTimeout(() => tb.classList.remove('flick'), 900); } }
  try { localStorage.setItem('lp-theme', lampOn ? 'light' : 'dark'); } catch { /* sin almacenamiento */ }
  setDark(!lampOn);
}
const LAMP = `<svg viewBox="-20 96 480 484" aria-hidden="true">
  <defs>
    <linearGradient id="lcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset=".5" stop-color="#ffd98a" stop-opacity=".16"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></linearGradient>
    <radialGradient id="lhalo"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient>
    <linearGradient id="lshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f1b12"/><stop offset=".3" stop-color="#e5412f"/><stop offset=".5" stop-color="#f06a55"/><stop offset=".75" stop-color="#c32a1c"/><stop offset="1" stop-color="#7a140d"/></linearGradient>
    <linearGradient id="lbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e5420"/><stop offset=".4" stop-color="#e6c66a"/><stop offset="1" stop-color="#5c4519"/></linearGradient>
  </defs>
  <polygon class="lamp__cone" points="34,318 346,318 450,580 -70,580" fill="url(#lcone)"/>
  <circle class="lamp__halo" cx="190" cy="320" r="230" fill="url(#lhalo)"/>
  <line x1="190" y1="60" x2="190" y2="150" stroke="#8d96a6" stroke-width="3"/>
  <g class="lamp__shade">
    <rect x="178" y="140" width="24" height="26" rx="4" fill="url(#lbrass)"/>
    <path class="hit" d="M30 318 Q56 190 190 170 Q324 190 350 318 Z" fill="url(#lshade)"/>
    <path d="M70 300 Q92 214 170 190" stroke="#fff" stroke-opacity=".28" stroke-width="7" stroke-linecap="round" fill="none"/>
    <ellipse cx="190" cy="318" rx="160" ry="14" fill="#5a1008"/>
    <ellipse class="lamp__bulb" cx="190" cy="320" rx="132" ry="9" fill="#6b6258"/>
    <circle cx="190" cy="326" r="17" fill="#6b6258" class="lamp__bulb"/>
  </g>
  <g class="lamp__pull hit"><rect x="234" y="300" width="52" height="190" fill="transparent"/><line x1="260" y1="330" x2="260" y2="418" stroke="#d9b24a" stroke-width="2.5" stroke-dasharray="2 3"/><circle cx="260" cy="424" r="9" fill="url(#lbrass)" stroke="#f3dd8a" stroke-width="1.5"/><rect x="252" y="432" width="16" height="38" rx="8" fill="url(#lbrass)" stroke="#f3dd8a" stroke-width="1.5"/></g>
</svg>`;
function renderShelf(list, grid) {
  const lienzo = list.find((p) => p.case === 'lienzo');
  const grpOf = (r) => (r.includes(' · ') ? r.split(' · ')[0] : '');
  const books = [], tops = [], subs = {};
  RUBROS.slice(1).forEach((r) => { const items = list.filter((p) => p.rubro === r); if (!items.length) return; const g = grpOf(r); if (!g) tops.push({ r, items }); else { (subs[g] = subs[g] || { g, order: tops.length, items: [], list: [] }); subs[g].items.push(...items); subs[g].list.push({ r, items }); if (!tops.some((x) => x.g === g)) tops.push({ g, grp: subs[g] }); } });
  if (S.group && subs[S.group]) {
    subs[S.group].list.forEach(({ r, items }, i) => books.push({ t: r.split(' · ')[1], n: items.length, items, col: COVERS[(i + 1) % COVERS.length], open: () => { S.rubro = r; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); } }));
  } else {
    if (lienzo) books.push({ t: 'Lienzo en blanco', n: 0, items: [lienzo], col: '#f5f2eb', light: true, open: () => openEditor(lienzo) });
    tops.forEach((x, i) => { if (x.grp) books.push({ t: x.g, n: x.grp.items.length, sub: x.grp.list.length + ' libros', items: x.grp.items, col: '#f9c80e', dark: true, open: () => { S.group = x.g; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); } }); else books.push({ t: x.r, n: x.items.length, items: x.items, col: COVERS[i % COVERS.length], open: () => { S.rubro = x.r; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); } }); });
  }
  const wide = innerWidth > 960, avail = Math.max(300, (grid.clientWidth || innerWidth) - 0);
  shelfCols = Math.max(1, Math.floor(avail / 284));
  const wrap = document.createElement('div'); wrap.className = 'shelfwrap';
  const shelves = document.createElement('div'); shelves.className = 'shelves';
  for (let i = 0; i < books.length; i += shelfCols) {
    const row = document.createElement('div'); row.className = 'shelfrow';
    books.slice(i, i + shelfCols).forEach((bk, j) => {
      const n = i + j, el = document.createElement('button'); el.type = 'button'; el.className = 'book' + (bk.light ? ' light' : '') + (bk.dark ? ' dark' : ''); el.style.setProperty('--c', bk.col); el.style.setProperty('--d', n * 70 + 'ms');
      el.innerHTML = `<span class="book__in"><span class="book__spine"></span><span class="book__pages"></span><span class="book__leaf"></span><span class="book__cover"><span class="mono">${bk.n ? (bk.sub ? 'Colección' : 'Álbum ' + String(n).padStart(2, '0')) : 'Empieza de cero'}</span><span class="book__fan">${bk.n ? bk.items.slice(0, 3).map((_, k) => '<i data-k="' + k + '"></i>').join('') : ''}</span><b class="book__t">${bk.t}</b><span class="mono">${bk.n ? (bk.sub ? bk.sub + ' · ' : '') + bk.n + ' diseño' + (bk.n > 1 ? 's' : '') + ' · abrir →' : 'Abrir →'}</span><span class="book__shine"></span></span></span>`;
      el.onclick = () => { if (el.classList.contains('opening')) return; el.classList.add('opening'); shelves.classList.add('opening-any'); setTimeout(() => { bk.open(); el.classList.remove('opening'); shelves.classList.remove('opening-any'); }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 750); };
      el._bk = bk; row.appendChild(el);
    });
    shelves.appendChild(row);
    const board = document.createElement('div'); board.className = 'shelfboard'; shelves.appendChild(board);
  }
  const more = document.createElement('button'); more.type = 'button'; more.className = 'btn shelfall'; more.textContent = 'Ver todos los diseños en lista'; more.onclick = () => { S.flat = true; renderCatalog(); };
  shelves.appendChild(more);
  if (S.group) { const bar = document.createElement('div'); bar.className = 'grp-bar'; bar.innerHTML = '<button type="button" class="btn">← Todos los álbumes</button><h3>' + S.group + '</h3><span class="mono">Elige un libro</span>'; bar.querySelector('button').onclick = () => { S.group = ''; renderCatalog(); }; shelves.prepend(bar); }
  wrap.append(shelves); grid.appendChild(wrap); document.body.classList.add('shelf-mode');

  setDark(!lampOn);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); const bk = e.target._bk; e.target.querySelectorAll('.book__fan i').forEach((i, k) => { const im = new Image(); im.onload = () => i.classList.add('ready'); im.src = miniUrl(bk.items[k]); i.appendChild(im); }); }), { rootMargin: '300px' });
  wrap.querySelectorAll('.book').forEach((b) => io.observe(b));
  shelves.addEventListener('pointermove', (e) => { const b = e.target.closest('.book'); if (!b) return; const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; b.style.setProperty('--mx', (x * 100).toFixed(0) + '%'); b.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(1) + 'deg'); b.style.setProperty('--ry', (-16 + (x - 0.5) * 22).toFixed(1) + 'deg'); });
  shelves.addEventListener('pointerout', (e) => { const b = e.target.closest('.book'); if (b && !b.contains(e.relatedTarget)) { b.style.removeProperty('--rx'); b.style.removeProperty('--ry'); } });
  if (!shelfRz) { shelfRz = 1; addEventListener('resize', () => { clearTimeout(window.__rzT); window.__rzT = setTimeout(() => { const g = document.querySelector('#grid.shelf'); if (!g) return; const wd = innerWidth > 960, av = Math.max(300, g.clientWidth - 0); if (Math.max(1, Math.floor(av / 284)) !== shelfCols) renderCatalog(); }, 250); }); }
}

function renderDates() {
  const el = $('#dates');
  el.innerHTML = '<span class="mono">Próximas fechas</span>' + upcoming(5).map((e, i) => `<button class="date" type="button" data-i="${i}">${e.name}<span>${fmtDate(e.date)}</span></button>`).join('');
  const ev = upcoming(5);
  el.onclick = (e) => {
    const b = e.target.closest('.date'); if (!b) return;
    const d = ev[+b.dataset.i];
    openEditor({ case: 'efemeride', label: d.name, bg: 'rayos', content: { badge: fmtDate(d.date), title: d.name.replace(/^(Día de la |Día del |Día de )/, '$1\n'), body: 'Un mensaje especial para esta fecha.', points: [] } });
  };
}

/* ───────────── Editor ───────────── */
function show(view, opts = {}) {
  S.view = view; document.body.classList.toggle('is-editor', view === 'editor'); document.body.classList.toggle('on-home', view === 'home'); setDark(!lampOn);
  $('#vHome').hidden = view !== 'home'; $('#vCampaign').hidden = view !== 'campaign'; $('#vCatalog').hidden = view !== 'catalog'; $('#vEditor').hidden = view !== 'editor';
  scrollTo(0, 0);
  if (!opts.pop) { try { history.pushState({ view }, ''); } catch { /* sin historial */ } }
  if (S.afterShow) S.afterShow();
}
// El botón Atrás del navegador recorre las vistas de la app en lugar de salir de ella
addEventListener('popstate', (e) => {
  let v = (e.state && e.state.view) || 'home';
  if (v === 'editor' && !S.preset) v = 'home';
  if (v === 'catalog') renderCatalog();
  show(v, { pop: true });
});

/** Migas de pan del catálogo: Inicio › Señalización › SSOMA › álbum. */
function renderCrumbs() {
  const el = $('#crumbs'); if (!el) return;
  const sso = S.group === 'SSOMA' || String(S.rubro).startsWith('SSOMA'), inside = S.rubro !== 'Todos' || !!S.group || S.flat, parts = [['Inicio', () => show('home')]];
  document.body.classList.toggle('ctx-sso', sso); document.body.classList.toggle('ctx-in', inside && !sso);
  { const hs = $('#heroSso'); if (hs) hs.hidden = !sso; const fs = $('#fSearch'); if (fs) fs.placeholder = sso ? 'Buscar señal: salida, extintor, ácido…' : 'Buscar: madre, promo, receta…'; }
  parts.push([sso ? 'Señalización' : 'Plantillas', sso ? () => { S.group = 'SSOMA'; S.rubro = 'Todos'; S.flat = false; renderCatalog(); } : () => { S.group = ''; S.rubro = 'Todos'; S.flat = false; renderCatalog(); }]);
  if (S.rubro !== 'Todos') { parts.push([S.rubro.includes(' · ') ? S.rubro.split(' · ')[1] : S.rubro, null]); }
  else if (S.group && !sso) parts.push([S.group, null]);
  else if (S.flat) parts.push(['Lista completa', null]);
  el.innerHTML = parts.map(([t, fn], i) => (i ? '<span class="sep">›</span>' : '') + (fn && i < parts.length - 1 ? '<button type="button" data-i="' + i + '">' + t + '</button>' : '<b>' + t + '</b>')).join('');
  el.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) parts[+b.dataset.i][1](); };
}

function openEditor(p) {
  S.from = ''; { const sso = String(p.rubro || '').startsWith('SSOMA') || String(p.id || '').startsWith('ss-'); S.editFrom = sso ? 'ssoma' : 'all'; $('#btnBack').textContent = sso ? '← Volver a Señalización' : '← Volver a plantillas'; }
  S.preset = p; S.caseId = p.case; S.bg = p.bg || 'rayos'; S.photo = ''; if (p.fmt) S.fmt = p.fmt;
  S.content = { ...BLANK, ...JSON.parse(JSON.stringify(p.content)) };
  const lk = LOOKS[p.id] || {};
  S.isSample = !!(lk.photo || lk.photos);
  S.photo = sampleUrl(lk.photo); S.photoDim = lk.photo ? SAMPLE_DIM : null; S.photos = (lk.photos || []).map(sampleUrl); S.pos = { x: 0.5, y: 0.5, z: 1 }; S.tint = lk.photo ? 0.1 : 0; S.fitMode = 'cover';
  S.footer = lk.foot || 'auto'; S.bgA = '#ffffff'; S.bgB = '#111315'; S.off = {}; S.hide = {}; S.extras = []; S.txtOv = {}; S.imgFx = {}; S.txtFx = {}; S.bgFx = { ...BGFX_DEFAULT, c1: S.bgA || '#f5f2eb', c2: S.brand.primary, splitCol: S.brand.primary }; S.inner = false; S.sel = null; histReset();
  S.feather = lk.feather || 'none'; S.fx = { blur: 0, gray: false, op: 1, veil: '#ffffff', veilOp: 0, fadeAmt: 0.32, ...(lk.fx || {}) }; S.layerOrder = [];
  if (!S.brandCustom && lk.colors) S.brand = { ...S.brand, ...lk.colors }; else if (!S.brandCustom && lk.pal != null) S.brand = { ...S.brand, primary: PALETTES[lk.pal][1], accent: PALETTES[lk.pal][2] };
  $('#edTitle').textContent = p.label;
  $('#photo').value = '';
  S.slides = [snap()]; S.cur = 0; syncInputs(); show('editor'); draw(); renderSlides();
  $('#sampleNote').hidden = !S.isSample;
  document.querySelectorAll('.panel > details').forEach((d, i) => { d.open = i === 0; });
}

/** Abre en el editor una pieza de la campaña automática con la marca del usuario. */
function openPiece(pc, brand) {
  S.brand = { ...S.brand, ...brand }; saveBrand();
  openEditor({ id: pc.id, case: pc.case, label: pc.label, bg: pc.bg, fmt: pc.fmt, content: pc.content });
  S.from = 'campaign'; $('#btnBack').textContent = '← Volver a tu campaña'; S.photo = pc.photo; S.photoDim = pc.photoDim; S.photos = pc.photos || []; S.isSample = false; S.tint = pc.photo ? 0.1 : 0; S.footer = 'auto';
  S.slides = [snap()]; S.cur = 0; syncInputs(); draw(); renderSlides(); $('#sampleNote').hidden = true;
}

/* ───────────── Textos del diseño (por tipo de letra) ───────────── */
const txName = (id) => { if (!/^tx\d+$/.test(id || '')) return ''; const g = slotsNow[+id.slice(2)]; return g ? 'Texto «' + String(g.text).replace(/\n/g, ' ').slice(0, 18) + '»' : 'Texto'; };
const esc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
let slotsNow = [], slotsSig = '', slotsStruct = '';
const slotBlk = (g) => { const per = slotsNow.filter((q) => q.blk === g.blk).length; return g.blk && per > 1 ? 'tx' + g.i : g.blk || ''; };
const markSlotSel = () => document.querySelectorAll('#txtSlots .ts').forEach((d) => { const g = slotsNow[+d.dataset.i]; d.classList.toggle('sel', !!g && !!S.sel && slotBlk(g) === S.sel); });
const wName = (w) => ({ 100: 'fina', 200: 'fina', 300: 'ligera', 400: 'normal', 500: 'media', 600: 'seminegrita', 700: 'negrita', 800: 'extranegrita', 900: 'ultranegrita' })[+w] || w;
function renderTxtSlots(force) {
  const box = $('#txtSlots'); if (!box) return;
  let base; try { base = renderSvg(S.caseId); } catch { return; }
  const slots = scanTexts(base); slotsNow = slots;
  const order = slots.slice();
  let last = null;
  const nrm = (t) => String(t == null ? '' : t).replace(/(==|__|\*\*|\*|\/\/)/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const KEYS = ['title', 'body', 'badge', 'note', 'sideText', 'big'], seenK = new Set();
  const richItems = scanRich(base).map((r) => { const tx = nrm(r.text); const k = KEYS.find((kk) => nrm(S.content[kk]) && (nrm(S.content[kk]).includes(tx) || tx.includes(nrm(S.content[kk])))); return k && !seenK.has(k) && seenK.add(k) ? { ...r, key: k } : null; }).filter(Boolean);
  const struct = S.caseId + '|' + slots.map((x) => x.text).join('¶') + '|' + richItems.map((r) => r.key + ':' + S.content[r.key]).join(',');
  const typingRich = document.activeElement && document.activeElement.matches && document.activeElement.matches('[data-ck-input]');
  if (!force && (struct === slotsStruct || typingRich)) { markSlotSel(); return; } slotsStruct = struct;
  $('#txtSlotsCount').textContent = (slots.length + richItems.length) ? (slots.length + richItems.length) + ' textos' : 'sin textos';
  const richHtml = richItems.length ? '<p class="ts-grp mono">Párrafos con formato</p>' + richItems.map((r) => '<div class="ts" data-ck="' + r.key + '"><div class="ts-h"><i style="background:' + (/^#|rgb/.test(r.fill) ? r.fill : '#888') + '"></i><span class="mono">' + esc(r.font) + ' · ' + Math.round(r.size) + ' px · ' + wName(r.weight) + ' · ' + (TS_BLOCKS[r.key] || r.key) + '</span></div><textarea rows="' + Math.max(1, String(S.content[r.key] || '').split('\n').length) + '" data-ck-input="' + r.key + '" spellcheck="false">' + esc(Array.isArray(S.content[r.key]) ? S.content[r.key].join('\n') : S.content[r.key]) + '</textarea></div>').join('') : '';
  box.innerHTML = order.map((x) => {
    const o = S.txtOv && S.txtOv[x.i], val = o && o.o === x.text ? o.t : x.text, grp = x.blk ? (TS_BLOCKS[x.blk] || '') : '', head = grp !== last ? ((last = grp), grp ? '<p class="ts-grp mono">' + grp + '</p>' : '') : '';
    const col = /^#|rgb/.test(x.fill) ? x.fill : '#888';
    return head + '<div class="ts' + (S.sel && slotBlk(x) === S.sel ? ' sel' : '') + '" data-i="' + x.i + '"><div class="ts-h"><i style="background:' + col + '"></i><span class="mono">' + esc(x.font) + ' · ' + Math.round(x.size) + ' px · ' + wName(x.weight) + '</span>' + '<button type="button" class="ts-reset" data-reset="' + x.i + '" title="Volver al texto original"' + (o && o.o === x.text ? '' : ' hidden') + '>↺</button>' + '</div><textarea rows="' + Math.max(1, val.split('\n').length) + '" data-ts="' + x.i + '" spellcheck="false">' + esc(val) + '</textarea></div>';
  }).join('') + richHtml;
}
function bindTxtSlots() {
  const box = $('#txtSlots'); if (!box || box.dataset.bound) return; box.dataset.bound = '1';
  box.addEventListener('input', (e) => {
    const ta = e.target.closest('[data-ts]'); if (!ta) return;
    const i = +ta.dataset.ts, sl = slotsNow[i]; if (!sl) return;
    S.txtOv = S.txtOv || {};
    if (ta.value === sl.text) delete S.txtOv[i]; else S.txtOv[i] = { o: sl.text, t: ta.value };
    ta.rows = Math.max(1, ta.value.split('\n').length);
    const rb = ta.closest('.ts').querySelector('.ts-reset'); if (rb) rb.hidden = !S.txtOv[i];
    draw();
  });
  box.addEventListener('input', (e) => { const ta = e.target.closest('[data-ck-input]'); if (!ta) return; const k = ta.dataset.ckInput; S.content[k] = k === 'points' ? ta.value.split('\n') : ta.value; const f = document.querySelector('[data-k="' + k + '"]'); if (f) f.value = ta.value; ta.rows = Math.max(1, ta.value.split('\n').length); draw(); });
  box.addEventListener('focusin', (e) => { const ta = e.target.closest('[data-ts]'); if (!ta) return; const g = slotsNow[+ta.dataset.ts]; if (!g) return; const id = slotBlk(g); if (id && S.sel !== id) { S.sel = id; showSel(); markSlotSel(); } });
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-reset]'); if (!b) return; delete S.txtOv[+b.dataset.reset]; renderTxtSlots(true); draw(); });
}

function syncInputs() {
  document.querySelectorAll('[data-k]').forEach((el) => { const v = S.content[el.dataset.k]; el.value = Array.isArray(v) ? v.join('\n') : v || ''; });
  document.querySelectorAll('[data-b]').forEach((el) => { el.value = S.brand[el.dataset.b] || ''; });
  chips($('#edFormat'), Object.values(FORMATS).filter((f) => f.id !== 'custom' || S.fmt === 'custom').map((f) => [f.id, `${f.label} · ${f.dim}`]), S.fmt, (v) => { S.fmt = v; S.off = {}; S.sel = null; syncInputs(); draw(); });
  if ($('#cuW')) { const cf = FORMATS[S.fmt] || FORMATS.retrato; $('#cuW').value = cf.w; $('#cuH').value = cf.h; }
  $('#wmMode').value = S.wm.mode; $('#wmTone').value = S.wm.tone; $('#wmOp').value = Math.round(S.wm.op * 100); $('#wmSize').value = Math.round(S.wm.size * 100);
  $('#logoStyle').value = S.brand.logoStyle || 'caja'; $('#bgA').value = S.bgA; $('#bgB').value = S.bgB; $('#caseSel').value = S.caseId; $('#fitMode').value = S.fitMode; $('#bgSel').value = S.bg; $('#footSel').value = S.footer;
  if ($('#featherSel')) $('#featherSel').value = S.feather || 'none';
  if ($('#fxBlur')) { const f = S.fx || {}; $('#fxFade').value = Math.round((f.fadeAmt ?? 0.32) * 100); $('#fxBlur').value = f.blur || 0; $('#fxOp').value = Math.round((f.op ?? 1) * 100); $('#fxVeil').value = f.veil || '#ffffff'; $('#fxVeilOp').value = Math.round((f.veilOp || 0) * 100); $('#fxGray').checked = !!f.gray; }
  $('#posX').value = Math.round(S.pos.x * 100); $('#posY').value = Math.round(S.pos.y * 100); $('#posZ').value = Math.round(S.pos.z * 100); $('#tint').value = Math.round(S.tint * 100);
  renderPhotoSlots();
  renderTxtSlots(true);
}

let raf = 0;
const liveSvg = () => $('#preview svg');
function draw() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    try {
      const f = FORMATS[S.fmt], host = $('#preview');
      if (!host) return;
      host.innerHTML = arr();
      const el = liveSvg();
      if (el) {
        el.removeAttribute('width');
        el.removeAttribute('height');
      }
      host.style.width = 'min(100%, calc((100vh - 320px) * ' + (f.w / f.h) + '))';
      host.classList.toggle('mosaic', S.fmt === 'mosaico');
      host.classList.toggle('mosaic2', S.fmt === 'mosaico2');
      if ($('#dlDim')) $('#dlDim').textContent = f.grid ? f.grid[0] * f.grid[1] + ' piezas + completa (.zip)' : f.dim;
      if ($('#stageInfo')) $('#stageInfo').textContent = f.label + ' · ' + f.dim + 'px';
      const r = contrast(S.brand.primary, S.brand.accent), tp = textOn(S.brand.primary) === '#ffffff' ? 'blanco' : 'oscuro';
      if ($('#contrastNote')) $('#contrastNote').textContent = 'Texto sobre el primario: ' + tp + ' (automático). Contraste primario/acento: ' + r.toFixed(1) + ':1' + (r < 1.6 ? ' — bajo, el acento se confunde con el primario' : '') + '.';
      showSel();
      renderTxtSlots();
      histSchedule();
    } catch (err) {
      console.error('Error in draw:', err);
    }
  });
}

function renderPhotoSlots() {
  const mSlot = $('#mainPhotoSlot');
  if (mSlot) {
    mSlot.innerHTML = S.photo
      ? `<img src="${S.photo}" alt="Foto principal" title="Foto principal">`
      : `<div class="empty-thumb">Sin foto principal</div>`;
  }
  const sSlots = $('#supportPhotoSlots');
  if (sSlots) {
    let html = '';
    for (let i = 0; i < Math.max(4, Math.min(12, ((S.photos && S.photos.length) || 0) + 1)); i++) {
      const ph = S.photos && S.photos[i];
      const isActive = S.sel === `subphoto_${i}`;
      html += `
        <div class="photo-slot ${isActive ? 'active' : ''}" data-idx="${i}">
          <span class="photo-slot-title">Foto ${i + 1}</span>
          ${ph ? `<img src="${ph}" class="photo-slot-thumb" data-idx="${i}" title="Clic para cambiar Foto ${i + 1}">`
               : `<div class="photo-slot-empty" data-idx="${i}"><span>+ Foto ${i + 1}</span></div>`}
          <div class="photo-slot-actions">
            <button type="button" class="btn ghost" data-act="change" data-idx="${i}">Cambiar</button>
            ${ph ? `<button type="button" class="btn ghost" data-act="del" data-idx="${i}" title="Quitar foto ${i + 1}">✕</button>` : ''}
          </div>
        </div>`;
    }
    sSlots.innerHTML = html;
  }
}

let activeTargetSlot = null;
function triggerPhotoUploadFor(slotId) {
  activeTargetSlot = slotId || 'photo';
  const inp = $('#slotPickerInput');
  if (inp) {
    inp.value = '';
    inp.click();
  }
}

function closeInPlaceEditor() {
  const dlg = $('#inPlaceEd');
  const bd = $('#inPlaceBackdrop');
  if (dlg) {
    dlg.hidden = true;
    dlg.style.display = 'none';
  }
  if (bd) {
    bd.hidden = true;
    bd.style.display = 'none';
  }
}

function highlightSidebarInput(blkId) {
  let target = null;
  if (['title', 'body', 'badge', 'big', 'note', 'points', 'sideText'].includes(blkId)) {
    target = document.querySelector(`[data-k="${blkId}"]`);
  } else if (blkId === 'sideL' || blkId === 'sideR') {
    target = document.querySelector(`[data-k="sideText"]`);
  } else if (['photo', 'photo2'].includes(blkId) || (blkId && blkId.startsWith('subphoto_'))) {
    target = $('#photo');
    renderPhotoSlots();
  } else if (['flogo', 'footer'].includes(blkId)) {
    target = document.querySelector(`[data-b="name"]`);
  } else if (blkId === 'topRibbon') {
    target = document.querySelector(`[data-b="primary"]`);
  }
  if (target) {
    const det = target.closest('details');
    if (det) det.open = true;
    target.classList.remove('field-highlight');
    void target.offsetWidth;
    target.classList.add('field-highlight');
  }
}

function openInPlaceEditor(blkId) {
  if (!blkId) return;
  const ex = S.extras.find((e) => e.id === blkId);
  const isExtra = !!ex;

  // Si es una foto o imagen, abrir el selector de fotos en lugar del editor de texto
  if (blkId === 'photo' || blkId === 'photo2' || blkId.startsWith('subphoto_') || (isExtra && ex.type === 'image')) {
    triggerPhotoUploadFor(blkId);
    return;
  }
  if (isExtra && ex.type !== 'text') return;
  // Logo: doble clic abre el selector para cambiarlo
  if (blkId === 'logo' || blkId === 'flogo' || blkId === 'topRibbon') {
    const lg = $('#logo'); if (lg) { lg.value = ''; lg.click(); }
    return;
  }

  let text = '';
  const tsM = /^(?:ts:|tx)(\d+)$/.exec(blkId), tsSl = tsM ? slotsNow[+tsM[1]] : null;
  if (tsM && !tsSl) return;
  if (tsSl) { const o = S.txtOv && S.txtOv[tsSl.i]; text = o && o.o === tsSl.text ? o.t : tsSl.text; }
  else if (isExtra && ex.type === 'text') text = ex.text || '';
  else if (blkId === 'footer') text = [S.brand.name, S.brand.slogan, S.brand.phone1, S.brand.phone2].map((x) => x || '').join('\n');
  else if (blkId === 'sideL' || blkId === 'sideR' || blkId === 'sideText') text = S.content.sideText || '';
  else if (S.content[blkId] != null) {
    const v = S.content[blkId];
    text = Array.isArray(v) ? v.join('\n') : v;
  } else if (/^p\d+$/.test(blkId)) {
    const idx = +blkId.slice(1);
    if (Array.isArray(S.content.points) && S.content.points[idx] != null) text = S.content.points[idx];
    else return;
  } else return;

  const dlg = $('#inPlaceEd');
  const bd = $('#inPlaceBackdrop');
  if (!dlg) return;
  if (bd) {
    bd.hidden = false;
    bd.style.display = 'block';
    bd.onclick = (e) => { e.stopPropagation(); closeInPlaceEditor(); };
  }
  dlg.hidden = false;
  dlg.style.display = 'flex';
  $('#ipTitle').textContent = tsSl ? 'Editar texto: ' + tsSl.font + ' · ' + Math.round(tsSl.size) + ' px' : blkId === 'footer' ? 'Editar pie de marca: nombre / eslogan / teléfono 1 / teléfono 2 (una línea cada uno)' : `Editar: ${BLOCK_NAMES[blkId] || (ex ? 'Texto' : blkId)}`;
  const ta = $('#ipText');
  ta.value = text;
  ta.focus();
  ta.setSelectionRange(0, ta.value.length);

  const ipCloseBtn = $('#ipClose');
  if (ipCloseBtn) {
    ipCloseBtn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      closeInPlaceEditor();
    };
    ipCloseBtn.onpointerdown = (e) => e.stopPropagation();
  }

  const applyText = (val) => {
    if (tsSl) {
      S.txtOv = S.txtOv || {};
      if (val === tsSl.text) delete S.txtOv[tsSl.i]; else S.txtOv[tsSl.i] = { o: tsSl.text, t: val };
      renderTxtSlots(true); draw(); return;
    }
    if (isExtra) {
      ex.text = val;
    } else if (blkId === 'footer') {
      const ln = val.split('\n');
      S.brand.name = ln[0] || ''; S.brand.slogan = ln[1] || ''; S.brand.phone1 = ln[2] || ''; S.brand.phone2 = ln[3] || '';
      saveBrand();
    } else if (blkId === 'sideL' || blkId === 'sideR' || blkId === 'sideText') {
      S.content.sideText = val;
    } else if (blkId === 'points') {
      S.content.points = val.split('\n');
    } else if (/^p\d+$/.test(blkId)) {
      const idx = +blkId.slice(1);
      if (!Array.isArray(S.content.points)) S.content.points = [];
      S.content.points[idx] = val;
    } else {
      S.content[blkId] = val;
    }
    syncInputs();
    draw();
  };

  ta.oninput = () => applyText(ta.value);
  $('#ipOk').onclick = () => {
    applyText(ta.value);
    closeInPlaceEditor();
    toast('Texto guardado');
  };

  dlg.querySelectorAll('.ip-btn[data-ip-f]').forEach((btn) => {
    btn.onmousedown = (e) => e.preventDefault();
    btn.onclick = () => {
      let a = ta.selectionStart, b = ta.selectionEnd;
      const v = ta.value, m = btn.dataset.ipF;
      while (a < b && /\s/.test(v[a])) a++;
      while (b > a && /\s/.test(v[b - 1])) b--;
      if (a === b) {
        ta.value = v.startsWith(m) && v.endsWith(m) ? v.slice(m.length, -m.length) : `${m}${v}${m}`;
      } else {
        const wrapped = v.slice(a - m.length, a) === m && v.slice(b, b + m.length) === m;
        ta.value = wrapped ? v.slice(0, a - m.length) + v.slice(a, b) + v.slice(b + m.length) : v.slice(0, a) + m + v.slice(a, b) + m + v.slice(b);
        const off = wrapped ? -m.length : m.length;
        ta.setSelectionRange(a + off, b + off);
      }
      applyText(ta.value);
    };
  });
}

function moveLayer(id, direction) {
  const svg = liveSvg();
  if (!svg || !id) return;
  const allBlocks = [...new Set([...svg.querySelectorAll('[data-blk]')].map((el) => el.getAttribute('data-blk')).filter(Boolean))];
  if (!S.layerOrder || !S.layerOrder.length) S.layerOrder = [...allBlocks];
  allBlocks.forEach((b) => { if (!S.layerOrder.includes(b)) S.layerOrder.push(b); });

  const i = S.layerOrder.indexOf(id);
  if (i === -1) return;

  if (direction === 'front') {
    S.layerOrder.splice(i, 1);
    S.layerOrder.push(id);
    toast('Capa al frente');
  } else if (direction === 'back') {
    S.layerOrder.splice(i, 1);
    S.layerOrder.unshift(id);
    toast('Capa al fondo');
  } else if (direction === 'up' && i < S.layerOrder.length - 1) {
    const tmp = S.layerOrder[i];
    S.layerOrder[i] = S.layerOrder[i + 1];
    S.layerOrder[i + 1] = tmp;
    toast('Subió una capa');
  } else if (direction === 'down' && i > 0) {
    const tmp = S.layerOrder[i];
    S.layerOrder[i] = S.layerOrder[i - 1];
    S.layerOrder[i - 1] = tmp;
    toast('Bajó una capa');
  }

  if (id[0] === 'x') {
    const xi = S.extras.findIndex((e) => e.id === id);
    if (xi !== -1) {
      if (direction === 'front') S.extras.push(S.extras.splice(xi, 1)[0]);
      else if (direction === 'back') S.extras.unshift(S.extras.splice(xi, 1)[0]);
      else if (direction === 'up' && xi < S.extras.length - 1) {
        const t = S.extras[xi]; S.extras[xi] = S.extras[xi + 1]; S.extras[xi + 1] = t;
      } else if (direction === 'down' && xi > 0) {
        const t = S.extras[xi]; S.extras[xi] = S.extras[xi - 1]; S.extras[xi - 1] = t;
      }
    }
  }
  draw();
}

function toggleFormat(tag) {
  if (!S.sel) return toast('Selecciona primero un elemento o texto');
  const ex = S.extras.find((e) => e.id === S.sel);
  if (ex && ex.type === 'text') {
    if (tag === '__') ex.underline = !ex.underline;
    else if (tag === '**') ex.weight = (ex.weight || 800) >= 800 ? 500 : 900;
    else if (tag === '//') ex.italic = !ex.italic;
    draw();
    return;
  }
  if (isTx(S.sel)) {
    const sl = slotsNow[+S.sel.slice(2)]; if (!sl) return;
    const o = S.txtOv && S.txtOv[sl.i], cur = o && o.o === sl.text ? o.t : sl.text;
    const nt = cur.startsWith(tag) && cur.endsWith(tag) && cur.length > tag.length * 2 ? cur.slice(tag.length, -tag.length) : `${tag}${cur}${tag}`;
    S.txtOv = S.txtOv || {}; S.txtOv[sl.i] = { o: sl.text, t: nt }; renderTxtSlots(true); draw();
    return;
  }
  let targetKey = S.sel;
  if (S.sel === 'sideL' || S.sel === 'sideR') targetKey = 'sideText';
  if (S.content[targetKey] != null && typeof S.content[targetKey] === 'string') {
    const text = S.content[targetKey];
    S.content[targetKey] = text.startsWith(tag) && text.endsWith(tag) ? text.slice(tag.length, -tag.length) : `${tag}${text}${tag}`;
    syncInputs();
    draw();
    toast(`Formato ${tag === '__' ? 'subrayado' : tag === '**' ? 'negrita' : 'cursiva'} aplicado`);
  }
}

function showSel() {
  const svg = liveSvg(); if (!svg) return;
  renderCtx();
  svg.querySelectorAll('.selbox, .selhandle').forEach((n) => n.remove());
  const tb = $('#tbar');
  if (!S.sel) { tb.hidden = true; $('#props').hidden = true; return; }

  const isPhoto = S.sel === 'photo';
  let b = null;
  if (isPhoto) {
    const photoEl = svg.querySelector('[data-blk="photo"]') || svg.querySelector('image');
    if (photoEl) {
      const inv = svg.getScreenCTM()?.inverse();
      if (inv) {
        const r = photoEl.getBoundingClientRect();
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        [[r.left, r.top], [r.right, r.bottom]].forEach(([px, py]) => {
          const p = svg.createSVGPoint(); p.x = px; p.y = py;
          const q = p.matrixTransform(inv);
          x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y);
          x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
        });
        b = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      }
    }
  } else {
    b = blockBox(svg, S.sel, true);
  }

  if (!b || b.w <= 0 || b.h <= 0) { tb.hidden = true; $('#props').hidden = true; return; }

  const pad = 8;
  const x0 = b.x - pad, y0 = b.y - pad, w0 = b.w + pad * 2, h0 = b.h + pad * 2;
  const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  r.setAttribute('class', 'selbox');
  r.setAttribute('x', x0); r.setAttribute('y', y0);
  r.setAttribute('width', w0); r.setAttribute('height', h0);
  r.setAttribute('rx', 6);
  r.setAttribute('fill', 'none');
  r.setAttribute('stroke', '#eab308');
  r.setAttribute('stroke-width', 2.5);
  r.setAttribute('stroke-dasharray', '8 6');
  r.setAttribute('pointer-events', 'none');
  svg.appendChild(r);

  const hs = Math.max(14, Math.min(26, Math.min(b.w, b.h) * 0.16));
  const corners = [
    { h: 'nw', cx: x0, cy: y0 },
    { h: 'ne', cx: x0 + w0, cy: y0 },
    { h: 'se', cx: x0 + w0, cy: y0 + h0 },
    { h: 'sw', cx: x0, cy: y0 + h0 },
  ];
  corners.forEach((c) => {
    const handle = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    handle.setAttribute('class', 'selhandle');
    handle.setAttribute('data-h', c.h);
    handle.setAttribute('x', c.cx - hs / 2);
    handle.setAttribute('y', c.cy - hs / 2);
    handle.setAttribute('width', hs);
    handle.setAttribute('height', hs);
    handle.setAttribute('rx', 4);
    svg.appendChild(handle);
  });

  tb.hidden = false;
  const ex = S.extras.find((e) => e.id === S.sel);
  const name = ex
    ? ({ text: 'Texto añadido', image: 'Imagen añadida', rect: 'Rectángulo', circle: 'Círculo', line: 'Línea', icon: 'Icono' })[ex.type] || 'Elemento'
    : (BLOCK_NAMES[S.sel] || txName(S.sel) || S.sel);
  $('#tbName').textContent = name;

  const isImg = (ex && ex.type === 'image') || S.sel === 'photo' || S.sel === 'photo2' || (S.sel && S.sel.startsWith('subphoto_'));
  const isText = (ex && ex.type === 'text') || ['title', 'body', 'badge', 'note', 'sideText', 'sideL', 'sideR', 'big'].includes(S.sel) || /^tx\d+$/.test(S.sel) || /^p\d+$/.test(S.sel);

  if ($('#tbChangeImg')) $('#tbChangeImg').hidden = !isImg;
  $('#tbEdit').hidden = !isText;
  if ($('#tbBold')) $('#tbBold').hidden = !isText;
  if ($('#tbItalic')) $('#tbItalic').hidden = !isText;
  if ($('#tbUnderline')) $('#tbUnderline').hidden = !isText;

  const col = $('#tbColor');
  col.hidden = !(ex && ex.type !== 'image');
  if (!col.hidden) col.value = ex.color || '#ffffff';

  // efectos de imagen (desenfoque, opacidad, B/N) al alcance de la mano
  const fxBox = $('#tbFx');
  if (fxBox) {
    fxBox.hidden = !isImg;
    if (isImg) { const src = ex || (S.sel === 'photo' ? (S.fx || {}) : (S.imgFx || {})[S.sel]) || {}; $('#tbBlur').value = src.blur || 0; $('#tbOp').value = Math.round((src.op ?? 1) * 100); $('#tbGray').checked = !!src.gray; }
  }
  syncProps(ex);
  placeToolbar(svg, b, tb);
}

/** Coloca la barra flotante junto al elemento seleccionado, dentro de la vista previa. */
function placeToolbar(svg, b, tb) {
  const st = $('.stage'); if (!st) return;
  const rc = svg.getBoundingClientRect(), sr = st.getBoundingClientRect(), vbw = svg.viewBox?.baseVal?.width || rc.width, sc = rc.width / vbw;
  const selL = rc.left - sr.left + b.x * sc, selT = rc.top - sr.top + b.y * sc, selW = b.w * sc, selH = b.h * sc;
  tb.style.left = '0px'; tb.style.top = '0px';
  const tw = tb.offsetWidth, th = tb.offsetHeight;
  let left = selL + selW / 2 - tw / 2; left = Math.max(4, Math.min(left, sr.width - tw - 4));
  let top = selT - th - 14; if (top < 4) top = selT + selH + 14; if (top + th > sr.height - 4) top = Math.max(4, selT + 10);
  if (selH > th * 3) { const vis = Math.max(0, 84 - sr.top); top = Math.min(Math.max(top, vis + 8), sr.height - th - 4); }
  tb.style.left = left + 'px'; tb.style.top = top + 'px';
}

function setImgFx(k, v) {
  const ex = S.extras.find((e) => e.id === S.sel);
  if (ex) ex[k] = v;
  else if (S.sel === 'photo') S.fx = { blur: 0, gray: false, op: 1, veil: '#ffffff', veilOp: 0, fadeAmt: 0.32, ...(S.fx || {}), [k]: v };
  else { S.imgFx = S.imgFx || {}; S.imgFx[S.sel] = { ...(S.imgFx[S.sel] || {}), [k]: v }; }
  draw();
}

function syncProps(ex) {
  const p = $('#props'); p.hidden = !ex; if (!ex) return;
  const isT = ex.type === 'text';
  ['#pFont', '#pBold', '#pItalic'].forEach((q) => { if ($(q)) $(q).hidden = !isT; });
  if ($('#pBgOn')) $('#pBgOn').parentElement.hidden = !isT;
  if ($('#pStrokeOn')) $('#pStrokeOn').parentElement.hidden = ex.type === 'image';
  if ($('#pFont')) $('#pFont').value = ex.font || 'Archivo';
  if ($('#pRot')) $('#pRot').value = ex.rot || 0;
  if ($('#pOp')) $('#pOp').value = Math.round((ex.op ?? 1) * 100);
  if ($('#pBgOn')) {
    $('#pBgOn').checked = !!ex.bg;
    if (ex.bg && $('#pBg')) $('#pBg').value = ex.bg;
  }
  if ($('#pStrokeOn')) {
    $('#pStrokeOn').checked = !!ex.stroke;
    if (ex.stroke && $('#pStroke')) $('#pStroke').value = ex.stroke;
  }
}

function ensureOff(id) {
  if (!S.off[id]) S.off[id] = { dx: 0, dy: 0, s: 1 };
  const o = S.off[id];
  if (o.cx == null) { const b = blockBox(liveSvg(), id, false); if (b) { o.cx = b.x + b.w / 2; o.cy = b.y + b.h / 2; } }
  return o;
}

function bind() {
  $('#btnBack').onclick = () => { if (S.from === 'campaign') { S.from = ''; show('campaign'); } else { show('catalog'); renderCatalog(); } };
  const btnTogglePanel = $('#btnTogglePanel');
  if (btnTogglePanel) {
    btnTogglePanel.onclick = () => {
      const ed = $('.ed');
      const panel = $('aside.panel');
      const isCollapsed = panel.classList.toggle('collapsed');
      ed.classList.toggle('panel-collapsed', isCollapsed);
      btnTogglePanel.textContent = isCollapsed ? '◧ Mostrar panel' : '◨ Ocultar panel';
      draw();
    };
  }
  document.querySelector('[data-go=catalog]').onclick = (e) => { e.preventDefault(); show('home'); };
  document.querySelectorAll('[data-k]').forEach((el) => el.addEventListener('input', () => {
    S.content[el.dataset.k] = el.dataset.k === 'points' ? el.value.split('\n') : el.value; draw();
  }));
  document.querySelectorAll('[data-b]').forEach((el) => el.addEventListener('input', () => { S.brand[el.dataset.b] = el.value; saveBrand(); draw(); }));
  $('#wmMode').onchange = (e) => { S.wm.mode = e.target.value; saveWm(); draw(); };
  $('#wmTone').onchange = (e) => { S.wm.tone = e.target.value; saveWm(); draw(); };
  $('#wmOp').oninput = (e) => { S.wm.op = +e.target.value / 100; saveWm(); draw(); };
  $('#wmSize').oninput = (e) => { S.wm.size = +e.target.value / 100; saveWm(); draw(); };
  $('#wmFile').onchange = async (e) => { const f = e.target.files[0]; if (!f) { S.wm.img = ''; } else { try { S.wm.img = await fileToDataUrl(f, 700); } catch (er) { toast(er.message); } } if (S.wm.mode === 'off') S.wm.mode = 'mosaico'; saveWm(); syncInputs(); draw(); };
  $('#logoStyle').onchange = (e) => { S.brand.logoStyle = e.target.value; saveBrand(); draw(); };
  $('#caseSel').innerHTML = CASES.map((c) => '<option value="' + c.id + '">' + c.name + '</option>').join('');
  $('#caseSel').onchange = (e) => { S.caseId = e.target.value; S.sel = null; S.txtOv = {}; draw(); };
  $('#fSearch').addEventListener('input', (e) => { S.q = e.target.value; renderCatalog(); });
  $('#fitMode').onchange = (e) => { S.fitMode = e.target.value; draw(); };
  if ($('#featherSel')) $('#featherSel').onchange = (e) => { S.feather = e.target.value; draw(); };
  const fxSet = (k, v) => { S.fx = { blur: 0, gray: false, op: 1, veil: '#ffffff', veilOp: 0, fadeAmt: 0.32, ...(S.fx || {}), [k]: v }; draw(); };
  if ($('#fxBlur')) {
    $('#fxFade').oninput = (e) => fxSet('fadeAmt', +e.target.value / 100);
    $('#fxBlur').oninput = (e) => fxSet('blur', +e.target.value);
    $('#fxOp').oninput = (e) => fxSet('op', +e.target.value / 100);
    $('#fxVeil').oninput = (e) => fxSet('veil', e.target.value);
    $('#fxVeilOp').oninput = (e) => fxSet('veilOp', +e.target.value / 100);
    $('#fxGray').onchange = (e) => fxSet('gray', e.target.checked);
    $('#fxReset').onclick = () => { S.fx = { blur: 0, gray: false, op: 1, veil: '#ffffff', veilOp: 0, fadeAmt: 0.32 }; S.feather = 'none'; syncInputs(); draw(); };
  }
  $('#bgSel').innerHTML = BACKGROUNDS.map((b) => `<option value="${b.id}">${b.label}</option>`).join('');
  $('#bgSel').onchange = (e) => { S.bg = e.target.value; draw(); };
  $('#photo').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { await setPhoto(await fileToDataUrl(f)); renderPhotoSlots(); } catch (er) { toast(er.message); } };
  $('#photos').onchange = async (e) => { try { S.photos = await Promise.all([...e.target.files].slice(0, 16).map((f) => fileToDataUrl(f, 800))); renderPhotoSlots(); draw(); } catch (er) { toast(er.message); } };
  $('#btnClearPhoto').onclick = () => { S.isSample = false; $('#sampleNote').hidden = true; S.photo = ''; S.photoDim = null; $('#photo').value = ''; renderPhotoSlots(); draw(); };

  // Selector específico para cambiar fotos en lote o individuales (desde canvas o panel)
  if ($('#slotPickerInput')) {
    $('#slotPickerInput').onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const url = await fileToDataUrl(f, 1200);
        if (activeTargetSlot === 'photo') {
          await setPhoto(url);
        } else if (activeTargetSlot === 'photo2') {
          if (!S.photos) S.photos = [];
          S.photos[0] = url;
          draw();
        } else if (activeTargetSlot && activeTargetSlot.startsWith('subphoto_')) {
          const idx = parseInt(activeTargetSlot.replace('subphoto_', ''), 10);
          if (!S.photos) S.photos = [];
          while (S.photos.length <= idx) S.photos.push('');
          S.photos[idx] = url;
          draw();
        } else if (activeTargetSlot && activeTargetSlot.startsWith('x')) {
          const ex = S.extras.find((x) => x.id === activeTargetSlot);
          if (ex && ex.type === 'image') {
            const im = await loadImage(url);
            ex.src = url;
            ex.ar = im.naturalHeight / im.naturalWidth;
            draw();
          }
        }
        renderPhotoSlots();
        toast('Foto actualizada');
      } catch (er) {
        toast(er.message);
      } finally {
        e.target.value = '';
      }
    };
  }

  // Delegación de clics en las 4 fotos de apoyo del panel 03
  if ($('#supportPhotoSlots')) {
    $('#supportPhotoSlots').onclick = (e) => {
      const b = e.target.closest('button');
      const thumb = e.target.closest('.photo-slot-thumb, .photo-slot-empty');
      if (b) {
        const idx = +b.dataset.idx;
        if (b.dataset.act === 'change') {
          triggerPhotoUploadFor(`subphoto_${idx}`);
        } else if (b.dataset.act === 'del') {
          if (S.photos && S.photos[idx]) {
            S.photos[idx] = '';
            while (S.photos.length && !S.photos[S.photos.length - 1]) S.photos.pop();
            renderPhotoSlots();
            draw();
            toast(`Foto ${idx + 1} quitada`);
          }
        }
      } else if (thumb) {
        const idx = +thumb.dataset.idx;
        triggerPhotoUploadFor(`subphoto_${idx}`);
      }
    };
  }

  if ($('#btnUploadPhoto')) $('#btnUploadPhoto').onclick = () => $('#photo').click();
  if ($('#btnUploadBatch')) $('#btnUploadBatch').onclick = () => $('#photos').click();
  if ($('#btnClearAllPhotos')) $('#btnClearAllPhotos').onclick = () => {
    S.photos = [];
    $('#photos').value = '';
    renderPhotoSlots();
    draw();
    toast('Fotos de apoyo quitadas');
  };
  if ($('#tbChangeImg')) $('#tbChangeImg').onclick = () => triggerPhotoUploadFor(S.sel);

  // Cerrar editor in-place con botón X, fondo o tecla Esc
  if ($('#ipClose')) $('#ipClose').onclick = closeInPlaceEditor;
  if ($('#inPlaceBackdrop')) $('#inPlaceBackdrop').onclick = closeInPlaceEditor;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeInPlaceEditor();
  });
  const sl = (id, k) => { $(id).oninput = (e) => { const v = +e.target.value / 100; if (k === 'tint') S.tint = v; else S.pos[k] = v; draw(); }; };
  sl('#posX', 'x'); sl('#posY', 'y'); sl('#posZ', 'z'); sl('#tint', 'tint');
  $('#btnCenter').onclick = () => { S.pos = { x: 0.5, y: 0.5, z: 1 }; syncInputs(); draw(); };
  // Acordeón: solo una sección abierta a la vez
  document.querySelectorAll('.panel > details').forEach((d) => d.addEventListener('toggle', () => { if (d.open) document.querySelectorAll('.panel > details').forEach((o) => { if (o !== d) o.open = false; }); }));
  bindDrag(); bindTxtSlots();
  $('#palettes').innerHTML = PALETTES.map((p, i) => '<button type="button" class="pal" data-i="' + i + '" title="' + p[0] + '" style="background:linear-gradient(135deg,' + p[1] + ' 50%,' + p[2] + ' 50%)"></button>').join('');
  $('#palettes').onclick = (e) => { const b = e.target.closest('.pal'); if (!b) return; const p = PALETTES[+b.dataset.i]; S.brand.primary = p[1]; S.brand.accent = p[2]; saveBrand(); syncInputs(); draw(); };
  $('#logo').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { S.brand.logo = await fileToDataUrl(f, 512); saveBrand(); draw(); } catch (er) { toast(er.message); } };
  $('#btnResetBrand').onclick = () => { S.brand = { ...DEFAULT_BRAND }; S.brandCustom = false; try { localStorage.removeItem(BRAND_KEY); } catch {} syncInputs(); draw(); };
  $('#footSel').innerHTML = FOOTERS.map(([v, l]) => '<option value="' + v + '">' + l + '</option>').join('');
  $('#footSel').onchange = (e) => { S.footer = e.target.value; draw(); };
  $('#btnDl').onclick = async () => {
    const b = $('#btnDl'); b.disabled = true;
    try {
      const f = FORMATS[S.fmt];
      const png = await svgToPng(arr(), f.w, f.h);
      const slug = (S.preset?.label || S.caseId).toLowerCase().normalize('NFD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
      if (!f.grid && S.slides.length > 1) {
        S.slides[S.cur] = snap(); const keep = snap(), files = [];
        for (let i = 0; i < S.slides.length; i++) { restore(S.slides[i]); const pn = await svgToPng(arr(), f.w, f.h); files.push({ name: 'lamina-' + (i + 1) + '.png', data: new Uint8Array(await pn.arrayBuffer()) }); }
        restore(keep); draw();
        download(makeZip(files), slug + '-carrusel.zip'); toast('Carrusel listo: ' + files.length + ' láminas de ' + f.w + '×' + f.h);
      } else if (f.grid) {
        const names = f.grid[1] === 1 ? ['1-izquierda', '2-derecha'] : ['1-arriba-izquierda', '2-arriba-derecha', '3-abajo-izquierda', '4-abajo-derecha'], tiles = await sliceGrid(png, f.grid[0], f.grid[1]);
        const files = await Promise.all([...tiles.map((t, i) => ({ n: names[i] + '.png', t })), { n: 'completa.png', t: png }].map(async (x) => ({ name: x.n, data: new Uint8Array(await x.t.arrayBuffer()) })));
        download(makeZip(files), `${slug}-mosaico.zip`); toast('Listo: ' + tiles.length + ' piezas de 1080×1080 + imagen completa');
      } else { download(png, `${slug}-${f.w}x${f.h}.png`); toast(`PNG ${f.w}×${f.h} listo`); }
    } catch (er) { toast('No se pudo exportar: ' + er.message); } finally { b.disabled = false; }
  };
  // IA
  const dlg = $('#dlgAi');
  $('#btnAi').onclick = () => { $('#aiKey').value = ai.getKey(); dlg.showModal(); };
  $('#aiSave').onclick = () => ai.setKey($('#aiKey').value);
  $('#aiForget').onclick = () => { ai.setKey(''); $('#aiKey').value = ''; toast('Clave borrada de este navegador'); };
  $('#btnAiCopy').onclick = async () => {
    if (!ai.getKey()) return dlg.showModal();
    const topic = prompt('¿De qué trata? (ej. promo de fin de mes)', S.preset?.label || ''); if (!topic) return;
    try { toast('Pidiendo texto…'); const r = await ai.suggestCopy({ caseName: caseById(S.caseId).name, topic, brandName: S.brand.name });
      S.content = { badge: r.badge || '', title: r.title || '', body: r.body || '', points: r.points || [] }; syncInputs(); draw(); toast('Texto aplicado'); } catch (er) { toast(er.message); }
  };
  $('#btnAiImg').onclick = async () => {
    if (!ai.getKey()) return dlg.showModal();
    const p = prompt('Describe la escena (sin texto):', S.content.title.replace(/\n/g, ' ')); if (!p) return;
    try { toast('Generando escena…'); await setPhoto(await ai.generateScene({ prompt: p })); S.fitMode = 'cover'; syncInputs(); draw(); toast('Escena aplicada'); } catch (er) { toast(er.message); }
  };
  async function setPhoto(url) {
    const im = await loadImage(url);
    S.photo = url; S.photoDim = { w: im.naturalWidth, h: im.naturalHeight }; S.pos = { x: 0.5, y: 0.5, z: 1 };
    const cv = document.createElement('canvas'); cv.width = cv.height = 16; const x = cv.getContext('2d'); x.drawImage(im, 0, 0, 16, 16);
    const px = x.getImageData(0, 0, 16, 16).data; let L = 0; for (let i = 0; i < px.length; i += 4) L += (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255; L /= 256;
    S.tint = L > 0.62 ? 0.5 : L > 0.45 ? 0.32 : 0.15;
    syncInputs(); draw(); if (L > 0.45) toast('Foto clara: se oscureció sola para que el texto se lea (ajusta "Oscurecer")');
  }
  $('#btnRemoveBg').onclick = async () => {
    if (!S.photo) return toast('Sube primero una foto');
    if (!confirm('Se descargará el modelo de recorte (~40 MB) desde internet una sola vez. La foto no sale de tu equipo. ¿Continuar?')) return;
    try {
      toast('Cargando recortador…');
      const mod = await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm');
      const blob = await mod.removeBackground(S.photo);
      await setPhoto(await fileToDataUrl(blob, 1800)); S.fitMode = 'contain'; syncInputs(); draw(); toast('Fondo quitado');
    } catch (er) { toast('No se pudo recortar: ' + (er.message || er)); }
  };
}

/** Ranura de texto bajo el cursor (por posición x/y del <text> y su contenido). */
function textSlotAt(x, y) {
  const svg = liveSvg(); if (!svg) return null;
  for (const el of document.elementsFromPoint(x, y)) {
    if (!el.closest || el.localName !== 'text' && !el.closest('text')) continue;
    const t = el.localName === 'text' ? el : el.closest('text');
    if (!svg.contains(t) || t.closest('[data-rich]')) continue;
    const key = t.getAttribute('x') + '|' + t.getAttribute('y');
    const m = slotsNow.find((q) => q.x + '|' + q.y === key); if (m) return m;
  }
  return null;
}
/** Bloque bajo el cursor. Con captura de puntero, click/dblclick llegan al contenedor, así que se decide por posición. */
function blockAtPoint(x, y) {
  const svg = liveSvg(); if (!svg) return null;
  for (const el of document.elementsFromPoint(x, y)) {
    const g = el.closest && el.closest('[data-blk]');
    if (g && svg.contains(g)) return g;
  }
  // dentro del recuadro de un bloque (huecos entre letras o líneas): gana el más pequeño
  let best = null, area = Infinity;
  svg.querySelectorAll('[data-blk]').forEach((g) => {
    const r = g.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) { const a = r.width * r.height; if (a < area) { area = a; best = g; } }
  });
  return best;
}

function bindDrag() {
  const host = $('#preview'); let d = null;
  host.addEventListener('pointerdown', (e) => {
    const svg = liveSvg(); if (!svg) return;

    // 1. Manija de redimensionar esquina
    const hitHandle = e.target.closest && e.target.closest('.selhandle');
    if (hitHandle && S.sel) {
      const h = hitHandle.getAttribute('data-h');
      const o = ensureOff(S.sel);
      const b = blockBox(svg, S.sel, true) || { x: 0, y: 0, w: 100, h: 100 };
      const ctm = svg.getScreenCTM();
      d = {
        mode: 'resize',
        handle: h,
        id: S.sel,
        startX: e.clientX,
        startY: e.clientY,
        startS: o.s || 1,
        startPosZ: S.pos.z || 1,
        cx: b.x + b.w / 2,
        cy: b.y + b.h / 2,
        k: ctm ? ctm.a : 1,
      };
      host.setPointerCapture(e.pointerId);
      return;
    }

    // 2. Elemento seleccionado con data-blk
    const hit = blockAtPoint(e.clientX, e.clientY);
    if (hit && S.inner && hit.getAttribute('data-blk') === S.sel && (isSubImg(S.sel) || fillEx(S.sel))) {
      const bb = blockBox(svg, S.sel, true) || { w: 300, h: 300 }, fe = fillEx(S.sel);
      d = { mode: 'inner', id: S.sel, ex: fe, x: e.clientX, y: e.clientY, f: fe ? { px: fe.ix || 0, py: fe.iy || 0 } : { px: 0, py: 0, ...((S.imgFx || {})[S.sel] || {}) }, k: svg.getScreenCTM().a, bw: bb.w, bh: bb.h };
      host.setPointerCapture(e.pointerId);
      return;
    }
    if (hit) {
      const id = hit.getAttribute('data-blk');
      S.sel = id;
      const o = ensureOff(id);
      highlightSidebarInput(id);
      d = { mode: 'move', id, x: e.clientX, y: e.clientY, o: { ...o }, k: svg.getScreenCTM().a, startPos: { ...S.pos } };
      host.setPointerCapture(e.pointerId);
      showSel();
      return;
    }

    // 3. Clic sobre la foto principal
    if (S.photo) {
      S.sel = 'photo';
      d = { mode: 'photo', x: e.clientX, y: e.clientY, p: { ...S.pos } };
      host.setPointerCapture(e.pointerId);
      highlightSidebarInput('photo');
      showSel();
      return;
    }

    S.sel = null;
    showSel();
  });

  host.addEventListener('pointermove', (e) => {
    if (!d) return;
    const svg = liveSvg(); if (!svg) return;

    if (d.mode === 'resize') {
      const dx = (e.clientX - d.startX) / d.k;
      const dy = (e.clientY - d.startY) / d.k;
      let factor = 0;
      if (d.handle === 'se') factor = (dx + dy) / 220;
      else if (d.handle === 'nw') factor = (-dx - dy) / 220;
      else if (d.handle === 'ne') factor = (dx - dy) / 220;
      else if (d.handle === 'sw') factor = (-dx + dy) / 220;

      if (d.id === 'photo') {
        S.pos.z = Math.min(3, Math.max(0.6, d.startPosZ * (1 + factor)));
        $('#posZ').value = Math.round(S.pos.z * 100);
        draw();
      } else {
        const o = ensureOff(d.id);
        o.s = Math.min(4, Math.max(0.25, d.startS * (1 + factor)));
        applyOffsets(svg, S.off);
        showSel();
      }
      return;
    }

    if (d.mode === 'inner') {
      const px = d.f.px + (e.clientX - d.x) / d.k / d.bw, py = d.f.py + (e.clientY - d.y) / d.k / d.bh;
      const cl = (v) => Math.max(-1.5, Math.min(1.5, v));
      if (d.ex) { d.ex.ix = cl(px); d.ex.iy = cl(py); draw(); return; }
      S.imgFx[d.id] = { ...(S.imgFx[d.id] || {}), px: cl(px), py: cl(py) };
      draw(); return;
    }

    if (d.mode === 'move') {
      if (d.id === 'photo' && S.photoDim) {
        const f = FORMATS[S.fmt], k = f.w / svg.getBoundingClientRect().width;
        const pdx = (e.clientX - d.x) * k, pdy = (e.clientY - d.y) * k;
        const mode = S.fitMode === 'cover' ? 'cover' : 'contain';
        const base = mode === 'cover' ? Math.max(f.w / S.photoDim.w, f.h / S.photoDim.h) : Math.min(f.w / S.photoDim.w, f.h / S.photoDim.h);
        const ex = S.photoDim.w * base * S.pos.z - f.w, ey = S.photoDim.h * base * S.pos.z - f.h;
        if (Math.abs(ex) > 1) S.pos.x = Math.min(1, Math.max(0, d.startPos.x - pdx / ex));
        if (Math.abs(ey) > 1) S.pos.y = Math.min(1, Math.max(0, d.startPos.y - pdy / ey));
        $('#posX').value = Math.round(S.pos.x * 100); $('#posY').value = Math.round(S.pos.y * 100);
        draw();
      } else {
        const o = S.off[d.id];
        o.dx = d.o.dx + (e.clientX - d.x) / d.k;
        o.dy = d.o.dy + (e.clientY - d.y) / d.k;
        applyOffsets(svg, S.off);
        showSel();
      }
      return;
    }

    if (d.mode === 'photo' && S.photoDim) {
      const f = FORMATS[S.fmt], k = f.w / svg.getBoundingClientRect().width;
      const dx = (e.clientX - d.x) * k, dy = (e.clientY - d.y) * k;
      const mode = S.fitMode === 'cover' ? 'cover' : 'contain';
      const base = mode === 'cover' ? Math.max(f.w / S.photoDim.w, f.h / S.photoDim.h) : Math.min(f.w / S.photoDim.w, f.h / S.photoDim.h);
      const ex = S.photoDim.w * base * S.pos.z - f.w, ey = S.photoDim.h * base * S.pos.z - f.h;
      if (Math.abs(ex) > 1) S.pos.x = Math.min(1, Math.max(0, d.p.x - dx / ex));
      if (Math.abs(ey) > 1) S.pos.y = Math.min(1, Math.max(0, d.p.y - dy / ey));
      $('#posX').value = Math.round(S.pos.x * 100); $('#posY').value = Math.round(S.pos.y * 100);
      draw();
    }
  });

  host.addEventListener('wheel', (e) => { const fe0 = fillEx(S.sel); if (S.inner && fe0) { e.preventDefault(); fe0.iz = Math.max(1, Math.min(4, (fe0.iz || 1) * (e.deltaY < 0 ? 1.06 : 0.94))); draw(); return; } if (!S.inner || !isSubImg(S.sel)) return; e.preventDefault(); const f = (S.imgFx || {})[S.sel] || {}; setImgFx('z', Math.max(1, Math.min(4, (f.z || 1) * (e.deltaY < 0 ? 1.06 : 0.94)))); }, { passive: false });
  const end = () => { d = null; };
  host.addEventListener('pointerup', end);
  host.addEventListener('pointercancel', end);

  host.addEventListener('dblclick', (e) => {
    const hit = blockAtPoint(e.clientX, e.clientY);
    if (hit) {
      const id = hit.getAttribute('data-blk');
      S.sel = id;
      showSel();
      if (id === 'photo' || id === 'photo2' || (id && id.startsWith('subphoto_')) || (id.startsWith('x') && S.extras.find((x) => x.id === id)?.type === 'image')) {
        triggerPhotoUploadFor(id);
      } else {
        openInPlaceEditor(id);
      }
    }
  });

  const scale = (m) => {
    if (!S.sel) return;
    if (S.sel === 'photo') {
      S.pos.z = Math.min(3, Math.max(0.6, (S.pos.z || 1) * m));
      $('#posZ').value = Math.round(S.pos.z * 100);
      draw();
      return;
    }
    const o = ensureOff(S.sel);
    o.s = Math.min(3, Math.max(0.4, (o.s || 1) * m));
    applyOffsets(liveSvg(), S.off);
    showSel();
  };

  const addExtra = (e) => {
    const n = (S.extras.length % 5) - 2;
    e.fx += n * 0.07; e.fy += n * 0.07;
    e.id = 'x' + (++S.xid);
    S.extras.push(e);
    S.sel = e.id;
    draw();
  };
  addExtraRef = addExtra;

  $('#addText').onclick = () => addExtra({ type: 'text', text: 'Nuevo texto', fx: 0.5, fy: 0.5, sz: 0.07, color: S.bg === 'solido' && S.bgA.toLowerCase() === '#ffffff' ? '#111315' : '#ffffff', weight: 800, shadow: false, font: 'Archivo' });
  $('#addRect').onclick = () => addExtra({ type: 'rect', fx: 0.5, fy: 0.5, w: 0.4, h: 0.1, r: 0.02, color: S.brand.accent });
  $('#addCirc').onclick = () => addExtra({ type: 'circle', fx: 0.5, fy: 0.5, w: 0.25, h: 0.25, color: S.brand.accent });
  $('#addLine').onclick = () => addExtra({ type: 'line', fx: 0.5, fy: 0.5, w: 0.4, h: 0.008, color: S.brand.accent });
  if ($('#addRibbon')) $('#addRibbon').onclick = () => addExtra({ type: 'icon', name: 'ribbon', fx: 0.5, fy: 0.22, w: 0.14, color: '#111315', sw: 2.2 });

  // Botones de la barra de selección flotante
  if ($('#tbBold')) $('#tbBold').onclick = () => toggleFormat('**');
  if ($('#tbItalic')) $('#tbItalic').onclick = () => toggleFormat('//');
  if ($('#tbUnderline')) $('#tbUnderline').onclick = () => toggleFormat('__');
  $('#tbEdit').onclick = () => openInPlaceEditor(S.sel);
  $('#tbFront').onclick = () => moveLayer(S.sel, 'front');
  if ($('#tbUp')) $('#tbUp').onclick = () => moveLayer(S.sel, 'up');
  if ($('#tbDown')) $('#tbDown').onclick = () => moveLayer(S.sel, 'down');
  if ($('#tbBack')) $('#tbBack').onclick = () => moveLayer(S.sel, 'back');
  $('#tbPlus').onclick = () => scale(1.1);
  $('#tbMinus').onclick = () => scale(1 / 1.1);
  $('#tbReset').onclick = () => { if (S.sel) { delete S.off[S.sel]; applyOffsets(liveSvg(), S.off); showSel(); } };
  $('#tbDel').onclick = () => {
    if (!S.sel) return;
    if (S.sel[0] === 'x') S.extras = S.extras.filter((e) => e.id !== S.sel);
    else S.hide[S.sel] = true;
    delete S.off[S.sel];
    S.sel = null;
    draw();
  };

  // Formato de texto desde el panel lateral (resaltar, subrayar, negrita, color)
  let lastTA = null;
  const registerTA = (el) => {
    el.addEventListener('focus', () => { lastTA = el; });
    el.addEventListener('mouseup', () => { lastTA = el; });
    el.addEventListener('keyup', () => { lastTA = el; });
  };
  document.querySelectorAll('[data-k], [data-b], #ipText').forEach(registerTA);

  document.querySelectorAll('.fmt [data-f]').forEach((btn) => {
    btn.addEventListener('mousedown', (e) => e.preventDefault());
    btn.onclick = () => {
      const m = btn.dataset.f;
      let el = lastTA;

      if (!el && S.sel) {
        highlightSidebarInput(S.sel);
        el = lastTA;
      }

      if (!el || !el.value) {
        if (S.sel) { toggleFormat(m); return; }
        return toast('Haz clic en un campo de texto y selecciona lo que quieras marcar');
      }

      let a = el.selectionStart, b = el.selectionEnd;
      const v = el.value;

      if (a === b) {
        const isW = (ch) => !!ch && /[\p{L}\p{N}]/u.test(ch);
        let start = a, end = b;
        while (start > 0 && isW(v[start - 1])) start--;
        while (end < v.length && isW(v[end])) end++;
        if (start < end) {
          a = start;
          b = end;
        } else {
          toggleFormat(m);
          return;
        }
      }

      while (a < b && /\s/.test(v[a])) a++;
      while (b > a && /\s/.test(v[b - 1])) b--;

      const wrapped = v.slice(a - m.length, a) === m && v.slice(b, b + m.length) === m;
      const nv = wrapped
        ? v.slice(0, a - m.length) + v.slice(a, b) + v.slice(b + m.length)
        : v.slice(0, a) + m + v.slice(a, b) + m + v.slice(b);

      el.value = nv;
      const k = el.dataset.k;
      if (k) {
        S.content[k] = k === 'points' ? nv.split('\n') : nv;
      } else if (el.id === 'ipText') {
        if ($('#ipText').oninput) $('#ipText').oninput();
      }
      const off = wrapped ? -m.length : m.length;
      el.setSelectionRange(a + off, b + off);
      el.focus();
      draw();
      toast(`Formato ${m === '__' ? 'subrayado' : m === '**' ? 'negrita' : m === '==' ? 'resaltado' : 'color'} aplicado`);
    };
  });

  if ($('#tbBlur')) { $('#tbBlur').oninput = (e) => setImgFx('blur', +e.target.value); $('#tbOp').oninput = (e) => setImgFx('op', +e.target.value / 100); $('#tbGray').onchange = (e) => setImgFx('gray', e.target.checked); }
  $('#hlColor').oninput = (e) => { S.hl = e.target.value; draw(); };

  const addMore = $('#addMore');
  addMore.onchange = () => {
    const v = addMore.value; if (!v) return;
    if (v === 'mourning') addExtra({ type: 'icon', name: 'ribbon', fx: 0.5, fy: 0.22, w: 0.14, color: '#111315', sw: 2.2 });
    else if (v === 'dove') addExtra({ type: 'icon', name: 'dove', fx: 0.5, fy: 0.25, w: 0.22, color: '#ffffff', sw: 1.8 });
    else if (v === 'cristal') addExtra({ type: 'cristal', shape: 'rect', fx: 0.5, fy: 0.5, w: 0.7, h: 0.22, r: 0.04, color: '#ffffff', blur: 18 });
    else if (v === 'cristalC') addExtra({ type: 'cristal', shape: 'circle', fx: 0.5, fy: 0.5, w: 0.4, h: 0.4, color: '#ffffff', blur: 18 });
    else if (v === 'highlight') addExtra({ type: 'rect', fx: 0.5, fy: 0.5, w: 0.45, h: 0.045, r: 0.004, color: S.hl, op: 0.6, blend: true });
    else if (v === 'underline') addExtra({ type: 'line', fx: 0.5, fy: 0.5, w: 0.4, h: 0.007, color: S.brand.accent });
    else if (v.startsWith('icon:')) addExtra({ type: 'icon', name: v.slice(5), fx: 0.5, fy: 0.5, w: 0.14, color: S.brand.accent, sw: 1.8 });
    else addExtra({ type: v, fx: 0.5, fy: 0.5, w: 0.25, h: v === 'arrow' ? 0.14 : 0.25, color: S.brand.accent });
    addMore.value = '';
  };

  $('#bgA').oninput = (e) => { S.bgA = e.target.value; if (S.bg !== 'solido' && S.bg !== 'degrade') S.bg = 'solido'; syncInputs(); draw(); };
  $('#bgB').oninput = (e) => { S.bgB = e.target.value; S.bg = 'degrade'; syncInputs(); draw(); };
  $('#btnBlank').onclick = () => openEditor(PRESETS[0]);

  const cur = () => S.extras.find((q) => q.id === S.sel);
  if ($('#pFont')) $('#pFont').onchange = (e) => { const x = cur(); if (x) { x.font = e.target.value; draw(); } };
  if ($('#pBold')) $('#pBold').onclick = () => { const x = cur(); if (x) { x.weight = (x.weight || 800) >= 800 ? 500 : 900; draw(); } };
  if ($('#pItalic')) $('#pItalic').onclick = () => { const x = cur(); if (x) { x.italic = !x.italic; draw(); } };
  if ($('#pRot')) $('#pRot').oninput = (e) => { const x = cur(); if (x) { x.rot = +e.target.value; draw(); } };
  if ($('#pOp')) $('#pOp').oninput = (e) => { const x = cur(); if (x) { x.op = +e.target.value / 100; draw(); } };
  if ($('#pBgOn')) $('#pBgOn').onchange = (e) => { const x = cur(); if (x) { x.bg = e.target.checked ? $('#pBg').value : ''; draw(); } };
  if ($('#pBg')) $('#pBg').oninput = (e) => { const x = cur(); if (x && $('#pBgOn').checked) { x.bg = e.target.value; draw(); } };
  if ($('#pStrokeOn')) $('#pStrokeOn').onchange = (e) => { const x = cur(); if (x) { x.stroke = e.target.checked ? $('#pStroke').value : ''; draw(); } };
  if ($('#pStroke')) $('#pStroke').oninput = (e) => { const x = cur(); if (x && $('#pStrokeOn').checked) { x.stroke = e.target.value; draw(); } };
  if ($('#pDup')) $('#pDup').onclick = () => { const x = cur(); if (!x) return; const c2 = { ...JSON.parse(JSON.stringify(x)), id: 'x' + (++S.xid), fx: Math.min(0.95, x.fx + 0.04), fy: Math.min(0.95, x.fy + 0.04) }; S.extras.push(c2); S.sel = c2.id; draw(); };

  $('#addImgBtn').onclick = () => $('#addImg').click();
  $('#addImg').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { const url = await fileToDataUrl(f, 900); const im = await loadImage(url); addExtra({ type: 'image', src: url, fx: 0.5, fy: 0.5, w: 0.25, ar: im.naturalHeight / im.naturalWidth }); } catch (er) { toast(er.message); } e.target.value = ''; };
  $('#btnRestore').onclick = () => { S.hide = {}; draw(); };
  $('#tbColor').oninput = (e) => { const x = S.extras.find((q) => q.id === S.sel); if (x) { x.color = e.target.value; draw(); } };
}

(async function init() {
  await ready();
  bind(); renderDates(); renderCatalog(); initHome({ S, $, chips, toast, show, renderCatalog, openPiece }); try { history.replaceState({ view: 'home' }, ''); } catch { /* sin historial */ } show('home', { pop: true });
})();

// Brillo y leve inclinación de las tarjetas según el mouse
(() => {
  const g = document.getElementById('grid'); if (!g || matchMedia('(hover:none)').matches) return;
  let raf = 0;
  g.addEventListener('pointermove', (e) => {
    const c = e.target.closest('.card'); if (!c) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      if (!matchMedia('(prefers-reduced-motion:reduce)').matches) c.style.transform = `translate(-4px,-4px) perspective(700px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 5}deg)`;
    });
  });
  g.addEventListener('pointerout', (e) => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
})();

// Títulos con entrada palabra por palabra
(() => {
  const h = document.querySelector('#vCatalog h1'); if (!h) return;
  let n = 0;
  const wrap = (node) => [...node.childNodes].forEach((ch) => {
    if (ch.nodeType === 3) { const f = document.createDocumentFragment(); ch.textContent.split(/\s+/).forEach((w) => { if (!w.trim()) return; const sp = document.createElement('span'); sp.className = 'w'; const i = document.createElement('i'); i.style.setProperty('--n', n++); i.textContent = w; sp.append(i); f.append(sp); }); ch.replaceWith(f); }
    else if (ch.nodeType === 1 && ch.tagName !== 'BR') wrap(ch);
  });
  wrap(h);
})();

// Lámpara grande en las portadas (inicio y catálogo) + interruptor en la barra superior: la luz vive en toda la app
(() => {
  const tb = document.getElementById('themeBtn'); if (tb) tb.onclick = toggleLamp;
  setDark(!lampOn);
})();

// Cabecera del sitio: transparente, se esconde al bajar y vuelve al subir; mide su alto para no tapar el contenido
(() => {
  const hd = document.getElementById('siteHeader'); if (!hd) return;
  const setH = () => document.documentElement.style.setProperty('--hh', hd.offsetHeight + 'px');
  setH(); addEventListener('resize', setH); if (window.ResizeObserver) new ResizeObserver(setH).observe(hd);
  let ly = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (S.view === 'editor') hd.classList.remove('is-tucked');
    else if (y > ly + 6 && y > 160) hd.classList.add('is-tucked');
    else if (y < ly - 6 || y < 60) hd.classList.remove('is-tucked');
    ly = y;
  }, { passive: true });
})();

{ const y = document.getElementById('footYear'); if (y) y.textContent = new Date().getFullYear(); const t = document.getElementById('toTop'); if (t) t.onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }; }

/* ───────────── Panel de herramientas contextual (izquierda) ───────────── */
const fillEx = (id) => { const e = S.extras.find((x) => x.id === id); return e && e.img ? e : null; };
const isSubImg = (id) => !!id && (/^subphoto_\d+$/.test(id) || id === 'photo2');
const TEXT_BLK = ['title', 'body', 'badge', 'note', 'sideText', 'sideL', 'sideR', 'big'];
const isTx = (id) => /^tx\d+$/.test(id || '');
function selKind() {
  if (!S.sel) return 'none';
  const ex = S.extras.find((e) => e.id === S.sel);
  if (ex) return ex.type === 'ssoma' ? 'ssoma' : ex.type === 'nfpa' ? 'nfpaX' : ex.type === 'text' ? 'text' : ex.type === 'image' ? 'image' : ex.type === 'cristal' ? 'cristal' : 'shape';
  if (S.sel === 'bgfx') return 'fondo';
  if (S.sel === 'ssomagal') return 'gallery';
  if (/^sign\d*$/.test(S.sel)) return 'sign';
  if (S.sel === 'nfpa') return 'nfpa';
  if (S.sel === 'photo') return 'bg';
  if (isSubImg(S.sel)) return 'image';
  if (TEXT_BLK.includes(S.sel) || isTx(S.sel) || /^p\d+(_\d+)?$/.test(S.sel)) return 'text';
  return 'block';
}
const fxOf = () => { const ex = S.extras.find((e) => e.id === S.sel); return ex || (S.sel === 'photo' ? (S.fx || {}) : ((S.imgFx || {})[S.sel] || {})); };
const cxSlider = (id, label, min, max, val) => `<label class="cx-row"><span>${label}</span><input type="range" id="${id}" min="${min}" max="${max}" value="${Math.round(val)}"></label>`;
const cxBtn = (id, label, cls = '') => `<button type="button" class="btn ghost cx-btn ${cls}" id="${id}">${label}</button>`;
const click = (sel) => () => { const el = $(sel); if (el) el.click(); };

function renderCtx() {
  const host = $('#ctx'); if (!host) return;
  const kind = selKind(), key = kind + ':' + (S.sel || '') + ':' + (S.inner ? 1 : 0);
  if (key === ctxKey) return; ctxKey = key;
  const f = fxOf(), ex = S.extras.find((e) => e.id === S.sel), on = (id, ev, fn) => { const el = host.querySelector('#' + id); if (el) el[ev] = fn; };
  let html = '', wire = () => {};
  const common = S.sel === 'bgfx' ? `<div class="cx-sec">${cxBtn('cxDesel', 'Terminar de editar el fondo', 'wide')}</div>` : S.sel ? `<div class="cx-sec"><h4>Capas y posición</h4><div class="cx-grid">${cxBtn('cxFront', '↑ Al frente')}${cxBtn('cxUp', '▲ Subir')}${cxBtn('cxDown', '▼ Bajar')}${cxBtn('cxBack', '↓ Al fondo')}${cxBtn('cxReset', '↺ Posición')}${cxBtn('cxDel', '🗑 Quitar', 'danger')}</div>${cxBtn('cxDesel', 'Terminar de editar', 'wide')}</div>` : '';
  const wireCommon = () => { on('cxFront', 'onclick', click('#tbFront')); on('cxUp', 'onclick', click('#tbUp')); on('cxDown', 'onclick', click('#tbDown')); on('cxBack', 'onclick', click('#tbBack')); on('cxReset', 'onclick', click('#tbReset')); on('cxDel', 'onclick', click('#tbDel')); on('cxDesel', 'onclick', () => { S.sel = null; S.inner = false; showSel(); }); };
  if (kind === 'none') {
    html = `<div class="cx-sec"><h4>Edita tu diseño</h4><p class="cx-hint">Haz clic en cualquier cosa del lienzo: texto, foto o figura. Aquí aparecen sus herramientas.</p>${cxBtn('cxSs', '🦺 Símbolos SSOMA (señales)', 'wide solid')}${cxBtn('cxBgd', '🎨 Diseñar el fondo', 'wide')}${cxBtn('cxBgUp', '🖼 Cargar foto de fondo', 'wide')}${S.photo ? cxBtn('cxBg', '✨ Efectos de la foto de fondo', 'wide') : ''}</div>
    <div class="cx-sec"><h4>Añadir</h4><div class="cx-grid">${cxBtn('aText', 'T Texto')}${cxBtn('aImg', '📷 Imagen')}${cxBtn('aPhC', '◉ Foto en círculo')}${cxBtn('aPhR', '▣ Foto en cuadro')}${cxBtn('aRect', '▭ Rectángulo')}${cxBtn('aCirc', '● Círculo')}${cxBtn('aRas', '✂ Papel rasgado')}${cxBtn('aPin', '🖌 Pincel')}${cxBtn('aCris', '◻ Cristal')}${cxBtn('aCrisC', '◯ Cristal círculo')}${cxBtn('aHl', '▬ Resaltador')}${cxBtn('aLine', '— Línea')}${cxBtn('aArr', '➤ Flecha')}${cxBtn('aStar', '★ Estrella')}</div></div>`;
    wire = () => {
      const A = (o) => () => addExtraRef && addExtraRef({ fx: 0.5, fy: 0.5, color: S.brand.accent, ...o });
      on('cxBg', 'onclick', () => { S.sel = 'photo'; showSel(); }); on('cxBgd', 'onclick', () => { S.sel = 'bgfx'; showSel(); }); on('cxSs', 'onclick', () => { S.sel = 'ssomagal'; showSel(); }); on('cxBgUp', 'onclick', () => triggerPhotoUploadFor('photo'));
      on('aText', 'onclick', click('#addText')); on('aImg', 'onclick', click('#addImgBtn'));
      on('aPhC', 'onclick', () => { A({ type: 'circle', w: 0.4, h: 0.4 })(); $('#fillImg').click(); }); on('aPhR', 'onclick', () => { A({ type: 'rect', w: 0.45, h: 0.45, r: 0.03 })(); $('#fillImg').click(); });
      on('aRect', 'onclick', A({ type: 'rect', w: 0.4, h: 0.1, r: 0.02 })); on('aCirc', 'onclick', A({ type: 'circle', w: 0.25, h: 0.25 }));
      on('aRas', 'onclick', A({ type: 'rasgado', w: 0.8, h: 0.09, color: '#ffffff' })); on('aPin', 'onclick', A({ type: 'pincel', w: 0.6, h: 0.12, color: S.brand.primary }));
      on('aCris', 'onclick', A({ type: 'cristal', shape: 'rect', w: 0.7, h: 0.22, r: 0.04, color: '#ffffff', blur: 18 })); on('aCrisC', 'onclick', A({ type: 'cristal', shape: 'circle', w: 0.4, h: 0.4, color: '#ffffff', blur: 18 }));
      on('aHl', 'onclick', A({ type: 'rect', w: 0.45, h: 0.045, r: 0.004, color: S.hl, op: 0.6, blend: true })); on('aLine', 'onclick', A({ type: 'line', w: 0.4, h: 0.007 }));
      on('aArr', 'onclick', A({ type: 'arrow', w: 0.25, h: 0.14 })); on('aStar', 'onclick', A({ type: 'star', w: 0.2, h: 0.2 }));
    };
  } else if (kind === 'gallery' || kind === 'sign' || kind === 'ssoma') {
    const mode = kind === 'gallery' ? 'add' : 'replace';
    html = `<div class="cx-sec"><h4>${mode === 'add' ? 'Símbolos SSOMA' : 'Cambiar símbolo'}</h4><p class="cx-hint">${mode === 'add' ? 'Elige un símbolo para añadirlo a tu cartel. Colores y formas según NTP 399.010-1 / ISO 7010.' : 'Elige otro símbolo para reemplazar el actual.'}</p><div id="sgBox"></div></div>${kind === 'ssoma' ? `<div class="cx-sec"><h4>Señal</h4>${cxSlider('cxRot', 'Giro', -180, 180, ex.rot || 0)}${cxBtn('cxDup', '⧉ Duplicar', 'wide')}</div>` : ''}${kind === 'gallery' ? `<div class="cx-sec"><h4>Otros elementos SSOMA</h4><div class="cx-grid">${cxBtn('aNfpa', '◆ Rombo NFPA 704')}${cxBtn('aBack', '← Volver')}</div></div>` : ''}`;
    wire = () => {
      const pick = (id) => { if (mode === 'add') addExtraRef && addExtraRef({ type: 'ssoma', sid: id, fx: 0.5, fy: 0.5, w: 0.26 }); else if (kind === 'ssoma') { ex.sid = id; ctxKey = ''; draw(); } else setSignSym(S.sel, id); };
      symGallery(host.querySelector('#sgBox'), pick);
      if (kind === 'ssoma') { on('cxRot', 'oninput', (e) => { ex.rot = +e.target.value; draw(); }); on('cxDup', 'onclick', click('#pDup')); }
      if (kind === 'gallery') { on('aNfpa', 'onclick', () => addExtraRef && addExtraRef({ type: 'nfpa', vals: ['3', '0', '0', ''], fx: 0.5, fy: 0.5, w: 0.3 })); on('aBack', 'onclick', () => { S.sel = null; showSel(); }); }
    };
  } else if (kind === 'nfpa' || kind === 'nfpaX') {
    const vals = kind === 'nfpa' ? String(S.content.nfpa || '3|0|0|').split('|') : (ex.vals || ['3', '0', '0', '']), lv = (v) => [0, 1, 2, 3, 4].map((n) => `<option value="${n}"${String(v) === String(n) ? ' selected' : ''}>${n}</option>`).join(''), spv = (v) => ['', 'W', 'OX', 'ACID', 'COR'].map((n) => `<option value="${n}"${String(v) === n ? ' selected' : ''}>${n || '— ninguno —'}</option>`).join('');
    html = `<div class="cx-sec"><h4>Rombo NFPA 704</h4><label class="cx-row"><span>🔵 Salud</span><select id="nfH">${lv(vals[0])}</select></label><label class="cx-row"><span>🔴 Inflamabilidad</span><select id="nfF">${lv(vals[1])}</select></label><label class="cx-row"><span>🟡 Reactividad</span><select id="nfR">${lv(vals[2])}</select></label><label class="cx-row"><span>⚪ Riesgo especial</span><select id="nfS">${spv(vals[3])}</select></label></div>`;
    wire = () => { const set = () => { const v = ['nfH', 'nfF', 'nfR', 'nfS'].map((id) => host.querySelector('#' + id).value); if (kind === 'nfpa') S.content.nfpa = v.join('|'); else ex.vals = v; draw(); }; ['nfH', 'nfF', 'nfR', 'nfS'].forEach((id) => { host.querySelector('#' + id).onchange = set; }); };
  } else if (kind === 'fondo') {
    const g = S.bgFx || BGFX_DEFAULT, opt = (v, l, cur) => `<option value="${v}"${cur === v ? ' selected' : ''}>${l}</option>`;
    html = `<div class="cx-sec"><h4>Foto de fondo</h4><div class="cx-grid">${cxBtn('cxBgUp', S.photo ? '📷 Cambiar foto' : '📷 Cargar foto', 'solid')}${S.photo ? cxBtn('cxBg', '✨ Efectos de la foto') : ''}</div></div>
    <div class="cx-sec"><h4>Color y degradado</h4><label class="cx-row chk"><input type="checkbox" id="fxOn"> Usar mi propio fondo</label>
      <label class="cx-row"><span>Tipo</span><select id="fxType">${opt('solid', 'Color liso', g.type)}${opt('linear', 'Degradado lineal', g.type)}${opt('radial', 'Degradado radial', g.type)}</select></label>
      <div class="cx-two2"><label class="cx-row"><span>Color 1</span><input type="color" id="fxC1" value="${g.c1}"></label><label class="cx-row"><span>Color 2</span><input type="color" id="fxC2" value="${g.c2}"></label></div>${cxSlider('fxAng', 'Ángulo del degradado', 0, 360, g.angle)}
      <label class="cx-row chk"><input type="checkbox" id="fxHide"> Reemplazar el fondo de la plantilla</label></div>
    <div class="cx-sec"><h4>División del fondo</h4><label class="cx-row"><span>Cortar</span><select id="fxSplit">${opt('none', 'Sin división', g.split)}${opt('v', 'En vertical (mitad y mitad)', g.split)}${opt('h', 'En horizontal (arriba / abajo)', g.split)}${opt('diag', 'En diagonal', g.split)}</select></label>
      <label class="cx-row"><span>Borde del corte</span><select id="fxEdge">${opt('recto', 'Recto', g.edge)}${opt('rasgado', 'Papel rasgado', g.edge)}${opt('onda', 'Ondas', g.edge)}${opt('curva', 'Curva suave', g.edge)}</select></label>
      ${cxSlider('fxPos', 'Posición del corte', 15, 85, g.splitPos)}<label class="cx-row"><span>Color de la otra mitad</span><input type="color" id="fxSC" value="${g.splitCol}"></label></div>
    <div class="cx-sec"><h4>Textura</h4><label class="cx-row"><span>Textura</span><select id="fxTex">${opt('none', 'Ninguna', g.tex)}${opt('arrugado', 'Papel arrugado', g.tex)}${opt('grano', 'Grano fino', g.tex)}${opt('puntos', 'Puntos', g.tex)}${opt('lineas', 'Líneas diagonales', g.tex)}${opt('cuadricula', 'Cuadrícula', g.tex)}</select></label>${cxSlider('fxTexOp', 'Intensidad', 5, 100, (g.texOp ?? 0.35) * 100)}</div>
    <div class="cx-sec"><h4>Marco redondeado</h4><label class="cx-row chk"><input type="checkbox" id="fxFrame"> Mostrar marco <input type="color" id="fxFC" value="${g.frameCol}"></label>${cxSlider('fxFI', 'Distancia al borde', 10, 140, g.frameInset)}${cxSlider('fxFR', 'Redondeo', 0, 140, g.frameR)}</div>
    <div class="cx-sec"><h4>Efecto cristal y formas</h4><div class="cx-grid">${cxBtn('aCris', '◻ Cristal')}${cxBtn('aCrisC', '◯ Cristal círculo')}${cxBtn('aCirc', '● Círculo')}${cxBtn('aRas', '✂ Papel rasgado')}${cxBtn('aPin', '🖌 Pincel')}${cxBtn('aRect', '▭ Banda')}</div></div>`;
    wire = () => {
      const set = (k, v) => { S.bgFx = { ...(S.bgFx || BGFX_DEFAULT), on: true, [k]: v }; const o = host.querySelector('#fxOn'); if (o) o.checked = true; draw(); };
      const q = (id) => host.querySelector('#' + id);
      q('fxOn').checked = !!g.on; q('fxOn').onchange = (e) => { S.bgFx = { ...(S.bgFx || BGFX_DEFAULT), on: e.target.checked }; draw(); };
      q('fxHide').checked = g.hideTpl !== false; q('fxHide').onchange = (e) => set('hideTpl', e.target.checked);
      q('fxType').onchange = (e) => set('type', e.target.value); q('fxC1').oninput = (e) => set('c1', e.target.value); q('fxC2').oninput = (e) => set('c2', e.target.value); q('fxAng').oninput = (e) => set('angle', +e.target.value);
      q('fxSplit').onchange = (e) => set('split', e.target.value); q('fxEdge').onchange = (e) => set('edge', e.target.value); q('fxPos').oninput = (e) => set('splitPos', +e.target.value); q('fxSC').oninput = (e) => set('splitCol', e.target.value);
      q('fxTex').onchange = (e) => set('tex', e.target.value); q('fxTexOp').oninput = (e) => set('texOp', +e.target.value / 100);
      q('fxFrame').checked = !!g.frame; q('fxFrame').onchange = (e) => set('frame', e.target.checked); q('fxFC').oninput = (e) => set('frameCol', e.target.value); q('fxFI').oninput = (e) => set('frameInset', +e.target.value); q('fxFR').oninput = (e) => set('frameR', +e.target.value);
      on('cxBgUp', 'onclick', () => triggerPhotoUploadFor('photo')); on('cxBg', 'onclick', () => { S.sel = 'photo'; showSel(); });
      const A = (o) => () => addExtraRef && addExtraRef({ fx: 0.5, fy: 0.5, color: S.brand.accent, ...o });
      on('aCris', 'onclick', A({ type: 'cristal', shape: 'rect', w: 0.7, h: 0.22, r: 0.04, color: '#ffffff', blur: 18 })); on('aCrisC', 'onclick', A({ type: 'cristal', shape: 'circle', w: 0.4, h: 0.4, color: '#ffffff', blur: 18 }));
      on('aCirc', 'onclick', A({ type: 'circle', w: 0.3, h: 0.3, op: 0.35 })); on('aRas', 'onclick', A({ type: 'rasgado', w: 0.9, h: 0.1, color: '#ffffff' })); on('aPin', 'onclick', A({ type: 'pincel', w: 0.6, h: 0.12, color: S.brand.primary })); on('aRect', 'onclick', A({ type: 'rect', w: 1, h: 0.14, r: 0, color: S.brand.primary }));
    };
  } else if (kind === 'bg') {
    html = `<div class="cx-sec"><h4>Foto de fondo</h4><div class="cx-grid">${cxBtn('cxChg', '📷 Cambiar foto', 'solid')}${cxBtn('cxRmBg', '✨ Quitar fondo')}${cxBtn('cxBgd', '🎨 Color, división y texturas', 'wide')}</div></div>
    <div class="cx-sec"><h4>Efectos</h4>${cxSlider('cxBlur', 'Desenfoque', 0, 30, f.blur || 0)}${cxSlider('cxOp', 'Opacidad', 5, 100, (f.op ?? 1) * 100)}<label class="cx-row chk"><input type="checkbox" id="cxGray"> Blanco y negro</label>
      <div class="cx-two"><label class="cx-row"><span>Velo</span><input type="color" id="cxVeil" value="${f.veil || '#ffffff'}"></label>${cxSlider('cxVeilOp', 'Fuerza', 0, 90, (f.veilOp || 0) * 100)}</div>
      <label class="cx-row"><span>Fundido de bordes</span><select id="cxFeather">${$('#featherSel') ? $('#featherSel').innerHTML : ''}</select></label>${cxSlider('cxFade', 'Intensidad del fundido', 6, 95, (f.fadeAmt ?? 0.32) * 100)}</div>
    <div class="cx-sec"><h4>Encuadre</h4><label class="cx-row"><span>Ajuste</span><select id="cxFit">${$('#fitMode').innerHTML}</select></label>${cxSlider('cxZ', 'Zoom', 60, 300, (S.pos.z || 1) * 100)}${cxSlider('cxX', 'Horizontal', 0, 100, (S.pos.x ?? 0.5) * 100)}${cxSlider('cxY', 'Vertical', 0, 100, (S.pos.y ?? 0.5) * 100)}</div>
    <div class="cx-sec"><h4>Decoración sobre el fondo</h4><div class="cx-grid">${cxBtn('aCris', '◻ Cristal')}${cxBtn('aCrisC', '◯ Cristal círculo')}${cxBtn('aCirc', '● Círculo')}${cxBtn('aRas', '✂ Papel rasgado')}${cxBtn('aPin', '🖌 Pincel')}${cxBtn('aRect', '▭ Banda')}</div></div>`;
    wire = () => {
      on('cxChg', 'onclick', () => triggerPhotoUploadFor('photo')); on('cxRmBg', 'onclick', click('#btnRemoveBg')); on('cxBgd', 'onclick', () => { S.sel = 'bgfx'; showSel(); });
      on('cxBlur', 'oninput', (e) => setImgFx('blur', +e.target.value)); on('cxOp', 'oninput', (e) => setImgFx('op', +e.target.value / 100));
      const g = host.querySelector('#cxGray'); g.checked = !!f.gray; g.onchange = (e) => setImgFx('gray', e.target.checked);
      on('cxVeil', 'oninput', (e) => setImgFx('veil', e.target.value)); on('cxVeilOp', 'oninput', (e) => setImgFx('veilOp', +e.target.value / 100));
      const fe = host.querySelector('#cxFeather'); fe.value = S.feather || 'none'; fe.onchange = (e) => { S.feather = e.target.value; draw(); };
      on('cxFade', 'oninput', (e) => setImgFx('fadeAmt', +e.target.value / 100));
      const ft = host.querySelector('#cxFit'); ft.value = S.fitMode; ft.onchange = (e) => { S.fitMode = e.target.value; draw(); };
      on('cxZ', 'oninput', (e) => { S.pos.z = +e.target.value / 100; draw(); }); on('cxX', 'oninput', (e) => { S.pos.x = +e.target.value / 100; draw(); }); on('cxY', 'oninput', (e) => { S.pos.y = +e.target.value / 100; draw(); });
      const A = (o) => () => addExtraRef && addExtraRef({ fx: 0.5, fy: 0.5, color: S.brand.accent, ...o });
      on('aCris', 'onclick', A({ type: 'cristal', shape: 'rect', w: 0.7, h: 0.22, r: 0.04, color: '#ffffff', blur: 18 })); on('aCrisC', 'onclick', A({ type: 'cristal', shape: 'circle', w: 0.4, h: 0.4, color: '#ffffff', blur: 18 }));
      on('aCirc', 'onclick', A({ type: 'circle', w: 0.3, h: 0.3, op: 0.35 })); on('aRas', 'onclick', A({ type: 'rasgado', w: 0.9, h: 0.1, color: '#ffffff' })); on('aPin', 'onclick', A({ type: 'pincel', w: 0.6, h: 0.12, color: S.brand.primary })); on('aRect', 'onclick', A({ type: 'rect', w: 1, h: 0.14, r: 0, color: S.brand.primary }));
    };
  } else if (kind === 'image') {
    const isEx = !!ex, z = f.z || 1;
    html = `<div class="cx-sec"><h4>Imagen</h4><div class="cx-grid">${cxBtn('cxChg', '📷 Cambiar', 'solid')}${cxBtn('cxRmBg', '✨ Quitar fondo')}</div></div>
    ${isEx ? '' : `<div class="cx-sec"><h4>Recortar y encuadrar</h4><p class="cx-hint">Activa «Mover dentro del marco» y arrastra la imagen; con la rueda del mouse haces zoom.</p><button type="button" class="btn cx-btn wide ${S.inner ? 'solid' : 'ghost'}" id="cxInner">${S.inner ? '✓ Moviendo dentro del marco' : '✋ Mover dentro del marco'}</button>${cxSlider('cxZoom', 'Zoom', 100, 400, z * 100)}${cxSlider('cxPx', 'Horizontal', -100, 100, (f.px || 0) * 100)}${cxSlider('cxPy', 'Vertical', -100, 100, (f.py || 0) * 100)}${cxBtn('cxCenter', '↺ Centrar imagen', 'wide')}</div>`}
    <div class="cx-sec"><h4>Efectos</h4>${cxSlider('cxBlur', 'Desenfoque', 0, 30, f.blur || 0)}${cxSlider('cxOp', 'Opacidad', 5, 100, (f.op ?? 1) * 100)}<label class="cx-row chk"><input type="checkbox" id="cxGray"> Blanco y negro</label></div>`;
    wire = () => {
      on('cxChg', 'onclick', () => triggerPhotoUploadFor(S.sel)); on('cxRmBg', 'onclick', click('#btnRemoveBg'));
      on('cxInner', 'onclick', () => { S.inner = !S.inner; ctxKey = ''; renderCtx(); wireCommon(); $('#preview').classList.toggle('inner-mode', S.inner); });
      on('cxZoom', 'oninput', (e) => setImgFx('z', +e.target.value / 100)); on('cxPx', 'oninput', (e) => setImgFx('px', +e.target.value / 100)); on('cxPy', 'oninput', (e) => setImgFx('py', +e.target.value / 100));
      on('cxCenter', 'onclick', () => { S.imgFx[S.sel] = { ...(S.imgFx[S.sel] || {}), z: 1, px: 0, py: 0 }; ctxKey = ''; draw(); });
      on('cxBlur', 'oninput', (e) => setImgFx('blur', +e.target.value)); on('cxOp', 'oninput', (e) => setImgFx('op', +e.target.value / 100));
      const g = host.querySelector('#cxGray'); g.checked = !!f.gray; g.onchange = (e) => setImgFx('gray', e.target.checked);
    };
  } else if (kind === 'text') {
    const col = (ex ? ex.color : (S.txtFx[S.sel] || {}).color) || '#ffffff', fam = (ex ? ex.font : (S.txtFx[S.sel] || {}).font) || 'Archivo';
    html = `<div class="cx-sec"><h4>${isTx(S.sel) ? txName(S.sel) : 'Texto'}</h4><div class="cx-grid">${cxBtn('cxEdit', '✎ Editar texto', 'solid wide')}${cxBtn('cxMinus', 'A− Más pequeño')}${cxBtn('cxPlus', 'A+ Más grande')}${cxBtn('cxB', '<b>B</b> Negrita')}${cxBtn('cxI', '<i>I</i> Cursiva')}${cxBtn('cxU', '<u>U</u> Subrayar')}${cxBtn('cxHl', '▬ Resaltar')}</div>
      <label class="cx-row"><span>Color</span><input type="color" id="cxCol" value="${col}"></label>
      ${ex ? `<h4 style="margin:12px 0 6px">Ajustes del texto</h4>${cxSlider('cxRot', 'Giro', -180, 180, ex.rot || 0)}${cxSlider('cxOp', 'Opacidad', 10, 100, (ex.op ?? 1) * 100)}<label class="cx-row chk"><input type="checkbox" id="cxBgOn"> Fondo <input type="color" id="cxBgC" value="${ex.bg || '#000000'}"></label><label class="cx-row chk"><input type="checkbox" id="cxStOn"> Contorno <input type="color" id="cxStC" value="${ex.stroke || '#ffffff'}"></label>${cxBtn('cxDup', '⧉ Duplicar', 'wide')}` : ''}<h4 style="margin:12px 0 6px">Tipografía</h4><div class="cx-fonts" id="cxFonts">${FONT_LIST.map((f) => `<button type="button" class="cx-font${f.name === fam ? ' on' : ''}" data-font="${f.name}" style="font-family:'${f.name}',sans-serif"><b>Aa</b><span>${f.tag}</span></button>`).join('')}</div></div>`;
    wire = () => {
      on('cxEdit', 'onclick', () => (ex ? click('#tbEdit')() : openInPlaceEditor(S.sel))); on('cxMinus', 'onclick', click('#tbMinus')); on('cxPlus', 'onclick', click('#tbPlus'));
      on('cxB', 'onclick', () => toggleFormat('**')); on('cxI', 'onclick', () => toggleFormat('//')); on('cxU', 'onclick', () => toggleFormat('__')); on('cxHl', 'onclick', () => toggleFormat('=='));
      on('cxCol', 'oninput', (e) => { if (ex) ex.color = e.target.value; else S.txtFx[S.sel] = { ...(S.txtFx[S.sel] || {}), color: e.target.value }; draw(); });
      if (ex) {
        on('cxRot', 'oninput', (e) => { ex.rot = +e.target.value; draw(); }); on('cxOp', 'oninput', (e) => { ex.op = +e.target.value / 100; draw(); }); on('cxDup', 'onclick', click('#pDup'));
        const bo = host.querySelector('#cxBgOn'), so = host.querySelector('#cxStOn'); bo.checked = !!ex.bg; so.checked = !!ex.stroke;
        bo.onchange = (e) => { ex.bg = e.target.checked ? host.querySelector('#cxBgC').value : ''; draw(); }; on('cxBgC', 'oninput', (e) => { if (bo.checked) { ex.bg = e.target.value; draw(); } });
        so.onchange = (e) => { ex.stroke = e.target.checked ? host.querySelector('#cxStC').value : ''; draw(); }; on('cxStC', 'oninput', (e) => { if (so.checked) { ex.stroke = e.target.value; draw(); } });
      }
      linkPreviewFonts();
      host.querySelectorAll('[data-font]').forEach((bt) => { bt.onclick = async () => { const nm = bt.dataset.font; if (!FONTS[nm]) toast('Cargando tipografía…'); const ok = await ensureFont(nm); if (!ok) return toast('No se pudo cargar la tipografía (¿sin internet?)'); if (ex) ex.font = nm; else S.txtFx[S.sel] = { ...(S.txtFx[S.sel] || {}), font: nm }; ctxKey = ''; draw(); }; });
    };
  } else if (kind === 'shape' || kind === 'cristal') {
    html = `<div class="cx-sec"><h4>${kind === 'cristal' ? 'Cristal esmerilado' : 'Figura'}</h4>
      <label class="cx-row"><span>Color</span><input type="color" id="cxCol" value="${ex.color || '#ffffff'}"></label>${cxSlider('cxOp', 'Opacidad', 5, 100, (ex.op ?? 1) * 100)}${cxSlider('cxRot', 'Giro', -180, 180, ex.rot || 0)}
      ${kind === 'cristal' ? cxSlider('cxBlur', 'Desenfoque del cristal', 0, 40, ex.blur ?? 18) : `<label class="cx-row chk"><input type="checkbox" id="cxStk"> Contorno <input type="color" id="cxStkC" value="${ex.stroke || '#ffffff'}"></label>`}
      ${cxBtn('cxDup', '⧉ Duplicar', 'wide')}</div>${kind === 'shape' && ex.type !== 'line' ? `<div class="cx-sec"><h4>Imagen dentro de la forma</h4><div class="cx-grid">${cxBtn('cxFill', ex.img ? '🖼 Cambiar imagen' : '🖼 Poner imagen', 'solid')}${ex.img ? cxBtn('cxFillDel', 'Quitar imagen') : ''}</div>${ex.img ? `<button type="button" class="btn cx-btn wide ${S.inner ? 'solid' : 'ghost'}" id="cxInner">${S.inner ? '✓ Moviendo dentro de la forma' : '✋ Mover imagen dentro'}</button>${cxSlider('cxZoom', 'Zoom', 100, 400, (ex.iz || 1) * 100)}${cxSlider('cxPx', 'Horizontal', -100, 100, (ex.ix || 0) * 100)}${cxSlider('cxPy', 'Vertical', -100, 100, (ex.iy || 0) * 100)}` : ''}</div>` : ''}`;
    wire = () => {
      on('cxCol', 'oninput', (e) => { ex.color = e.target.value; draw(); }); on('cxOp', 'oninput', (e) => { ex.op = +e.target.value / 100; draw(); }); on('cxRot', 'oninput', (e) => { ex.rot = +e.target.value; draw(); });
      on('cxBlur', 'oninput', (e) => { ex.blur = +e.target.value; draw(); }); on('cxDup', 'onclick', click('#pDup'));
      on('cxFill', 'onclick', click('#fillImg')); on('cxFillDel', 'onclick', () => { delete ex.img; ex.iz = 1; ex.ix = 0; ex.iy = 0; S.inner = false; ctxKey = ''; draw(); });
      on('cxInner', 'onclick', () => { S.inner = !S.inner; ctxKey = ''; renderCtx(); $('#preview').classList.toggle('inner-mode', S.inner); });
      on('cxZoom', 'oninput', (e) => { ex.iz = +e.target.value / 100; draw(); }); on('cxPx', 'oninput', (e) => { ex.ix = +e.target.value / 100; draw(); }); on('cxPy', 'oninput', (e) => { ex.iy = +e.target.value / 100; draw(); });
      const sk = host.querySelector('#cxStk'); if (sk) { sk.checked = !!ex.stroke; sk.onchange = (e) => { ex.stroke = e.target.checked ? host.querySelector('#cxStkC').value : ''; draw(); }; on('cxStkC', 'oninput', (e) => { if (host.querySelector('#cxStk').checked) { ex.stroke = e.target.value; draw(); } }); }
    };
  } else {
    html = `<div class="cx-sec"><h4>${BLOCK_NAMES[S.sel] || txName(S.sel) || 'Elemento'}</h4><p class="cx-hint">Arrástralo para moverlo y usa las esquinas amarillas para cambiar su tamaño.</p></div>`;
  }
  host.innerHTML = html + common;
  wire(); wireCommon();
  host.classList.toggle('has-sel', !!S.sel);
}

// Panel derecho: marca y herramientas corporativas primero
(() => {
  const p = document.querySelector('aside.panel'); if (!p) return;
  const [d1, d2, d3, d4, d5, d6] = [...p.querySelectorAll(':scope > details')]; if (!d6) return;
  const names = ['Tamaño y formato', 'Marca y logo', 'Imágenes y herramientas IA', 'Texto del diseño', 'Elementos', 'Marca de agua'];
  [d1, d6, d3, d2, d4, d5].forEach((d, i) => { p.appendChild(d); const s = d.querySelector('summary'); s.querySelector('.mono').textContent = String(i + 1).padStart(2, '0'); s.lastChild.textContent = ' ' + names[i]; });
  const ap = document.querySelector('#cuApply');
  if (ap) ap.onclick = () => {
    const w = Math.max(200, Math.min(4000, Math.round(+document.querySelector('#cuW').value || 1080))), h = Math.max(200, Math.min(4000, Math.round(+document.querySelector('#cuH').value || 1080)));
    FORMATS.custom = { id: 'custom', w, h, label: 'Personalizado', dim: w + '×' + h, extra: true };
    S.fmt = 'custom'; S.off = {}; S.sel = null; syncInputs(); draw(); toast('Tamaño ' + w + '×' + h + ' aplicado');
  };
})();

/* ───────────── Deshacer / rehacer ───────────── */
const H = { stack: [], idx: -1, last: '', t: 0 };
const histSig = () => JSON.stringify([S.caseId, S.content, S.off, S.hide, S.extras, S.layerOrder, S.fx, S.imgFx, S.txtFx, S.bgFx, S.pos, S.bg, S.bgA, S.bgB, S.fitMode, S.feather, S.tint, S.footer, (S.photo || '').length, (S.photos || []).map((p) => (p || '').length)]);
function histReset() { H.stack = []; H.idx = -1; H.last = ''; clearTimeout(H.t); histButtons(); }
function histButtons() { const u = $('#btnUndo'), r = $('#btnRedo'); if (u) u.disabled = H.idx <= 0; if (r) r.disabled = H.idx >= H.stack.length - 1; }
function histSchedule() { clearTimeout(H.t); H.t = setTimeout(histCommit, 350); }
function histCommit() {
  if (S.view !== 'editor') return;
  const sig = histSig(); if (sig === H.last) return;
  H.stack = H.stack.slice(0, H.idx + 1); H.stack.push({ snap: snap(), sig }); if (H.stack.length > 80) H.stack.shift();
  H.idx = H.stack.length - 1; H.last = sig; histButtons();
}
function histGo(d) {
  histCommit(); clearTimeout(H.t);
  const n = H.idx + d; if (n < 0 || n >= H.stack.length) return;
  H.idx = n; const e = H.stack[n]; H.last = e.sig; restore(e.snap); S.sel = null; S.inner = false; ctxKey = '';
  syncInputs(); renderPhotoSlots(); draw(); histButtons(); toast(d < 0 ? 'Deshecho' : 'Rehecho');
}
(() => {
  const u = $('#btnUndo'), r = $('#btnRedo'); if (u) u.onclick = () => histGo(-1); if (r) r.onclick = () => histGo(1);
  addEventListener('keydown', (e) => {
    if (S.view !== 'editor' || !(e.ctrlKey || e.metaKey)) return;
    const t = e.target, typing = t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !['range', 'color', 'checkbox'].includes(t.type)) || t.isContentEditable);
    if (typing) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); histGo(-1); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); histGo(1); }
  });
})();

$('#fillImg').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; const ex = S.extras.find((x) => x.id === S.sel); if (!f || !ex) return; try { ex.img = await fileToDataUrl(f, 1400); ex.iz = 1; ex.ix = 0; ex.iy = 0; ctxKey = ''; draw(); } catch (er) { toast(er.message); } };


/* ───────────── Galería de símbolos SSOMA ───────────── */
let galKind = 'all', galQ = '';
function symGallery(box, onPick) {
  if (!box) return;
  const kinds = [['all', 'Todos'], ...Object.entries(KINDS).map(([k, v]) => [k, v.n])];
  box.innerHTML = `<input type="search" id="sgQ" placeholder="Buscar: casco, fuego, tóxico…" value="${galQ}"><div class="sg-tabs">${kinds.map(([k, n]) => `<button type="button" class="sg-tab${k === galKind ? ' on' : ''}" data-k="${k}">${n}</button>`).join('')}</div><div class="sg-grid" id="sgGrid"></div>`;
  const fill = () => {
    const q = galQ.trim().toLowerCase(), list = Object.entries(SYMBOLS).filter(([id, s]) => (galKind === 'all' || s.k === galKind) && (!q || (s.n + ' ' + s.t).toLowerCase().includes(q)));
    box.querySelector('#sgGrid').innerHTML = list.map(([id, s]) => `<button type="button" class="sg" data-id="${id}" title="${s.n}"><svg viewBox="0 0 100 100">${signSvg(id, 50, 50, 92)}</svg><span>${s.n}</span></button>`).join('') || '<p class="cx-hint">Sin resultados.</p>';
    box.querySelectorAll('.sg').forEach((b) => { b.onclick = () => onPick(b.dataset.id); });
  };
  box.querySelector('#sgQ').oninput = (e) => { galQ = e.target.value; fill(); };
  box.querySelectorAll('.sg-tab').forEach((b) => { b.onclick = () => { galKind = b.dataset.k; box.querySelectorAll('.sg-tab').forEach((x) => x.classList.toggle('on', x === b)); fill(); }; });
  fill();
}
function setSignSym(blk, id) {
  const n = blk === 'sign' ? -1 : +blk.slice(4), pts = S.content.points || [], sym = SYMBOLS[id]; if (!sym) return;
  let old = '';
  if (n >= 0 && pts[n] && /^(p|m|w|e|f|ghs)-/.test(String(pts[n]).trim())) {
    const parts = String(pts[n]).split('|'); old = parts[0]; if (parts.length < 2 || !String(parts[1]).trim() || (SYMBOLS[old] && parts[1].trim() === SYMBOLS[old].n)) parts[1] = sym.n; parts[0] = id; pts[n] = parts.join('|');
  } else {
    const list = String(S.content.sym || '').split(',').map((s) => s.trim()).filter(Boolean); old = list[n < 0 ? 0 : n] || ''; if (n < 0) list[0] = id; else list[n] = id; S.content.sym = list.join(',');
    if (n < 0 && SYMBOLS[old] && String(S.content.title || '').toUpperCase() === SYMBOLS[old].n.toUpperCase()) S.content.title = sym.n.toUpperCase(); else if (n < 0 && !String(S.content.title || '').trim()) S.content.title = sym.n.toUpperCase();
  }
  ctxKey = ''; syncInputs(); draw();
}

/* ───────────── Atajos de teclado (como en cualquier editor) ───────────── */
let clip = null;
const isTyping = (t) => !!t && (t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable || (t.tagName === 'INPUT' && !['checkbox', 'button'].includes(t.type)));
const curExtra = () => S.extras.find((e) => e.id === S.sel);
function nudge(dx, dy) { if (!S.sel || ['photo', 'bgfx', 'ssomagal'].includes(S.sel)) return; const o = ensureOff(S.sel); o.dx += dx; o.dy += dy; draw(); }
function pasteClip() { if (!clip) return false; const c2 = { ...JSON.parse(JSON.stringify(clip)), id: 'x' + (++S.xid), fx: Math.min(0.95, clip.fx + 0.04), fy: Math.min(0.95, clip.fy + 0.04) }; clip = JSON.parse(JSON.stringify(c2)); S.extras.push(c2); S.sel = c2.id; draw(); toast('Pegado'); return true; }
addEventListener('keydown', (e) => {
  if (S.view !== 'editor') return;
  const ip = $('#inPlaceEd'); if (ip && !ip.hidden) return;
  const t = e.target, mod = e.ctrlKey || e.metaKey, k = e.key;
  if (k === 'Escape') { if (S.inner) { S.inner = false; ctxKey = ''; showSel(); } else if (S.sel) { S.sel = null; S.inner = false; showSel(); } return; }
  if (isTyping(t)) return;
  if (mod && k.toLowerCase() === 's') { e.preventDefault(); const b = $('#btnDl'); if (b) b.click(); return; }
  if (mod && k.toLowerCase() === 'c') { const x = curExtra(); if (x) { clip = JSON.parse(JSON.stringify(x)); toast('Copiado'); e.preventDefault(); } else if (S.sel && typeof S.content[S.sel] === 'string') { try { navigator.clipboard.writeText(S.content[S.sel]); toast('Texto copiado'); } catch (er) {} } return; }
  if (mod && k.toLowerCase() === 'x') { const x = curExtra(); if (x) { clip = JSON.parse(JSON.stringify(x)); e.preventDefault(); $('#tbDel').click(); toast('Cortado'); } return; }
  if (mod && k.toLowerCase() === 'v') { if (clip) { e.preventDefault(); pasteClip(); } return; }
  if (mod && k.toLowerCase() === 'd') { if (curExtra()) { e.preventDefault(); $('#pDup').click(); } return; }
  if (mod && (k === ']' || k === '[')) { e.preventDefault(); $(k === ']' ? (e.shiftKey ? '#tbFront' : '#tbUp') : (e.shiftKey ? '#tbBack' : '#tbDown')).click(); return; }
  if ((k === 'Delete' || k === 'Backspace') && S.sel && !['bgfx', 'ssomagal'].includes(S.sel)) { e.preventDefault(); $('#tbDel').click(); return; }
  if (k.startsWith('Arrow') && S.sel) { e.preventDefault(); const d = e.shiftKey ? 10 : 1; nudge(k === 'ArrowLeft' ? -d : k === 'ArrowRight' ? d : 0, k === 'ArrowUp' ? -d : k === 'ArrowDown' ? d : 0); }
});
// Pegar imágenes del portapapeles (capturas, imágenes copiadas) directamente como elemento
addEventListener('paste', async (e) => {
  if (S.view !== 'editor' || isTyping(e.target)) return;
  const it = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/')); if (!it) return;
  e.preventDefault(); const f = it.getAsFile(); if (!f) return;
  try { const url = await fileToDataUrl(f, 1400), im = await loadImage(url); addExtraRef && addExtraRef({ type: 'image', src: url, fx: 0.5, fy: 0.5, w: 0.4, ar: im.naturalHeight / im.naturalWidth }); toast('Imagen pegada'); } catch (er) { toast(er.message); }
});

// Tipografías decorativas de las plantillas de campañas: se descargan una vez y se redibuja el catálogo.
(async () => { try { const nm = new Set(); PRESETS.filter((p) => String(p.rubro).startsWith('Campañas')).forEach((p) => (caseById(p.case).fonts || []).forEach((f) => nm.add(f))); const r = await Promise.all([...nm].map((n) => ensureFont(n))); if (r.some(Boolean) && S.view !== 'editor' && S.view !== 'home' && typeof renderCatalog === 'function') renderCatalog(); } catch {} })();
