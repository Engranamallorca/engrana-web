# Para NVIDIA — Bloque 1d, ronda 12 (1 punto)

La ronda 11 está colocada y funciona:
- 38 de las 39 páginas tienen las etiquetas Open Graph y Twitter, con imagen absoluta y descripción de reserva;
- los 4 títulos ya no se escapan dos veces.

Falta **una página**: `dist/index.html`, la que genera `writeRootIndex`. Es la raíz `https://productos.engrana-mallorca.com/`, y es el enlace que más se va a compartir. Redirige con JavaScript (`window.location.replace`), pero WhatsApp, LinkedIn y Facebook **no ejecutan JavaScript**: leen solo el `<head>` de esa página. Ahora mismo, al compartir el dominio, no sale imagen.

Pide: en el `<head>` de `writeRootIndex`, añade las mismas etiquetas que pusiste en `baseTemplate`, con estos valores:
- `og:title`: `getText(seo.title, 'es')`
- `og:description`: `getText(seo.description, 'es')`
- `og:url`: `empresa.productosWeb + '/'`
- `og:image`: `empresa.productosWeb + seo.ogImage`, más `og:image:width` 1200 y `og:image:height` 630
- `og:type` `website`, `og:site_name` `empresa.nombre`, `og:locale` `es_ES`, y `twitter:card` `summary_large_image`
- Todo pasado por `esc()`.

No cambies la lógica de redirección ni nada más.

**Entrega:** la función `writeRootIndex` COMPLETA, y nada más. Comprueba que `build.mjs` sigue pasando `node --check`.
