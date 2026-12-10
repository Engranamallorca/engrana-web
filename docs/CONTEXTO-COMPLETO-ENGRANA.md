# CONTEXTO COMPLETO DE ENGRANA (para pasar a otro modelo de IA)

> Documento preparado el 10 de diciembre de 2026 a partir de todo lo que hay en el repositorio `engrana-web`
> (código, textos, documentación interna, historial de cambios y material de los episodios de vídeo).
> Al final hay una **petición** para el modelo que lo lea.
>
> Nota para el modelo: todo lo que aparece aquí está construido y documentado. Donde algo está «en desarrollo»,
> «previsto» o «pendiente», lo digo así. No hay métricas de resultados inventadas: Engrana tiene como norma no
> publicar porcentajes que no pueda demostrar.

---

## 0. Resumen en 15 líneas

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

## 1. Quién es Jaume y de dónde viene Engrana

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

## 2. Cronología de todo lo hecho (octubre–diciembre 2026)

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

## 3. Los cinco servicios (cómo los explica Engrana)

### 3.1 Automatización empresarial
- Promesa: «Que el trabajo administrativo deje de depender de la memoria de alguien.»
- Qué: pedidos, presupuestos, avisos y tareas administrativas alrededor de las herramientas que ya usan (correo, WhatsApp, formularios, hojas de cálculo), sin cambiarlo todo de golpe.
- Método: Entrada (todo en un registro único) → Preparación (reutilizar datos para presupuestos/albaranes) → Seguimiento (plazos y avisos) → Control (resumen diario/semanal).
- Herramientas: Gmail, Outlook, WhatsApp Business, Excel, Google Sheets, formularios web, ERP, programas de facturación, **n8n**, **Make**, **Google Apps Script**.
- Idea clave: «Se automatiza bien lo que consiste en mover, copiar, clasificar o recordar información. Lo que implica criterio se prepara para que una persona lo decida más rápido.»

### 3.2 Sistemas comerciales y CRM a medida
- Promesa: «Que nadie tenga que preguntar en qué punto está cada oferta.»
- Pipelines de solicitudes → ofertas → pedidos y paneles diarios por comercial, con las fases y el vocabulario del cliente (no al revés).
- Por qué no un CRM genérico: «campos que nadie rellena, fases que no corresponden a cómo se vende… al final se vuelve a la hoja de cálculo».
- Pensado para equipos de 1 a 10 comerciales que venden por solicitud y oferta. Funciona en móvil (aplicaciones web).

### 3.3 Inteligencia artificial aplicada
- Promesa: «IA para el trabajo de verdad, no para el escaparate.»
- Tareas acotadas: clasificar la bandeja compartida, extraer datos de pedidos en PDF, buscador sobre documentos propios, borradores de respuesta con el tono de la empresa.
- Siempre con **revisión humana** en precios, pedidos, pagos y compromisos con clientes. Se mide la fiabilidad con datos reales del cliente antes de ponerlo en marcha.
- «No vendemos chatbots genéricos ni prometemos sustituir a personas.»
- Modelos: Claude, GPT…, con configuraciones empresariales donde los datos no se usan para entrenar.

### 3.4 Desarrollo de aplicaciones y webs
- Promesa: «Cuando la herramienta que necesitas no existe, la construimos.»
- Aplicaciones web (PWA) para móvil u ordenador, herramientas internas, webs rápidas y multilingües preparadas para Google.
- Método: pantallas primero (con datos de ejemplo) → primera fase útil → puesta en marcha → siguientes fases solo si el uso real lo justifica.
- El código y los datos son del cliente.

### 3.5 Marketing digital
- Promesa: «Buenos clientes, poca visibilidad. Eso tiene arreglo.»
- Perfil de Empresa de Google completo, **sistema de petición de reseñas** en el momento justo, plan mensual de publicaciones en redes (Instagram, Facebook, LinkedIn), correos y recordatorios a clientes recurrentes, Google Ads cuando tiene sentido.
- En castellano, mallorquín/catalán, inglés y alemán. No compra reseñas ni seguidores.

(En versiones anteriores de la web también existía «Correo profesional»: correo con dominio propio, configurado y ordenado.)

### Proceso de trabajo (igual para todo)
1. Nos conocemos (en persona, videollamada o correo).
2. Analizamos los procesos (por dónde entra el trabajo, qué se copia a mano, dónde se pierde información).
3. Diseñamos y **demostramos con datos de ejemplo** antes de conectar, con alcance y precio cerrados.
4. Implementamos por fases, formamos al equipo y acompañamos.

---

## 4. Proyectos reales (con su estado honesto)

### 4.1 INOX-BRICO — sistema comercial a medida (EN USO)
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

### 4.2 Gaspar Picó SL — digitalización de pedidos (EN CURSO)
- **Empresa familiar de Mallorca** que distribuye **fertilizantes y productos para el campo** (mayorista, clientes de toda la isla). Es el «negocio familiar de distribución» que Jaume conoce desde dentro.
- Problema: pedidos por teléfono, WhatsApp y correo, anotados a mano; difícil saber qué está pendiente/preparado; en temporada alta todo depende de que nadie olvide nada.
- Plan: registro único de pedidos con estado (en desarrollo) · comunicaciones ordenadas por clientes/proveedores/administración (en desarrollo) · documentos digitales por pedido (previsto) · avisos de pedidos pendientes (previsto).
- No se muestran capturas hasta que haya pantallas en uso.

### 4.3 Taxi 25 Muro — app web móvil (BASE IMPLEMENTADA)
- Empresa de **taxi de Muro** con varios taxistas.
- Problema: viajes, caja y gastos apuntados a mano; la administración tenía que reunirlo todo.
- Implementado: identidad visual propia, acceso por usuario (taxistas + administración, sesión recordada en el móvil), resumen de administración (facturado hoy, viajes del día, resumen por taxista).
- Previsto: reservas y hojas de ruta, caja y gastos por vehículo, facturación desde el móvil.

---

## 5. La web de Engrana (lo técnico, porque demuestra capacidades)

### 5.1 Web v6 (la actual)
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

### 5.2 Pendientes de la web (según el informe del 1 de diciembre)
- Completar datos legales (NIF, domicilio…).
- Revisar textos EN/DE y la historia de «Sobre Engrana».
- Verificar en un despliegue real que los formularios llegan al correo.
- Grabar material propio (lista en `GRABACIONES.md`): vídeo de portada en una nave/almacén real, retrato de Jaume en Muro, fotos de Gaspar Picó, taxista usando la app, presentación de Jaume a cámara para futuros episodios…

---

## 6. Herramientas de captación construidas

### 6.1 Diagnóstico de automatización (versión 1, `/diagnostico/`)
- 8 preguntas, ~3 minutos, **resultado al instante sin pedir datos**. 4 dimensiones (solicitudes, presupuestos, seguimiento, información), puntuación 0–24, niveles, «oportunidad principal» y recomendaciones; contexto según sector y tamaño.
- Formulario opcional para pedir una revisión, con consentimiento registrado (fecha, texto, versión de la política), casilla de comunicaciones comerciales opcional y desmarcada.
- Parámetros `utm_*` para medir campañas. 27 pruebas automáticas.

### 6.2 Diagnóstico v2 (en la web v6)
- 12 preguntas progresivas (sector, tamaño, personas en oficina, solicitudes/semana, canales, cómo se hacen presupuestos, cuántos, seguimiento, horas en Excel, CRM, tareas administrativas repetidas, herramientas usadas).
- Informe visual: **rango de horas recuperables por semana y año**, coste en € (editable), equivalente en personas a jornada completa, margen por áreas, madurez digital, prioridades y conexiones posibles con sus herramientas.
- **Supuestos visibles y editables** con recálculo instantáneo y fórmula explicada; tope de prudencia del 35 % de las horas de oficina; aviso de que no es una promesa de ahorro. Guardar como PDF. Todo se calcula en el navegador (sin IA simulada).

### 6.3 Panel de envíos (Google Sheets + Gmail + Apps Script)
- Panel visual dentro de Google Sheets (también a pantalla completa como web app): contactos, plantillas con variables (`{{Nombre}}`, `{{Empresa}}`…), vista previa, modo prueba, **envío programado** en tandas pequeñas (lunes–viernes, 9–18 h, límite diario), **un único seguimiento en el mismo hilo** a quien no responde, detección de respuestas y de «BAJA», lista de bajas.
- Solo se envía a contactos que **han pedido la información o aceptado recibirla** (campo obligatorio de cómo lo autorizaron). Respeta RGPD/LOPDGDD/art. 21 LSSI.
- Conectado con la web: cada contacto lleva un enlace personal `ref=E-XXXXXX`; el panel registra **abrió el enlace / hizo el test (con resultado) / pidió revisión**. Función serverless `diagnostico-evento` en Netlify que valida y reenvía sin exponer claves.

### 6.4 Mensajes de captación redactados
- LinkedIn (primer mensaje pidiendo permiso, nota de conexión corta, cuando piden el enlace, un único recordatorio), email para quien lo pidió, publicación en LinkedIn, respuesta tras una solicitud de revisión proponiendo llamada de 20 minutos.
- Ejemplo de gancho: «¿Cuánto tiempo pierde tu empresa en tareas que podrían funcionar solas? Pedidos que llegan por WhatsApp, correo y teléfono. Presupuestos que se rehacen desde cero. Seguimientos que dependen de que alguien se acuerde.»

---

## 7. Producción audiovisual: serie «Lo que está cambiando»

Serie de **documentales breves (~2:30)** sobre IA, automatización y transformación de empresas: «Ideas, descubrimientos y aplicaciones reales… con fuentes verificadas y transcripción completa.» Firma final: «Esto es Engrana. Y esto es lo que está cambiando.»

### Episodio 01 — «La inteligencia artificial ya no solo responde. Ahora empieza a trabajar» (25 nov 2026, 2:35)
- Tema: de asistentes que contestan a **agentes que ejecutan tareas**. Ejemplo: en una distribuidora industrial, un agente lee el correo del cliente, extrae los datos, consulta otros sistemas, prepara respuesta, registra en el CRM y deja tarea al comercial; precios, pedidos, pagos y compromisos los aprueba una persona.
- Fuentes: Anthropic «Building effective agents», guía práctica de agentes de OpenAI, guardrails y aprobaciones humanas de OpenAI, Model Context Protocol.
- Voz: **voz clonada de Jaume en ElevenLabs** (multilingual v2), una sola toma, 364/364 palabras verificadas con transcripción automática.
- 14 clips de Adobe Stock en 4K + música de Adobe Stock; diseño sonoro sintetizado por código.

### Episodio 02 — «La inteligencia artificial ya puede ver lo que tu empresa no ve» (30 nov 2026, 2:26)
- Tema: **visión artificial**. Caso Hitachi (prueba de concepto con Google Cloud en la fábrica de Omika, Japón, inspección de terminales crimpados, ~100 imágenes de muestra, 13 % de falsos avisos), LG Electronics (inspección visual con IA en producción), aplicaciones posibles en almacenes (mercancía, embalajes dañados), flujo cámara → alerta → incidencia → revisión humana, y límites (luz, ángulos, datos).
- Voz: la clonada fue rechazada por cambio de plan de ElevenLabs → voz de biblioteca femenina «Francesca Dari – Warm & Natural», editada (pausas, +5 % de velocidad sin cambiar tono).
- **2 planos generados con Runway** (Kling 3.0 Pro) que no existían en Adobe Stock; 15 clips de Stock en 4K.
- Honestidad editorial: rótulos de «Recreación con imágenes de archivo» y «Aplicaciones posibles»; matriz de verificación de cada afirmación.

### Cómo se producen (capacidad diferencial)
- **Motor de montaje propio** en Python (Skia para grafismo vectorial, OpenCV, FFmpeg): motion graphics, Ken Burns, etalonaje, grano, recuadros de detección que siguen objetos, subtítulos palabra a palabra, composición y exportación. Sustituye a After Effects/Premiere.
- Salidas: máster **vertical 1080×1920** (Reels/TikTok/Shorts) y **horizontal 1920×1080** (YouTube/LinkedIn), 30 fps, −14 LUFS; versiones ligeras para redes; portadas 9:16, 4:5 y 16:9; SRT; **XML para Premiere Pro** con pistas separadas (metraje, capa de grafismo con alfa, voz, música, efectos) para que un editor humano pueda retocar.
- Textos listos para **Instagram (Reel), LinkedIn, Facebook y YouTube** (descripción, hashtags, primer comentario con fuentes, aviso de contenido con IA).
- Control de calidad con hojas de fotogramas.
- Herramientas conectadas: ElevenLabs (voz, transcripción), Adobe Stock, Runway, y disponibles también Canva, Adobe Express, HeyGen/HyperFrames.

---

## 8. Inventario de conocimientos y habilidades demostradas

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

## 9. El problema que Jaume quiere resolver ahora

Los proyectos de automatización/CRM para empresas son su especialidad, pero:
- **Requieren mucho trabajo** a medida y por fases.
- **Requieren mucha confianza**: entrar en los procesos, datos y herramientas de una empresa familiar mallorquina es una decisión lenta.
- El **ciclo de venta es largo** y cada proyecto es distinto, cuesta escalarlo siendo una sola persona.

Quiere encontrar **oportunidades de negocio en Mallorca** que:
- Sean **más fáciles de vender** (decisión rápida, ticket asumible, resultado visible en días).
- Requieran **menos confianza** inicial (no hay que tocar el ERP ni los datos internos).
- **Aprovechen lo que ya sabe hacer**: vídeo con IA, voz, motion graphics, textos en 4 idiomas, webs rápidas, Google/reseñas, automatizaciones ligeras, conocimiento comercial, ser de la isla.
- Le permitan **explicar sus conocimientos** (divulgar IA, enseñar, demostrar) y que eso sirva de puerta de entrada a los proyectos grandes más adelante.
- Ejemplo que él mismo propone: **historias y contenido de Instagram** para negocios.

### Datos de contexto sobre Mallorca útiles para pensar
- Economía muy dependiente del **turismo** (temporada fuerte de abril/mayo a octubre; invierno mucho más tranquilo, cuando los negocios tienen tiempo para preparar la temporada).
- Gran número de **residentes y turistas alemanes y británicos**, también nórdicos, franceses, holandeses; mucho negocio funciona en alemán e inglés.
- Tejido de **pymes y empresas familiares**: hostelería, restaurantes, hoteles pequeños y agroturismos, alquiler vacacional, inmobiliarias (muchas orientadas a compradores extranjeros), náutica, bodegas y productos locales (aceite, sobrasada, ensaïmadas, vino), comercio, talleres, construcción y reformas, servicios para residentes extranjeros, bodas y eventos (destino de bodas internacional), deportes (ciclismo, golf, senderismo), agricultura en el Pla.
- Muro está junto a **Playa de Muro / Can Picafort / Alcúdia** (zona hotelera) y en plena zona agrícola.
- Existen o han existido **ayudas públicas de digitalización** para pymes de Baleares (Jaume tuvo una página sobre una ayuda de hasta 6.000 € para 2027).

---

## 10. Lo que NO está en este documento (para completar si hace falta)

- Precios y tarifas de Engrana (no están en la web; política de «precio cerrado antes de empezar»).
- Ingresos actuales, número de clientes de pago, horas disponibles a la semana, presupuesto para invertir.
- Experiencia previa de Jaume más allá de lo descrito (estudios, años en ventas, etc.).
- Contactos y red en Mallorca (seguramente es su mayor activo comercial y conviene que lo tenga en cuenta).

---
---

# PETICIÓN AL MODELO

Eres un consultor de estrategia y negocio muy práctico, que conoce bien Mallorca y el mercado de pequeñas empresas en España. Has leído todo lo anterior sobre Engrana y su fundador, Jaume Moranta.

**Quiero que pienses a fondo en oportunidades de negocio en Mallorca para Jaume**, con estas condiciones:

1. **Más fáciles que la automatización a medida**: que no requieran meses de trabajo ni que una empresa le confíe sus datos y procesos internos. Ticket asumible, decisión de compra rápida, resultado visible en días o pocas semanas.
2. **Que aprovechen lo que ya sabe hacer** (sección 8): vídeo y contenido con IA (voz, Runway, motion graphics programático, formato vertical), textos en castellano/mallorquín/inglés/alemán, webs rápidas multilingües, Google/reseñas, automatizaciones ligeras, conocimiento comercial B2B, ser de la isla.
3. **Que le permitan explicar y demostrar sus conocimientos** (divulgación de IA, formación, demostraciones), y que idealmente funcionen como **puerta de entrada** para vender después proyectos más grandes de automatización/CRM.
4. Él ha sugerido como ejemplo **historias y contenido de Instagram** para negocios. Úsalo como punto de partida, pero no te limites a eso.
5. Piensa en la **realidad de Mallorca**: estacionalidad turística, mucho cliente alemán y británico, empresas familiares, hostelería, inmobiliaria, alquiler vacacional, bodas, producto local, náutica, deporte, agricultura, residentes extranjeros. Y en que es **una sola persona** con ayuda de IA.

**Formato de respuesta que quiero:**

A) **Entre 15 y 25 ideas de negocio**, cada una con:
   - Nombre corto y descripción en 2–3 frases.
   - Cliente ideal concreto en Mallorca (tipo de negocio, tamaño, zona).
   - Qué entrega exactamente Jaume (el «producto»).
   - Precio orientativo y modelo (pago único, cuota mensual, paquete…), con lógica del precio.
   - Por qué es fácil de vender (qué dolor resuelve y por qué decidirían rápido).
   - Qué capacidades de Jaume aprovecha.
   - Esfuerzo por cliente (horas) y cuánto se puede automatizar o reutilizar con IA.
   - Cómo puede llevar a un proyecto más grande después.
   - Riesgos o pegas.

B) **Una tabla de ranking** de todas las ideas puntuando de 1 a 5: facilidad de venta, rapidez para facturar, margen, escalabilidad siendo una persona, encaje con sus habilidades y potencial de puerta de entrada. Ordena de mejor a peor.

C) **Las 3 mejores ideas desarrolladas a fondo**: oferta concreta (qué incluye cada paquete), guion de cómo presentarla a un negocio en 30 segundos (en castellano y, si aplica, en alemán o inglés), cómo conseguir los 5 primeros clientes en Mallorca sin gastar en publicidad, qué demostración o muestra gratuita preparar, y un plan de 30/60/90 días.

D) **Ideas de contenido para que Jaume se dé a conocer** explicando lo que sabe (formatos de historias/reels/charlas/talleres/newsletter), pensadas para atraer a dueños de negocios de Mallorca, con 10 temas concretos de vídeos cortos.

E) **Ideas «locas» o poco evidentes** (al menos 5) que nadie más esté haciendo en la isla y que combinen IA + lo local.

F) **Qué evitaría yo** si fuera Jaume (errores típicos, nichos saturados, cosas que parecen fáciles y no lo son).

Sé concreto, realista y crítico: si una idea es floja, dilo. Usa euros. Escribe en castellano.
