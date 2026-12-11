// productos/build.mjs — Generador estático Engrana Productos — Node ≥18, sin dependencias
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname);
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const CONTENT = join(SRC, 'content');
const ASSETS_SRC = join(SRC, 'assets');
const ASSETS_DIST = join(DIST, 'assets');

// ─── CARGA DE CONTENIDO ──────────────────────────────────────────────
const ajustes = JSON.parse(readFileSync(join(CONTENT, 'ajustes.json'), 'utf-8'));
const productosData = JSON.parse(readFileSync(join(CONTENT, 'productos.json'), 'utf-8'));
const textos = JSON.parse(readFileSync(join(CONTENT, 'textos.json'), 'utf-8'));

const { empresa, stripePaymentLinks, calComUrl, pilotSpots, videos, tracking, idiomas, seo } = ajustes;
const { productos, proximamente } = productosData;
const LANG_CODES = idiomas.soportados; // ['es','en','de']
const DEFAULT_LANG = idiomas.porDefecto; // 'es'

// ─── UTILIDADES ──────────────────────────────────────────────────────
function esc(html) {
  return String(html)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function escAttr(str) {
  return esc(String(str)).replaceAll('\n', '&#10;').replaceAll('\r', '');
}

function formatEUR(n) {
  // n en euros enteros -> "450 €"
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n).replace('€', '').trim() + ' €';
}

function formatEURDec(n) {
  // n en euros con decimales -> "544,50 €"
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

function calcConIVA(base, ivaPct) {
  return Math.round(base * (1 + ivaPct / 100) * 100) / 100;
}

function priceBlock(product, lang, tipo) {
  const p = product[`precio${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`];
  if (!p) return '';
  const { setup, mensual, iva } = p;
  const setupConIVA = calcConIVA(setup, iva);
  const mensualConIVA = calcConIVA(mensual, iva);
  const ivaLabel = textos.producto.iva[lang];
  const conIvaLabel = textos.producto.conIva[lang];
  const setupLabel = textos.producto.setup[lang];
  const mensualLabel = textos.producto.mensual[lang];
  const noSetup = { es: 'Sin coste de puesta en marcha', en: 'No setup fee', de: 'Keine Einrichtungsgebühr' };

  let html = '';
  if (setup === 0) {
    html += `<div class="price-row price-row--nosetup"><span class="price-label">${esc(setupLabel)}</span><span class="price-base">${esc(noSetup[lang])}</span></div>`;
  } else {
    html += `<div class="price-row"><span class="price-label">${esc(setupLabel)}</span><span class="price-base">${formatEUR(setup)} <span class="price-iva">${esc(ivaLabel)}</span></span><span class="price-total">${formatEURDec(setupConIVA)} ${esc(conIvaLabel)}</span></div>`;
  }
  if (mensual > 0) {
    html += `<div class="price-row"><span class="price-label">${esc(mensualLabel)}</span><span class="price-base">${formatEUR(mensual)} <span class="price-iva">${esc(ivaLabel)}</span></span><span class="price-total">${formatEURDec(mensualConIVA)} ${esc(conIvaLabel)}</span></div>`;
  }
  return html;
}

function pilotBadge(product, lang) {
  const spots = pilotSpots[product.id] ?? 0;
  if (spots <= 0) return `<span class="badge badge--soldout">${esc(textos.producto.plazasAgotadas[lang])}</span>`;
  return `<span class="badge badge--pilot">${esc(textos.producto.plazasQuedan[lang].replace('{n}', spots))}</span>`;
}

function videoFile(productId, lang) {
  const v = videos[productId];
  if (!v) return null;
  let file = v[lang] || v.es;
  if (!file) return null;
  const path = join(ASSETS_SRC, 'video', file);
  if (!existsSync(path)) return null;
  return file;
}

function getText(obj, lang, fallbackLang = 'es') {
  if (!obj) return '';
  return obj[lang] ?? obj[fallbackLang] ?? '';
}

function markdownToHtml(md) {
  if (!md) return '';
  let html = esc(md);
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);
  html = html.replace(/\n\n+/g, '</p><p>');
  html = html.replace(/\n/g, '<br>');
  if (!html.startsWith('<ul') && !html.startsWith('<p')) html = '<p>' + html + '</p>';
  html = html.replace(/<p><\/p>/g, '');
  html = html.replace(/<p><ul>/g, '<ul>');
  html = html.replace(/<\/ul><\/p>/g, '</ul>');
  return html;
}

function hreflangLinks(slugMap, currentLang) {
  return LANG_CODES.map(l => {
    const href = `https://productos.engrana-mallorca.com/${l}${slugMap[l]}`;
    return `<link rel="alternate" hreflang="${l}" href="${esc(href)}">`;
  }).join('\n    ') + `\n    <link rel="alternate" hreflang="x-default" href="${esc('https://productos.engrana-mallorca.com/' + DEFAULT_LANG + slugMap[DEFAULT_LANG])}">`;
}

function langSwitcher(currentLang, slugMap) {
  return LANG_CODES.map(l => {
    const href = `/${l}${slugMap[l]}`;
    const active = l === currentLang ? ' aria-current="true"' : '';
    const flag = idiomas.banderas[l];
    const name = idiomas.nombres[l];
    return `<a href="${esc(href)}"${active}>${flag} ${esc(name)}</a>`;
  }).join(' ');
}

function canonicalUrl(lang, pathname) {
  return `https://productos.engrana-mallorca.com/${lang}${pathname}`;
}

function pageTitle(lang, productName) {
  const base = getText(seo.title, lang);
  if (!productName) return base;
  return `${productName} — ${base}`;
}

function pageDescription(lang, desc) {
  return desc || getText(seo.description, lang);
}

// ─── COPIA DE ASSETS ─────────────────────────────────────────────────
function copyAssets() {
  function copyRecursive(src, dest) {
    mkdirSync(dest, { recursive: true });
    for (const entry of readdirSync(src, { withFileTypes: true })) {
      const srcPath = join(src, entry.name);
      const destPath = join(dest, entry.name);
      if (entry.isDirectory()) {
        copyRecursive(srcPath, destPath);
      } else {
        cpSync(srcPath, destPath);
      }
    }
  }
  copyRecursive(ASSETS_SRC, ASSETS_DIST);
  console.log('✅ Assets copiados a dist/assets/');
}

// ─── PLANTILLA BASE (HTML) ───────────────────────────────────────────
function baseTemplate({ lang, title, description, canonical, hreflang, htmlLang, headExtra, bodyClass, header, main, footer, scripts, noindex }) {
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';
  const canonicalTag = canonical ? `<link rel="canonical" href="${esc(canonical)}">` : '';
  const textosResueltos = {};
  function resolve(obj) { if (!obj) return ''; return obj[lang] ?? obj.es ?? ''; }
  textosResueltos.enviando = resolve(textos.comunes.enviando);
  textosResueltos.error = resolve(textos.comunes.error);
  textosResueltos.enviado = resolve(textos.comunes.enviado);
  textosResueltos.cerrar = resolve(textos.comunes.cerrar);
  textosResueltos.demoAviso = resolve(textos.producto.demoAviso);

  // --- Open Graph / Twitter ---
  const ogTitle = title;
  const ogDesc = description || getText(seo.description, lang);
  const ogUrl = canonical || '';
  const ogImage = `${empresa.productosWeb}${seo.ogImage}`;
  const ogLocaleMap = { es: 'es_ES', en: 'en_GB', de: 'de_DE' };
  const ogLocale = ogLocaleMap[lang] || 'es_ES';
  const ogSiteName = esc(empresa.nombre);

  let extraScript = '';
  if (bodyClass.includes('page-tool')) {
    const plantillas = textos.herramientaEnlaces.plantillas;
    const resultados = textos.herramientaEnlaces.resultados;
    const tpl = {};
    for (const lng of LANG_CODES) {
      tpl[lng] = {};
      for (const k of ['linkedin','instagram','whatsapp']) {
        tpl[lng][k] = plantillas[k]?.[lng] || plantillas[k]?.es || '';
      }
    }
    extraScript = `<script>
      window.PLANTILLAS = ${JSON.stringify(tpl)};
      window.COPIAR_TXT = "${esc(resultados.copiar[lang])}";
      window.COPIADO_TXT = "${esc('✓ Copiado')}";
      window.COPIAR_FILA_TXT = "${esc(resultados.copiarFila[lang])}";
      window.REF_TXT = "${esc(resultados.ref[lang])}";
    </script>`;
  }

  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description || getText(seo.description, lang))}">
  <meta name="robots" content="${robots}">
  ${canonicalTag}
  ${hreflang}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${ogSiteName}">
  <meta property="og:title" content="${esc(ogTitle)}">
  <meta property="og:description" content="${esc(ogDesc)}">
  ${ogUrl ? `<meta property="og:url" content="${esc(ogUrl)}">` : ''}
  <meta property="og:image" content="${esc(`${empresa.productosWeb}${seo.ogImage}`)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${ogLocaleMap[lang] || 'es_ES'}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/manrope-latin-wght-normal.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/newsreader-latin-wght-italic.woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/main.css">
  ${headExtra || ''}
</head>
<body class="${bodyClass}">
  ${header}
  <main>${main}</main>
  ${footer}
  ${scripts}
  ${extraScript}
  <script>
    window.TEXTOS = ${JSON.stringify(textosResueltos)};
    window.PRODUCTOS_UI = ${JSON.stringify(productos.map(p => ({ id: p.id, slug: p.slug, nombre: p.nombre, sector: p.sector })))};
    document.documentElement.lang = "${lang}";
  </script>
  <script src="/assets/js/main.js"></script>
</body>
</html>`;
}

// ─── HEADER / FOOTER ─────────────────────────────────────────────────
function renderHeader(lang, slugMap) {
  const logoAlt = esc(empresa.nombre);
  const switcher = langSwitcher(lang, slugMap);
  return `<header class="site-header"><div class="container header-inner">
    <a href="/${lang}/" class="logo" aria-label="${esc(textos.comunes.navInicio[lang])}">
      <picture>
        <source type="image/webp" srcset="/assets/img/logo-engrana-oscuro-240.webp 240w, /assets/img/logo-engrana-oscuro-480.webp 480w">
        <img src="/assets/img/logo-engrana-oscuro-240.png" width="120" height="40" alt="${logoAlt}" loading="eager">
      </picture>
    </a>
    <nav class="nav" aria-label="${esc(textos.comunes.navPrincipal[lang])}"><a href="/${lang}/#productos">${esc(textos.portada.ctaPrincipal[lang])}</a><a href="/${lang}/proximamente/">${esc(textos.proximamente.titulo[lang])}</a><a href="/${lang}/legal/aviso-legal/">${esc(textos.legal.avisoLegal.titulo[lang])}</a></nav>
    <div class="lang-switcher" role="group" aria-label="${esc(textos.comunes.idioma[lang])}">${switcher}</div>
  </div></header>`;
}

function renderFooter(lang) {
  const email = esc(empresa.email);
  const web = esc(empresa.web);
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="claim">${esc(empresa.claim)}</p>
      <p><a href="mailto:${email}">${email}</a></p>
    </div>
    <nav aria-label="${esc(textos.comunes.navLegal[lang])}">
      <a href="/${lang}/legal/aviso-legal/">${esc(textos.legal.avisoLegal.titulo[lang])}</a>
      <a href="/${lang}/legal/privacidad/">${esc(textos.legal.privacidad.titulo[lang])}</a>
      <a href="/${lang}/legal/cookies/">${esc(textos.legal.cookies.titulo[lang])}</a>
      <a href="/${lang}/legal/condiciones/">${esc(textos.legal.condiciones.titulo[lang])}</a>
    </nav>
    <p class="copyright">© ${new Date().getFullYear()} ${esc(empresa.nombre)}. <a href="${web}">${web}</a></p>
  </div>
</footer>`;
}

// ─── FORMULARIO NETLIFY FORMS ────────────────────────────────────────
function netlifyForm(lang, formName, action, hiddenFields = {}, submitLabel, extraFieldsHtml = '', hintHtml = '') {
  const honeypot = `<input type="checkbox" name="bot-field" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">`;
  const hidden = Object.entries(hiddenFields).map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${escAttr(v)}">`).join('\n');
  return `<form name="${formName}" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="${esc(action)}" class="netlify-form">
  ${honeypot}
  ${hidden}
  ${extraFieldsHtml}
  <button type="submit" class="btn btn--primary">${esc(submitLabel)}</button>
  ${hintHtml ? `<p class="form-hint">${hintHtml}</p>` : ''}
  <p class="form-status" aria-live="polite"></p>
</form>`;
}

// ─── HERRAMIENTA DE ENLACES (contenido) ──────────────────────────────
function renderHerramientaEnlacesContent(lang) {
  const t = textos.herramientaEnlaces;
  const productosOpts = productos.map(p => `<option value="${p.id}">${esc(getText(p.nombre, lang))}</option>`).join('');
  return `
  <section class="tool-section">
    <h1>${esc(t.titulo[lang])}</h1>
    <p class="lead">${esc(t.subtitulo[lang])}</p>
    <p class="aviso">${esc(t.aviso[lang])}</p>

    <form id="link-gen" class="tool-form">
      <div class="form-row"><label for="tool-nombre">${esc(t.campos.nombre[lang])} *</label><input type="text" id="tool-nombre" name="nombre" required placeholder="${esc(textos.comunes.demoPlaceholder[lang])}"></div>
      <div class="form-row"><label for="tool-producto">${esc(t.campos.producto[lang])} *</label><select id="tool-producto" name="producto" required><option value="">${esc(textos.comunes.selectPlaceholder[lang])}</option>${productosOpts}</select></div>
      <div class="form-row"><label for="tool-idioma">${esc(t.campos.idioma[lang])} *</label><select id="tool-idioma" name="idioma" required>${LANG_CODES.map(l => `<option value="${l}">${esc(idiomas.banderas[l] + ' ' + idiomas.nombres[l])}</option>`).join('')}</select></div>
      <button type="submit" class="btn btn--primary">${esc(t.botonGenerar[lang])}</button>
    </form>

    <div id="tool-result" class="tool-result hidden" aria-live="polite">
      <h2>${esc(t.resultados.enlace[lang])}</h2>
      <div class="result-row"><input type="text" id="tool-url" readonly><button type="button" id="tool-copy" class="btn btn--secondary">${esc(t.resultados.copiar[lang])}</button></div>
      <div class="result-row"><input type="text" id="tool-ref" readonly><span id="tool-ref-label" class="ref-label"></span></div>
      <h3>${esc(t.resultados.qr[lang])}</h3>
      <div id="tool-qr" class="qr-wrap"></div>
      <button type="button" id="tool-download" class="btn btn--secondary">${esc(t.resultados.descargar[lang])}</button>
      <button type="button" id="tool-copy-row" class="btn btn--outline">${esc(t.resultados.copiarFila[lang])}</button>

      <h3>${esc(t.mensajes.linkedin[lang])}</h3>
      <textarea id="tool-msg-linkedin" class="msg-box" readonly rows="4"></textarea>
      <h3>${esc(t.mensajes.instagram[lang])}</h3>
      <textarea id="tool-msg-instagram" class="msg-box" readonly rows="3"></textarea>
      <h3>${esc(t.mensajes.whatsapp[lang])}</h3>
      <textarea id="tool-msg-whatsapp" class="msg-box" readonly rows="3"></textarea>
    </div>
  </section>`;
}

// ─── RENDER: PORTADA (LANDING) ───────────────────────────────────────
function renderLanding(lang) {
  const t = textos.portada;
  const hreflangMap = { es: '/', en: '/', de: '/' };
  const pathname = '/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(hreflangMap, lang);
  const header = renderHeader(lang, hreflangMap);
  const footer = renderFooter(lang);

  const cards = productos.map(p => {
    const slug = p.slug[lang];
    const url = `/${lang}/${slug}/`;
    const badge = pilotBadge(p, lang);
    let priceHtml = '';
    const spots = pilotSpots[p.id] ?? 0;
    const showPilot = p.precioPiloto && spots > 0;
    if (showPilot) {
      priceHtml += `<div class="price-tag price-tag--pilot"><span class="price-label">${esc(textos.producto.precioPilotoEtiqueta[lang])}</span> ${priceBlock(p, lang, 'piloto')}</div>
        <p class="pilot-note">${esc(textos.producto.meses[lang])}</p>`;
    }
    priceHtml += `<div class="price-tag price-tag--normal"><span class="price-label">${esc(textos.producto.precioNormalEtiqueta[lang])}</span> ${priceBlock(p, lang, 'normal')}</div>`;

    return `<article class="card" data-sector="${p.sector.es}">
      <div class="card-icon">${p.icono}</div>
      <p class="card-sector">${esc(getText(p.sector, lang))}</p>
      <h2>${esc(getText(p.nombre, lang))}</h2>
      <p class="card-problema">${esc(getText(p.problema, lang).split('.')[0])}</p>
      ${badge}
      <div class="card-prices">${priceHtml}</div>
      <a href="${esc(url)}" class="btn btn--outline">${esc(textos.producto.demoTitulo[lang])}</a>
    </article>`;
  }).join('\n');

  const main = `<section class="hero">
    <div class="container">
      <h1>${esc(t.titulo[lang])}</h1>
      <p class="lead">${esc(t.subtitulo[lang])}</p>
      <p class="honesty">${esc(t.honestidad[lang])}</p>
      <a href="#productos" class="btn btn--primary">${esc(t.ctaPrincipal[lang])}</a>
    </div>
  </section>
  <section id="productos" class="products-section">
    <div class="container"><div class="cards-grid">${cards}</div></div>
  </section>
  <section class="engrana-link"><div class="container"><a href="${esc(empresa.web)}" target="_blank" rel="noopener">${esc(textos.producto.enlaceEngrana[lang]).replace(' →','')}</a></div></section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: getText(seo.title, lang), description: getText(seo.description, lang), canonical, hreflang, htmlLang: lang, bodyClass: 'page-landing', header, main, footer, scripts, noindex: false });
}

// ─── RENDER: PÁGINA DE PRODUCTO ──────────────────────────────────────
function renderProduct(product, lang) {
  const t = textos.producto;
  const slug = product.slug[lang];
  const pathname = `/${slug}/`;
  const hreflang = hreflangLinks({ es: `/${product.slug.es}/`, en: `/${product.slug.en}/`, de: `/${product.slug.de}/` }, lang);
  const canonical = canonicalUrl(lang, pathname);
  const header = renderHeader(lang, { es: `/${product.slug.es}/`, en: `/${product.slug.en}/`, de: `/${product.slug.de}/` });
  const footer = renderFooter(lang);

  const spots = pilotSpots[product.id] ?? 0;
  const badge = pilotBadge(product, lang);
  const showPilot = product.precioPiloto && spots > 0;

  let priceHtml = '';
  if (showPilot) {
    priceHtml += `<div class="price-tag price-tag--pilot"><span class="price-label">${esc(t.precioPilotoEtiqueta[lang])}</span> ${priceBlock(product, lang, 'piloto')}</div>
      <p class="pilot-note">${esc(t.meses[lang])}</p>`;
  }
  priceHtml += `<div class="price-tag price-tag--normal"><span class="price-label">${esc(t.precioNormalEtiqueta[lang])}</span> ${priceBlock(product, lang, 'normal')}</div>`;

  const videoFileFound = videoFile(product.id, lang);
  let videoHtml = '';
  if (videoFileFound) {
    const poster = `/assets/img/${product.id}-poster.webp`;
    videoHtml = `<div class="product-video"><video controls preload="metadata" playsinline poster="${esc(poster)}" aria-label="${esc(t.videoAlt[lang])}"><source src="/assets/video/${videoFileFound}" type="video/mp4"></video></div>`;
  }

  const pilotLink = stripePaymentLinks[product.id]?.piloto || '';
  const normalLink = stripePaymentLinks[product.id]?.normal || '';
  let contratarUrl = '';
  if (showPilot && pilotLink) contratarUrl = pilotLink;
  else if (normalLink) contratarUrl = normalLink;
  else contratarUrl = `/${lang}/alta/?producto=${product.id}`;
  const contratarIsForm = !contratarUrl.startsWith('http');

  const llamadaUrl = calComUrl || `/${lang}/llamada/?producto=${product.id}`;
  const llamadaIsForm = !calComUrl;

  const whatsappNum = empresa.whatsapp;
  const whatsappText = textos.comunes.whatsappText[lang].replace('{producto}', getText(product.nombre, lang));
  const whatsappUrl = whatsappNum ? `https://wa.me/${whatsappNum}?text=${encodeURIComponent(whatsappText)}` : '';

  const ctaButtons = `<div class="cta-group">
    <a href="${esc(contratarUrl)}" class="btn btn--primary ${contratarIsForm ? 'btn--form' : ''}" data-product="${product.id}">${esc(t.botonContratar[lang])}</a>
    <a href="${esc(llamadaUrl)}" class="btn btn--secondary ${llamadaIsForm ? 'btn--form' : ''}" data-product="${product.id}">${esc(t.botonLlamada[lang])}</a>
    ${whatsappUrl ? `<a href="${esc(whatsappUrl)}" class="btn btn--whatsapp" target="_blank" rel="noopener">${esc(t.botonWhatsApp[lang])}</a>` : ''}
  </div>`;

  const demoHtml = `<section class="demo-section" id="demo-${product.id}" aria-label="${esc(t.demoTitulo[lang])}"><h2>${esc(t.demoTitulo[lang])}</h2><p class="demo-aviso">${esc(t.demoAviso[lang])}</p><div id="demo-root-${product.id}" class="demo-root"></div></section>`;

  const incluyeHtml = `<ul class="checklist">${product.incluye[lang].map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
  const pasosHtml = `<ol class="steps">${product.pasos[lang].map((p, i) => `<li><span class="step-num">${i+1}</span>${esc(p)}</li>`).join('')}</ol>`;
  const faqHtml = product.faq.map(f => `<details class="faq-item"><summary>${esc(getText(f.p, lang))}</summary><div class="faq-answer">${esc(getText(f.r, lang))}</div></details>`).join('');

  const main = `<div class="container"><article class="product-page">
    <header class="product-header"><span class="product-sector">${esc(getText(product.sector, lang))}</span><h1>${esc(getText(product.nombre, lang))}</h1><p class="product-problema">${esc(getText(product.problema, lang))}</p>${badge}</header>
    ${videoHtml}
    <div class="product-grid"><div class="product-main">
      ${demoHtml}
      <section class="section"><h2>${esc(t.incluyeTitulo[lang])}</h2>${incluyeHtml}</section>
      <section class="section"><h2>${esc(t.pasosTitulo[lang])}</h2>${pasosHtml}</section>
      <section class="section"><h2>${esc(t.precioTitulo[lang])}</h2><div class="prices-wrap">${priceHtml}</div>${ctaButtons}</section>
      <section class="section faq-section"><h2>${esc(t.faqTitulo[lang])}</h2>${faqHtml}</section>
      <p class="engrana-link"><a href="${esc(empresa.web)}" target="_blank" rel="noopener">${esc(textos.producto.enlaceEngrana[lang]).replace(' →','')}</a></p>
    </div></div></article></div>`;

  const scripts = `<script>document.documentElement.lang = "${lang}"; window.PRODUCT_ID = "${product.id}"; window.PRODUCT_LANG = "${lang}"; window.DEMO_CONFIG = ${JSON.stringify(product.demo)};</script>`;
  return baseTemplate({ lang, title: pageTitle(lang, getText(product.nombre, lang)), description: pageDescription(lang, getText(product.problema, lang)), canonical, hreflang, htmlLang: lang, bodyClass: 'page-product', header, main, footer, scripts, noindex: false });
}

// ─── RENDER: PRÓXIMAMENTE ────────────────────────────────────────────
function renderProximamente(lang) {
  const t = textos.proximamente;
  const pathname = '/proximamente/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks({ es: '/proximamente/', en: '/proximamente/', de: '/proximamente/' }, lang);
  const header = renderHeader(lang, { es: '/proximamente/', en: '/proximamente/', de: '/proximamente/' });
  const footer = renderFooter(lang);

  const cards = proximamente.map(p => `
    <article class="card card--coming">
      <h3>${esc(getText(p.sector, lang))}</h3>
      <h2>${esc(getText(p.titulo, lang))}</h2>
      <p>${esc(getText(p.descripcion, lang))}</p>
      <button type="button" class="btn btn--outline waitlist-btn" data-product="${p.id}">${esc(t.botonAvísame[lang])}</button>
    </article>
  `).join('\n');

  const modalHtml = `<dialog id="waitlist-modal" class="modal">
    <form method="POST" data-netlify="true" netlify-honeypot="bot-field" action="${'/' + lang + '/proximamente/'}" class="modal-content netlify-form" name="waitlist">
      <input type="checkbox" name="bot-field" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="form-name" value="waitlist">
      <input type="hidden" name="producto_interes" id="modal-producto">
      <input type="hidden" name="ref" id="wl-ref">
      <h3>${esc(t.modalTitulo[lang])}</h3>
      <div class="form-row"><label for="wl-nombre">${esc(t.modalCampos.nombre[lang])} *</label><input type="text" id="wl-nombre" name="nombre" required></div>
      <div class="form-row"><label for="wl-email">${esc(t.modalCampos.email[lang])} *</label><input type="email" id="wl-email" name="email" required></div>
      <div class="form-row"><label for="wl-negocio">${esc(t.modalCampos.negocio[lang])}</label><input type="text" id="wl-negocio" name="negocio"></div>
      <div class="form-row checkbox-row"><input type="checkbox" id="wl-consent" name="consentimiento" required><label for="wl-consent">${esc(t.consentimiento[lang])}</label></div>
      <p class="form-hint">${t.privacidad[lang]}</p>
      <button type="submit" class="btn btn--primary">${esc(t.modalEnviar[lang])}</button>
      <p class="form-status" aria-live="polite"></p>
    </form>
    <button type="button" class="btn btn--ghost modal-close" aria-label="${esc(textos.comunes.cerrar[lang])}">${esc(textos.comunes.cerrar[lang])}</button>
  </dialog>`;

  const main = `<section class="coming-section"><div class="container"><h1>${esc(t.titulo[lang])}</h1><p class="lead">${esc(t.subtitulo[lang])}</p><p class="legal-notice">${esc(t.avisoLegal[lang])}</p><div class="cards-grid">${cards}</div></div></section>${modalHtml}`;
  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${t.titulo[lang]} — ${getText(seo.title, lang)}`, description: getText(seo.description, lang), canonical, hreflang, htmlLang: lang, bodyClass: 'page-coming', header, main, footer, scripts, noindex: false });
}

// ─── RENDER: ALTA (formulario de alta) ───────────────────────────────
function renderAlta(lang) {
  const t = textos.alta;
  const pathname = '/alta/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks({ es: '/alta/', en: '/alta/', de: '/alta/' }, lang);
  const header = renderHeader(lang, { es: '/alta/', en: '/alta/', de: '/alta/' });
  const footer = renderFooter(lang);
  const productosOpts = productos.map(p => `<option value="${p.id}">${esc(getText(p.nombre, lang))}</option>`).join('');

  const extraFields = `
    <input type="hidden" name="ref" id="alta-ref">
    <div class="form-row"><label for="alta-producto">${esc(t.campos.producto[lang])} *</label><select id="alta-producto" name="producto" required><option value="">${esc(textos.comunes.selectPlaceholder[lang])}</option>${productosOpts}</select></div>
    <div class="form-row"><label for="alta-nombre">${esc(t.campos.nombre[lang])} *</label><input type="text" id="alta-nombre" name="nombre" required></div>
    <div class="form-row"><label for="alta-email">${esc(t.campos.email[lang])} *</label><input type="email" id="alta-email" name="email" required></div>
    <div class="form-row"><label for="alta-web">${esc(t.campos.web[lang])}</label><input type="url" id="alta-web" name="web"></div>
    <div class="form-row"><label for="alta-notas">${esc(t.campos.notas[lang])}</label><textarea id="alta-notas" name="notas" rows="4"></textarea></div>
  `;

  const altaForm = netlifyForm(lang, 'alta', `/${lang}/gracias/`, { 'form-name': 'alta' }, t.enviar[lang], extraFields, t.privacidad[lang]);
  const main = `<section class="form-page"><div class="container"><h1>${esc(t.titulo[lang])}</h1><p class="lead">${esc(t.subtitulo[lang])}</p>${altaForm}</div></section>`;
  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${t.titulo[lang]} — ${getText(seo.title, lang)}`, description: '', canonical, hreflang, htmlLang: lang, bodyClass: 'page-form page-alta', header, main, footer, scripts, noindex: true });
}

// ─── RENDER: LLAMADA (formulario de reserva de llamada) ──────────────
function renderLlamada(lang) {
  const t = textos.llamada;
  const pathname = '/llamada/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks({ es: '/llamada/', en: '/llamada/', de: '/llamada/' }, lang);
  const header = renderHeader(lang, { es: '/llamada/', en: '/llamada/', de: '/llamada/' });
  const footer = renderFooter(lang);
  const productosOpts = productos.map(p => `<option value="${p.id}">${esc(getText(p.nombre, lang))}</option>`).join('');

  const extraFields = `
    <input type="hidden" name="ref" id="llamada-ref">
    <div class="form-row"><label for="llamada-producto">${esc(t.campos.producto[lang])} *</label><select id="llamada-producto" name="producto" required><option value="">${esc(textos.comunes.selectPlaceholder[lang])}</option>${productosOpts}</select></div>
    <div class="form-row"><label for="llamada-nombre">${esc(t.campos.nombre[lang])} *</label><input type="text" id="llamada-nombre" name="nombre" required></div>
    <div class="form-row"><label for="llamada-email">${esc(t.campos.email[lang])} *</label><input type="email" id="llamada-email" name="email" required></div>
    <div class="form-row"><label for="llamada-telefono">${esc(t.campos.telefono[lang])}</label><input type="tel" id="llamada-telefono" name="telefono"></div>
    <div class="form-row"><label for="llamada-horario">${esc(t.campos.horario[lang])}</label><input type="text" id="llamada-horario" name="horario" placeholder="${esc(t.campos.horarioPlaceholder[lang])}"></div>
  `;

  const llamadaForm = netlifyForm(lang, 'llamada', `/${lang}/gracias/`, { 'form-name': 'llamada' }, t.enviar[lang], extraFields, t.privacidad[lang]);
  const main = `<section class="form-page"><div class="container"><h1>${esc(t.titulo[lang])}</h1><p class="lead">${esc(t.subtitulo[lang])}</p>${llamadaForm}</div></section>`;
  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${t.titulo[lang]} — ${getText(seo.title, lang)}`, description: '', canonical, hreflang, htmlLang: lang, bodyClass: 'page-form page-llamada', header, main, footer, scripts, noindex: true });
}

// ─── RENDER: GRACIAS ─────────────────────────────────────────────────
function renderGracias(lang) {
  const t = textos.gracias;
  const pathname = '/gracias/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks({ es: '/gracias/', en: '/gracias/', de: '/gracias/' }, lang);
  const header = renderHeader(lang, { es: '/gracias/', en: '/gracias/', de: '/gracias/' });
  const footer = renderFooter(lang);

  const email = esc(empresa.email);
  const contacto = t.contacto[lang].replace('{email}', `<a href="mailto:${email}">${email}</a>`);
  const pasosHtml = t.pasos.map(p => `<li>${esc(getText(p, lang))}</li>`).join('');

  const main = `<section class="gracias-section">
    <div class="container">
      <h1>${esc(t.titulo[lang])}</h1>
      <p class="lead">${esc(t.subtitulo[lang])}</p>
      <h2>${esc(t.quePasaAhora[lang])}</h2>
      <ol class="steps">${pasosHtml}</ol>
      <p class="contacto">${contacto}</p>
    </div>
  </section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${t.titulo[lang]} — ${getText(seo.title, lang)}`, description: '', canonical, hreflang, htmlLang: lang, bodyClass: 'page-gracias', header, main, footer, scripts, noindex: true });
}

// ─── RENDER: LEGALES ─────────────────────────────────────────────────
function renderLegal(lang, type) {
  const legal = textos.legal[type];
  const slugMap = { avisoLegal: 'aviso-legal', privacidad: 'privacidad', cookies: 'cookies', condiciones: 'condiciones' };
  const slug = slugMap[type];
  const pathname = `/legal/${slug}/`;
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks({ es: `/legal/${slug}/`, en: `/legal/${slug}/`, de: `/legal/${slug}/` }, lang);
  const header = renderHeader(lang, { es: `/legal/${slug}/`, en: `/legal/${slug}/`, de: `/legal/${slug}/` });
  const footer = renderFooter(lang);

  const main = `<section class="legal-section">
    <div class="container">
      <h1>${esc(legal.titulo[lang])}</h1>
      <div class="legal-content">${markdownToHtml(legal.contenido[lang])}</div>
    </div>
  </section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${legal.titulo[lang]} — ${getText(seo.title, lang)}`, description: '', canonical, hreflang, htmlLang: lang, bodyClass: 'page-legal', header, main, footer, scripts, noindex: false });
}

// ─── RENDER: 404 ─────────────────────────────────────────────────────
function render404(lang) {
  const t = textos.error404;
  const pathname = '/404.html';
  const canonical = ''; // sin canonical
  const hreflang = '';
  const header = renderHeader(lang, { es: '/', en: '/', de: '/' });
  const footer = renderFooter(lang);

  const main = `<section class="error-section">
    <div class="container">
      <h1>${esc(t.titulo[lang])}</h1>
      <p>${esc(t.mensaje[lang])}</p>
      <a href="/${lang}/" class="btn btn--primary">${esc(t.enlacePortada[lang])}</a>
    </div>
  </section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${t.titulo[lang]} — ${getText(seo.title, lang)}`, description: '', canonical, hreflang, htmlLang: lang, bodyClass: 'page-404', header, main, footer, scripts, noindex: true });
}

// ─── RENDER: HERRAMIENTA DE ENLACES (página interna, solo ES) ────────
function renderHerramienta(lang) {
  const pathname = '/herramientas/enlaces/';
  const canonical = 'https://productos.engrana-mallorca.com/herramientas/enlaces/';
  const header = renderHeader(lang, { es: pathname, en: pathname, de: pathname });
  const footer = renderFooter(lang);
  const main = `<div class="tool-page">${renderHerramientaEnlacesContent(lang)}</div>`;
  const headExtra = `<script src="/assets/vendor/qrcode.js"></script>`;
  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({ lang, title: `${textos.herramientaEnlaces.titulo[lang]} — ${getText(seo.title, lang)}`, description: '', canonical, hreflang: '', htmlLang: lang, bodyClass: 'page-tool', header, main, footer, scripts, noindex: true, headExtra });
}

// ─── ESCRITURA DE ARCHIVOS ───────────────────────────────────────────
function writePage(lang, pathname, html) {
  const dir = join(DIST, lang, pathname.replace(/^\//, ''));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}



// 404 global para Netlify (en raíz de dist)
function writeGlobal404(html) { writeFileSync(join(DIST, '404.html'), html); }

// index.html en raíz para redirección por idioma
function writeRootIndex() {
  const ogTitle = getText(seo.title, 'es');
  const ogDesc = getText(seo.description, 'es');
  const ogUrl = `${empresa.productosWeb}/`;
  const ogImage = `${empresa.productosWeb}${seo.ogImage}`;
  const ogSiteName = esc(empresa.nombre);

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(ogTitle)}</title>
  <meta name="description" content="${esc(ogDesc)}">
  <meta name="robots" content="noindex, follow">
  <link rel="alternate" hreflang="es" href="${esc('https://productos.engrana-mallorca.com/es/')}">
  <link rel="alternate" hreflang="en" href="${esc('https://productos.engrana-mallorca.com/en/')}">
  <link rel="alternate" hreflang="de" href="${esc('https://productos.engrana-mallorca.com/de/')}">
  <link rel="alternate" hreflang="x-default" href="${esc('https://productos.engrana-mallorca.com/es/')}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${ogSiteName}">
  <meta property="og:title" content="${esc(ogTitle)}">
  <meta property="og:description" content="${esc(ogDesc)}">
  <meta property="og:url" content="${esc(ogUrl)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="es_ES">
  <meta name="twitter:card" content="summary_large_image">
  <script>
    (function() {
      var lang = (navigator.language || navigator.userLanguage || 'es').toLowerCase().slice(0,2);
      if (lang === 'ca') lang = 'es';
      var target = (lang === 'en' || lang === 'de') ? lang : 'es';
      window.location.replace('/' + target + '/' + window.location.search + window.location.hash);
    })();
  </script>
</head>
<body>
  <p style="font-family:system-ui;padding:2rem;text-align:center;">
    Redirigiendo… / Redirecting… / Weiterleitung…<br>
    <a href="/es/">Español</a> | <a href="/en/">English</a> | <a href="/de/">Deutsch</a>
  </p>
</body></html>`;
  writeFileSync(join(DIST, 'index.html'), html);
}

function writeHerramienta(html) {
  const dir = join(DIST, 'herramientas', 'enlaces');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// ─── GENERAR TODAS LAS PÁGINAS ───────────────────────────────────────
function generateAll() {
  console.log('🚀 Generando sitio Engrana Productos...');
  copyAssets();
  for (const lang of LANG_CODES) {
    console.log(`\n🌐 Idioma: ${lang}`);
    writePage(lang, '/', renderLanding(lang)); console.log(`  ✅ Portada`);
    for (const prod of productos) { writePage(lang, `/${prod.slug[lang]}/`, renderProduct(prod, lang)); console.log(`  ✅ Producto: ${prod.id} (${prod.slug[lang]})`); }
    writePage(lang, '/proximamente/', renderProximamente(lang)); console.log(`  ✅ Próximamente`);
    writePage(lang, '/alta/', renderAlta(lang));
    writePage(lang, '/llamada/', renderLlamada(lang)); console.log(`  ✅ Alta / Llamada`);
    writePage(lang, '/gracias/', renderGracias(lang)); console.log(`  ✅ Gracias`);
    writePage(lang, '/legal/aviso-legal/', renderLegal(lang, 'avisoLegal'));
    writePage(lang, '/legal/privacidad/', renderLegal(lang, 'privacidad'));
    writePage(lang, '/legal/cookies/', renderLegal(lang, 'cookies'));
    writePage(lang, '/legal/condiciones/', renderLegal(lang, 'condiciones')); console.log(`  ✅ Legales (4)`);
    // NO write404 por idioma
  }
  // Herramienta SOLO ES, con productos UI
  writeHerramienta(renderHerramienta(DEFAULT_LANG)); console.log('  ✅ Herramienta enlaces (solo ES)');
  writeGlobal404(render404(DEFAULT_LANG));
  writeRootIndex();
  console.log('\n🎉 Build completado en', DIST);
}

// ─── EJECUCIÓN ───────────────────────────────────────────────────────
try {
  generateAll();
  process.exit(0);
} catch (err) {
  console.error('❌ Error en build:', err);
  process.exit(1);
}
