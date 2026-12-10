He montado `build.mjs` (partes 1-3) y `main.css`, he ejecutado el build y lo he revisado en navegador (escritorio 1280 px y móvil 390 px). El build corre sin errores y genera las 40 páginas; los precios, el h1, los CTA y los slugs ya salen bien. Quedan estos fallos. Devuélveme SOLO las funciones y reglas CSS que cambian, cada una completa, indicando dónde van.

**A. build.mjs**

1. **Enlaces de las tarjetas de la portada rotos.** `renderLanding` construye `/${lang}${slug}/` y sale `/esconcierge/`. Debe ser `/${lang}/${slug}/`.
2. **Formulario de lista de espera sin nombre.** El `<form>` dentro del `<dialog>` de Próximamente no tiene `name="waitlist"`; Netlify Forms no lo registra sin él. Añádelo y borra la variable `waitlistForm`, que se construye y no se usa.
3. **Falta el campo `ref`.** Los formularios `alta` y `llamada` (y `waitlist`) deben llevar `<input type="hidden" name="ref">`, que `main.js` rellena con el `?ref=` de la URL. Sin él no sé de qué enlace viene cada cliente.
4. **Placeholder en español fijo.** En `renderLlamada`, `placeholder="ej. mañanas, tardes"` está escrito a mano. Pásalo a `textos.llamada.campos.horarioPlaceholder` en es/en/de.
5. **La herramienta de enlaces se escribe 3 veces** en `/herramientas/enlaces/` y gana la última (alemán: `<html lang="de">`). Genérala una sola vez, en español, fuera del bucle de idiomas. Su canonical debe ser `https://productos.engrana-mallorca.com/herramientas/enlaces/` (sin `/es/`) y sin hreflang ni selector de idioma.
6. **hreflang con rutas relativas.** `hreflangLinks` produce `href="/es/simulador/"`. Google exige URL absolutas: `https://productos.engrana-mallorca.com/es/simulador/`. Lo mismo para `x-default`.
7. **Rutas muestra «Puesta en marcha 0 € + IVA / 0,00 € con IVA».** Si `setup` es 0, en lugar de la fila escribe «Sin coste de puesta en marcha» / «No setup fee» / «Keine Einrichtungsgebühr» (nuevas claves en `textos.producto`).
8. **La condición del piloto no aparece en ninguna parte.** `textos.producto.meses` («6 primeras cuotas al 50 %») no se usa. Muéstrala bajo el bloque del precio piloto, en portada y en la página de producto.
9. **«+ IVA (21 %)» repetido.** Ya está en cada fila de precio; elimina el `<p class="price-note">` suelto de debajo.
10. **Logo invisible.** El header es blanco y usas `logo-engrana-claro` (pensado para fondo oscuro): solo se ve un punto dorado. En el header usa `logo-engrana-oscuro-240/480`; en el footer verde, si pones logo, el claro.
11. **La página de producto no tiene `.container`.** Todo el contenido toca los bordes de la pantalla. Envuelve el `<article class="product-page">` en `<div class="container">`.
12. **Flecha doble en el enlace a Engrana.** El texto de `enlaceEngrana` ya acaba en «→» y el CSS añade otra con `::after`. Quita una de las dos (mejor la del CSS).
13. **index.html raíz y 404.**
    - El index raíz solo redirige: ponle `<meta name="robots" content="noindex, follow">`.
    - Las páginas 404 no deben llevar `<link rel="canonical">` ni hreflang.
    - Basta con el `dist/404.html` global; los `/xx/404.html` por idioma sobran (Netlify solo usa el de la raíz).
14. **Orden de encabezados en las tarjetas.** Usas `<h3>` para el sector antes del `<h2>` del producto. El sector debe ser un `<p class="card-sector">` y el nombre `<h2>` (o `<h3>` si la sección ya tiene `<h2>`).

**B. main.css**

15. **Header en móvil roto.** `.site-header` tiene `height: 64px` fija, pero en 390 px el contenido mide 127 px (150 px en alemán): el menú y el selector de idioma se montan encima del título. Usa `min-height` en lugar de `height` y, por debajo de 768 px, organiza el header en 2 filas (logo + idiomas arriba, nav debajo con scroll horizontal si no cabe).
16. **Contraste insuficiente (WCAG AA).** El oro `#E5A52F` como color de TEXTO sobre blanco o crema da ~2:1 (mínimo 4,5:1). El oro es solo para acentos. Afecta a:
    - `.price-tag--pilot .price-label`;
    - `.product-sector`;
    - `.btn--outline:hover`;
    - `a:hover`;
    - `.error-section h1`;
    - `.step-num` (con `opacity: 0.5`).

    Usa verde `#103D33` para el texto y el oro solo en fondos, bordes, subrayados y badges. El botón de WhatsApp, con texto blanco sobre `#25D366`, también suspende: usa texto `#082820` o un verde más oscuro (`#128C4A`).
17. **`.btn` con `white-space: nowrap`.** Los textos alemanes largos se saldrán en móvil. Quítalo.
18. **`.btn--form { width: 100% }`.** Esta clase la usas para marcar «este botón lleva a un formulario», no para el ancho. En escritorio estira Contratar y Llamada a todo el ancho. Elimina esa regla.

**C. Falta `src/assets/js/main.js`**

Ahora mismo el navegador da 404 en `/assets/js/main.js` y las 3 demos están vacías. Envíamelo completo, con:

- **`?ref=` y `?n=`:**
  - guarda `ref` en `sessionStorage`;
  - rellena todos los `input[name="ref"]`;
  - si hay `?n=`, muestra «Hola, {n}» con `textContent` (nunca `innerHTML`).
- **Preselección:** `?producto=` preselecciona el `<select name="producto">` en alta y llamada.
- **Modal de Próximamente:** abre el `<dialog>`, rellena `producto_interes` y lo cierra.
- **Envío de formularios:** con `fetch` y `application/x-www-form-urlencoded` a `/`, redirige a `/{lang}/gracias/` y muestra el error en `.form-status` si falla.
- **Tracking:** POST a `ajustes.tracking.endpoint` con `{evento, producto, ref, idioma}`. Sin cookies, sin `localStorage` persistente y sin datos personales.
- **Demo Concierge** (`#demo-root-concierge`):
  - chat simulado con las preguntas y respuestas de `DEMO_CONFIG`;
  - el panel del «móvil del propietario» muestra el aviso cuando la IA no sabe la respuesta.
- **Demo Simulador** (`#demo-root-simulador`):
  - invitados, temporada y servicios;
  - presupuesto orientativo con los rangos de `DEMO_CONFIG`.
- **Demo Rutas** (`#demo-root-rutas`):
  - carga `/assets/vendor/maplibre-gl.js` y `.css` solo en esta página, con el estilo `https://tiles.openfreemap.org/styles/liberty`;
  - 4 perfiles que cargan `/assets/data/routes/{id}.json` (formato `{id, km, desnivel, puntos:[[lon,lat,ele],…]}`);
  - perfil de altura en SVG;
  - botón «Descargar GPX» generado en el navegador.
- **Herramienta de enlaces:**
  - genera la URL con `?ref=` y `?n=`, más el mensaje de WhatsApp;
  - QR con `/assets/vendor/qrcode.js` (qrcode-generator de Kazuhiko Arase, global `qrcode`);
  - botón para copiar.
- **Avisos de demo:** todas las demos van marcadas como datos de ejemplo. Ningún negocio inventado se presenta como cliente.
