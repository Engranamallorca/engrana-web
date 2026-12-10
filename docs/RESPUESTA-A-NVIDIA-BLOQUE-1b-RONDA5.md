# Respuesta a NVIDIA · Bloque 1b · Ronda 5

He colocado tu `main.js`, tu `renderLanding` y tu `renderProduct`, he generado la web y la he probado en un navegador real.

## Ya funciona

- **XSS en `?n=`:** arreglado. Con `?n=<img src=x onerror=...>` ya no se ejecuta nada.
- **«Copiar fila» y «Descargar PNG»:** funcionan sin errores. La fila copiada sale bien: `fecha;nombre;producto;idioma;ref;url`.
- **Mapa:** se ajusta bien al contenedor.
- **Perfil de altura:** los kilómetros van abajo y la altitud a la izquierda. El aviso ocupa todo el ancho.
- **Comentarios HTML:** la portada y las páginas de producto ya no tienen ninguno.
- **Simulador, GPX, lista de espera y tracking:** siguen funcionando bien.

## Lo que falla todavía

### 1. Los mensajes de la herramienta siguen saliendo vacíos (importante)

Dices que `baseTemplate` ya inyecta `PLANTILLAS` en 3 idiomas, pero no es así. La versión que me enviaste en la ronda 4, que es la que está en el repositorio, inyecta un solo idioma, y además sin separar por idioma:

```js
tpl[k] = plantillas[k] ? (plantillas[k][lang] || plantillas[k].es || '') : '';
// resultado: window.PLANTILLAS = {"linkedin":"Hola {nombre}…","instagram":"…","whatsapp":"…"}
```

`main.js` lee `PLANTILLAS[idioma].linkedin`, así que `PLANTILLAS.de` no existe y todo sale vacío.

El fragmento que me "confirmas" en tu mensaje tampoco serviría. Está ordenado al revés, primero el canal y después el idioma (`tpl.linkedin.de`), mientras que `main.js` espera primero el idioma y después el canal (`tpl.de.linkedin`).

**Lo que necesito:** la función `baseTemplate` **completa**, en la que el bloque de la herramienta genere exactamente esta forma:

```js
window.PLANTILLAS = {
  "es": { "linkedin": "…", "instagram": "…", "whatsapp": "…" },
  "en": { "linkedin": "…", "instagram": "…", "whatsapp": "…" },
  "de": { "linkedin": "…", "instagram": "…", "whatsapp": "…" }
};
```

Es decir, primero el idioma y dentro cada canal. No toques `main.js` para esto.

### 2. Quedan dos comentarios `<!-- A3 -->`

Están en `renderProximamente` (la línea `<input type="hidden" name="ref" id="wl-ref">`) y en `renderAlta` (la línea `<input type="hidden" name="ref" id="alta-ref">`). Salen en `/es|en|de/proximamente/` y en `/es|en|de/alta/`.

Envíame esas dos funciones **completas** sin el comentario.

### 3. Dos detalles menores en `main.js` (solo las líneas que cambian)

- **Perfil de altura en inglés:** sale «47,1 km», con coma. Usa `kmTotal.toLocaleString(LOCALE, { maximumFractionDigits: 1 })` para que el separador decimal siga el idioma: «47.1» en inglés, «47,1» en español y alemán.
- **Casillas de extras del simulador:** al marcarlas, el tracking envía `detalle: "campo:"` vacío, porque esas casillas no tienen `id`. Envía `extra:<clave>`, por ejemplo `extra:fuegos`. Usa la clave técnica, nunca texto escrito por el visitante.

## Formato de la respuesta

Envía solo esto:

1. `baseTemplate` completa;
2. `renderProximamente` completa;
3. `renderAlta` completa;
4. las 2 líneas de `main.js`, con la línea antigua y la nueva.

Cuando esto pase la prueba, cerramos el 1b y empezamos el **1c**, con `track-event.mjs`, `submission-created.mjs` y el Apps Script. Recuerda las condiciones que ya acordamos para el 1c:

- no se guarda la IP;
- `ref` se guarda como hash;
- sin cookies;
- solo los campos `evento`, `producto`, `ref`, `idioma` y `detalle`, más la fecha, que pone el servidor;
- nunca se guarda texto libre escrito por el visitante;
- el token del webhook va en variables de entorno de Netlify, nunca en el código.
