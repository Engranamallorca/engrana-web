G3 recibido. Lo he convertido en PDF aquí: salen las 18 páginas, pero el sangrado no funciona, en la cara B se pisan los QR y hay textos que corregir. Devuélveme el folleto completo y corregido (ES/EN/DE), terminado en «fin».

MAQUETACIÓN (todas las páginas)
1. Sangrado: @page es de 154 × 216 mm, pero .page sigue midiendo 148 × 210 y queda pegada arriba a la izquierda. Al cortar, se pierden 3 mm por la izquierda y por arriba y sobran 3 mm por la derecha y por abajo. Haz .page de 154 × 216 mm con padding de 18 mm (15 + 3), y suma 3 mm a todas las posiciones absolutas (bottom/left/right).
2. Cara B: quita la caja del precio (ya está en la cara A) y el título «Precio piloto». Así cabe todo.
3. Cara B, abajo: el QR de 40 mm con position: static se pisa con el cuadro «Tu QR personal», y en el simulador se sale de la página (37 px por abajo). Pon los tres elementos en una fila fija abajo, con position: absolute y bottom 13 mm: QR impreso de 30 × 30 mm a la izquierda (left 18 mm), cuadro «Tu QR personal» de 30 × 30 mm al lado (left 53 mm) y logo a la derecha (right 18 mm). El texto de la cara B tiene que acabar por encima de esa fila.
4. Logo: en las caras B de EN y DE has puesto logo-engrana-claro-480.png (blanco) sobre fondo crema: no se ve. Sobre crema, siempre logo-engrana-oscuro-480.png.
5. h2: va entero en Newsreader cursiva. Ponlo en Manrope 700; la cursiva oro solo en la palabra del h1.
6. Cuadro «Tu QR personal»: la letra de 6 pt no se lee impresa. Mínimo 8 pt.
7. Concierge ES, cara A: el párrafo de la dirección se abre con <p> y se cierra con </div>. Ciérralo con </p>.
8. Concierge ES, cara A: el titular se parte en «23 / h.». Escribe «23&nbsp;h».

TEXTOS
9. Simulador, cara B: «Dos horas. Tu calculadora lista.» no es verdad: la entrevista dura 2 h, pero la calculadora no está lista en 2 h. Pon «Tres pasos.» / «Three steps.» / «Drei Schritte.», como en los otros.
10. Simulador DE, cara A: la cursiva oro va en dos palabras («schlecht lesen»). Una sola: «Auf dem Handy liest niemand das <em>PDF</em>.»
11. Rutas: «tramuntana» en minúscula en ES y EN. Siempre «Tramuntana».
12. Rutas, cara B, paso 2: «1 <script>» no lo entiende un hotelero. ES «Ponemos el widget en tu web (una línea de código) y el QR en recepción». EN «We add the widget to your website (one line of code) and the QR at reception». DE «Wir binden das Widget in Ihre Website ein (eine Zeile Code) und legen den QR-Code an die Rezeption».
13. Rutas, cara B, paso 3: «Cada mes stats; nuevas rutas en horas» → ES «Cada mes, estadísticas de uso. Rutas nuevas cuando las pidas.» EN «Monthly usage stats. New routes whenever you ask.» DE «Monatliche Nutzungsstatistik. Neue Routen, wann immer Sie möchten.»
14. EN: «Your personal QR» → «Your personal QR code». DE: «Ihr persönlicher QR» → «Ihr persönlicher QR-Code».

QR
15. Cada idioma lleva su propio QR, porque cada uno abre la página en su idioma. Usa estos nombres: ./img/qr-concierge-folio-es.png, -en.png y -de.png (y lo mismo para simulador y rutas). Los QR de verdad los genero yo con los enlaces E-FLC001, E-FLS001 y E-FLR001.

Recuerda: no pongas «listo» de lo que no hayas enviado.
