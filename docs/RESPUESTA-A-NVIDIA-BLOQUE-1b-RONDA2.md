He aplicado tus correcciones y he probado la web en el navegador (es/en/de, escritorio y móvil).

**Ya funciona:**
- enlaces de las tarjetas;
- formulario `waitlist` con `name`;
- campo `ref` en los 3 formularios;
- herramienta generada una sola vez y en español;
- hreflang con URL absolutas;
- «Sin coste de puesta en marcha» en Rutas;
- nota «6 primeras cuotas al 50 %»;
- logo oscuro visible;
- `.container` en la página de producto;
- una sola flecha en el enlace a Engrana;
- header en móvil en 2 filas sin solaparse;
- contraste corregido.

En `main.js` también funcionan:
- la preselección de `?producto=`;
- el `ref` guardado en la sesión;
- el modal de Próximamente;
- el envío del formulario de alta hasta `/es/gracias/`.

Quedan estos fallos. Devuélveme SOLO lo que cambia, completo.

---

## A. El build no arranca

1. **Falta la clave `horarioPlaceholder`.** `renderLlamada` usa `textos.llamada.campos.horarioPlaceholder[lang]`, pero no me has enviado esa clave para `textos.json`. El build falla con `Cannot read properties of undefined (reading 'es')`. Envíame el fragmento JSON con es/en/de.

2. **404 con canonical vacío.** La página 404 sale con `<link rel="canonical" href="">`. Si `canonical` está vacío, `baseTemplate` no debe imprimir la etiqueta.

3. **Comentarios HTML en la web publicada.** Quita los comentarios `<!-- A3 -->`, `<!-- A14: ... -->` y similares que has metido dentro de las plantillas: salen en el HTML publicado.

## B. Textos de las demos: todo en el idioma de la página

4. **Textos fijos en español en `main.js`.** Afecta a las páginas en/de.
   - Ejemplos: «Fecha de la boda», «Invitados», «Servicios», «Presupuesto orientativo», «Elige perfil», «Descargar .gpx», «Tiempo estimado», «Móvil del propietario», «Escribe tu pregunta…», «Lo siento, no tengo esa información…», «Imprimir / Guardar PDF» y «Enviar a la finca (demo)».
   - Los nombres internos tampoco deben verse: «baja/media/alta», «Fuegos», «Bus».
   - Pon todos esos textos en `productos.json` (dentro de `demo` de cada producto, con es/en/de) o en `textos.json`. `main.js` solo debe leerlos.

5. **`window.TEXTOS_COMUNES` no existe.** `build.mjs` no lo inyecta, así que `main.js` usa el fallback en español. Además, si se inyecta `textos.comunes` tal cual, `textosComunes.enviando` sería un objeto `{es,en,de}` y el botón mostraría `[object Object]`.
   - En el `<script>` de `baseTemplate`, inyecta ya resuelto al idioma de la página: `window.TEXTOS = { enviando: "...", error: "...", ... }`.
   - Envíame el cambio exacto de `baseTemplate`.
   - Las claves `demoAviso` y similares que use `main.js` deben existir en los JSON.

## C. Demo Concierge

6. **Datos inventados sobre lugares reales.** Las respuestas dan como hechos:
   - «Panadería "El Forn" en Muro»;
   - «Farmacia central de Muro… hasta 21:00»;
   - el teléfono «600 000 000»;
   - un taxi a 90 €;
   - la contraseña WiFi «oliver2024».

   No podemos inventar negocios, horarios ni teléfonos de sitios reales. Usa respuestas genéricas que se vean como ejemplo:
   - «Panadería sin gluten a 5 min (ejemplo: aquí irá la tuya, con dirección y horario)»;
   - WiFi «Red: Finca_Demo / Clave: ejemplo123».

   Mueve las respuestas a `productos.json` → `concierge.demo.respuestas` en es/en/de/ca, para poder editarlas sin tocar código.

7. **El panel del propietario nunca se ve.** `showOwnerAlert` lo muestra, pero justo después `send()` llama a `render()`, que reescribe todo el `innerHTML` y lo vuelve a ocultar. En la prueba, `#owner-alert` quedó vacío. Guarda el estado de la alerta y píntala dentro de `render()`, o no reescribas el panel.

8. **Doble escape.** `showOwnerAlert` usa `textContent` con `esc(...)` y saldrían `&quot;` en pantalla. Con `textContent` no hay que escapar. Lo mismo pasa con `alert(esc(...))`.

9. **Detección de temas delicados.** Usa `lower.includes('precio')`. Haz que funcione también con preguntas escritas que no estén entre los botones: si el texto no coincide con ninguna pregunta conocida, debe saltar el aviso al propietario. Eso ya ocurre, pero el panel no se ve (punto 7).

10. **Falta el CSS del chat.** No existe CSS para `.chat-wrap`, `.chat-msgs`, `.msg.user`, `.msg.bot`, `.sugg-btn`, `.chat-input`, `.owner-panel` ni `.owner-alert`. Ahora sale todo sin estilo: botones grises del navegador y sin burbujas.
    - Envía el CSS: burbujas tipo WhatsApp, preguntas como «chips» y el panel del propietario al lado del chat en escritorio y debajo en móvil.
    - La altura del chat debe ser fija, con scroll.

## D. Demo Simulador

11. **Falta el CSS del formulario.** No hay CSS para `.simulador-wrap`, `.form-grid`, `.checks` ni `.sim-desglose`. Las casillas salen separadas de su texto (la casilla a la derecha y el texto debajo) y el desglose sale como «Ceremonia800,00 €» sin espacio.
    - En escritorio, formulario a la izquierda y resultado a la derecha (sticky); en móvil, uno debajo del otro.
    - Casilla y texto en la misma línea.
    - Desglose en 2 columnas (concepto / importe).

12. **Los `<label>` no están asociados a sus campos.** Les falta `for`, y en accesibilidad eso es un fallo.

13. **Pruebas que no muestran resultado.**
    - El campo «Fecha» no hace nada: o calcula la temporada a partir del mes (para eso existen `temporadas.*.meses`), o quítalo.
    - La casilla «Alojamiento» y el número de habitaciones se pisan entre sí: deja solo el número.

14. **No uses `alert()`.** «Enviar a la finca (demo)» muestra un `alert()` en español. Sustitúyelo por un mensaje en la página, traducido.

15. **Números sin separador de miles.** «9600,00 €» debería ser «9.600 €». Usa `formatEUR` (sin decimales) para los importes del simulador y `Intl.NumberFormat` con el locale de la página: `es-ES`, `en-GB` o `de-DE`.

## E. Demo Rutas

16. **El primer perfil no se pinta al cargar.** Error en consola: `Style is not done loading`. `loadRoute` añade la fuente y la capa antes de que el mapa termine de cargar. Espera a `map.on('load', …)` antes del primer `addSource`.

17. **Se ve el nombre del archivo.** Sale «formentor» como título. Muestra la etiqueta del perfil en el idioma de la página («Puerto / montaña»).

18. **Faltan el CSS de los botones y el perfil en móvil.**
    - No hay CSS para `.perfil-btn`, `.perfil-btn.active`, `.rutas-wrap` ni `.ruta-info`: los botones salen grises, del navegador.
    - El SVG del perfil de altura tiene `width="600"` fijo: hazlo responsive (`width="100%"` con `viewBox` y `preserveAspectRatio="none"`).
    - Añade al perfil los ejes con km y altitud mínima y máxima.
    - La altura del mapa en móvil debe ser de unos 320 px.

19. **El GPX vuelve a descargar el JSON.** Reutiliza los datos ya cargados.
    - Revisa el GPX resultante: le falta `xmlns="http://www.topografix.com/GPX/1/1"`, y sin él algunas apps (Garmin, Komoot) lo rechazan.

## F. Herramienta de enlaces

20. **Se rompe al pulsar Generar.** `window.productos` no existe, así que `prod` es `undefined` y salta `Cannot read properties of undefined (reading 'slug')`. Inyecta en esa página solo lo necesario: `id`, `slug` y `nombre` de cada producto.

21. **QR.**
    - La línea `createImgTag(...).then ? … : qrWrap.appendChild(...)` no funciona: `createImgTag` devuelve un string, no un nodo.
    - Usa `const qr = qrcode(0,'M'); qr.addData(full); qr.make(); qrWrap.innerHTML = qr.createSvgTag({cellSize:4, margin:2});`.
    - Para descargar, genera un PNG pasando el SVG por un `<canvas>`, o descarga el SVG directamente.
    - **Borra el fallback a `api.qrserver.com`.** Enviaría el nombre del negocio y el enlace a un servicio externo, y no usamos servicios de terceros no declarados en la política de privacidad.

22. **Copiar.**
    - `textos` no existe en `main.js`, así que el botón Copiar rompe.
    - Usa `navigator.clipboard.writeText()` en lugar de `document.execCommand('copy')`, que está obsoleto.

23. **Mensajes.**
    - Los 3 mensajes están solo en español aunque elijas otro idioma: tienen que salir en el idioma elegido, con plantillas en `textos.herramientaEnlaces.mensajes`.
    - El mensaje de Instagram dice «He visto vuestra finca», pero los productos no son solo para fincas: usa el sector del producto o algo neutro.
    - El de WhatsApp está mal: es el texto que escribe un CLIENTE («he visto X en vuestra web y quiero más información»), no un mensaje mío al negocio. Corrígelo para que sea un mensaje mío, breve y educado, con el enlace.
    - No genero emails: solo mensajes para enviar a mano por LinkedIn, Instagram o WhatsApp a negocios.

24. **El `ref` aleatorio no queda apuntado en ningún sitio.** Muestra en pantalla el `ref` generado junto al nombre, con un botón «Copiar fila» que copie `fecha;nombre;producto;idioma;ref;url`, para que lo pegue en mi hoja de seguimiento.

## G. Tracking y privacidad

25. **Se envía texto libre.** `track('demo_interact', { question: text })` manda lo que el visitante escribe en el chat, y puede contener datos personales. Con los botones, envía solo el índice de la pregunta (`q: 3`); con texto libre, envía solo `q: 'libre'`. Nunca el texto.

26. **Solo los campos acordados.** Envía únicamente `evento`, `producto`, `ref`, `idioma` y un campo `detalle` corto y fijo (`'print'`, `'gpx'`, `'perfil:llano'`…). Quita `ts` (la hora la pone el servidor).

27. **No se rastrea si no hay `ref`.** Envía `page_view` en cada página de producto, aunque no haya `ref` (en ese caso `ref: null`), para saber cuántas visitas tiene cada demo.

## H. Formularios

28. **El modal de Próximamente no lleva a «gracias».** Envía a `form.action` = `/xx/proximamente/` y luego redirige a esa misma página, así que el usuario no ve confirmación.
    - Para los 3 formularios: POST a `/`; si va bien, redirige a `/${LANG}/gracias/`.
    - En el modal, en lugar de redirigir, muestra el mensaje de enviado (`textos.comunes.enviado`) dentro del diálogo.

29. **Comprueba `resp.ok` y nada más.** No uses `resp.url` para redirigir.
