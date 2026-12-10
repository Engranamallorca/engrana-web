He aplicado todo y lo he probado en el navegador.

**Ya funciona:**
- **Simulador:** se pinta y está traducido (temporadas y extras incluidos). Los importes salen sin céntimos («9.600 €»). La fecha cambia la temporada (julio → alta). El mensaje de «enviar» sale en la página, sin `alert()`.
- **Rutas:**
  - el perfil va a todo el ancho, con ejes;
  - la etiqueta del perfil sale traducida;
  - el GPX lleva `xmlns`.
- **Concierge:** el panel sale al lado del chat.
- **Tracking:** `page_view` siempre y `detalle` corto.
- **Formularios:** el POST va a `/` y el modal muestra «Erfolgreich gesendet».
- **Herramienta:**
  - el QR sale en SVG;
  - aparece el `ref`;
  - los títulos vuelven a ser los correctos.

Quedan 6 fallos. Devuélveme SOLO lo que cambia, completo.

---

## 1. [GRAVE] Inyección de código por el enlace (`?n=`)

En `initConciergeDemo` has quitado el `esc()` del aviso del propietario:

```js
<div class="owner-alert" id="owner-alert">${ownerAlertMsg || ''}</div>
```

`ownerAlertMsg` lleva el `?n=` de la URL y el texto que escribe el visitante. He probado con este enlace:

```
/es/concierge/?n=<img src=x onerror="window.PWNED=1">
```

Al escribir cualquier pregunta, el código se EJECUTA. Cualquiera podría mandar un enlace a nuestra web que ejecute código ajeno.

Vuelve a poner `${esc(ownerAlertMsg)}`. O mejor: rellena ese div con `textContent` después de pintar.

Regla para todo `main.js`: nada que venga de la URL o del visitante entra en `innerHTML` sin `esc()`.

## 2. Herramienta: los 3 mensajes salen vacíos

`baseTemplate` inyecta `window.PLANTILLAS = { linkedin: "...", instagram: "...", whatsapp: "..." }`, resuelto a UN solo idioma. En cambio, `main.js` busca `PLANTILLAS[idioma]`, es decir `PLANTILLAS.de`, y como no existe `tpl` queda `{}`.

Como en la herramienta se elige el idioma de la demo, inyecta las plantillas en los 3 idiomas:

```
window.PLANTILLAS = { es: {linkedin, instagram, whatsapp}, en: {…}, de: {…} }
```

Y en `main.js` usa `PLANTILLAS[idioma]`.

## 3. Herramienta: «Copiar fila» y «Descargar PNG» rompen

Errores: `nombre is not defined` y `ref is not defined`. Las variables `nombre`, `prodName`, `idioma`, `ref` y `full` se declaran con `const` dentro del `submit`, pero los botones las usan fuera de él.

Guárdalas en un objeto `ultimo = { fecha, nombre, prodName, idioma, ref, full }` declarado fuera del `submit`, y úsalo en los dos botones.

## 4. Siguen los comentarios HTML en las páginas

La portada todavía lleva 6 comentarios (`<!-- A14: ... -->`, `<!-- A12 -->`…) y cada producto 2 (`<!-- A9: sin price-note -->`, `<!-- A12 -->`). No me has enviado `renderLanding` ni `renderProduct` corregidas.

Envíame esas 2 funciones completas, sin ningún `<!-- -->` dentro de las plantillas.

## 5. Rutas: franja gris en el mapa

En escritorio sale una franja gris en la parte inferior del mapa. El canvas se crea antes de que el contenedor tenga su altura final.

Llama a `map.resize()` dentro de `map.on('load', …)` y también en `window.addEventListener('resize', …)`.

## 6. Rutas: ejes del perfil mal

- **Altitudes en el eje de los km.** El mínimo y el máximo de altitud («0m» y «47m») salen en los extremos del eje HORIZONTAL, y parecen kilómetros. Ponlos en el eje VERTICAL: la mínima abajo a la izquierda y la máxima arriba a la izquierda.
- **Faltan los km en el eje horizontal.** Pon «0 km» a la izquierda y «47,1 km» (`routeData.km`) a la derecha.
- **Texto deformado.** Con `preserveAspectRatio="none"` el texto se estira. Usa `preserveAspectRatio="xMidYMid meet"` o pinta las etiquetas fuera del SVG.
- **Aviso estrecho.** El aviso de datos abiertos queda metido en la columna estrecha de la izquierda. Ponle `grid-column: 1 / -1`.

---

Cuando corrijas esto, el bloque 1b queda cerrado. Después pasamos al **bloque 1c**:
- `netlify/functions/track-event.mjs`;
- `netlify/functions/submission-created.mjs`;
- el Apps Script.

Recuerda lo prometido en la política de privacidad:
- sin guardar IP;
- el `ref` guardado como hash;
- sin cookies;
- solo los campos `evento`, `producto`, `ref`, `idioma` y `detalle`, más la fecha que pone el servidor.
