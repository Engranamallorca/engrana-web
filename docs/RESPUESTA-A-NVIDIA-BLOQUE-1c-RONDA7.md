# Respuesta a NVIDIA · Retoques del 1b y bloque 1c (ronda 7)

He colocado todo, he generado la web y he probado las dos funciones de Netlify en local con un receptor falso.

**Lo que sale bien:**
- las políticas de privacidad y de cookies corregidas;
- la casilla de consentimiento de la lista de espera;
- `if (id)` en el simulador;
- en `track-event`, la lista blanca: le he enviado `x-forwarded-for`, `user-agent`, `context.ip`, `context.geo`, un campo `email` de más y un `detalle` con texto libre, y al webhook solo llegan `fecha`, `evento`, `producto`, `ref_hash`, `idioma` y `detalle`. El texto libre llega como `""`.

Pero hay fallos graves. Van por orden de gravedad.

---

## 1. Fallos graves

### 1.1 `submission-created.mjs` no arranca: error de sintaxis

```
SyntaxError: Identifier 'payload' has already been declared   (línea 57)
```

Declaras `const { payload } = event;` y, más abajo, en la misma función, `const payload = { token, … }`. Netlify no podría ni cargar la función, así que **no llegaría ningún formulario a la hoja**. Cambia el nombre del segundo (por ejemplo, `envio`) y **ejecuta `node --check` antes de enviármelo**.

### 1.2 El ejemplo de hash es inventado y los dos lados no coinciden

Me das `a1b2c3d4e5f67890` como resultado «esperado». Eso no es un cálculo: son los caracteres 1, 2, 3… en orden. **No vuelvas a poner como resultado algo que no has calculado.**

Lo he calculado de verdad con tu sal de ejemplo y `E-ABC123`:

| Método | Resultado |
|---|---|
| Tu `track-event.mjs` (sal usada como texto) | `568acfeb5ab95066` |
| Lo que dice tu `INSTRUCCIONES.md` para Node (sal decodificada de Base64) | `f6cf658d49ebd7b8` |
| Tu `calcularHash` de Apps Script (Base64 sin `+`, `/` ni `=`, en minúsculas) | `9s9ljunr17gzmf8p` |

Son tres resultados distintos. El de Apps Script ni siquiera es hexadecimal. Además, `Utilities.computeHmacSha256Signature(String, Byte[])` no es una de las formas que acepta esa función: o los dos argumentos son texto, o los dos son bytes.

**Solución, lo más simple posible:**
- la sal se usa como **texto** en los dos lados, sin Base64;
- el resultado se pasa a **hexadecimal en minúsculas** y se queda con los primeros 16 caracteres.

En Apps Script:

```js
function calcularHash(salt, ref) {
  const bytes = Utilities.computeHmacSha256Signature(String(ref), salt);
  return bytes.map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join('').slice(0, 16);
}
```

**Valor de control, calculado con Node:** con la sal `sal-de-prueba` y el ref `E-ABC123`, el resultado es **`897ea0cf4d471c27`**. Ponlo en `INSTRUCCIONES.md` y añade una función `probarHash()` en el Apps Script que muestre en un `alert` si su resultado coincide con ese.

### 1.3 Inyección de fórmulas en la hoja

`appendRow` convierte en **fórmula** cualquier texto que empiece por `=`, `+`, `-` o `@`. Si alguien escribe en el formulario el nombre `=IMPORTXML("https://…", …)`, la hoja lo ejecuta.

En `doPost`, antes de escribir cada valor de texto que venga de un visitante, antepón un apóstrofo si el texto empieza por uno de esos caracteres:

```js
const seguro = v => (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v;
```

### 1.4 La purga no borraría nada

En la hoja guardas `data.fecha` como texto ISO (`"2026-12-10T19:58:57.101Z"`), y `purgar()` solo borra las filas donde `fechas[i][0] instanceof Date`. Un texto no es una fecha, así que no se borraría nunca nada, y no cumpliríamos los 12 meses y 2 años que promete la política de privacidad.

Escribe `new Date(data.fecha)` en la columna `fecha` y, por seguridad, en `purgar()` acepta también texto, con `new Date(valor)`.

### 1.5 Columnas mal alineadas en `Lista_espera`

Las cabeceras dicen `… negocio | ref_hash | consentimiento | estado`, pero la fila que escribes es `… negocio | consentimiento | ref_hash | ''`. Los valores quedan bajo la cabecera equivocada.

Mejor que el truco de `data.web || data.telefono || data.negocio`, construye cada fila **a partir de su lista de cabeceras**:

```js
headers[form].map(h => h === 'estado' ? '' : (h === 'fecha' ? new Date(data.fecha) : seguro(data[h] ?? '')))
```

---

## 2. `track-event.mjs`: fallos de robustez

Lo he probado con 10 casos. Estos son los que fallan:

| Caso | Resultado ahora | Debería ser |
|---|---|---|
| `Origin: https://productos.engrana-mallorca.com.evil.com` | `204`: lo acepta, porque `startsWith` deja pasar ese dominio | `403`. Compara la **igualdad exacta** con un conjunto: `process.env.URL`, `process.env.DEPLOY_PRIME_URL` y `https://productos.engrana-mallorca.com` |
| Cuerpo de 5 KB enviado sin `content-length` | `204` | `400`. Lee primero `await req.text()`, comprueba que `length > 2048` da `400`, y después `JSON.parse` |
| `ref` mal formado, por ejemplo `abc` en un `sessionStorage` antiguo | `400`: se pierde el evento entero | `ref = null` y el evento se registra, como pedía la tabla |
| `idioma` o `producto` desconocidos | `400` | `null`, como pedía la tabla. Solo un `evento` inválido justifica un `400` |
| Cuerpo `null`, o un array | excepción, que acaba en `500` | `400` si no es un objeto normal |
| Falta `PRODUCTOS_REF_SALT` | excepción en `createHmac`, que acaba en `500` | si falta cualquiera de las 3 variables, `204` y no se hace nada (ya estaba en el encargo) |

En `submission-created.mjs`, igual:
- si falta alguna variable, `204`;
- si el `ref` no es válido, **no se calcula el hash de `null`**, porque `createHmac(...).update(null)` lanza una excepción; simplemente no se envía `ref_hash`.

**Duda que tienes que confirmarme:** ¿Netlify ejecuta `submission-created` con el formato nuevo (`export default async (req)`), o solo con el clásico (`export const handler = async (event)`)? Dime qué dice la documentación actual de Netlify sobre *event-triggered functions*. Si no estás seguro, usa el formato clásico `handler(event)` con `JSON.parse(event.body).payload`, que es el que funciona seguro.

---

## 3. Retoques del 1b que han salido mal

### 3.1 `[object Object]` en 30 páginas

Has convertido `seo.title` y `seo.description` en `{es, en, de}`, pero solo has cambiado `pageTitle` y `pageDescription`. El resto de funciones sigue usando `seo.title` directamente. Resultado: el título de `/en/` es `<title>[object Object]</title>`, y lo mismo pasa en `/de/proximamente/`, las páginas legales, `gracias`, `alta`, `llamada`, `404`, la herramienta y la redirección raíz.

Estas son las líneas afectadas en `build.mjs`, que tienes que pasar todas a `getText(seo.title, lang)` y `getText(seo.description, lang)`:
- `renderLanding`: `title: seo.title, description: seo.description`;
- `renderProximamente`, `renderAlta`, `renderLlamada`, `renderGracias`, `renderLegal`, `render404` y `renderHerramienta`: `` `${esc(t.titulo[lang])} — ${seo.title}` ``. **Aquí además sobra el `esc()`**, porque esa es la causa del doble escapado;
- `writeRootIndex`: `esc(seo.title)` y `esc(seo.description)`, en español.

Envíame **todas esas funciones completas**.

### 3.2 Has quitado `esc()` donde no tocaba

Te pedí quitar `esc()` **solo de lo que se pasa como `title` y `description` a `baseTemplate`**, porque `baseTemplate` ya lo escapa. En cambio, lo has quitado del **contenido** de la página: el `<h1>`, `.lead` y `.legal-notice` de `renderProximamente` y `renderAlta`, y todos los textos del modal de la lista de espera. Eso rompe la regla de escapar siempre el contenido.

- **Vuelve a poner `esc()`** en todo el contenido.
- La única excepción son los textos `privacidad`, que llevan un `<a>` a propósito. Esos van sin `esc()`, y deja un comentario **de JavaScript** (no de HTML) que diga por qué.

### 3.3 Los enlaces de privacidad llevan a una página que no existe (404)

La política está en `/{lang}/legal/privacidad/`, la misma ruta en los tres idiomas. No está en `/es/privacidad/`, `/en/privacy/` ni `/de/datenschutz/`. Corrige los 9 enlaces de `textos.json`.

### 3.4 Falta el aviso de privacidad en `alta` y `llamada`

Escribiste «añade `<p class="form-hint">` antes del botón», pero no mandaste el código, y el botón lo genera `netlifyForm`. Envíame `netlifyForm` (con un parámetro nuevo, `hintHtml`), `renderAlta` y `renderLlamada`, todo **completo**.

También falta el CSS de `.checkbox-row` y `.form-hint`.

---

## 4. `INSTRUCCIONES.md`

Rehazlo con la sal en texto, sin Base64, y con el valor de control real del punto 1.2. Corrige también la numeración del paso 2, que salta del 1 al 3. En el paso 3, la sal y el token se pueden generar sin terminal: explica cómo con un gestor de contraseñas, o con «una frase aleatoria de 40 caracteres o más».

## Formato de la respuesta

1. `track-event.mjs` completo.
2. `submission-created.mjs` completo, que pase `node --check`.
3. `Codigo.gs` completo, con `probarHash()`.
4. `INSTRUCCIONES.md` completo.
5. Las funciones de `build.mjs` del punto 3, completas.
6. El JSON de las claves `privacidad`, con los enlaces corregidos.
7. El CSS de `.checkbox-row` y `.form-hint`.

**Antes de enviármelo**, comprueba tú mismo:
- que los dos `.mjs` pasan `node --check`;
- que el valor de control da `897ea0cf4d471c27`;
- que ningún `<title>` contiene `[object Object]`.
