PARTE 1 DE 3 del encargo «Web principal». No respondas todavía: espera a recibir las 3 partes y la palabra «fin».

# Para NVIDIA — Web principal engrana-mallorca.com: enlazar la web de productos y actualizarla con todo lo nuevo

> Contexto: hasta ahora has construido la **web de productos** (`productos.engrana-mallorca.com`). Ya está **lanzada y funcionando en real**. Este encargo es sobre **otra web**: la principal de Engrana, `www.engrana-mallorca.com`. Tiene su propio código (carpeta `web/`), que no has visto todavía. Al final tienes: **Anexo A**, quién es Engrana y todo lo hecho; **Anexo B**, cómo está montada la web principal; **Anexo C**, el código que vas a tocar; **Anexo D**, los archivos completos de contenido, CSS y JS, para que escribas los 3 idiomas sin suponer nada y reutilices los estilos existentes; **Anexo E**, el informe de cuando se construyó la web principal.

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

Jaume ya lo ha difundido en Instagram con una serie de imágenes de marca: «Engrana en los medios», «Prensa», el titular en cursiva sobre una tarjeta clara, el sello circular «En los medios · Baleares en Línea» con unas comillas en dorado, y «Gracias a Baleares en Línea por contar nuestra historia». **Ese estilo sobrio de recorte de prensa encaja con la web: tómalo como referencia visual** (tarjeta crema, nombre del medio en mayúsculas espaciadas, titular en Newsreader cursiva, enlace «Leer el reportaje →»).
- **No copies** el logotipo ni la tipografía del periódico; el nombre del medio va en texto.
- **No pongas citas** entre comillas como si fueran del artículo: no tenemos el texto literal. Sí puedes usar el titular, que es literal.

---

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
2. Después, el código:
   - Funciones COMPLETAS que cambies de `web/build.mjs` (`header`, `footer`, `pageHome`, `pageContact`, `orgLd`… solo las que toques).
   - Los bloques completos que cambies de `web/content/site.mjs`, `pages.mjs` y `legal.mjs`, en los 3 idiomas.
   - El CSS nuevo o modificado, indicando dónde va.
3. Nada más: no reescribas archivos enteros ni funciones que no cambies.

---

## Lo que falta (lo aporta Jaume)

- **Fecha del reportaje:** confirmada, 11 de diciembre de 2026.
- **Imágenes:** si quieres usar alguna imagen del reportaje o del carrusel de Instagram, dilo y Jaume la aportará. No uses fotos de bancos de imágenes con personas posando para ilustrar «el equipo»: Engrana es una sola persona y quedaría falso.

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

## ANEXO C — Código actual de la web principal que vas a tocar

### `web/build.mjs` — `header()`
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

### `web/build.mjs` — `footer()`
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

### `web/build.mjs` — `pageHome()`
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

### `web/build.mjs` — `pageContact()`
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

### `web/build.mjs` — `orgLd()`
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

### `web/content/site.mjs` — textos de interfaz (es; en y de tienen la misma forma)
```javascript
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
```

### `web/content/pages.mjs` — `HOME.es` (en y de tienen la misma forma)
```javascript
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
```

### `web/content/legal.mjs` — inicio (es)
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
```

### `web/assets/css/site.css` — punto de corte del menú
```css
@media (max-width: 1080px) {
```

---
