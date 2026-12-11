# Para NVIDIA — Web principal engrana-mallorca.com: enlazar la web de productos y actualizarla con todo lo nuevo

> Contexto: hasta ahora has construido la **web de productos** (`productos.engrana-mallorca.com`). Ya está **lanzada y funcionando en real**. Este encargo es sobre **otra web**: la principal de Engrana, `www.engrana-mallorca.com`. Tiene su propio código (carpeta `web/`), que no has visto todavía. **Trabaja sobre la versión más reciente de la web principal**, que incluye capturas nuevas de INOX-BRICO y Taxi 25 todavía no publicadas: es la que va en los anexos. Al final tienes: **Anexo A**, quién es Engrana y todo lo hecho; **Anexo B**, cómo está montada la web principal; **Anexo C**, el código que vas a tocar; **Anexo D**, los archivos completos de contenido, CSS y JS, para que escribas los 3 idiomas sin suponer nada y reutilices los estilos existentes; **Anexo E**, el informe de cuando se construyó la web principal.

---

## 0. La regla más importante: que parezca real, no hecho por IA

Jaume quiere que quede **increíble, pero creíble**. Una web que parezca escrita por una persona de Muro que conoce a sus clientes, no un folleto generado. Por tanto:

- **Nada de frases de relleno** del tipo «revoluciona tu negocio», «soluciones innovadoras», «lleva tu empresa al siguiente nivel», «potencia», «transforma», «el futuro es hoy», «impulsado por IA». Si una frase sirve igual para cualquier empresa del mundo, sobra.
- **Concreto y local**: situaciones reales de Mallorca (el huésped alemán que escribe a las 23 h, la finca que pierde la boda porque el PDF no se entiende, el ciclista que pide 80 km con buen café). Frases cortas, tono cercano y directo, de tú en castellano, como ya está la web.
- **Cero cifras inventadas, cero testimonios, cero logos de clientes que no existen.** Los productos son nuevos y **no tienen clientes todavía**: se dice así, con naturalidad (la web de productos ya lo hace: «Son productos nuevos: todavía no tienen clientes. Por eso existe el precio piloto…»).
- **Sin emojis, sin degradados chillones, sin iconos genéricos de «IA»** (cerebros, robots, chispas ✨). Usa el sistema de diseño que ya existe (`web/assets/css/site.css`: verde oscuro, crema, dorado; titulares con `*palabra*` en cursiva) y los componentes que ya hay (secciones `section`, `paper`, `dark`, tarjetas de proyecto, botones `btn-gold` / `btn-line-dark`). **No inventes un estilo nuevo**: lo nuevo tiene que parecer que siempre estuvo ahí.
- Mejor **poco y bien** que mucho: si dudas entre añadir un bloque o no, no lo añadas.

---

## 1. Qué es lo nuevo (todo el contexto)

### 1.1 La web de productos, ya publicada
- URL: `https://productos.engrana-mallorca.com/` → redirige a `/es/`, `/en/` o `/de/` según el navegador.
- 3 productos, cada uno con vídeo, **demo interactiva sin registro**, qué incluye, cómo funciona, precio y FAQ:

| id | Nombre (es) | Ruta es / en / de | Piloto (6 primeras cuotas, 3 primeros clientes) | Normal |
|---|---|---|---|---|
| concierge | Concierge de WhatsApp para alojamientos | `/es/concierge/` · `/en/concierge/` · `/de/concierge/` | 450 € puesta en marcha + 60 €/mes | 900 € + 120 €/mes |
| simulador | Simulador de presupuesto de boda | `/es/simulador/` · `/en/wedding-calculator/` · `/de/hochzeits-rechner/` | 600 € + 50 €/mes | 1.200 € + 100 €/mes |
| rutas | Rutas ciclistas para hoteles | `/es/rutas/` · `/en/cycling-routes/` · `/de/fahrradrouten/` | 0 € + 75 €/mes | 0 € + 150 €/mes |

(Precios sin IVA, +21 %.) Hay además una página `/es/proximamente/` con productos en preparación y lista de espera.
- Titular de su portada: «Herramientas con IA hechas en Mallorca para negocios de Mallorca» (en: «AI tools made in Mallorca for Mallorca businesses»; de: «KI-Tools gemacht in Mallorca für Mallorcas Unternehmen»).
- Ganchos de cada producto (úsalos o resúmelos, son buenos):
  - Concierge: «Tu huésped te escribe a las 23 h en alemán: «¿Dónde compramos pan sin gluten?», «Taxi al aeropuerto a las 5». Tú duermes. La recepción está cerrada.»
  - Simulador: «Parejas internacionales piden presupuesto a 10 fincas. Reciben PDFs genéricos, no entienden qué incluye cada euro, y dejan de responder.»
  - Rutas: «Ciclistas alemanes y británicos preguntan en recepción por una ruta de 80 km, 1.000 m de desnivel, buen café y poco tráfico. Recepción imprime un PDF genérico.»

### 1.2 Datos que ya están confirmados
- Titular: **Jaume Moranta** (marca comercial Engrana). **NIF: 46394542T.** **Domicilio: Avinguda Santa Margalida, 47, 07440 Muro (Illes Balears).**
- WhatsApp de contacto: **+34 662 358 770** (`https://wa.me/34662358770`).
- Correo: info@engrana-mallorca.com.

### 1.3 El reportaje en prensa (Baleares en Línea)
Engrana ha salido en un **reportaje del diario digital Baleares en Línea**. Jaume dice que «ayuda mucho» y quiere que se vea en la web. Datos confirmados:
- **Medio:** Baleares en Línea
- **Tipo:** Reportaje
- **Titular:** «Engrana, tecnología aplicada a la automatización empresarial desde Muro, Mallorca»
- **Enlace:** https://balearesenlinea.es/engrana-mallorca/
- **Fecha:** **11 de diciembre de 2026** (guárdala como `2026-12-11` y muéstrala según el idioma: «11 de diciembre de 2026», «11 December 2026», «11. Dezember 2026»). Si en el futuro se añade otra aparición sin fecha, no se muestra fecha.

Jaume ya lo ha difundido en redes (LinkedIn, Instagram, Facebook y WhatsApp) con una campaña propia, sin el logotipo del medio y sin texto inventado del reportaje, con estas imágenes de marca: «Engrana en los medios», «Prensa», el titular en cursiva sobre una tarjeta clara, el sello circular «En los medios · Baleares en Línea» con unas comillas en dorado, y «Gracias a Baleares en Línea por contar nuestra historia». **Ese estilo sobrio de recorte de prensa encaja con la web: tómalo como referencia visual** (tarjeta crema, nombre del medio en mayúsculas espaciadas, titular en Newsreader cursiva, enlace «Leer el reportaje →»).
- **No copies** el logotipo ni la tipografía del periódico; el nombre del medio va en texto.
- **No pongas citas** entre comillas como si fueran del artículo: no tenemos el texto literal. Sí puedes usar el titular, que es literal.

---

### 1.4 Imágenes reales disponibles (ya están en `web/assets/media.json`)
Jaume quiere que se usen las **capturas reales** de sus proyectos. Ya están en la web, en todos los formatos (avif, webp y jpg) y anchos, y se pintan con la función `img(nombre, alt, …)`:

| Nombre | Qué es | Tamaño | Tipo |
|---|---|---|---|
| `inox-panel-comercial` | Panel comercial «Hoy» de INOX-BRICO: seguimientos de ofertas y clientes que toca cuidar | 2000×1135 | captura real, datos de clientes difuminados |
| `taxi25-panel` | Panel de administración de Taxi 25 Muro: resumen del día y del mes, viajes de 14 días, avisos, actividad por taxista | 2000×1177 | captura real, nombres e importes difuminados |
| `muro-aerea` | Vista aérea real de Muro | 1920×1280 | foto real |
| `muro-vista` | Vista real de Muro | 1620×1080 | foto real |
| `almacen-fertilizantes` | Almacén real | 1152×890 | foto real |

Las capturas antiguas (`inox-pipeline`, `inox-panel`, `taxi25-acceso`, `taxi25-admin`) **ya no se usan**: no las recuperes. Los `st-*` son fotos de banco de imágenes con licencia y ya se usan como ambiente en algunas páginas. **No las uses para dar a entender que son el equipo, los clientes o el trabajo de Engrana.**

## 2. LA PRIMERA ORDEN: enlazar la web de productos desde la web principal

1. **Menú principal** (`header()` en `web/build.mjs`): añadir «Productos» / «Products» / «Produkte», justo después de «Proyectos», que enlace a `https://productos.engrana-mallorca.com/${lang}/` (mismo idioma que la página actual).
2. **Pie** (`footer()`): el mismo enlace en la columna «Empresa», después de «Proyectos».
3. El texto va en `UI[lang].nav.products` dentro de `web/content/site.mjs`, en los 3 idiomas.

⚠️ **Problema medido, que tienes que resolver:** ya se probó a añadir ese enlace tal cual y **en español, entre 1081 px y ~1140 px de ancho, el botón dorado «Diagnóstico gratuito» se sale de la pantalla** (queda cortado 54 px a 1081 px y 16 px a 1120 px; antes del cambio sobraban 35 px). En inglés y alemán cabe. El menú pasa a modo móvil por debajo de `max-width: 1080px` (ver anexo). Elige la solución más limpia y dila: por ejemplo, subir ese punto de corte a ~1180 px en `site.css`, o reducir algo el espacio entre elementos del menú. **No** acortes «Lo que está cambiando» ni quites elementos del menú.

---

## 3. Todo lo nuevo que tiene lógica

### 3.1 Bloque «Productos» en la portada (`pageHome` + `HOME` en `pages.mjs`)
- Nuevo bloque **entre «Soluciones» y «Proyectos reales»**, en los 3 idiomas, con datos en `HOME[lang].products` (no textos escritos dentro de `build.mjs`).
- Contenido: eyebrow, título con `*palabra*` en cursiva, un párrafo corto y **3 tarjetas**, una por producto: sector, nombre, el problema en una frase (los ganchos de arriba, acortados), «desde X €/mes» con el precio piloto y un enlace «Probar la demo» a la página del producto en ese idioma.
- Una línea honesta debajo: que son productos nuevos, el precio piloto −50 % para los 3 primeros de cada uno y por qué (a cambio de opinión mensual). Sin «¡Plazas limitadas!» ni cuentas atrás.
- Botón «Ver los 3 productos» → `https://productos.engrana-mallorca.com/${lang}/`.
- Diferencia clara con «Soluciones»: las soluciones son **trabajos a medida**; los productos son **herramientas ya hechas, con precio cerrado y demo**. Que se entienda en una frase.
- Reutiliza estilos existentes (por ejemplo la retícula de `projects-home` / tarjetas). Si necesitas CSS nuevo, que sea poco y con los tokens de `:root`.

### 3.2 Política de privacidad de la web principal (`web/content/legal.mjs`)
Ahora mismo la web publicada muestra **`[PENDIENTE]`** en titular, NIF y domicilio, en los 3 idiomas. Rellénalos con los datos del punto 1.2 y quita las marcas `<mark>`. También hay un `[PENDIENTE: plazo concreto]` en «Cuánto tiempo los guardamos»: usa el mismo criterio que la web de productos, es decir, **formularios: hasta resolver la solicitud y como máximo 2 años**. El proveedor de correo es **Google Workspace (Google, EE. UU., con el Marco de Privacidad de Datos UE-EE. UU.)**, igual que figura en la web de productos. Busca y resuelve **todas** las marcas PENDIENTE/PENDING de `legal.mjs` en los 3 idiomas y enumera cuáles eran. Si el texto `pending` ya no se usa, elimínalo. No cambies el resto de la política.

### 3.3 WhatsApp
- En la página de **Contacto**, junto al correo (bloque `facts`), añade WhatsApp con enlace `wa.me` y un texto prellenado corto en el idioma de la página.
- En el **pie**, columna Contacto, también.
- Nada de botones flotantes.

### 3.4 Bloque «En los medios» (reportaje de Baleares en Línea)
- **Datos** en `pages.mjs` (por ejemplo `PRESS = [{ medio, tipo, titular, url, fecha }]`), preparado para añadir más apariciones en el futuro. Titular y medio no se traducen: son literales. Lo que sí va en 3 idiomas son las etiquetas («En los medios» / «In the press» / «In den Medien», «Reportaje» / «Feature» / «Reportage», «Leer el reportaje» / «Read the feature» / «Reportage lesen») y una línea de contexto. En inglés y alemán, aclara que el artículo está en castellano.
- **Dónde:**
  - en la **portada**, un bloque corto justo antes o después de «Sobre Engrana», porque refuerza la confianza en el momento justo;
  - en la página **Sobre Engrana**, una mención.
  - Explica tu elección en una línea.
- **Cómo:** la tarjeta de recorte de prensa descrita en 1.3. El enlace abre en otra pestaña con `target="_blank" rel="noopener"`. Nada de incrustar la web del diario ni cargar nada suyo: por las cookies y por velocidad.
- Si la lista `PRESS` está vacía, no se pinta nada.
- Opcional, si queda natural: añade en el JSON-LD de la organización `subjectOf` con un `NewsArticle` (headline, url, datePublished 2026-12-11, publisher Baleares en Línea).

### 3.5 Datos estructurados
En `orgLd()` (JSON-LD `ProfessionalService`), si encaja, añade `sameAs` con la URL de la web de productos. Nada más: no inventes valoraciones, horarios ni dirección distinta.

---

### 3.6 Las capturas reales, bien a la vista
- En la portada, el bloque «Proyectos reales» tiene que **enseñar las capturas** de INOX-BRICO (`inox-panel-comercial`) y Taxi 25 Muro (`taxi25-panel`) de forma que se vean como lo que son: **pantallas de software real en uso**. Por ejemplo, dentro de un marco sencillo de ventana de aplicación (barra superior con tres puntos), como en la pieza «Trabajo que ya está en marcha» de la campaña de prensa. Al lado, nombre del proyecto y una frase de qué hace.
- **Gaspar Picó SL** no tiene captura. Si aparece junto a los otros dos, usa `muro-aerea` con un rótulo honesto del tipo «Muro · imagen de la zona», nunca una pantalla inventada.
- Debajo, una nota pequeña: «Capturas reales con los datos de clientes difuminados.» (en los 3 idiomas).
- En las fichas de proyecto (`pageProject`) ya salen; revisa solo que el marco y la nota sean coherentes con la portada.
- `alt` descriptivos en los 3 idiomas, sin datos de clientes.
- Para el bloque de prensa (3.4) puedes usar `muro-aerea` como imagen, igual que la campaña de prensa.

## 4. Reglas técnicas (las mismas de siempre)

- Todo lo que venga de datos y vaya a HTML pasa por `esc()`, salvo los campos que ya se pintan con `em()` (titulares con `*palabra*`).
- Textos **siempre en los 3 idiomas**, dentro de `web/content/*.mjs`.
- **Cookies:** la web principal solo carga Google Ads tras aceptar cookies. No añadas nada que cargue de terceros sin consentimiento (nada de incrustar el artículo, ni fuentes, ni iframes).
- Tiene que seguir pasando `npm run qa`: sin enlaces rotos, sin desbordamiento en móvil, un solo `h1` por página, `alt` en imágenes, `hreflang` correcto.
- **Cada función declarada una sola vez.** Antes de entregar, comprueba que todo pasa `node --check`. En dos entregas anteriores venían funciones duplicadas y no arrancaba.
- No toques `netlify/functions/`, los formularios, el diagnóstico ni nada que no esté en este encargo.

---

## 5. Formato de entrega

1. **Una propuesta breve primero** (máx. 15 líneas): dónde va cada bloque, cómo resuelves el ancho del menú y dónde pones el artículo. **Espera el «ok» de Jaume** antes del código.
2. Después, el código (todo en tu respuesta; si es muy largo, divídelo en varios mensajes y termina con «fin»):
   - Funciones COMPLETAS que cambies de `web/build.mjs` (`header`, `footer`, `pageHome`, `pageContact`, `orgLd`… solo las que toques).
   - Los bloques completos que cambies de `web/content/site.mjs`, `pages.mjs` y `legal.mjs`, en los 3 idiomas.
   - El CSS nuevo o modificado, indicando dónde va.
3. Nada más: no reescribas archivos enteros ni funciones que no cambies.

---

## Lo que falta (lo aporta Jaume)

- **Fecha del reportaje:** confirmada, 11 de diciembre de 2026.
- **Imágenes:** usa las del punto 1.4. No uses fotos de banco de imágenes con personas posando para ilustrar «el equipo»: Engrana es una sola persona y quedaría falso.

---

## ANEXO A — Quién es Engrana (contexto completo, 10 de diciembre de 2026)

> Escrito antes de lanzar la web de productos: lo que dice sobre ella o sobre «pendientes» puede estar superado por la sección 1 de este encargo, que es lo vigente. Úsalo para entender el tono, la historia, los proyectos reales y las normas de honestidad.

#### 0. Resumen en 15 líneas

- **Engrana** es una empresa unipersonal de «ingeniería digital» / tecnología aplicada fundada por **Jaume Moranta**, con base en **Muro** (Pla de Mallorca, Illes Balears, España). Web: `engrana-mallorca.com`. Correo: `info@engrana-mallorca.com`.
- Lema: «Tu empresa no necesita trabajar más. Necesita que todo funcione mejor.» Claim del pie: «Ingeniería digital para empresas que quieren trabajar mejor.»
- Ofrece 5 servicios: **automatización empresarial**, **sistemas comerciales/CRM a medida**, **IA aplicada**, **desarrollo de apps y webs**, **marketing digital**.
- Jaume **no viene de una agencia ni de programar**: viene del **trabajo comercial B2B** en una distribuidora de suministro industrial (tornillería inoxidable) y de conocer **desde dentro un negocio familiar de distribución agrícola** en Mallorca.
- Tiene **3 proyectos reales**: INOX-BRICO (CRM/pipeline comercial a medida, en uso diario), Gaspar Picó SL (digitalización de pedidos de una distribuidora agrícola de Mallorca, en curso) y Taxi 25 Muro (app web móvil para una empresa de taxi, base implementada).
- Ha construido una **web trilingüe (ES/EN/DE)** muy cuidada (6 versiones en ~5 semanas), un **diagnóstico interactivo de automatización** como herramienta de captación, un **sistema de envíos de correo desde Google Sheets + Gmail** con panel propio y seguimiento de quién hace el test.
- Ha producido una **serie de vídeo documental corta, «Lo que está cambiando»** (2 episodios de ~2:30 sobre IA en empresas), con voz clonada/sintética (ElevenLabs), metraje de Adobe Stock, 2 planos generados con IA (Runway) y un **motor de montaje propio en Python** (Skia + OpenCV + FFmpeg) que sustituye a After Effects/Premiere, más textos para Instagram, LinkedIn, Facebook y YouTube.
- Habla **mallorquín/catalán, castellano, inglés y alemán** (y la web y el marketing están pensados para esos idiomas, clave en Mallorca por el turismo y los residentes extranjeros).
- Principios: cercanía, trato directo, honestidad (nada de métricas infladas ni testimonios falsos), revisión humana en todo lo que tiene consecuencias, herramientas y datos propiedad del cliente, precio cerrado antes de empezar.
- **Limitación reconocida por el propio Jaume (motivo de este documento)**: los proyectos de automatización en empresas requieren **mucho trabajo, mucho tiempo y mucha confianza** de la gente. Busca negocios **más sencillos de vender y ejecutar** en Mallorca (por ejemplo, contenido para Instagram/historias) donde pueda aprovechar todo lo que ya sabe hacer.

---

#### 1. Quién es Jaume y de dónde viene Engrana

- **Fundador**: Jaume Moranta. Engrana es él: «cuando trabajas con Engrana, hablas directamente con quien diseña y construye la solución».
- **Ubicación**: Muro, en el Pla de Mallorca (zona agrícola del interior-norte de la isla, cerca de la bahía de Alcúdia / Can Picafort / Playa de Muro, zona muy turística en verano). Trabaja en toda Mallorca en persona y también a distancia.
- **Origen profesional** (texto de la web, «Sobre Engrana»):
  - «Engrana no nace en una agencia: nace del trabajo comercial entre empresas en una distribuidora de suministro industrial y de conocer desde dentro un negocio familiar de distribución en Mallorca. Llamadas de prospección, solicitudes de precio, ofertas que dependen de un proveedor, seguimientos que se olvidan. De ese día a día salieron los primeros sistemas que hoy enseñamos como casos reales.»
  - «Vemos cada día distribuidoras, talleres, comercios y empresas familiares que hacen un trabajo excelente pero pierden horas con papeles, llamadas y hojas de cálculo que nadie actualiza.»
- **Identidad local**: bloque en mallorquín en la web: «Som d’aquí. Parlam clar.» — «Venim a veure’t» (vamos a tu empresa), «Sense paraules rares» (sin tecnicismos, en mallorquín, castellano, inglés o alemán), «Sense sorpreses» (precio antes de empezar), «Sempre a prop» (si algo falla, lo arreglamos).
- **Filosofía**: «No se trata de incorporar tecnología por incorporarla. Se trata de conseguir que las empresas trabajen mejor.» Frase de marca: «Un engranaje no hace ruido: hace que todo gire.»
- **Frases semanales publicadas** («Una idea a la semana», sección Filosofía):
  - 01 (4 nov 2026): «Tu tiempo vale más que copiar y pegar.» — «No se trata de ir más rápido, sino de dejar de hacer lo que ya no necesitas hacer.»
  - 02 (9 nov 2026): «Lo repetitivo, para las máquinas.» (en inglés: «Repetitive for the machines») — «Tu talento no está en copiar datos, sino en lo que solo tú sabes hacer.»
- **Seis principios** de la portada: Cercanía · Capacidad técnica (desarrollamos nuestras propias herramientas) · Conocimiento comercial (venimos de vender, no solo de programar) · A medida (con vuestras fases y vuestro vocabulario) · Trato directo · Acompañamiento.
- **Datos legales pendientes**: NIF, domicilio, titular, plazos de conservación… están marcados como PENDIENTE en la política de privacidad (bloqueo legal antes de hacer captación masiva).
- **No hay foto del fundador** todavía en la web (se usa un monograma «JM»); está en la lista de grabaciones pendientes.

---

#### 2. Cronología de todo lo hecho (octubre–diciembre 2026)

| Fecha | Qué se hizo |
|---|---|
| 27 oct – 4 nov | Primera web subida a mano a GitHub (HTML suelto): portada, automatización, correo profesional, marketing, sobre nosotros, artículo de blog «5 señales de que tu web te está haciendo perder clientes», logos claro/oscuro, plantilla de artículo, guía `COMO-EDITAR.md`. |
| 4 nov | Primera frase de la sección Filosofía. |
| 8 nov | Proyecto **Taxi 25 Muro** añadido. **Rediseño completo** (v2). |
| 9 nov | Arquitectura de **páginas independientes con URLs limpias** y **SEO técnico** (sitemap, robots, redirecciones 301, datos estructurados). Frase de filosofía nº 02. |
| 10 nov | Página `/ayuda/` sobre la **ayuda de digitalización 2027 de Baleares** («Ayuda de hasta 6.000 € para digitalizar tu empresa en Baleares»), con cuenta atrás y comprobador de requisitos. (Retirada después, en la v5.) |
| 12 nov | **Rediseño v3**: nueva dirección de arte y composición propia por página; foto real de almacén de fertilizantes como fondo del sector distribución. |
| 14 nov | **Rediseño v4**: nueva dirección visual, **capturas reales anonimizadas** de los proyectos, SEO técnico. |
| 16 nov | **Diagnóstico de automatización interactivo** en `/diagnostico/` (8 preguntas, 3 minutos, resultado sin dar datos). Acceso desde la portada. **Sistema de envíos programados desde Google Sheets con panel de control** (Apps Script + Gmail). |
| 17 nov | Seguimiento de **enlaces personales** (`?ref=E-XXXXXX`): el panel sabe quién abrió el enlace, quién hizo el test (y su resultado) y quién pidió revisión. Función serverless en Netlify que reenvía estos eventos. |
| 20 nov | **Rediseño v5** hecho con la herramienta «Hallmark»: paleta clara (papel blanco, salvia, verde de marca, dorado), portada en formato **entrevista** (cada sección es una pregunta con su respuesta y su prueba), tipografías Bricolage Grotesque + Instrument Sans. Fotos reales de Muro (Wikimedia Commons, CC BY-SA 3.0). Retirada de `/ayuda/`. |
| 25 nov | **Episodio 01** de «Lo que está cambiando»: «La inteligencia artificial ya no solo responde. Ahora empieza a trabajar» (agentes de IA). Guion, locución con voz clonada de Jaume, subtítulos, portadas, textos para redes, motor de montaje, XML de Premiere. |
| 30 nov | **Episodio 02**: «La inteligencia artificial ya puede ver lo que tu empresa no ve» (visión artificial). Voz sintética femenina, 2 planos generados con Runway, fuentes verificadas, hoja de control de calidad. |
| 1 dic | **Web v6**: rediseño integral **trilingüe ES/EN/DE** con **generador estático propio sin dependencias** (Node), **nuevo diagnóstico** (12 preguntas con estimación de horas y euros), 67 páginas, QA automatizado con Playwright, Lighthouse 96–100. |

Toda la parte técnica se ha hecho trabajando con Claude (Claude Code) como copiloto de desarrollo y producción; Jaume dirige, decide, aporta el conocimiento del negocio y revisa.

---

#### 3. Los cinco servicios (cómo los explica Engrana)

##### 3.1 Automatización empresarial
- Promesa: «Que el trabajo administrativo deje de depender de la memoria de alguien.»
- Qué: pedidos, presupuestos, avisos y tareas administrativas alrededor de las herramientas que ya usan (correo, WhatsApp, formularios, hojas de cálculo), sin cambiarlo todo de golpe.
- Método: Entrada (todo en un registro único) → Preparación (reutilizar datos para presupuestos/albaranes) → Seguimiento (plazos y avisos) → Control (resumen diario/semanal).
- Herramientas: Gmail, Outlook, WhatsApp Business, Excel, Google Sheets, formularios web, ERP, programas de facturación, **n8n**, **Make**, **Google Apps Script**.
- Idea clave: «Se automatiza bien lo que consiste en mover, copiar, clasificar o recordar información. Lo que implica criterio se prepara para que una persona lo decida más rápido.»

##### 3.2 Sistemas comerciales y CRM a medida
- Promesa: «Que nadie tenga que preguntar en qué punto está cada oferta.»
- Pipelines de solicitudes → ofertas → pedidos y paneles diarios por comercial, con las fases y el vocabulario del cliente (no al revés).
- Por qué no un CRM genérico: «campos que nadie rellena, fases que no corresponden a cómo se vende… al final se vuelve a la hoja de cálculo».
- Pensado para equipos de 1 a 10 comerciales que venden por solicitud y oferta. Funciona en móvil (aplicaciones web).

##### 3.3 Inteligencia artificial aplicada
- Promesa: «IA para el trabajo de verdad, no para el escaparate.»
- Tareas acotadas: clasificar la bandeja compartida, extraer datos de pedidos en PDF, buscador sobre documentos propios, borradores de respuesta con el tono de la empresa.
- Siempre con **revisión humana** en precios, pedidos, pagos y compromisos con clientes. Se mide la fiabilidad con datos reales del cliente antes de ponerlo en marcha.
- «No vendemos chatbots genéricos ni prometemos sustituir a personas.»
- Modelos: Claude, GPT…, con configuraciones empresariales donde los datos no se usan para entrenar.

##### 3.4 Desarrollo de aplicaciones y webs
- Promesa: «Cuando la herramienta que necesitas no existe, la construimos.»
- Aplicaciones web (PWA) para móvil u ordenador, herramientas internas, webs rápidas y multilingües preparadas para Google.
- Método: pantallas primero (con datos de ejemplo) → primera fase útil → puesta en marcha → siguientes fases solo si el uso real lo justifica.
- El código y los datos son del cliente.

##### 3.5 Marketing digital
- Promesa: «Buenos clientes, poca visibilidad. Eso tiene arreglo.»
- Perfil de Empresa de Google completo, **sistema de petición de reseñas** en el momento justo, plan mensual de publicaciones en redes (Instagram, Facebook, LinkedIn), correos y recordatorios a clientes recurrentes, Google Ads cuando tiene sentido.
- En castellano, mallorquín/catalán, inglés y alemán. No compra reseñas ni seguidores.

(En versiones anteriores de la web también existía «Correo profesional»: correo con dominio propio, configurado y ordenado.)

##### Proceso de trabajo (igual para todo)
1. Nos conocemos (en persona, videollamada o correo).
2. Analizamos los procesos (por dónde entra el trabajo, qué se copia a mano, dónde se pierde información).
3. Diseñamos y **demostramos con datos de ejemplo** antes de conectar, con alcance y precio cerrados.
4. Implementamos por fases, formamos al equipo y acompañamos.

---

#### 4. Proyectos reales (con su estado honesto)

##### 4.1 INOX-BRICO — sistema comercial a medida (EN USO)
- Distribuidora de tornillería y fijaciones de **acero inoxidable** con sede en **Valencia** (calidades A2, A4, Duplex, Superduplex; normas DIN/ISO). Es el entorno comercial del que viene Jaume.
- Problema: información repartida entre bandejas de correo, la hoja de contactos y notas de cada comercial; cada solicitud implica consultar proveedores, ofertar y hacer seguimiento. **Requisito: la hoja de contactos (Google Sheets) debía seguir siendo la base**, sin migrar a otro programa.
- Construido (todo en uso diario):
  1. **Pipeline comercial** por fases: pendiente → entrada → procesando → sondeo (proveedor) → ofertado → confirmado → enviado → entregado, con plazo por fase y avisos en rojo de vencimiento.
  2. **Proveedores y tareas**: solicitudes que esperan a un proveedor, etiquetas de siguiente acción, filtro por comercial.
  3. **Panel «Hoy»**: llamadas del día y de la semana, correos por atender, agenda, siguientes llamadas.
  4. **Completar fichas**: cola de empresas sin web/teléfono/correo que se guarda en la hoja.
  5. **Modo llamadas**: te sirve la siguiente empresa a llamar con su ficha (prospección telefónica).
  6. **Registro de correos**: correos y envíos anotados automáticamente en la hoja de contactos.
- Capturas reales anonimizadas en la web. Sin porcentajes de mejora publicados (no hay medición formal).

##### 4.2 Gaspar Picó SL — digitalización de pedidos (EN CURSO)
- **Empresa familiar de Mallorca** que distribuye **fertilizantes y productos para el campo** (mayorista, clientes de toda la isla). Es el «negocio familiar de distribución» que Jaume conoce desde dentro.
- Problema: pedidos por teléfono, WhatsApp y correo, anotados a mano; difícil saber qué está pendiente/preparado; en temporada alta todo depende de que nadie olvide nada.
- Plan: registro único de pedidos con estado (en desarrollo) · comunicaciones ordenadas por clientes/proveedores/administración (en desarrollo) · documentos digitales por pedido (previsto) · avisos de pedidos pendientes (previsto).
- No se muestran capturas hasta que haya pantallas en uso.

##### 4.3 Taxi 25 Muro — app web móvil (BASE IMPLEMENTADA)
- Empresa de **taxi de Muro** con varios taxistas.
- Problema: viajes, caja y gastos apuntados a mano; la administración tenía que reunirlo todo.
- Implementado: identidad visual propia, acceso por usuario (taxistas + administración, sesión recordada en el móvil), resumen de administración (facturado hoy, viajes del día, resumen por taxista).
- Previsto: reservas y hojas de ruta, caja y gastos por vehículo, facturación desde el móvil.

---

#### 5. La web de Engrana (lo técnico, porque demuestra capacidades)

##### 5.1 Web v6 (la actual)
- **Generador estático propio sin dependencias** (Node ≥ 18): los textos viven en módulos (`site`, `pages`, `services`, `projects`, `episodes`, `posts`, `diagnostic`, `legal`) con cada bloque en `es`, `en`, `de`; `build.mjs` genera plantillas, SEO, JSON-LD, sitemap, redirecciones y cabeceras en `dist/`, que publica **Netlify**.
- **67 páginas** (22 por idioma + 404): portada de 10 bloques, Soluciones + 5 servicios (problema, hoy/con Engrana, por qué, cómo, beneficios, ejemplo, herramientas, FAQ), Proyectos + 3 casos, «Lo que está cambiando» + 2 episodios (vídeo, fuentes, notas, transcripción traducida), Sobre Engrana, Blog, Diagnóstico, Contacto, Gracias, Privacidad.
- **Multilingüe de verdad**: URLs con slugs traducidos (`/es/soluciones/automatizacion-empresarial/`, `/en/solutions/business-automation/`, `/de/loesungen/prozessautomatisierung/`), selector que lleva a la página equivalente, `hreflang` + `x-default`, sitemap con alternativas, redirección por idioma del navegador.
- **SEO**: canonical, Open Graph por idioma, JSON-LD (`ProfessionalService` en Muro, `Service` + `FAQPage`, `VideoObject`, `BlogPosting`, `BreadcrumbList`…), redirecciones 301 de todas las URLs antiguas.
- **Calidad medida**: Lighthouse móvil rendimiento 96–98, accesibilidad 100, buenas prácticas 100, SEO 100; CLS ≈ 0. Rastreo automático con Playwright: sin errores de consola, sin enlaces rotos, un solo h1, alt en todas las imágenes, sin desbordamiento a 375 px. **43/43 pruebas** automáticas.
- **Formularios**: Netlify Forms + validación en navegador (3 idiomas) + revalidación en servidor (función `submission-created`), honeypot antispam, reenvío opcional a webhook.
- **Cookies/medición**: nada de Google se carga sin consentimiento; con él, etiqueta de Google Ads `AW-18540834573` (y GA4 opcional). Eventos: `generate_lead`, `contact_email_click`, `diagnostic_complete`.
- **Medios**: imágenes en AVIF/WebP/JPG a 640/1280/1920 px; vídeo de fondo en portada (escritorio y móvil, sin audio, se pausa con «movimiento reducido» o ahorro de datos). Herramienta propia `media.py` regenera todo. Fotos reales de Muro, capturas reales anonimizadas, material de Adobe Stock licenciado como provisional (sin personas generadas por IA).
- **Identidad v6**: verde profundo `#082820`/`#103D33`, crema `#F5F3EC`, oro `#E5A52F` en acentos; tipografías Manrope + Newsreader cursiva (autoalojadas); logotipo original con un engranaje.
- **Plan de vuelta atrás** documentado (despliegue anterior en Netlify y web antigua intacta en el repositorio).

##### 5.2 Pendientes de la web (según el informe del 1 de diciembre)
- Completar datos legales (NIF, domicilio…).
- Revisar textos EN/DE y la historia de «Sobre Engrana».
- Verificar en un despliegue real que los formularios llegan al correo.
- Grabar material propio (lista en `GRABACIONES.md`): vídeo de portada en una nave/almacén real, retrato de Jaume en Muro, fotos de Gaspar Picó, taxista usando la app, presentación de Jaume a cámara para futuros episodios…

---

#### 6. Herramientas de captación construidas

##### 6.1 Diagnóstico de automatización (versión 1, `/diagnostico/`)
- 8 preguntas, ~3 minutos, **resultado al instante sin pedir datos**. 4 dimensiones (solicitudes, presupuestos, seguimiento, información), puntuación 0–24, niveles, «oportunidad principal» y recomendaciones; contexto según sector y tamaño.
- Formulario opcional para pedir una revisión, con consentimiento registrado (fecha, texto, versión de la política), casilla de comunicaciones comerciales opcional y desmarcada.
- Parámetros `utm_*` para medir campañas. 27 pruebas automáticas.

##### 6.2 Diagnóstico v2 (en la web v6)
- 12 preguntas progresivas (sector, tamaño, personas en oficina, solicitudes/semana, canales, cómo se hacen presupuestos, cuántos, seguimiento, horas en Excel, CRM, tareas administrativas repetidas, herramientas usadas).
- Informe visual: **rango de horas recuperables por semana y año**, coste en € (editable), equivalente en personas a jornada completa, margen por áreas, madurez digital, prioridades y conexiones posibles con sus herramientas.
- **Supuestos visibles y editables** con recálculo instantáneo y fórmula explicada; tope de prudencia del 35 % de las horas de oficina; aviso de que no es una promesa de ahorro. Guardar como PDF. Todo se calcula en el navegador (sin IA simulada).

##### 6.3 Panel de envíos (Google Sheets + Gmail + Apps Script)
- Panel visual dentro de Google Sheets (también a pantalla completa como web app): contactos, plantillas con variables (`{{Nombre}}`, `{{Empresa}}`…), vista previa, modo prueba, **envío programado** en tandas pequeñas (lunes–viernes, 9–18 h, límite diario), **un único seguimiento en el mismo hilo** a quien no responde, detección de respuestas y de «BAJA», lista de bajas.
- Solo se envía a contactos que **han pedido la información o aceptado recibirla** (campo obligatorio de cómo lo autorizaron). Respeta RGPD/LOPDGDD/art. 21 LSSI.
- Conectado con la web: cada contacto lleva un enlace personal `ref=E-XXXXXX`; el panel registra **abrió el enlace / hizo el test (con resultado) / pidió revisión**. Función serverless `diagnostico-evento` en Netlify que valida y reenvía sin exponer claves.

##### 6.4 Mensajes de captación redactados
- LinkedIn (primer mensaje pidiendo permiso, nota de conexión corta, cuando piden el enlace, un único recordatorio), email para quien lo pidió, publicación en LinkedIn, respuesta tras una solicitud de revisión proponiendo llamada de 20 minutos.
- Ejemplo de gancho: «¿Cuánto tiempo pierde tu empresa en tareas que podrían funcionar solas? Pedidos que llegan por WhatsApp, correo y teléfono. Presupuestos que se rehacen desde cero. Seguimientos que dependen de que alguien se acuerde.»

---

#### 7. Producción audiovisual: serie «Lo que está cambiando»

Serie de **documentales breves (~2:30)** sobre IA, automatización y transformación de empresas: «Ideas, descubrimientos y aplicaciones reales… con fuentes verificadas y transcripción completa.» Firma final: «Esto es Engrana. Y esto es lo que está cambiando.»

##### Episodio 01 — «La inteligencia artificial ya no solo responde. Ahora empieza a trabajar» (25 nov 2026, 2:35)
- Tema: de asistentes que contestan a **agentes que ejecutan tareas**. Ejemplo: en una distribuidora industrial, un agente lee el correo del cliente, extrae los datos, consulta otros sistemas, prepara respuesta, registra en el CRM y deja tarea al comercial; precios, pedidos, pagos y compromisos los aprueba una persona.
- Fuentes: Anthropic «Building effective agents», guía práctica de agentes de OpenAI, guardrails y aprobaciones humanas de OpenAI, Model Context Protocol.
- Voz: **voz clonada de Jaume en ElevenLabs** (multilingual v2), una sola toma, 364/364 palabras verificadas con transcripción automática.
- 14 clips de Adobe Stock en 4K + música de Adobe Stock; diseño sonoro sintetizado por código.

##### Episodio 02 — «La inteligencia artificial ya puede ver lo que tu empresa no ve» (30 nov 2026, 2:26)
- Tema: **visión artificial**. Caso Hitachi (prueba de concepto con Google Cloud en la fábrica de Omika, Japón, inspección de terminales crimpados, ~100 imágenes de muestra, 13 % de falsos avisos), LG Electronics (inspección visual con IA en producción), aplicaciones posibles en almacenes (mercancía, embalajes dañados), flujo cámara → alerta → incidencia → revisión humana, y límites (luz, ángulos, datos).
- Voz: la clonada fue rechazada por cambio de plan de ElevenLabs → voz de biblioteca femenina «Francesca Dari – Warm & Natural», editada (pausas, +5 % de velocidad sin cambiar tono).
- **2 planos generados con Runway** (Kling 3.0 Pro) que no existían en Adobe Stock; 15 clips de Stock en 4K.
- Honestidad editorial: rótulos de «Recreación con imágenes de archivo» y «Aplicaciones posibles»; matriz de verificación de cada afirmación.

##### Cómo se producen (capacidad diferencial)
- **Motor de montaje propio** en Python (Skia para grafismo vectorial, OpenCV, FFmpeg): motion graphics, Ken Burns, etalonaje, grano, recuadros de detección que siguen objetos, subtítulos palabra a palabra, composición y exportación. Sustituye a After Effects/Premiere.
- Salidas: máster **vertical 1080×1920** (Reels/TikTok/Shorts) y **horizontal 1920×1080** (YouTube/LinkedIn), 30 fps, −14 LUFS; versiones ligeras para redes; portadas 9:16, 4:5 y 16:9; SRT; **XML para Premiere Pro** con pistas separadas (metraje, capa de grafismo con alfa, voz, música, efectos) para que un editor humano pueda retocar.
- Textos listos para **Instagram (Reel), LinkedIn, Facebook y YouTube** (descripción, hashtags, primer comentario con fuentes, aviso de contenido con IA).
- Control de calidad con hojas de fotogramas.
- Herramientas conectadas: ElevenLabs (voz, transcripción), Adobe Stock, Runway, y disponibles también Canva, Adobe Express, HeyGen/HyperFrames.

---

#### 8. Inventario de conocimientos y habilidades demostradas

**Negocio y venta**
- Venta B2B por solicitud/oferta, prospección telefónica, seguimiento comercial, trato con proveedores.
- Conocimiento interno de distribución industrial (inoxidable) y distribución agrícola familiar en Mallorca.
- Redacción comercial clara, sin tecnicismos, en 4 idiomas; mensajes de captación respetuosos y legales.

**Tecnología**
- Webs estáticas rápidas, multilingües, con SEO técnico serio, accesibilidad y rendimiento de 96–100.
- Netlify (despliegues, Forms, funciones serverless, redirecciones, cabeceras).
- Google Workspace como plataforma: Google Sheets como base de datos/CRM, Apps Script, Gmail automatizado, paneles web dentro de Sheets.
- Aplicaciones web móviles (PWA) con accesos por usuario.
- Automatización con n8n / Make / Apps Script; webhooks.
- IA aplicada: agentes, clasificación y extracción de datos, borradores, visión artificial (a nivel divulgativo y de diseño de soluciones), criterios de revisión humana y privacidad.
- Pruebas automatizadas, QA con Playwright, Lighthouse.

**Contenido y medios**
- Guion de vídeo divulgativo breve, verificación de fuentes.
- Voz con IA (clonación de voz propia, voces de biblioteca), transcripción y subtítulos sincronizados.
- Vídeo generado con IA (Runway/Kling) integrado con metraje real.
- Motion graphics y montaje programático; formatos vertical y horizontal; portadas.
- Copywriting para Instagram, LinkedIn, Facebook, YouTube.
- Fotografía/imagen web optimizada, anonimización de capturas, licencias (Adobe Stock, Creative Commons).
- Marketing local: Perfil de Empresa de Google, reseñas, Google Ads con consentimiento.

**Valores y estilo**
- Honestidad radical (estado real de cada funcionalidad, nada inventado), trato cercano, local («Som d’aquí»), precio cerrado, propiedad de datos para el cliente, cumplimiento legal (RGPD, LSSI).

---

## ANEXO B — Cómo está hecha la web principal (README de `web/`)

Generador estático **sin dependencias** (Node ≥ 18). Los textos viven en `web/content/`, los recursos en `web/assets/` y el resultado se genera en `dist/`, que es lo único que publica Netlify.

```bash
npm run build      # node web/build.mjs  → dist/
npm test           # pruebas del motor del diagnóstico y de la función de formularios (43)
npm run qa         # build + rastreo con Playwright: enlaces, consola, h1, alt, hreflang, desbordamiento móvil
node web/tools/og.mjs      # regenera las imágenes para redes (og-es/en/de.jpg)
python3 web/tools/media.py # regenera imágenes y vídeos de portada (necesita las fuentes originales, ver abajo)
```

Para verla en local: `npm run build && cd dist && python3 -m http.server 8765` → http://127.0.0.1:8765/es/
(las redirecciones de `_redirects` solo funcionan en Netlify).

#### Estructura

| Ruta | Qué es |
|---|---|
| `web/content/site.mjs` | Datos de empresa, idiomas, **rutas por idioma** (`ROUTES`) y textos de interfaz (menú, pie, formularios, cookies). |
| `web/content/pages.mjs` | Portada (10 bloques), Sobre Engrana, índices, contacto, gracias, ideas de la semana. |
| `web/content/services.mjs` | Las 5 soluciones (problema, hoy/con Engrana, por qué, cómo, beneficios, ejemplo, herramientas, FAQ). |
| `web/content/projects.mjs` | Proyectos reales con el estado de cada funcionalidad: `live`, `dev`, `planned`. |
| `web/content/episodes.mjs` | «Lo que está cambiando»: vídeo, fuentes, notas de producción y transcripción en 3 idiomas. |
| `web/content/posts.mjs` | Blog. |
| `web/content/diagnostic.mjs` | Preguntas e informe del diagnóstico. |
| `web/content/legal.mjs` | Privacidad y cookies (con datos **PENDIENTES**). |
| `web/build.mjs` | Plantillas, SEO, JSON-LD, sitemap, `_redirects`, `_headers`, robots. |
| `web/assets/css/site.css` | Sistema de diseño completo (tokens en `:root`). |
| `web/assets/js/site.js` | Menú, cabecera, animaciones, vídeo de portada, formularios, cookies. |
| `web/assets/js/diag-engine.mjs` | Motor del diagnóstico (puro, probado en `tests/diagnostico-v2`). |
| `web/assets/js/diagnostico.js` | Interfaz paso a paso e informe. |
| `web/assets/media.json` | Manifiesto de imágenes (tamaños, tipo: `real`, `captura`, `propio`, `archivo-licenciado`). |

##### Tareas habituales

- **Cambiar un texto**: edítalo en `web/content/*.mjs` (cada bloque tiene `es`, `en`, `de`). En los titulares, `*palabra*` sale en cursiva dorada/verde.
- **Añadir un artículo**: añade la ruta en `ROUTES` (site.mjs) con su slug en los 3 idiomas y el artículo en `posts.mjs`.
- **Añadir un episodio**: vídeo en `web/assets/video/`, portada en `web/assets/img/` (vía `media.py` o a mano con los 3 formatos y anchos del manifiesto), ruta en `ROUTES` y entrada en `episodes.mjs`.
- **Añadir un proyecto**: ruta + entrada en `projects.mjs`. Marca cada funcionalidad como `live`, `dev` o `planned`. No pongas métricas que no se puedan demostrar.
- **Sustituir una imagen de archivo por una propia**: genera los anchos con `media.py` (o con cualquier herramienta) con el mismo nombre y cambia `kind` a `real` en `media.json`.

#### Idiomas y SEO

- URLs `/es/`, `/en/`, `/de/` con slugs traducidos. El selector `ES | EN | DE` lleva a la **página equivalente**.
- Cada página tiene canonical, `hreflang` (es, en, de y `x-default` → español), Open Graph con `og:locale` y alternativas, y JSON-LD: `ProfessionalService` (solo localidad Muro, sin calle inventada), `BreadcrumbList`, `Service` + `FAQPage` en soluciones, `VideoObject` en episodios, `BlogPosting`, `ContactPage`, `AboutPage`.
- `sitemap.xml` con alternativas `xhtml:link` por idioma.
- `/` redirige a `/en/` o `/de/` según el idioma del navegador y, si no, a `/es/` (301).
- Todas las URLs antiguas redirigen con 301 a su equivalente (`_redirects` generado en `build.mjs`, función `redirects()`).

#### Formularios

Todos los formularios de la web nueva usan **el mismo formulario de Netlify, `diagnostico`** (el que ya recibía mensajes en la web anterior), con estos campos: `nombre, empresa, correo, telefono, sector, mensaje, privacidad, servicio, pagina-origen, idioma, tipo, informe` + honeypot `empresa-web`.

- `tipo=contacto` → página de contacto (envío normal y página de gracias por idioma).
- `tipo=informe-diagnostico` → solicitud del informe desde el diagnóstico (envío AJAX); `informe` lleva el resumen del cálculo, las respuestas y los supuestos, para que una persona lo revise.
- Validación en el navegador (mensajes en 3 idiomas) y **revalidación en servidor** en `netlify/functions/submission-created.js` (`validarContacto`). Netlify Forms aplica además su filtro antispam y el honeypot.
- Si se define `CONTACTO_WEBHOOK_URL` en Netlify, los envíos válidos se reenvían también allí (sin claves en el navegador).
- **Verificación pendiente (humana)**: en Netlify → Forms → `diagnostico` → *Form notifications*, comprobar que el aviso por correo va a `info@engrana-mallorca.com`, y hacer un envío real desde la vista previa del despliegue. La API disponible no permite leer esa configuración.

La herramienta de diagnóstico **anterior** (`/diagnostico/`, formulario `diagnostico-automatizacion` con reenvío a Google Apps Script) se conserva intacta y se sigue publicando, porque puede estar enlazada desde campañas. Cuando la nueva esté validada, se puede redirigir `/diagnostico/` → `/es/diagnostico/` añadiendo una línea forzada (`301!`) en `redirects()`.

#### Cookies y medición

Sin consentimiento no se carga nada de Google. Al pulsar «Aceptar» se carga la etiqueta `AW-18540834573` (y GA4 si se rellena `SITE.ga4`). La elección se guarda en `localStorage` (`cookies-engrana`, la misma clave que la web anterior) y se puede cambiar desde «Configurar cookies» en el pie. Eventos: `generate_lead`, `contact_email_click`, `diagnostic_complete`.

#### Medios

- **Fotografías reales**: Muro (aérea y vista), almacén de fertilizantes (contexto sectorial), tarjetas de ideas.
- **Capturas reales anonimizadas**: INOX-BRICO (pipeline, panel «Hoy»), Taxi 25 Muro (acceso, administración).
- **Material propio**: portadas y vídeos de los episodios 01 y 02.
- **Archivo licenciado (provisional)**: los fotogramas `st-*` y el vídeo de portada proceden de clips documentales de Adobe Stock licenciados (sin personas generadas por IA). Se usan dentro de la web, no se redistribuyen sueltos. Sustitúyelos por grabación propia (ver `docs/web-v6/GRABACIONES.md`).
- Vídeo de portada: `portada-escritorio.mp4` (1600×900, 3,1 MB, 18,8 s) y `portada-movil.mp4` (720×1280, 1,9 MB), sin audio, con póster AVIF/WebP/JPG; no se reproduce con *reduced motion* ni con ahorro de datos, y tiene botón de pausa.
- `web/tools/media.py` reconstruye todo desde las carpetas originales (`ENGRANA_EPISODIO_0X`, clips de Stock fuera del repositorio).

#### Plan de vuelta atrás

1. La web anterior sigue entera en la raíz del repositorio (no se ha borrado ningún archivo) y en el historial de Git.
2. Despliegue de producción anterior a este cambio en Netlify: **`6b00a4dfbb927938de6d9301`**. Para volver en un minuto: Netlify → Deploys → ese despliegue → *Publish deploy*.
3. Para volver por código: borrar `netlify.toml` (Netlify vuelve a publicar la raíz tal como estaba).

---

## ANEXO C — Funciones de `web/build.mjs` que vas a tocar (versión más reciente)

### `header()`
```javascript
function header(lang, key, altMap, theme) {
  const u = UI[lang];
  const n = u.nav;
  const cur = (k) => (key === k || (key && key.startsWith(k === 'solutions' ? 'svc-' : k === 'projects' ? 'prj-' : k === 'changing' ? 'ep-' : '§')) ? ' aria-current="page"' : '');
  const mega = SERVICES.map((s) => `<li><a href="${route(s.key, lang)}"><span class="mega-num">${s.num}</span><span><strong>${esc(s[lang].name)}</strong><small>${esc(s[lang].short)}</small></span></a></li>`).join('');
  const langs = LANGS.map((l) => (l === lang ? `<span class="lang-cur" aria-current="true" lang="${l}">${l.toUpperCase()}</span>` : `<a href="${altMap[l]}" hreflang="${l}" lang="${l}" title="${LANG_NAME[l]}">${l.toUpperCase()}</a>`)).join('<span aria-hidden="true" class="lang-sep">|</span>');
  return `<header class="site-header${theme === 'dark' ? ' on-dark' : ''}" data-header>
  <div class="wrap header-in">
    <a class="brand" href="${route('home', lang)}" aria-label="Engrana · ${esc(u.home)}">${logo('oscuro', 'logo-for-light')}${logo('claro', 'logo-for-dark')}</a>
    <nav class="nav" id="nav" aria-label="${esc(u.menu)}">
      <ul class="nav-list">
        <li class="nav-home"><a href="${route('home', lang)}"${key === 'home' ? ' aria-current="page"' : ''}>${esc(u.home)}</a></li>
        <li class="has-sub"><a href="${route('solutions', lang)}"${cur('solutions')}>${esc(n.solutions)}</a><button class="sub-toggle" type="button" aria-expanded="false" aria-controls="mega-${lang}"><span class="sr">${esc(n.solutions)}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
          <div class="mega" id="mega-${lang}"><ul>${mega}</ul><a class="mega-all" href="${route('solutions', lang)}">${esc(u.allSolutions)} ${ARROW}</a></div></li>
        <li><a href="${route('projects', lang)}"${cur('projects')}>${esc(n.projects)}</a></li>
        <li><a href="${route('changing', lang)}"${cur('changing')}>${esc(n.changing)}</a></li>
        <li><a href="${route('about', lang)}"${cur('about')}>${esc(n.about)}</a></li>
        <li><a href="${route('contact', lang)}"${cur('contact')}>${esc(n.contact)}</a></li>
      </ul>
      <div class="nav-extra">
        <div class="lang" role="group" aria-label="${esc(u.langLabel)}">${langs}</div>
        <a class="btn btn-gold btn-sm" href="${route('diagnostic', lang)}"><span>${esc(u.cta)}</span></a>
      </div>
    </nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-menu><span class="menu-lines" aria-hidden="true"><i></i><i></i></span><span class="menu-label" data-open="${esc(u.menu)}" data-close="${esc(u.close)}">${esc(u.menu)}</span></button>
  </div>
</header>`;
}
```

### `footer()`
```javascript
function footer(lang, altMap) {
  const u = UI[lang];
  const f = u.footer;
  const langs = LANGS.map((l) => (l === lang ? `<span aria-current="true">${LANG_NAME[l]}</span>` : `<a href="${altMap[l]}" hreflang="${l}" lang="${l}">${LANG_NAME[l]}</a>`)).join('');
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">${logo('claro', '', 40)}<p>${esc(f.claim)}</p><p class="foot-tag">${esc(u.tagline)}</p></div>
      <nav class="foot-col" aria-label="${esc(f.solutions)}"><h2>${esc(f.solutions)}</h2><ul>${SERVICES.map((s) => `<li><a href="${route(s.key, lang)}">${esc(s[lang].name)}</a></li>`).join('')}</ul></nav>
      <nav class="foot-col" aria-label="${esc(f.company)}"><h2>${esc(f.company)}</h2><ul>
        <li><a href="${route('projects', lang)}">${esc(u.nav.projects)}</a></li>
        <li><a href="${route('changing', lang)}">${esc(u.nav.changing)}</a></li>
        <li><a href="${route('about', lang)}">${esc(u.nav.about)}</a></li>
        <li><a href="${route('blog', lang)}">${esc(u.nav.blog)}</a></li>
        <li><a href="${route('diagnostic', lang)}">${esc(u.cta)}</a></li></ul></nav>
      <div class="foot-col"><h2>${esc(f.contact)}</h2><ul>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li>${esc(f.where)}</li><li>${esc(f.response)}</li>
        <li><a href="${route('contact', lang)}">${esc(u.nav.contact)} ${ARROW}</a></li></ul></div>
    </div>
    <div class="foot-bottom">
      <p>© ${YEAR} Engrana. ${esc(f.rights)}</p>
      <div class="foot-links"><a href="${route('privacy', lang)}">${esc(f.privacy)}</a><button type="button" class="linklike" data-cookie-settings>${esc(f.cookies)}</button></div>
      <div class="foot-langs" aria-label="${esc(u.langLabel)}">${langs}</div>
    </div>
  </div>
</footer>
<div class="cookie" role="dialog" aria-live="polite" aria-label="Cookies" hidden data-cookie>
  <p>${esc(u.cookies.text)} <a href="${route('privacy', lang)}#cookies">${esc(u.cookies.more)}</a></p>
  <div class="cookie-actions"><button type="button" class="btn btn-ghost btn-sm" data-cookie-reject>${esc(u.cookies.reject)}</button><button type="button" class="btn btn-sm" data-cookie-accept>${esc(u.cookies.accept)}</button></div>
</div>`;
}
```

### `pageHome()`
```javascript
function pageHome(lang) {
  const h = HOME[lang];
  const u = UI[lang];
  const N = h.connect.nodes;
  // Diagrama de conexión: nodos alrededor de un registro común (SVG accesible)
  const cx = 300, cy = 250, rx = 230, ry = 180;
  const nodes = N.map((label, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / N.length;
    return { label, x: Math.round(cx + rx * Math.cos(a)), y: Math.round(cy + ry * Math.sin(a)) };
  });
  const svg = `<svg class="connect-svg" viewBox="0 0 600 500" role="img" aria-labelledby="cx-t-${lang}"><title id="cx-t-${lang}">${esc(N.join(', '))} → ${esc(h.connect.center)}</title>
  <g class="cx-lines">${nodes.map((n, i) => `<path class="cx-line" style="--i:${i}" d="M${n.x} ${n.y} Q ${Math.round((n.x + cx) / 2 + (i % 2 ? 30 : -30))} ${Math.round((n.y + cy) / 2)} ${cx} ${cy}"/>`).join('')}</g>
  <g class="cx-pulses">${nodes.map((n, i) => `<circle r="3.5" class="cx-pulse" style="--i:${i}"><animateMotion dur="${3.2 + (i % 3) * 0.6}s" begin="${i * 0.45}s" repeatCount="indefinite" path="M${n.x} ${n.y} Q ${Math.round((n.x + cx) / 2 + (i % 2 ? 30 : -30))} ${Math.round((n.y + cy) / 2)} ${cx} ${cy}"/></circle>`).join('')}</g>
  <g class="cx-center"><circle cx="${cx}" cy="${cy}" r="62" class="cx-core-ring"/><circle cx="${cx}" cy="${cy}" r="50" class="cx-core"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" class="cx-core-t">${esc(h.connect.center)}</text></g>
  <g class="cx-nodes">${nodes.map((n, i) => { const w = Math.max(84, n.label.length * 9 + 30); return `<g class="cx-node" style="--i:${i}"><rect x="${n.x - w / 2}" y="${n.y - 19}" width="${w}" height="38" rx="19"/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle">${esc(n.label)}</text></g>`; }).join('')}</g>
</svg>`;

  const body = `
<section class="hero" aria-labelledby="hero-t">
  <div class="hero-media" aria-hidden="true">
    <picture class="hero-poster"><source media="(max-width: 700px)" type="image/avif" srcset="/assets/img/portada-poster-movil.avif"><source media="(max-width: 700px)" type="image/webp" srcset="/assets/img/portada-poster-movil.webp"><source media="(max-width: 700px)" srcset="/assets/img/portada-poster-movil.jpg"><source type="image/avif" srcset="/assets/img/portada-poster.avif"><source type="image/webp" srcset="/assets/img/portada-poster.webp"><img src="/assets/img/portada-poster.jpg" alt="" width="1600" height="900" fetchpriority="high" decoding="async"></picture>
    <video class="hero-video" muted playsinline loop preload="none" data-hero-video data-src-desktop="/assets/video/portada-escritorio.mp4" data-src-mobile="/assets/video/portada-movil.mp4" disablepictureinpicture></video>
    <div class="hero-shade"></div>
  </div>
  <div class="wrap hero-in">
    <h1 id="hero-t" class="display hero-title">${em(h.hero.h1)}</h1>
    <p class="hero-text">${esc(h.hero.text)}</p>
    <div class="hero-actions">${btn(route('diagnostic', lang), h.hero.cta1, 'btn btn-gold btn-lg')}${btn(route('projects', lang), h.hero.cta2, 'btn btn-line btn-lg')}</div>
    <p class="hero-tag">${esc(u.tagline)}</p>
  </div>
  <button class="hero-toggle" type="button" data-hero-toggle aria-pressed="false" hidden><span class="when-playing">${PAUSE}<span class="sr">${esc(u.pause)}</span></span><span class="when-paused">${PLAY}<span class="sr">${esc(u.playBg)}</span></span></button>
</section>

<section class="section problem" aria-labelledby="pb-t">
  <div class="wrap">
    <div class="split-head reveal"><p class="eyebrow">${esc(h.problem.eyebrow)}</p><h2 id="pb-t" class="h1">${em(h.problem.title)}</h2><p class="lead">${esc(h.problem.text)}</p></div>
    <div class="problem-grid">
      <ol class="problem-list">${h.problem.items.map(([t, d], i) => `<li class="reveal" style="--d:${i * 60}ms"><span class="pl-num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
      <div class="problem-photos">
        <figure class="ph ph-a reveal">${img('st-telefono', h.problem.captions[0], { sizes: '(min-width: 900px) 40vw, 100vw' })}<figcaption>${esc(h.problem.captions[0])}</figcaption></figure>
        <figure class="ph ph-b reveal">${img('st-hoja-calculo', h.problem.captions[1], { sizes: '(min-width: 900px) 30vw, 100vw' })}<figcaption>${esc(h.problem.captions[1])}</figcaption></figure>
      </div>
    </div>
  </div>
</section>

<section class="section dark connect" aria-labelledby="cx-t">
  <div class="wrap connect-in">
    <div class="connect-copy reveal"><p class="eyebrow">${esc(h.connect.eyebrow)}</p><h2 id="cx-t" class="h1">${em(h.connect.title)}</h2><p class="lead">${esc(h.connect.text)}</p>
      <ol class="cx-steps">${h.connect.steps.map(([t, d], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol></div>
    <div class="connect-fig" data-connect>${svg}<ul class="cx-chips">${N.map((x) => `<li>${esc(x)}</li>`).join('')}<li class="cx-chip-core">→ ${esc(h.connect.center)}</li></ul></div>
  </div>
</section>

<section class="section paper solutions" aria-labelledby="so-t">
  <div class="wrap">
    <div class="sec-head reveal"><p class="eyebrow">${esc(h.solutions.eyebrow)}</p><h2 id="so-t" class="h1">${em(h.solutions.title)}</h2></div>
    <ul class="srows">${SERVICES.map((s) => serviceRow(s, lang)).join('')}</ul>
  </div>
</section>

<section class="section projects-home" aria-labelledby="pr-t">
  <div class="wrap">
    <div class="sec-head sec-head-row reveal"><div><p class="eyebrow">${esc(h.projects.eyebrow)}</p><h2 id="pr-t" class="h1">${em(h.projects.title)}</h2><p class="lead">${esc(h.projects.text)}</p></div>${btn(route('projects', lang), h.projects.all, 'btn btn-line-dark')}</div>
    <div class="pgrid">${PROJECTS.map((p) => projectCard(p, lang)).join('')}</div>
  </div>
</section>

<section class="section dark changing-home" aria-labelledby="ch-t">
  <div class="wrap">
    <div class="sec-head sec-head-row reveal"><div><p class="eyebrow">${esc(h.changing.eyebrow)}</p><h2 id="ch-t" class="h1">${em(h.changing.title)}</h2><p class="lead">${esc(h.changing.text)}</p></div>${btn(route('changing', lang), h.changing.all, 'btn btn-line')}</div>
    <div class="egrid">${EPISODES.map((e) => episodeCard(e, lang)).join('')}</div>
  </div>
</section>

<section class="section about-home" aria-labelledby="ab-t">
  <div class="wrap about-in">
    <figure class="about-photo reveal">${img('muro-vista', PAGES.about[lang].local.caption, { sizes: '(min-width: 900px) 45vw, 100vw' })}<figcaption>${esc(PAGES.about[lang].local.caption)}</figcaption></figure>
    <div class="about-copy reveal"><p class="eyebrow">${esc(h.about.eyebrow)}</p><h2 id="ab-t" class="h1">${em(h.about.title)}</h2><p class="lead">${esc(h.about.text)}</p>
      <ul class="principles">${h.about.principles.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join('')}</ul>
      ${btn(route('about', lang), h.about.cta, 'btn btn-line-dark')}</div>
  </div>
</section>

<section class="section paper process" aria-labelledby="ps-t">
  <div class="wrap">
    <div class="sec-head reveal"><p class="eyebrow">${esc(h.process.eyebrow)}</p><h2 id="ps-t" class="h1">${em(h.process.title)}</h2></div>
    <ol class="steps">${h.process.steps.map(([t, d], i) => `<li class="reveal" style="--d:${i * 90}ms"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>

${diagCta(lang, 'home')}

<section class="closing" aria-labelledby="cl-t">
  <div class="wrap closing-in reveal">
    ${logo('claro', 'closing-logo', 52)}
    <h2 id="cl-t" class="display">${em(h.closing.title)}</h2>
    <div class="closing-act">${btn(route('contact', lang), h.closing.cta, 'btn btn-gold btn-lg')}<a class="text-link" href="${route('diagnostic', lang)}">${esc(h.closing.alt)}</a></div>
  </div>
</section>`;
  return layout({ lang, key: 'home', title: h.seoTitle, meta: h.meta, body, theme: 'dark', extraHead: '<link rel="preload" as="image" href="/assets/img/portada-poster.avif" type="image/avif" media="(min-width: 701px)" fetchpriority="high"><link rel="preload" as="image" href="/assets/img/portada-poster-movil.avif" type="image/avif" media="(max-width: 700px)" fetchpriority="high">' });
}
```

### `projectCard()`
```javascript
function projectCard(p, lang, { sizes = '(min-width: 900px) 33vw, 100vw' } = {}) {
  const t = p[lang];
  return `<article class="pcard reveal">
  <a class="pcard-link" href="${route(p.key, lang)}">
    <div class="pcard-media">${img(p.cover, t.captions?.[0] || p.name, { sizes, fit: p.cover.startsWith('taxi') ? 'top' : '' })}<span class="badge badge-${p.overall}">${esc(STATUS[lang][p.overall])}</span></div>
    <div class="pcard-body"><p class="pcard-meta">${esc(p.name)} · ${esc(t.location)}</p><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p><span class="more">${esc(UI[lang].viewProject)} ${ARROW}</span></div>
  </a>
</article>`;
}
```

### `pageProject()`
```javascript
function pageProject(p, lang) {
  const t = p[lang];
  const u = UI[lang];
  const s = svc(p.service);
  const ph = pageHead(lang, {
    eyebrow: esc(p.name), h1: t.title, intro: t.summary,
    crumbItems: [[u.nav.projects, route('projects', lang)], [p.name, route(p.key, lang)]],
    aside: `<dl class="facts"><div><dt>${esc(u.sector)}</dt><dd>${esc(t.sector)}</dd></div><div><dt>${esc(u.location)}</dt><dd>${esc(t.location)}</dd></div><div><dt>${esc(u.format)}</dt><dd>${esc(t.format)}</dd></div><div><dt>${esc(u.status)}</dt><dd><span class="badge badge-${p.overall}">${esc(t.statusText)}</span></dd></div>${p.url ? `<div><dt>Web</dt><dd><a href="${p.url}" rel="noopener" target="_blank">${esc(p.url.replace('https://', ''))}</a></dd></div>` : ''}</dl>`,
  });
  const portrait = (n) => MEDIA[n].h > MEDIA[n].w;
  const gallery = p.gallery.map((g, i) => `<figure class="gal-item${portrait(g) ? ' portrait' : ''} reveal">${img(g, t.captions[i] || p.name, { sizes: portrait(g) ? '(min-width: 900px) 30vw, 80vw' : '(min-width: 900px) 70vw, 100vw' })}<figcaption>${esc(t.captions[i] || '')}</figcaption></figure>`).join('');
  const others = PROJECTS.filter((o) => o.key !== p.key);
  const body = `${ph.html}
<section class="section tight"><div class="wrap"><div class="gallery${p.gallery.every(portrait) ? ' gallery-portrait' : ''}">${gallery}</div><p class="note">${esc(t.note)}</p></div></section>
<section class="section paper"><div class="wrap story">
  <div class="reveal"><h2 class="h3">${lang === 'es' ? 'La empresa' : lang === 'en' ? 'The company' : 'Das Unternehmen'}</h2><p>${esc(t.company)}</p></div>
  <div class="reveal"><h2 class="h3">${lang === 'es' ? 'De dónde partía' : lang === 'en' ? 'Where it started' : 'Ausgangslage'}</h2><p>${esc(t.problem)}</p></div>
  <div class="reveal"><h2 class="h3">${lang === 'es' ? 'Qué hemos construido' : lang === 'en' ? 'What we built' : 'Was wir gebaut haben'}</h2><p>${esc(t.solution)}</p></div>
</div></section>
<section class="section"><div class="wrap">
  <h2 class="h2 reveal">${lang === 'es' ? 'Funcionalidades y estado' : lang === 'en' ? 'Features and status' : 'Funktionen und Status'}</h2>
  <ul class="features">${t.features.map(([n, d, st]) => `<li class="reveal"><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><span class="badge badge-${st}">${esc(STATUS[lang][st])}</span></li>`).join('')}</ul>
  <div class="results reveal"><h2 class="h3">${lang === 'es' ? 'Resultados' : lang === 'en' ? 'Results' : 'Ergebnisse'}</h2><p>${esc(t.results)}</p></div>
  <p class="btn-row reveal">${btn(route(s.key, lang), s[lang].name, 'btn btn-line-dark')}</p>
</div></section>
<section class="section paper"><div class="wrap"><h2 class="h2 reveal">${esc(u.related)}</h2><div class="pgrid pgrid-2">${others.map((o) => projectCard(o, lang)).join('')}</div></div></section>
${diagCta(lang, 'prj1')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${p.name}: ${t.title}`, about: t.summary, creator: { '@id': SITE.url + '/#org' }, url: abs(route(p.key, lang)), inLanguage: lang };
  return layout({ lang, key: p.key, title: `${p.name}: ${t.title}`, meta: t.meta, body, ogImage: imgUrl(p.cover, 1280), jsonld: [ph.ld, ld] });
}
```

### `pageContact()`
```javascript
function pageContact(lang) {
  const t = PAGES.contact[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.contact, route('contact', lang)]] });
  const body = `${ph.html}
<section class="section tight"><div class="wrap contact-in">
  <form class="form" name="diagnostico" method="POST" action="${route('thanks', lang)}" data-netlify="true" netlify-honeypot="empresa-web" data-form ${formMessagesAttr(lang)}>
    ${contactFields(lang, { tipo: 'contacto', idPrefix: 'c' })}
    <div class="field field-full form-foot"><button class="btn btn-gold" type="submit"><span>${esc(u.form.send)}</span>${ARROW}</button><p class="form-status" role="status" data-form-status></p></div>
  </form>
  <aside class="contact-aside">
    <dl class="facts"><div><dt>${esc(t.emailLabel)}</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>${esc(t.whereLabel)}</dt><dd>${esc(u.footer.where)}</dd></div><div><dt>${esc(t.responseLabel)}</dt><dd>${esc(u.footer.response)}</dd></div></dl>
    <div class="aside-card"><h2 class="h3">${esc(t.altTitle)}</h2><p>${esc(t.altText)}</p>${btn(route('diagnostic', lang), u.cta, 'btn btn-gold btn-sm')}</div>
  </aside>
</div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'ContactPage', name: plain(t.h1), url: abs(route('contact', lang)) };
  return layout({ lang, key: 'contact', title: t.seoTitle, meta: t.meta, body, jsonld: [ph.ld, ld] });
}
```

### `pageAbout()`
```javascript
function pageAbout(lang) {
  const t = PAGES.about[lang];
  const h = HOME[lang];
  const u = UI[lang];
  const ph = pageHead(lang, { h1: t.h1, intro: t.intro, crumbItems: [[u.nav.about, route('about', lang)]] });
  const body = `${ph.html}
<div class="wrap"><figure class="svc-hero-img reveal">${img('muro-aerea', t.local.caption, { sizes: '100vw' })}<figcaption class="cap">${esc(t.local.caption)}</figcaption></figure></div>
<section class="section"><div class="wrap two-col">
  <h2 class="h2 reveal">${esc(t.story.title)}</h2>
  <div class="prose reveal">${t.story.paras.map((p) => `<p>${esc(p)}</p>`).join('')}<blockquote>${esc(t.story.philosophy)}</blockquote></div>
</div></section>
<section class="section paper"><div class="wrap">
  <h2 class="h2 reveal">${em(h.about.title)}</h2>
  <ul class="principles principles-lg">${h.about.principles.map(([a, b]) => `<li class="reveal"><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join('')}</ul>
</div></section>
<section class="section"><div class="wrap founder reveal">
  <div class="founder-mark" aria-hidden="true">JM</div>
  <div><p class="eyebrow">${esc(t.founder.title)}</p><h2 class="h2">${esc(t.founder.name)}</h2><p class="founder-role">${esc(t.founder.role)}</p><p class="lead">${esc(t.founder.text)}</p></div>
</div></section>
<section class="section dark"><div class="wrap about-in">
  <figure class="about-photo reveal">${img('muro-vista', t.local.caption, { sizes: '(min-width: 900px) 45vw, 100vw' })}</figure>
  <div class="reveal"><h2 class="h1">${em(t.local.title)}</h2><p class="lead">${esc(t.local.text)}</p>
  <ul class="local">${t.local.items.map(([a, b]) => `<li><strong lang="ca">${esc(a)}</strong><span>${esc(b)}</span></li>`).join('')}</ul></div>
</div></section>
<section class="section paper process"><div class="wrap">
  <div class="sec-head reveal"><p class="eyebrow">${esc(h.process.eyebrow)}</p><h2 class="h1">${em(h.process.title)}</h2></div>
  <ol class="steps">${h.process.steps.map(([a, b], i) => `<li class="reveal"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
</div></section>
<section class="section"><div class="wrap">
  <div class="sec-head reveal"><h2 class="h2">${esc(t.ideas.title)}</h2><p class="lead">${esc(t.ideas.text)}</p></div>
  <div class="ideas">${IDEAS.map((i) => `<figure class="idea reveal">${img(i.image, i.en, { sizes: '(min-width: 900px) 25vw, 60vw' })}<figcaption><span lang="en">${esc(i.en)}</span>${lang !== 'en' ? `<em>${esc(i[lang])}</em>` : ''}<small>${esc(i.meaning[lang])}</small></figcaption></figure>`).join('')}</div>
</div></section>
${diagCta(lang, 'ab')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'AboutPage', name: plain(t.h1), url: abs(route('about', lang)), mainEntity: { '@id': SITE.url + '/#org' } };
  return layout({ lang, key: 'about', title: t.seoTitle, meta: t.meta, body, ogImage: imgUrl('muro-aerea', 1280), jsonld: [ph.ld, ld] });
}
```

### `orgLd()`
```javascript
function orgLd(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': SITE.url + '/#org',
    name: SITE.name,
    url: abs(route('home', lang)),
    logo: abs('/assets/img/logo-engrana-oscuro-480.png'),
    image: abs('/assets/img/og-' + lang + '.jpg'),
    email: SITE.email,
    founder: { '@type': 'Person', name: SITE.founder },
    address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: 'Illes Balears', addressCountry: SITE.country },
    areaServed: [{ '@type': 'Place', name: 'Mallorca' }, { '@type': 'Country', name: 'España' }],
    knowsLanguage: ['es', 'ca', 'en', 'de'],
  };
}
```

### `img()`
```javascript
function img(name, alt, { sizes = '100vw', cls = '', eager = false, fit = '' } = {}) {
  const m = MEDIA[name];
  if (!m) throw new Error('Imagen desconocida: ' + name);
  const set = (ext) => m.widths.map((w) => `/assets/img/${name}-${w}.${ext} ${w}w`).join(', ');
  const max = m.widths[m.widths.length - 1];
  const h = Math.round((m.h / m.w) * max);
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/assets/img/${name}-${max}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${max}" height="${h}" alt="${esc(alt)}"${fit ? ` style="object-position:${fit}"` : ''} ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}></picture>`;
}
```

### `web/assets/css/site.css`: punto de corte del menú
```css
@media (max-width: 1080px) {
```

---

## ANEXO D — Archivos completos de la web principal (versión más reciente)

> Para consulta: textos actuales en los 3 idiomas, estilos y comportamiento. **No los reescribas enteros**: entrega solo lo que cambies, como dice el punto 5.

### `web/content/site.mjs` (completo)
```javascript
// =====================================================================
// ENGRANA · configuración global del sitio, rutas y textos de interfaz
// Para añadir una página: añade su clave a ROUTES con la ruta en cada idioma.
// =====================================================================

export const SITE = {
  url: 'https://www.engrana-mallorca.com',
  name: 'Engrana',
  email: 'info@engrana-mallorca.com',
  founder: 'Jaume Moranta',
  locality: 'Muro',
  region: 'Mallorca, Illes Balears',
  country: 'ES',
  googleAds: 'AW-18540834573', // se carga solo tras aceptar cookies
  ga4: '',                     // opcional: G-XXXXXXX
};

export const LANGS = ['es', 'en', 'de'];
export const DEFAULT_LANG = 'es';
export const LOCALE = { es: 'es_ES', en: 'en_GB', de: 'de_DE' };
export const LANG_NAME = { es: 'Español', en: 'English', de: 'Deutsch' };

// Ruta (sin el prefijo de idioma) de cada página en cada idioma
export const ROUTES = {
  home: { es: '', en: '', de: '' },
  solutions: { es: 'soluciones', en: 'solutions', de: 'loesungen' },
  'svc-automation': { es: 'soluciones/automatizacion-empresarial', en: 'solutions/business-automation', de: 'loesungen/prozessautomatisierung' },
  'svc-crm': { es: 'soluciones/sistemas-comerciales-crm', en: 'solutions/sales-systems-crm', de: 'loesungen/vertriebssysteme-crm' },
  'svc-ai': { es: 'soluciones/inteligencia-artificial', en: 'solutions/applied-ai', de: 'loesungen/angewandte-ki' },
  'svc-web': { es: 'soluciones/desarrollo-web-aplicaciones', en: 'solutions/web-and-app-development', de: 'loesungen/web-und-app-entwicklung' },
  'svc-marketing': { es: 'soluciones/marketing-digital', en: 'solutions/digital-marketing', de: 'loesungen/digitales-marketing' },
  projects: { es: 'proyectos', en: 'projects', de: 'projekte' },
  'prj-inox': { es: 'proyectos/inox-brico', en: 'projects/inox-brico', de: 'projekte/inox-brico' },
  'prj-gaspar': { es: 'proyectos/gaspar-pico', en: 'projects/gaspar-pico', de: 'projekte/gaspar-pico' },
  'prj-taxi': { es: 'proyectos/taxi-25-muro', en: 'projects/taxi-25-muro', de: 'projekte/taxi-25-muro' },
  changing: { es: 'lo-que-esta-cambiando', en: 'what-is-changing', de: 'was-sich-veraendert' },
  'ep-01': { es: 'lo-que-esta-cambiando/la-ia-empieza-a-trabajar', en: 'what-is-changing/ai-starts-to-work', de: 'was-sich-veraendert/ki-beginnt-zu-arbeiten' },
  'ep-02': { es: 'lo-que-esta-cambiando/la-ia-ya-puede-ver', en: 'what-is-changing/ai-can-now-see', de: 'was-sich-veraendert/ki-kann-jetzt-sehen' },
  about: { es: 'sobre-engrana', en: 'about', de: 'ueber-engrana' },
  blog: { es: 'blog', en: 'blog', de: 'blog' },
  'post-senales': { es: 'blog/senales-web-pierde-clientes', en: 'blog/signs-your-website-loses-customers', de: 'blog/anzeichen-website-verliert-kunden' },
  diagnostic: { es: 'diagnostico', en: 'assessment', de: 'analyse' },
  contact: { es: 'contacto', en: 'contact', de: 'kontakt' },
  thanks: { es: 'gracias', en: 'thank-you', de: 'danke' },
  privacy: { es: 'privacidad', en: 'privacy', de: 'datenschutz' },
};

export function path(key, lang) {
  const r = ROUTES[key];
  if (!r) throw new Error('Ruta desconocida: ' + key);
  return `/${lang}/` + (r[lang] ? r[lang] + '/' : '');
}

export const UI = {
  es: {
    skip: 'Saltar al contenido', menu: 'Menú', close: 'Cerrar', home: 'Inicio',
    nav: { solutions: 'Soluciones', projects: 'Proyectos', changing: 'Lo que está cambiando', about: 'Sobre Engrana', contact: 'Contacto', blog: 'Blog' },
    cta: 'Diagnóstico gratuito', allSolutions: 'Ver todas las soluciones', langLabel: 'Idioma',
    tagline: 'Tecnología aplicada · Mallorca · España',
    footer: {
      claim: 'Ingeniería digital para empresas que quieren trabajar mejor.',
      solutions: 'Soluciones', company: 'Empresa', contact: 'Contacto',
      where: 'Muro, Mallorca · y a distancia', response: 'Respuesta en menos de 48 horas',
      privacy: 'Privacidad y cookies', cookies: 'Configurar cookies', rights: 'Todos los derechos reservados.',
    },
    breadcrumb: 'Ruta de navegación', readMore: 'Leer más', viewProject: 'Ver el proyecto', viewEpisode: 'Ver el episodio',
    learnMore: 'Conocer la solución', status: 'Estado', sector: 'Sector', location: 'Ubicación', format: 'Formato', clients: 'Clientes',
    minutes: 'min', episode: 'Episodio', duration: 'Duración', published: 'Publicado', sources: 'Fuentes', transcript: 'Transcripción',
    play: 'Reproducir', pause: 'Pausar vídeo', playBg: 'Reproducir vídeo', related: 'Sigue explorando',
    cookies: {
      text: 'Usamos cookies de medición de Google solo si las aceptas. Sin ellas, la web funciona igual.',
      accept: 'Aceptar', reject: 'Rechazar', more: 'Política de cookies',
    },
    form: {
      name: 'Nombre', company: 'Empresa', email: 'Correo electrónico', phone: 'Teléfono (opcional)', sector: 'Sector',
      message: 'Cuéntanos cómo trabajáis y qué os gustaría mejorar', send: 'Enviar', sending: 'Enviando…',
      privacy: 'He leído la <a href="{privacy}">política de privacidad</a> y acepto que Engrana use estos datos para responder a mi solicitud.',
      required: 'Este campo es necesario.', invalidEmail: 'Revisa el correo, por ejemplo nombre@empresa.com.',
      tooShort: 'Cuéntanos un poco más, por favor.', invalidPhone: 'Revisa el número de teléfono.', accept: 'Necesitamos tu aceptación para responderte.',
      error: 'No se ha podido enviar. Inténtalo de nuevo o escríbenos a',
      sectors: ['Distribución y mayoristas', 'Industria y fabricación', 'Construcción y servicios técnicos', 'Comercio', 'Transporte y logística', 'Inmobiliaria', 'Asesoría y servicios profesionales', 'Otro'],
      choose: 'Elige una opción',
    },
    notFound: { title: 'Esta página no existe', text: 'Puede que la dirección haya cambiado. Estas son las secciones principales:', back: 'Volver al inicio' },
  },
  en: {
    skip: 'Skip to content', menu: 'Menu', close: 'Close', home: 'Home',
    nav: { solutions: 'Solutions', projects: 'Projects', changing: 'What is changing', about: 'About Engrana', contact: 'Contact', blog: 'Blog' },
    cta: 'Free assessment', allSolutions: 'See all solutions', langLabel: 'Language',
    tagline: 'Applied technology · Mallorca · Spain',
    footer: {
      claim: 'Digital engineering for companies that want to work better.',
      solutions: 'Solutions', company: 'Company', contact: 'Contact',
      where: 'Muro, Mallorca · and remotely', response: 'We reply within 48 hours',
      privacy: 'Privacy and cookies', cookies: 'Cookie settings', rights: 'All rights reserved.',
    },
    breadcrumb: 'Breadcrumb', readMore: 'Read more', viewProject: 'View the project', viewEpisode: 'Watch the episode',
    learnMore: 'Explore the solution', status: 'Status', sector: 'Sector', location: 'Location', format: 'Format', clients: 'Customers',
    minutes: 'min', episode: 'Episode', duration: 'Duration', published: 'Published', sources: 'Sources', transcript: 'Transcript',
    play: 'Play', pause: 'Pause video', playBg: 'Play video', related: 'Keep exploring',
    cookies: {
      text: 'We only use Google measurement cookies if you accept them. The site works the same without them.',
      accept: 'Accept', reject: 'Decline', more: 'Cookie policy',
    },
    form: {
      name: 'Name', company: 'Company', email: 'Email', phone: 'Phone (optional)', sector: 'Industry',
      message: 'Tell us how you work today and what you would like to improve', send: 'Send', sending: 'Sending…',
      privacy: 'I have read the <a href="{privacy}">privacy policy</a> and agree that Engrana may use this information to reply to my request.',
      required: 'This field is required.', invalidEmail: 'Please check the email address, e.g. name@company.com.',
      tooShort: 'Please tell us a little more.', invalidPhone: 'Please check the phone number.', accept: 'We need your consent to reply.',
      error: 'The message could not be sent. Please try again or email us at',
      sectors: ['Distribution and wholesale', 'Industry and manufacturing', 'Construction and technical services', 'Retail', 'Transport and logistics', 'Real estate', 'Professional services', 'Other'],
      choose: 'Choose an option',
    },
    notFound: { title: 'This page does not exist', text: 'The address may have changed. These are the main sections:', back: 'Back to home' },
  },
  de: {
    skip: 'Zum Inhalt springen', menu: 'Menü', close: 'Schließen', home: 'Start',
    nav: { solutions: 'Lösungen', projects: 'Projekte', changing: 'Was sich verändert', about: 'Über Engrana', contact: 'Kontakt', blog: 'Blog' },
    cta: 'Kostenlose Analyse', allSolutions: 'Alle Lösungen ansehen', langLabel: 'Sprache',
    tagline: 'Angewandte Technologie · Mallorca · Spanien',
    footer: {
      claim: 'Digitales Engineering für Unternehmen, die besser arbeiten wollen.',
      solutions: 'Lösungen', company: 'Unternehmen', contact: 'Kontakt',
      where: 'Muro, Mallorca · und remote', response: 'Antwort innerhalb von 48 Stunden',
      privacy: 'Datenschutz und Cookies', cookies: 'Cookie-Einstellungen', rights: 'Alle Rechte vorbehalten.',
    },
    breadcrumb: 'Brotkrumennavigation', readMore: 'Weiterlesen', viewProject: 'Zum Projekt', viewEpisode: 'Folge ansehen',
    learnMore: 'Zur Lösung', status: 'Status', sector: 'Branche', location: 'Standort', format: 'Format', clients: 'Kunden',
    minutes: 'Min.', episode: 'Folge', duration: 'Dauer', published: 'Veröffentlicht', sources: 'Quellen', transcript: 'Transkript',
    play: 'Abspielen', pause: 'Video pausieren', playBg: 'Video abspielen', related: 'Weiter entdecken',
    cookies: {
      text: 'Messcookies von Google setzen wir nur mit Ihrer Zustimmung. Die Website funktioniert auch ohne sie.',
      accept: 'Akzeptieren', reject: 'Ablehnen', more: 'Cookie-Richtlinie',
    },
    form: {
      name: 'Name', company: 'Unternehmen', email: 'E-Mail', phone: 'Telefon (optional)', sector: 'Branche',
      message: 'Beschreiben Sie kurz, wie Sie heute arbeiten und was Sie verbessern möchten', send: 'Senden', sending: 'Wird gesendet …',
      privacy: 'Ich habe die <a href="{privacy}">Datenschutzerklärung</a> gelesen und bin einverstanden, dass Engrana diese Daten zur Beantwortung meiner Anfrage verwendet.',
      required: 'Dieses Feld ist erforderlich.', invalidEmail: 'Bitte prüfen Sie die E-Mail-Adresse, z. B. name@firma.de.',
      tooShort: 'Bitte schreiben Sie uns etwas mehr.', invalidPhone: 'Bitte prüfen Sie die Telefonnummer.', accept: 'Ohne Ihre Zustimmung können wir nicht antworten.',
      error: 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an',
      sectors: ['Großhandel und Distribution', 'Industrie und Fertigung', 'Bau und technische Dienstleistungen', 'Einzelhandel', 'Transport und Logistik', 'Immobilien', 'Beratung und Dienstleistungen', 'Sonstiges'],
      choose: 'Bitte auswählen',
    },
    notFound: { title: 'Diese Seite gibt es nicht', text: 'Möglicherweise hat sich die Adresse geändert. Das sind die wichtigsten Bereiche:', back: 'Zur Startseite' },
  },
};
```

### `web/content/pages.mjs` (completo)
```javascript
// =====================================================================
// Textos de la portada y de las páginas de empresa, índices, contacto y legal.
// En los titulares, *palabra* se muestra en cursiva editorial.
// =====================================================================

export const HOME = {
  es: {
    seoTitle: 'Engrana · Automatización, CRM e IA para empresas en Mallorca',
    meta: 'Diseñamos automatizaciones, sistemas comerciales e inteligencia artificial para que las empresas trabajen con más orden, control y tiempo. Desde Muro, Mallorca.',
    hero: {
      h1: 'Tu empresa no necesita trabajar más. Necesita que todo *funcione mejor*.',
      text: 'Diseñamos automatizaciones, sistemas comerciales e inteligencia artificial para que las empresas trabajen con más orden, control y tiempo.',
      cta1: 'Descubrir qué podemos mejorar', cta2: 'Ver proyectos reales',
    },
    problem: {
      eyebrow: 'El punto de partida',
      title: 'Tu empresa ha cambiado. Sus procesos *no siempre*.',
      text: 'Cada vez más pedidos, más canales y más clientes. Y la misma forma de organizarse que funcionaba hace diez años. Si te reconoces en tres o más de estas situaciones, hay margen de mejora.',
      items: [
        ['Pedidos que llegan por WhatsApp', 'Mezclados con audios, fotos y mensajes personales, y copiados a mano después.'],
        ['Presupuestos que se preparan a mano', 'Precios copiados de una tarifa, revisados y enviados uno a uno.'],
        ['Información repartida en Excel', 'Varias hojas, varias versiones y ninguna del todo al día.'],
        ['Correos que quedan sin responder', 'Una bandeja compartida en la que nadie sabe quién contesta qué.'],
        ['Clientes que necesitan seguimiento', 'Ofertas enviadas que se enfrían porque nadie vuelve a llamar.'],
        ['Procesos que dependen de que alguien se acuerde', 'Y que fallan cuando esa persona está de vacaciones.'],
      ],
      captions: ['La oficina sostiene el día a día.', 'Datos que se copian de un sitio a otro.'],
    },
    connect: {
      eyebrow: 'La transformación',
      title: 'Conectamos lo que hoy *trabaja por separado*.',
      text: 'No se trata de añadir otra herramienta. Se trata de que las que ya tenéis se pasen la información entre sí, para que nadie tenga que hacer de puente.',
      center: 'Registro común', nodes: ['Correo', 'WhatsApp', 'Excel', 'CRM', 'Presupuestos', 'Pedidos', 'Comerciales'],
      steps: [
        ['Capturar', 'Lo que entra por cualquier canal queda registrado una sola vez, con su cliente y su estado.'],
        ['Conectar', 'Cada herramienta recibe los datos que necesita: el presupuesto, el pedido, la ficha del cliente.'],
        ['Actuar', 'Avisos y tareas cuando toca, para la persona que corresponde. Las decisiones siguen siendo vuestras.'],
      ],
    },
    solutions: { eyebrow: 'Soluciones', title: 'Cinco especialidades. Un mismo objetivo: *que todo funcione*.', problemLabel: 'Resuelve', examplesLabel: 'Ejemplos' },
    projects: { eyebrow: 'Proyectos reales', title: 'Tecnología que ya está trabajando en *empresas reales*.', text: 'Sin métricas infladas ni testimonios de catálogo: lo que está en uso, lo que está en desarrollo y lo que está previsto.', all: 'Ver todos los proyectos' },
    changing: { eyebrow: 'Lo que está cambiando', title: 'La tecnología está cambiando *las reglas*.', text: 'Ideas, descubrimientos y aplicaciones reales que están transformando las empresas. Documentales breves, con fuentes.', all: 'Ver todos los episodios' },
    about: {
      eyebrow: 'Sobre Engrana', title: 'Tecnología con los *pies en el suelo*.',
      text: 'Engrana nace en Muro, en el Pla de Mallorca, del trabajo comercial entre empresas y de conocer desde dentro un negocio familiar de distribución. No vendemos tecnología por venderla: buscamos que cada empresa trabaje mejor.',
      principles: [['Cercanía', 'Vamos a tu empresa y hablamos claro.'], ['Capacidad técnica', 'Desarrollamos nuestras propias herramientas.'], ['Conocimiento comercial', 'Venimos de vender, no solo de programar.'], ['A medida', 'Con vuestras fases y vuestro vocabulario.'], ['Trato directo', 'Hablas con quien lo construye.'], ['Acompañamiento', 'Nos quedamos cerca cuando ya funciona.']],
      cta: 'Conocer Engrana',
    },
    process: {
      eyebrow: 'Cómo trabajamos', title: 'Primero entendemos. *Después construimos.*',
      steps: [
        ['Nos conocemos', 'Nos cuentas a qué se dedica tu empresa y qué te gustaría mejorar, en persona, por videollamada o por correo.'],
        ['Analizamos los procesos', 'Vemos por dónde entra el trabajo, quién lo toca, qué se copia a mano y dónde se pierde información.'],
        ['Diseñamos y demostramos', 'Te enseñamos la solución funcionando con datos de ejemplo antes de conectarla, con alcance y precio cerrados.'],
        ['Implementamos y acompañamos', 'La ponemos en marcha por fases, formamos al equipo y ajustamos con el uso real.'],
      ],
    },
    diag: {
      eyebrow: 'Diagnóstico gratuito', title: '¿Y si tu empresa pudiera *funcionar mejor*?',
      text: 'Cuéntanos cómo trabajáis y descubramos qué procesos podrían mejorarse. En unos minutos tendrás una primera estimación orientativa, sin dar tus datos.',
      cta: 'Analizar mi empresa', points: ['Unos 4 minutos', 'Resultado al momento', 'Sin registro previo'],
    },
    closing: { title: 'Cada empresa tiene una forma *mejor de funcionar*.', cta: 'Hablemos', alt: 'o empieza por el diagnóstico gratuito' },
  },
  en: {
    seoTitle: 'Engrana · Automation, sales systems and AI for companies in Mallorca',
    meta: 'We design automation, sales systems and artificial intelligence so companies can work with more order, control and time. Based in Muro, Mallorca.',
    hero: {
      h1: 'Your company does not need to work harder. It needs everything to *work better*.',
      text: 'We design automation, sales systems and artificial intelligence so companies can work with more order, control and time.',
      cta1: 'Find out what we can improve', cta2: 'See real projects',
    },
    problem: {
      eyebrow: 'Where it starts',
      title: 'Your company has changed. Its processes *not always*.',
      text: 'More orders, more channels, more customers. And the same way of organising things that worked ten years ago. If three or more of these sound familiar, there is room to improve.',
      items: [
        ['Orders arriving via WhatsApp', 'Mixed with voice notes, photos and personal messages, then retyped by hand.'],
        ['Quotes prepared by hand', 'Prices copied from a price list, checked and sent one by one.'],
        ['Information spread across spreadsheets', 'Several sheets, several versions, none fully up to date.'],
        ['Emails left unanswered', 'A shared inbox where nobody knows who answers what.'],
        ['Customers who need follow-up', 'Quotes that go cold because nobody calls back.'],
        ['Processes that depend on someone remembering', 'And fail when that person is on holiday.'],
      ],
      captions: ['The office keeps the day running.', 'Data copied from one place to another.'],
    },
    connect: {
      eyebrow: 'The transformation',
      title: 'We connect what *works in isolation* today.',
      text: 'It is not about adding another tool. It is about making the ones you already have pass information to each other, so nobody has to act as the bridge.',
      center: 'Shared register', nodes: ['Email', 'WhatsApp', 'Excel', 'CRM', 'Quotes', 'Orders', 'Sales team'],
      steps: [
        ['Capture', 'Whatever arrives through any channel is recorded once, with its customer and status.'],
        ['Connect', 'Each tool receives the data it needs: the quote, the order, the customer record.'],
        ['Act', 'Alerts and tasks when they are due, for the right person. Decisions stay with you.'],
      ],
    },
    solutions: { eyebrow: 'Solutions', title: 'Five specialities. One goal: *making things work*.', problemLabel: 'Solves', examplesLabel: 'Examples' },
    projects: { eyebrow: 'Real projects', title: 'Technology already at work in *real companies*.', text: 'No inflated metrics or stock testimonials: what is in use, what is in development and what is planned.', all: 'See all projects' },
    changing: { eyebrow: 'What is changing', title: 'Technology is changing *the rules*.', text: 'Ideas, discoveries and real applications that are transforming companies. Short documentaries, with sources.', all: 'See all episodes' },
    about: {
      eyebrow: 'About Engrana', title: 'Technology with its *feet on the ground*.',
      text: 'Engrana was born in Muro, in the Pla de Mallorca, out of B2B sales work and first-hand knowledge of a family distribution business. We do not sell technology for its own sake: we help each company work better.',
      principles: [['Close by', 'We visit your company and speak plainly.'], ['Technical capability', 'We build our own tools.'], ['Sales know-how', 'We come from selling, not just coding.'], ['Tailor-made', 'With your stages and your vocabulary.'], ['Direct contact', 'You talk to the person who builds it.'], ['Ongoing support', 'We stay close once it is running.']],
      cta: 'About Engrana',
    },
    process: {
      eyebrow: 'How we work', title: 'First we understand. *Then we build.*',
      steps: [
        ['We get to know you', 'You tell us what your company does and what you would like to improve, in person, by video call or by email.'],
        ['We analyse the processes', 'We see where work comes in, who handles it, what is retyped and where information gets lost.'],
        ['We design and demonstrate', 'We show you the solution running with sample data before connecting it, with fixed scope and price.'],
        ['We implement and support', 'We roll it out in phases, train the team and fine-tune it with real use.'],
      ],
    },
    diag: {
      eyebrow: 'Free assessment', title: 'What if your company could *work better*?',
      text: 'Tell us how you work and let’s find out which processes could be improved. In a few minutes you will have a first, indicative estimate, without sharing your details.',
      cta: 'Assess my company', points: ['About 4 minutes', 'Instant result', 'No sign-up'],
    },
    closing: { title: 'Every company has a *better way to work*.', cta: 'Let’s talk', alt: 'or start with the free assessment' },
  },
  de: {
    seoTitle: 'Engrana · Automatisierung, CRM und KI für Firmen auf Mallorca',
    meta: 'Wir entwickeln Automatisierungen, Vertriebssysteme und künstliche Intelligenz, damit Unternehmen mit mehr Ordnung, Kontrolle und Zeit arbeiten. Aus Muro, Mallorca.',
    hero: {
      h1: 'Ihr Unternehmen muss nicht mehr arbeiten. Es muss *besser funktionieren*.',
      text: 'Wir entwickeln Automatisierungen, Vertriebssysteme und künstliche Intelligenz, damit Unternehmen mit mehr Ordnung, Kontrolle und Zeit arbeiten.',
      cta1: 'Verbesserungspotenzial entdecken', cta2: 'Echte Projekte ansehen',
    },
    problem: {
      eyebrow: 'Die Ausgangslage',
      title: 'Ihr Unternehmen hat sich verändert. Seine Prozesse *nicht immer*.',
      text: 'Mehr Bestellungen, mehr Kanäle, mehr Kunden. Und dieselbe Organisation wie vor zehn Jahren. Wenn Sie sich in drei oder mehr dieser Situationen wiedererkennen, gibt es Potenzial.',
      items: [
        ['Bestellungen per WhatsApp', 'Vermischt mit Sprachnachrichten, Fotos und Privatem, später von Hand abgetippt.'],
        ['Angebote in Handarbeit', 'Preise aus der Preisliste kopiert, geprüft und einzeln verschickt.'],
        ['Informationen verteilt auf Excel-Tabellen', 'Mehrere Tabellen, mehrere Versionen, keine ganz aktuell.'],
        ['Unbeantwortete E-Mails', 'Ein Sammelpostfach, in dem niemand weiß, wer was beantwortet.'],
        ['Kunden, die Nachbetreuung brauchen', 'Angebote kühlen ab, weil niemand nachfasst.'],
        ['Prozesse, die vom Gedächtnis abhängen', 'Und scheitern, sobald diese Person im Urlaub ist.'],
      ],
      captions: ['Das Büro hält den Alltag am Laufen.', 'Daten, die von Ort zu Ort kopiert werden.'],
    },
    connect: {
      eyebrow: 'Die Veränderung',
      title: 'Wir verbinden, was heute *getrennt arbeitet*.',
      text: 'Es geht nicht darum, ein weiteres Werkzeug einzuführen. Es geht darum, dass Ihre bestehenden Werkzeuge Informationen austauschen, damit niemand die Brücke spielen muss.',
      center: 'Gemeinsames Register', nodes: ['E-Mail', 'WhatsApp', 'Excel', 'CRM', 'Angebote', 'Aufträge', 'Vertrieb'],
      steps: [
        ['Erfassen', 'Was über einen beliebigen Kanal eingeht, wird einmal erfasst, mit Kunde und Status.'],
        ['Verbinden', 'Jedes Werkzeug erhält die Daten, die es braucht: Angebot, Auftrag, Kundendatensatz.'],
        ['Handeln', 'Hinweise und Aufgaben zur richtigen Zeit für die richtige Person. Die Entscheidungen bleiben bei Ihnen.'],
      ],
    },
    solutions: { eyebrow: 'Lösungen', title: 'Fünf Schwerpunkte. Ein Ziel: *dass alles funktioniert*.', problemLabel: 'Löst', examplesLabel: 'Beispiele' },
    projects: { eyebrow: 'Echte Projekte', title: 'Technologie, die bereits in *echten Unternehmen* arbeitet.', text: 'Keine geschönten Kennzahlen, keine Katalog-Testimonials: was im Einsatz ist, was entwickelt wird und was geplant ist.', all: 'Alle Projekte ansehen' },
    changing: { eyebrow: 'Was sich verändert', title: 'Technologie verändert *die Spielregeln*.', text: 'Ideen, Entdeckungen und echte Anwendungen, die Unternehmen verändern. Kurze Dokumentationen, mit Quellen.', all: 'Alle Folgen ansehen' },
    about: {
      eyebrow: 'Über Engrana', title: 'Technologie mit *Bodenhaftung*.',
      text: 'Engrana ist in Muro im Pla de Mallorca entstanden, aus der Vertriebsarbeit zwischen Unternehmen und der Kenntnis eines familiengeführten Großhandels von innen. Wir verkaufen Technologie nicht um ihrer selbst willen: Wir sorgen dafür, dass Unternehmen besser arbeiten.',
      principles: [['Nähe', 'Wir kommen zu Ihnen und sprechen Klartext.'], ['Technisches Können', 'Wir entwickeln unsere eigenen Werkzeuge.'], ['Vertriebserfahrung', 'Wir kommen aus dem Verkauf, nicht nur aus der IT.'], ['Maßgeschneidert', 'Mit Ihren Phasen und Ihren Begriffen.'], ['Direkter Draht', 'Sie sprechen mit dem, der es baut.'], ['Begleitung', 'Wir bleiben in der Nähe, wenn es läuft.']],
      cta: 'Engrana kennenlernen',
    },
    process: {
      eyebrow: 'Wie wir arbeiten', title: 'Erst verstehen. *Dann bauen.*',
      steps: [
        ['Wir lernen uns kennen', 'Sie erzählen uns, was Ihr Unternehmen macht und was Sie verbessern möchten, persönlich, per Videocall oder per E-Mail.'],
        ['Wir analysieren die Prozesse', 'Wir sehen uns an, wo Arbeit hereinkommt, wer sie bearbeitet, was abgetippt wird und wo Informationen verloren gehen.'],
        ['Wir entwerfen und zeigen', 'Sie sehen die Lösung mit Beispieldaten laufen, bevor sie angebunden wird, mit festem Umfang und Festpreis.'],
        ['Wir setzen um und begleiten', 'Wir führen sie in Phasen ein, schulen das Team und justieren anhand der echten Nutzung nach.'],
      ],
    },
    diag: {
      eyebrow: 'Kostenlose Analyse', title: 'Was, wenn Ihr Unternehmen *besser funktionieren* könnte?',
      text: 'Beschreiben Sie, wie Sie arbeiten, und finden wir heraus, welche Prozesse sich verbessern lassen. In wenigen Minuten erhalten Sie eine erste, unverbindliche Schätzung, ohne Ihre Daten anzugeben.',
      cta: 'Mein Unternehmen analysieren', points: ['Etwa 4 Minuten', 'Sofortiges Ergebnis', 'Ohne Registrierung'],
    },
    closing: { title: 'Jedes Unternehmen kann *besser funktionieren*.', cta: 'Sprechen wir', alt: 'oder starten Sie mit der kostenlosen Analyse' },
  },
};

export const PAGES = {
  solutions: {
    es: { seoTitle: 'Soluciones: automatización, CRM, IA, aplicaciones y marketing', meta: 'Automatización empresarial, sistemas comerciales y CRM, inteligencia artificial aplicada, desarrollo de aplicaciones y webs, y marketing digital. Engrana, Mallorca.', h1: 'Soluciones para que la empresa *funcione mejor*.', intro: 'No vendemos paquetes cerrados. Combinamos cinco especialidades según cómo trabaja cada empresa, empezando por lo que más se nota.' },
    en: { seoTitle: 'Solutions: automation, CRM, AI, apps and marketing', meta: 'Business automation, sales systems and CRM, applied AI, app and web development, and digital marketing. Engrana, Mallorca.', h1: 'Solutions so your company *works better*.', intro: 'We do not sell fixed packages. We combine five specialities according to how each company works, starting with what makes the biggest difference.' },
    de: { seoTitle: 'Lösungen: Automatisierung, CRM, KI, Apps und Marketing', meta: 'Prozessautomatisierung, Vertriebssysteme und CRM, angewandte KI, App- und Webentwicklung sowie digitales Marketing. Engrana, Mallorca.', h1: 'Lösungen, damit Ihr Unternehmen *besser funktioniert*.', intro: 'Wir verkaufen keine starren Pakete. Wir kombinieren fünf Schwerpunkte je nach Arbeitsweise des Unternehmens und beginnen mit dem, was am meisten bewirkt.' },
  },
  projects: {
    es: { seoTitle: 'Proyectos reales de automatización, CRM y aplicaciones', meta: 'Casos reales de Engrana: sistema comercial de INOX-BRICO, digitalización de pedidos de Gaspar Picó SL y aplicación de Taxi 25 Muro. Qué está en uso y qué está previsto.', h1: 'Proyectos reales, *contados con honestidad*.', intro: 'Cada caso explica de dónde partía la empresa, qué hemos construido y en qué estado está cada funcionalidad. Sin porcentajes que no podamos demostrar.' },
    en: { seoTitle: 'Real automation, CRM and app projects', meta: 'Real Engrana cases: the INOX-BRICO sales system, order digitisation at Gaspar Picó SL and the Taxi 25 Muro app. What is in use and what is planned.', h1: 'Real projects, *told honestly*.', intro: 'Each case explains where the company started, what we built and the status of every feature. No percentages we cannot prove.' },
    de: { seoTitle: 'Echte Projekte: Automatisierung, CRM und Apps', meta: 'Echte Engrana-Projekte: das Vertriebssystem von INOX-BRICO, die Digitalisierung von Bestellungen bei Gaspar Picó SL und die App von Taxi 25 Muro. Was im Einsatz und was geplant ist.', h1: 'Echte Projekte, *ehrlich erzählt*.', intro: 'Jedes Projekt zeigt, wo das Unternehmen stand, was wir gebaut haben und welchen Status jede Funktion hat. Ohne Prozentzahlen, die wir nicht belegen können.' },
  },
  changing: {
    es: { seoTitle: 'Lo que está cambiando: documentales sobre IA y empresa', meta: 'Serie audiovisual de Engrana sobre inteligencia artificial, automatización y transformación empresarial. Episodios breves, con fuentes y transcripción.', h1: 'Lo que está *cambiando*.', intro: 'Ideas, descubrimientos y aplicaciones reales que están transformando las empresas. Una serie de documentales breves, con fuentes verificadas y transcripción completa.' },
    en: { seoTitle: 'What is changing: documentaries on AI and business', meta: 'Engrana’s video series on artificial intelligence, automation and business transformation. Short episodes with sources and transcripts.', h1: 'What is *changing*.', intro: 'Ideas, discoveries and real applications that are transforming companies. A series of short documentaries with verified sources and full transcripts.' },
    de: { seoTitle: 'Was sich verändert: Dokumentationen zu KI und Unternehmen', meta: 'Die Videoreihe von Engrana über künstliche Intelligenz, Automatisierung und den Wandel von Unternehmen. Kurze Folgen mit Quellen und Transkript.', h1: 'Was sich *verändert*.', intro: 'Ideen, Entdeckungen und echte Anwendungen, die Unternehmen verändern. Eine Reihe kurzer Dokumentationen mit geprüften Quellen und vollständigem Transkript.' },
  },
  blog: {
    es: { seoTitle: 'Blog: tecnología práctica para empresas', meta: 'Artículos breves y prácticos sobre webs, automatización, sistemas comerciales e inteligencia artificial para empresas.', h1: 'Blog', intro: 'Ideas prácticas, sin tecnicismos, para empresas que quieren trabajar mejor.' },
    en: { seoTitle: 'Blog: practical technology for business', meta: 'Short, practical articles on websites, automation, sales systems and AI for companies.', h1: 'Blog', intro: 'Practical ideas, without jargon, for companies that want to work better.' },
    de: { seoTitle: 'Blog: praktische Technologie für Unternehmen', meta: 'Kurze, praxisnahe Artikel über Websites, Automatisierung, Vertriebssysteme und KI für Unternehmen.', h1: 'Blog', intro: 'Praktische Ideen ohne Fachjargon für Unternehmen, die besser arbeiten wollen.' },
  },
  about: {
    es: {
      seoTitle: 'Sobre Engrana: tecnología aplicada desde Muro, Mallorca', meta: 'Engrana es una empresa de ingeniería digital de Muro, Mallorca, fundada por Jaume Moranta. Automatización, sistemas comerciales e IA para empresas reales.',
      h1: 'Tecnología con los *pies en el suelo*.',
      intro: 'Engrana es una empresa de ingeniería digital de Muro, en el Pla de Mallorca. Ayudamos a empresas tradicionales a trabajar con más orden, control y tiempo.',
      story: {
        title: 'Un engranaje no hace ruido: hace que todo gire.',
        paras: [
          'Vemos cada día distribuidoras, talleres, comercios y empresas familiares que hacen un trabajo excelente pero pierden horas con papeles, llamadas y hojas de cálculo que nadie actualiza. La tecnología para arreglarlo existe y no es solo para las grandes empresas.',
          'Engrana no nace en una agencia: nace del trabajo comercial entre empresas en una distribuidora de suministro industrial y de conocer desde dentro un negocio familiar de distribución en Mallorca. Llamadas de prospección, solicitudes de precio, ofertas que dependen de un proveedor, seguimientos que se olvidan. De ese día a día salieron los primeros sistemas que hoy enseñamos como casos reales.',
          'Por eso no instalamos herramientas sin más. Entendemos cómo trabajáis, elegimos lo que de verdad os sirve, lo desarrollamos a medida, os enseñamos a usarlo y nos quedamos cerca por si algo falla.',
        ],
        philosophy: 'No se trata de incorporar tecnología por incorporarla. Se trata de conseguir que las empresas trabajen mejor.',
      },
      founder: { title: 'Quién está detrás', name: 'Jaume Moranta', role: 'Fundador de Engrana', text: 'Jaume fundó Engrana para llevar a las empresas de Mallorca herramientas hechas a su medida, explicadas en su idioma y a su ritmo. Cuando trabajas con Engrana, hablas directamente con quien diseña y construye la solución.' },
      local: {
        title: 'Som d’aquí. *Parlam clar.*', text: 'Somos de aquí y hablamos claro. Trabajamos desde Muro y vamos a ver a cada empresa a su sitio, en cualquier punto de Mallorca. También trabajamos a distancia.',
        items: [['Venim a veure’t', 'Vamos a tu empresa y lo hablamos en persona.'], ['Sense paraules rares', 'Te lo explicamos en mallorquín, castellano, inglés o alemán, sin tecnicismos.'], ['Sense sorpreses', 'Te decimos qué haremos y cuánto cuesta antes de empezar.'], ['Sempre a prop', 'Si algo falla, nos escribes y lo arreglamos.']],
        caption: 'Muro, en el Pla de Mallorca. Fotografía real.',
      },
      ideas: { title: 'Una idea a la semana', text: 'Frases breves sobre cómo entendemos el trabajo y la tecnología.' },
    },
    en: {
      seoTitle: 'About Engrana: applied technology from Muro, Mallorca', meta: 'Engrana is a digital engineering company from Muro, Mallorca, founded by Jaume Moranta. Automation, sales systems and AI for real companies.',
      h1: 'Technology with its *feet on the ground*.',
      intro: 'Engrana is a digital engineering company based in Muro, in the Pla de Mallorca. We help traditional companies work with more order, control and time.',
      story: {
        title: 'A gear makes no noise: it keeps everything turning.',
        paras: [
          'Every day we see distributors, workshops, shops and family businesses doing excellent work but losing hours to paperwork, phone calls and spreadsheets nobody updates. The technology to fix this exists, and it is not only for large companies.',
          'Engrana was not born in an agency. It grew out of B2B sales work at an industrial supply distributor and first-hand knowledge of a family distribution business in Mallorca: prospecting calls, price requests, quotes that depend on a supplier, follow-ups that get forgotten. The first systems we now show as real cases came out of that daily work.',
          'That is why we do not just install tools. We understand how you work, choose what really helps, build it to measure, teach you to use it and stay close in case anything goes wrong.',
        ],
        philosophy: 'It is not about adopting technology for its own sake. It is about helping companies work better.',
      },
      founder: { title: 'Who is behind it', name: 'Jaume Moranta', role: 'Founder of Engrana', text: 'Jaume founded Engrana to bring Mallorca’s companies tools built for them, explained in their language and at their pace. When you work with Engrana, you talk directly to the person who designs and builds the solution.' },
      local: {
        title: 'Som d’aquí. *Parlam clar.*', text: '“We are from here and we speak plainly.” We work from Muro and visit each company on site anywhere in Mallorca. We also work remotely.',
        items: [['Venim a veure’t', 'We come to your company and talk in person.'], ['Sense paraules rares', 'No jargon: we explain it in Mallorcan, Spanish, English or German.'], ['Sense sorpreses', 'You know what we will do and what it costs before we start.'], ['Sempre a prop', 'If something fails, write to us and we fix it.']],
        caption: 'Muro, in the Pla de Mallorca. Real photograph.',
      },
      ideas: { title: 'One idea a week', text: 'Short thoughts on how we see work and technology.' },
    },
    de: {
      seoTitle: 'Über Engrana: angewandte Technologie aus Muro, Mallorca', meta: 'Engrana ist ein Unternehmen für digitales Engineering aus Muro, Mallorca, gegründet von Jaume Moranta. Automatisierung, Vertriebssysteme und KI für echte Unternehmen.',
      h1: 'Technologie mit *Bodenhaftung*.',
      intro: 'Engrana ist ein Unternehmen für digitales Engineering aus Muro im Pla de Mallorca. Wir helfen traditionellen Unternehmen, mit mehr Ordnung, Kontrolle und Zeit zu arbeiten.',
      story: {
        title: 'Ein Zahnrad macht keinen Lärm: Es hält alles in Bewegung.',
        paras: [
          'Täglich sehen wir Großhändler, Werkstätten, Geschäfte und Familienbetriebe, die hervorragende Arbeit leisten, aber Stunden mit Papierkram, Telefonaten und Tabellen verlieren, die niemand pflegt. Die Technologie, um das zu ändern, gibt es, und sie ist nicht nur etwas für große Unternehmen.',
          'Engrana ist nicht in einer Agentur entstanden, sondern aus der Vertriebsarbeit bei einem technischen Großhändler und der Kenntnis eines familiengeführten Großhandels auf Mallorca von innen: Akquiseanrufe, Preisanfragen, Angebote, die von Lieferanten abhängen, vergessenes Nachfassen. Aus diesem Alltag sind die ersten Systeme entstanden, die wir heute als echte Projekte zeigen.',
          'Darum installieren wir nicht einfach Werkzeuge. Wir verstehen, wie Sie arbeiten, wählen, was wirklich hilft, entwickeln es maßgeschneidert, zeigen Ihnen die Nutzung und bleiben in der Nähe, falls etwas nicht funktioniert.',
        ],
        philosophy: 'Es geht nicht darum, Technologie um ihrer selbst willen einzuführen. Es geht darum, dass Unternehmen besser arbeiten.',
      },
      founder: { title: 'Wer dahintersteht', name: 'Jaume Moranta', role: 'Gründer von Engrana', text: 'Jaume hat Engrana gegründet, um Unternehmen auf Mallorca Werkzeuge zu bieten, die für sie gebaut sind, in ihrer Sprache erklärt und in ihrem Tempo eingeführt. Bei Engrana sprechen Sie direkt mit dem, der die Lösung entwirft und baut.' },
      local: {
        title: 'Som d’aquí. *Parlam clar.*', text: '„Wir sind von hier und sprechen Klartext.“ Wir arbeiten von Muro aus und besuchen jedes Unternehmen vor Ort, überall auf Mallorca. Wir arbeiten auch remote.',
        items: [['Venim a veure’t', 'Wir kommen zu Ihnen und sprechen persönlich.'], ['Sense paraules rares', 'Kein Fachjargon: auf Mallorquinisch, Spanisch, Englisch oder Deutsch.'], ['Sense sorpreses', 'Sie wissen vor Beginn, was wir tun und was es kostet.'], ['Sempre a prop', 'Wenn etwas nicht läuft, schreiben Sie uns, und wir beheben es.']],
        caption: 'Muro im Pla de Mallorca. Echtes Foto.',
      },
      ideas: { title: 'Eine Idee pro Woche', text: 'Kurze Gedanken dazu, wie wir Arbeit und Technologie verstehen.' },
    },
  },
  contact: {
    es: { seoTitle: 'Contacto: hablemos de tu empresa', meta: 'Escríbenos y cuéntanos cómo trabajáis. Respondemos en menos de 48 horas. Engrana, Muro, Mallorca.', h1: 'Hablemos de *tu empresa*.', intro: 'Cuéntanos a qué os dedicáis y qué os gustaría mejorar. Te respondemos en menos de 48 horas, sin compromiso.', altTitle: '¿Prefieres empezar por los números?', altText: 'El diagnóstico gratuito te da una primera estimación en unos minutos.', emailLabel: 'Correo', whereLabel: 'Dónde', responseLabel: 'Respuesta' },
    en: { seoTitle: 'Contact: let’s talk about your company', meta: 'Write to us and tell us how you work. We reply within 48 hours. Engrana, Muro, Mallorca.', h1: 'Let’s talk about *your company*.', intro: 'Tell us what you do and what you would like to improve. We will reply within 48 hours, with no obligation.', altTitle: 'Prefer to start with numbers?', altText: 'The free assessment gives you a first estimate in a few minutes.', emailLabel: 'Email', whereLabel: 'Where', responseLabel: 'Response' },
    de: { seoTitle: 'Kontakt: Sprechen wir über Ihr Unternehmen', meta: 'Schreiben Sie uns, wie Sie arbeiten. Wir antworten innerhalb von 48 Stunden. Engrana, Muro, Mallorca.', h1: 'Sprechen wir über *Ihr Unternehmen*.', intro: 'Erzählen Sie uns, was Sie machen und was Sie verbessern möchten. Wir antworten innerhalb von 48 Stunden, unverbindlich.', altTitle: 'Lieber zuerst mit Zahlen beginnen?', altText: 'Die kostenlose Analyse liefert in wenigen Minuten eine erste Einschätzung.', emailLabel: 'E-Mail', whereLabel: 'Wo', responseLabel: 'Antwort' },
  },
  thanks: {
    es: { seoTitle: 'Mensaje recibido', meta: 'Hemos recibido tu mensaje. Te responderemos en menos de 48 horas desde Engrana, en Muro (Mallorca).', h1: 'Gracias. *Mensaje recibido.*', intro: 'Te responderemos en menos de 48 horas. Mientras tanto, puedes ver cómo trabajamos en empresas reales.' },
    en: { seoTitle: 'Message received', meta: 'We have received your message. Engrana will reply within 48 hours from Muro, Mallorca.', h1: 'Thank you. *Message received.*', intro: 'We will reply within 48 hours. In the meantime, see how we work with real companies.' },
    de: { seoTitle: 'Nachricht erhalten', meta: 'Wir haben Ihre Nachricht erhalten. Engrana antwortet innerhalb von 48 Stunden aus Muro, Mallorca.', h1: 'Danke. *Nachricht erhalten.*', intro: 'Wir antworten innerhalb von 48 Stunden. Sehen Sie sich in der Zwischenzeit an, wie wir mit echten Unternehmen arbeiten.' },
  },
};

// Ideas de la semana (antigua sección Filosofía). Añade la más nueva arriba.
export const IDEAS = [
  { num: '02', date: '2026-11-09', image: 'idea-02', en: 'Repetitive for the machines.', es: 'Lo repetitivo, para las máquinas.', de: 'Das Repetitive den Maschinen.', meaning: { es: 'Tu talento no está en copiar datos, sino en lo que solo tú sabes hacer.', en: 'Your talent is not in copying data, but in what only you can do.', de: 'Ihr Talent liegt nicht im Abtippen, sondern in dem, was nur Sie können.' } },
  { num: '01', date: '2026-11-04', image: 'idea-01', en: 'Your time is worth more than copy-paste.', es: 'Tu tiempo vale más que copiar y pegar.', de: 'Ihre Zeit ist mehr wert als Kopieren und Einfügen.', meaning: { es: 'No se trata de ir más rápido, sino de dejar de hacer lo que ya no necesitas hacer.', en: 'It is not about going faster, but about no longer doing what you no longer need to do.', de: 'Es geht nicht darum, schneller zu sein, sondern darum, nicht mehr zu tun, was nicht mehr nötig ist.' } },
];
```

### `web/content/legal.mjs` (completo)
```javascript
// =====================================================================
// Privacidad y cookies. Los datos marcados como PENDIENTE debe completarlos
// Engrana antes de publicar (titular, NIF, domicilio). No se inventan.
// =====================================================================

export const LEGAL = {
  es: {
    seoTitle: 'Privacidad y cookies', meta: 'Cómo trata Engrana los datos personales que recibe a través de esta web y qué cookies utiliza.',
    h1: 'Privacidad y cookies', updated: 'Última actualización: 1 de diciembre de 2026',
    pending: 'Dato pendiente de completar por Engrana antes de publicar',
    sections: [
      ['Responsable', ['Titular: <mark>[PENDIENTE: nombre o razón social]</mark> («Engrana»).', 'NIF: <mark>[PENDIENTE]</mark>. Domicilio: <mark>[PENDIENTE]</mark>, Muro (Mallorca, Illes Balears).', 'Contacto: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['Qué datos tratamos y para qué', ['Los que nos envías en los formularios de contacto y de diagnóstico: nombre, empresa, correo, teléfono (opcional), sector, mensaje y, si pides el informe, las respuestas y el resultado del diagnóstico.', 'Los usamos únicamente para responder a tu solicitud y, si lo pides, preparar el informe o una propuesta. No los usamos para enviar publicidad ni los cedemos a terceros.', 'El cálculo del diagnóstico se hace en tu navegador: si no pides el informe, tus respuestas no se envían a ningún sitio.']],
      ['Base legal', ['Tu consentimiento al enviar el formulario y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).']],
      ['Quién nos ayuda a tratarlos', ['Netlify, Inc. aloja la web y recibe los formularios (Netlify Forms). Es un proveedor de Estados Unidos que ofrece cláusulas contractuales tipo de la Comisión Europea.', 'El correo de respuesta se gestiona con nuestro proveedor de correo profesional. <mark>[PENDIENTE: confirmar proveedor y garantías]</mark>']],
      ['Cuánto tiempo los guardamos', ['Mientras dure la relación o la conversación y, después, el tiempo necesario para atender posibles responsabilidades. <mark>[PENDIENTE: plazo concreto]</mark>']],
      ['Tus derechos', ['Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@engrana-mallorca.com. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).']],
      ['Cookies', ['Sin tu permiso solo usamos lo imprescindible para que la web funcione y para recordar tu elección sobre cookies (almacenamiento local del navegador).', 'Si aceptas, cargamos la etiqueta de Google (Google Ads) para medir qué campañas traen visitas y solicitudes. Puedes cambiar tu elección en cualquier momento con el enlace «Configurar cookies» del pie de página.', 'Los vídeos de esta web se sirven desde nuestro propio alojamiento: no cargan YouTube ni otros reproductores externos.']],
    ],
  },
  en: {
    seoTitle: 'Privacy and cookies', meta: 'How Engrana processes the personal data it receives through this website and which cookies it uses.',
    h1: 'Privacy and cookies', updated: 'Last updated: 1 December 2026',
    pending: 'Detail pending completion by Engrana before publication',
    sections: [
      ['Controller', ['Owner: <mark>[PENDING: name or company name]</mark> (“Engrana”).', 'Tax ID: <mark>[PENDING]</mark>. Address: <mark>[PENDING]</mark>, Muro (Mallorca, Balearic Islands, Spain).', 'Contact: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['What data we process and why', ['The data you send us through the contact and assessment forms: name, company, email, phone (optional), sector, message and, if you request the report, the assessment answers and result.', 'We use it only to reply to your request and, if you ask, to prepare the report or a proposal. We do not use it for advertising and we do not share it with third parties.', 'The assessment is calculated in your browser: if you do not request the report, your answers are not sent anywhere.']],
      ['Legal basis', ['Your consent when you submit the form and steps taken at your request prior to entering into a contract (Art. 6(1)(a) and 6(1)(b) GDPR).']],
      ['Processors', ['Netlify, Inc. hosts the website and receives the forms (Netlify Forms). It is a US provider that offers the European Commission’s standard contractual clauses.', 'Replies are handled through our business email provider. <mark>[PENDING: confirm provider and safeguards]</mark>']],
      ['How long we keep it', ['For as long as the relationship or conversation lasts and, afterwards, for the time needed to deal with any possible liabilities. <mark>[PENDING: specific period]</mark>']],
      ['Your rights', ['You can request access, rectification, erasure, objection, restriction and portability by writing to info@engrana-mallorca.com. You may also lodge a complaint with the Spanish Data Protection Agency (aepd.es).']],
      ['Cookies', ['Without your permission we only use what is strictly necessary for the site to work and to remember your cookie choice (browser local storage).', 'If you accept, we load the Google tag (Google Ads) to measure which campaigns bring visits and requests. You can change your choice at any time using the “Cookie settings” link in the footer.', 'The videos on this site are served from our own hosting: they do not load YouTube or other external players.']],
    ],
  },
  de: {
    seoTitle: 'Datenschutz und Cookies', meta: 'Wie Engrana personenbezogene Daten verarbeitet, die über diese Website eingehen, und welche Cookies verwendet werden.',
    h1: 'Datenschutz und Cookies', updated: 'Stand: 1. Dezember 2026',
    pending: 'Angabe wird von Engrana vor der Veröffentlichung ergänzt',
    sections: [
      ['Verantwortlicher', ['Inhaber: <mark>[AUSSTEHEND: Name oder Firma]</mark> („Engrana“).', 'Steuernummer: <mark>[AUSSTEHEND]</mark>. Anschrift: <mark>[AUSSTEHEND]</mark>, Muro (Mallorca, Balearen, Spanien).', 'Kontakt: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['Welche Daten wir verarbeiten und wozu', ['Die Daten, die Sie über das Kontakt- und das Analyseformular senden: Name, Unternehmen, E-Mail, Telefon (optional), Branche, Nachricht und, wenn Sie den Bericht anfordern, die Antworten und das Ergebnis der Analyse.', 'Wir verwenden sie ausschließlich, um Ihre Anfrage zu beantworten und auf Wunsch den Bericht oder ein Angebot zu erstellen. Keine Werbung, keine Weitergabe an Dritte.', 'Die Analyse wird in Ihrem Browser berechnet: Ohne Berichtsanforderung werden Ihre Antworten nirgendwohin gesendet.']],
      ['Rechtsgrundlage', ['Ihre Einwilligung beim Absenden des Formulars und vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. a und b DSGVO).']],
      ['Auftragsverarbeiter', ['Netlify, Inc. hostet die Website und empfängt die Formulare (Netlify Forms). Der US-Anbieter stellt die Standardvertragsklauseln der Europäischen Kommission bereit.', 'Antworten erfolgen über unseren geschäftlichen E-Mail-Anbieter. <mark>[AUSSTEHEND: Anbieter und Garantien bestätigen]</mark>']],
      ['Speicherdauer', ['Für die Dauer der Geschäftsbeziehung oder des Gesprächs und anschließend so lange, wie es zur Abwehr möglicher Ansprüche nötig ist. <mark>[AUSSTEHEND: konkrete Frist]</mark>']],
      ['Ihre Rechte', ['Sie können Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit per E-Mail an info@engrana-mallorca.com verlangen. Zudem können Sie sich bei der spanischen Datenschutzbehörde (aepd.es) beschweren.']],
      ['Cookies', ['Ohne Ihre Zustimmung nutzen wir nur, was für den Betrieb der Website nötig ist, und speichern Ihre Cookie-Entscheidung (lokaler Browserspeicher).', 'Wenn Sie zustimmen, laden wir das Google-Tag (Google Ads), um zu messen, welche Kampagnen Besuche und Anfragen bringen. Ihre Wahl können Sie jederzeit über „Cookie-Einstellungen“ in der Fußzeile ändern.', 'Die Videos dieser Website werden von unserem eigenen Hosting ausgeliefert: Es werden weder YouTube noch andere externe Player geladen.']],
    ],
  },
};
```

### `web/content/projects.mjs` (completo)
```javascript
// =====================================================================
// Proyectos reales. Solo datos verificables: sin métricas ni testimonios inventados.
// status por funcionalidad: 'live' (en uso / implementado), 'dev' (en desarrollo), 'planned' (previsto)
// =====================================================================

export const STATUS = {
  es: { live: 'En uso', dev: 'En desarrollo', planned: 'Previsto' },
  en: { live: 'In use', dev: 'In development', planned: 'Planned' },
  de: { live: 'Im Einsatz', dev: 'In Entwicklung', planned: 'Geplant' },
};

export const PROJECTS = [
  {
    key: 'prj-inox', name: 'INOX-BRICO', cover: 'inox-panel-comercial', gallery: ['inox-panel-comercial'], service: 'svc-crm', overall: 'live',
    url: 'https://www.inox-brico.com',
    es: {
      sector: 'Tornillería y fijaciones de acero inoxidable', location: 'Valencia', format: 'Herramientas web internas', statusText: 'En uso',
      title: 'Un equipo comercial que sabe qué toca.',
      summary: 'Pipeline de solicitudes, ofertas y pedidos y un panel diario para cada comercial, desarrollados a medida para una distribuidora de tornillería inoxidable.',
      meta: 'Caso real: pipeline comercial y panel diario a medida para INOX-BRICO, distribuidora de tornillería inoxidable. Funcionalidades en uso, sin métricas infladas.',
      company: 'Distribuidora con sede en Valencia dedicada a la tornillería y las fijaciones de acero inoxidable para empresas: calidades A2, A4, Duplex y Superduplex bajo normas DIN e ISO.',
      problem: 'La información estaba repartida entre bandejas de correo, la hoja de contactos de la empresa y las notas de cada comercial. Cada solicitud podía implicar consultar proveedores, preparar una oferta y hacer seguimiento hasta el pedido. La hoja de contactos tenía que seguir siendo la base: no se quería migrar a un programa nuevo.',
      solution: 'Dos herramientas internas a su medida, con sus fases, sus plazos y su vocabulario: un pipeline comercial en el que cada solicitud avanza por fases hasta la entrega, y un panel «Hoy» con la jornada de cada comercial.',
      captions: ['Panel «Hoy»: seguimientos de ofertas pendientes, con su vencimiento, y clientes que toca cuidar, con acceso directo a llamar, escribir o registrar el contacto.'],
      note: 'Captura real del sistema en uso. Nombres de clientes y datos identificativos difuminados.',
      features: [
        ['Pipeline comercial', 'Solicitudes, ofertas y pedidos por fases (pendiente, entrada, procesando, sondeo, ofertado, confirmado, enviado, entregado), con plazo por fase y avisos de vencimiento.', 'live'],
        ['Proveedores y tareas', 'Solicitudes que dependen de un proveedor, etiquetas de lo que toca hacer y filtro por comercial.', 'live'],
        ['Panel «Hoy»', 'Llamadas del día y de la semana, correos por atender, agenda y siguientes llamadas.', 'live'],
        ['Completar fichas', 'Cola de empresas a las que les falta web, teléfono o correo; se guarda en la hoja de contactos.', 'live'],
        ['Modo llamadas', 'Sirve la siguiente empresa a llamar con su ficha.', 'live'],
        ['Registro de correos', 'Correos y envíos anotados automáticamente en la hoja de contactos.', 'live'],
      ],
      results: 'Las seis funcionalidades descritas están en uso diario. No publicamos porcentajes de mejora porque no podemos acreditarlos con una medición formal.',
    },
    en: {
      sector: 'Stainless-steel fasteners', location: 'Valencia, Spain', format: 'Internal web tools', statusText: 'In use',
      title: 'A sales team that knows what comes next.',
      summary: 'A pipeline for requests, quotes and orders plus a daily dashboard for every sales rep, custom-built for a distributor of stainless-steel fasteners.',
      meta: 'Real case: custom sales pipeline and daily dashboard for INOX-BRICO, a stainless-steel fastener distributor. Features in use, no inflated metrics.',
      company: 'A Valencia-based distributor of stainless-steel screws and fasteners for businesses: A2, A4, Duplex and Super Duplex grades to DIN and ISO standards.',
      problem: 'Information was scattered across inboxes, the company’s contact sheet and each rep’s notes. A request could involve checking suppliers, preparing a quote and following up until the order. The contact sheet had to remain the foundation: the company did not want to migrate to new software.',
      solution: 'Two tailor-made internal tools with their own stages, deadlines and vocabulary: a sales pipeline in which every request moves through stages until delivery, and a “Today” dashboard with each rep’s working day.',
      captions: ['“Today” dashboard: pending quote follow-ups with their due time, and customers who need attention, with one-click call, email or log contact.'],
      note: 'Real screenshot of the system in use. Customer names and identifying data blurred.',
      features: [
        ['Sales pipeline', 'Requests, quotes and orders by stage (pending, intake, processing, sourcing, quoted, confirmed, shipped, delivered), with a deadline per stage and overdue alerts.', 'live'],
        ['Suppliers and tasks', 'Requests waiting on a supplier, next-action tags and a filter by rep.', 'live'],
        ['“Today” dashboard', 'Calls for the day and week, emails to answer, agenda and next calls.', 'live'],
        ['Record completion', 'A queue of companies missing a website, phone or email; saved back to the contact sheet.', 'live'],
        ['Call mode', 'Serves the next company to call together with its record.', 'live'],
        ['Email log', 'Emails and mailings recorded automatically in the contact sheet.', 'live'],
      ],
      results: 'All six features described are in daily use. We do not publish improvement percentages because we cannot back them with a formal measurement.',
    },
    de: {
      sector: 'Edelstahl-Verbindungselemente', location: 'Valencia, Spanien', format: 'Interne Webwerkzeuge', statusText: 'Im Einsatz',
      title: 'Ein Vertriebsteam, das weiß, was ansteht.',
      summary: 'Eine Pipeline für Anfragen, Angebote und Aufträge und ein Tages-Dashboard für jeden Vertriebsmitarbeiter, maßgeschneidert für einen Großhändler für Edelstahlschrauben.',
      meta: 'Praxisbeispiel: maßgeschneiderte Vertriebspipeline und Tages-Dashboard für INOX-BRICO, Großhändler für Edelstahl-Verbindungselemente. Funktionen im Einsatz, keine geschönten Kennzahlen.',
      company: 'Ein Großhändler mit Sitz in Valencia für Schrauben und Verbindungselemente aus Edelstahl für Unternehmen: Güten A2, A4, Duplex und Superduplex nach DIN- und ISO-Normen.',
      problem: 'Die Informationen waren über Postfächer, die Kontakttabelle des Unternehmens und die Notizen der einzelnen Mitarbeiter verteilt. Eine Anfrage konnte bedeuten, Lieferanten anzufragen, ein Angebot zu erstellen und bis zum Auftrag nachzufassen. Die Kontakttabelle sollte die Grundlage bleiben: Ein Umstieg auf neue Software war nicht gewünscht.',
      solution: 'Zwei maßgeschneiderte interne Werkzeuge mit eigenen Phasen, Fristen und Begriffen: eine Vertriebspipeline, in der jede Anfrage bis zur Lieferung durch die Phasen wandert, und ein „Heute“-Dashboard mit dem Arbeitstag jedes Mitarbeiters.',
      captions: ['„Heute“-Dashboard: offene Angebots-Nachfassungen mit Fälligkeit und Kunden, um die man sich kümmern sollte – mit direktem Anruf, E-Mail oder Kontaktvermerk.'],
      note: 'Echter Screenshot des Systems im Einsatz. Kundennamen und identifizierende Daten unkenntlich gemacht.',
      features: [
        ['Vertriebspipeline', 'Anfragen, Angebote und Aufträge nach Phasen (ausstehend, Eingang, in Bearbeitung, Lieferantenanfrage, angeboten, bestätigt, versendet, geliefert), mit Frist je Phase und Überfälligkeitshinweisen.', 'live'],
        ['Lieferanten und Aufgaben', 'Anfragen, die auf Lieferanten warten, Hinweise auf den nächsten Schritt und Filter nach Mitarbeiter.', 'live'],
        ['„Heute“-Dashboard', 'Anrufe des Tages und der Woche, offene E-Mails, Termine und nächste Anrufe.', 'live'],
        ['Datensätze vervollständigen', 'Liste der Firmen ohne Website, Telefon oder E-Mail; Speicherung in der Kontakttabelle.', 'live'],
        ['Anrufmodus', 'Zeigt die nächste anzurufende Firma mit ihrem Datensatz.', 'live'],
        ['E-Mail-Protokoll', 'E-Mails und Versendungen werden automatisch in der Kontakttabelle vermerkt.', 'live'],
      ],
      results: 'Alle sechs beschriebenen Funktionen sind täglich im Einsatz. Prozentuale Verbesserungen veröffentlichen wir nicht, weil wir sie nicht durch eine formale Messung belegen können.',
    },
  },
  {
    key: 'prj-gaspar', name: 'Gaspar Picó SL', cover: 'muro-aerea', gallery: ['muro-aerea'], service: 'svc-automation', overall: 'dev',
    es: {
      sector: 'Distribución agrícola', location: 'Mallorca', format: 'Digitalización de pedidos y comunicaciones', statusText: 'Proyecto en curso',
      title: 'Pedidos ordenados en el campo.',
      summary: 'Distribuidora agrícola familiar de Mallorca. Estamos reuniendo los pedidos en un solo sitio, ordenando las comunicaciones y reduciendo el papel en la administración.',
      meta: 'Proyecto en curso con Gaspar Picó SL, distribuidora agrícola de Mallorca: registro único de pedidos y comunicaciones ordenadas. Qué está en desarrollo y qué está previsto.',
      company: 'Empresa familiar de Mallorca que distribuye fertilizantes y productos para el campo, con venta al por mayor y atención a clientes de la isla.',
      problem: 'Los pedidos llegan por teléfono, WhatsApp y correo y se anotan a mano antes de prepararlos. Con la información repartida entre canales y libretas es difícil ver qué pedidos hay pendientes, cuáles se han preparado y qué documentos corresponden a cada uno. En temporada alta todo depende de que nadie olvide nada.',
      solution: 'Un único registro de pedidos con su estado y su cliente, las comunicaciones ordenadas y menos papel, por fases.',
      captions: ['Parcelas de cultivo alrededor de Muro, en el Pla de Mallorca: el tipo de campo al que abastece una distribuidora agrícola de la isla. Fotografía de la zona; no muestra la empresa.'],
      note: 'Proyecto en curso: no mostramos capturas hasta que haya pantallas en uso.',
      features: [
        ['Registro único de pedidos', 'Pedidos de todos los canales en un solo sitio, con cliente, fecha y estado.', 'dev'],
        ['Comunicaciones ordenadas', 'Correo organizado por clientes, proveedores y administración.', 'dev'],
        ['Menos papel en administración', 'Documentos digitales asociados a cada pedido.', 'planned'],
        ['Avisos de pedidos pendientes', 'Recordatorio de pedidos sin preparar o sin entregar.', 'planned'],
      ],
      results: 'Proyecto en curso. Publicaremos resultados cuando las funcionalidades estén en uso y puedan comprobarse.',
    },
    en: {
      sector: 'Agricultural distribution', location: 'Mallorca', format: 'Digitising orders and communications', statusText: 'Ongoing project',
      title: 'Orders in order, out in the fields.',
      summary: 'A family-run agricultural distributor in Mallorca. We are bringing orders into one place, organising communications and reducing paperwork in the office.',
      meta: 'Ongoing project with Gaspar Picó SL, an agricultural distributor in Mallorca: one order register and organised communications. What is in development and what is planned.',
      company: 'A family business in Mallorca distributing fertilisers and farming supplies, selling wholesale and serving customers across the island.',
      problem: 'Orders arrive by phone, WhatsApp and email and are written down by hand before being prepared. With information spread across channels and notebooks, it is hard to see which orders are pending, which are ready and which documents belong to each. In peak season everything depends on nobody forgetting anything.',
      solution: 'A single order register with status and customer, organised communications and less paper, delivered in phases.',
      captions: ['Farmland around Muro, in the Pla de Mallorca: the kind of fields an island agricultural distributor supplies. Photo of the area; it does not show the company.'],
      note: 'Ongoing project: we will not show screenshots until screens are in use.',
      features: [
        ['Single order register', 'Orders from every channel in one place, with customer, date and status.', 'dev'],
        ['Organised communications', 'Email organised by customers, suppliers and administration.', 'dev'],
        ['Less paperwork', 'Digital documents linked to each order.', 'planned'],
        ['Pending-order alerts', 'Reminders for orders not yet prepared or delivered.', 'planned'],
      ],
      results: 'Ongoing project. We will publish results once the features are in use and can be verified.',
    },
    de: {
      sector: 'Landwirtschaftlicher Großhandel', location: 'Mallorca', format: 'Digitalisierung von Bestellungen und Kommunikation', statusText: 'Laufendes Projekt',
      title: 'Ordnung in den Bestellungen, draußen auf dem Feld.',
      summary: 'Ein familiengeführter Agrarhändler auf Mallorca. Wir führen die Bestellungen an einem Ort zusammen, ordnen die Kommunikation und reduzieren Papier in der Verwaltung.',
      meta: 'Laufendes Projekt mit Gaspar Picó SL, Agrarhändler auf Mallorca: ein zentrales Bestellregister und geordnete Kommunikation. Was in Entwicklung und was geplant ist.',
      company: 'Ein Familienunternehmen auf Mallorca, das Dünger und Agrarbedarf im Großhandel vertreibt und Kunden auf der ganzen Insel betreut.',
      problem: 'Bestellungen kommen per Telefon, WhatsApp und E-Mail und werden vor der Kommissionierung von Hand notiert. Wenn Informationen über Kanäle und Notizbücher verteilt sind, ist schwer zu erkennen, welche Bestellungen offen, welche vorbereitet sind und welche Unterlagen dazugehören. In der Hochsaison hängt alles davon ab, dass niemand etwas vergisst.',
      solution: 'Ein zentrales Bestellregister mit Status und Kunde, geordnete Kommunikation und weniger Papier, umgesetzt in Phasen.',
      captions: ['Felder rund um Muro im Pla de Mallorca: die Art von Landwirtschaft, die ein Agrarhändler der Insel beliefert. Foto der Gegend; es zeigt nicht das Unternehmen.'],
      note: 'Laufendes Projekt: Screenshots zeigen wir erst, wenn Masken im Einsatz sind.',
      features: [
        ['Zentrales Bestellregister', 'Bestellungen aus allen Kanälen an einem Ort, mit Kunde, Datum und Status.', 'dev'],
        ['Geordnete Kommunikation', 'E-Mails nach Kunden, Lieferanten und Verwaltung sortiert.', 'dev'],
        ['Weniger Papier', 'Digitale Dokumente, die jeder Bestellung zugeordnet sind.', 'planned'],
        ['Hinweise auf offene Bestellungen', 'Erinnerung an nicht vorbereitete oder nicht gelieferte Bestellungen.', 'planned'],
      ],
      results: 'Laufendes Projekt. Ergebnisse veröffentlichen wir, sobald die Funktionen im Einsatz und überprüfbar sind.',
    },
  },
  {
    key: 'prj-taxi', name: 'Taxi 25 Muro', cover: 'taxi25-panel', gallery: ['taxi25-panel'], service: 'svc-web', overall: 'dev',
    es: {
      sector: 'Taxi', location: 'Muro, Mallorca', format: 'Aplicación web móvil', statusText: 'En desarrollo por fases',
      title: 'La gestión del día, en el móvil.',
      summary: 'Una aplicación web a medida para una empresa de taxi de Muro: acceso por usuario, lo facturado en el día y la actividad de cada taxista. El resto, por fases.',
      meta: 'Caso real: aplicación web móvil a medida para Taxi 25 Muro. Acceso por usuario y resumen diario implementados; reservas, caja y facturación previstas.',
      company: 'Empresa de taxi de Muro, en Mallorca, con varios taxistas trabajando en la calle.',
      problem: 'Los viajes, la caja y los gastos de cada día se apuntaban a mano, y la administración tenía que reunir después la información de cada taxista. Hacía falta una herramienta en el móvil, sencilla y rápida de consultar entre servicio y servicio.',
      solution: 'Una aplicación propia, diseñada y desarrollada desde cero con su identidad visual: acceso por usuario para cada taxista y la administración, y un resumen del día con lo facturado y los viajes por taxista.',
      captions: ['Panel de administración: resumen del día y del mes, viajes de los últimos 14 días, avisos, lo que requiere atención y la actividad de cada taxista.'],
      note: 'Captura real. Nombres e importes difuminados.',
      features: [
        ['Identidad visual propia', 'Pantallas con la marca de Taxi 25 Muro.', 'live'],
        ['Acceso por usuario', 'Cada taxista y la administración con su acceso; el móvil recuerda la sesión.', 'live'],
        ['Resumen de administración', 'Facturado hoy, viajes del día y resumen por taxista.', 'live'],
        ['Reservas y hojas de ruta', 'Registro de cada servicio y reserva.', 'planned'],
        ['Caja y gastos', 'Cierre de caja diario y gastos de cada vehículo.', 'planned'],
        ['Facturación', 'Facturas a clientes y empresas desde el móvil.', 'planned'],
      ],
      results: 'La base (identidad, accesos y resumen de administración) está implementada. Las siguientes fases se añaden cuando el uso real las justifica.',
    },
    en: {
      sector: 'Taxi', location: 'Muro, Mallorca', format: 'Mobile web application', statusText: 'Developed in phases',
      title: 'The day’s business, on the phone.',
      summary: 'A custom web app for a taxi company in Muro: user accounts, the day’s revenue and each driver’s activity. The rest follows in phases.',
      meta: 'Real case: custom mobile web app for Taxi 25 Muro. User accounts and daily summary implemented; bookings, cash and invoicing planned.',
      company: 'A taxi company in Muro, Mallorca, with several drivers working on the road.',
      problem: 'Trips, cash and daily expenses were written by hand, and the office then had to collect every driver’s information. The company needed a mobile tool that was simple and quick to check between jobs.',
      solution: 'A dedicated application, designed and built from scratch with its own visual identity: accounts for each driver and the office, and a daily summary with revenue and trips per driver.',
      captions: ['Admin dashboard: daily and monthly summary, trips over the last 14 days, alerts, items that need attention and each driver’s activity.'],
      note: 'Real screenshot. Names and amounts blurred.',
      features: [
        ['Own visual identity', 'Screens branded for Taxi 25 Muro.', 'live'],
        ['User accounts', 'Each driver and the office have their own login; the phone remembers the session.', 'live'],
        ['Admin summary', 'Today’s revenue, trips and a summary per driver.', 'live'],
        ['Bookings and route sheets', 'A record of every job and booking.', 'planned'],
        ['Cash and expenses', 'Daily cash-up and expenses per vehicle.', 'planned'],
        ['Invoicing', 'Invoices to customers and companies from the phone.', 'planned'],
      ],
      results: 'The foundation (identity, accounts and admin summary) is implemented. Further phases are added when real use justifies them.',
    },
    de: {
      sector: 'Taxi', location: 'Muro, Mallorca', format: 'Mobile Webanwendung', statusText: 'Entwicklung in Phasen',
      title: 'Das Tagesgeschäft auf dem Smartphone.',
      summary: 'Eine individuelle Webanwendung für ein Taxiunternehmen in Muro: Benutzerzugänge, der Tagesumsatz und die Aktivität jedes Fahrers. Der Rest folgt in Phasen.',
      meta: 'Praxisbeispiel: individuelle mobile Webanwendung für Taxi 25 Muro. Benutzerzugänge und Tagesübersicht umgesetzt; Buchungen, Kasse und Rechnungen geplant.',
      company: 'Ein Taxiunternehmen in Muro auf Mallorca mit mehreren Fahrern im Einsatz.',
      problem: 'Fahrten, Kasse und tägliche Ausgaben wurden von Hand notiert, und die Verwaltung musste die Informationen jedes Fahrers anschließend zusammentragen. Gebraucht wurde ein mobiles Werkzeug, das zwischen zwei Fahrten schnell und einfach abrufbar ist.',
      solution: 'Eine eigene Anwendung, von Grund auf entworfen und entwickelt, mit eigenem Erscheinungsbild: Zugänge für jeden Fahrer und die Verwaltung sowie eine Tagesübersicht mit Umsatz und Fahrten je Fahrer.',
      captions: ['Verwaltungs-Dashboard: Tages- und Monatsübersicht, Fahrten der letzten 14 Tage, Hinweise, offene Punkte und die Aktivität jedes Fahrers.'],
      note: 'Echter Screenshot. Namen und Beträge unkenntlich gemacht.',
      features: [
        ['Eigenes Erscheinungsbild', 'Masken im Design von Taxi 25 Muro.', 'live'],
        ['Benutzerzugänge', 'Eigener Zugang für jeden Fahrer und die Verwaltung; das Smartphone merkt sich die Anmeldung.', 'live'],
        ['Verwaltungsübersicht', 'Tagesumsatz, Fahrten und Übersicht je Fahrer.', 'live'],
        ['Buchungen und Fahrtenbuch', 'Erfassung jeder Fahrt und Buchung.', 'planned'],
        ['Kasse und Ausgaben', 'Täglicher Kassenabschluss und Ausgaben je Fahrzeug.', 'planned'],
        ['Rechnungen', 'Rechnungen an Privat- und Firmenkunden vom Smartphone aus.', 'planned'],
      ],
      results: 'Die Basis (Erscheinungsbild, Zugänge und Verwaltungsübersicht) ist umgesetzt. Weitere Phasen kommen hinzu, wenn die tatsächliche Nutzung sie rechtfertigt.',
    },
  },
];
```

### `web/assets/css/site.css` (completo)
```css
/* =====================================================================
   ENGRANA · sistema de diseño v6
   Verde profundo + crema, oro como acento escaso. Manrope + Newsreader (cursiva editorial).
   ===================================================================== */

@font-face { font-family: 'Manrope'; font-style: normal; font-weight: 200 800; font-display: swap; src: url('/assets/fonts/manrope-latin-wght-normal.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: 'Manrope'; font-style: normal; font-weight: 200 800; font-display: swap; src: url('/assets/fonts/manrope-latin-ext-wght-normal.woff2') format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: 'Newsreader'; font-style: italic; font-weight: 300 600; font-display: swap; src: url('/assets/fonts/newsreader-latin-wght-italic.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: 'Newsreader'; font-style: italic; font-weight: 300 600; font-display: swap; src: url('/assets/fonts/newsreader-latin-ext-wght-italic.woff2') format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1E00-1E9F, U+20A0-20AB, U+20AD-20C0, U+2C60-2C7F, U+A720-A7FF; }

:root {
  --green-950: #05201A;
  --green-900: #082820;
  --green-800: #103D33;
  --green-700: #1B5546;
  --green-600: #2C6E5C;
  --green-200: #C9DDD5;
  --gold: #E5A52F;
  --gold-600: #8C5F08; /* oro oscuro para texto pequeño (contraste AA) */
  --gold-100: #F8E8C6;
  --cream: #F5F3EC;
  --paper: #EDEAE0;
  --white: #FFFFFF;
  --ink: #0F1E1A;
  --ink-2: #33433E;
  --ink-3: #5E6B66;
  --line: #D8D4C8;
  --line-dark: rgba(245, 243, 236, 0.16);
  --on-dark: #F5F3EC;
  --on-dark-2: rgba(245, 243, 236, 0.74);

  --live: #1F7A55; --dev: #9A6A0C; --planned: #5E6B66;

  --font: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --serif: 'Newsreader', Georgia, 'Times New Roman', serif;

  --fs-display: clamp(2.6rem, 1.4rem + 5.2vw, 6rem);
  --fs-h1: clamp(2.1rem, 1.3rem + 3.2vw, 4rem);
  --fs-h2: clamp(1.65rem, 1.2rem + 1.8vw, 2.6rem);
  --fs-h3: clamp(1.15rem, 1.05rem + 0.4vw, 1.35rem);
  --fs-lead: clamp(1.08rem, 1rem + 0.35vw, 1.3rem);
  --fs-body: 1.0625rem;
  --fs-small: 0.875rem;
  --fs-eyebrow: 0.78rem;

  --gutter: clamp(1rem, 0.5rem + 2.5vw, 2.5rem);
  --maxw: 1280px;
  --sec: clamp(4.5rem, 3rem + 6vw, 9rem);
  --radius: 14px;
  --radius-lg: 22px;
  --ease: cubic-bezier(.2, .7, .2, 1);
  --header-h: 72px;
}

/* ---------------------------------------------------------------- base */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; scroll-padding-top: calc(var(--header-h) + 16px); }
body { margin: 0; background: var(--cream); color: var(--ink); font-family: var(--font); font-size: var(--fs-body); line-height: 1.6; font-feature-settings: 'ss01'; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: hidden; }
img, picture, video, svg { display: block; max-width: 100%; }
img { height: auto; }
picture img { width: 100%; }
a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
a:hover { text-decoration-color: var(--gold); }
h1, h2, h3, h4 { margin: 0; font-weight: 700; line-height: 1.08; letter-spacing: -0.025em; text-wrap: balance; }
p { margin: 0 0 1em; text-wrap: pretty; }
ul, ol { margin: 0; padding: 0; list-style: none; }
button { font: inherit; color: inherit; cursor: pointer; }
em { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -0.01em; }
mark { background: var(--gold-100); color: var(--ink); padding: 0 .2em; border-radius: 3px; }
:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; border-radius: 4px; }
.sr { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.skip { position: absolute; left: 1rem; top: -4rem; z-index: 100; background: var(--gold); color: var(--ink); padding: .7rem 1rem; border-radius: 8px; font-weight: 700; }
.skip:focus { top: 1rem; }
main:focus { outline: none; }
.hp { position: absolute; left: -9999px; }

.wrap { width: 100%; max-width: var(--maxw); margin: 0 auto; padding: 0 var(--gutter); }
.wrap.narrow { max-width: 820px; }
.section { padding: var(--sec) 0; }
.section.tight { padding: clamp(2.5rem, 2rem + 3vw, 4.5rem) 0; }
.section.paper { background: var(--paper); }
.dark, .section.dark { background: var(--green-900); color: var(--on-dark); }
.dark .lead, .dark p { color: var(--on-dark-2); }
.dark h1, .dark h2, .dark h3 { color: var(--on-dark); }

/* ---------------------------------------------------------------- tipografía */
.display { font-size: var(--fs-display); line-height: 1; letter-spacing: -0.04em; font-weight: 700; }
.h1 { font-size: var(--fs-h1); letter-spacing: -0.035em; }
.h2 { font-size: var(--fs-h2); }
.h3 { font-size: var(--fs-h3); letter-spacing: -0.01em; line-height: 1.25; }
.lead { font-size: var(--fs-lead); line-height: 1.55; color: var(--ink-2); max-width: 62ch; }
.eyebrow { font-size: var(--fs-eyebrow); font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: var(--green-700); margin: 0 0 1.1rem; display: flex; align-items: center; gap: .7rem; }
.eyebrow::before { content: ''; width: 22px; height: 2px; background: var(--gold); flex: none; }
.dark .eyebrow { color: var(--gold); }
.dark .eyebrow::before { background: var(--gold); }
.h1 em, .h2 em, .display em { color: var(--green-700); }
.dark .h1 em, .dark .h2 em, .dark .display em, .hero em, .closing em { color: var(--gold); }

/* ---------------------------------------------------------------- botones */
.btn { --b: var(--green-800); --c: var(--on-dark); display: inline-flex; align-items: center; gap: .6rem; min-height: 48px; padding: .8rem 1.35rem; border-radius: 999px; border: 1.5px solid var(--b); background: var(--b); color: var(--c); font-weight: 700; font-size: .98rem; letter-spacing: -0.005em; text-decoration: none; line-height: 1.2; transition: background .25s var(--ease), color .25s var(--ease), border-color .25s var(--ease), transform .25s var(--ease); }
.btn .ico { width: 18px; height: 18px; flex: none; transition: transform .3s var(--ease); }
.btn:hover .ico { transform: translateX(3px); }
.btn:hover { background: var(--green-700); border-color: var(--green-700); }
.btn-gold { --b: var(--gold); --c: var(--green-950); }
.btn-gold:hover { background: #F0B647; border-color: #F0B647; color: var(--green-950); }
.btn-line { background: transparent; border-color: rgba(245, 243, 236, .55); color: var(--on-dark); }
.btn-line:hover { background: var(--on-dark); color: var(--green-900); border-color: var(--on-dark); }
.btn-line-dark { background: transparent; border-color: var(--green-800); color: var(--green-800); }
.btn-line-dark:hover { background: var(--green-800); color: var(--on-dark); }
.btn-ghost { background: transparent; border-color: var(--line); color: var(--ink); }
.btn-ghost:hover { background: var(--paper); border-color: var(--ink-3); color: var(--ink); }
.btn-sm { min-height: 40px; padding: .5rem 1rem; font-size: .9rem; }
.btn-lg { min-height: 56px; padding: 1rem 1.6rem; font-size: 1.04rem; }
.btn-row { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.text-link { color: var(--on-dark-2); font-weight: 600; }
.linklike { background: none; border: 0; padding: 0; text-decoration: underline; text-underline-offset: .2em; }
.more { display: inline-flex; align-items: center; gap: .45rem; font-weight: 700; color: var(--green-800); font-size: .95rem; }
.more .ico { width: 17px; height: 17px; transition: transform .3s var(--ease); }
a:hover .more .ico { transform: translateX(4px); }
.ico { width: 1em; height: 1em; }

/* ---------------------------------------------------------------- cabecera */
.site-header { position: fixed; inset: 0 0 auto; z-index: 50; height: var(--header-h); transition: background .35s var(--ease), box-shadow .35s var(--ease), transform .35s var(--ease); background: rgba(245, 243, 236, .92); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); box-shadow: 0 1px 0 rgba(15, 30, 26, .08); }
body { padding-top: var(--header-h); }
.page-home, .page-changing, .page-ep-01, .page-ep-02 { padding-top: 0; }
.header-in { height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; }
.brand { display: block; flex: none; }
.brand img { height: 32px; width: auto; }
.logo-for-dark { display: none; }
.site-header.on-dark:not(.is-scrolled) { background: transparent; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
.site-header.on-dark:not(.is-scrolled) .logo-for-light { display: none; }
.site-header.on-dark:not(.is-scrolled) .logo-for-dark { display: block; }
.site-header.is-hidden { transform: translateY(-100%); }
.nav { display: flex; align-items: center; gap: 1.6rem; }
.nav-list { display: flex; align-items: center; gap: .15rem; }
.nav-list > li { position: relative; display: flex; align-items: center; }
.nav-list > li > a { display: block; padding: .55rem .7rem; font-weight: 600; font-size: .93rem; text-decoration: none; border-radius: 8px; color: var(--ink); transition: color .2s; white-space: nowrap; }
.nav-list > li > a:hover { color: var(--green-700); }
.nav-list a[aria-current] { color: var(--green-700); box-shadow: inset 0 -2px 0 var(--gold); border-radius: 0; }
.on-dark:not(.is-scrolled) .nav-list > li > a, .on-dark:not(.is-scrolled) .sub-toggle, .on-dark:not(.is-scrolled) .lang, .on-dark:not(.is-scrolled) .menu-btn { color: var(--on-dark); }
.nav-home { display: none !important; }
.sub-toggle { background: none; border: 0; padding: .4rem .25rem; margin-left: -.45rem; border-radius: 6px; display: inline-flex; }
.sub-toggle svg { width: 11px; height: 8px; transition: transform .25s; }
.has-sub.open .sub-toggle svg { transform: rotate(180deg); }
.mega { position: absolute; top: calc(100% + 10px); left: -1rem; width: min(560px, 80vw); background: var(--white); color: var(--ink); border-radius: var(--radius-lg); box-shadow: 0 24px 60px -20px rgba(8, 40, 32, .35), 0 0 0 1px rgba(8, 40, 32, .06); padding: .8rem; opacity: 0; visibility: hidden; transform: translateY(6px); transition: opacity .22s var(--ease), transform .22s var(--ease), visibility 0s .22s; }
.mega::before { content: ''; position: absolute; inset: -12px 0 auto; height: 12px; }
.has-sub:hover .mega, .has-sub:focus-within .mega, .has-sub.open .mega { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.mega ul { display: grid; gap: .15rem; }
.mega li a { display: flex; gap: 1rem; padding: .8rem .9rem; border-radius: 12px; text-decoration: none; transition: background .2s; }
.mega li a:hover { background: var(--cream); }
.mega-num { font-size: .78rem; font-weight: 700; color: var(--gold-600); padding-top: .15rem; font-variant-numeric: tabular-nums; }
.mega strong { display: block; font-size: .97rem; }
.mega small { display: block; color: var(--ink-3); font-size: .84rem; line-height: 1.45; margin-top: .15rem; }
.mega-all { display: flex; align-items: center; gap: .4rem; padding: .8rem .9rem .5rem; font-weight: 700; font-size: .9rem; color: var(--green-700); text-decoration: none; border-top: 1px solid var(--line); margin-top: .4rem; }
.nav-extra { display: flex; align-items: center; gap: 1.1rem; }
.lang { display: flex; align-items: center; gap: .35rem; font-size: .82rem; font-weight: 700; letter-spacing: .04em; color: var(--ink-2); }
.lang a { text-decoration: none; padding: .3rem .2rem; opacity: .7; }
.lang a:hover { opacity: 1; }
.lang-cur { color: inherit; border-bottom: 2px solid var(--gold); padding: .1rem .1rem; }
.lang-sep { opacity: .35; font-weight: 400; }
.menu-btn { display: none; align-items: center; gap: .6rem; background: none; border: 0; padding: .6rem 0 .6rem .6rem; font-weight: 700; font-size: .92rem; min-height: 44px; }
.menu-lines { width: 22px; height: 12px; position: relative; display: block; }
.menu-lines i { position: absolute; left: 0; right: 0; height: 2px; background: currentColor; border-radius: 2px; transition: transform .3s var(--ease), top .3s var(--ease); }
.menu-lines i:first-child { top: 0; } .menu-lines i:last-child { top: 10px; }
.menu-btn[aria-expanded="true"] .menu-lines i:first-child { top: 5px; transform: rotate(45deg); }
.menu-btn[aria-expanded="true"] .menu-lines i:last-child { top: 5px; transform: rotate(-45deg); }

@media (max-width: 1080px) {
  .menu-btn { display: inline-flex; }
  .nav { position: fixed; inset: var(--header-h) 0 0; background: var(--green-900); color: var(--on-dark); flex-direction: column; align-items: stretch; justify-content: space-between; gap: 2rem; padding: 1.5rem var(--gutter) calc(2rem + env(safe-area-inset-bottom)); overflow-y: auto; opacity: 0; visibility: hidden; transform: translateY(-8px); transition: opacity .3s var(--ease), transform .3s var(--ease), visibility 0s .3s; }
  .nav.open { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
  .menu-open .site-header { background: var(--green-900) !important; box-shadow: none; }
  .menu-open .site-header .logo-for-light { display: none; } .menu-open .site-header .logo-for-dark { display: block; }
  .menu-open .menu-btn { color: var(--on-dark) !important; }
  .menu-open { overflow: hidden; }
  .nav-list { flex-direction: column; align-items: stretch; gap: 0; }
  .nav-home { display: flex !important; }
  .nav-list > li { flex-wrap: wrap; border-bottom: 1px solid var(--line-dark); }
  .nav-list > li > a { flex: 1; color: var(--on-dark) !important; font-size: 1.45rem; font-weight: 600; padding: 1rem 0; letter-spacing: -0.02em; }
  .nav-list a[aria-current] { box-shadow: none; color: var(--gold) !important; }
  .sub-toggle { color: var(--on-dark) !important; padding: 1rem; margin: 0; }
  .sub-toggle svg { width: 14px; height: 10px; }
  .mega { position: static; width: 100%; flex-basis: 100%; background: transparent; box-shadow: none; padding: 0 0 1rem; opacity: 1; visibility: visible; transform: none; display: none; color: var(--on-dark); }
  .has-sub:hover .mega, .has-sub:focus-within .mega { display: none; }
  .has-sub.open .mega { display: block; }
  .mega li a { padding: .6rem 0; }
  .mega li a:hover { background: none; }
  .mega small { color: var(--on-dark-2); }
  .mega-all { color: var(--gold); border-color: var(--line-dark); padding-left: 0; }
  .nav-extra { flex-direction: column; align-items: flex-start; gap: 1.4rem; }
  .nav-extra .btn { min-height: 52px; font-size: 1rem; }
  .lang { color: var(--on-dark) !important; font-size: 1rem; }
}

/* ---------------------------------------------------------------- portada */
.hero { position: relative; min-height: 100svh; min-height: 100vh; display: flex; align-items: flex-end; color: var(--on-dark); background: var(--green-950); overflow: hidden; isolation: isolate; }
@supports (min-height: 100svh) { .hero { min-height: 100svh; } }
.hero-media { position: absolute; inset: 0; z-index: -1; }
.hero-poster, .hero-poster img, .hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero-video { opacity: 0; transition: opacity 1.2s var(--ease); }
.hero-video.ready { opacity: 1; }
.hero-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(5, 32, 26, .55) 0%, rgba(5, 32, 26, .15) 28%, rgba(5, 32, 26, .35) 55%, rgba(5, 32, 26, .92) 100%), linear-gradient(90deg, rgba(5, 32, 26, .55), rgba(5, 32, 26, 0) 70%); }
.hero-in { padding-top: calc(var(--header-h) + 3rem); padding-bottom: clamp(3rem, 2rem + 5vw, 6.5rem); }
.hero-title { max-width: 16ch; color: var(--on-dark); }
.hero-text { font-size: var(--fs-lead); color: rgba(245, 243, 236, .86); max-width: 52ch; margin: 1.6rem 0 2.2rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: .9rem; }
.hero-tag { margin: 2.6rem 0 0; font-size: var(--fs-eyebrow); letter-spacing: .2em; text-transform: uppercase; font-weight: 700; color: rgba(245, 243, 236, .7); display: flex; align-items: center; gap: .8rem; }
.hero-tag::before { content: ''; width: 28px; height: 2px; background: var(--gold); }
.hero-toggle { position: absolute; right: var(--gutter); bottom: clamp(3rem, 2rem + 5vw, 6.5rem); width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(245, 243, 236, .4); background: rgba(5, 32, 26, .35); color: var(--on-dark); display: grid; place-items: center; backdrop-filter: blur(6px); }
.hero-toggle .ico { width: 16px; height: 16px; }
.hero-toggle .when-paused, .hero-toggle[aria-pressed="true"] .when-playing { display: none; }
.hero-toggle[aria-pressed="true"] .when-paused { display: block; }
@media (max-width: 700px) {
  .hero-actions .btn { width: 100%; justify-content: space-between; }
  .hero-toggle { bottom: auto; top: calc(var(--header-h) + 12px); }
}

/* ---------------------------------------------------------------- encabezados de sección */
.sec-head { margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); max-width: 900px; }
.sec-head .lead { margin-top: 1.4rem; }
.sec-head-row { max-width: none; display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
.sec-head-row > div { max-width: 820px; }
.split-head { display: grid; gap: 1.5rem; margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); }
.split-head .eyebrow { grid-column: 1 / -1; margin: 0; }
@media (min-width: 900px) { .split-head { grid-template-columns: 1.1fr .9fr; align-items: end; gap: 3rem; } .split-head .lead { margin: 0; } }

/* ---------------------------------------------------------------- problema */
.problem-grid { display: grid; gap: 3rem; }
@media (min-width: 900px) { .problem-grid { grid-template-columns: 1.05fr .95fr; gap: 4rem; align-items: start; } }
.problem-list { display: grid; }
.problem-list li { display: grid; grid-template-columns: 3rem 1fr; gap: 1rem; padding: 1.4rem 0; border-top: 1px solid var(--line); }
.problem-list li:last-child { border-bottom: 1px solid var(--line); }
.pl-num { font-size: .85rem; font-weight: 700; color: var(--gold-600); font-variant-numeric: tabular-nums; padding-top: .2rem; }
.problem-list h3 { font-size: var(--fs-h3); margin-bottom: .35rem; }
.problem-list p { margin: 0; color: var(--ink-3); }
.problem-photos { display: grid; gap: 1rem; grid-template-columns: 1fr 1fr; }
.ph { margin: 0; }
.ph img { border-radius: var(--radius); aspect-ratio: 4 / 3.2; object-fit: cover; }
.ph-a { grid-column: 1 / -1; }
.ph-b { grid-column: 2; margin-top: -4rem; border: 6px solid var(--cream); border-radius: calc(var(--radius) + 6px); }
.ph-b img { aspect-ratio: 1; }
.ph figcaption { font-size: var(--fs-small); color: var(--ink-3); margin-top: .6rem; }
.ph-b figcaption { padding: 0 .2rem .2rem; }
@media (min-width: 900px) { .problem-photos { position: sticky; top: calc(var(--header-h) + 2rem); } }

/* ---------------------------------------------------------------- conexión */
.connect { position: relative; overflow: hidden; }
.connect::before { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 70% at 75% 50%, rgba(44, 110, 92, .35), transparent 70%); pointer-events: none; }
.connect-in { position: relative; display: grid; gap: 3rem; align-items: center; }
@media (min-width: 980px) { .connect-in { grid-template-columns: .9fr 1.1fr; gap: 4rem; } }
.cx-steps { margin-top: 2.4rem; display: grid; gap: 1.2rem; }
.cx-steps li { display: grid; grid-template-columns: 2.6rem 1fr; gap: .8rem; padding-top: 1.2rem; border-top: 1px solid var(--line-dark); }
.cx-steps span { color: var(--gold); font-weight: 700; font-size: .85rem; padding-top: .15rem; }
.cx-steps h3 { font-size: 1.08rem; margin-bottom: .2rem; }
.cx-steps p { margin: 0; font-size: .98rem; }
.connect-svg { width: 100%; height: auto; overflow: visible; font-family: var(--font); }
.cx-line { fill: none; stroke: rgba(245, 243, 236, .28); stroke-width: 1.4; stroke-dasharray: 360; stroke-dashoffset: 360; transition: stroke-dashoffset 1.4s var(--ease) calc(var(--i) * 110ms), stroke .6s; }
.cx-pulse { fill: var(--gold); opacity: 0; transition: opacity .6s 1.6s; }
.cx-node rect { fill: var(--green-800); stroke: rgba(245, 243, 236, .32); stroke-width: 1; transition: fill .3s, stroke .3s; }
.cx-node text { fill: var(--on-dark); font-size: 14px; font-weight: 600; }
.cx-node { opacity: 0; transform: translateY(8px); transform-box: fill-box; transition: opacity .6s var(--ease) calc(var(--i) * 90ms), transform .6s var(--ease) calc(var(--i) * 90ms); }
.cx-core { fill: var(--gold); }
.cx-core-ring { fill: none; stroke: rgba(229, 165, 47, .4); stroke-width: 1.2; transform-origin: 300px 250px; }
.cx-core-t { fill: var(--green-950); font-size: 12.5px; font-weight: 800; letter-spacing: -.01em; }
.cx-center { opacity: 0; transition: opacity .8s var(--ease) .2s; }
.connect-fig.in .cx-line { stroke-dashoffset: 0; stroke: rgba(229, 165, 47, .55); }
.connect-fig.in .cx-pulse { opacity: .95; }
.connect-fig.in .cx-node { opacity: 1; transform: none; }
.connect-fig.in .cx-center { opacity: 1; }
.connect-fig.in .cx-core-ring { animation: ring 3.6s ease-in-out infinite 1.6s; }
@keyframes ring { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.12); opacity: .35; } }
.cx-chips { display: none; }
@media (max-width: 640px) {
  .connect-svg { display: none; }
  .cx-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
  .cx-chips li { padding: .5rem .9rem; border-radius: 999px; border: 1px solid rgba(245, 243, 236, .3); background: var(--green-800); font-weight: 600; font-size: .92rem; }
  .cx-chips .cx-chip-core { background: var(--gold); color: var(--green-950); border-color: var(--gold); font-weight: 800; }
  .hero-shade { background: linear-gradient(180deg, rgba(5, 32, 26, .6) 0%, rgba(5, 32, 26, .45) 35%, rgba(5, 32, 26, .8) 60%, rgba(5, 32, 26, .96) 100%); }
}
.cx-node:hover rect { fill: var(--green-700); stroke: var(--gold); }

/* ---------------------------------------------------------------- soluciones */
.srows { border-top: 1px solid var(--line); }
.srow a { display: grid; grid-template-columns: 3.2rem 1fr auto; gap: 1rem 1.5rem; align-items: center; padding: 1.8rem 0; border-bottom: 1px solid var(--line); text-decoration: none; position: relative; transition: padding .35s var(--ease); }
.srow a::before { content: ''; position: absolute; left: 0; bottom: -1px; height: 2px; width: 0; background: var(--gold); transition: width .5s var(--ease); }
.srow a:hover::before { width: 100%; }
.srow-num { font-size: .88rem; font-weight: 700; color: var(--gold-600); font-variant-numeric: tabular-nums; align-self: start; padding-top: .45rem; }
.srow-name { display: block; font-size: clamp(1.45rem, 1.1rem + 1.4vw, 2.3rem); font-weight: 700; letter-spacing: -.03em; line-height: 1.1; }
.srow-short { display: block; color: var(--ink-3); margin-top: .5rem; max-width: 58ch; }
.srow-ex { display: none; }
.srow-go { width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid var(--line); display: grid; place-items: center; transition: background .3s, border-color .3s, color .3s; }
.srow-go .ico { width: 20px; height: 20px; }
.srow a:hover .srow-go { background: var(--green-800); border-color: var(--green-800); color: var(--on-dark); }
@media (min-width: 1000px) {
  .srow a { grid-template-columns: 4rem 1.3fr 1fr auto; }
  .srow-ex { display: flex; flex-direction: column; gap: .3rem; font-size: .9rem; color: var(--ink-2); }
  .srow-ex span::before { content: '— '; color: var(--gold-600); }
  .srow a:hover { padding-left: .8rem; }
}
@media (max-width: 600px) { .srow a { grid-template-columns: 2.2rem 1fr; } .srow-go { display: none; } }

/* ---------------------------------------------------------------- tarjetas de proyecto */
.pgrid { display: grid; gap: 1.6rem; }
@media (min-width: 760px) { .pgrid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .pgrid { grid-template-columns: repeat(3, 1fr); } .pgrid-2 { grid-template-columns: repeat(2, 1fr); } }
.pcard-link { display: flex; flex-direction: column; height: 100%; text-decoration: none; background: var(--white); border-radius: var(--radius-lg); overflow: hidden; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); transition: box-shadow .35s var(--ease), transform .35s var(--ease); }
.pcard-link:hover { box-shadow: 0 30px 60px -30px rgba(8, 40, 32, .35), 0 0 0 1px rgba(15, 30, 26, .07); transform: translateY(-3px); }
.pcard-media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: var(--paper); }
.pcard-media img { height: 100%; object-fit: cover; object-position: top left; transition: transform .8s var(--ease); }
.pcard-link:hover .pcard-media img { transform: scale(1.035); }
.pcard-media .badge { position: absolute; left: 1rem; top: 1rem; }
.pcard-body { padding: 1.5rem 1.5rem 1.7rem; display: flex; flex-direction: column; flex: 1; }
.pcard-body h3 { font-size: 1.3rem; margin-bottom: .6rem; }
.pcard-body p { color: var(--ink-3); font-size: .98rem; }
.pcard-body .more { margin-top: auto; }
.pcard-meta { font-size: .78rem !important; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--green-700) !important; margin-bottom: .6rem; }
.badge { display: inline-flex; align-items: center; gap: .4rem; font-size: .74rem; font-weight: 700; letter-spacing: .04em; padding: .32rem .7rem; border-radius: 999px; background: var(--white); color: var(--ink); white-space: nowrap; box-shadow: 0 0 0 1px rgba(15, 30, 26, .1); }
.badge::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.badge-live { color: var(--live); } .badge-dev { color: var(--dev); } .badge-planned { color: var(--planned); }
.legend { display: flex; gap: .6rem; flex-wrap: wrap; margin-bottom: 2rem; }

/* ---------------------------------------------------------------- episodios */
.egrid { display: grid; gap: 1.6rem; }
@media (min-width: 800px) { .egrid { grid-template-columns: repeat(2, 1fr); } }
.ecard-link { display: block; text-decoration: none; }
.ecard-media { position: relative; border-radius: var(--radius-lg); overflow: hidden; aspect-ratio: 16 / 9; background: var(--green-950); }
.ecard-media img { height: 100%; object-fit: cover; transition: transform .8s var(--ease), opacity .4s; }
.ecard-link:hover .ecard-media img { transform: scale(1.03); opacity: .9; }
.ecard-play { position: absolute; left: 1.1rem; bottom: 1.1rem; display: inline-flex; align-items: center; gap: .55rem; background: var(--gold); color: var(--green-950); font-weight: 800; font-size: .86rem; padding: .55rem .95rem .55rem .75rem; border-radius: 999px; font-variant-numeric: tabular-nums; }
.ecard-play .ico { width: 16px; height: 16px; }
.ecard-body { padding: 1.3rem .2rem 0; }
.ecard-meta { font-size: .78rem !important; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--gold) !important; margin-bottom: .55rem; }
.ecard-body h3 { font-size: clamp(1.25rem, 1.1rem + .6vw, 1.6rem); margin-bottom: .5rem; }
.ecard-body p { margin: 0; }
.section:not(.dark) .ecard-meta { color: var(--green-700) !important; }

/* ---------------------------------------------------------------- sobre (home) */
.about-in { display: grid; gap: 3rem; align-items: center; }
@media (min-width: 900px) { .about-in { grid-template-columns: 1fr 1fr; gap: 5rem; } }
.about-photo { margin: 0; }
.about-photo img { border-radius: var(--radius-lg); aspect-ratio: 4 / 5; object-fit: cover; }
.about-photo figcaption, .cap { font-size: var(--fs-small); color: var(--ink-3); margin-top: .7rem; }
.dark .about-photo figcaption { color: var(--on-dark-2); }
.principles { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem 1.6rem; margin: 2rem 0 2.2rem; }
.principles li { border-top: 1px solid var(--line); padding-top: .9rem; }
.principles strong { display: block; font-size: 1rem; }
.principles span { display: block; color: var(--ink-3); font-size: .93rem; margin-top: .2rem; }
.principles-lg { grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); margin-top: 2.5rem; }
.principles-lg strong { font-size: 1.15rem; }

/* ---------------------------------------------------------------- proceso */
.steps { display: grid; gap: 1.6rem; counter-reset: s; }
@media (min-width: 720px) { .steps { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .steps { grid-template-columns: repeat(4, 1fr); } }
.steps li { position: relative; padding: 1.8rem 0 0; border-top: 2px solid var(--green-800); }
.step-num { display: inline-grid; place-items: center; width: 2.6rem; height: 2.6rem; border-radius: 50%; background: var(--green-800); color: var(--on-dark); font-size: .85rem; font-weight: 800; margin-bottom: 1.2rem; font-variant-numeric: tabular-nums; }
.steps h3 { font-size: 1.2rem; margin-bottom: .5rem; }
.steps p { color: var(--ink-3); margin: 0; }
.steps-svc { margin-top: 3rem; }

/* ---------------------------------------------------------------- CTA diagnóstico */
.diag-cta { background: var(--cream); }
.diag-cta-in { background: var(--white); border-radius: var(--radius-lg); padding: clamp(2rem, 1.5rem + 3vw, 4.5rem); display: grid; gap: 2rem; align-items: end; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); position: relative; overflow: hidden; }
.diag-cta-in::after { content: ''; position: absolute; right: -80px; top: -80px; width: 260px; height: 260px; border-radius: 50%; border: 40px solid var(--gold-100); opacity: .7; pointer-events: none; }
.diag-cta-in > * { position: relative; z-index: 1; }
@media (min-width: 900px) { .diag-cta-in { grid-template-columns: 1.4fr .6fr; } .diag-cta-act { justify-self: end; } }
.ticks { display: flex; flex-wrap: wrap; gap: .5rem 1.4rem; margin-top: 1.4rem; font-size: .92rem; font-weight: 600; color: var(--ink-2); }
.ticks li::before { content: '✓'; color: var(--gold-600); margin-right: .45rem; font-weight: 800; }
.paper + .diag-cta, .section.paper.diag-cta { background: var(--paper); }

/* ---------------------------------------------------------------- cierre */
.closing { background: var(--green-900); color: var(--on-dark); padding: clamp(5rem, 4rem + 7vw, 10rem) 0; position: relative; overflow: hidden; }
.closing::before { content: ''; position: absolute; inset: auto -10% -60% -10%; height: 120%; background: radial-gradient(50% 50% at 50% 50%, rgba(44, 110, 92, .45), transparent 70%); pointer-events: none; }
.closing-in { position: relative; text-align: center; display: flex; flex-direction: column; align-items: center; }
.closing-logo { margin-bottom: 2.6rem; }
.closing-logo img { height: 52px; width: auto; }
.closing h2 { max-width: 15ch; color: var(--on-dark); }
.closing-act { margin-top: 2.8rem; display: flex; flex-direction: column; align-items: center; gap: 1.2rem; }

/* ---------------------------------------------------------------- pie */
.site-footer { background: var(--green-950); color: var(--on-dark-2); padding: clamp(3.5rem, 3rem + 3vw, 5.5rem) 0 2rem; font-size: .95rem; }
.page-home .site-footer { border-top: 1px solid var(--line-dark); }
.foot-top { display: grid; gap: 2.5rem; padding-bottom: 3rem; border-bottom: 1px solid var(--line-dark); }
@media (min-width: 900px) { .foot-top { grid-template-columns: 1.5fr 1fr 1fr 1.1fr; gap: 3rem; } }
.foot-brand img { height: 40px; width: auto; margin-bottom: 1.4rem; }
.foot-brand p { max-width: 34ch; }
.foot-tag { font-size: .75rem; letter-spacing: .18em; text-transform: uppercase; font-weight: 700; color: var(--gold); }
.foot-col h2 { font-size: .78rem; letter-spacing: .16em; text-transform: uppercase; color: var(--on-dark); margin-bottom: 1.1rem; font-weight: 700; }
.foot-col li { margin-bottom: .55rem; }
.foot-col a { text-decoration: none; display: inline-flex; align-items: center; gap: .4rem; }
.foot-col a:hover { color: var(--on-dark); text-decoration: underline; }
.foot-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem 2rem; padding-top: 1.6rem; font-size: .86rem; }
.foot-bottom p { margin: 0; }
.foot-links, .foot-langs { display: flex; gap: 1.2rem; flex-wrap: wrap; align-items: center; }
.foot-langs span { color: var(--on-dark); font-weight: 700; }
.foot-langs a, .foot-links a { text-decoration: none; }
.foot-langs a:hover, .foot-links a:hover { color: var(--on-dark); }

/* ---------------------------------------------------------------- cookies */
.cookie { position: fixed; z-index: 60; left: var(--gutter); right: var(--gutter); bottom: max(1rem, env(safe-area-inset-bottom)); max-width: 560px; margin-left: auto; background: var(--white); color: var(--ink); border-radius: var(--radius-lg); padding: 1.3rem 1.4rem; box-shadow: 0 30px 70px -25px rgba(8, 40, 32, .45), 0 0 0 1px rgba(15, 30, 26, .08); font-size: .93rem; }
.cookie p { margin: 0 0 1rem; color: var(--ink-2); }
.cookie-actions { display: flex; gap: .6rem; justify-content: flex-end; flex-wrap: wrap; }

/* ---------------------------------------------------------------- páginas interiores */
.phead { padding: clamp(2.5rem, 2rem + 3vw, 5rem) 0 clamp(2rem, 1.5rem + 2vw, 3.5rem); }
.dark-head { background: var(--green-900); color: var(--on-dark); padding-top: var(--header-h); }
.dark-head .phead-lead { color: var(--on-dark-2); }
.phead-title { max-width: 20ch; }
.phead-lead { margin-top: 1.5rem; }
.phead-in.has-aside { display: grid; gap: 2.5rem; }
@media (min-width: 960px) { .phead-in.has-aside { grid-template-columns: 1.4fr .8fr; align-items: end; gap: 4rem; } }
.phead-actions { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.crumbs { margin-bottom: 2rem; font-size: .84rem; }
.crumbs ol { display: flex; flex-wrap: wrap; gap: .4rem; color: var(--ink-3); }
.crumbs li + li::before { content: '/'; margin-right: .4rem; opacity: .5; }
.crumbs a { text-decoration: none; }
.crumbs a:hover { text-decoration: underline; }
.dark .crumbs ol, .dark-head .crumbs ol { color: var(--on-dark-2); }
.facts { margin: 0; display: grid; gap: 0; background: var(--white); border-radius: var(--radius-lg); padding: .4rem 1.4rem; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
.facts div { display: grid; grid-template-columns: 7.5rem 1fr; gap: 1rem; padding: .9rem 0; border-bottom: 1px solid var(--line); }
.facts div:last-child { border-bottom: 0; }
.facts dt { font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); padding-top: .15rem; }
.facts dd { margin: 0; font-weight: 600; overflow-wrap: anywhere; }
.svc-hero-img { margin: 0; }
.svc-hero-img img { border-radius: var(--radius-lg); aspect-ratio: 21 / 9; object-fit: cover; }
@media (max-width: 700px) { .svc-hero-img img { aspect-ratio: 4 / 3; } }
.two-col { display: grid; gap: 2rem 4rem; }
@media (min-width: 900px) { .two-col { grid-template-columns: 1fr 1fr; } }
.compare { display: grid; gap: 1.2rem; }
@media (min-width: 800px) { .compare { grid-template-columns: 1fr 1fr; } }
.compare-col { border-radius: var(--radius-lg); padding: clamp(1.5rem, 1rem + 2vw, 2.5rem); }
.compare-col h3 { font-size: .8rem; letter-spacing: .16em; text-transform: uppercase; margin-bottom: 1.3rem; }
.compare-col li { padding: .85rem 0 .85rem 1.8rem; border-top: 1px solid; position: relative; }
.compare-col li::before { position: absolute; left: 0; top: .85rem; font-weight: 800; }
.compare-today { background: var(--paper); }
.compare-today h3 { color: var(--ink-3); }
.compare-today li { border-color: var(--line); color: var(--ink-2); }
.compare-today li::before { content: '—'; color: var(--ink-3); }
.compare-better { background: var(--green-900); color: var(--on-dark); }
.compare-better h3 { color: var(--gold); }
.compare-better li { border-color: var(--line-dark); }
.compare-better li::before { content: '✓'; color: var(--gold); }
.benefits { display: grid; gap: 1.2rem; margin: 2.5rem 0 4rem; }
@media (min-width: 720px) { .benefits { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .benefits { grid-template-columns: repeat(4, 1fr); } }
.benefits li { background: var(--white); border-radius: var(--radius); padding: 1.6rem; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
.benefits h3 { font-size: 1.1rem; margin-bottom: .5rem; }
.benefits p { margin: 0; color: var(--ink-3); font-size: .97rem; }
.example { display: grid; gap: 2rem; align-items: center; margin-bottom: 4rem; }
@media (min-width: 900px) { .example { grid-template-columns: .9fr 1.1fr; gap: 4rem; } }
.example figure { margin: 0; }
.example img { border-radius: var(--radius-lg); aspect-ratio: 4 / 3; object-fit: cover; object-position: top; }
.example-text { font-size: var(--fs-lead); line-height: 1.55; }
.tools h3 { font-size: .8rem; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 1rem; }
.chips { display: flex; flex-wrap: wrap; gap: .5rem; }
.chips li { padding: .45rem .9rem; border-radius: 999px; background: var(--paper); font-size: .9rem; font-weight: 600; color: var(--ink-2); }
.faq-wrap { max-width: 900px; }
.faq { margin-top: 2rem; border-top: 1px solid var(--line); }
.faq details { border-bottom: 1px solid var(--line); }
.faq summary { cursor: pointer; list-style: none; padding: 1.4rem 3rem 1.4rem 0; font-weight: 700; font-size: 1.08rem; position: relative; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: ''; position: absolute; right: .4rem; top: 50%; width: 14px; height: 14px; margin-top: -7px; background: linear-gradient(currentColor, currentColor) center / 14px 2px no-repeat, linear-gradient(currentColor, currentColor) center / 2px 14px no-repeat; transition: transform .3s var(--ease); color: var(--green-700); }
.faq details[open] summary::after { transform: rotate(45deg); }
.faq details p { margin: 0 0 1.5rem; color: var(--ink-2); max-width: 70ch; }
.other-svc ul { display: flex; flex-wrap: wrap; gap: .6rem; }
.other-svc a { display: inline-flex; align-items: center; gap: .6rem; padding: .7rem 1.1rem; border-radius: 999px; background: var(--white); box-shadow: 0 0 0 1px rgba(15, 30, 26, .08); text-decoration: none; font-weight: 600; font-size: .93rem; }
.other-svc a span { color: var(--gold-600); font-size: .8rem; font-weight: 800; }
.other-svc a:hover { box-shadow: 0 0 0 1.5px var(--green-800); }
.other-svc .ico { width: 16px; height: 16px; }

.svc-grid { display: grid; gap: 1.6rem; }
@media (min-width: 760px) { .svc-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .svc-grid { grid-template-columns: repeat(3, 1fr); } }
.svc-card a { display: flex; flex-direction: column; height: 100%; background: var(--white); border-radius: var(--radius-lg); overflow: hidden; text-decoration: none; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); transition: transform .35s var(--ease), box-shadow .35s var(--ease); }
.svc-card a:hover { transform: translateY(-3px); box-shadow: 0 30px 60px -30px rgba(8, 40, 32, .35), 0 0 0 1px rgba(15, 30, 26, .07); }
.svc-card-media { aspect-ratio: 16 / 10; overflow: hidden; background: var(--paper); }
.svc-card-media img { height: 100%; object-fit: cover; }
.svc-card-body { padding: 1.5rem; display: flex; flex-direction: column; flex: 1; }
.svc-num { font-size: .8rem; font-weight: 800; color: var(--gold-600); margin-bottom: .6rem; }
.svc-card-body h2 { margin-bottom: .6rem; }
.svc-card-body p { color: var(--ink-3); }
.svc-card-body .more { margin-top: auto; padding-top: 1rem; }
.mini li { font-size: .9rem; color: var(--ink-2); padding: .3rem 0; border-top: 1px solid var(--line); }

/* proyecto */
.gallery { display: grid; gap: 1.4rem; }
@media (min-width: 900px) { .gallery { grid-template-columns: 1.6fr 1fr; align-items: start; } .gallery-portrait { grid-template-columns: repeat(2, minmax(0, 360px)); justify-content: center; } }
.gallery > .gal-item:only-child { grid-column: 1 / -1; }
.gal-item { margin: 0; }
.gal-item img { border-radius: var(--radius); box-shadow: 0 20px 50px -30px rgba(8, 40, 32, .45), 0 0 0 1px rgba(15, 30, 26, .08); }
.gal-item figcaption { font-size: var(--fs-small); color: var(--ink-3); margin-top: .7rem; }
.gal-item.portrait { max-width: 360px; margin-inline: auto; }
.note { font-size: var(--fs-small); color: var(--ink-3); margin-top: 1.6rem; padding-left: 1rem; border-left: 2px solid var(--gold); }
.story { display: grid; gap: 2rem; }
@media (min-width: 900px) { .story { grid-template-columns: repeat(3, 1fr); gap: 3rem; } }
.story h2 { margin-bottom: .8rem; }
.story p { color: var(--ink-2); }
.features { margin-top: 2rem; border-top: 1px solid var(--line); }
.features li { display: flex; justify-content: space-between; align-items: flex-start; gap: 1.5rem; padding: 1.4rem 0; border-bottom: 1px solid var(--line); }
.features h3 { font-size: 1.1rem; margin-bottom: .3rem; }
.features p { margin: 0; color: var(--ink-3); max-width: 70ch; }
.results { margin-top: 2.5rem; background: var(--white); border-radius: var(--radius-lg); padding: 1.8rem; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
.results p { margin: .6rem 0 0; color: var(--ink-2); }

/* episodio */
.ep-head { padding: calc(var(--header-h) + 2.5rem) 0 3rem; }
.ep-head .h1 { max-width: 22ch; }
.ep-head .lead { margin-top: 1.2rem; }
.player { margin-top: 2.5rem; border-radius: var(--radius-lg); overflow: hidden; background: #000; aspect-ratio: 16 / 9; box-shadow: 0 40px 80px -40px rgba(0, 0, 0, .7); }
.player video { width: 100%; height: 100%; }
.ep-meta { margin-top: 1rem; font-size: var(--fs-small); }
.ep-body { display: grid; gap: 3rem; }
@media (min-width: 960px) { .ep-body { grid-template-columns: 1.5fr .8fr; gap: 5rem; } .ep-aside { position: sticky; top: calc(var(--header-h) + 2rem); align-self: start; } }
.ep-aside h2 { margin-bottom: 1rem; }
.ep-aside h2 + ul { margin-bottom: 2.4rem; }
.sources li, .notes li { padding: .7rem 0; border-top: 1px solid var(--line); font-size: .93rem; }
.notes li { color: var(--ink-3); }
.transcript p { color: var(--ink-2); }
.callout { background: var(--gold-100); border-radius: var(--radius); padding: 1rem 1.2rem; font-size: .95rem; color: var(--ink); }
.prose { font-size: 1.08rem; line-height: 1.72; }
.prose h2 { font-size: var(--fs-h3); margin: 2.4rem 0 .8rem; }
.prose ul { list-style: disc; padding-left: 1.3rem; margin-bottom: 1.2em; }
.prose blockquote { margin: 2rem 0; padding: .2rem 0 .2rem 1.4rem; border-left: 3px solid var(--gold); font-family: var(--serif); font-style: italic; font-size: 1.4rem; line-height: 1.4; color: var(--green-800); }
.legal h2 { scroll-margin-top: calc(var(--header-h) + 1rem); }

/* sobre */
.founder { display: grid; gap: 2rem; align-items: center; max-width: 980px; }
@media (min-width: 760px) { .founder { grid-template-columns: 180px 1fr; gap: 3.5rem; } }
.founder-mark { width: 160px; height: 160px; border-radius: 50%; background: var(--green-800); color: var(--gold); display: grid; place-items: center; font-family: var(--serif); font-style: italic; font-size: 3.4rem; }
.founder-role { color: var(--green-700); font-weight: 700; margin: .4rem 0 1rem; }
.local { display: grid; gap: 1rem; margin-top: 2rem; }
@media (min-width: 600px) { .local { grid-template-columns: 1fr 1fr; } }
.local li { border-top: 1px solid var(--line-dark); padding-top: .9rem; }
.local strong { display: block; color: var(--gold); font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 1.25rem; }
.local span { color: var(--on-dark-2); font-size: .95rem; }
.ideas { display: grid; gap: 1.6rem; grid-template-columns: repeat(auto-fill, minmax(220px, 300px)); }
.idea { margin: 0; }
.idea img { border-radius: var(--radius); }
.idea figcaption { margin-top: .9rem; display: grid; gap: .2rem; }
.idea figcaption span { font-weight: 700; }
.idea figcaption small { color: var(--ink-3); font-size: .9rem; }

/* blog */
.posts { display: grid; gap: 2rem; }
.post-card a { display: grid; gap: 1.5rem 3rem; text-decoration: none; align-items: center; }
@media (min-width: 800px) { .post-card a { grid-template-columns: .9fr 1.1fr; } }
.post-media img { border-radius: var(--radius-lg); aspect-ratio: 16 / 10; object-fit: cover; }
.post-card h2 { margin-bottom: .8rem; }
.post-card p { color: var(--ink-3); }
.post-hero { margin: 0 0 2.5rem; }
.post-hero img { border-radius: var(--radius-lg); }

/* contacto */
.contact-in { display: grid; gap: 3rem; }
@media (min-width: 960px) { .contact-in { grid-template-columns: 1.3fr .7fr; gap: 4rem; align-items: start; } }
.contact-aside { display: grid; gap: 1.5rem; }
.aside-card { background: var(--green-900); color: var(--on-dark); border-radius: var(--radius-lg); padding: 1.8rem; }
.aside-card p { color: var(--on-dark-2); }
.aside-card h2 { margin-bottom: .6rem; }
.thanks { padding: clamp(5rem, 4rem + 6vw, 9rem) 0; }
.nf-links { margin: 2rem 0; border-top: 1px solid var(--line); }
.nf-links a { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--line); text-decoration: none; font-weight: 600; font-size: 1.1rem; }
.nf-links .ico { width: 18px; height: 18px; }

/* ---------------------------------------------------------------- formularios */
.form { display: grid; gap: 1.2rem 1.4rem; background: var(--white); border-radius: var(--radius-lg); padding: clamp(1.4rem, 1rem + 2vw, 2.4rem); box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
@media (min-width: 700px) { .form { grid-template-columns: 1fr 1fr; } }
.field { display: grid; gap: .45rem; }
.field-full { grid-column: 1 / -1; }
.field label { font-weight: 700; font-size: .92rem; }
.field input, .field select, .field textarea { width: 100%; font: inherit; font-size: 1rem; color: var(--ink); background: var(--cream); border: 1.5px solid transparent; border-radius: 12px; padding: .85rem 1rem; min-height: 50px; transition: border-color .2s, background .2s; }
.field textarea { resize: vertical; min-height: 140px; }
.field input:focus, .field select:focus, .field textarea:focus { outline: none; border-color: var(--green-700); background: var(--white); }
.field.invalid input, .field.invalid select, .field.invalid textarea { border-color: #B3261E; background: #FFF6F5; }
.field-error { color: #B3261E; font-size: .86rem; font-weight: 600; }
.field-check { grid-template-columns: auto 1fr; align-items: start; gap: .8rem; }
.field-check input { width: 22px; height: 22px; min-height: 0; margin-top: .15rem; accent-color: var(--green-800); }
.field-check label { font-weight: 500; font-size: .9rem; color: var(--ink-2); }
.field-check .field-error { grid-column: 2; }
.form-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
.form-status { margin: 0; font-weight: 600; font-size: .95rem; }
.form-status.ok { color: var(--live); }
.form-status.err { color: #B3261E; }
.form button[disabled] { opacity: .6; cursor: progress; }

/* ---------------------------------------------------------------- diagnóstico */
.diag { background: var(--white); border-radius: var(--radius-lg); box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); padding: clamp(1.4rem, 1rem + 2.5vw, 3rem); min-height: 380px; }
.diag-progress { height: 6px; background: var(--paper); border-radius: 99px; overflow: hidden; margin-bottom: 1rem; }
.diag-progress span { display: block; height: 100%; width: 0; background: var(--gold); border-radius: 99px; transition: width .45s var(--ease); }
.diag-step-label { font-size: .82rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 1.6rem; }
.diag-q { border: 0; margin: 0; padding: 0; min-width: 0; }
.diag-q legend { font-size: var(--fs-h2); font-weight: 700; letter-spacing: -.03em; line-height: 1.12; margin-bottom: .6rem; padding: 0; max-width: 28ch; }
.diag-help { color: var(--ink-3); margin-bottom: 1.6rem; }
.diag-opts { display: grid; gap: .7rem; margin-top: 1.6rem; }
@media (min-width: 700px) { .diag-opts { grid-template-columns: 1fr 1fr; } }
.diag-opt { position: relative; }
.diag-opt input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
.diag-opt span { display: flex; align-items: center; gap: .9rem; min-height: 58px; padding: .9rem 1.1rem; border-radius: 14px; background: var(--cream); border: 1.5px solid transparent; font-weight: 600; transition: border-color .2s, background .2s; }
.diag-opt span::before { content: ''; flex: none; width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--ink-3); transition: all .2s; }
.diag-opt input[type="checkbox"] + span::before { border-radius: 6px; }
.diag-opt input:checked + span { border-color: var(--green-800); background: #EAF1EE; }
.diag-opt input:checked + span::before { background: var(--green-800) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5 10.5l3.2 3L15 7' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 14px no-repeat; border-color: var(--green-800); }
.diag-opt input:focus-visible + span { outline: 2px solid var(--gold); outline-offset: 2px; }
.diag-range { margin-top: 2rem; display: grid; gap: 1rem; }
.diag-range output { font-size: clamp(2.4rem, 2rem + 2vw, 3.6rem); font-weight: 800; letter-spacing: -.04em; color: var(--green-800); font-variant-numeric: tabular-nums; line-height: 1; }
.diag-range output small { font-size: 1rem; font-weight: 600; color: var(--ink-3); letter-spacing: 0; margin-left: .4rem; }
.diag-range input[type="range"] { width: 100%; accent-color: var(--green-800); height: 32px; }
.diag-range-num { display: flex; align-items: center; gap: .6rem; font-size: .9rem; color: var(--ink-3); }
.diag-range-num input { width: 6.5rem; font: inherit; padding: .5rem .7rem; border-radius: 10px; border: 1.5px solid var(--line); background: var(--cream); }
.diag-nav { display: flex; justify-content: space-between; gap: 1rem; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--line); }
.diag-err { color: #B3261E; font-weight: 600; margin-top: 1rem; }
.diag-intro p { color: var(--ink-2); }
/* informe */
.rep-head { display: grid; gap: 2rem; padding-bottom: 2.5rem; border-bottom: 1px solid var(--line); }
@media (min-width: 900px) { .rep-head { grid-template-columns: 1.3fr .7fr; align-items: end; } }
.rep-big { font-size: clamp(3rem, 2rem + 5vw, 6rem); font-weight: 800; letter-spacing: -.05em; line-height: .95; color: var(--green-800); font-variant-numeric: tabular-nums; margin: .4rem 0; }
.rep-big small { font-size: .3em; letter-spacing: 0; font-weight: 600; color: var(--ink-3); margin-left: .3rem; }
.rep-sub { font-size: 1.15rem; font-weight: 600; color: var(--ink-2); }
.rep-kpis { display: grid; gap: .8rem; }
.rep-kpi { background: var(--cream); border-radius: var(--radius); padding: 1rem 1.2rem; }
.rep-kpi strong { display: block; font-size: 1.5rem; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.rep-kpi span { font-size: .88rem; color: var(--ink-3); }
.rep-sec { padding: 2.4rem 0; border-bottom: 1px solid var(--line); }
.rep-sec h3 { font-size: 1.3rem; margin-bottom: 1.4rem; }
.bars { display: grid; gap: 1.2rem; }
.bar-row { display: grid; gap: .4rem; }
.bar-label { display: flex; justify-content: space-between; gap: 1rem; font-weight: 600; font-size: .95rem; }
.bar-label span:last-child { font-variant-numeric: tabular-nums; color: var(--ink-2); white-space: nowrap; }
.bar { position: relative; height: 12px; background: var(--paper); border-radius: 99px; overflow: hidden; }
.bar i { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 99px; transition: width .7s var(--ease); }
.bar .b-high { background: var(--gold-100); }
.bar .b-low { background: var(--gold); }
.bar-text { font-size: .9rem; color: var(--ink-3); margin: 0; }
.scores { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
.score { background: var(--cream); border-radius: var(--radius); padding: 1.1rem; }
.score strong { display: block; font-size: 1.8rem; letter-spacing: -.03em; color: var(--green-800); font-variant-numeric: tabular-nums; }
.score span { font-size: .88rem; color: var(--ink-3); font-weight: 600; }
.score-meter { height: 5px; border-radius: 99px; background: var(--paper); margin-top: .7rem; overflow: hidden; }
.score-meter i { display: block; height: 100%; background: var(--green-700); }
.score-overall { background: var(--green-900); color: var(--on-dark); }
.score-overall strong { color: var(--gold); }
.score-overall span { color: var(--on-dark-2); }
.prio { counter-reset: p; display: grid; gap: .8rem; }
.prio li { counter-increment: p; display: grid; grid-template-columns: 2.4rem 1fr; gap: .8rem; align-items: start; }
.prio li::before { content: counter(p); display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%; background: var(--green-800); color: var(--on-dark); font-weight: 800; font-size: .9rem; }
.prio strong { display: block; }
.prio span { color: var(--ink-3); font-size: .95rem; }
.integ li { padding: .8rem 0 .8rem 1.6rem; border-top: 1px solid var(--line); position: relative; }
.integ li::before { content: '↔'; position: absolute; left: 0; color: var(--gold-600); font-weight: 800; }
.assump { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); margin-top: 1.4rem; }
.assump label { display: grid; gap: .35rem; font-size: .88rem; font-weight: 600; color: var(--ink-2); }
.assump input { font: inherit; font-size: 1rem; padding: .65rem .8rem; border-radius: 10px; border: 1.5px solid var(--line); background: var(--cream); width: 100%; }
.assump input:focus { outline: none; border-color: var(--green-700); background: var(--white); }
.rep-formula { margin-top: 1.4rem; font-size: .93rem; color: var(--ink-3); }
.rep-formula summary { cursor: pointer; font-weight: 700; color: var(--green-700); }
.rep-disclaimer { margin-top: 2rem; font-size: .92rem; color: var(--ink-2); background: var(--gold-100); border-radius: var(--radius); padding: 1.1rem 1.3rem; }
.rep-actions { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.diag-request { margin-top: 2rem; display: grid; gap: 2rem; }
@media (min-width: 960px) { .diag-request { grid-template-columns: .8fr 1.2fr; gap: 3rem; align-items: start; } }
.diag-request-copy p { color: var(--ink-2); margin-top: 1rem; }

/* ---------------------------------------------------------------- animaciones de entrada */
.js .reveal { opacity: 0; transform: translateY(22px); transition: opacity .9s var(--ease) var(--d, 0ms), transform .9s var(--ease) var(--d, 0ms); }
.js .reveal.in { opacity: 1; transform: none; }
.js .hero-title, .js .hero-text, .js .hero-actions, .js .hero-tag { animation: rise 1.1s var(--ease) both; }
.js .hero-text { animation-delay: .15s; } .js .hero-actions { animation-delay: .3s; } .js .hero-tag { animation-delay: .45s; }
@keyframes rise { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; transition-delay: 0s !important; scroll-behavior: auto !important; }
  .js .reveal { opacity: 1; transform: none; }
  .cx-pulses { display: none; }
  .cx-line { stroke-dashoffset: 0; }
  .cx-node, .cx-center { opacity: 1; transform: none; }
}

/* ---------------------------------------------------------------- impresión (informe del diagnóstico) */
@media print {
  .site-header, .site-footer, .cookie, .phead, .rep-actions, .diag-request, .diag-nav, .crumbs, .skip { display: none !important; }
  body { background: #fff; padding: 0; font-size: 11pt; }
  .diag { box-shadow: none; padding: 0; }
  .section { padding: 0; }
  .rep-sec { break-inside: avoid; padding: 1.2rem 0; }
  .assump input { border: 0; background: none; padding: 0; }
  .js .reveal { opacity: 1; transform: none; }
}
.section > .wrap > h2.h2 { margin-bottom: clamp(1.6rem, 1.2rem + 1.5vw, 2.6rem); }
```

### `web/assets/js/site.js` (completo)
```javascript
/* =====================================================================
   ENGRANA · comportamiento común (sin dependencias)
   Menú, cabecera, animaciones de entrada, vídeo de portada, diagrama de
   conexión, formularios (validación + envío a Netlify Forms) y cookies.
   ===================================================================== */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  root.classList.add('js');
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)');
  var desktop = w.matchMedia('(min-width: 1081px)');

  /* ---------- Medición (solo si se ha aceptado) ---------- */
  var ADS = root.getAttribute('data-ads') || '';
  var GA4 = root.getAttribute('data-ga4') || '';
  var CONSENT_KEY = 'cookies-engrana';
  function consent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function loadTag() {
    if (w.__engranaTag || (!ADS && !GA4)) return;
    w.__engranaTag = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    w.gtag('js', new Date());
    if (ADS) w.gtag('config', ADS);
    if (GA4) w.gtag('config', GA4);
    var s = d.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + (ADS || GA4);
    d.head.appendChild(s);
  }
  function track(name, params) { try { if (w.gtag) w.gtag('event', name, Object.assign({ page_path: location.pathname }, params || {})); } catch (e) {} }
  w.engranaTrack = track;
  if (consent() === 'si') loadTag();

  var banner = d.querySelector('[data-cookie]');
  function showBanner() { if (banner) { banner.hidden = false; } }
  function choose(v) {
    try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {}
    if (banner) banner.hidden = true;
    if (v === 'si') loadTag();
    else if (w.__engranaTag) location.reload(); // retirar el consentimiento descarga la etiqueta
  }
  if (banner && !consent()) showBanner();
  d.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-cookie-accept],[data-cookie-reject],[data-cookie-settings],a[href^="mailto:"]') : null;
    if (!t) return;
    if (t.hasAttribute('data-cookie-accept')) choose('si');
    else if (t.hasAttribute('data-cookie-reject')) choose('no');
    else if (t.hasAttribute('data-cookie-settings')) showBanner();
    else track('contact_email_click', { transport_type: 'beacon' });
  });

  /* ---------- Cabecera y menú ---------- */
  var header = d.querySelector('[data-header]');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', w.scrollY > 24); };
  onScroll();
  w.addEventListener('scroll', onScroll, { passive: true });

  var menuBtn = d.querySelector('[data-menu]');
  var nav = d.getElementById('nav');
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('open', open);
    d.body.classList.toggle('menu-open', open);
    var label = menuBtn.querySelector('.menu-label');
    if (label) label.textContent = open ? label.getAttribute('data-close') : label.getAttribute('data-open');
    if (open) { var first = nav.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (nav && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    d.querySelectorAll('.has-sub.open').forEach(function (li) { li.classList.remove('open'); li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false'); });
  });
  desktop.addEventListener && desktop.addEventListener('change', function () { setMenu(false); });
  d.querySelectorAll('.has-sub').forEach(function (li) {
    var b = li.querySelector('.sub-toggle');
    b.addEventListener('click', function () {
      var open = !li.classList.contains('open');
      li.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    li.addEventListener('focusout', function (e) {
      if (desktop.matches && !li.contains(e.relatedTarget)) { li.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
    });
  });

  /* ---------- Animaciones de entrada ---------- */
  var revealEls = d.querySelectorAll('.reveal, [data-connect]');
  if ('IntersectionObserver' in w && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Vídeo de portada ---------- */
  var video = d.querySelector('[data-hero-video]');
  var toggle = d.querySelector('[data-hero-toggle]');
  if (video) {
    var conn = navigator.connection || {};
    var saveData = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
    var userPaused = false;
    var start = function () {
      if (!video.src) {
        video.src = w.matchMedia('(max-width: 700px)').matches ? video.getAttribute('data-src-mobile') : video.getAttribute('data-src-desktop');
      }
      var p = video.play();
      if (p && p.catch) p.catch(function () { setPressed(true); });
    };
    var setPressed = function (paused) { if (toggle) toggle.setAttribute('aria-pressed', paused ? 'true' : 'false'); };
    video.addEventListener('playing', function () { video.classList.add('ready'); setPressed(false); });
    video.addEventListener('pause', function () { setPressed(true); });
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', function () {
        if (video.paused) { userPaused = false; start(); } else { userPaused = true; video.pause(); }
      });
    }
    if (reduce.matches || saveData) {
      setPressed(true); // se queda el fotograma fijo; la persona puede reproducirlo si quiere
    } else {
      var kick = function () { start(); };
      if (d.readyState === 'complete') setTimeout(kick, 400); else w.addEventListener('load', function () { setTimeout(kick, 400); });
    }
    if ('IntersectionObserver' in w) {
      new IntersectionObserver(function (en) {
        if (!video.src) return;
        if (en[0].isIntersecting) { if (!userPaused && !reduce.matches) video.play().catch(function () {}); }
        else video.pause();
      }, { threshold: 0.05 }).observe(video);
    }
  }

  /* ---------- Formularios ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TEL_RE = /^\+?[0-9\s().-]{9,20}$/;
  var params = new URLSearchParams(location.search);
  d.querySelectorAll('form[data-form]').forEach(function (form) {
    var msg = function (k) { return form.getAttribute('data-msg-' + k) || ''; };
    var origin = form.querySelector('[name="pagina-origen"]');
    if (origin) origin.value = location.pathname + (d.referrer ? ' · ref: ' + d.referrer.slice(0, 200) : '');
    var srv = form.querySelector('[name="servicio"]');
    if (srv && params.get('servicio')) srv.value = params.get('servicio').slice(0, 60);

    function setError(field, text) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      var e = wrap.querySelector('.field-error');
      if (!text) { wrap.classList.remove('invalid'); field.removeAttribute('aria-invalid'); if (e) e.remove(); return; }
      wrap.classList.add('invalid'); field.setAttribute('aria-invalid', 'true');
      if (!e) { e = d.createElement('p'); e.className = 'field-error'; e.id = field.id + '-err'; wrap.appendChild(e); field.setAttribute('aria-describedby', e.id); }
      e.textContent = text;
    }
    function check(f) {
      var v = (f.type === 'checkbox') ? f.checked : f.value.trim();
      var err = '';
      if (f.type === 'checkbox') { if (f.required && !v) err = msg('accept'); }
      else if (f.required && !v) err = msg('required');
      else if (v && f.type === 'email' && !EMAIL_RE.test(v)) err = msg('email');
      else if (v && f.type === 'tel' && !TEL_RE.test(v)) err = msg('phone');
      else if (v && f.minLength > 0 && v.length < f.minLength) err = f.tagName === 'TEXTAREA' ? msg('short') : msg('required');
      setError(f, err);
      return !err;
    }
    var fields = form.querySelectorAll('input:not([type=hidden]):not([name="empresa-web"]), select, textarea');
    form.setAttribute('novalidate', '');
    fields.forEach(function (f) {
      f.addEventListener('blur', function () { if (f.value || f.type === 'checkbox') check(f); });
      f.addEventListener('input', function () { if (f.closest('.field.invalid')) check(f); });
      f.addEventListener('change', function () { if (f.type === 'checkbox') check(f); });
    });

    form.addEventListener('submit', function (ev) {
      var bad = null;
      fields.forEach(function (f) { if (!check(f) && !bad) bad = f; });
      if (bad) { ev.preventDefault(); bad.focus(); return; }
      if (typeof form.beforeSend === 'function') form.beforeSend();
      track('generate_lead', { form_name: form.getAttribute('name'), tipo: (form.querySelector('[name=tipo]') || {}).value, transport_type: 'beacon' });
      if (!form.hasAttribute('data-ajax')) return; // envío normal → página de gracias
      ev.preventDefault();
      var status = form.querySelector('[data-form-status]');
      var button = form.querySelector('[type=submit]');
      var label = button.querySelector('span');
      var old = label.textContent;
      button.disabled = true; label.textContent = msg('sending');
      if (status) { status.textContent = ''; status.className = 'form-status'; }
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          if (status) { status.textContent = form.getAttribute('data-ok'); status.className = 'form-status ok'; }
          form.querySelectorAll('input:not([type=hidden]), select, textarea').forEach(function (f) { f.disabled = true; });
          label.textContent = old;
        })
        .catch(function () {
          if (status) {
            status.className = 'form-status err';
            status.innerHTML = '';
            status.appendChild(d.createTextNode(msg('error') + ' '));
            var a = d.createElement('a'); a.href = 'mailto:info@engrana-mallorca.com'; a.textContent = 'info@engrana-mallorca.com'; status.appendChild(a);
          }
          button.disabled = false; label.textContent = old;
        });
    });
  });
})();
```

---

## ANEXO E — Informe de entrega de la web principal (1 de diciembre de 2026)

> Histórico: desde entonces la web se publicó. Lo pendiente de privacidad es justo el punto 3.2 de este encargo.

### Rediseño integral de Engrana · informe de entrega (1 de diciembre de 2026)

Rama: `claude/engrana-ia-video-production-7qozc0`. **No se ha publicado en producción.** Producción sigue sirviendo la web anterior (despliegue `6b00a4dfbb927938de6d9301`).

#### 1. Qué ha cambiado
- Arquitectura: de HTML suelto en la raíz a un **generador estático sin dependencias** (`web/build.mjs`) que produce `dist/`. Contenidos separados por idioma en `web/content/`.
- Identidad: verde profundo `#082820`/`#103D33`, crema `#F5F3EC`, oro `#E5A52F` solo en acentos; Manrope + cursiva editorial Newsreader (fuentes autoalojadas); secciones claras y oscuras alternas; logotipo **original** (PNG/WebP a partir de los archivos limpios, sin redibujar). El logo SVG redibujado de la web anterior ya no se usa.
- Idiomas: ES/EN/DE completos con slugs traducidos, selector a página equivalente, hreflang + x-default, sitemap multilingüe, OG por idioma.
- Navegación: Inicio, Soluciones (megamenú con las 5), Proyectos, Lo que está cambiando, Sobre Engrana, Contacto + CTA «Diagnóstico gratuito».

#### 2. Qué se ha creado (67 páginas: 22 por idioma + 404)
Portada con los 10 bloques pedidos · Soluciones + 5 páginas de servicio (problema, hoy/con Engrana, por qué, cómo, beneficios, ejemplo, herramientas, FAQ, relacionados) · Proyectos + INOX-BRICO, Gaspar Picó SL, Taxi 25 Muro con estado por funcionalidad (en uso / en desarrollo / previsto) · Lo que está cambiando + episodios 01 y 02 (vídeo propio, fuentes, notas, transcripción traducida) · Sobre Engrana · Blog + artículo · Diagnóstico interactivo · Contacto · Gracias · Privacidad y cookies · 404 por idioma.

#### 3. Qué está terminado y probado
- **Diagnóstico**: 12 preguntas progresivas con barra de progreso, atrás/adelante (conserva respuestas), informe visual antes de pedir datos (rango de horas/semana y año, coste editable, áreas, madurez, prioridades, integraciones según herramientas), supuestos editables con recálculo al momento, fórmula visible, tope de prudencia del 35 % de horas de oficina, aviso de que no es una promesa de ahorro, guardar como PDF, solicitud del informe completo. Sin IA simulada: todo es cálculo local. 12 pruebas unitarias + prueba de punta a punta con Playwright.
- **Formularios**: validación localizada, honeypot, revalidación en servidor (`submission-created.js`, 4 pruebas nuevas), envío AJAX comprobado contra un servidor local (llega `form-name=diagnostico`, `tipo`, `idioma`, `informe`).
- **Calidad**: 62 páginas rastreadas sin errores de consola, sin enlaces internos rotos, un solo h1, todas las imágenes con alt, hreflang válidos, sin desbordamiento horizontal a 375 px.
- **Lighthouse (móvil, servidor local sin compresión)**: rendimiento 96–98, accesibilidad 100, buenas prácticas 100, SEO 100. CLS 0–0,004. LCP 2,3–2,6 s sin compresión; en Netlify (Brotli + HTTP/2) debería quedar por debajo de 2,5 s, pero no lo he medido en producción.
- Pruebas totales del repositorio: **43/43**.

#### 4. Conexiones verificadas y no verificadas
| Conexión | Estado |
|---|---|
| Envío del formulario al endpoint de Netlify | Verificado en local (petición correcta). **No** verificado contra Netlify real: necesita un despliegue de vista previa. |
| Aviso por correo a info@engrana-mallorca.com | **No verificable** con las herramientas disponibles: revisar en Netlify → Forms → `diagnostico` → notificaciones. |
| Etiqueta de Google Ads tras aceptar cookies | Código revisado; no probado contra Google. |
| Diagnóstico anterior (`/diagnostico/`) y su webhook | Conservado sin cambios; sus 27 pruebas siguen pasando. |

#### 5. Problemas pendientes
- Privacidad: titular, NIF, domicilio, proveedor de correo y plazo de conservación están marcados **PENDIENTE** (no se han inventado). Es un bloqueo legal para publicar.
- Material visual provisional de archivo licenciado: ver `GRABACIONES.md`. No hay retrato del fundador (se usa un monograma).
- Algunas meta descripciones en alemán superan ligeramente 160 caracteres (Google las recorta; no es un error).
- Las URLs `.html` antiguas de imágenes no listadas podrían dar 404 si estaban enlazadas desde fuera.
- El vídeo de los episodios se sirve en 720p desde Netlify (13–15 MB); si crece la serie, conviene un alojamiento de vídeo.

#### 6. Intervenciones humanas necesarias
1. Completar los datos legales de `web/content/legal.mjs`.
2. Revisar textos (sobre todo EN/DE) y la historia de «Sobre Engrana».
3. Abrir un despliegue de vista previa de la rama, enviar un formulario real de contacto y otro de informe, y confirmar que llegan al correo.
4. Decidir si `/diagnostico/` (versión anterior) se redirige a la nueva.
5. Grabar el material de `GRABACIONES.md`.

#### 7. Qué falta para publicar
Puntos 1 y 3 anteriores. Después: fusionar la rama en `main`; Netlify construirá con `netlify.toml` (`node web/build.mjs` → `dist`). Vuelta atrás en un clic al despliegue `6b00a4dfbb927938de6d9301` (ver `web/README.md`).

### Grabaciones reales que faltan (para sustituir el material de archivo)

Hoy la web usa fotogramas y clips documentales **licenciados** de Adobe Stock como material provisional (marcados `archivo-licenciado` en `web/assets/media.json`). No hay personas generadas por IA, pero tampoco son de Engrana. Esta es la lista para grabar material propio. Ninguna de estas grabaciones se ha hecho todavía.

**Formato general**: vídeo 4K o 1080p a 25 fps, perfil plano si la cámara lo permite, planos de 8–12 s sin movimientos bruscos, sin audio necesario. Foto en RAW o JPG de máxima calidad, horizontal salvo que se indique. Pedir **consentimiento por escrito** a toda persona reconocible y a la empresa del lugar.

| # | Dónde se usa | Qué grabar | Formato | Sustituye a |
|---|---|---|---|---|
| 1 | Portada (vídeo de fondo, 15–25 s) | Secuencia de 5–6 planos: nave o almacén real de un cliente; manos preparando un pedido; pantalla con el pipeline de INOX-BRICO (anonimizado); oficina con alguien revisando pedidos; exterior de una empresa en Mallorca al amanecer. Planos lentos, luz natural. | Vídeo horizontal 16:9 **y** versión vertical 9:16 (o encuadre que permita recortar) | `portada-escritorio.mp4`, `portada-movil.mp4` y pósters |
| 2 | Portada · problema | Persona de oficina al teléfono tomando nota de un pedido (de espaldas o de perfil). | Foto horizontal | `st-telefono` |
| 3 | Portada · problema | Pantalla con una hoja de cálculo real de pedidos (datos ocultos o de ejemplo). | Foto, detalle | `st-hoja-calculo` |
| 4 | Automatización | Escaneo o registro de albaranes/papeles en un mostrador. | Foto | `st-escaneo`, `st-papeles` |
| 5 | IA aplicada | Manos en teclado con una bandeja de correo (sin datos reales legibles). | Foto | `st-teclado` |
| 6 | Desarrollo de aplicaciones / Marketing | Jaume trabajando con un cliente delante de una pantalla, en la empresa del cliente. | Foto horizontal + vertical | `st-equipo` |
| 7 | Sobre Engrana | **Retrato de Jaume Moranta** (fundador) en Muro: uno de estudio sobrio y uno en contexto (calle o empresa). | Foto vertical 4:5 y horizontal | El monograma «JM» provisional |
| 8 | Proyecto Gaspar Picó SL | Instalaciones de Gaspar Picó SL (con su permiso): almacén, mostrador, oficina. | Fotos horizontales | La foto aérea de Muro (hoy se indica que es de la zona, no de la empresa) |
| 9 | Proyecto Taxi 25 Muro | Taxista usando la aplicación en el móvil dentro del vehículo (pantalla con datos de ejemplo). | Foto vertical y horizontal | Solo capturas |
| 10 | Episodios | Presentación breve de Jaume a cámara (opcional) para abrir futuros episodios con voz propia. | Vídeo 16:9 con audio limpio | — |

Al recibir el material: pasarlo por `web/tools/media.py` (o generar los anchos 640/1280/1920 en AVIF, WebP y JPG), mantener el nombre de archivo y cambiar `kind` a `real` en `media.json`.

---

fin
