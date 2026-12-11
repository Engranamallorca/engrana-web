Bloque G: ha llegado solo desde la sección 6 (folleto). Faltan las secciones 1–5: las plantillas de carrusel 1080×1350, historia 1080×1920, cuadrado 1080×1080, horizontal 1200×628 y documento de LinkedIn. Seguramente se cortó por largo. Envíalo en tres entregas, cada una terminada en «fin»:
- G1: plantilla carrusel 1080×1350 (vale también para el documento de LinkedIn) + plantilla historia 1080×1920.
- G2: plantilla cuadrado 1080×1080 + horizontal 1200×628.
- G3: el folleto A5 corregido (abajo).

PLANTILLAS G1 y G2 (cómo las quiero)
- Un archivo HTML por formato. Cada diapositiva es un <section class="slide"> con tamaño fijo en px. Pon 3 diapositivas de ejemplo por formato (portada, diapositiva con captura, diapositiva de precio con QR); yo relleno el resto con los textos ya aprobados de los bloques B y C.
- Marca: titular en Manrope 800; solo UNA palabra en Newsreader cursiva y oro (#E5A52F) con <em>. Fondo crema #F5F3EC o verde #103D33 (alterno). Texto #0F1E1A sobre crema y #F5F3EC sobre verde.
- Imagen: <img class="shot"> con object-fit: cover y la ruta como placeholder (./capturas/…png o ./stock/…jpg).
- Zona segura de la historia: nada de texto en los 250 px de arriba ni de abajo.
- Nada de recursos de internet: fuentes en ./fonts/ y logo en ./img/.

ARCHIVOS QUE EXISTEN (usa estos nombres)
- Fuentes: manrope-latin-wght-normal.woff2, manrope-latin-ext-wght-normal.woff2, newsreader-latin-wght-italic.woff2, newsreader-latin-ext-wght-italic.woff2. Declara también las latin-ext (para «ü», «ß», «ç»).
- Logo: logo-engrana-oscuro-480.png (fondos claros) y logo-engrana-claro-480.png (fondos oscuros). No existe «logo-engrana-oscuro.png».

FOLLETO (G3), CORRIGE
1. Quita .page::before con attr(data-name): imprime «FOLIO-CONCIERGE-A» en el folleto.
2. Rutas cara A: el <h1> se cierra con </div>. Ciérralo con </h1>.
3. Rutas cara B: la ruta del logo es ./img/img/…; deja ./img/.
4. .logo es un <div> con 30 mm, pero la <img> de dentro no tiene tamaño: añade .logo img { width: 100%; height: auto; display: block; }.
5. Titulares: ahora todo el h1 va en Newsreader cursiva. Pon Manrope 800 y solo una palabra en Newsreader cursiva oro con <em> (como la web).
6. QR: usa qr-concierge-folio.png (E-FLC001), qr-simulador-folio.png (E-FLS001) y qr-rutas-folio.png (E-FLR001); no los de Instagram. Y deja junto al QR impreso un cuadro vacío de 30 × 30 mm con la leyenda «Tu QR personal» para la pegatina del bloque E (solo en la cara B).
7. En papel un botón no se pulsa: cambia el .btn de la cara A por la URL en texto (sin https://): «productos.engrana-mallorca.com/es/concierge/».
8. Sangrado: @page de 154 × 216 mm con el fondo hasta el borde y el contenido dentro de 148 × 210 centrado (3 mm por lado). Indica en un comentario dónde va el corte.
9. Comprueba que cada cara cabe en una página sin desbordar (los <ol> y el precio de la cara B son largos).
10. Simulador cara A: quita «Tus precios, tus reglas (JSON)»; a una finca no le dice nada. Pon «Cambias tus precios cuando quieras».
11. Además de la versión ES, haz la EN y la DE del folleto (DE con «Sie»), con los textos ya aprobados del bloque E.

LISTAS (secciones 7–13)
- Sección 8 (stock): tiene la misma imagen repetida hasta 5 veces y vuelve «Garmin Edge». Deja una fila por imagen, sin marcas.
- Quita las secciones 12 y 13 (vídeos de la web principal y librerías de la demo): no son de la campaña.
- No pongas «✅ listo» de lo que no has enviado.
