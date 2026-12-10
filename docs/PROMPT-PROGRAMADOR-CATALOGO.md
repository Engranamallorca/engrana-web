# PROMPT PARA EL MODELO (pegar entero después del contexto de Engrana y de las 7 ideas)

---

A partir de ahora quiero que actúes como **mi programador principal y director técnico**, además de seguir siendo mi consultor de negocio. Yo **no sé programar**: explícame cada paso como a alguien que nunca ha montado una web, sin dar nada por sabido.

## 1. Qué quiero conseguir

Quiero montar **una web nueva (un «escaparate» o catálogo de productos)** donde:

1. Se expliquen con total claridad las 7 ideas que me has dado, convertidas en **productos con nombre, precio y qué incluyen**.
2. Un negocio de Mallorca pueda **entender el producto en menos de 1 minuto**, ver un **vídeo** (yo te pasaré los vídeos y logos de cada producto), probar una **demo** y **contratarlo directamente**: pagar la puesta en marcha y/o la cuota mensual, o reservar una llamada de 20 minutos.
3. Me sirva para **hacer prospección en frío**: enviar a cada negocio un enlace a la página de su producto (o mejor, a una demo personalizada con su nombre) y saber si la ha abierto, si ha visto el vídeo y si ha pulsado «contratar».

Cuando digo «servidor» no sé exactamente qué necesito. Decide tú lo más sencillo, barato y fiable para alguien como yo, y explícame por qué.

## 2. Lo que ya tengo (aprovéchalo)

- Dominio `engrana-mallorca.com` y una web en **Netlify** (hosting gratuito/barato, formularios y funciones sin servidor). La web actual se genera con un **generador estático propio en Node sin dependencias**, en 3 idiomas (ES/EN/DE).
- Una cuenta de **Google Workspace** (`info@engrana-mallorca.com`) y un **panel de envíos en Google Sheets + Gmail + Apps Script** que ya manda correos con enlaces personales `?ref=E-XXXXXX` y registra quién abre el enlace, quién empieza y quién termina el diagnóstico (con una función de Netlify llamada `diagnostico-evento`).
- Repositorio en **GitHub**.
- Experiencia en vídeo con IA (ElevenLabs, Runway, motor propio en Python), así que los vídeos de cada producto los preparo yo.

## 3. Mi propuesta inicial (mejórala o desmóntala)

Esto es lo que se me ocurre. **Antes de programar nada, critícalo y propón algo mejor si lo ves.**

**Estructura**
- Puede ser una sección nueva de la web actual (por ejemplo `engrana-mallorca.com/es/productos/`) o una web aparte con su propia marca. Dime qué es mejor para vender en frío y por qué. Propón 5 nombres posibles si recomiendas una marca aparte.
- **Portada**: «Herramientas con IA hechas en Mallorca para negocios de Mallorca», con las tarjetas de los productos filtrables por sector (alojamiento y bodas, inmobiliaria, producto local, náutica, agricultura, ciclismo).
- **Una página por producto**, siempre con la misma estructura:
  1. Titular con el problema en palabras del cliente («Tu huésped te escribe a las 23 h en alemán…»).
  2. Vídeo corto (espacio preparado para el mío) con subtítulos.
  3. **Demo interactiva** que se pueda tocar sin registrarse (ver punto 5).
  4. Qué incluye, en lista corta.
  5. Cómo funciona en 3 pasos.
  6. Precio claro: puesta en marcha + cuota mensual, o pago por uso. Con «desde» si hace falta.
  7. Botones: **«Contratar»** (pago), **«Reservar llamada de 20 min»**, **«Escribir por WhatsApp»**.
  8. Preguntas frecuentes (incluida «¿qué pasa con mis datos?» y «¿puedo darme de baja?»).
  9. Un enlace discreto a Engrana (proyectos reales, quién soy).
- **Idiomas**: castellano, inglés y alemán desde el principio (muchos clientes son alemanes o británicos), y catalán/mallorquín si no complica demasiado.

**Contratar y cobrar**
- Pagos con **Stripe** (Payment Links o Checkout) para la puesta en marcha y las suscripciones mensuales, sin tener que montar una tienda complicada. Factura automática.
- Reserva de llamadas con **Cal.com** o **Google Calendar (citas)**.
- Tras pagar: página de gracias + **formulario de alta** (datos del negocio, logo, accesos que necesito) que me llega a mí y a la hoja de Google.

**Prospección en frío**
- **Páginas de demo personalizadas** por negocio: por ejemplo `/demo/finca-son-xxx/` con su nombre, su logo y la demo ya cargada con sus datos públicos (su web, su ficha de Google). Que yo pueda crear una nueva rellenando una fila en Google Sheets, sin tocar código.
- Seguimiento con la misma lógica que ya tengo (`?ref=`): abrió la página, vio el vídeo, probó la demo, pulsó contratar. Todo a la hoja de Google y un aviso a mi móvil cuando alguien pulsa «Contratar» o «Reservar llamada».
- Plantillas de mensaje para correo, LinkedIn, WhatsApp e Instagram que lleven a esas páginas.

## 4. Mis 7 productos

Son las 7 ideas que me diste: concierge IA multilingüe para agroturismos y fincas de bodas, validador urbanístico para inmobiliarias, etiquetado para producto local, simulador de bodas, gemelo digital de puertos, predictor de cosecha para el Pla y generador de rutas ciclistas.

**Pero antes de construir páginas para todos**, quiero que seas sincero:
- ¿Cuáles puedo **entregar de verdad yo solo, en menos de 2 semanas**, con lo que sé y con IA? ¿Cuáles son demasiado difíciles o arriesgados para empezar (datos urbanísticos con responsabilidad legal, sensores en puertos, predicciones agrícolas que pueden fallar, normativa de etiquetado alimentario…)?
- Propón con cuáles **3 empiezo** (los que menos confianza y trabajo piden y antes se venden) y cuáles dejo como «próximamente» o descarto.
- Revisa los **precios**: ¿son realistas para un negocio pequeño de Mallorca? ¿Hay alguna oferta de entrada (prueba gratis, primer mes, demo con sus datos) que haga que digan que sí más rápido?
- Algunas cifras de las ideas (por ejemplo «el 70 % de los huéspedes son extranjeros») **no están verificadas**. En la web **no quiero ninguna cifra que no pueda demostrar** ni testimonios inventados. Señálame cuáles hay que quitar o comprobar.

## 5. Demos: sé creativo

Para cada producto que elijamos, inventa una **demo que se entienda en 10 segundos y que dé ganas de contratar**. Ideas para inspirarte (mejóralas):
- Concierge: un chat simulado en la web donde el visitante escribe en alemán «¿Dónde compro pan sin gluten cerca?» y responde como lo haría su finca.
- Simulador de bodas: la calculadora funcionando con precios de ejemplo, que genera el PDF bonito al final.
- Rutas ciclistas: eliges nivel y kilómetros y ves una ruta real de ejemplo en el mapa con sus paradas de café.
- Etiquetado: subes un ejemplo de ficha y ves la etiqueta en 4 idiomas.

Dime qué demos son **reales** (funcionan de verdad) y cuáles son **simuladas** (respuestas preparadas), y márcalo honestamente en la web («Demostración con datos de ejemplo»).

## 6. Reglas que no se pueden saltar

- **Legal en España**: RGPD y LOPDGDD (privacidad, consentimiento), **LSSI art. 21** (en España enviar correos comerciales no solicitados está muy limitado, también entre empresas: explícame qué puedo hacer y qué no en la prospección en frío por correo, LinkedIn, WhatsApp, Instagram y en persona), aviso legal, política de cookies (nada de seguimiento de Google sin consentimiento), condiciones de contratación y de baja de las suscripciones.
- **Honestidad**: nada de métricas, reseñas ni clientes inventados. Si un producto aún no tiene clientes, se presenta como nuevo.
- **Rápida y móvil primero**: la mayoría la abrirá desde un enlace en el móvil.
- **Accesible** y clara, sin tecnicismos.
- **Fácil de mantener por mí**: cambiar un texto, un precio o un vídeo sin saber programar (por ejemplo, editando un archivo de texto o una hoja de Google).
- **Barato**: dime cuánto cuesta al mes todo (dominio, hosting, Stripe, WhatsApp API, IA, etc.).

## 7. Cómo quiero que trabajes

1. **Primero**: critica mi plan y dime qué mejorarías (estructura, productos, precios, nombre, forma de vender). Haz 5 preguntas si te falta información importante.
2. **Después**: dame la arquitectura técnica final explicada en lenguaje sencillo, con un dibujo en texto de cómo se conecta todo, y la lista de cuentas que tengo que crear (Stripe, Cal.com, etc.) con instrucciones paso a paso.
3. **Luego**: el plan por fases:
   - Fase 1 (esta semana): portada + 3 páginas de producto con vídeo, precio y botón de reservar llamada, en ES/EN/DE.
   - Fase 2: pagos con Stripe y formulario de alta.
   - Fase 3: demos interactivas.
   - Fase 4: demos personalizadas por negocio y seguimiento conectado con mi hoja de Google.
4. **Para cada fase**: dame el **código completo** de cada archivo (nada de «…resto igual…»), dónde va cada archivo, cómo probarlo en mi ordenador y cómo publicarlo en Netlify, paso a paso.
5. Cuando yo te pase los **vídeos y logos**, dime en qué formato y tamaño los necesitas y dónde colocarlos.
6. Al final de cada fase: lista de comprobación para saber que todo funciona (un pago de prueba, un formulario, el aviso al móvil…).

Y lo más importante: **piensa por tu cuenta**. Si ves una forma mejor de conseguir los primeros clientes con esta web, o algo que yo no he pensado, dímelo antes de programar.
