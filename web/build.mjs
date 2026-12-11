#!/usr/bin/env node
// =====================================================================
// ENGRANA · generador estático (Node ≥ 18, sin dependencias)
//   node web/build.mjs           → genera dist/
// Fuente: web/content (textos), web/assets (css, js, imágenes, vídeo, fuentes)
// Salida: dist/ (lo que publica Netlify). Ver web/README.md.
// =====================================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { SITE, LANGS, DEFAULT_LANG, LOCALE, LANG_NAME, ROUTES, path as route, UI } from './content/site.mjs';
import { HOME, PAGES, IDEAS, PRESS } from './content/pages.mjs';
import { SERVICES, TOOL_I18N } from './content/services.mjs';
import { PROJECTS, STATUS } from './content/projects.mjs';
import { EPISODES } from './content/episodes.mjs';
import { POSTS } from './content/posts.mjs';
import { DIAG } from './content/diagnostic.mjs';
import { LEGAL } from './content/legal.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WEB = path.join(ROOT, 'web');
const DIST = path.join(ROOT, 'dist');
const MEDIA = JSON.parse(fs.readFileSync(path.join(WEB, 'assets/media.json'), 'utf8'));
const YEAR = new Date().getFullYear();

// ---------------------------------------------------------------- utilidades
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Escapa y convierte *texto* en cursiva editorial. */
const em = (s = '') => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const plain = (s = '') => String(s).replace(/\*/g, '');
const abs = (p) => SITE.url + p;
const hash = (file) => crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
const fmtDate = (iso, lang) => new Date(iso + 'T12:00:00Z').toLocaleDateString(LOCALE[lang].replace('_', '-'), { day: 'numeric', month: 'long', year: 'numeric' });
const fmtDur = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const isoDur = (s) => `PT${Math.floor(s / 60)}M${s % 60}S`;
const alts = (key) => Object.fromEntries(LANGS.map((l) => [l, route(key, l)]));
const tool = (t, lang) => (lang === 'es' ? t : TOOL_I18N[t]?.[lang] || t);
const svc = (key) => SERVICES.find((s) => s.key === key);
const prj = (key) => PROJECTS.find((p) => p.key === key);
const epi = (key) => EPISODES.find((e) => e.key === key);

const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLAY = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
const PAUSE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>';

/** <picture> responsive con AVIF, WebP y JPG a partir del manifiesto de medios. */
function img(name, alt, { sizes = '100vw', cls = '', eager = false, fit = '' } = {}) {
  const m = MEDIA[name];
  if (!m) throw new Error('Imagen desconocida: ' + name);
  const set = (ext) => m.widths.map((w) => `/assets/img/${name}-${w}.${ext} ${w}w`).join(', ');
  const max = m.widths[m.widths.length - 1];
  const h = Math.round((m.h / m.w) * max);
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/assets/img/${name}-${max}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${max}" height="${h}" alt="${esc(alt)}"${fit ? ` style="object-position:${fit}"` : ''} ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}></picture>`;
}
const imgUrl = (name, w) => `/assets/img/${name}-${w || MEDIA[name].widths[Math.min(1, MEDIA[name].widths.length - 1)]}.jpg`;

/** Logotipo original (no redibujado). variant: 'oscuro' para fondos claros, 'claro' para fondos oscuros. */
function logo(variant, cls = '', h = 34) {
  const m = MEDIA['logo-engrana-' + variant];
  const w = Math.round(h * m.ratio);
  return `<picture class="${cls}"><source type="image/webp" srcset="/assets/img/logo-engrana-${variant}-240.webp 1x, /assets/img/logo-engrana-${variant}-480.webp 2x"><img src="/assets/img/logo-engrana-${variant}-240.png" srcset="/assets/img/logo-engrana-${variant}-480.png 2x" width="${w}" height="${h}" alt="Engrana"></picture>`;
}

function crumbs(lang, items) {
  const u = UI[lang];
  const all = [[u.home, route('home', lang)], ...items];
  const html = `<nav class="crumbs" aria-label="${esc(u.breadcrumb)}"><ol>${all.map(([n, h], i) => (i === all.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${h}">${esc(n)}</a></li>`)).join('')}</ol></nav>`;
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(h) })) };
  return { html, ld };
}

const btn = (href, label, cls = 'btn') => `<a class="${cls}" href="${href}"><span>${esc(label)}</span>${ARROW}</a>`;

// ---------------------------------------------------------------- organización (JSON-LD)
function orgLd(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': SITE.url + '/#org',
    name: SITE.name,
    url: abs(route('home', lang)),
    logo: abs('/assets/img/logo-engrana-oscuro-480.png'),
    image: abs('/assets/img/og-' + lang + '.jpg'),
    email: SITE.email,
    founder: { '@type': 'Person', name: SITE.founder },
    address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: 'Illes Balears', addressCountry: SITE.country },
    areaServed: [{ '@type': 'Place', name: 'Mallorca' }, { '@type': 'Country', name: 'España' }],
    knowsLanguage: ['es', 'ca', 'en', 'de'],
    sameAs: [ 'https://productos.engrana-mallorca.com/' ],
  };
}

// ---------------------------------------------------------------- recursos versionados
let CSS_V = '', JS_V = '', DIAGJS_V = '';

// ---------------------------------------------------------------- layout
function header(lang, key, altMap, theme) {
  const u = UI[lang];
  const n = u.nav;
  const cur = (k) => (key === k || (key && key.startsWith(k === 'solutions' ? 'svc-' : k === 'projects' ? 'prj-' : k === 'changing' ? 'ep-' : '§')) ? ' aria-current="page"' : '');
  const mega = SERVICES.map((s) => `<li><a href="${route(s.key, lang)}"><span class="mega-num">${s.num}</span><span><strong>${esc(s[lang].name)}</strong><small>${esc(s[lang].short)}</small></span></a></li>`).join('');
  const langs = LANGS.map((l) => (l === lang ? `<span class="lang-cur" aria-current="true" lang="${l}">${l.toUpperCase()}</span>` : `<a href="${altMap[l]}" hreflang="${l}" lang="${l}" title="${LANG_NAME[l]}">${l.toUpperCase()}</a>`)).join('<span aria-hidden="true" class="lang-sep">|</span>');
  return `<header class="site-header${theme === 'dark' ? ' on-dark' : ''}" data-header>
  <div class="wrap header-in">
    <a class="brand" href="${route('home', lang)}" aria-label="Engrana · ${esc(u.home)}">${logo('oscuro', 'logo-for-light')}${logo('claro', 'logo-for-dark')}</a>
    <nav class="nav" id="nav" aria-label="${esc(u.menu)}">
      <ul class="nav-list">
        <li class="nav-home"><a href="${route('home', lang)}"${key === 'home' ? ' aria-current="page"' : ''}>${esc(u.home)}</a></li>
        <li class="has-sub"><a href="${route('solutions', lang)}"${cur('solutions')}>${esc(n.solutions)}</a><button class="sub-toggle" type="button" aria-expanded="false" aria-controls="mega-${lang}"><span class="sr">${esc(n.solutions)}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
          <div class="mega" id="mega-${lang}"><ul>${mega}</ul><a class="mega-all" href="${route('solutions', lang)}">${esc(u.allSolutions)} ${ARROW}</a></div></li>
        <li><a href="${route('projects', lang)}"${cur('projects')}>${esc(n.projects)}</a></li>
        <li><a href="https://productos.engrana-mallorca.com/${lang}/"${cur('products')}>${esc(n.products)}</a></li>
        <li><a href="${route('changing', lang)}"${cur('changing')}>${esc(n.changing)}</a></li>
        <li><a href="${route('about', lang)}"${cur('about')}>${esc(n.about)}</a></li>
        <li><a href="${route('contact', lang)}"${cur('contact')}>${esc(n.contact)}</a></li>
      </ul>
      <div class="nav-extra">
        <div class="lang" role="group" aria-label="${esc(u.langLabel)}">${langs}</div>
        <a class="btn btn-gold btn-sm" href="${route('diagnostic', lang)}"><span>${esc(u.cta)}</span></a>
      </div>
    </nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-menu><span class="menu-lines" aria-hidden="true"><i></i><i></i></span><span class="menu-label" data-open="${esc(u.menu)}" data-close="${esc(u.close)}">${esc(u.menu)}</span></button>
  </div>
</header>`;
}

function footer(lang, altMap) {
  const u = UI[lang];
  const f = u.footer;
  const langs = LANGS.map((l) => (l === lang ? `<span aria-current="true">${LANG_NAME[l]}</span>` : `<a href="${altMap[l]}" hreflang="${l}" lang="${l}">${LANG_NAME[l]}</a>`)).join('');
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">${logo('claro', '', 40)}<p>${esc(f.claim)}</p><p class="foot-tag">${esc(u.tagline)}</p></div>
      <nav class="foot-col" aria-label="${esc(f.solutions)}"><h2>${esc(f.solutions)}</h2><ul>${SERVICES.map((s) => `<li><a href="${route(s.key, lang)}">${esc(s[lang].name)}</a></li>`).join('')}</ul></nav>
      <nav class="foot-col" aria-label="${esc(f.company)}"><h2>${esc(f.company)}</h2><ul>
        <li><a href="${route('projects', lang)}">${esc(u.nav.projects)}</a></li>
        <li><a href="https://productos.engrana-mallorca.com/${lang}/">${esc(u.nav.products)}</a></li>
        <li><a href="${route('changing', lang)}">${esc(u.nav.changing)}</a></li>
        <li><a href="${route('about', lang)}">${esc(u.nav.about)}</a></li>
        <li><a href="${route('blog', lang)}">${esc(u.nav.blog)}</a></li>
        <li><a href="${route('diagnostic', lang)}">${esc(u.cta)}</a></li></ul></nav>
      <div class="foot-col"><h2>${esc(f.contact)}</h2><ul>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">${esc(f.whatsapp)}</a></li>
        <li>${esc(f.where)}</li><li>${esc(f.response)}</li>
        <li><a href="${route('contact', lang)}">${esc(u.nav.contact)} ${ARROW}</a></li></ul></div>
    </div>
    <div class="foot-bottom">
      <p>© ${YEAR} Engrana. ${esc(f.rights)}</p>
      <div class="foot-links"><a href="${route('privacy', lang)}">${esc(f.privacy)}</a><button type="button" class="linklike" data-cookie-settings>${esc(f.cookies)}</button></div>
      <div class="foot-langs" aria-label="${esc(u.langLabel)}">${langs}</div>
    </div>
  </div>
</footer>
<div class="cookie" role="dialog" aria-live="polite" aria-label="Cookies" hidden data-cookie>
  <p>${esc(u.cookies.text)} <a href="${route('privacy', lang)}#cookies">${esc(u.cookies.more)}</a></p>
  <div class="cookie-actions"><button type="button" class="btn btn-ghost btn-sm" data-cookie-reject>${esc(u.cookies.reject)}</button><button type="button" class="btn btn-sm" data-cookie-accept>${esc(u.cookies.accept)}</button></div>
</div>`;
}

function layout(p) {
  const { lang, key = null, title, meta, body, theme = 'light', jsonld = [], noindex = false, ogImage, ogType = 'website', extraHead = '', scripts = '' } = p;
  const altMap = p.alts || (key ? alts(key) : Object.fromEntries(LANGS.map((l) => [l, route('home', l)])));
  const canonical = abs(altMap[lang]);
  const og = abs(ogImage || `/assets/img/og-${lang}.jpg`);
  const fullTitle = key === 'home' ? title : `${title} · Engrana`;
  const hreflang = noindex ? '' : LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(altMap[l])}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs(altMap[DEFAULT_LANG])}">`;
  const ld = [orgLd(lang), ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
  return `<!doctype html>
<html lang="${lang}" data-ads="${SITE.googleAds}"${SITE.ga4 ? ` data-ga4="${SITE.ga4}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${canonical}">
${hreflang}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Engrana">
<meta property="og:title" content="${esc(plain(title))}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${LOCALE[lang]}">
${LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALE[l]}">`).join('')}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#082820">
<link rel="icon" href="/assets/img/icono-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/assets/img/icono-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/icono-180.png">
<link rel="preload" href="/assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${CSS_V}">
${extraHead}
${ld}
</head>
<body class="page-${key || 'other'}">
<a class="skip" href="#main">${esc(UI[lang].skip)}</a>
${header(lang, key, altMap, theme)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(lang, altMap)}
<script src="/assets/js/site.js?v=${JS_V}" defer></script>
${scripts}
</body>
</html>
`;
}

// ---------------------------------------------------------------- bloques reutilizables
function diagCta(lang, variant = '') {
  const h = HOME[lang].diag;
  return `<section class="section diag-cta ${variant}" aria-labelledby="dcta-${variant || 'x'}">
  <div class="wrap"><div class="diag-cta-in reveal">
    <div><p class="eyebrow">${esc(h.eyebrow)}</p><h2 id="dcta-${variant || 'x'}" class="h2">${em(h.title)}</h2><p class="lead">${esc(h.text)}</p>
    <ul class="ticks">${h.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="diag-cta-act">${btn(route('diagnostic', lang), h.cta, 'btn btn-gold btn-lg')}</div>
  </div></div>
</section>`;
}

function shot(name, alt, opts = {}) {
  return `<div class="app-frame"><div class="app-frame-bar" aria-hidden="true"><span></span><span></span><span></span></div>${img(name, alt, opts)}</div>`;
}

function pressCard(lang) {
  const press = PRESS[0];
  if (!press) return '';
  const u = UI[lang];
  const dateStr = new Intl.DateTimeFormat(
    { es: 'es-ES', en: 'en-GB', de: 'de-DE' }[lang],
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
  ).format(new Date(press.fecha + 'T00:00:00Z'));
  const pressTitleId = `press-t-${lang}`;
  return `
  <section class="section paper press-home" aria-labelledby="${pressTitleId}">
    <div class="wrap">
      <div class="sec-head reveal"><p class="eyebrow">${esc(u.pressEyebrow)}</p></div>
      <article class="press-card reveal" style="max-width:640px;">
        <div class="press-meta"><span class="press-badge">${esc(u.pressType)}</span><span class="press-outlet">${esc(press.medio)}</span><time datetime="${esc(press.fecha)}">${esc(dateStr)}</time></div>
        <h3 id="${pressTitleId}" class="press-title">${esc(press.titular)}${esc(u.pressLangNote)}</h3>
        <a class="press-link" href="${esc(press.url)}" target="_blank" rel="noopener">${esc(u.pressRead)} ${ARROW}</a>
      </article>
    </div>
  </section>`;
}

function projectCard(p, lang, { sizes = '(min-width: 900px) 33vw, 100vw' } = {}) {
  const t = p[lang];
  const pic = (n, alt, o) => (MEDIA[n].kind === 'captura' ? shot : img)(n, alt, o);
  const mediaHtml = pic(p.cover, t.captions?.[0] || p.name, { sizes, fit: p.cover.startsWith('taxi') ? 'top' : '' });
  return `<article class="pcard reveal">
  <a class="pcard-link" href="${route(p.key, lang)}">
    <div class="pcard-media">${mediaHtml}<span class="badge badge-${p.overall}">${esc(STATUS[lang][p.overall])}</span></div>
    <div class="pcard-body"><p class="pcard-meta">${esc(p.name)} · ${esc(t.location)}</p><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p><span class="more">${esc(UI[lang].viewProject)} ${ARROW}</span></div>
  </a>
</article>`;
}

function episodeCard(e, lang) {
  const t = e[lang];
  const u = UI[lang];
  return `<article class="ecard reveal">
  <a class="ecard-link" href="${route(e.key, lang)}">
    <div class="ecard-media">${img(e.poster, t.title, { sizes: '(min-width: 900px) 50vw, 100vw' })}<span class="ecard-play">${PLAY}<span>${fmtDur(e.seconds)}</span></span></div>
    <div class="ecard-body"><p class="ecard-meta">${esc(u.episode)} ${e.num} · ${fmtDate(e.date, lang)}</p><h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p></div>
  </a>
</article>`;
}

function serviceRow(s, lang) {
  const t = s[lang];
  const h = HOME[lang].solutions;
  return `<li class="srow reveal"><a href="${route(s.key, lang)}">
  <span class="srow-num">${s.num}</span>
  <span class="srow-main"><span class="srow-name">${esc(t.name)}</span><span class="srow-short">${esc(t.short)}</span></span>
  <span class="srow-ex"><span class="sr">${esc(h.examplesLabel)}:</span>${t.examples.map((x) => `<span>${esc(x)}</span>`).join('')}</span>
  <span class="srow-go" aria-hidden="true">${ARROW}</span>
</a></li>`;
}

function contactFields(lang, { tipo = 'contacto', idPrefix = 'c', messageRequired = true } = {}) {
  const f = UI[lang].form;
  const pr = f.privacy.replace('{privacy}', route('privacy', lang));
  return `<input type="hidden" name="form-name" value="diagnostico">
<input type="hidden" name="servicio" value="">
<input type="hidden" name="pagina-origen" value="">
<input type="hidden" name="idioma" value="${lang}">
<input type="hidden" name="tipo" value="${tipo}">
<input type="hidden" name="informe" value="">
<p class="hp" aria-hidden="true"><label>Empresa web <input name="empresa-web" tabindex="-1" autocomplete="off"></label></p>
<div class="field"><label for="${idPrefix}-nombre">${esc(f.name)}</label><input id="${idPrefix}-nombre" name="nombre" autocomplete="name" required minlength="2" maxlength="120"></div>
<div class="field"><label for="${idPrefix}-empresa">${esc(f.company)}</label><input id="${idPrefix}-empresa" name="empresa" autocomplete="organization" maxlength="160"></div>
<div class="field"><label for="${idPrefix}-correo">${esc(f.email)}</label><input id="${idPrefix}-correo" type="email" name="correo" autocomplete="email" inputmode="email" required maxlength="160"></div>
<div class="field"><label for="${idPrefix}-telefono">${esc(f.phone)}</label><input id="${idPrefix}-telefono" type="tel" name="telefono" autocomplete="tel" inputmode="tel" maxlength="30" pattern="^\\+?[0-9\\s().\\-]{9,20}$"></div>
<div class="field field-full"><label for="${idPrefix}-sector">${esc(f.sector)}</label><select id="${idPrefix}-sector" name="sector"><option value="">${esc(f.choose)}</option>${f.sectors.map((s) => `<option>${esc(s)}</option>`).join('')}</select></div>
<div class="field field-full${messageRequired ? '' : ' field-opt'}"><label for="${idPrefix}-mensaje">${esc(f.message)}</label><textarea id="${idPrefix}-mensaje" name="mensaje" rows="5" maxlength="3000"${messageRequired ? ' required minlength="15"' : ''}></textarea></div>
<div class="field field-full field-check"><input id="${idPrefix}-privacidad" type="checkbox" name="privacidad" value="acepta" required><label for="${idPrefix}-privacidad">${pr}</label></div>`;
}

function formMessagesAttr(lang) {
  const f = UI[lang].form;
  return `data-msg-required="${esc(f.required)}" data-msg-email="${esc(f.invalidEmail)}" data-msg-short="${esc(f.tooShort)}" data-msg-phone="${esc(f.invalidPhone)}" data-msg-accept="${esc(f.accept)}" data-msg-error="${esc(f.error)}" data-msg-sending="${esc(f.sending)}"`;
}

// ---------------------------------------------------------------- páginas
function pageHome(lang) {
  const h = HOME[lang];
  const u = UI[lang];
  const N = h.connect.nodes;
  const cx = 300, cy = 250, rx = 230, ry = 180;
  const nodes = N.map((label, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / N.length;
    return { label, x: Math.round(cx + rx * Math.cos(a)), y: Math.round(cy + ry * Math.sin(a)) };
  });
  const svg = `<svg class="connect-svg" viewBox="0 0 600 500" role="img" aria-labelledby="cx-t-${lang}"><title id="cx-t-${lang}">${esc(N.join(', '))} → ${esc(h.connect.center)}</title>
  <g class="cx-lines">${nodes.map((n, i) => `<path class="cx-line" style="--i:${i}" d="M${n.x} ${n.y} Q ${Math.round((n.x + cx) / 2 + (i % 2 ? 30 : -30))} ${Math.round((n.y + cy) / 2)} ${cx} ${cy}"/>`).join('')}</g>
  <g class="cx-pulses">${nodes.map((n, i) => `<circle r="3.5" class="cx-pulse" style="--i:${i}"><animateMotion dur="${3.2 + (i % 3) * 0.6}s" begin="${i * 0.45}s" repeatCount="indefinite" path="M${n.x} ${n.y} Q ${Math.round((n.x + cx) / 2 + (i % 2 ? 30 : -30))} ${Math.round((n.y + cy) / 2)} ${cx} ${cy}"/></circle>`).join('')}</g>
  <g class="cx-center"><circle cx="${cx}" cy="${cy}" r="62" class="cx-core-ring"/><circle cx="${cx}" cy="${cy}" r="50" class="cx-core"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" class="cx-core-t">${esc(h.connect.center)}</text></g>
  <g class="cx-nodes">${nodes.map((n, i) => { const w = Math.max(84, n.label.length * 9 + 30); return `<g class="cx-node" style="--i:${i}"><rect x="${n.x - w / 2}" y="${n.y - 19}" width="${w}" height="38" rx="19"/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle">${esc(n.label)}</text></g>`; }).join('')}</g>
</svg>`;

  // Bloque Productos con tarjetas .pcard-link
  const p = h.products;
  const productsUrl = `https://productos.engrana-mallorca.com/${lang}/`;
  const productsHtml = `
<section class="section paper products-home" aria-labelledby="pd-t">
  <div class="wrap">
    <div class="sec-head reveal"><p class="eyebrow">${esc(p.eyebrow)}</p><h2 id="pd-t" class="h1">${em(p.title)}</h2><p class="lead">${esc(p.text)}</p></div>
    <div class="pgrid pgrid-3">
      ${p.cards.map((c) => `
        <article class="pcard reveal"><a class="pcard-link" href="https://productos.engrana-mallorca.com/${lang}/${c.slug}/">
          <div class="pcard-body">
            <p class="pcard-meta">${esc(c.sector)}</p>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.hook)}</p>
            <p class="pcard-price"><strong>${esc(c.price)}</strong> ${esc(u.vat)}</p>
            <span class="more">${esc(u.tryDemo)} ${ARROW}</span>
          </div>
        </a></article>
      `).join('')}
    </div>
    <p class="pilot-note reveal">${esc(p.pilotNote)}</p>
    <div class="btn-row reveal">${btn(productsUrl, u.allProducts, 'btn btn-line-dark')}</div>
  </div>
</section>`;

  const body = `
<section class="hero" aria-labelledby="hero-t">
  <div class="hero-media" aria-hidden="true">
    <picture class="hero-poster"><source media="(max-width: 700px)" type="image/avif" srcset="/assets/img/portada-poster-movil.avif"><source media="(max-width: 700px)" type="image/webp" srcset="/assets/img/portada-poster-movil.webp"><source media="(max-width: 700px)" srcset="/assets/img/portada-poster-movil.jpg"><source type="image/avif" srcset="/assets/img/portada-poster.avif"><source type="image/webp" srcset="/assets/img/portada-poster.webp"><img src="/assets/img/portada-poster.jpg" alt="" width="1600" height="900" fetchpriority="high" decoding="async"></picture>
    <video class="hero-video" muted playsinline loop preload="none" data-hero-video data-src-desktop="/assets/video/portada-escritorio.mp4" data-src-mobile="/assets/video/portada-movil.mp4" disablepictureinpicture></video>
    <div class="hero-shade"></div>
  </div>
  <div class="wrap hero-in">
    <h1 id="hero-t" class="display hero-title">${em(h.hero.h1)}</h1>
    <p class="hero-text">${esc(h.hero.text)}</p>
    <div class="hero-actions">${btn(route('diagnostic', lang), h.hero.cta1, 'btn btn-gold btn-lg')}${btn(route('projects', lang), h.hero.cta2, 'btn btn-line btn-lg')}</div>
    <p class="hero-tag">${esc(u.tagline)}</p>
  </div>
  <button class="hero-toggle" type="button" data-hero-toggle aria-pressed="false" hidden><span class="when-playing">${PAUSE}<span class="sr">${esc(u.pause)}</span></span><span class="when-paused">${PLAY}<span class="sr">${esc(u.playBg)}</span></span></button>
</section>

<section class="section problem" aria-labelledby="pb-t">
  <div class="wrap">
    <div class="split-head reveal"><p class="eyebrow">${esc(h.problem.eyebrow)}</p><h2 id="pb-t" class="h1">${em(h.problem.title)}</h2><p class="lead">${esc(h.problem.text)}</p></div>
    <div class="problem-grid">
      <ol class="problem-list">${h.problem.items.map(([t, d], i) => `<li class="reveal" style="--d:${i * 60}ms"><span class="pl-num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
      <div class="problem-photos">
        <figure class="ph ph-a reveal">${img('st-telefono', h.problem.captions[0], { sizes: '(min-width: 900px) 40vw, 100vw' })}<figcaption>${esc(h.problem.captions[0])}</figcaption></figure>
        <figure class="ph ph-b reveal">${img('st-hoja-calculo', h.problem.captions[1], { sizes: '(min-width: 900px) 30vw, 100vw' })}<figcaption>${esc(h.problem.captions[1])}</figcaption></figure>
      </div>
    </div>
  </div>
</section>

<section class="section dark connect" aria-labelledby="cx-t">
  <div class="wrap connect-in">
    <div class="connect-copy reveal"><p class="eyebrow">${esc(h.connect.eyebrow)}</p><h2 id="cx-t" class="h1">${em(h.connect.title)}</h2><p class="lead">${esc(h.connect.text)}</p>
      <ol class="cx-steps">${h.connect.steps.map(([t, d], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol></div>
    <div class="connect-fig" data-connect>${svg}<ul class="cx-chips">${N.map((x) => `<li>${esc(x)}</li>`).join('')}<li class="cx-chip-core">→ ${esc(h.connect.center)}</li></ul></div>
  </div>
</section>

<section class="section paper solutions" aria-labelledby="so-t">
  <div class="wrap">
    <div class="sec-head reveal"><p class="eyebrow">${esc(h.solutions.eyebrow)}</p><h2 id="so-t" class="h1">${em(h.solutions.title)}</h2></div>
    <ul class="srows">${SERVICES.map((s) => serviceRow(s, lang)).join('')}</ul>
  </div>
</section>

${productsHtml}

<section class="section projects-home" aria-labelledby="pr-t">
  <div class="wrap">
    <div class="sec-head sec-head-row reveal"><div><p class="eyebrow">${esc(h.projects.eyebrow)}</p><h2 id="pr-t" class="h1">${em(h.projects.title)}</h2><p class="lead">${esc(h.projects.text)}</p></div>${btn(route('projects', lang), h.projects.all, 'btn btn-line-dark')}</div>
    <div class="pgrid">${PROJECTS.map((p) => projectCard(p, lang)).join('')}</div>
  </div>
</section>

${pressCard(lang)}

<section class="section dark changing-home" aria-labelledby="ch-t">
  <div class="wrap">
    <div class="sec-head sec-head-row reveal"><div><p class="eyebrow">${esc(h.changing.eyebrow)}</p><h2 id="ch-t" class="h1">${em(h.changing.title)}</h2><p class="lead">${esc(h.changing.text)}</p></div>${btn(route('changing', lang), h.changing.all, 'btn btn-line')}</div>
    <div class="egrid">${EPISODES.map((e) => episodeCard(e, lang)).join('')}</div>
  </div>
</section>

${pressCard(lang)}

<section class="section about-home" aria-labelledby="ab-t">
  <div class="wrap about-in">
    <figure class="about-photo reveal">${img('muro-vista', PAGES.about[lang].local.caption, { sizes: '(min-width: 900px) 45vw, 100vw' })}<figcaption>${esc(PAGES.about[lang].local.caption)}</figcaption></figure>
    <div class="about-copy reveal"><p class="eyebrow">${esc(h.about.eyebrow)}</p><h2 id="ab-t" class="h1">${em(h.about.title)}</h2><p class="lead">${esc(h.about.text)}</p>
      <ul class="principles">${h.about.principles.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join('')}</ul>
      ${btn(route('about', lang), h.about.cta, 'btn btn-line-dark')}</div>
  </div>
</section>

<section class="section paper process" aria-labelledby="ps-t">
  <div class="wrap">
    <div class="sec-head reveal"><p class="eyebrow">${esc(h.process.eyebrow)}</p><h2 id="ps-t" class="h1">${em(h.process.title)}</h2></div>
    <ol class="steps">${h.process.steps.map(([t, d], i) => `<li class="reveal" style="--d:${i * 90}ms"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>

${diagCta(lang, 'home')}

<section class="closing" aria-labelledby="cl-t">
  <div class="wrap closing-in reveal">
    ${logo('claro', 'closing-logo', 52)}
    <h2 id="cl-t" class="display">${em(h.closing.title)}</h2>
    <div class="closing-act">${btn(route('contact', lang), h.closing.cta, 'btn btn-gold btn-lg')}<a class="text-link" href="${route('diagnostic', lang)}">${esc(h.closing.alt)}</a></div>
  </div>
</section>`;
  return layout({ lang, key: 'home', title: h.seoTitle, meta: h.meta, body, theme: 'dark', extraHead: '<link rel="preload" as="image" href="/assets/img/portada-poster.avif" type="image/avif" media="(min-width: 701px)" fetchpriority="high"><link rel="preload" as="image" href="/assets/img/portada-poster-movil.avif" type="image/avif" media="(max-width: 700px)" fetchpriority="high">' });
}

function pageHead(lang, { eyebrow = '', h1, intro, crumbItems, actions = '', aside = '' }) {
  const c = crumbs(lang, crumbItems);
  return {
    ld: c.ld,
    html: `<section class="phead"><div class="wrap">${c.html}<div class="phead-in${aside ? ' has-aside' : ''}"><div>${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h1 class="h1 phead-title">${em(h1)}</h1>${intro ? `<p class="lead phead-lead">${esc(intro)}</p>` : ''}${actions}</div>${aside}</div></div></section>`,
  };
}

function pageSolutions(lang) {
  const t = PAGES.solutions[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.solutions, route('solutions', lang)]] });
  const body = `${ph.html}
<section class="section tight"><div class="wrap">
  <div class="svc-grid">${SERVICES.map((s) => { const x = s[lang]; return `<article class="svc-card reveal"><a href="${route(s.key, lang)}"><div class="svc-card-media">${img(s.image, x.name, { sizes: '(min-width: 900px) 33vw, 100vw', fit: s.image.startsWith('taxi') ? 'top' : '' })}</div><div class="svc-card-body"><span class="svc-num">${s.num}</span><h2 class="h3">${esc(x.name)}</h2><p>${esc(x.short)}</p><ul class="mini">${x.examples.map((e) => `<li>${esc(e)}</li>`).join('')}</ul><span class="more">${esc(u.learnMore)} ${ARROW}</span></div></a></article>`; }).join('')}</div>
</div></section>
${diagCta(lang, 'sol')}`;
  return layout({ lang, key: 'solutions', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld, { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(route(s.key, lang)), name: s[lang].name })) }] });
}

function pageService(s, lang) {
  const t = s[lang];
  const u = UI[lang];
  const ph = pageHead(lang, {
    eyebrow: `${s.num} · ${esc(u.nav.solutions)}`, h1: t.h1, intro: t.intro,
    crumbItems: [[u.nav.solutions, route('solutions', lang)], [t.name, route(s.key, lang)]],
    actions: `<div class="phead-actions">${btn(route('diagnostic', lang), u.cta, 'btn btn-gold')}${btn(route('contact', lang) + '?servicio=' + encodeURIComponent(s.key), u.nav.contact, 'btn btn-line-dark')}</div>`,
  });
  const related = s.related.map((k) => (k.startsWith('prj-') ? projectCard(prj(k), lang) : k.startsWith('ep-') ? episodeCard(epi(k), lang) : '')).join('');
  const relatedSvcLinks = s.related.filter((k) => k.startsWith('svc-')).map((k) => btn(route(k, lang), svc(k)[lang].name, 'btn btn-line-dark')).join('');
  const others = SERVICES.filter((o) => o.key !== s.key);
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const svcLd = { '@context': 'https://schema.org', '@type': 'Service', name: t.name, description: t.meta, provider: { '@id': SITE.url + '/#org' }, areaServed: 'Mallorca', serviceType: t.name, url: abs(route(s.key, lang)) };
  const body = `${ph.html}
<div class="wrap"><figure class="svc-hero-img reveal">${img(s.image, t.name, { sizes: '100vw', fit: s.image.startsWith('taxi') ? 'top' : '' })}</figure></div>

<section class="section" aria-labelledby="sp-t"><div class="wrap">
  <div class="split-head reveal"><h2 id="sp-t" class="h2">${esc(t.problem.title)}</h2><p class="lead">${esc(t.problem.text)}</p></div>
  <div class="compare reveal">
    <div class="compare-col compare-today"><h3>${lang === 'es' ? 'Hoy' : lang === 'en' ? 'Today' : 'Heute'}</h3><ul>${t.problem.today.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="compare-col compare-better"><h3>${lang === 'es' ? 'Con Engrana' : lang === 'en' ? 'With Engrana' : 'Mit Engrana'}</h3><ul>${t.problem.better.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </div>
</div></section>

<section class="section paper" aria-labelledby="sw-t"><div class="wrap two-col">
  <div class="reveal"><h2 id="sw-t" class="h2">${esc(t.why.title)}</h2><p class="lead">${esc(t.why.text)}</p></div>
  <div class="reveal"><h2 class="h2">${esc(t.how.title)}</h2><p>${esc(t.how.text)}</p></div>
</div>
<div class="wrap"><ol class="steps steps-svc">${t.how.steps.map((st, i) => `<li class="reveal" style="--d:${i * 80}ms"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></li>`).join('')}</ol></div>
</section>

<section class="section" aria-labelledby="sb-t"><div class="wrap">
  <h2 id="sb-t" class="h2 reveal">${lang === 'es' ? 'Qué cambia' : lang === 'en' ? 'What changes' : 'Was sich ändert'}</h2>
  <ul class="benefits">${t.benefits.map((b) => `<li class="reveal"><h3>${esc(b.t)}</h3><p>${esc(b.d)}</p></li>`).join('')}</ul>
  <div class="example reveal"><figure>${img(s.image2, t.example.title, { sizes: '(min-width: 900px) 40vw, 100vw', fit: s.image2.startsWith('taxi') ? 'top' : '' })}</figure><div><p class="eyebrow">${esc(t.example.title)}</p><p class="example-text">${esc(t.example.text)}</p></div></div>
  <div class="tools reveal"><h3>${lang === 'es' ? 'Herramientas con las que trabajamos' : lang === 'en' ? 'Tools we work with' : 'Werkzeuge, mit denen wir arbeiten'}</h3><ul class="chips">${s.tools.map((x) => `<li>${esc(tool(x, lang))}</li>`).join('')}</ul></div>
</div></section>

${related || relatedSvcLinks ? `<section class="section paper" aria-labelledby="sr-t"><div class="wrap"><h2 id="sr-t" class="h2 reveal">${esc(u.related)}</h2>${related ? `<div class="${s.related[0].startsWith('ep-') ? 'egrid' : 'pgrid'}">${related}</div>` : ''}${relatedSvcLinks ? `<div class="btn-row">${relatedSvcLinks}</div>` : ''}</div></section>` : ''}

<section class="section" aria-labelledby="sf-t"><div class="wrap faq-wrap">
  <h2 id="sf-t" class="h2 reveal">${lang === 'es' ? 'Preguntas frecuentes' : lang === 'en' ? 'Frequently asked questions' : 'Häufige Fragen'}</h2>
  <div class="faq">${t.faq.map((f) => `<details class="reveal"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
</div></section>

${diagCta(lang, 'svc')}

<nav class="section tight other-svc" aria-label="${esc(u.nav.solutions)}"><div class="wrap"><ul>${others.map((o) => `<li><a href="${route(o.key, lang)}"><span>${o.num}</span>${esc(o[lang].name)} ${ARROW}</a></li>`).join('')}</ul></div></nav>`;
  return layout({ lang, key: s.key, title: t.seoTitle, meta: t.meta, body, ogImage: imgUrl(s.image, 1280), jsonld: [ph.ld, svcLd, faqLd] });
}

function pageProjects(lang) {
  const t = PAGES.projects[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.projects, route('projects', lang)]] });
  const legend = `<ul class="legend reveal">${['live', 'dev', 'planned'].map((k) => `<li><span class="badge badge-${k}">${esc(STATUS[lang][k])}</span></li>`).join('')}</ul>`;
  const body = `${ph.html}
<section class="section tight"><div class="wrap">${legend}<div class="pgrid">${PROJECTS.map((p) => projectCard(p, lang)).join('')}</div></div></section>
${diagCta(lang, 'prj')}`;
  return layout({ lang, key: 'projects', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld] });
}

function pageProject(p, lang) {
  const t = p[lang];
  const u = UI[lang];
  const s = svc(p.service);
  const ph = pageHead(lang, {
    eyebrow: esc(p.name), h1: t.title, intro: t.summary,
    crumbItems: [[u.nav.projects, route('projects', lang)], [p.name, route(p.key, lang)]],
    aside: `<dl class="facts"><div><dt>${esc(u.sector)}</dt><dd>${esc(t.sector)}</dd></div><div><dt>${esc(u.location)}</dt><dd>${esc(t.location)}</dd></div><div><dt>${esc(u.format)}</dt><dd>${esc(t.format)}</dd></div><div><dt>${esc(u.status)}</dt><dd><span class="badge badge-${p.overall}">${esc(t.statusText)}</span></dd></div>${p.url ? `<div><dt>Web</dt><dd><a href="${p.url}" rel="noopener" target="_blank">${esc(p.url.replace('https://', ''))}</a></dd></div>` : ''}</dl>`,
  });
  const portrait = (n) => MEDIA[n] && MEDIA[n].h > MEDIA[n].w;
  const pic = (n, alt, o) => (MEDIA[n].kind === 'captura' ? shot : img)(n, alt, o);

  const gallery = p.gallery.map((g, i) => {
    const mediaHtml = pic(g, t.captions[i] || p.name, { sizes: portrait(g) ? '(min-width: 900px) 30vw, 80vw' : '(min-width: 900px) 70vw, 100vw' });
    return `<figure class="gal-item${portrait(g) ? ' portrait' : ''} reveal">${mediaHtml}<figcaption>${esc(t.captions[i] || '')}</figcaption></figure>`;
  }).join('');

  const others = PROJECTS.filter((o) => o.key !== p.key);
  const body = `${ph.html}
<section class="section tight"><div class="wrap"><div class="gallery${p.gallery.every(portrait) ? ' gallery-portrait' : ''}">${gallery}</div><p class="note">${esc(t.note)}</p></div></section>
<section class="section paper"><div class="wrap story">
  <div class="reveal"><h2 class="h3">${lang === 'es' ? 'La empresa' : lang === 'en' ? 'The company' : 'Das Unternehmen'}</h2><p>${esc(t.company)}</p></div>
  <div class="reveal"><h2 class="h3">${lang === 'es' ? 'De dónde partía' : lang === 'en' ? 'Where it started' : 'Ausgangslage'}</h2><p>${esc(t.problem)}</p></div>
  <div class="reveal"><h2 class="h3">${lang === 'es' ? 'Qué hemos construido' : lang === 'en' ? 'What we built' : 'Was wir gebaut haben'}</h2><p>${esc(t.solution)}</p></div>
</div></section>
<section class="section"><div class="wrap">
  <h2 class="h2 reveal">${lang === 'es' ? 'Funcionalidades y estado' : lang === 'en' ? 'Features and status' : 'Funktionen und Status'}</h2>
  <ul class="features">${t.features.map(([n, d, st]) => `<li class="reveal"><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><span class="badge badge-${st}">${esc(STATUS[lang][st])}</span></li>`).join('')}</ul>
  <div class="results reveal"><h2 class="h3">${lang === 'es' ? 'Resultados' : lang === 'en' ? 'Results' : 'Ergebnisse'}</h2><p>${esc(t.results)}</p></div>
  <p class="btn-row reveal">${btn(route(s.key, lang), s[lang].name, 'btn btn-line-dark')}</p>
</div></section>
<section class="section paper"><div class="wrap"><h2 class="h2 reveal">${esc(u.related)}</h2><div class="pgrid pgrid-2">${others.map((o) => projectCard(o, lang)).join('')}</div></div></section>
${diagCta(lang, 'prj1')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${p.name}: ${t.title}`, about: t.summary, creator: { '@id': SITE.url + '/#org' }, url: abs(route(p.key, lang)), inLanguage: lang };
  return layout({ lang, key: p.key, title: `${p.name}: ${t.title}`, meta: t.meta, body, ogImage: imgUrl(p.cover, 1280), jsonld: [ph.ld, ld] });
}

function pageChanging(lang) {
  const t = PAGES.changing[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.changing, route('changing', lang)]] });
  const body = `<div class="dark-head">${ph.html}</div>
<section class="section dark tight"><div class="wrap"><div class="egrid">${EPISODES.map((e) => episodeCard(e, lang)).join('')}</div></div></section>
${diagCta(lang, 'ch')}`;
  return layout({ lang, key: 'changing', title: t.seoTitle, meta: t.meta, body, theme: 'dark', jsonld: [ph.ld] });
}

function pageEpisode(e, lang) {
  const t = e[lang];
  const u = UI[lang];
  const c = crumbs(lang, [[u.nav.changing, route('changing', lang)], [`${u.episode} ${e.num}`, route(e.key, lang)]]);
  const poster = `/assets/img/${e.poster}-1280.jpg`;
  const other = EPISODES.filter((o) => o.key !== e.key);
  const body = `<section class="ep-head dark"><div class="wrap">${c.html}
  <p class="eyebrow">${esc(u.nav.changing)} · ${esc(u.episode)} ${e.num}</p>
  <h1 class="h1">${esc(t.title)}</h1><p class="lead">${esc(t.subtitle)}</p>
  <div class="player"><video controls preload="none" playsinline poster="${poster}" width="1280" height="720"><source src="${e.video}" type="video/mp4"></video></div>
  <p class="ep-meta">${esc(u.published)}: ${fmtDate(e.date, lang)} · ${esc(u.duration)}: ${fmtDur(e.seconds)}</p>
</div></section>
<section class="section"><div class="wrap ep-body">
  <div class="prose">
    <p class="lead">${esc(t.description)}</p>
    ${t.audio ? `<p class="callout">${esc(t.audio)}</p>` : ''}
    <h2 class="h3">${esc(u.transcript)}</h2>
    <div class="transcript">${t.transcript.split(/\n\n+/).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
  </div>
  <aside class="ep-aside">
    <h2 class="h3">${esc(u.sources)}</h2><ul class="sources">${e.sources.map(([n, h]) => `<li><a href="${h}" rel="noopener" target="_blank">${esc(n)}</a></li>`).join('')}</ul>
    <h2 class="h3">${lang === 'es' ? 'Notas de producción' : lang === 'en' ? 'Production notes' : 'Produktionshinweise'}</h2><ul class="notes">${t.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
  </aside>
</div></section>
<section class="section dark"><div class="wrap"><h2 class="h2">${esc(u.related)}</h2><div class="egrid">${other.map((o) => episodeCard(o, lang)).join('')}</div></div></section>
${diagCta(lang, 'ep')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'VideoObject', name: t.title, description: t.description, thumbnailUrl: abs(poster), uploadDate: e.date + 'T09:00:00+01:00', duration: isoDur(e.seconds), contentUrl: abs(e.video), inLanguage: 'es', transcript: t.transcript, publisher: { '@id': SITE.url + '/#org' } };
  return layout({ lang, key: e.key, title: t.title, meta: t.meta, body, theme: 'dark', ogImage: poster, ogType: 'video.other', jsonld: [c.ld, ld] });
}

function pageAbout(lang) {
  const t = PAGES.about[lang];
  const h = HOME[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.about, route('about', lang)]] });
  
  const body = `${ph.html}
<div class="wrap"><figure class="svc-hero-img reveal">${img('muro-aerea', t.local.caption, { sizes: '100vw' })}<figcaption class="cap">${esc(t.local.caption)}</figcaption></figure></div>
<section class="section"><div class="wrap two-col">
  <h2 class="h2 reveal">${esc(t.story.title)}</h2>
  <div class="prose reveal">${t.story.paras.map((p) => `<p>${esc(p)}</p>`).join('')}<blockquote>${esc(t.story.philosophy)}</blockquote></div>
</div></section>
<section class="section paper"><div class="wrap">
  <h2 class="h2 reveal">${em(h.about.title)}</h2>
  <ul class="principles principles-lg">${h.about.principles.map(([a, b]) => `<li class="reveal"><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join('')}</ul>
</div></section>
<section class="section"><div class="wrap founder reveal">
  <div class="founder-mark" aria-hidden="true">JM</div>
  <div><p class="eyebrow">${esc(t.founder.title)}</p><h2 class="h2">${esc(t.founder.name)}</h2><p class="founder-role">${esc(t.founder.role)}</p><p class="lead">${esc(t.founder.text)}</p></div>
</div></section>
${pressCard(lang)}
<section class="section dark"><div class="wrap about-in">
  <figure class="about-photo reveal">${img('muro-vista', t.local.caption, { sizes: '(min-width: 900px) 45vw, 100vw' })}</figure>
  <div class="reveal"><h2 class="h1">${em(t.local.title)}</h2><p class="lead">${esc(t.local.text)}</p>
  <ul class="local">${t.local.items.map(([a, b]) => `<li><strong lang="ca">${esc(a)}</strong><span>${esc(b)}</span></li>`).join('')}</ul></div>
</div></section>
<section class="section paper process"><div class="wrap">
  <div class="sec-head reveal"><p class="eyebrow">${esc(h.process.eyebrow)}</p><h2 class="h1">${em(h.process.title)}</h2></div>
  <ol class="steps">${h.process.steps.map(([a, b], i) => `<li class="reveal"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
</div></section>
<section class="section"><div class="wrap">
  <div class="sec-head reveal"><h2 class="h2">${esc(t.ideas.title)}</h2><p class="lead">${esc(t.ideas.text)}</p></div>
  <div class="ideas">${IDEAS.map((i) => `<figure class="idea reveal">${img(i.image, i.en, { sizes: '(min-width: 900px) 25vw, 60vw' })}<figcaption><span lang="en">${esc(i.en)}</span>${lang !== 'en' ? `<em>${esc(i[lang])}</em>` : ''}<small>${esc(i.meaning[lang])}</small></figcaption></figure>`).join('')}</div>
</div></section>
${diagCta(lang, 'ab')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'AboutPage', name: plain(t.h1), url: abs(route('about', lang)), mainEntity: { '@id': SITE.url + '/#org' } };
  return layout({ lang, key: 'about', title: t.seoTitle, meta: t.meta, body, ogImage: imgUrl('muro-aerea', 1280), jsonld: [ph.ld, ld] });
}

function pageBlog(lang) {
  const t = PAGES.blog[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.blog, route('blog', lang)]] });
  const body = `${ph.html}
<section class="section tight"><div class="wrap"><div class="posts">${POSTS.map((p) => { const x = p[lang]; return `<article class="post-card reveal"><a href="${route(p.key, lang)}"><div class="post-media">${img(p.image, x.title, { sizes: '(min-width: 900px) 40vw, 100vw' })}</div><div><p class="pcard-meta">${esc(x.category)} · ${fmtDate(p.date, lang)} · ${p.minutes} ${esc(u.minutes)}</p><h2 class="h3">${esc(x.title)}</h2><p>${esc(x.meta)}</p><span class="more">${esc(u.readMore)} ${ARROW}</span></div></a></article>`; }).join('')}</div></div></section>
${diagCta(lang, 'bl')}`;
  return layout({ lang, key: 'blog', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld] });
}

function pagePost(p, lang) {
  const x = p[lang];
  const u = UI[lang];
  const c = crumbs(lang, [[u.nav.blog, route('blog', lang)], [x.title, route(p.key, lang)]]);
  const blocks = x.body.map(([k, v]) => (k === 'p' ? `<p>${esc(v)}</p>` : k === 'h2' ? `<h2>${esc(v)}</h2>` : k === 'quote' ? `<blockquote>${esc(v)}</blockquote>` : k === 'ul' ? `<ul>${v.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '')).join('\n');
  const s = svc(p.service);
  const body = `<article><section class="phead"><div class="wrap narrow">${c.html}<p class="eyebrow">${esc(x.category)} · ${fmtDate(p.date, lang)} · ${p.minutes} ${esc(u.minutes)}</p><h1 class="h1">${esc(x.title)}</h1><p class="lead">${esc(x.meta)}</p></div></section>
<div class="wrap narrow"><figure class="post-hero">${img(p.image, x.title, { sizes: '(min-width: 800px) 760px, 100vw' })}</figure><div class="prose">${blocks}</div>
<p class="btn-row">${btn(route(s.key, lang), s[lang].name, 'btn btn-line-dark')}</p></div></article>
${diagCta(lang, 'po')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: x.title, description: x.meta, datePublished: p.date, dateModified: p.date, image: abs(imgUrl(p.image, 1280)), author: { '@type': 'Person', name: SITE.founder }, publisher: { '@id': SITE.url + '/#org' }, inLanguage: lang, mainEntityOfPage: abs(route(p.key, lang)) };
  return layout({ lang, key: p.key, title: x.title, meta: x.meta, body, ogType: 'article', ogImage: imgUrl(p.image, 1280), jsonld: [c.ld, ld] });
}

function pageDiagnostic(lang) {
  const d = DIAG[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { eyebrow: esc(u.cta), h1: d.h1, intro: d.intro, crumbItems: [[u.cta, route('diagnostic', lang)]] });
  const data = { lang, ...d, privacy: route('privacy', lang), contact: route('contact', lang), email: SITE.email };
  const body = `${ph.html}
<section class="section tight diag-sec"><div class="wrap">
  <div class="diag" id="diag" data-diag aria-live="polite">
    <noscript><p class="callout">${esc(d.noscript)} <a href="${route('contact', lang)}">${esc(u.nav.contact)}</a></p></noscript>
    <div class="diag-loading" data-diag-loading><p>${esc(d.privacyNote)}</p></div>
  </div>
  <div class="diag-request" data-diag-request hidden>
    <div class="diag-request-copy"><h2 class="h2">${esc(d.report.requestTitle)}</h2><p>${esc(d.report.requestText)}</p></div>
    <form class="form" name="diagnostico" method="POST" action="${route('thanks', lang)}" data-netlify="true" netlify-honeypot="empresa-web" data-form data-ajax ${formMessagesAttr(lang)} data-ok="${esc(d.report.requestOk)}">
      ${contactFields(lang, { tipo: 'informe-diagnostico', idPrefix: 'd', messageRequired: false })}
      <div class="field field-full form-foot"><button class="btn btn-gold" type="submit"><span>${esc(d.report.requestSend)}</span>${ARROW}</button><p class="form-status" role="status" data-form-status></p></div>
    </form>
  </div>
</div></section>
<script type="application/json" id="diag-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  return layout({ lang, key: 'diagnostic', title: d.seoTitle, meta: d.meta, body, jsonld: [ph.ld], scripts: `<script type="module" src="/assets/js/diagnostico.js?v=${DIAGJS_V}"></script>` });
}

function pageContact(lang) {
  const t = PAGES.contact[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.contact, route('contact', lang)]] });
  const waDisplay = (n) => `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;
  const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`;
  const body = `${ph.html}
<section class="section tight"><div class="wrap contact-in">
  <form class="form" name="diagnostico" method="POST" action="${route('thanks', lang)}" data-netlify="true" netlify-honeypot="empresa-web" data-form ${formMessagesAttr(lang)}>
    ${contactFields(lang, { tipo: 'contacto', idPrefix: 'c' })}
    <div class="field field-full form-foot"><button class="btn btn-gold" type="submit"><span>${esc(u.form.send)}</span>${ARROW}</button><p class="form-status" role="status" data-form-status></p></div>
  </form>
  <aside class="contact-aside">
    <dl class="facts"><div><dt>${esc(t.emailLabel)}</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>${esc(t.whatsappLabel)}</dt><dd><a href="${esc(waUrl)}" target="_blank" rel="noopener">${esc(waDisplay(SITE.whatsapp))}</a></dd></div><div><dt>${esc(t.whereLabel)}</dt><dd>${esc(u.footer.where)}</dd></div><div><dt>${esc(t.responseLabel)}</dt><dd>${esc(u.footer.response)}</dd></div></dl>
    <div class="aside-card"><h2 class="h3">${esc(t.altTitle)}</h2><p>${esc(t.altText)}</p>${btn(route('diagnostic', lang), u.cta, 'btn btn-gold btn-sm')}</div>
  </aside>
</div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'ContactPage', name: plain(t.h1), url: abs(route('contact', lang)) };
  return layout({ lang, key: 'contact', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld, ld] });
}

function pageThanks(lang) {
  const t = PAGES.thanks[lang];
  const u = UI[lang];
  const body = `<section class="phead thanks"><div class="wrap narrow"><h1 class="h1">${em(t.h1)}</h1><p class="lead">${esc(t.intro)}</p><div class="btn-row">${btn(route('projects', lang), u.nav.projects, 'btn btn-gold')}${btn(route('home', lang), u.home, 'btn btn-line-dark')}</div></div></section>`;
  return layout({ lang, key: 'thanks', title: t.seoTitle, meta: t.meta, body, noindex: true });
}

function pagePrivacy(lang) {
  const t = LEGAL[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.updated, crumbItems: [[t.h1, route('privacy', lang)]] });
  const ids = ['responsable', 'datos', 'base', 'encargados', 'plazo', 'derechos', 'cookies'];
  const body = `${ph.html}
<section class="section tight"><div class="wrap narrow prose legal">
  <p class="callout">${esc(t.pending)}: <mark>[…]</mark></p>
  ${t.sections.map(([h, ps], i) => `<h2 id="${ids[i]}">${esc(h)}</h2>${ps.map((p) => `<p>${p}</p>`).join('')}`).join('\n')}
  <p><button type="button" class="btn btn-line-dark btn-sm" data-cookie-settings>${esc(u.footer.cookies)}</button></p>
</div></section>`;
  return layout({ lang, key: 'privacy', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld] });
}

function page404(lang) {
  const u = UI[lang];
  const n = u.notFound;
  const links = [['solutions', u.nav.solutions], ['projects', u.nav.projects], ['changing', u.nav.changing], ['about', u.nav.about], ['diagnostic', u.cta], ['contact', u.nav.contact]];
  const body = `<section class="phead thanks"><div class="wrap narrow"><p class="eyebrow">404</p><h1 class="h1">${esc(n.title)}</h1><p class="lead">${esc(n.text)}</p><ul class="nf-links">${links.map(([k, l]) => `<li><a href="${route(k, lang)}">${esc(l)} ${ARROW}</a></li>`).join('')}</ul><p class="btn-row">${btn(route('home', lang), n.back, 'btn btn-gold')}</p></div></section>`;
  return layout({ lang, key: null, title: n.title, meta: n.text, body, noindex: true, alts: Object.fromEntries(LANGS.map((l) => [l, `/${l}/`])) });
}

// ---------------------------------------------------------------- escritura
const written = [];
function write(rel, html) {
  const out = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  written.push(rel);
}
const outFor = (key, lang) => route(key, lang).replace(/^\//, '') + 'index.html';

function copyDir(src, dst, filter = () => true) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (!filter(s, e)) continue;
    if (e.isDirectory()) copyDir(s, d, filter); else fs.copyFileSync(s, d);
  }
}

function sitemap(pages) {
  const urls = pages.map(({ key, lastmod }) => LANGS.map((l) => `  <url>\n    <loc>${abs(route(key, l))}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${abs(route(key, a))}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(route(key, DEFAULT_LANG))}"/>\n  </url>`).join('\n')).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

function redirects() {
  const r = (from, to, code = 301) => `${from.padEnd(44)} ${to.padEnd(52)} ${code}`;
  const es = (k) => route(k, 'es');
  const legacy = [
    ['/automatizacion', 'svc-automation'], ['/sistemas-comerciales', 'svc-crm'], ['/ia-aplicada', 'svc-ai'], ['/webs', 'svc-web'], ['/marketing', 'svc-marketing'], ['/correo', 'svc-ai'],
    ['/servicios', 'solutions'], ['/soluciones', 'solutions'], ['/casos', 'projects'], ['/proyectos', 'projects'], ['/inox-brico', 'prj-inox'], ['/gaspar-pico', 'prj-gaspar'], ['/taxi-25-muro', 'prj-taxi'],
    ['/sobre-nosotros', 'about'], ['/filosofia', 'about'], ['/blog', 'blog'], ['/blog/senales-web-pierde-clientes', 'post-senales'], ['/contacto', 'contact'], ['/gracias', 'thanks'],
    ['/sectores/distribucion-suministro', 'svc-automation'], ['/sectores', 'svc-automation'], ['/distribucion', 'svc-automation'], ['/lo-que-esta-cambiando', 'changing'], ['/privacidad', 'privacy'],
  ];
  const html = ['automatizacion', 'sistemas-comerciales', 'ia-aplicada', 'webs', 'marketing', 'correo', 'inox-brico', 'taxi-25-muro', 'sobre-nosotros', 'filosofia', 'blog', 'gracias', 'contacto'];
  const mapHtml = { automatizacion: 'svc-automation', 'sistemas-comerciales': 'svc-crm', 'ia-aplicada': 'svc-ai', webs: 'svc-web', marketing: 'svc-marketing', correo: 'svc-ai', 'inox-brico': 'prj-inox', 'taxi-25-muro': 'prj-taxi', 'sobre-nosotros': 'about', filosofia: 'about', blog: 'blog', gracias: 'thanks', contacto: 'contact' };
  const lines = [
    '# Generado por web/build.mjs — no editar a mano en dist/.',
    '# Portada: idioma por navegador (inglés/alemán) y español por defecto',
    r('/', '/en/', '302 Language=en'),
    r('/', '/de/', '302 Language=de'),
    r('/', '/es/', 301),
    '',
    '# URLs de la web anterior → nueva arquitectura (301 permanentes)',
    ...legacy.flatMap(([f, k]) => [r(f, es(k)), r(f + '/', es(k))]),
    ...html.map((f) => r(`/${f}.html`, es(mapHtml[f]))),
    r('/senales-web-pierde-clientes.html', es('post-senales')),
    r('/index.html', '/es/'),
    '',
    '# Imágenes antiguas enlazadas desde fuera',
    r('/inox-pipeline-ofertas.jpg', '/assets/img/inox-panel-comercial-1280.jpg'), r('/inox-panel-hoy.jpg', '/assets/img/inox-panel-comercial-1280.jpg'),
    r('/taxi25-admin.jpg', '/assets/img/taxi25-panel-1280.jpg'), r('/taxi25-inicio.jpg', '/assets/img/taxi25-panel-1280.jpg'),
    r('/foto-almacen-fondo.jpg', '/img/almacen-fertilizantes-baleares.jpg'), r('/web-engrana.jpg', '/og-engrana.jpg'),
    '',
    '# Errores 404 por idioma',
    r('/en/*', '/en/404.html', 404), r('/de/*', '/de/404.html', 404), r('/es/*', '/es/404.html', 404),
  ];
  return lines.join('\n') + '\n';
}

function headers() {
  return `# Generado por web/build.mjs
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net; img-src 'self' data: https://www.google.com https://www.google.es https://googleads.g.doubleclick.net https://www.googletagmanager.com; connect-src 'self' https://www.google.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googletagmanager.com; frame-src https://www.googletagmanager.com https://td.doubleclick.net; media-src 'self'; font-src 'self'; style-src 'self' 'unsafe-inline'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=2592000

/assets/video/*
  Cache-Control: public, max-age=2592000

/img/*
  Cache-Control: public, max-age=2592000
`;
}

// ---------------------------------------------------------------- build
function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  // Recursos propios
  copyDir(path.join(WEB, 'assets'), path.join(DIST, 'assets'), (s) => !s.endsWith('media.json'));
  CSS_V = hash(path.join(WEB, 'assets/css/site.css'));
  JS_V = hash(path.join(WEB, 'assets/js/site.js'));
  DIAGJS_V = hash(path.join(WEB, 'assets/js/diagnostico.js'));

  // Herramienta de diagnóstico anterior: se conserva intacta en /diagnostico/ (ver web/README.md)
  copyDir(path.join(ROOT, 'diagnostico'), path.join(DIST, 'diagnostico'));
  copyDir(path.join(ROOT, 'img'), path.join(DIST, 'img'));
  for (const f of ['favicon.png', 'icono.png', 'og-engrana.jpg', 'og-inox.jpg', 'og-taxi.jpg', 'logo-dark.png', 'logo-light.png']) {
    if (fs.existsSync(path.join(ROOT, f))) fs.copyFileSync(path.join(ROOT, f), path.join(DIST, f));
  }

  const sm = [];
  const add = (key, fn, lastmod) => { for (const l of LANGS) write(outFor(key, l), fn(l)); if (lastmod !== false) sm.push({ key, lastmod }); };
  add('home', pageHome);
  add('solutions', pageSolutions);
  for (const s of SERVICES) add(s.key, (l) => pageService(s, l));
  add('projects', pageProjects);
  for (const p of PROJECTS) add(p.key, (l) => pageProject(p, l));
  add('changing', pageChanging, EPISODES[0].date);
  for (const e of EPISODES) add(e.key, (l) => pageEpisode(e, l), e.date);
  add('about', pageAbout);
  add('blog', pageBlog, POSTS[0].date);
  for (const p of POSTS) add(p.key, (l) => pagePost(p, l), p.date);
  add('diagnostic', pageDiagnostic);
  add('contact', pageContact);
  add('thanks', pageThanks, false);
  add('privacy', pagePrivacy);
  for (const l of LANGS) write(`${l}/404.html`, page404(l));
  write('404.html', page404('es'));

  write('sitemap.xml', sitemap(sm));
  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /es/gracias/\nDisallow: /en/thank-you/\nDisallow: /de/danke/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
  write('_redirects', redirects());
  write('_headers', headers());
  console.log(`dist/: ${written.length} archivos generados (${written.filter((w) => w.endsWith('.html')).length} páginas).`);
}

build();
