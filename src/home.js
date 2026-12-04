// Inicio con quioscos (publicidad con tu marca / señalización SSOMA / todas las plantillas) y asistente de campaña.
import { extractPalette, buildCampaign, buildTexts, renderPiece, SECTORS } from './campaign.js';
import { seasonsNow, buildSeasonCampaign, loadFontsFor, photoPieces } from './seasons.js';
import { svgToUrl, svgToPng, fileToDataUrl, download, loadImage } from './engine/raster.js';
import { makeZip } from './engine/zip.js';
import { FORMATS } from './engine/svg.js';
import { signSvg } from './ssoma/signs.js';

const KEY = 'lps_campaign_v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* sin almacenamiento */ } };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const copy = async (t) => { try { await navigator.clipboard.writeText(t); return true; } catch { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* sin permiso */ } a.remove(); return ok; } };
const slug = (s) => String(s || 'campana').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '') || 'campana';

export function initHome({ S, $, chips, toast, show, renderCatalog, openPiece }) {
  const CP = { sector: 'comida', logo: '', photos: [], pieces: [], brand: null, ...load() };
  CP.logo = CP.logo || ''; CP.photos = [];

  /* ── Calle de quioscos ── */
  const sample = (sector, pri, acc, idx) => { const kit = { name: 'Tu negocio', sector, primary: pri, accent: acc, photos: [] }, brand = { name: 'Tu negocio', slogan: '', phone1: '999 000 000', phone2: '', logo: '', logoStyle: 'caja', primary: pri, accent: acc }; const ps = buildCampaign(kit); return idx.map((i) => svgToUrl(renderPiece(ps[i], brand))); };
  const ssomaWindow = () => { const s = ['P002', 'M014', 'E002', 'W012'].map((id, i) => signSvg(id, 45 + i * 80, 100, 74)).join(''); return svgToUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 200"><rect width="340" height="200" fill="#fff"/>${s}</svg>`); };
  const awning = '<div class="kq__awning">' + Array.from({ length: 10 }, (_, k) => `<i class="${k % 2 ? 'is-b' : 'is-a'}"></i>`).join('') + '</div>';
  const cone = (x) => `<g class="cone" transform="translate(${x} 0)"><ellipse cx="0" cy="78" rx="26" ry="4" fill="#000" opacity=".22"/><rect x="-23" y="70" width="46" height="8" rx="2" fill="#2b2b2b"/><path d="M-16 70 L-5 10 Q0 3 5 10 L16 70Z" fill="#ff6a13"/><path d="M-11.4 46 L11.4 46 L12.7 56 L-12.7 56Z" fill="#fff"/><path d="M-7.6 26 L7.6 26 L8.9 35 L-8.9 35Z" fill="#fff"/><path d="M-12 68 L-7 20" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></g>`;
  const safety = `<svg class="kq__safety" viewBox="0 0 300 84" aria-hidden="true"><defs><pattern id="kqst" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="#111315"/><rect width="11" height="22" fill="#f9c80e"/></pattern></defs><g class="barrier"><rect x="92" y="34" width="5" height="46" fill="#3a3a3a"/><rect x="203" y="34" width="5" height="46" fill="#3a3a3a"/><rect x="84" y="76" width="21" height="5" rx="2" fill="#2b2b2b"/><rect x="195" y="76" width="21" height="5" rx="2" fill="#2b2b2b"/><rect x="92" y="36" width="116" height="15" fill="url(#kqst)" stroke="#111315" stroke-width="1.5"/><rect x="92" y="56" width="116" height="15" fill="url(#kqst)" stroke="#111315" stroke-width="1.5"/></g>${cone(52)}${cone(248)}</svg>`;
  const kiosk = (cls, n, title, win, meta, go, extra = '') => `<button type="button" class="kq ${cls}" data-go="${go}">${extra}<div class="kq__top"><i></i><i></i><i></i></div><div class="kq__sign"><span class="mono">${n}</span><b>${title}</b></div>${awning}<div class="kq__window">${win}</div><div class="kq__door"><i></i></div><p class="kq__meta mono">${meta}</p></button>`;
  const renderCity = () => {
    const W = [90, 130, 70, 120, 100, 150, 80, 110, 140, 90, 120, 70, 130, 100, 150, 80, 110, 120, 90, 140], Hh = [90, 190, 110, 150, 80, 230, 120, 170, 100, 210, 130, 90, 180, 110, 240, 100, 160, 120, 190, 140];
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    $('#city').innerHTML = W.map((w, i) => {
      const h = Hh[i], cols = Math.floor((w - 24) / 26), rows = Math.floor((h - 24) / 34); let r = '';
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) r += '<rect class="w' + (rnd() < 0.27 ? ' on' : '') + '" x="' + (10 + x * 26) + '" y="' + (14 + y * 34) + '" width="13" height="15"/>';
      return '<i style="width:' + w + 'px;height:' + h + 'px"><svg width="' + w + '" height="' + h + '" aria-hidden="true">' + r + '</svg></i>';
    }).join('');
    // De noche, de vez en cuando una ventana se prende o se apaga
    clearInterval(renderCity.t);
    renderCity.t = setInterval(() => { if (!document.body.classList.contains('lights-off') || S.view !== 'home') return; const ws = $('#city').querySelectorAll('.w'); if (ws.length) ws[Math.floor(Math.random() * ws.length)].classList.toggle('on'); }, 1800);
  };
  const renderStreet = () => {
    renderCity();
    const a = sample('comida', '#d6281c', '#eab308', [0, 2, 6]), c = sample('servicios', '#2447b8', '#e6ee1d', [0, 1, 7]);
    const stack = (u) => `<div class="kq__stack">${u.map((x, i) => `<img alt="" src="${x}" style="--i:${i}">`).join('')}</div>`;
    const farol = () => '<div class="fa" aria-hidden="true"><u></u><s></s><i></i></div>';
    $('#street').innerHTML = kiosk('kq--red', '01', 'Publicidad', stack(a), 'Tu logo + tus fotos → 8 piezas listas', 'ads') + farol(0) + kiosk('kq--gold', '02', 'Señalización', `<img class="kq__wide" alt="" src="${ssomaWindow()}">`, 'SSOMA · carteles A3 · ISO 7010', 'ssoma', safety) + farol(1) + kiosk('kq--sand', '03', 'Plantillas', stack(c), 'Todo el catálogo, a tu gusto', 'all');
  };
  const go = (to) => {
    if (to === 'home') show('home'); else if (to === 'ads') { show('campaign'); } else if (to === 'ssoma') { S.group = 'SSOMA'; S.rubro = 'Todos'; S.flat = false; S.q = ''; const q = $('#fSearch'); if (q) q.value = ''; show('catalog'); renderCatalog(); } else { S.group = ''; S.rubro = 'Todos'; S.flat = false; S.q = ''; const q = $('#fSearch'); if (q) q.value = ''; show('catalog'); renderCatalog(); }
  };
  const drawer = $('#navDrawer'), navToggle = $('#navToggle'), navClose = $('#navClose');
  const setNav = (open) => {
    if (!drawer || !navToggle) return;
    drawer.hidden = !open;
    drawer.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-open', open);
  };
  navToggle && (navToggle.onclick = () => setNav(!drawer?.classList.contains('is-open')));
  navClose && (navClose.onclick = () => setNav(false));
  drawer && (drawer.onclick = (e) => {
    const b = e.target.closest('[data-nav]');
    if (b) { setNav(false); go(b.dataset.nav); }
  });
  $('#navDrawerAi') && ($('#navDrawerAi').onclick = () => { setNav(false); $('#btnAi')?.click(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer?.classList.contains('is-open')) setNav(false); });
  $('#street').onclick = (e) => { const k = e.target.closest('[data-go]'); if (k) go(k.dataset.go); };
  $('#topnav').onclick = (e) => { const b = e.target.closest('[data-nav]'); if (b) go(b.dataset.nav); };
  /** Marca en la barra superior dónde está el usuario. */
  S.afterShow = () => {
    const sso = S.group === 'SSOMA' || String(S.rubro).startsWith('SSOMA');
    const cur = S.view === 'home' ? 'home' : S.view === 'campaign' ? 'ads' : S.view === 'catalog' ? (sso ? 'ssoma' : 'all') : (S.from === 'campaign' ? 'ads' : (S.editFrom === 'ssoma' ? 'ssoma' : 'all'));
    document.querySelectorAll('#topnav [data-nav], #navDrawer [data-nav]').forEach((b) => { if (b.dataset.nav === cur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  };
  $('#homeBlank') && ($('#homeBlank').onclick = () => $('#btnBlank').click());

  /* ── Asistente de campaña ── */
  const f = (id) => $('#' + id);
  const brandNow = () => ({ name: f('cpName').value.trim() || 'Tu negocio', slogan: f('cpSlogan').value.trim(), phone1: f('cpPhone').value.trim(), phone2: '', logo: CP.logo, logoStyle: 'caja', primary: f('cpC1').value, accent: f('cpC2').value });
  const rp = (p) => renderPiece(p, p.pal ? { ...CP.brand, ...p.pal } : CP.brand);
  const drawKind = () => {
    const list = seasonsNow(), rec = list.filter((s) => s.recommended);
    CP.kinds = (CP.kinds && CP.kinds.length ? CP.kinds : ['rubro']);
    const on = (id) => CP.kinds.includes(id);
    f('cpKind').innerHTML = [['rubro', '🏪 Según mi rubro'], ...list.map((s) => [s.id, s.icon + ' ' + s.name + (s.recommended ? ' · recomendada' : '')])].map(([v, l]) => `<button class="chip" type="button" aria-pressed="${on(v)}" data-v="${v}">${l}</button>`).join('');
    f('cpKind').onclick = (e) => { const bt = e.target.closest('[data-v]'); if (!bt) return; const v = bt.dataset.v; CP.kinds = on(v) ? CP.kinds.filter((x) => x !== v) : [...CP.kinds, v]; if (!CP.kinds.length) CP.kinds = ['rubro']; drawKind(); };
    const sel = list.filter((s) => on(s.id)), total = sel.reduce((n, s) => n + s.recipes.length, 0) + (on('rubro') ? 8 : 0);
    f('cpKindNote').textContent = 'Puedes elegir varias a la vez (tu rubro + una o más campañas). Salen unas ' + total + ' piezas, y con «Más modelos» el doble.' + (rec.length ? ' Ahora conviene: ' + rec.map((s) => s.name + ' (' + s.days + ' días)').join(' · ') + '.' : '');
    f('cpUseBrandWrap').hidden = !sel.some((s) => !s.own);
  };
  const drawSector = () => chips(f('cpSector'), SECTORS.map((s) => [s.id, s.icon + ' ' + s.name]), CP.sector, (v) => { CP.sector = v; drawSector(); });
  const drawThumbs = () => { f('cpThumbs').innerHTML = CP.photos.map((p) => `<img alt="" src="${p.url}">`).join(''); f('cpPhotosName').textContent = CP.photos.length ? CP.photos.length + ' foto(s)' : 'Sin fotos'; };
  const drawLogo = () => { f('cpLogoPrev').innerHTML = CP.logo ? `<img alt="Logo" src="${CP.logo}">` : ''; f('cpLogoName').textContent = CP.logo ? 'Logo cargado' : 'Sin logo'; };
  const prefill = () => {
    const sv = load(); f('cpName').value = sv.name || (S.brandCustom && S.brand.name !== 'Tu Marca' ? S.brand.name : ''); f('cpSlogan').value = sv.slogan || (S.brandCustom && S.brand.slogan !== 'Tu eslogan aquí' ? S.brand.slogan : ''); f('cpPhone').value = sv.phone || (S.brandCustom && S.brand.phone1 !== '999 000 000' ? S.brand.phone1 : ''); f('cpOffer').value = sv.offer || ''; f('cpAddress').value = sv.address || '';
    f('cpC1').value = sv.c1 || S.brand.primary || '#d6281c'; f('cpC2').value = sv.c2 || S.brand.accent || '#eab308'; CP.logo = sv.logo ? CP.logo : (S.brandCustom ? S.brand.logo || '' : '');
    CP.sector = sv.sector || CP.sector; CP.kinds = CP.kinds || (Array.isArray(sv.kinds) && sv.kinds.length ? sv.kinds : ['rubro', ...((seasonsNow().find((s) => s.recommended) || {}).id ? [(seasonsNow().find((s) => s.recommended)).id] : [])]); drawKind(); drawSector(); drawLogo(); drawThumbs();
  };
  const persist = () => save({ name: f('cpName').value, slogan: f('cpSlogan').value, phone: f('cpPhone').value, offer: f('cpOffer').value, address: f('cpAddress').value, sector: CP.sector, kinds: CP.kinds, c1: f('cpC1').value, c2: f('cpC2').value });
  const autoColors = async () => { if (!CP.logo) { toast('Sube primero tu logo.'); return; } const pal = await extractPalette(CP.logo); f('cpC1').value = pal.primary; f('cpC2').value = pal.accent; toast(pal.found ? 'Colores tomados de tu logo.' : 'No encontré colores claros en el logo; ajústalos a mano.'); };
  f('cpLogoBtn').onclick = () => f('cpLogo').click();
  f('cpLogo').onchange = async (e) => { const file = e.target.files[0]; if (!file) return; try { CP.logo = await fileToDataUrl(file, 600); drawLogo(); await autoColors(); } catch (er) { toast(er.message); } e.target.value = ''; };
  f('cpAuto').onclick = autoColors;
  f('cpPhotosBtn').onclick = () => f('cpPhotos').click();
  f('cpPhotos').onchange = async (e) => {
    try { const fs = [...e.target.files].slice(0, 6 - CP.photos.length); for (const file of fs) { const url = await fileToDataUrl(file, 1600), im = await loadImage(url); CP.photos.push({ url, w: im.naturalWidth, h: im.naturalHeight }); } drawThumbs(); } catch (er) { toast(er.message); } e.target.value = '';
  };
  f('cpThumbs').onclick = (e) => { const im = e.target.closest('img'); if (!im) return; const i = [...f('cpThumbs').children].indexOf(im); CP.photos.splice(i, 1); drawThumbs(); };

  const cards = () => {
    const groups = [...new Set(CP.pieces.map((p) => p.group || 'Tu rubro'))], cur = groups.includes(CP.filter) ? CP.filter : '';
    f('cpFilter').hidden = groups.length < 2; f('cpFilter').innerHTML = [['', 'Todas (' + CP.pieces.length + ')'], ...groups.map((g) => [g, g + ' (' + CP.pieces.filter((p) => (p.group || 'Tu rubro') === g).length + ')'])].map(([v, l]) => `<button class="chip" type="button" aria-pressed="${v === cur}" data-v="${v}">${l}</button>`).join('');
    f('cpFilter').onclick = (e) => { const bt = e.target.closest('[data-v]'); if (bt) { CP.filter = bt.dataset.v; cards(); } };
    f('cpGrid').innerHTML = CP.pieces.map((p, i) => ({ p, i })).filter(({ p }) => !cur || (p.group || 'Tu rubro') === cur).map(({ p, i }) => { const fm = FORMATS[p.fmt]; return `<article class="cp-card" data-i="${i}"><div class="cp-thumb" style="aspect-ratio:${fm.w}/${fm.h}"><img alt="${p.label}" src="${p.url}"></div><div class="cp-cap"><b>${p.label}</b><span class="mono">${p.group || 'Tu rubro'} · ${fm.label.split(' ')[0]} · ${fm.w}×${fm.h}</span></div><div class="cp-act"><button type="button" class="btn" data-a="edit">Editar</button><button type="button" class="btn ghost" data-a="png">PNG</button><button type="button" class="btn ghost" data-a="drop" title="Quitar esta pieza">Descartar</button></div><details class="cp-txt"><summary>Texto para publicar · ${p.day}</summary><textarea rows="9" data-cap="${i}">${esc(p.caption)}</textarea><button type="button" class="btn ghost" data-a="copy">Copiar texto</button></details></article>`; }).join('');
    f('cpBar').hidden = !CP.pieces.length; f('cpCount').textContent = CP.pieces.length + ' piezas con tu marca';
  };
  /** Piezas de todo lo elegido (rubro + campañas). `round` 2 = variantes con colores invertidos y fotos rotadas. */
  const build = (round) => {
    const kit = { name: f('cpName').value.trim(), slogan: f('cpSlogan').value.trim(), phone: f('cpPhone').value.trim(), offer: f('cpOffer').value, address: f('cpAddress').value.trim() };
    const photos = round > 1 && CP.photos.length > 1 ? [...CP.photos.slice(1), CP.photos[0]] : CP.photos, swap = round > 1 ? { primary: CP.brand.accent, accent: CP.brand.primary } : null, tag = round > 1 ? ' · variante ' + round : '';
    const out = []; let skipped = 0;
    if (CP.kinds.includes('rubro')) { let r = buildCampaign({ ...kit, sector: CP.sector, photos }); const n = r.filter((p) => p.needsPhoto).length; if (!photos.length) { skipped += n; r = r.filter((p) => !p.needsPhoto); } out.push(...r.map((p) => ({ ...p, id: p.id + '-r' + round, group: 'Tu rubro' + tag, pal: swap || p.pal }))); }
    seasonsNow().filter((se) => CP.kinds.includes(se.id)).forEach((se) => { const r = buildSeasonCampaign({ ...kit, photos, season: se.id, useBrand: f('cpUseBrand').checked }); if (!photos.length) skipped += photoPieces(se.id); out.push(...r.map((p) => ({ ...p, id: p.id + '-r' + round, group: se.name + tag, pal: se.own ? p.pal : (swap && !f('cpUseBrand').checked ? swap : p.pal) }))); });
    return { out, skipped };
  };
  const generate = async () => {
    const name = f('cpName').value.trim(); if (!name) { toast('Escribe el nombre de tu negocio.'); f('cpName').focus(); return; }
    persist(); CP.brand = brandNow();
    CP.round = 1; CP.filter = '';
    const { out: ps, skipped } = build(1);
    toast('Preparando tu campaña…'); await loadFontsFor(ps);
    CP.pieces = ps.map((p) => ({ ...p, url: svgToUrl(rp(p)) }));
    f('cpEmpty').hidden = true; f('cpHint').hidden = !skipped; f('cpHint').textContent = skipped ? 'Sube fotos de tu negocio y verás ' + skipped + ' piezas más con foto.' : '';
    CP.texts = buildTexts({ name, slogan: f('cpSlogan').value.trim(), phone: f('cpPhone').value.trim(), address: f('cpAddress').value.trim(), sector: CP.sector });
    f('cpProf').hidden = false; f('cpProf').innerHTML = '<div><b>Descripción para tu perfil</b><textarea rows="4" data-prof="bio">' + esc(CP.texts.bio) + '</textarea><button type="button" class="btn ghost" data-a="copy-prof" data-k="bio">Copiar</button></div><div><b>Mensaje de bienvenida (WhatsApp)</b><textarea rows="4" data-prof="whatsapp">' + esc(CP.texts.whatsapp) + '</textarea><button type="button" class="btn ghost" data-a="copy-prof" data-k="whatsapp">Copiar</button></div>';
    cards(); f('cpOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  f('cpForm').onsubmit = (e) => { e.preventDefault(); generate(); };
  f('cpMore').onclick = async () => { if (!CP.pieces.length) { generate(); return; } CP.round = (CP.round || 1) + 1; const { out: ps } = build(CP.round); await loadFontsFor(ps); CP.pieces = CP.pieces.concat(ps.map((p) => ({ ...p, url: svgToUrl(rp(p)) }))); cards(); toast('Agregué ' + ps.length + ' modelos más.'); };
  f('cpProf').onclick = async (e) => { const b = e.target.closest('[data-a=copy-prof]'); if (!b) return; toast((await copy(f('cpProf').querySelector('[data-prof=' + b.dataset.k + ']').value)) ? 'Texto copiado.' : 'No se pudo copiar; selecciónalo y usa Ctrl+C.'); };
  f('cpGrid').oninput = (e) => { const t = e.target.closest('[data-cap]'); if (t) CP.pieces[+t.dataset.cap].caption = t.value; };
  f('cpGrid').onclick = async (e) => {
    if (e.target.closest('[data-a=copy]')) { const c0 = e.target.closest('.cp-card'); toast((await copy(CP.pieces[+c0.dataset.i].caption)) ? 'Texto copiado: pégalo en tu publicación.' : 'No se pudo copiar; selecciónalo y usa Ctrl+C.'); return; }
    if (e.target.closest('details')) return;
    const b = e.target.closest('[data-a],.cp-thumb'), card = e.target.closest('.cp-card'); if (!card) return; const p = CP.pieces[+card.dataset.i], a = b && b.dataset.a;
    if (a === 'drop') { CP.pieces.splice(+card.dataset.i, 1); cards(); toast('Pieza descartada.'); return; }
    if (a === 'png') { const fm = FORMATS[p.fmt]; try { download(await svgToPng(rp(p), fm.w, fm.h), slug(CP.brand.name) + '-' + slug(p.label) + '.png'); } catch (er) { toast(er.message); } } else openPiece(p, p.pal ? { ...CP.brand, ...p.pal } : CP.brand);
  };
  f('cpZip').onclick = async () => {
    const btn = f('cpZip'), txt = btn.textContent; btn.disabled = true;
    try { const files = []; for (let i = 0; i < CP.pieces.length; i++) { btn.textContent = 'Preparando ' + (i + 1) + '/' + CP.pieces.length + '…'; const p = CP.pieces[i], fm = FORMATS[p.fmt], png = await svgToPng(rp(p), fm.w, fm.h); files.push({ name: String(i + 1).padStart(2, '0') + '-' + slug(p.label) + '.png', data: new Uint8Array(await png.arrayBuffer()) }); } const txt = '# Textos de tu campaña — ' + CP.brand.name + '\n\n' + CP.pieces.map((p, i) => '## ' + String(i + 1).padStart(2, '0') + ' · ' + p.label + ' (publicar: ' + p.day + ')\n\n' + p.caption).join('\n\n---\n\n') + '\n\n---\n\n## Descripción de perfil\n\n' + CP.texts.bio + '\n\n## Mensaje de bienvenida (WhatsApp)\n\n' + CP.texts.whatsapp + '\n'; files.push({ name: 'textos.txt', data: new TextEncoder().encode(txt) }); download(makeZip(files), slug(CP.brand.name) + '-campana.zip'); toast('Listo: ' + files.length + ' piezas en el ZIP.'); }
    catch (er) { toast(er.message); } finally { btn.disabled = false; btn.textContent = txt; }
  };
  f('cpBack').onclick = () => show('home');
  ['cpName', 'cpSlogan', 'cpPhone', 'cpAddress', 'cpOffer', 'cpC1', 'cpC2'].forEach((id) => f(id).addEventListener('change', persist));

  /* ── Tormenta ligera en modo oscuro: llueve un rato al entrar, para sola, y cae algún relámpago sutil ── */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = $('#rain'), fl = $('#flash'), bolt = fl.querySelector('.bolt');
  let raf = 0, stormUntil = 0, lastStorm = 0, timers = [];
  const isDark = () => document.body.classList.contains('lights-off');
  const stopStorm = () => { cancelAnimationFrame(raf); raf = 0; timers.forEach(clearTimeout); timers = []; const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); cv.classList.remove('on'); };
  const lightning = () => {
    if (S.view !== 'home' || !isDark()) return;
    bolt.style.left = (8 + Math.random() * 78) + '%';
    fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  };
  const playStorm = () => {
    if (reduce || S.view !== 'home' || !isDark() || raf || Date.now() - lastStorm < 45000) return;
    lastStorm = Date.now();
    const dpr = 1, w = cv.clientWidth, hgt = cv.clientHeight; cv.width = w * dpr; cv.height = hgt * dpr; const x = cv.getContext('2d');
    const N = Math.min(170, Math.round(w / 9)), drops = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * hgt, l: 9 + Math.random() * 14, v: 11 + Math.random() * 9 }));
    const t0 = performance.now(), DUR = 9500; stormUntil = t0 + DUR; cv.classList.add('on');
    timers.push(setTimeout(lightning, 2600 + Math.random() * 1800), setTimeout(lightning, 6000 + Math.random() * 1800), setTimeout(lightning, DUR + 4000 + Math.random() * 9000));
    const frame = (t) => {
      if (S.view !== 'home' || !isDark()) { stopStorm(); return; }
      const el = t - t0; if (el > DUR) { stopStorm(); return; }
      const k = Math.min(el / 1200, 1) * Math.min((DUR - el) / 3200, 1);   // entra suave y se va apagando
      x.clearRect(0, 0, w, hgt); x.strokeStyle = 'rgba(190,208,235,' + (0.42 * k).toFixed(3) + ')'; x.lineWidth = 1.2; x.beginPath();
      const act = Math.round(N * Math.max(k, 0.05));
      for (let i = 0; i < act; i++) { const d = drops[i]; x.moveTo(d.x, d.y); x.lineTo(d.x - d.l * 0.18, d.y + d.l); d.y += d.v; d.x -= d.v * 0.18; if (d.y > hgt) { d.y = -20; d.x = Math.random() * (w + 60); } }
      x.stroke(); raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  };
  new MutationObserver(() => { if (isDark()) playStorm(); else stopStorm(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const prev = S.afterShow; S.afterShow = () => { if (prev) prev(); if (S.view === 'home') playStorm(); else stopStorm(); };
  setTimeout(playStorm, 1200);

  renderStreet(); prefill();
  return { refresh: prefill };
}
