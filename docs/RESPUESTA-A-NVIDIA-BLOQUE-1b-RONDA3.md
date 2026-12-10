He aplicado todo y lo he probado en el navegador.

**Ya funciona:**
- el build arranca;
- la 404 ya no lleva canonical;
- `window.TEXTOS` se inyecta en cada página.

**Concierge:**
- respuestas genéricas de ejemplo, traducidas;
- las burbujas del chat tienen diseño;
- el aviso al «Móvil del propietario» por fin aparece, con el nombre del `?n=`.

**Rutas:**
- la primera ruta se pinta al cargar;
- el título muestra la etiqueta del perfil traducida;
- el GPX lleva `xmlns`.

**Formularios:** el de alta llega a `/gracias/` y el modal se abre.

Quedan estos fallos. Devuélveme SOLO lo que cambia, completo.

---

## 1. El simulador no aparece (la demo sale en blanco)

En `initSimuladorDemo`, la llamada `render();` está DENTRO de la propia función `render()`, al final, después de los `addEventListener`. Como nadie llama a `render()` desde fuera, la demo no se pinta nunca.

Saca ese `render();` fuera, justo antes del `}` que cierra `initSimuladorDemo`.

Además, en el simulador:
- **Temporadas sin traducir.** En el desplegable salen los nombres internos «baja (×0.85)», «media (×1)», «alta (×1.25)». Añade etiquetas traducidas a `textosUI` (`temporadaBaja`, `temporadaMedia`, `temporadaAlta`) y no enseñes el factor al cliente.
- **Extras sin traducir.** Salen las claves internas «Foto», «Video», «Dron», «Fuegos», «Bus». Añade sus etiquetas traducidas a `textosUI.extrasLabels` en es/en/de.
- **Importes sin céntimos.** Usa `fmt()` (sin decimales) para todos los importes. Ahora mismo `fmt` está definido y no se usa.
- **Quita la línea «Factor temporada: ×1.25».** Es un dato interno.

## 2. Herramienta de enlaces: 4 fallos

1. **Se rompe al generar.** El error es `textos is not defined`: en `main.js` no existe `textos`, y aparece en `const msg = textos.herramientaEnlaces.mensajes` y en el botón Copiar.
   - Inyecta en ESA página `window.PLANTILLAS` con las plantillas de mensajes (en los 3 idiomas, porque se elige idioma en el formulario) y el texto del botón Copiar.
   - Usa las plantillas, reemplazando `{nombre}`, `{producto}`, `{sector}` y `{url}`. Ahora mismo las plantillas no se usan: los mensajes siguen escritos a mano en español.
   - Ojo: las plantillas en/de usan `{name}` y `{product}`, y las de es usan `{nombre}` y `{producto}`. Unifica a `{nombre}`, `{producto}`, `{sector}` y `{url}` en los 3 idiomas.
2. **El QR no sale («QR lib no cargada»).** La página no incluye `/assets/vendor/qrcode.js`. Añade `<script src="/assets/vendor/qrcode.js"></script>` antes de `main.js`, solo en la herramienta: usa `headExtra` o un parámetro nuevo de `baseTemplate`.
3. **Falta el sector.** `PRODUCTOS_UI` no trae `sector`, así que el mensaje pondría «negocio». Añade `sector` a `PRODUCTOS_UI`.
4. **Falta lo que pedí en el punto 24.**
   - No existe `#tool-ref` en el HTML.
   - No existe el botón «Copiar fila», que copia `fecha;nombre;producto;idioma;ref;url` para mi hoja de seguimiento.
   - Añade ambos en `renderHerramientaEnlacesContent` y en `main.js`.

## 3. Choque de nombres en `textos.herramientaEnlaces.mensajes`

Ya existía `mensajes` con los TÍTULOS de cada caja («Mensaje LinkedIn (nota de conexión + primer mensaje)»…), y `renderHerramientaEnlacesContent` los usa como `<h3>`. Al sustituirlo por las plantillas, ahora los títulos de la página muestran la plantilla entera: «Hola {nombre}, he preparado…».

- Devuelve `mensajes` a como estaba, con los títulos.
- Pon las plantillas en una clave nueva: `textos.herramientaEnlaces.plantillas`.

## 4. CSS de demos: columna vacía a la derecha

La regla `@media (min-width: 768px) { .demo-root { display: grid; grid-template-columns: 1fr 320px; } }` se aplica a las 3 demos. Pero cada demo mete un único hijo dentro de `.demo-root`: `.demo-root-wrap`, `.simulador-wrap` o `.rutas-wrap`. Resultado en escritorio: todo se mete en la columna izquierda y quedan 320 px vacíos a la derecha.

Además, en Concierge el panel del propietario sale DEBAJO del chat, no al lado.

- Quita esa regla de `.demo-root`.
- Pon el grid en `.demo-root-wrap` (solo Concierge): chat a la izquierda, panel a la derecha.

## 5. Rutas

- **Mapa demasiado bajo.** El `style="height:320px"` en línea pisa el CSS de 500 px en escritorio. Quítalo.
- **Perfil de altura mal colocado.** Sale en la columna estrecha, debajo de los botones y muy pequeño. Haz que `.rutas-elevacion` y el aviso ocupen todo el ancho, debajo del mapa (`grid-column: 1 / -1`).
- **Faltan los ejes del perfil.** Pon km en horizontal y la altitud mínima y máxima en vertical, con `ui.ejeKm` y `ui.ejeAlt`, que ya existen.
- **Etiqueta sin traducir.** `aria-label="Perfil de elevación"` está fijo en español: tradúcelo.

## 6. Tracking: acaba de ajustar lo acordado

- **`page_view` sin `ref`.** Solo se envía cuando hay `?ref=`. Envíalo siempre en las páginas de producto (con `ref: null` si no hay).
- **`detalle` como texto corto.** Ahora `detalle` es un objeto con varias claves (`{demo, field}`, `{cta, product}`…). Tiene que ser un texto corto y fijo, por ejemplo:
  - `'q:3'`, `'q:libre'`;
  - `'campo:sim-inv'`;
  - `'cta:contratar'`;
  - `'perfil:formentor'`;
  - `'gpx'`, `'print'`, `'enviar'`.

## 7. Formularios

- **Destino del POST.** Haz el POST a `'/'`, no a `form.action`, como indica Netlify para envíos con `fetch`.

## 8. Comentarios HTML en la página publicada

Siguen saliendo comentarios en el HTML publicado (6 en la portada, 2 en cada producto). Están en `renderLanding` y `renderProduct`: `<!-- A14: ... -->`, `<!-- A9: sin price-note -->`, `<!-- A12 -->`. Bórralos de las plantillas. Si quieres dejar notas, ponlas como comentarios JS fuera de las plantillas.
