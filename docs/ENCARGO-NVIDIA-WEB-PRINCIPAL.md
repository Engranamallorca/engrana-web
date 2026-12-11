# Para NVIDIA — Web principal engrana-mallorca.com: enlazar la web de productos y actualizarla con todo lo nuevo

> Contexto: hasta ahora has construido la **web de productos** (`productos.engrana-mallorca.com`). Ya está **lanzada y funcionando en real**. Este encargo es sobre **otra web**: la principal de Engrana, `www.engrana-mallorca.com`. Tiene su propio código (carpeta `web/`), que no has visto todavía; abajo, en el anexo, tienes las partes que vas a tocar.

---

## 0. La regla más importante: que parezca real, no hecho por IA

Jaume quiere que quede **increíble, pero creíble**. Una web que parezca escrita por una persona de Muro que conoce a sus clientes, no un folleto generado. Por tanto:

- **Nada de frases de relleno** del tipo «revoluciona tu negocio», «soluciones innovadoras», «lleva tu empresa al siguiente nivel», «potencia», «transforma», «el futuro es hoy», «impulsado por IA». Si una frase sirve igual para cualquier empresa del mundo, sobra.
- **Concreto y local**: situaciones reales de Mallorca (el huésped alemán que escribe a las 23 h, la finca que pierde la boda porque el PDF no se entiende, el ciclista que pide 80 km con buen café). Frases cortas, tono cercano y directo, de tú en castellano, como ya está la web.
- **Cero cifras inventadas, cero testimonios, cero logos de clientes que no existen.** Los productos son nuevos y **no tienen clientes todavía**: se dice así, con naturalidad (la web de productos ya lo hace: «Son productos nuevos: todavía no tienen clientes. Por eso existe el precio piloto…»).
- **Sin emojis, sin degradados chillones, sin iconos genéricos de «IA»** (cerebros, robots, chispas ✨). Usa el sistema de diseño que ya existe (`web/assets/css/site.css`: verde oscuro, crema, dorado; titulares con `*palabra*` en cursiva) y los componentes que ya hay (secciones `section`, `paper`, `dark`, tarjetas de proyecto, botones `btn-gold` / `btn-line-dark`). **No inventes un estilo nuevo**: lo nuevo tiene que parecer que siempre estuvo ahí.
- Mejor **poco y bien** que mucho: si dudas entre añadir un bloque o no, no lo añadas.

---

## 1. Qué es lo nuevo (todo el contexto)

### 1.1 La web de productos, ya publicada
- URL: `https://productos.engrana-mallorca.com/` → redirige a `/es/`, `/en/` o `/de/` según el navegador.
- 3 productos, cada uno con vídeo, **demo interactiva sin registro**, qué incluye, cómo funciona, precio y FAQ:

| id | Nombre (es) | Ruta es / en / de | Piloto (6 primeras cuotas, 3 primeros clientes) | Normal |
|---|---|---|---|---|
| concierge | Concierge de WhatsApp para alojamientos | `/es/concierge/` · `/en/concierge/` · `/de/concierge/` | 450 € puesta en marcha + 60 €/mes | 900 € + 120 €/mes |
| simulador | Simulador de presupuesto de boda | `/es/simulador/` · `/en/wedding-calculator/` · `/de/hochzeits-rechner/` | 600 € + 50 €/mes | 1.200 € + 100 €/mes |
| rutas | Rutas ciclistas para hoteles | `/es/rutas/` · `/en/cycling-routes/` · `/de/fahrradrouten/` | 0 € + 75 €/mes | 0 € + 150 €/mes |

(Precios sin IVA, +21 %.) Hay además una página `/es/proximamente/` con productos en preparación y lista de espera.
- Titular de su portada: «Herramientas con IA hechas en Mallorca para negocios de Mallorca» (en: «AI tools made in Mallorca for Mallorca businesses»; de: «KI-Tools gemacht in Mallorca für Mallorcas Unternehmen»).
- Ganchos de cada producto (úsalos o resúmelos, son buenos):
  - Concierge: «Tu huésped te escribe a las 23 h en alemán: «¿Dónde compramos pan sin gluten?», «Taxi al aeropuerto a las 5». Tú duermes. La recepción está cerrada.»
  - Simulador: «Parejas internacionales piden presupuesto a 10 fincas. Reciben PDFs genéricos, no entienden qué incluye cada euro, y dejan de responder.»
  - Rutas: «Ciclistas alemanes y británicos preguntan en recepción por una ruta de 80 km, 1.000 m de desnivel, buen café y poco tráfico. Recepción imprime un PDF genérico.»

### 1.2 Datos que ya están confirmados
- Titular: **Jaume Moranta** (marca comercial Engrana). **NIF: 46394542T.** **Domicilio: Avinguda Santa Margalida, 47, 07440 Muro (Illes Balears).**
- WhatsApp de contacto: **+34 662 358 770** (`https://wa.me/34662358770`).
- Correo: info@engrana-mallorca.com.

### 1.3 El post / artículo del diario
Jaume quiere añadir **«lo del post del diario, que ayuda mucho»**. **El enlace y el texto exacto te los pasará él** (ver «Lo que falta» al final). Prepara el bloque para recibirlo, pero **no inventes el medio, el titular, la fecha ni citas**: deja los campos como datos en `pages.mjs` (medio, titular, fecha, enlace, frase breve) y que el bloque no se muestre si están vacíos.

---

## 2. LA PRIMERA ORDEN: enlazar la web de productos desde la web principal

1. **Menú principal** (`header()` en `web/build.mjs`): añadir «Productos» / «Products» / «Produkte», justo después de «Proyectos», que enlace a `https://productos.engrana-mallorca.com/${lang}/` (mismo idioma que la página actual).
2. **Pie** (`footer()`): el mismo enlace en la columna «Empresa», después de «Proyectos».
3. El texto va en `UI[lang].nav.products` dentro de `web/content/site.mjs`, en los 3 idiomas.

⚠️ **Problema medido, que tienes que resolver:** ya se probó a añadir ese enlace tal cual y **en español, entre 1081 px y ~1140 px de ancho, el botón dorado «Diagnóstico gratuito» se sale de la pantalla** (queda cortado 54 px a 1081 px y 16 px a 1120 px; antes del cambio sobraban 35 px). En inglés y alemán cabe. El menú pasa a modo móvil por debajo de `max-width: 1080px` (ver anexo). Elige la solución más limpia y dila: por ejemplo, subir ese punto de corte a ~1180 px en `site.css`, o reducir algo el espacio entre elementos del menú. **No** acortes «Lo que está cambiando» ni quites elementos del menú.

---

## 3. Todo lo nuevo que tiene lógica

### 3.1 Bloque «Productos» en la portada (`pageHome` + `HOME` en `pages.mjs`)
- Nuevo bloque **entre «Soluciones» y «Proyectos reales»**, en los 3 idiomas, con datos en `HOME[lang].products` (no textos escritos dentro de `build.mjs`).
- Contenido: eyebrow, título con `*palabra*` en cursiva, un párrafo corto y **3 tarjetas**, una por producto: sector, nombre, el problema en una frase (los ganchos de arriba, acortados), «desde X €/mes» con el precio piloto y un enlace «Probar la demo» a la página del producto en ese idioma.
- Una línea honesta debajo: que son productos nuevos, el precio piloto −50 % para los 3 primeros de cada uno y por qué (a cambio de opinión mensual). Sin «¡Plazas limitadas!» ni cuentas atrás.
- Botón «Ver los 3 productos» → `https://productos.engrana-mallorca.com/${lang}/`.
- Diferencia clara con «Soluciones»: las soluciones son **trabajos a medida**; los productos son **herramientas ya hechas, con precio cerrado y demo**. Que se entienda en una frase.
- Reutiliza estilos existentes (por ejemplo la retícula de `projects-home` / tarjetas). Si necesitas CSS nuevo, que sea poco y con los tokens de `:root`.

### 3.2 Política de privacidad de la web principal (`web/content/legal.mjs`)
Ahora mismo la web publicada muestra **`[PENDIENTE]`** en titular, NIF y domicilio, en los 3 idiomas. Rellénalos con los datos del punto 1.2 y quita las marcas `<mark>`. También hay un `[PENDIENTE: plazo concreto]` en «Cuánto tiempo los guardamos»: usa el mismo criterio que la web de productos, es decir, **formularios: hasta resolver la solicitud y como máximo 2 años**. Busca y resuelve **todas** las marcas PENDIENTE/PENDING de `legal.mjs` en los 3 idiomas y enumera cuáles eran. Si el texto `pending` ya no se usa, elimínalo. No cambies el resto de la política.

### 3.3 WhatsApp
- En la página de **Contacto**, junto al correo (bloque `facts`), añade WhatsApp con enlace `wa.me` y un texto prellenado corto en el idioma de la página.
- En el **pie**, columna Contacto, también.
- Nada de botones flotantes.

### 3.4 Bloque del artículo del diario (ver 1.2 y «Lo que falta»)
- Ubicación propuesta: en la portada, dentro o justo después de «Sobre Engrana», o en la página «Sobre Engrana». Elige la que tenga más sentido y explícalo en una línea.
- Formato sobrio: nombre del medio, titular del artículo, fecha y enlace «Leer el artículo» (con `rel="noopener"` y `target="_blank"`). Sin logotipo del periódico si no tenemos permiso; basta con el nombre en texto.
- Si los datos están vacíos, el bloque **no se pinta**.

### 3.5 Datos estructurados
En `orgLd()` (JSON-LD `ProfessionalService`), si encaja, añade `sameAs` con la URL de la web de productos. Nada más: no inventes valoraciones, horarios ni dirección distinta.

---

## 4. Reglas técnicas (las mismas de siempre)

- Todo lo que venga de datos y vaya a HTML pasa por `esc()`, salvo los campos que ya se pintan con `em()` (titulares con `*palabra*`).
- Textos **siempre en los 3 idiomas**, dentro de `web/content/*.mjs`.
- **Cookies:** la web principal solo carga Google Ads tras aceptar cookies. No añadas nada que cargue de terceros sin consentimiento (nada de incrustar el artículo, ni fuentes, ni iframes).
- Tiene que seguir pasando `npm run qa`: sin enlaces rotos, sin desbordamiento en móvil, un solo `h1` por página, `alt` en imágenes, `hreflang` correcto.
- **Cada función declarada una sola vez.** Antes de entregar, comprueba que todo pasa `node --check`. En dos entregas anteriores venían funciones duplicadas y no arrancaba.
- No toques `netlify/functions/`, los formularios, el diagnóstico ni nada que no esté en este encargo.

---

## 5. Formato de entrega

1. **Una propuesta breve primero** (máx. 15 líneas): dónde va cada bloque, cómo resuelves el ancho del menú y dónde pones el artículo. **Espera el «ok» de Jaume** antes del código.
2. Después, el código:
   - Funciones COMPLETAS que cambies de `web/build.mjs` (`header`, `footer`, `pageHome`, `pageContact`, `orgLd`… solo las que toques).
   - Los bloques completos que cambies de `web/content/site.mjs`, `pages.mjs` y `legal.mjs`, en los 3 idiomas.
   - El CSS nuevo o modificado, indicando dónde va.
3. Nada más: no reescribas archivos enteros ni funciones que no cambies.

---

## Lo que falta (lo aporta Jaume)

- **Artículo del diario:** nombre del medio, titular, fecha, enlace y, si quiere, una frase breve sobre qué cuenta. → *Jaume lo pegará aquí.*

---

## ANEXO — Código actual de la web principal que vas a tocar

### `web/build.mjs` — `header()`
```javascript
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
```

### `web/build.mjs` — `footer()`
```javascript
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
        <li><a href="${route('changing', lang)}">${esc(u.nav.changing)}</a></li>
        <li><a href="${route('about', lang)}">${esc(u.nav.about)}</a></li>
        <li><a href="${route('blog', lang)}">${esc(u.nav.blog)}</a></li>
        <li><a href="${route('diagnostic', lang)}">${esc(u.cta)}</a></li></ul></nav>
      <div class="foot-col"><h2>${esc(f.contact)}</h2><ul>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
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
```

### `web/build.mjs` — `pageHome()`
```javascript
function pageHome(lang) {
  const h = HOME[lang];
  const u = UI[lang];
  const N = h.connect.nodes;
  // Diagrama de conexión: nodos alrededor de un registro común (SVG accesible)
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

<section class="section projects-home" aria-labelledby="pr-t">
  <div class="wrap">
    <div class="sec-head sec-head-row reveal"><div><p class="eyebrow">${esc(h.projects.eyebrow)}</p><h2 id="pr-t" class="h1">${em(h.projects.title)}</h2><p class="lead">${esc(h.projects.text)}</p></div>${btn(route('projects', lang), h.projects.all, 'btn btn-line-dark')}</div>
    <div class="pgrid">${PROJECTS.map((p) => projectCard(p, lang)).join('')}</div>
  </div>
</section>

<section class="section dark changing-home" aria-labelledby="ch-t">
  <div class="wrap">
    <div class="sec-head sec-head-row reveal"><div><p class="eyebrow">${esc(h.changing.eyebrow)}</p><h2 id="ch-t" class="h1">${em(h.changing.title)}</h2><p class="lead">${esc(h.changing.text)}</p></div>${btn(route('changing', lang), h.changing.all, 'btn btn-line')}</div>
    <div class="egrid">${EPISODES.map((e) => episodeCard(e, lang)).join('')}</div>
  </div>
</section>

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
```

### `web/build.mjs` — `pageContact()`
```javascript
function pageContact(lang) {
  const t = PAGES.contact[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.contact, route('contact', lang)]] });
  const body = `${ph.html}
<section class="section tight"><div class="wrap contact-in">
  <form class="form" name="diagnostico" method="POST" action="${route('thanks', lang)}" data-netlify="true" netlify-honeypot="empresa-web" data-form ${formMessagesAttr(lang)}>
    ${contactFields(lang, { tipo: 'contacto', idPrefix: 'c' })}
    <div class="field field-full form-foot"><button class="btn btn-gold" type="submit"><span>${esc(u.form.send)}</span>${ARROW}</button><p class="form-status" role="status" data-form-status></p></div>
  </form>
  <aside class="contact-aside">
    <dl class="facts"><div><dt>${esc(t.emailLabel)}</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>${esc(t.whereLabel)}</dt><dd>${esc(u.footer.where)}</dd></div><div><dt>${esc(t.responseLabel)}</dt><dd>${esc(u.footer.response)}</dd></div></dl>
    <div class="aside-card"><h2 class="h3">${esc(t.altTitle)}</h2><p>${esc(t.altText)}</p>${btn(route('diagnostic', lang), u.cta, 'btn btn-gold btn-sm')}</div>
  </aside>
</div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'ContactPage', name: plain(t.h1), url: abs(route('contact', lang)) };
  return layout({ lang, key: 'contact', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld, ld] });
}
```

### `web/build.mjs` — `orgLd()`
```javascript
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
  };
}
```

### `web/content/site.mjs` — textos de interfaz (es; en y de tienen la misma forma)
```javascript
  es: {
    skip: 'Saltar al contenido', menu: 'Menú', close: 'Cerrar', home: 'Inicio',
    nav: { solutions: 'Soluciones', projects: 'Proyectos', changing: 'Lo que está cambiando', about: 'Sobre Engrana', contact: 'Contacto', blog: 'Blog' },
    cta: 'Diagnóstico gratuito', allSolutions: 'Ver todas las soluciones', langLabel: 'Idioma',
    tagline: 'Tecnología aplicada · Mallorca · España',
    footer: {
      claim: 'Ingeniería digital para empresas que quieren trabajar mejor.',
      solutions: 'Soluciones', company: 'Empresa', contact: 'Contacto',
      where: 'Muro, Mallorca · y a distancia', response: 'Respuesta en menos de 48 horas',
      privacy: 'Privacidad y cookies', cookies: 'Configurar cookies', rights: 'Todos los derechos reservados.',
    },
    breadcrumb: 'Ruta de navegación', readMore: 'Leer más', viewProject: 'Ver el proyecto', viewEpisode: 'Ver el episodio',
```

### `web/content/pages.mjs` — `HOME.es` (en y de tienen la misma forma)
```javascript
export const HOME = {
  es: {
    seoTitle: 'Engrana · Automatización, CRM e IA para empresas en Mallorca',
    meta: 'Diseñamos automatizaciones, sistemas comerciales e inteligencia artificial para que las empresas trabajen con más orden, control y tiempo. Desde Muro, Mallorca.',
    hero: {
      h1: 'Tu empresa no necesita trabajar más. Necesita que todo *funcione mejor*.',
      text: 'Diseñamos automatizaciones, sistemas comerciales e inteligencia artificial para que las empresas trabajen con más orden, control y tiempo.',
      cta1: 'Descubrir qué podemos mejorar', cta2: 'Ver proyectos reales',
    },
    problem: {
      eyebrow: 'El punto de partida',
      title: 'Tu empresa ha cambiado. Sus procesos *no siempre*.',
      text: 'Cada vez más pedidos, más canales y más clientes. Y la misma forma de organizarse que funcionaba hace diez años. Si te reconoces en tres o más de estas situaciones, hay margen de mejora.',
      items: [
        ['Pedidos que llegan por WhatsApp', 'Mezclados con audios, fotos y mensajes personales, y copiados a mano después.'],
        ['Presupuestos que se preparan a mano', 'Precios copiados de una tarifa, revisados y enviados uno a uno.'],
        ['Información repartida en Excel', 'Varias hojas, varias versiones y ninguna del todo al día.'],
        ['Correos que quedan sin responder', 'Una bandeja compartida en la que nadie sabe quién contesta qué.'],
        ['Clientes que necesitan seguimiento', 'Ofertas enviadas que se enfrían porque nadie vuelve a llamar.'],
        ['Procesos que dependen de que alguien se acuerde', 'Y que fallan cuando esa persona está de vacaciones.'],
      ],
      captions: ['La oficina sostiene el día a día.', 'Datos que se copian de un sitio a otro.'],
    },
    connect: {
      eyebrow: 'La transformación',
      title: 'Conectamos lo que hoy *trabaja por separado*.',
      text: 'No se trata de añadir otra herramienta. Se trata de que las que ya tenéis se pasen la información entre sí, para que nadie tenga que hacer de puente.',
      center: 'Registro común', nodes: ['Correo', 'WhatsApp', 'Excel', 'CRM', 'Presupuestos', 'Pedidos', 'Comerciales'],
      steps: [
        ['Capturar', 'Lo que entra por cualquier canal queda registrado una sola vez, con su cliente y su estado.'],
        ['Conectar', 'Cada herramienta recibe los datos que necesita: el presupuesto, el pedido, la ficha del cliente.'],
        ['Actuar', 'Avisos y tareas cuando toca, para la persona que corresponde. Las decisiones siguen siendo vuestras.'],
      ],
    },
    solutions: { eyebrow: 'Soluciones', title: 'Cinco especialidades. Un mismo objetivo: *que todo funcione*.', problemLabel: 'Resuelve', examplesLabel: 'Ejemplos' },
    projects: { eyebrow: 'Proyectos reales', title: 'Tecnología que ya está trabajando en *empresas reales*.', text: 'Sin métricas infladas ni testimonios de catálogo: lo que está en uso, lo que está en desarrollo y lo que está previsto.', all: 'Ver todos los proyectos' },
    changing: { eyebrow: 'Lo que está cambiando', title: 'La tecnología está cambiando *las reglas*.', text: 'Ideas, descubrimientos y aplicaciones reales que están transformando las empresas. Documentales breves, con fuentes.', all: 'Ver todos los episodios' },
    about: {
      eyebrow: 'Sobre Engrana', title: 'Tecnología con los *pies en el suelo*.',
      text: 'Engrana nace en Muro, en el Pla de Mallorca, del trabajo comercial entre empresas y de conocer desde dentro un negocio familiar de distribución. No vendemos tecnología por venderla: buscamos que cada empresa trabaje mejor.',
      principles: [['Cercanía', 'Vamos a tu empresa y hablamos claro.'], ['Capacidad técnica', 'Desarrollamos nuestras propias herramientas.'], ['Conocimiento comercial', 'Venimos de vender, no solo de programar.'], ['A medida', 'Con vuestras fases y vuestro vocabulario.'], ['Trato directo', 'Hablas con quien lo construye.'], ['Acompañamiento', 'Nos quedamos cerca cuando ya funciona.']],
      cta: 'Conocer Engrana',
    },
    process: {
      eyebrow: 'Cómo trabajamos', title: 'Primero entendemos. *Después construimos.*',
      steps: [
        ['Nos conocemos', 'Nos cuentas a qué se dedica tu empresa y qué te gustaría mejorar, en persona, por videollamada o por correo.'],
        ['Analizamos los procesos', 'Vemos por dónde entra el trabajo, quién lo toca, qué se copia a mano y dónde se pierde información.'],
        ['Diseñamos y demostramos', 'Te enseñamos la solución funcionando con datos de ejemplo antes de conectarla, con alcance y precio cerrados.'],
        ['Implementamos y acompañamos', 'La ponemos en marcha por fases, formamos al equipo y ajustamos con el uso real.'],
      ],
    },
    diag: {
      eyebrow: 'Diagnóstico gratuito', title: '¿Y si tu empresa pudiera *funcionar mejor*?',
      text: 'Cuéntanos cómo trabajáis y descubramos qué procesos podrían mejorarse. En unos minutos tendrás una primera estimación orientativa, sin dar tus datos.',
      cta: 'Analizar mi empresa', points: ['Unos 4 minutos', 'Resultado al momento', 'Sin registro previo'],
    },
    closing: { title: 'Cada empresa tiene una forma *mejor de funcionar*.', cta: 'Hablemos', alt: 'o empieza por el diagnóstico gratuito' },
  },
```

### `web/content/legal.mjs` — inicio (es)
```javascript
// =====================================================================
// Privacidad y cookies. Los datos marcados como PENDIENTE debe completarlos
// Engrana antes de publicar (titular, NIF, domicilio). No se inventan.
// =====================================================================

export const LEGAL = {
  es: {
    seoTitle: 'Privacidad y cookies', meta: 'Cómo trata Engrana los datos personales que recibe a través de esta web y qué cookies utiliza.',
    h1: 'Privacidad y cookies', updated: 'Última actualización: 1 de diciembre de 2026',
    pending: 'Dato pendiente de completar por Engrana antes de publicar',
    sections: [
      ['Responsable', ['Titular: <mark>[PENDIENTE: nombre o razón social]</mark> («Engrana»).', 'NIF: <mark>[PENDIENTE]</mark>. Domicilio: <mark>[PENDIENTE]</mark>, Muro (Mallorca, Illes Balears).', 'Contacto: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['Qué datos tratamos y para qué', ['Los que nos envías en los formularios de contacto y de diagnóstico: nombre, empresa, correo, teléfono (opcional), sector, mensaje y, si pides el informe, las respuestas y el resultado del diagnóstico.', 'Los usamos únicamente para responder a tu solicitud y, si lo pides, preparar el informe o una propuesta. No los usamos para enviar publicidad ni los cedemos a terceros.', 'El cálculo del diagnóstico se hace en tu navegador: si no pides el informe, tus respuestas no se envían a ningún sitio.']],
      ['Base legal', ['Tu consentimiento al enviar el formulario y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).']],
      ['Quién nos ayuda a tratarlos', ['Netlify, Inc. aloja la web y recibe los formularios (Netlify Forms). Es un proveedor de Estados Unidos que ofrece cláusulas contractuales tipo de la Comisión Europea.', 'El correo de respuesta se gestiona con nuestro proveedor de correo profesional. <mark>[PENDIENTE: confirmar proveedor y garantías]</mark>']],
      ['Cuánto tiempo los guardamos', ['Mientras dure la relación o la conversación y, después, el tiempo necesario para atender posibles responsabilidades. <mark>[PENDIENTE: plazo concreto]</mark>']],
      ['Tus derechos', ['Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@engrana-mallorca.com. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).']],
      ['Cookies', ['Sin tu permiso solo usamos lo imprescindible para que la web funcione y para recordar tu elección sobre cookies (almacenamiento local del navegador).', 'Si aceptas, cargamos la etiqueta de Google (Google Ads) para medir qué campañas traen visitas y solicitudes. Puedes cambiar tu elección en cualquier momento con el enlace «Configurar cookies» del pie de página.', 'Los vídeos de esta web se sirven desde nuestro propio alojamiento: no cargan YouTube ni otros reproductores externos.']],
    ],
  },
```

### `web/assets/css/site.css` — punto de corte del menú
```css
@media (max-width: 1080px) {
```
