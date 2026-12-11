# CORRECCIONES — WEB PRINCIPAL (entregas 1 a 4)

He revisado las 4 entregas contra el código actual (la versión con las capturas nuevas de INOX-BRICO y Taxi 25). La dirección es buena, pero tal cual **no compila** y varios enlaces darían 404. Abajo, todo lo que hay que cambiar, agrupado por archivo.

**Formato de entrega que necesito:** funciones COMPLETAS y bloques de datos COMPLETOS, listos para sustituir. Nada de `// ...existing code...`: con fragmentos así no se puede colocar sin adivinar. Si una función no cambia, no la mandes.

---

## A. `web/content/site.mjs`

1. `SITE`: añade `whatsapp: '34662358770'` (si no lo añadiste ya) y úsalo en todos los sitios. **No escribas el número a mano** en `build.mjs`.
2. `UI[lang].nav.products`: «Productos» / «Products» / «Produkte».
3. Quita los `whatsappLabel` que pusiste en `UI[lang].form` y `UI[lang].contact`. No se usan: `pageContact` lee de `PAGES.contact` (ver B).
4. Añade en `UI[lang]` estos textos para la prensa y los productos (y úsalos en vez de escribirlos dentro de `build.mjs`):
   - `pressEyebrow`: «En los medios» / «In the press» / «In den Medien»
   - `pressType`: «Reportaje» / «Feature» / «Reportage»
   - `pressRead`: «Leer el reportaje» / «Read the feature» / «Reportage lesen»
   - `pressLangNote`: «» / « (article in Spanish)» / « (Artikel auf Spanisch)»
   - `tryDemo`: «Probar la demo» / «Try the demo» / «Demo testen»
   - `vat`: «+ IVA» / «+ VAT» / «+ MwSt.»
   - `allProducts`: «Ver todos los productos» / «See all products» / «Alle Produkte ansehen»

## B. `web/content/pages.mjs`

1. `HOME[lang].products`: cada tarjeta necesita su **dirección explícita**. No la construyas a partir del nombre. Añade `slug` a cada producto, con estos valores exactos:

   | Producto | es | en | de |
   |---|---|---|---|
   | Concierge | `concierge` | `concierge` | `concierge` |
   | Simulador de boda | `simulador` | `wedding-calculator` | `hochzeits-rechner` |
   | Rutas en bici | `rutas` | `cycling-routes` | `fahrradrouten` |

   La URL final es `https://productos.engrana-mallorca.com/${lang}/${slug}/`.
2. **Alemán: la web trata de «Sie»**. Las tarjetas DE usan «Dein Gast…», «Du schläfst»… Pásalas todas a «Sie» («Ihr Gast…», «Sie schlafen…»).
3. `PAGES.contact[lang]`: añade
   - `whatsappLabel`: «WhatsApp» (igual en los 3 idiomas)
   - `whatsappText`: «Hola, os escribo desde la web de Engrana.» / «Hello, I'm writing from the Engrana website.» / «Hallo, ich schreibe Ihnen über die Engrana-Website.»
4. `PRESS`: deja la fecha solo en formato ISO (`fecha: '2026-12-11'`). El texto de la fecha lo genera el código (ver C.5).

## C. `web/build.mjs`

1. **Import:** añade `PRESS` → `import { HOME, PAGES, IDEAS, PRESS } from './content/pages.mjs';`. Sin esto no compila.
2. **`footer`:** `n.products` no existe en esa función (ReferenceError, rompe toda la generación). Usa `u.nav.products`. El enlace a productos va **detrás de Proyectos**.
3. **`header`:** «Productos» va **detrás de Proyectos**, no delante (es lo que propusiste y lo que hace el pie). No toques nada más de la cabecera.
4. **`pageHome`, bloque de productos:**
   - URL de cada tarjeta con `slug` (B.1); texto del enlace `u.tryDemo`, no `u.viewProject`.
   - Precio: `+ IVA` sale de `u.vat`.
   - El botón final está entre comillas simples, `'https://productos.engrana-mallorca.com/${lang}/'`, y por eso `${lang}` sale literal. Usa la variable `productsUrl` que ya defines (ahora no se usa) y el texto `u.allProducts`.
   - Todo lo que entra en el HTML, por `esc()`.
5. **Prensa: UNA sola función a nivel de módulo**, `pressCard(lang)`, que usen tanto `pageHome` como `pageAbout`. Ahora mismo está copiada dos veces y la de la entrega 4 se declara dentro de `pageAbout` con variables que no usa. Requisitos:
   - Fecha formateada con `new Intl.DateTimeFormat({es:'es-ES',en:'en-GB',de:'de-DE'}[lang], { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(press.fecha + 'T00:00:00Z'))`. Nada de fechas escritas a mano.
   - `<time datetime="${esc(press.fecha)}">`.
   - Textos desde `u.pressType`, `u.pressRead`, `u.pressLangNote` (en alemán debe salir «(Artikel auf Spanisch)», nunca en inglés).
   - `href="${esc(press.url)}"`, con `target="_blank" rel="noopener"`.
   - Titular con `esc()`, no `em()`.
   - Flecha con el `${ARROW}` que ya usa la web, no el carácter «→».
6. **`pageContact`:**
   - El dato WhatsApp debe mostrar el **número**: `+34 662 358 770`, no la palabra «WhatsApp».
   - Enlace: `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`, pasado por `esc()` en el atributo, con `target="_blank" rel="noopener"`.
   - El resto de la función, igual que el original.
7. **`projectCard` y `pageProject` (capturas):**
   - Para saber si una imagen es captura usa `MEDIA[nombre].kind === 'captura'`, no los nombres escritos a mano.
   - Una sola función `shot(nombre, alt, opciones)` que devuelva el marco; úsala en la ficha y en la galería (ahora está copiada dos veces).
   - **Quita la etiqueta «Captura real»** de la ficha (además está en español en los 3 idiomas).
   - **Recupera la nota de cada proyecto:** `<p class="note">${esc(t.note)}</p>`, como estaba. Esas notas ya existen en los 3 idiomas y ya dicen lo de los datos difuminados. La de Gaspar Picó («Proyecto en curso: no mostramos capturas…») se perdía con tu versión. **No** pongas la frase en español escrita a mano.

## D. `web/assets/css/site.css`

1. **Menú a 1180 px:** cambia `1080px` por `1180px` en el bloque que **ya existe** (línea 168). No añadas un bloque nuevo al final. Tu bloque es idéntico al original salvo el número, así que basta con cambiar el número.
2. **Marco de las capturas, más sobrio:**
   - Una barra fina arriba (unos 26 px, fondo `var(--green-950)`) con tres puntos **grises** (`rgba(255,255,255,.25)`). Nada de rojo, amarillo y verde de Mac: parece una maqueta de plantilla.
   - La captura va **debajo** de la barra, sin que los puntos la tapen.
   - En la galería, la captura **entera** (`aspect-ratio: auto`, sin `object-fit: cover`), porque son más anchas que 16/10 y se recortaban.
   - En la ficha (`.pcard-media`), el marco con `height: 100%` para llenar el recuadro.
3. **Quita `.pcard-media .badge { right… left:auto }`:** movía la etiqueta de estado en todas las fichas.
4. **Quita los duplicados:**
   - el segundo bloque `.pgrid-3`;
   - `.note`, que ya existe igual;
   - `.products-home .pcard-meta`, `.products-home .pcard-body h3`, `.products-home .pcard-body p` y `.products-home .pcard-body .more`, que repiten reglas que ya existen.
5. Quita la clase `.app-frame-badge` (ya no hay etiqueta).

## E. `web/assets/js/site.js` (no lo habías tocado y hace falta)

Línea 11: `w.matchMedia('(min-width: 1081px)')` → `'(min-width: 1181px)'`. Si no, entre 1081 y 1180 px el menú se ve en modo móvil pero se comporta como escritorio.

## F. `web/content/legal.mjs`

Solo cambian las frases que tenían PENDIENTE. Además:
1. En alemán, la frase del vídeo debe decir «eigenen Hosting», no «propio Hosting».
2. Fecha de actualización: `11 de diciembre de 2026` (y su equivalente en EN y DE), no el 1 de diciembre.

## G. Lo que NO hay que tocar

- Nada de la web de productos (`productos/`). El aviso de tu checklist sobre `hashRef`, `validateRef`, `sanitize` y `seguro` es de esa web, no de esta.
- El resto de funciones de `build.mjs` (`pageAbout` solo cambia para añadir `${pressCard(lang)}`).

## Orden de entrega

1. `site.mjs` y `pages.mjs`: solo los bloques nuevos o cambiados, completos.
2. `build.mjs`: `header`, `footer`, `pressCard`, `shot`, `pageHome`, `projectCard`, `pageProject`, `pageContact` y `pageAbout`, completas, y la línea del import.
3. CSS: solo las reglas nuevas, más la indicación de qué número cambiar.
4. `site.js`: la línea.
5. `legal.mjs`: las frases DE y las tres fechas.

Primero una lista de 10 líneas confirmando que has entendido cada punto; después el código.

fin
