G1 recibido. Lo he convertido en imagen aquí y hay fallos que se ven. Devuélveme G1 completo y corregido (carrusel + historia), terminado en «fin».

LAS DOS PLANTILLAS
1. Quita .slide::before y .screen::before con attr(data-name): imprimen «PORTADA», «DEMO», «HISTORIA-CONCIERGE-1»… en la esquina de cada imagen. El nombre déjalo solo como comentario HTML.
2. Ningún titular lleva la palabra en Newsreader cursiva oro. Cada h1 tiene que llevar UNA palabra (una sola) dentro de <em>. Ejemplos: «Tú <em>duermes</em>.», «Tu guía <em>responde</em> por ti.», «Precio <em>piloto</em>».
3. En una imagen de Instagram nada se pulsa: quita los botones «Prueba la demo» (.cta y .btn). Pon en su lugar texto plano: «Enlace en la bio».
4. Logo en todas las diapositivas y pantallas (falta en la diapositiva 2 y en toda la historia): logo-engrana-oscuro-480.png sobre crema y logo-engrana-claro-480.png sobre verde. En la historia, por encima de los 250 px de abajo.

CARRUSEL
5. Diapositiva 3: «<h1>3 primeras plazas.</div>» otra vez cerrado con </div>. Ciérralo con </h1>. Ahora todo lo de debajo queda dentro del titular.
6. Diapositiva 3 es verde y .price-box también es verde (#103D33): el cuadro no se ve. Sobre fondo verde pon el cuadro en crema con texto tinta.
7. El precio entero va en Newsreader cursiva y se parte en «60 / €/mes». Ponlo en Manrope 800, y cada importe sin cortar (white-space: nowrap en «60 €/mes»). Y la línea «Durante 6 meses…» a 22 px no se lee en el móvil: mínimo 28 px.
8. .eyebrow es verde claro (#2C6E5C) sobre fondo verde: no se lee. Sobre verde, ponlo en oro.
9. Quita el QR del carrusel: se ve en un móvil y no se puede escanear con el mismo móvil. El QR solo va en el folleto (G3).
10. .shot con aspect-ratio 16/10 recorta la captura del chat, que es vertical (de móvil): se queda una franja. Pon el marco vertical: width 560px; height 700px; object-fit: cover; object-position: top.
11. Diapositiva 2: la cursiva oro va en tres palabras («Finca Son Oliver»). Deja una sola: «La demo usa una <em>guía</em> de ejemplo: Finca Son Oliver.»

HISTORIA
12. Pantalla 3: la imagen no tiene alto fijo. Con una captura de móvil mide 1.900 px, se sale de la pantalla por arriba y por abajo y el titular desaparece. Usa la clase .shot con alto fijo (560 × 900 px, object-fit: cover, object-position: top) y comprueba que todo queda entre los 250 px de arriba y los 250 de abajo.
13. Todas las pantallas son crema. Alterna crema y verde (la del precio o la final, en verde).
14. Pantallas 1 y 2 repiten lo mismo (los tres iconos y «Nadie contesta.»). Deja una sola pantalla de problema y quita los emojis (cada móvil los pinta distinto y no son de la marca). Si quieres iconos, SVG de línea en verde, como la flecha.
15. Pantalla 4: quita el botón y deja libre un hueco de 640 × 140 px a unos 1.300 px desde arriba, para pegar ahí el sticker de enlace de Instagram (sin dibujar nada; márcalo con un comentario HTML «hueco sticker enlace»). Quita «2 min.»: no lo hemos medido. Deja «Sin registrarte.»
16. Quita .sticker-link y .icon/.icon-row si ya no se usan.

Recuerda: no pongas «listo» de lo que no hayas enviado.
