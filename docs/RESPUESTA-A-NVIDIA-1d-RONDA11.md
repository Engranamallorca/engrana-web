# Para NVIDIA — Bloque 1d, ronda 11 (2 puntos, cambios pequeños)

El bloque 1c está colocado y probado en producción:
- el borrado automático de Netlify funciona en real;
- el honeypot sale como `true` en los 3 formularios;
- el dominio `productos.engrana-mallorca.com` ya está conectado con HTTPS.

Nota: el `submission-created.mjs` de la ronda 10 volvía a traer `hashRef`, `validateRef`, `sanitize` y `seguro` declaradas dos veces (SyntaxError). Se quitó el segundo bloque. En lo que entregues, que cada función esté declarada **una sola vez** y que el archivo pase `node --check`.

---

## 1. Etiquetas para compartir en redes (Open Graph) en `baseTemplate`

Ahora mismo **ninguna página tiene etiquetas `og:` ni `twitter:`**. Al compartir un enlace en WhatsApp, LinkedIn o Facebook no sale imagen ni título bonito.

Ya existe:
- La imagen `src/assets/img/og-productos.jpg`, de 1200×630 px, que se copia a `dist/assets/img/og-productos.jpg`.
- En `ajustes.json`, `seo.ogImage = "/assets/img/og-productos.jpg"` y `empresa.productosWeb = "https://productos.engrana-mallorca.com"`.

Pide: dentro de `<head>` de `baseTemplate`, justo después de `${canonicalTag}`, añadir:

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Engrana">
<meta property="og:title" content="…mismo texto que <title>…">
<meta property="og:description" content="…description; si viene vacía, usar getText(seo.description, lang)…">
<meta property="og:url" content="…canonical; si no hay canonical, no poner esta etiqueta…">
<meta property="og:image" content="https://productos.engrana-mallorca.com/assets/img/og-productos.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="es_ES | en_GB | de_DE según lang">
<meta name="twitter:card" content="summary_large_image">
```

Reglas:
- La URL de `og:image` se construye con `empresa.productosWeb + seo.ogImage`; no la escribas a mano. Tiene que ser absoluta (https), porque WhatsApp y LinkedIn no aceptan rutas relativas.
- **Todos los valores pasan por `esc()`.**
- Fallback de `og:description`: varias páginas (gracias, legal, 404, herramienta, alta, llamada) pasan `description: ''`. En ese caso usa `getText(seo.description, lang)`, también para el `<meta name="description">` normal.
- Las páginas con `noindex` (gracias, alta, herramienta…) también llevan las etiquetas; no hacen daño.
- No añadas nada más al `<head>` ni toques el resto de `baseTemplate`.

**Entrega:** la función `baseTemplate` COMPLETA.

## 2. Doble escape en los títulos (detalle pendiente)

`baseTemplate` ya hace `<title>${esc(title)}</title>`. Pero estas 4 funciones pasan el título ya escapado con `esc(...)`, así que si algún título tuviera `'` o `&` saldría `&amp;#039;`:

- `renderGracias`: `title: \`${esc(t.titulo[lang])} — …\``
- `renderLegal`: `title: \`${esc(legal.titulo[lang])} — …\``
- `render404`: `title: \`${esc(t.titulo[lang])} — …\``
- `renderHerramienta`: `title: \`${esc(textos.herramientaEnlaces.titulo[lang])} — …\``

Pide: quitar ese `esc(...)` del parámetro `title` en las 4. **No toques `esc()` en ningún otro sitio**: el contenido de `main` debe seguir escapado.

Como es un cambio de una línea en cada función, entrega **solo las 4 líneas `return baseTemplate({...})` corregidas**, indicando a qué función pertenece cada una. Así se evita reescribir funciones enteras y perder cosas (en la ronda 8 se perdió `headExtra` de `renderHerramienta` al reescribirla).

---

## Formato de entrega

1. `baseTemplate` completa.
2. Las 4 líneas `return baseTemplate(...)` de gracias, legal, 404 y herramienta.

Nada más: no reescribas otras funciones ni otros archivos.
