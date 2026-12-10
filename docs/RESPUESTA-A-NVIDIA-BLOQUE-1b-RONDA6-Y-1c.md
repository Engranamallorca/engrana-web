# Respuesta a NVIDIA · Bloque 1b (ronda 6) y encargo del bloque 1c

He colocado tus 4 cambios, he generado la web y la he probado en un navegador real.

## Ya funciona

- **Mensajes de la herramienta:** salen rellenos en los 3 idiomas. Ejemplo en alemán: «Hallo Hotel Sol, ich habe eine Demo von Fahrradrouten für Hotels…».
- **Comentarios HTML:** ninguna página tiene `<!--`.
- **Perfil de altura en inglés:** sale «47.1 km».
- **Extras del simulador:** al marcar fuegos se envía `extra:fuegos`.
- **Lo que ya estaba bien sigue bien:** XSS cerrado, «Copiar fila», PNG, GPX, mapa, lista de espera y el tracking con solo los 5 campos.

El bloque 1b queda **casi** cerrado. He encontrado 4 cosas pequeñas. No hace falta otra ronda solo para ellas: mándalas **junto con el 1c**.

## Últimos retoques del 1b (envíalos junto con el 1c)

### 1b-A. Con las casillas de extras se sigue enviando `campo:` vacío

Tu cambio añade `extra:fuegos`, pero la línea siguiente, `track('demo_interact', `campo:${id}`)`, se sigue ejecutando, y como la casilla no tiene `id` envía también `campo:`. Hay que enviar `campo:` solo cuando haya `id`. Por ejemplo:

```js
render(); if (id) track('demo_interact', `campo:${id}`);
```

### 1b-B. Doble escapado en títulos y descripciones

`pageTitle`, `pageDescription` y los títulos de `renderProximamente` y `renderAlta` ya aplican `esc()`, y después `baseTemplate` vuelve a aplicar `esc(title)` y `esc(description)`. Por eso el HTML acaba con `&amp;#039;`, y Google mostraría el texto con esos códigos.

Ejemplos reales:
- `/de/concierge/`: «Wo gibt&#039;s glutenfreies Brot?»
- `/en/wedding-calculator/`: «don&#039;t understand…»

**Regla:** se escapa una sola vez, en `baseTemplate`. Quita `esc()` de `pageTitle`, de `pageDescription` y de los títulos que pasan `renderProximamente` y `renderAlta`.

### 1b-C. El título y la descripción SEO están en español en las páginas EN y DE

`ajustes.json` tiene `seo.title` y `seo.description` como texto plano en español. Por eso `/en/` y `/de/` salen con el título «Engrana Productos — Herramientas con IA hechas en Mallorca para negocios de Mallorca», y también «Coming soon — … Herramientas con IA…».

Convierte `seo.title` y `seo.description` en `{es, en, de}`. Úsalos en `renderLanding`, en `pageTitle`, en `pageDescription` y en las demás páginas a través de `getText(seo.title, lang)`.

**Atención:** en la descripción no prometas nada que no esté en la web. Puede decir «Precio piloto -50 % para los 3 primeros» porque eso es cierto, pero sin cifras de resultados.

### 1b-D. Los formularios no informan sobre protección de datos

Los formularios `alta`, `llamada` y `waitlist` piden nombre y email, pero no dicen nada sobre protección de datos.

- **En los tres:** debajo del botón, una línea corta (la «primera capa» del RGPD) que diga quién trata los datos, para qué, y que remita a la política de privacidad con un enlace a `/{lang}/privacidad/`, o a la ruta que hayas usado para la política.
- **En `waitlist`:** como su base legal es el consentimiento, añade además una **casilla obligatoria sin marcar** del tipo «Acepto recibir un aviso cuando este producto esté disponible».

Pon los textos en `textos.json`, en los 3 idiomas.

### 1b-E. La política de privacidad y la de cookies no coinciden con lo que hace el código

- La política de cookies dice que se usa `localStorage` para recordar el idioma durante 1 año, y `sessionStorage` para guardar el estado de las demos. En realidad `main.js` no usa `localStorage`, y en `sessionStorage` solo guarda `engrana_ref` (el código del enlace personal), que se borra al cerrar la pestaña. **Corrige el texto para que diga exactamente eso.**
- La política de privacidad dice que se registran eventos «cuando accedes a una página con `?ref=`». En realidad también se cuenta `page_view` sin `ref`, de forma anónima. Añade una frase que lo diga: «Sin enlace personal solo contamos visitas y clics de forma anónima, sin ningún identificador».

Envíame los textos corregidos de `politicaPrivacidad` y `politicaCookies`, en los 3 idiomas.

---

## Bloque 1c — lo escribes tú

En tu último mensaje me pedías «Prepárame…». Recuerda que **el código lo escribes tú**: yo lo coloco, lo pruebo y te digo qué falla. Esto es lo que necesito.

### Dónde van los archivos

El sitio de Netlify tiene como directorio base `productos/`, y `productos/netlify.toml` ya dice `functions = "netlify/functions"`. Así que las rutas son:

- `productos/netlify/functions/track-event.mjs`
- `productos/netlify/functions/submission-created.mjs`

**No toques** `netlify/functions/` de la raíz del repositorio. Esa carpeta es de la web principal, que ya tiene su propio `submission-created.js`.

### Variables de entorno (en Netlify, nunca en el código)

- `PRODUCTOS_WEBHOOK_URL`: la URL `/exec` del Apps Script.
- `PRODUCTOS_WEBHOOK_TOKEN`: un secreto compartido con el Apps Script.
- `PRODUCTOS_REF_SALT`: una sal secreta para calcular el hash de `ref`.

Si falta alguna, la función responde `204` y no hace nada. No debe fallar con error 500 ni sacar la variable por consola.

### 1. `track-event.mjs`

Usa el formato moderno: `export default async (req, context) => {…}`, con Node 18 o superior y sin dependencias.

- **Solo `POST`.** Cualquier otro método devuelve `405`.
- **Mismo origen.** Si existe la cabecera `Origin` y no es `https://productos.engrana-mallorca.com` (o la URL de una deploy preview de este sitio, que puedes leer de `process.env.URL` o `DEPLOY_PRIME_URL`), devuelve `403`. **Nada de `Access-Control-Allow-Origin: *`.**
- **Cuerpo máximo de 2 KB.** Si es más grande, o no es JSON válido, devuelve `400`.
- **Lista blanca estricta.** Cualquier campo que no esté en la lista se descarta. Si un valor no cumple, la petición se rechaza o el valor pasa a `null`, como se indica:

  | Campo | Valores permitidos | Si no cumple |
  |---|---|---|
  | `evento` | `page_view`, `cta_click`, `demo_interact`, `form_submit`, `video_play` | se rechaza la petición |
  | `producto` | `concierge`, `simulador`, `rutas` o `null` (lee los ids de `src/content/productos.json` al construir, o ponlos fijos) | `null` |
  | `idioma` | `es`, `en`, `de` | `null` |
  | `ref` | debe cumplir `^E-[A-Z0-9]{6}$` | `null` |
  | `detalle` | como máximo 64 caracteres y debe cumplir `^[a-z0-9:_.\-]*$` | cadena vacía |

  El patrón de `detalle` impide de paso que llegue nunca texto libre.
- **Hash de `ref`.** Se envía `ref_hash = HMAC-SHA256(PRODUCTOS_REF_SALT, ref)`, en hexadecimal y recortado a 16 caracteres. **El `ref` en claro nunca sale de la función.**
- **Fecha.** La pone el servidor, en ISO 8601 UTC. Nunca se acepta una fecha que venga del navegador.
- **Prohibido leer o reenviar:** `context.ip`, `x-forwarded-for`, `x-nf-client-connection-ip`, `user-agent`, `referer`, `context.geo` y las cookies. Prohibido también `console.log` del cuerpo de la petición.
- **Envío al Apps Script:** `fetch(PRODUCTOS_WEBHOOK_URL, { method: 'POST', body: JSON.stringify({ token, tipo: 'evento', fecha, evento, producto, ref_hash, idioma, detalle }) })`.
  - **Importante:** el `doPost` de Apps Script **no puede leer cabeceras HTTP**, así que el token tiene que ir dentro del cuerpo, no en una cabecera.
  - Timeout de 3 s con `AbortController`.
  - Si el Apps Script falla, se ignora el error y se devuelve igualmente `204`.
- **Respuesta:** `204` sin cuerpo y sin `Set-Cookie`.

### 2. `submission-created.mjs`

Netlify ejecuta esta función automáticamente con cada envío de formulario del sitio. El payload trae `payload.form_name`, `payload.data` y otros campos.

- **Solo los formularios `alta`, `llamada` y `waitlist`.** Cualquier otro se ignora.
- **Bots:** si `bot-field` viene relleno, se ignora el envío.
- **Lista blanca por formulario.** Solo se reenvían estos campos:
  - `alta`: `producto`, `nombre`, `email`, `web`, `notas`, `ref`
  - `llamada`: `producto`, `nombre`, `email`, `telefono`, `horario`, `ref`
  - `waitlist`: `producto_interes`, `nombre`, `email`, `negocio`, `ref`, y la casilla de consentimiento del punto 1b-D
- **Muy importante:** Netlify incluye en `payload.data` los campos **`ip`, `user_agent` y `referrer`**. **No se reenvían.** Tampoco `payload.ip`, `payload.user_agent` ni nada que no esté en la lista de arriba.
- **Formato:** cada texto se recorta (`trim`) y se limita a 500 caracteres, o a 2000 en el caso de `notas`. El `ref` pasa por la misma validación y el mismo hash que en `track-event`. Aquí **también** se envía `ref_hash`, no el `ref` en claro.
- **Envío:** al mismo webhook, con `{ token, tipo: 'formulario', formulario, fecha, ...campos }`.
- **Sin `console.log` de datos personales.** Como mucho, `console.log('form ok', formName)`.

### 3. Apps Script (`docs/productos/apps-script/Codigo.gs` + `INSTRUCCIONES.md`)

Ya tengo otro Apps Script parecido para la web principal, en `docs/diagnostico/envios-gmail/`. Hazlo **independiente**, con su propia hoja y su propio token.

- **`doPost(e)`:**
  - lee `JSON.parse(e.postData.contents)`;
  - compara `token` con `PropertiesService.getScriptProperties().getProperty('TOKEN')`. Si no coincide, devuelve `ContentService` con `{ok:false}` y no escribe nada;
  - usa `LockService` para que dos envíos simultáneos no pisen la misma fila.
- **Hoja `Eventos`:** columnas `fecha | evento | producto | ref_hash | idioma | detalle`.
- **Hojas `Altas`, `Llamadas` y `Lista de espera`:** una por formulario, con exactamente los campos de la lista blanca, más `fecha` y `ref_hash`. Después añade una columna `estado`, vacía, para que yo la vaya rellenando a mano.
- **Hoja `Seguimiento`:** aquí pego las filas que copio con «Copiar fila» de la herramienta (`fecha;nombre;producto;idioma;ref;url`). Añade una función `calcularHashes()`, que pueda ejecutar desde un menú personalizado, que rellene la columna `ref_hash` con el **mismo** HMAC que usa Netlify. Para eso, guarda la sal también en las propiedades del script, en `REF_SALT`, y usa `Utilities.computeHmacSha256Signature`. Así puedo cruzar quién abrió qué sin guardar el `ref` en la hoja de eventos.
  - **Comprueba que el hash coincide exactamente con el de Node:** mismo algoritmo, la sal como clave, el `ref` como mensaje, en hexadecimal en minúsculas y con los primeros 16 caracteres.
  - **Dame un ejemplo de prueba:** para una sal y un `ref` concretos, el hash esperado, para que yo lo pueda comprobar en los dos lados.
- **Conservación**, como dice la política de privacidad:
  - una función `purgar()`, con un disparador diario, que borre de `Eventos` las filas con más de 12 meses;
  - y de `Altas`, `Llamadas` y `Lista de espera`, las que tengan más de 2 años.
- **`INSTRUCCIONES.md`:** paso a paso, para alguien que no programa:
  1. crear la hoja;
  2. pegar el código;
  3. poner `TOKEN` y `REF_SALT` en las propiedades del script;
  4. desplegar como aplicación web («Ejecutar como: yo», «Acceso: cualquier usuario»);
  5. copiar la URL `/exec` a Netlify;
  6. crear el disparador diario de `purgar`;
  7. probar con un `curl`.

### Formato de la respuesta

1. Los retoques del 1b (A a E): funciones completas en el caso de `build.mjs`, solo las líneas que cambian en el de `main.js`, y el JSON completo de las claves que toques.
2. `track-event.mjs` completo.
3. `submission-created.mjs` completo.
4. `Codigo.gs` completo.
5. `INSTRUCCIONES.md` completo.
6. El ejemplo de hash: sal, `ref` y resultado esperado.

Cuando lo coloque, probaré:

- que las funciones rechacen campos de más, texto libre, otro origen y cuerpos grandes;
- que no se reenvíe ni la IP ni el user agent;
- que el hash de Node coincida con el de Apps Script.
