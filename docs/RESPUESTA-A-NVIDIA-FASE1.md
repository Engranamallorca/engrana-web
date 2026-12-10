# RESPUESTA PARA NVIDIA (pegar entera)

> Antes de pegarla, revisa las líneas marcadas con ✏️ y cambia lo que no sea verdad para ti.

---

**Sí, me parece bien la dirección. Adelante con los 3 productos seguros: Concierge de WhatsApp, Simulador de bodas y Rutas ciclistas.** Los otros 4 van a una página «Próximamente» con lista de espera.

## Respuestas a tus 5 preguntas

1. **Horas por semana:** ✏️ unas 10 horas a la semana para esto, además de los proyectos que ya tengo.
2. **Servidor:** ✏️ no tengo VPS. Para la Fase 1 quiero todo en **Netlify, sin servidor propio**. Más adelante, cuando tenga el primer cliente del Concierge, valoramos un VPS pequeño para n8n.
3. **Vídeos:** ✏️ los hago yo con el mismo estilo que «Lo que está cambiando»: vertical 9:16 y horizontal 16:9, entre 45 y 60 segundos por producto, con subtítulos y con mi voz clonada o una voz de ElevenLabs. Deja preparado el espacio para el vídeo y dime el formato exacto. Si un producto todavía no tiene vídeo, que la sección no aparezca (nada de «vídeo próximamente»).
4. **Negocios objetivo:** ✏️ todavía no tengo la lista hecha. Prepárame una plantilla de Google Sheets para apuntarlos (nombre, tipo, zona, persona, cómo contactar, producto, estado, fecha de visita, enlace personal) y dime qué tipo de negocios buscar primero en la zona de Muro, Playa de Muro, Can Picafort, Alcúdia y Pollença.
5. **Datos del formulario:** Google Sheets, como ahora. Ya tengo un panel de envíos en Apps Script con un webhook (variables `DIAGNOSTICO_WEBHOOK_URL` y `DIAGNOSTICO_WEBHOOK_TOKEN` en Netlify). Reutilízalo.

## Correcciones a tu propuesta

- **Reservas de llamada:** Cal.com no se puede autoalojar en funciones de Netlify. Usa **Cal.com en su versión gratuita en la nube** o las **citas de Google Calendar** (lo tengo con Google Workspace). Que el enlace se configure en un archivo de ajustes y, si está vacío, el botón lleve a un formulario de «quiero una llamada».
- **Precio piloto:** hay una contradicción: dices 6 meses y luego «a los 3 meses subes». Son **6 meses**: los 3 primeros negocios de cada producto pagan el 50 % de la puesta en marcha y de las 6 primeras cuotas. A cambio, opinión una vez al mes y permiso para contarlo como caso real si les parece bien. Quita lo de «acceso a su ficha de Google y 5 contactos de prueba» del simulador: es raro pedirlo.
- **Demo de rutas sin servidor:** Valhalla necesita un servidor y la demo no debe tenerlo. Calcula **4 rutas reales una sola vez** (con BRouter o OSRM sobre OpenStreetMap, con elevación) saliendo de Playa de Muro y guárdalas como archivos GeoJSON dentro de la web. La demo elige la más parecida a lo que pide el usuario. Propuesta de rutas:
  - Bahía y café: Playa de Muro → Alcúdia → Port de Pollença → Cala Sant Vicenç → vuelta (unos 47 km, llana).
  - Pla interior: Playa de Muro → Muro → Sineu → Petra → Santa Margalida → Can Picafort → vuelta (unos 63 km, poco desnivel).
  - Faro de Formentor: Playa de Muro → Alcúdia → Port de Pollença → Far de Formentor → vuelta (unos 70 km, casi 1.000 m).
  - Lluc: Playa de Muro → Sa Pobla → Pollença → Coll de Femenia → Lluc → vuelta (unos 92 km, montaña).
  Muestra el mapa con MapLibre y teselas gratuitas de OpenFreeMap, el perfil de desnivel, el tiempo estimado según el ritmo, paradas sugeridas, un plan B si hay tramontana o lluvia y la descarga del GPX. Si el mapa no carga, dibuja al menos la forma de la ruta.
- **Demo del Concierge:** chat con aspecto de WhatsApp, respuestas preparadas en castellano, inglés, alemán y catalán (desayuno, piscina, wifi, salida, taxi al aeropuerto, farmacia, pan sin gluten, rutas en bici, playa, cena). Si se pregunta algo delicado (reembolso, cancelación, queja, precio) o algo que no sabe, **no responde**: muestra al lado un panel «Móvil del propietario» con el aviso que recibiría el dueño. Que se vea claramente que es una finca inventada.
- **Demo del simulador de bodas:** precios **claramente inventados** («no son tarifas de ninguna finca»), temporada según el mes, invitados, ceremonia, menú, horas de barra libre y extras. Desglose, precio por invitado, calendario de preparativos según los meses que faltan, PDF con la función de imprimir del navegador (sin librerías) y un botón «Enviar a la finca» que en la demo **no envía nada**: solo enseña lo que recibiría la finca.
- **Sin cifras inventadas** en ningún sitio, también fuera de las demos. Y dilo con honestidad en la portada: «Son productos nuevos: todavía no tienen clientes. Por eso existe el precio piloto».

## Lo que ya tengo y quiero que aproveches

- Repositorio en GitHub (`engranamallorca/engrana-web`) publicado en Netlify. La web principal se genera con un **generador estático propio en Node, sin dependencias**: los textos están en archivos separados por idioma y un `build.mjs` crea las páginas. Haz lo mismo para esta web: una carpeta `productos/` en el mismo repositorio, con su propio `build.mjs` y `netlify.toml`, que se publique como **otro sitio de Netlify** (directorio base `productos/`) en `productos.engrana-mallorca.com`.
- Identidad de Engrana: verde profundo `#082820` / `#103D33`, crema `#F5F3EC` y oro `#E5A52F` solo para acentos. Tipografías Manrope y Newsreader en cursiva (autoalojadas, licencia OFL). Logotipo con un engranaje: te paso los archivos.
- **Enlaces personales con seguimiento** que ya uso: `?ref=E-XXXXXX`. Añade `?n=Nombre del negocio` para que la demo diga «Demo preparada para Finca Son X» y, en el Concierge, la finca del chat lleve su nombre. Registra de forma seudónima (sin cookies ni IP) si se abre la página, se ve el vídeo, se prueba la demo o se pulsa «Contratar» o «Reservar llamada». Hazlo con una función de Netlify que reenvíe al mismo webhook de Apps Script, sin que la URL ni la clave lleguen al navegador.
- **Herramienta interna** (página no indexada, por ejemplo `/herramientas/enlaces/`): escribo el nombre del negocio, elijo producto e idioma, y me da el enlace personal, un **código QR** para descargar o enseñar en el móvil y mensajes de ejemplo para LinkedIn o Instagram.
- **Todo editable sin programar**: textos y precios de cada producto en un archivo de contenido; enlaces de pago de Stripe, enlace de reservas, número de WhatsApp, vídeos y plazas de piloto que quedan en un archivo de ajustes. Si un enlace de Stripe está vacío, el botón «Contratar» lleva a un formulario de alta.

## Qué te pido ahora

Pasa a la **arquitectura técnica** (dibujo en texto y lista de cuentas que tengo que crear, con los pasos) y después dame el **código completo de la Fase 1**:
- Portada.
- Las 3 páginas de producto con su demo.
- «Próximamente» con lista de espera.
- Formulario «Empezar» (contratar, llamada o pregunta).
- Página de gracias.
- Aviso legal, privacidad y condiciones (con los datos que falten marcados como PENDIENTE).
- Página 404 y herramienta interna de enlaces.

Todo en castellano, inglés y alemán.

Para cada archivo: ruta exacta y contenido entero, sin «…resto igual…». Al final:
- cómo verlo en mi ordenador,
- cómo crear el segundo sitio en Netlify y conectar el subdominio,
- una lista de comprobación para saber que todo funciona.

Si la respuesta es demasiado larga, divídela en partes numeradas y espera a que te diga «sigue».
