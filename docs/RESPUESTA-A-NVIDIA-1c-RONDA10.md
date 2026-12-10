# Encargo a NVIDIA · Bloque 1c (ronda 10): borrar los envíos del panel de Netlify

La web ya está publicada en Netlify y la prueba real funciona: los eventos y los formularios llegan a la hoja de Google, con `ref_hash` y sin IP.

## El problema

Netlify Forms guarda en su panel una copia de cada envío, con estos datos:
- `ip`;
- `user_agent`;
- `referrer`;
- el `ref` en claro.

Lo he comprobado con un envío real. La política de privacidad dice que no guardamos la IP. Por eso cada envío tiene que borrarse de Netlify **en cuanto esté copiado en la hoja**.

## 1. `productos/netlify/functions/submission-created.mjs` (completo; formato clásico, como ahora)

Añade el borrado sin cambiar nada de lo que ya funciona.

- **Variable nueva:** `PRODUCTOS_NETLIFY_TOKEN`, un token de acceso personal de Netlify.
  - Si **no existe**, la función hace lo mismo que ahora y no borra nada.
  - Si **falta**, eso no debe impedir el reenvío a la hoja: las 3 variables que ya había siguen siendo las únicas obligatorias.
- **Id del envío:** viene en `formPayload.id`.
- **Cuándo se borra:** **solo después de que el Apps Script confirme** que ha guardado la fila. Para saberlo:
  - lee la respuesta del `fetch` al webhook con `await res.json()`;
  - **el Apps Script contesta con una redirección 302 a `script.googleusercontent.com`**. `fetch` la sigue por defecto, y la respuesta final es `{"ok":true}`;
  - si la respuesta no es `ok === true`, o el `fetch` falla, **no se borra**: así no se pierde el envío.
- **Envíos de bots:** si `bot-field` viene relleno, se borra directamente, sin reenviarlo.
- **Formularios que no son nuestros** (fuera de `alta`, `llamada` y `waitlist`): no se tocan.
- **Cómo se borra:**

  ```
  DELETE https://api.netlify.com/api/v1/submissions/{id}
  Authorization: Bearer <PRODUCTOS_NETLIFY_TOKEN>
  ```

  Con un timeout de 3 s, mediante `AbortController`. Si falla, se ignora: no lanza excepción y no devuelve error.
- **Registros (`console.log`):** solo `console.log('form ok', formName, borrado ? 'borrado' : 'no borrado')`. Nunca el id, el token ni ningún dato del envío.

**Antes de enviármelo:** ejecuta `node --check` y comprueba que **ninguna función aparece declarada dos veces** (en la ronda anterior pasó con `hashRef`, `validateRef`, `sanitize` y `seguro`).

## 2. `build.mjs` — trampa para bots que Netlify no reconoce

Netlify ha detectado los 3 formularios con `"honeypot": false`, porque les falta el atributo `netlify-honeypot="bot-field"` en la etiqueta `<form>`.

- Añádelo en `netlifyForm` (que usan `alta` y `llamada`) y en el `<form>` del modal de `renderProximamente` (`waitlist`).
- Envíame **las dos funciones completas**.

## 3. `textos.json` — punto 2 de `legal.privacidad.contenido`

Cambia **solo** el punto 2 de la política, el de formularios, en los 3 idiomas. Debe decir, con estas palabras o parecidas:

> **Formularios (medidas precontractuales):** nombre, email, negocio y mensaje, solo para responder a tu solicitud. El envío pasa por Netlify, que registra técnicamente la IP y el navegador; borramos cada envío de Netlify en cuanto se copia a nuestro panel (normalmente en segundos). No cedemos datos a terceros salvo obligación legal.

Envíame el `contenido` completo de los 3 idiomas, sin cambiar nada más.

## Formato de la respuesta

1. `submission-created.mjs` completo.
2. `netlifyForm` y `renderProximamente` completas.
3. `legal.privacidad.contenido` en los 3 idiomas.
