// productos/build.mjs
// Generador estático para Engrana Productos — Node ≥18, sin dependencias externas

import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync, statSync } from 'fs';
import { join, resolve, dirname, extname, basename } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname);
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const CONTENT = join(SRC, 'content');
const ASSETS_SRC = join(SRC, 'assets');
const ASSETS_DIST = join(DIST, 'assets');
const FUNCTIONS_SRC = join(ROOT, 'netlify', 'functions');
const FUNCTIONS_DIST = join(DIST, '.netlify', 'functions');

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

function slugify(str) {
  return String(str).toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function formatEUR(n) {
  // n en céntimos o euros? Los precios vienen en euros enteros. Mostrar "450 €" y "544,50 €"
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
}

function formatEURDec(n) {
  // n en euros con decimales -> "544,50 €"
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

function calcConIVA(base, ivaPct) {
  return Math.round(base * (1 + ivaPct / 100) * 100) / 100;
}

function priceBlock(product, lang, tipo) {
  // tipo: 'piloto' | 'normal'
  const p = product[`precio${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`];
  if (!p) return '';
  const { setup, mensual, iva } = p;
  const setupConIVA = calcConIVA(setup, iva);
  const mensualConIVA = calcConIVA(mensual, iva);
  const ivaLabel = textos.producto.iva[lang];
  const setupLabel = textos.producto.setup[lang];
  const mensualLabel = textos.producto.mensual[lang];
  const ivaIncluido = textos.producto.iva[lang].includes('incluido') || textos.producto.iva[lang].includes('enthalten') || textos.producto.iva[lang].includes('included');

  // Mostrar: "450 € + IVA" y debajo "544,50 € con IVA"
  // En DE: "450 € zzgl. MwSt." / "544,50 € inkl. MwSt."
  let html = `<div class="price-row"><span class="price-base">${formatEUR(setup)} € <span class="price-iva">${esc(ivaLabel)}</span></span>`;
  if (!ivaIncluido) {
    html += `<span class="price-total">${formatEURDec(setupConIVA)} € con IVA</span>`;
  }
  html += `</div>`;
  if (mensual > 0) {
    html += `<div class="price-row"><span class="price-base">${formatEUR(mensual)} € <span class="price-iva">${esc(ivaLabel)}</span></span>`;
    if (!ivaIncluido) {
      html += `<span class="price-total">${formatEURDec(mensualConIVA)} € con IVA</span>`;
    }
    html += `</div>`;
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
  // Convert **bold**, - lists, line breaks
  let html = esc(md);
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Lists: lines starting with -
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);
  // Double newline -> paragraph
  html = html.replace(/\n\n+/g, '</p><p>');
  html = html.replace(/\n/g, '<br>');
  // Wrap in <p> if not already block
  if (!html.startsWith('<ul') && !html.startsWith('<p')) html = '<p>' + html + '</p>';
  // Clean up
  html = html.replace(/<p><\/p>/g, '');
  html = html.replace(/<p><ul>/g, '<ul>');
  html = html.replace(/<\/ul><\/p>/g, '</ul>');
  return html;
}

function hreflangLinks(pathname, currentLang) {
  // pathname ej: '/concierge/' (sin /es/)
  return LANG_CODES.map(l => {
    const href = `/${l}${pathname}`;
    return `<link rel="alternate" hreflang="${l}" href="${esc(href)}">`;
  }).join('\n    ') + `\n    <link rel="alternate" hreflang="x-default" href="${esc('/' + DEFAULT_LANG + pathname)}">`;
}

function langSwitcher(currentLang, pathname) {
  // pathname incluye /es/... -> cambiar solo el prefijo
  return LANG_CODES.map(l => {
    const href = pathname.replace(new RegExp(`^/${currentLang}/`), `/${l}/`);
    const active = l === currentLang ? ' aria-current="true"' : '';
    const flag = idiomas.banderas[l];
    const name = idiomas.nombres[l];
    return `<a href="${esc(href)}"${active}>${flag} ${esc(name)}</a>`;
  }).join(' ');
}

function canonicalUrl(lang, pathname) {
  return `https://productos.engrana-mallorca.com/${lang}${pathname}`;
}

function pageTitle(lang, titleKey, productName = '') {
  const base = seo.title;
  if (!productName) return base;
  return `${esc(productName)} — ${base}`;
}

function pageDescription(lang, desc) {
  return esc(desc || seo.description);
}

// ─── COPIA DE ASSETS ─────────────────────────────────────────────────
function copyAssets() {
  // Copia todo src/assets a dist/assets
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

// ─── COPIA DE FUNCIONES NETLIFY ──────────────────────────────────────
function copyFunctions() {
  if (!existsSync(FUNCTIONS_SRC)) return;
  mkdirSync(FUNCTIONS_DIST, { recursive: true });
  for (const file of readdirSync(FUNCTIONS_SRC)) {
    if (file.endsWith('.mjs') || file.endsWith('.js')) {
      cpSync(join(FUNCTIONS_SRC, file), join(FUNCTIONS_DIST, file));
    }
  }
  console.log('✅ Funciones Netlify copiadas a dist/.netlify/functions/');
}

// ─── PLANTILLA BASE (HTML) ───────────────────────────────────────────
function baseTemplate({ lang, title, description, canonical, hreflang, htmlLang, headExtra, bodyClass, header, main, footer, scripts, noindex }) {
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';
  const ogImage = seo.ogImage;
  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${esc(canonical)}">
  ${hreflang}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc('https://productos.engrana-mallorca.com' + ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc('https://productos.engrana-mallorca.com' + ogImage)}">
  <link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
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
  <script src="/assets/js/main.js"></script>
</body>
</html>`;
}

// ─── HEADER / FOOTER ─────────────────────────────────────────────────
function renderHeader(lang, currentPath) {
  const logoAlt = esc(empresa.nombre);
  const logoSrc = `/assets/img/logo-engrana-claro-240.webp`;
  const logoSrcset = `/assets/img/logo-engrana-claro-240.webp 240w, /assets/img/logo-engrana-claro-480.webp 480w`;
  const switcher = langSwitcher(lang, currentPath);
  return `<header class="site-header">
  <div class="container header-inner">
    <a href="/${lang}/" class="logo" aria-label="${esc(empresa.nombre)} - Inicio">
      <picture>
        <source type="image/webp" srcset="${logoSrcset}">
        <img src="/assets/img/logo-engrana-claro-240.png" width="120" height="40" alt="${logoAlt}" loading="eager">
      </picture>
    </a>
    <nav class="nav" aria-label="Navegación principal">
      <a href="/${lang}/#productos">${esc(textos.portada.ctaPrincipal[lang])}</a>
      <a href="/${lang}/proximamente/">${esc(textos.proximamente.titulo[lang])}</a>
      <a href="/${lang}/legal/aviso-legal/">${esc(textos.legal.avisoLegal.titulo[lang])}</a>
    </nav>
    <div class="lang-switcher" role="group" aria-label="${esc(textos.comunes.idioma[lang])}">
      ${switcher}
    </div>
  </div>
</header>`;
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
    <nav aria-label="Enlaces legales">
      <a href="/${lang}/legal/aviso-legal/">${esc(textos.legal.avisoLegal.titulo[lang])}</a>
      <a href="/${lang}/legal/privacidad/">${esc(textos.legal.privacidad.titulo[lang])}</a>
      <a href="/${lang}/legal/cookies/">${esc(textos.legal.cookies.titulo[lang])}</a>
      <a href="/${lang}/legal/condiciones/">${esc(textos.legal.condiciones.titulo[lang])}</a>
    </nav>
    <p class="copyright">© ${new Date().getFullYear()} ${esc(empresa.nombre)}. <a href="${web}">${web}</a></p>
  </div>
</footer>`;
}

// ─── FORMULARIO NETLIFY FORMS (con honeypot y ref oculto) ────────────
function netlifyForm(lang, formName, action, hiddenFields = {}, submitLabel) {
  const honeypot = `<input type="checkbox" name="bot-field" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">`;
  const hidden = Object.entries(hiddenFields).map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${escAttr(v)}">`).join('\n');
  const fields = `
    <div class="form-row">
      <label for="${formName}-nombre">${esc(textos.herramientaEnlaces.modalCampos.nombre[lang])} *</label>
      <input type="text" id="${formName}-nombre" name="nombre" required>
    </div>
    <div class="form-row">
      <label for="${formName}-email">${esc(textos.herramientaEnlaces.modalCampos.email[lang])} *</label>
      <input type="email" id="${formName}-email" name="email" required>
    </div>
    <div class="form-row">
      <label for="${formName}-negocio">${esc(textos.herramientaEnlaces.modalCampos.negocio[lang])}</label>
      <input type="text" id="${formName}-negocio" name="negocio">
    </div>
    <div class="form-row">
      <label for="${formName}-mensaje">${esc(textos.herramientaEnlaces.modalCampos.producto[lang])}</label>
      <textarea id="${formName}-mensaje" name="mensaje" rows="4"></textarea>
    </div>
  `.trim();
  return `<form name="${formName}" method="POST" data-netlify="true" action="${esc(action)}" class="netlify-form" novalidate>
  ${honeypot}
  ${hidden}
  ${fields}
  <button type="submit" class="btn btn--primary">${esc(submitLabel)}</button>
  <p class="form-status" aria-live="polite"></p>
</form>`;
}

// ─── GENERADOR DE ENLACES PERSONALIZADOS (herramienta) ──────────────
function renderHerramientaEnlaces(lang) {
  const t = textos.herramientaEnlaces;
  const productosOpts = productos.map(p => `<option value="${p.id}">${esc(getText(p.sector, lang) + ' — ' + getText(p.problema, lang).slice(0, 50))}</option>`).join('');
  return `
  <section class="tool-section">
    <h1>${esc(t.titulo[lang])}</h1>
    <p class="lead">${esc(t.subtitulo[lang])}</p>
    <p class="aviso">${esc(t.aviso[lang])}</p>

    <form id="link-gen" class="tool-form">
      <div class="form-row">
        <label for="tool-nombre">${esc(t.campos.nombre[lang])} *</label>
        <input type="text" id="tool-nombre" name="nombre" required placeholder="Finca Son Oliver">
      </div>
      <div class="form-row">
        <label for="tool-producto">${esc(t.campos.producto[lang])} *</label>
        <select id="tool-producto" name="producto" required>
          <option value="">— Selecciona —</option>
          ${productosOpts}
        </select>
      </div>
      <div class="form-row">
        <label for="tool-idioma">${esc(t.campos.idioma[lang])} *</label>
        <select id="tool-idioma" name="idioma" required>
          ${LANG_CODES.map(l => `<option value="${l}">${esc(idiomas.banderas[l] + ' ' + idiomas.nombres[l])}</option>`).join('')}
        </select>
      </div>
      <button type="submit" class="btn btn--primary">${esc(t.botonGenerar[lang])}</button>
    </form>

    <div id="tool-result" class="tool-result hidden" aria-live="polite">
      <h2>${esc(t.resultados.enlace[lang])}</h2>
      <div class="result-row">
        <input type="text" id="tool-url" readonly>
        <button type="button" id="tool-copy" class="btn btn--secondary">${esc(t.resultados.copiar[lang])}</button>
      </div>
      <h3>${esc(t.resultados.qr[lang])}</h3>
      <div id="tool-qr" class="qr-wrap"></div>
      <button type="button" id="tool-download" class="btn btn--secondary">${esc(t.resultados.descargar[lang])}</button>

      <h3>${esc(t.mensajes.linkedin[lang])}</h3>
      <textarea id="tool-msg-linkedin" class="msg-box" readonly rows="4"></textarea>
      <h3>${esc(t.mensajes.instagram[lang])}</h3>
      <textarea id="tool-msg-instagram" class="msg-box" readonly rows="3"></textarea>
      <h3>${esc(t.mensajes.whatsapp[lang])}</h3>
      <textarea id="tool-msg-whatsapp" class="msg-box" readonly rows="3"></textarea>
    </div>
  </section>`;
}

export { /* todas las funciones y constantes para las siguientes partes */ };
// ─── RENDER: PORTADA (LANDING) ───────────────────────────────────────
function renderLanding(lang) {
  const t = textos.portada;
  const pathname = '/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}/`);
  const footer = renderFooter(lang);

  // Tarjetas de productos
  const cards = productos.map(p => {
    const slug = p.slug[lang];
    const url = `/${lang}/${slug}/`;
    const spots = pilotSpots[p.id] ?? 0;
    const badge = spots > 0
      ? `<span class="badge badge--pilot">${esc(textos.producto.plazasQuedan[lang].replace('{n}', spots))}</span>`
      : `<span class="badge badge--soldout">${esc(textos.producto.plazasAgotadas[lang])}</span>`;
    const precioPiloto = p.precioPiloto;
    const precioNormal = p.precioNormal;
    const showPilot = precioPiloto && spots > 0;

    let priceHtml = '';
    if (showPilot) {
      priceHtml += `<div class="price-tag price-tag--pilot">${esc(textos.producto.precioPilotoEtiqueta[lang])} ${priceBlock(p, lang, 'piloto')}</div>`;
    }
    priceHtml += `<div class="price-tag price-tag--normal">${esc(textos.producto.precioNormalEtiqueta[lang])} ${priceBlock(p, lang, 'normal')}</div>`;

    return `<article class="card" data-sector="${p.sector.es}">
      <div class="card-icon">${p.icono}</div>
      <h3>${esc(getText(p.sector, lang))}</h3>
      <h2>${esc(getText(p.problema, lang).split('.')[0])}</h2>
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
    <div class="container">
      <div class="cards-grid">${cards}</div>
    </div>
  </section>

  <section class="engrana-link">
    <div class="container">
      <a href="${esc(empresa.web)}" target="_blank" rel="noopener">${esc(textos.producto.enlaceEngrana[lang])}</a>
    </div>
  </section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;

  return baseTemplate({
    lang, title: seo.title, description: seo.description, canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-landing', header, main, footer, scripts, noindex: false
  });
}

// ─── RENDER: PÁGINA DE PRODUCTO ──────────────────────────────────────
function renderProduct(product, lang) {
  const t = textos.producto;
  const slug = product.slug[lang];
  const pathname = `/${slug}/`;
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}${pathname}`);
  const footer = renderFooter(lang);

  const spots = pilotSpots[product.id] ?? 0;
  const badge = spots > 0
    ? `<span class="badge badge--pilot">${esc(textos.producto.plazasQuedan[lang].replace('{n}', spots))}</span>`
    : `<span class="badge badge--soldout">${esc(textos.producto.plazasAgotadas[lang])}</span>`;

  // Precios
  let priceHtml = '';
  const showPilot = product.precioPiloto && spots > 0;
  if (showPilot) {
    priceHtml += `<div class="price-tag price-tag--pilot"><span class="price-label">${esc(t.precioPilotoEtiqueta[lang])}</span> ${priceBlock(product, lang, 'piloto')}</div>`;
  }
  priceHtml += `<div class="price-tag price-tag--normal"><span class="price-label">${esc(t.precioNormalEtiqueta[lang])}</span> ${priceBlock(product, lang, 'normal')}</div>`;

  // Vídeo
  const videoFileFound = videoFile(product.id, lang);
  let videoHtml = '';
  if (videoFileFound) {
    const poster = `/assets/img/${product.id}-poster.webp`; // opcional, si existe
    videoHtml = `<div class="product-video">
      <video controls preload="metadata" playsinline poster="${esc(poster)}" aria-label="${esc(t.videoAlt[lang])}">
        <source src="/assets/video/${videoFileFound}" type="video/mp4">
      </video>
    </div>`;
  }

  // Botones CTA
  const stripeLink = stripePaymentLinks[product.id]?.piloto || stripePaymentLinks[product.id]?.normal || '';
  const contratarUrl = stripeLink || `/${lang}/gracias/?form=alta&product=${product.id}&ref=`;
  const contratarIsForm = !stripeLink;

  const llamadaUrl = calComUrl || `/${lang}/gracias/?form=llamada&product=${product.id}&ref=`;
  const llamadaIsForm = !calComUrl;

  const whatsappNum = empresa.whatsapp;
  const whatsappUrl = whatsappNum ? `https://wa.me/${whatsappNum}?text=${encodeURIComponent(`Hola, vi la demo de ${product.id} para ${getText(product.demo.fincaDemo, lang)} y quiero más info.`)}` : '';

  const ctaButtons = `<div class="cta-group">
    <a href="${esc(contratarUrl)}" class="btn btn--primary ${contratarIsForm ? 'btn--form' : ''}" data-product="${product.id}">${esc(t.botonContratar[lang])}</a>
    <a href="${esc(llamadaUrl)}" class="btn btn--secondary ${llamadaIsForm ? 'btn--form' : ''}" data-product="${product.id}">${esc(t.botonLlamada[lang])}</a>
    ${whatsappUrl ? `<a href="${esc(whatsappUrl)}" class="btn btn--whatsapp" target="_blank" rel="noopener">${esc(t.botonWhatsApp[lang])}</a>` : ''}
  </div>`;

  // Demo slot (se rellena con JS en main.js según product.id)
  const demoHtml = `<section class="demo-section" id="demo-${product.id}" aria-label="${esc(t.demoTitulo[lang])}">
    <h2>${esc(t.demoTitulo[lang])}</h2>
    <p class="demo-aviso">${esc(t.demoAviso[lang])}</p>
    <div id="demo-root-${product.id}" class="demo-root"></div>
  </section>`;

  // Qué incluye
  const incluyeHtml = `<ul class="checklist">${product.incluye[lang].map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

  // Pasos
  const pasosHtml = `<ol class="steps">${product.pasos[lang].map((p, i) => `<li><span class="step-num">${i+1}</span>${esc(p)}</li>`).join('')}</ol>`;

  // FAQ
  const faqHtml = product.faq.map(f => `
    <details class="faq-item">
      <summary>${esc(getText(f.p, lang))}</summary>
      <div class="faq-answer">${esc(getText(f.r, lang))}</div>
    </details>
  `).join('');

  const main = `<article class="product-page">
    <header class="product-header">
      <span class="product-sector">${esc(getText(product.sector, lang))}</span>
      <h1>${esc(getText(product.problema, lang).split('.')[0])}</h1>
      ${badge}
    </header>

    ${videoHtml}

    <div class="product-grid">
      <div class="product-main">
        ${demoHtml}

        <section class="section">
          <h2>${esc(t.incluyeTitulo[lang])}</h2>
          ${incluyeHtml}
        </section>

        <section class="section">
          <h2>${esc(t.pasosTitulo[lang])}</h2>
          ${pasosHtml}
        </section>

        <section class="section">
          <h2>${esc(t.precioTitulo[lang])}</h2>
          <div class="prices-wrap">${priceHtml}</div>
          <p class="price-note">${esc(t.iva[lang])}</p>
          ${ctaButtons}
        </section>

        <section class="section faq-section">
          <h2>${esc(t.faqTitulo[lang])}</h2>
          ${faqHtml}
        </section>

        <p class="engrana-link">${esc(t.enlaceEngrana[lang])} <a href="${esc(empresa.web)}" target="_blank" rel="noopener">${esc(empresa.web)}</a></p>
      </div>

      <aside class="product-sidebar">
        <div class="sidebar-card">
          <h3>${esc(t.incluyeTitulo[lang])}</h3>
          ${incluyeHtml}
        </div>
        <div class="sidebar-card">
          <h3>${esc(t.precioTitulo[lang])}</h3>
          <div class="prices-wrap">${priceHtml}</div>
          <p class="price-note">${esc(t.iva[lang])}</p>
          ${ctaButtons}
        </div>
      </aside>
    </div>
  </article>`;

  const scripts = `<script>document.documentElement.lang = "${lang}"; window.PRODUCT_ID = "${product.id}"; window.PRODUCT_LANG = "${lang}"; window.DEMO_CONFIG = ${JSON.stringify(product.demo)};</script>`;

  return baseTemplate({
    lang, title: pageTitle(lang, '', getText(product.sector, lang) + ' — ' + getText(product.problema, lang).slice(0,60)),
    description: pageDescription(lang, getText(product.problema, lang)), canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-product', header, main, footer, scripts, noindex: false
  });
}

// ─── RENDER: PRÓXIMAMENTE ────────────────────────────────────────────
function renderProximamente(lang) {
  const t = textos.proximamente;
  const pathname = '/proximamente/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}${pathname}`);
  const footer = renderFooter(lang);

  const cards = proximamente.map(p => `
    <article class="card card--coming">
      <h3>${esc(getText(p.sector, lang))}</h3>
      <h2>${esc(getText(p.titulo, lang))}</h2>
      <p>${esc(getText(p.descripcion, lang))}</p>
      <button type="button" class="btn btn--outline waitlist-btn" data-product="${p.id}">${esc(t.botonAvísame[lang])}</button>
    </article>
  `).join('\n');

  // Modal waitlist (Netlify Form)
  const waitlistForm = netlifyForm(lang, 'waitlist', `/${lang}/proximamente/`, { 'form-name': 'waitlist', product: '' }, t.modalEnviar[lang]);

  const modalHtml = `<dialog id="waitlist-modal" class="modal">
    <form method="dialog" class="modal-content">
      <h3>${esc(t.modalTitulo[lang])}</h3>
      <input type="hidden" name="producto_interes" id="modal-producto">
      ${waitlistForm.replace('<form ', '<form ').replace('action="', `action="/${lang}/proximamente/"`)}
      <button type="button" class="btn btn--ghost modal-close" value="cancel">${esc(textos.comunes.cerrar[lang])}</button>
    </form>
  </dialog>`;

  const main = `<section class="coming-section">
    <div class="container">
      <h1>${esc(t.titulo[lang])}</h1>
      <p class="lead">${esc(t.subtitulo[lang])}</p>
      <p class="legal-notice">${esc(t.avisoLegal[lang])}</p>
      <div class="cards-grid">${cards}</div>
    </div>
  </section>
  ${modalHtml}`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;

  return baseTemplate({
    lang, title: `${esc(t.titulo[lang])} — ${seo.title}`, description: seo.description, canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-coming', header, main, footer, scripts, noindex: false
  });
}

// ─── RENDER: GRACIAS / ALTA / LLAMADA ────────────────────────────────
function renderGracias(lang, query = {}) {
  const t = textos.gracias;
  const pathname = '/gracias/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}${pathname}`);
  const footer = renderFooter(lang);

  const formType = query.form || '';
  const productId = query.product || '';
  const ref = query.ref || '';

  let mainContent = '';
  if (formType === 'alta') {
    // Formulario de alta (datos del negocio)
    const altaForm = netlifyForm(lang, 'alta', `/${lang}/gracias/`, { 'form-name': 'alta', product: productId, ref }, 'Enviar y empezar');
    mainContent = `<section class="gracias-section">
      <div class="container">
        <h1>${esc(t.titulo[lang])}</h1>
        <p class="lead">${esc('Perfecto. Rellena esto y te envío el contrato y el enlace de pago (si no pagaste ya).')}</p>
        ${altaForm}
      </div>
    </section>`;
  } else if (formType === 'llamada') {
    const llamadaForm = netlifyForm(lang, 'llamada', `/${lang}/gracias/`, { 'form-name': 'llamada', product: productId, ref }, 'Reservar mi llamada');
    mainContent = `<section class="gracias-section">
      <div class="container">
        <h1>${esc(t.titulo[lang])}</h1>
        <p class="lead">${esc('Elige franja y te confirmo por email.')}</p>
        ${llamadaForm}
      </div>
    </section>`;
  } else {
    // Gracias genérica post-pago o post-contacto
    const email = esc(empresa.email);
    const contacto = t.contacto[lang].replace('{email}', `<a href="mailto:${email}">${email}</a>`);
    const pasosHtml = t.pasos.map(p => `<li>${esc(getText(p, lang))}</li>`).join('');
    mainContent = `<section class="gracias-section">
      <div class="container">
        <h1>${esc(t.titulo[lang])}</h1>
        <p class="lead">${esc(t.subtitulo[lang])}</p>
        <h2>${esc(t.quePasaAhora[lang])}</h2>
        <ol class="steps">${pasosHtml}</ol>
        <p class="contacto">${contacto}</p>
      </div>
    </section>`;
  }

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;

  return baseTemplate({
    lang, title: `${esc(t.titulo[lang])} — ${seo.title}`, description: '', canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-gracias', header, main: mainContent, footer, scripts, noindex: true
  });
}

// ─── RENDER: LEGALES (Aviso, Privacidad, Cookies, Condiciones) ───────
function renderLegal(lang, type) {
  const legal = textos.legal[type];
  const slugMap = { avisoLegal: 'aviso-legal', privacidad: 'privacidad', cookies: 'cookies', condiciones: 'condiciones' };
  const slug = slugMap[type];
  const pathname = `/legal/${slug}/`;
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}${pathname}`);
  const footer = renderFooter(lang);

  const main = `<section class="legal-section">
    <div class="container">
      <h1>${esc(legal.titulo[lang])}</h1>
      <div class="legal-content">${markdownToHtml(legal.contenido[lang])}</div>
    </div>
  </section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;

  return baseTemplate({
    lang, title: `${esc(legal.titulo[lang])} — ${seo.title}`, description: '', canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-legal', header, main, footer, scripts, noindex: false
  });
}

// ─── RENDER: 404 ─────────────────────────────────────────────────────
function render404(lang) {
  const t = textos.error404;
  const pathname = '/404.html';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}/`);
  const footer = renderFooter(lang);

  const main = `<section class="error-section">
    <div class="container">
      <h1>${esc(t.titulo[lang])}</h1>
      <p>${esc(t.mensaje[lang])}</p>
      <a href="/${lang}/" class="btn btn--primary">${esc(t.enlacePortada[lang])}</a>
    </div>
  </section>`;

  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;

  return baseTemplate({
    lang, title: `${esc(t.titulo[lang])} — ${seo.title}`, description: '', canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-404', header, main, footer, scripts, noindex: true
  });
}

// ─── ESCRITURA DE ARCHIVOS ───────────────────────────────────────────
function writePage(lang, pathname, html) {
  const dir = join(DIST, lang, pathname.replace(/^\//, ''));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

function write404(lang, html) {
  const dir = join(DIST, lang);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, '404.html'), html);
}

function writeHerramienta(lang, html) {
  const dir = join(DIST, 'herramientas', 'enlaces');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

export { renderLanding, renderProduct, renderProximamente, renderGracias, renderLegal, render404, writePage, write404, writeHerramienta };
// ─── RENDER: HERRAMIENTA DE ENLACES (página interna) ─────────────────
function renderHerramienta(lang) {
  const pathname = '/herramientas/enlaces/';
  const canonical = canonicalUrl(lang, pathname);
  const hreflang = hreflangLinks(pathname, lang);
  const header = renderHeader(lang, `/${lang}${pathname}`);
  const footer = renderFooter(lang);
  const main = `<div class="tool-page">${renderHerramientaEnlaces(lang)}</div>`;
  const scripts = `<script>document.documentElement.lang = "${lang}";</script>`;
  return baseTemplate({
    lang, title: `${esc(textos.herramientaEnlaces.titulo[lang])} — ${seo.title}`, description: '', canonical, hreflang,
    htmlLang: lang, bodyClass: 'page-tool', header, main, footer, scripts, noindex: true
  });
}

// ─── GENERAR TODAS LAS PÁGINAS ───────────────────────────────────────
function generateAll() {
  console.log('🚀 Generando sitio Engrana Productos...');

  // 1. Copia assets y funciones
  copyAssets();
  copyFunctions();

  // 2. Por cada idioma
  for (const lang of LANG_CODES) {
    console.log(`\n🌐 Idioma: ${lang}`);

    // Portada
    writePage(lang, '/', renderLanding(lang));
    console.log(`  ✅ Portada`);

    // 3 productos
    for (const prod of productos) {
      writePage(lang, `/${prod.slug[lang]}/`, renderProduct(prod, lang));
      console.log(`  ✅ Producto: ${prod.id} (${prod.slug[lang]})`);
    }

    // Próximamente
    writePage(lang, '/proximamente/', renderProximamente(lang));
    console.log(`  ✅ Próximamente`);

    // Gracias (genérica, alta, llamada) — la genérica sirve de fallback
    writePage(lang, '/gracias/', renderGracias(lang, {}));
    // Las variantes con query las resuelve Netlify por redirect o JS; generamos base.

    // Legales (4)
    writePage(lang, '/legal/aviso-legal/', renderLegal(lang, 'avisoLegal'));
    writePage(lang, '/legal/privacidad/', renderLegal(lang, 'privacidad'));
    writePage(lang, '/legal/cookies/', renderLegal(lang, 'cookies'));
    writePage(lang, '/legal/condiciones/', renderLegal(lang, 'condiciones'));
    console.log(`  ✅ Legales (4)`);

    // 404
    write404(lang, render404(lang));
    console.log(`  ✅ 404`);

    // Herramienta interna (solo en es, pero generamos en todos por si se accede directo)
    writeHerramienta(lang, renderHerramienta(lang));
    console.log(`  ✅ Herramienta enlaces`);
  }

  // 3. _redirects para Netlify (SPA fallback no necesario, pero útil para formularios y herramientas)
  const redirects = `
# Formularios Netlify → gracias
/${DEFAULT_LANG}/gracias/ /${DEFAULT_LANG}/gracias/ 200
/en/gracias/ /en/gracias/ 200
/de/gracias/ /de/gracias/ 200

# Herramienta interna
/herramientas/enlaces/ /herramientas/enlaces/ 200

# Redirección raíz a idioma por defecto (Netlify la hace con headers, pero por si acaso)
/ /${DEFAULT_LANG}/ 302
`.trim();
  writeFileSync(join(DIST, '_redirects'), redirects);
  console.log('\n✅ _redirects escrito');

  // 4. netlify.toml ya está en raíz de productos/ (no se copia a dist)

  console.log('\n🎉 Build completado en', DIST);
  console.log(`📄 Páginas generadas: ${LANG_CODES.length} idiomas × ${1 + productos.length + 1 + 1 + 4 + 1} = ${LANG_CODES.length * (productos.length + 8)} + herramienta`);
}

// ─── EJECUCIÓN ───────────────────────────────────────────────────────
try {
  generateAll();
  process.exit(0);
} catch (err) {
  console.error('❌ Error en build:', err);
  process.exit(1);
}
