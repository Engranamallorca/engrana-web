# CORRECCIONES — WEB PRINCIPAL, RONDA 2 (entregas 1/5 a 5/5)

He comparado campo a campo y línea a línea las 5 entregas con el código actual. Muchas cosas ya están bien. Quedan los puntos de abajo. **Varios se repiten de la ronda anterior**, sobre todo la nota de los proyectos (C.1) y el CSS duplicado (D): por favor, revisa cada punto contra tu código antes de entregar.

**Ya están bien. No los vuelvas a mandar:**
- `site.mjs`
- `header`
- `footer` (salvo D.0)
- `pageContact` (salvo C.4)
- `pageAbout`
- `site.js`
- `legal.mjs` (salvo B.3)

Entrega solo lo que cambia, con funciones COMPLETAS.

---

## A. `web/content/pages.mjs`

1. **No toques textos que ya existían.** Cambiaste sin que se pidiera:
   - **Apóstrofo tipográfico:** cambiaste ’ por ' en 9 textos. Hay que dejar ’ en:
     - `HOME.en.diag.text` («let’s»);
     - `HOME.en.closing.cta` («Let’s talk»);
     - `PAGES.changing.en.meta` («Engrana’s»);
     - `PAGES.about.en.founder.text` («Mallorca’s»);
     - `PAGES.about.{es,en,de}.local.items[0][0]` («Venim a veure’t»);
     - `PAGES.contact.en.seoTitle` y `PAGES.contact.en.h1` («let’s» / «Let’s»).
   - **Frase alemana:** `HOME.de.connect.steps[1][1]` debe volver a ser exactamente «Jedes Werkzeug erhält die Daten, die es braucht: Angebot, Auftrag, Kundendatensatz.»
2. **Textos nuevos:**
   - Usa también el apóstrofo ’: «You’re», «don’t», «I’m», «gibt’s».
   - En alemán, comillas „…“, no «…».
3. `HOME.de.products.pilotNote`: «… y 150 €/Monat» → «… und 150 €/Monat».
4. **Frases a mejorar:**

   | Ahora | Debe decir |
   |---|---|
   | «and ghost you» | «and stop replying» |
   | «German/UK cyclists» | «German and British cyclists» |
   | «Deutsche/UK-Radfahrer» | «Radfahrer aus Deutschland und Großbritannien» |

5. **Precios con el mismo formato en las tres tarjetas** (el IVA lo añade `u.vat`):
   - ES: «450 € puesta en marcha + 60 €/mes» · «600 € puesta en marcha + 50 €/mes» · «75 €/mes, sin puesta en marcha»
   - EN: «€450 setup + €60/month» · «€600 setup + €50/month» · «€75/month, no setup fee»
   - DE: «450 € Einrichtung + 60 €/Monat» · «600 € Einrichtung + 50 €/Monat» · «75 €/Monat, ohne Einrichtungsgebühr»
6. **Títulos con cursiva:** en EN y DE el título del bloque de productos lleva una palabra en cursiva, como todos los títulos de la web: «Three *ready-made* tools for Mallorca businesses.» / «Drei *fertige* Tools für Unternehmen auf Mallorca.»
7. `PRESS[0].tipo`: quítalo; el texto sale de `u.pressType`.

## B. `web/content/legal.mjs`

1. La fecha y las frases de PENDIENTE están bien.
2. «eigenen Hosting» ya estaba bien en el original.
3. **Comillas y apóstrofo tipográficos en inglés.** Has cambiado “ ” y ’ por " y ':
   - `en.sections[0][1][0]`: debe quedar **(“Engrana”)**;
   - `en.sections[3][1][0]`: «Commission’s»;
   - `en.sections[6][1][1]`: **“Cookie settings”**.

   Vuélvelos a poner tipográficos.

## C. `web/build.mjs`

0. **Imports: NO reescribas el bloque.** El que mandaste rompe la web: importa el propio `build.mjs`, importa `SERVICES` y `MEDIA` de sitios equivocados, y quita `fs`, `path`, `crypto`, `PROJECTS`, `POSTS`, `DIAG` y `TOOL_I18N`. **El único cambio es la línea 14:**
   ```js
   import { HOME, PAGES, IDEAS, PRESS } from './content/pages.mjs';
   ```
1. **`pageProject`: la nota de cada proyecto (tercera vez).** La línea debe ser EXACTAMENTE la original, sin condición y sin texto escrito a mano:
   ```js
   <section class="section tight"><div class="wrap"><div class="gallery${p.gallery.every(portrait) ? ' gallery-portrait' : ''}">${gallery}</div><p class="note">${esc(t.note)}</p></div></section>
   ```
   Las notas ya existen en `projects.mjs` en 3 idiomas y ya hablan de los datos difuminados. Si no se hace así:
   - en EN y DE sale una frase en español;
   - Gaspar Picó pierde «Proyecto en curso: no mostramos capturas hasta que haya pantallas en uso».
2. **`pageProject` y `projectCard`:**
   - Deja `const s = svc(p.service);` como estaba.
   - Deja `const portrait = (n) => MEDIA[n].h > MEDIA[n].w;` como estaba.
   - Para elegir entre marco o imagen sin repetir la llamada ni perder `fit` (la captura de Taxi 25 necesita `fit: 'top'`), usa:
     ```js
     const pic = (n, alt, o) => (MEDIA[n].kind === 'captura' ? shot : img)(n, alt, o);
     ```
     y llama a `pic(...)` con los mismos argumentos que llevaba `img(...)` en el original (incluido `fit` en `projectCard`).
3. **`shot()`:** ahora copia por dentro el código de `img()` y, si recibe `cls`, pone `class` dos veces en el mismo elemento. Debe llamar a `img()` y nada más:
   ```js
   function shot(name, alt, opts = {}) {
     return `<div class="app-frame"><div class="app-frame-bar" aria-hidden="true"><span></span><span></span><span></span></div>${img(name, alt, opts)}</div>`;
   }
   ```
4. **`pageContact`:** el número visible debe salir de `SITE.whatsapp`, no escrito a mano. Por ejemplo, con un helper:
   ```js
   const waDisplay = (n) => `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;
   ```
5. **`pressCard`:**
   - El texto entre paréntesis sale de `${esc(u.pressLangNote)}`. Ahora está escrito a mano.
   - `aria-labelledby="prm-t"` apunta a un id que no existe: pon `id="press-t-${lang}"` en el `<h3 class="press-title">` y usa ese id.
   - Pon un espacio antes de la flecha: `${esc(u.pressRead)} ${ARROW}`.
   - La clase de la sección es siempre `press-home` (se usa también en «Sobre Engrana»). Quita `.press-about` del CSS y haz que `.press-card` tenga siempre `max-width: 640px`.
6. **`pageHome`:**
   - **Recupera la sección «Lo que está cambiando»** (`<section class="section dark changing-home" …>` con `EPISODES.map(episodeCard)`) exactamente como estaba. La borraste sin que se pidiera.
   - El bloque de productos va **una sola vez**: defínelo en `productsHtml` y ponlo como `${productsHtml}`. Borra el bloque pegado dentro de la plantilla, que además vuelve a tener `'…/${lang}/'` entre comillas simples.
   - **Tarjetas como en proyectos**, para que tengan fondo y borde (ese estilo lo pone `.pcard-link`):
     ```html
     <article class="pcard reveal"><a class="pcard-link" href="https://productos.engrana-mallorca.com/${lang}/${c.slug}/"><div class="pcard-body"><p class="pcard-meta">…</p><h3>…</h3><p>…</p><p class="pcard-price"><strong>…</strong> ${esc(u.vat)}</p><span class="more">${esc(u.tryDemo)} ${ARROW}</span></div></a></article>
     ```
   - **Orden de la portada** (los fondos se alternan y no se juntan dos iguales):
     1. hero
     2. problema
     3. conectar (oscuro)
     4. soluciones (crema)
     5. proyectos (blanco)
     6. **productos (crema)**
     7. lo que está cambiando (oscuro)
     8. **prensa (crema)**
     9. sobre Engrana (blanco)
     10. cómo trabajamos (crema)
     11. diagnóstico
     12. cierre
7. **`header` / `footer`:**
   - Quita las variables `productsUrl`, que no se usan.
   - En `header` quita `${cur('products')}`, que no hace nada.

## D. `web/assets/css/site.css`

0. **El bloque del menú NO va al final.** Solo hay que cambiar `1080px` por `1180px` en la línea 168. No me mandes el bloque otra vez.
1. **Quita estas reglas** (ya existen o rompen cosas):
   - `.pcard-media .badge { … right … left:auto }`: mueve la etiqueta de estado en todas las fichas;
   - `.note { … }`: ya existe igual;
   - el segundo bloque `.pgrid-3` con sus dos `@media`;
   - todo el bloque `.products-home .pcard-link`, `.products-home .pcard-media`, `.products-home .pcard-body`, `.products-home .pcard-meta`, `.products-home .pcard-body h3`, `.products-home .pcard-body p` y `.products-home .pcard-body .more`: ya existen;
   - `.press-about` (ver C.5);
   - `.gal-item figcaption { margin-top }`: ya existe;
   - `.app-frame-dots`, `.app-frame-content` y todas sus variantes: no hay ningún HTML con esas clases.
2. **Marco de captura**, coherente con el `shot()` de C.3. Solo estas reglas:
   ```css
   .app-frame { background: var(--green-950); border-radius: var(--radius); overflow: hidden; box-shadow: 0 20px 50px -30px rgba(8, 40, 32, .45), 0 0 0 1px rgba(15, 30, 26, .08); }
   .app-frame-bar { height: 26px; display: flex; align-items: center; gap: 6px; padding: 0 12px; }
   .app-frame-bar span { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, .25); }
   .app-frame img { display: block; width: 100%; height: auto; border-radius: 0; box-shadow: none; }
   .pcard-media .app-frame { height: 100%; border-radius: 0; box-shadow: none; }
   .pcard-media .app-frame picture { display: block; height: calc(100% - 26px); }
   .pcard-media .app-frame img { height: 100%; object-fit: cover; object-position: top left; }
   ```
   En la galería la captura se ve **entera**: sin `aspect-ratio` ni `object-fit`.

## E. Checklist

Quita de tu checklist «Nota capturas: una sola vez… “Capturas reales con los datos de clientes difuminados.”». Es justo lo contrario de C.1.

## Orden de entrega

1. `pages.mjs`: solo los campos de A, con su ruta (por ejemplo, `HOME.en.closing.cta: 'Let’s talk'`).
2. `legal.mjs`: las 3 frases de B.3.
3. `build.mjs`:
   - la línea 14;
   - `shot`;
   - `pressCard`;
   - `projectCard`;
   - `pageProject`;
   - `pageContact`;
   - `pageHome`;
   - `header` y `footer`, solo si cambian por C.7.
4. CSS: solo las reglas nuevas que quedan después de D.1 y D.2.

Primero 8 líneas confirmando A–E; después el código.

fin
