# C — INSTAGRAM, FACEBOOK Y PERFIL DE EMPRESA DE GOOGLE (orgánico)

> Versión final: bloque C de NVIDIA con las correcciones C1 y C2 ya aplicadas.
> Las diapositivas de carrusel **no llevan URL escrita**: solo el QR con su `ref` y «Enlace en la bio».
> Las imágenes ya hechas están en `imagenes/` (carrusel y historia de Concierge, cuadrados y horizontales de los 3 productos). Las plantillas para hacer el resto están en `plantillas/`.

---

## 1. INSTAGRAM — BIO Y PORTADAS DE HISTORIAS DESTACADAS

### 1.1 Bio (150 caracteres como máximo)

| Idioma | Texto |
|---|---|
| **ES** | Herramientas hechas en Mallorca para negocios de Mallorca. Concierge de WhatsApp · Simulador de boda · Rutas ciclistas. Demo gratis ↓ |
| **EN** | Tools made in Mallorca for Mallorca businesses. WhatsApp Concierge · Wedding Budget Calculator · Cycling Routes. Free demo ↓ |
| **DE** | Tools aus Mallorca für Unternehmen auf Mallorca. WhatsApp-Concierge · Hochzeitsbudget-Rechner · Fahrradrouten. Kostenlose Demo ↓ |

**Enlace en la bio:** `https://productos.engrana-mallorca.com/es/?ref=E-IGBIO1`

### 1.2 Portadas de historias destacadas (5 portadas, 1080×1920)

| Nombre | Texto en portada | Qué contiene |
|---|---|---|
| **Concierge** | **Concierge de WhatsApp** | Demo, precio, preguntas, contacto |
| **Bodas** | **Simulador de boda** | Calculadora, precio, demo |
| **Rutas** | **Rutas ciclistas** | Widget, perfiles, .gpx |
| **Prensa** | **En los medios** | Titular «Engrana, tecnología aplicada a la automatización empresarial desde Muro, Mallorca» + medio: Baleares en Línea (en texto, sin logo) |
| **Sobre** | **Sobre Engrana** | Jaume, Muro, proyectos reales |

**Estilo:** fondo crema `#F5F3EC`, Manrope, una palabra en Newsreader cursiva oro `#E5A52F`, logo Engrana abajo centrado. Sin fotos de gente.

---

## 2. CARRUSELES INSTAGRAM (3 por producto, 1080×1350)

> Plantilla: `plantillas/carrusel-1080x1350.html` (bloque G). El carrusel 2.1 ya está hecho en `imagenes/carrusel-concierge-1..3.png` (versión de 3 diapositivas).
> Hashtags: 8 como máximo, locales + sector.

### 2.1 CONCIERGE — Carrusel 1: «El problema de las 23 h» (7 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **Viernes, 23:00. Tu huésped pregunta. Tú duermes.** | Farmacia de guardia, pan sin gluten, taxi al aeropuerto. Nadie contesta. | [STOCK: recepción de hotel vacía de noche, móvil sobre el mostrador · horizontal] |
| 2 | **La solución no es un chatbot genérico** | Es tu guía respondiendo por ti. 24/7. ES/EN/DE/CA. | Captura real: `capturas/demo-concierge-chat.png` |
| 3 | **Lo que no sabe, te lo pasa a ti** | Lo que no sabe, te lo pasa a ti. Tú decides. | Captura real: `capturas/demo-concierge-aviso.png` |
| 4 | **Datos locales que sí importan** | Panadería del pueblo (abre a las 7:30, sin gluten), farmacia de guardia, taxi al aeropuerto, rutas en bici, playas. | [GRÁFICO: mapa de Mallorca con marcadores discretos: panadería, farmacia, taxi] |
| 5 | **Bienvenida automática al check-in** | QR en la llave → el huésped abre WhatsApp y tiene su guía al momento. | [STOCK: llave de habitación con etiqueta QR · primer plano · vertical] |
| 6 | **Te llevas tu guía si lo dejas** | Sin permanencia. 30 días de aviso y te llevas tu guía y tus FAQs en un documento. | Icono documento + flecha |
| 7 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 450 € puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. | QR (`E-IGC001`) + «Enlace en la bio» |

**Hashtags:** `#Mallorca #HosteleriaMallorca #Agroturismo #ConciergeWhatsApp #AutomatizacionHosteleria #Engrana #HechoEnMallorca #TurismoMallorca`

### 2.2 CONCIERGE — Carrusel 2: «Cómo funciona la demo» (6 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **Prueba la demo en 2 min** | Sin registrarte. Pregunta lo que quieras: «pan sin gluten», «taxi aeropuerto», «ruta en bici». | Captura real: chat abierto |
| 2 | **Responde con tu guía** | La demo usa la guía de «Finca Son Oliver (negocio de ejemplo)». Responde en ES/EN/DE/CA. | Captura real: `capturas/demo-concierge-chat.png` |
| 3 | **Lo que no sabe, avisa** | Pregunta «¿Hay reembolso si cancelo?» y verás el aviso en el móvil del propietario. | Captura real: `capturas/demo-concierge-aviso.png` |
| 4 | **Bienvenida automática** | QR en la llave → el huésped abre WhatsApp y tiene su guía. | [STOCK: llave de habitación con etiqueta QR · vertical] |
| 5 | **Puesta en marcha** | Entrevista de 1 h → cargamos tu guía → probamos → activamos el QR en recepción. Unas dos semanas. | Pasos 1 · 2 · 3 |
| 6 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 450 € puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. | QR (`E-IGC002`) + «Enlace en la bio» |

**Hashtags:** `#Mallorca #ConciergeWhatsApp #HosteleriaMallorca #Agroturismo #Engrana #Automatizacion #HechoEnMallorca #TurismoMallorca`

### 2.3 CONCIERGE — Carrusel 3: «Para gestoras y fincas de bodas» (6 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **Gestoras: un asistente para tus viviendas** | Cada vivienda con su guía. El huésped pregunta, el asistente responde. Tú supervisas. [VERIFICAR con Jaume: uno por vivienda o centralizado] | [GRÁFICO: móvil con varios chats de WhatsApp, cada uno con nombre de vivienda] |
| 2 | **Fincas de bodas: invitados a medianoche** | Preguntan por taxi, wifi, hora de salida, farmacia. El asistente contesta 24/7. Tú duermes. | [STOCK: finca mallorquina de noche, luces tenues, mesa preparada · horizontal] |
| 3 | **Propietarios que viven fuera** | No vives en Mallorca. Tu gestor duerme. El asistente cubre la franja 22:00–08:00. | [GRÁFICO: mapa de Mallorca con pin en Muro y flecha desde Alemania/UK] |
| 4 | **Lo delicado, tú decides** | Cancelaciones, precios, quejas → aviso a tu móvil. Tú respondes. | Captura real: `capturas/demo-concierge-aviso.png` |
| 5 | **Puesta en marcha: entrevista de 1 h** | Nos pasas tu guía, horarios y contactos. Nosotros cargamos, probamos y activamos. Unas dos semanas. | Pasos 1 · 2 · 3 |
| 6 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 450 € puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. | QR (`E-IGC003`) + «Enlace en la bio» |

**Hashtags:** `#GestorasAlquiler #FincasBodasMallorca #ConciergeWhatsApp #Engrana #Mallorca #Automatizacion #HechoEnMallorca #TurismoMallorca`

### 2.4 SIMULADOR — Carrusel 1: «El PDF no se lee en el móvil» (7 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **El PDF no se lee en el móvil** | Un PDF en el móvil se lee mal y no deja cambiar nada. La pareja no entiende qué incluye cada partida. | [STOCK: mano con móvil y un PDF de letra pequeña · vertical] |
| 2 | **La calculadora que entienden al instante** | Fecha, invitados, ceremonia, menú, barra libre, extras → total y precio por invitado al momento. | Captura real: `capturas/demo-simulador-calc.png` |
| 3 | **Precio por invitado + calendario Gantt** | Cada partida desglosada. Preparativos semana a semana. Checklist. | Captura real: calendario Gantt + checklist |
| 4 | **PDF directamente desde el navegador** | Ctrl+P / Cmd+P → Guardar como PDF. Funciona en móvil y en ordenador. | Icono impresora + navegador |
| 5 | **El contacto llega a tu hoja** | El email de la pareja llega a tu hoja de Google; desde ahí, a tu CRM. | Diagrama: Web → Hoja → CRM |
| 6 | **Tus precios, tus reglas** | Temporadas, márgenes, extras, precios base. Se configura una vez. | Captura de la tabla de precios base |
| 7 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 600 € puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. | QR (`E-IGS001`) + «Enlace en la bio» |

**Hashtags:** `#BodasMallorca #WeddingPlanner #SimuladorDeBoda #FincasBodas #Engrana #Mallorca #BodasEnMallorca #HechoEnMallorca`

### 2.5 SIMULADOR — Carrusel 2: «La calculadora en acción» (6 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **La pareja ve el total y el precio por invitado al momento** | Elige fecha, invitados, ceremonia, menú, barra libre, extras. Ve el desglose al instante. | Captura real: `capturas/demo-simulador-calc.png` |
| 2 | **Precio por invitado + calendario Gantt** | Cada partida desglosada. Preparativos semana a semana. Checklist. | Captura real: calendario Gantt + checklist |
| 3 | **PDF directamente desde el navegador** | Ctrl+P / Cmd+P → Guardar como PDF. Funciona en móvil y en ordenador. | Icono impresora + navegador |
| 4 | **El contacto llega a tu hoja** | El email de la pareja llega a tu hoja de Google; desde ahí, a tu CRM. | Diagrama: Web → Hoja → CRM |
| 5 | **Tus precios, tus reglas** | Temporadas, márgenes, extras, precios base. Se configura una vez. | Captura de la tabla de precios base |
| 6 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 600 € puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. | QR (`E-IGS002`) + «Enlace en la bio» |

**Hashtags:** `#BodasMallorca #WeddingPlanner #SimuladorDeBoda #FincasBodas #Engrana #Mallorca #BodasEnMallorca #HechoEnMallorca`

### 2.6 SIMULADOR — Carrusel 3: «Para wedding planners y fincas» (6 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **Wedding planners: la pareja llega a la visita con el precio claro** | La pareja prueba el simulador en su móvil. Llega a la visita sabiendo qué paga. Tú cierras. | [STOCK: portátil abierto sobre mesa de trabajo, sin personas · horizontal] |
| 2 | **Fincas: cada una con su simulador** | Cada finca con sus reglas, temporadas y márgenes. Tú envías el enlace de la suya. | Captura real: `capturas/demo-simulador-calc.png` |
| 3 | **Tus precios, tus reglas** | Temporadas, márgenes, extras, precios base. Se configura una vez. | Captura de la tabla de precios base |
| 4 | **El contacto llega a tu hoja** | El email de la pareja llega a tu hoja de Google; desde ahí, a tu CRM. | Diagrama: Web → Hoja → CRM |
| 5 | **Puesta en marcha: entrevista de 2 h** | Sacamos tus reglas, probamos con tus presupuestos reales y ajustamos los 3 idiomas. Unas dos semanas. | Pasos 1 · 2 · 3 |
| 6 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 600 € puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. | QR (`E-IGS003`) + «Enlace en la bio» |

**Hashtags:** `#WeddingPlannerMallorca #FincasBodasMallorca #SimuladorDeBoda #Engrana #Mallorca #BodasEnMallorca #HechoEnMallorca`

### 2.7 RUTAS — Carrusel 1: «El papel fotocopiado no sirve» (7 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **Un ciclista pide 80 km con café en Lluc** | Recepción le da un papel fotocopiado. Sin desnivel, sin .gpx, sin plan B si sopla la Tramuntana. | [STOCK: mostrador de recepción con mapa de papel y casco de bici encima · horizontal] |
| 2 | **El widget: 4 perfiles curados** | Llano / Suave / Puerto / Épico. Mapa + perfil de elevación + .gpx. | Captura real: `capturas/demo-rutas-widget.png` |
| 3 | **Alternativa para Tramuntana o lluvia** | Recepción elige la alternativa recomendada. El ciclista sale con la buena. | Captura real: ruta alternativa para Tramuntana o lluvia |
| 4 | **El ciclista escanea el QR con su móvil** | Abre el widget, elige perfil, pulsa «Descargar .gpx» y lo abre en Garmin, Wahoo o Komoot. | [STOCK: mano con móvil escaneando un QR en un mostrador · vertical] |
| 5 | **Las 4 rutas de la demo** | Bahía (47 km), Interior (63 km), Formentor (70 km), Lluc (92 km). Mapa, elevación y .gpx listo. | Captura real: 4 tarjetas de ruta con km y desnivel |
| 6 | **Recepción no necesita saber de bici** | 4 botones: Llano, Suave, Puerto, Épico. Pulsa uno → mapa, perfil, .gpx. | Captura real: 4 botones de perfil |
| 7 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. | QR (`E-IGR001`) + «Enlace en la bio» |

**Hashtags:** `#CiclismoMallorca #HotelBikeFriendly #RutasCiclistas #AlquilerBicisMallorca #Engrana #Mallorca #Ciclismo #HechoEnMallorca`

### 2.8 RUTAS — Carrusel 2: «El ciclista sale con la ruta en su Garmin» (6 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **El ciclista escanea el QR con su móvil** | Abre el widget, elige perfil, pulsa «Descargar .gpx» y lo abre en Garmin, Wahoo o Komoot. | [STOCK: mano con móvil escaneando un QR en un mostrador · vertical] |
| 2 | **La ruta en su GPS: mapa, elevación, café en Lluc** | El ciclista sale rodando. | [STOCK: ciclocomputador GPS en el manillar con una ruta cargada, sin marca visible · horizontal] |
| 3 | **Alternativa para Tramuntana o lluvia** | Recepción elige la alternativa recomendada. El ciclista sale con la buena. | Captura real: ruta alternativa para Tramuntana o lluvia |
| 4 | **Las 4 rutas de la demo** | Bahía (47 km), Interior (63 km), Formentor (70 km), Lluc (92 km). Mapa, elevación y .gpx listo. | Captura real: 4 tarjetas de ruta con km y desnivel |
| 5 | **Estadísticas mensuales** | Cuántas rutas, qué perfiles, qué idiomas. Para saber qué pide tu clientela. | Gráfico de barras sencillo |
| 6 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. | QR (`E-IGR002`) + «Enlace en la bio» |

**Hashtags:** `#CiclismoMallorca #HotelBikeFriendly #RutasCiclistas #AlquilerBicisMallorca #Engrana #Mallorca #Ciclismo #HechoEnMallorca`

### 2.9 RUTAS — Carrusel 3: «Para hoteles, alquileres y agroturismos» (6 diapositivas)

| # | Título | Texto | Imagen |
|---|---|---|---|
| 1 | **Hoteles: el ciclista sale con la ruta en su Garmin** | Recepción elige el perfil, el huésped escanea el QR y sale rodando. | [STOCK: bici de carretera apoyada en la entrada de un hotel, ciclocomputador GPS en el manillar, amanecer] |
| 2 | **Alquileres: el cliente sale con la ruta en su Garmin** | Widget en tu web + QR en el mostrador. | [STOCK: mostrador de tienda de bicis con tablet y casco encima, sin personas · horizontal] |
| 3 | **Agroturismo: rutas desde la puerta** | Widget en tu web + QR en recepción. El huésped sale rodando desde la finca. | [STOCK: finca mallorquina de interior, bici apoyada en un muro de piedra, Serra de Tramuntana al fondo · horizontal] |
| 4 | **Recepción no necesita saber de bici** | 4 botones: Llano, Suave, Puerto, Épico. Pulsa uno → mapa, perfil, .gpx. | Captura real: 4 botones de perfil |
| 5 | **Estadísticas mensuales** | Cuántas rutas, qué perfiles, qué idiomas. Para saber qué pide tu clientela. | Gráfico de barras sencillo |
| 6 | **Precio piloto · 3 plazas** | Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. | QR (`E-IGR003`) + «Enlace en la bio» |

**Hashtags:** `#AgroturismoMallorca #HotelBikeFriendly #CiclismoMallorca #AlquilerBicis #Engrana #Mallorca #Ciclismo #HechoEnMallorca`

---

## 3. REELS (2 por producto, 20–25 s, grabación de pantalla de la demo real)

> 1080×1920. Graba Jaume la pantalla del móvil o del ordenador con la demo real. Voz en off opcional. Música: biblioteca de Instagram/Facebook.

### 3.1 CONCIERGE — Reel 1: «La demo en directo» (23 s)

| Segundo | Qué se ve | Texto en pantalla | Voz |
|---|---|---|---|
| 0–2 | Chat de la demo abierto | «Demo real. Sin registrarte.» | «Demo real. Sin registrarte.» |
| 2–5 | Escribe «pan sin gluten» → respuesta con la panadería | «Responde con tu guía local» | «Responde con tu guía local» |
| 5–8 | Escribe «taxi aeropuerto» → respuesta sobre el taxi | «Responde al momento» | «Responde al momento, 24/7» |
| 8–11 | Escribe «¿Hay reembolso si cancelo?» → aviso en el panel «Móvil del propietario» | «Lo delicado te avisa» | «Lo delicado te avisa a ti» |
| 11–14 | El panel «Móvil del propietario» muestra el aviso | «Tú decides» | «Tú decides lo delicado» |
| 14–17 | QR en la llave, el huésped abre WhatsApp | «Bienvenida automática al check-in» | «Bienvenida automática al check-in» |
| 17–20 | Precio piloto en pantalla | «Precio piloto para los 3 primeros: 450 € + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA» | «Precio piloto para los tres primeros. Sin permanencia.» |
| 20–23 | QR y URL | `productos.engrana-mallorca.com/es/concierge/` | «Prueba la demo gratis» |

### 3.2 CONCIERGE — Reel 2: «Gestoras y fincas de bodas» (21 s)

| Segundo | Qué se ve | Texto en pantalla | Voz |
|---|---|---|---|
| 0–3 | [GRÁFICO: móvil con varios chats, nombres de viviendas] | «Gestoras: todas tus viviendas atendidas» | «Todas tus viviendas atendidas.» |
| 3–6 | Chat de finca de bodas: «taxi aeropuerto 5 de la mañana» → respuesta | «Fincas de bodas: invitados a medianoche» | «Tus invitados preguntan a medianoche. Tú duermes.» |
| 6–9 | [GRÁFICO: mapa de Mallorca con pin en Muro y flecha desde Alemania/UK] | «Propietarios que viven fuera: cubre 22:00–08:00» | «Tu gestor duerme. El asistente no.» |
| 9–12 | Captura real: aviso al móvil del propietario | «Lo delicado te avisa. Tú decides.» | «Lo delicado te avisa. Tú decides.» |
| 12–15 | Entrevista 1 h → Carga → Activa | «En marcha en unas dos semanas» | «En marcha en unas dos semanas» |
| 15–18 | Precio piloto | «Precio piloto para los 3 primeros: 450 € + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA» | «Precio piloto para los tres primeros. Sin permanencia.» |
| 18–21 | QR y URL | `productos.engrana-mallorca.com/es/concierge/` | «Prueba la demo gratis» |

### 3.3 SIMULADOR — Reel 1: «La calculadora real» (25 s)

| Segundo | Qué se ve | Texto en pantalla | Voz |
|---|---|---|---|
| 0–3 | Calculadora abierta: fecha, invitados, ceremonia, menú | «Elige fecha, invitados, extras» | «Elige fecha, invitados, extras» |
| 3–7 | Cambia invitados 80 → 120 → el total se recalcula | «Total y precio por invitado al momento» | «Total y precio por invitado al momento» |
| 7–11 | Añade barra libre 4 h y 10 habitaciones → el total sube | «Barra libre por invitado y hora» | «Barra libre por invitado y hora» |
| 11–15 | Cambia temporada baja → alta → el total cambia | «Temporadas: baja, media, alta» | «Temporadas: baja, media, alta» |
| 15–18 | Aparecen el calendario Gantt y la checklist | «Calendario de preparativos + checklist» | «Calendario de preparativos y checklist» |
| 18–21 | Botón «Imprimir» → diálogo de PDF del navegador | «PDF directo del navegador» | «PDF directo del navegador» |
| 21–24 | Precio piloto | «Precio piloto para los 3 primeros: 600 € + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA» | «Precio piloto para los tres primeros. Sin permanencia.» |
| 24–25 | QR y URL | `productos.engrana-mallorca.com/es/simulador/` | «Prueba la calculadora gratis» |

### 3.4 SIMULADOR — Reel 2: «Para wedding planners» (20 s)

| Segundo | Qué se ve | Texto en pantalla | Voz |
|---|---|---|---|
| 0–3 | Calculadora abierta en un portátil | «Wedding planners: la pareja llega a la visita con el precio claro» | «La pareja llega a la visita con el precio claro» |
| 3–6 | Captura real: calculadora con desglose | «Cada finca con su simulador y sus reglas» | «Cada finca con su simulador y sus reglas» |
| 6–9 | Tabla de precios base | «Tus precios, tus reglas. Se configura una vez.» | «Tus precios, tus reglas. Una vez.» |
| 9–12 | Diagrama: Web → Hoja → CRM | «El contacto llega a tu hoja» | «El contacto llega a tu hoja» |
| 12–15 | Entrevista 2 h → Configura → Publica | «En marcha en unas dos semanas» | «En marcha en unas dos semanas» |
| 15–18 | Precio piloto | «Precio piloto para los 3 primeros: 600 € + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA» | «Precio piloto para los tres primeros. Sin permanencia.» |
| 18–20 | QR y URL | `productos.engrana-mallorca.com/es/simulador/` | «Prueba la calculadora gratis» |

### 3.5 RUTAS — Reel 1: «El widget» (25 s)

| Segundo | Qué se ve | Texto en pantalla | Voz |
|---|---|---|---|
| 0–3 | Widget abierto: 4 botones Llano / Suave / Puerto / Épico | «Elige perfil: llano, suave, puerto, épico» | «Elige perfil: llano, suave, puerto, épico» |
| 3–7 | Pulsa «Puerto» → aparecen mapa y perfil de elevación | «Mapa + perfil de elevación al instante» | «Mapa y perfil de elevación al instante» |
| 7–11 | Pulsa «Descargar .gpx» | «Se descarga el .gpx» | «Se descarga el .gpx, listo para Garmin, Wahoo o Komoot» |
| 11–15 | Ruta alternativa recomendada | «Ruta alternativa para Tramuntana o lluvia. Elige recepción.» | «Ruta alternativa para Tramuntana o lluvia. Elige recepción.» |
| 15–18 | 4 tarjetas: Bahía 47 km, Interior 63, Formentor 70, Lluc 92 | «4 rutas curadas: bahía, interior, Formentor, Lluc» | «4 rutas curadas» |
| 18–21 | Precio piloto | «Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA» | «Sin puesta en marcha y sin permanencia.» |
| 21–25 | QR y URL | `productos.engrana-mallorca.com/es/rutas/` | «Prueba el widget gratis» |

### 3.6 RUTAS — Reel 2: «Hoteles, alquileres, agroturismos» (21 s)

| Segundo | Qué se ve | Texto en pantalla | Voz |
|---|---|---|---|
| 0–3 | [STOCK: bici de carretera apoyada en la entrada de un hotel, ciclocomputador GPS en el manillar, amanecer] | «Hoteles: el ciclista sale con la ruta en su Garmin» | «Hoteles: el ciclista sale con la ruta en su Garmin» |
| 3–6 | [STOCK: mostrador de tienda de bicis con tablet] | «Alquileres: widget en la web + QR en el mostrador» | «Alquileres: widget en la web y QR en el mostrador» |
| 6–9 | [STOCK: finca de interior, bici en un muro de piedra] | «Agroturismo: rutas desde la puerta» | «Agroturismo: rutas desde la puerta» |
| 9–12 | Captura real: ruta alternativa recomendada | «Ruta alternativa para Tramuntana o lluvia. Elige recepción.» | «Alternativa para Tramuntana o lluvia» |
| 12–15 | Gráfico de barras: rutas, perfiles, idiomas | «Estadísticas mensuales: qué pide tu clientela» | «Estadísticas mensuales» |
| 15–18 | Precio piloto | «Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA» | «Sin puesta en marcha y sin permanencia.» |
| 18–21 | QR y URL | `productos.engrana-mallorca.com/es/rutas/` | «Prueba el widget gratis» |

---

## 4. HISTORIAS INSTAGRAM (3 por producto, 1080×1920)

> Pegatina «Enlace» en la última pantalla, con su `ref`. Margen de seguridad de 250 px arriba y abajo. Plantilla: `plantillas/historia-1080x1920.html`; la 4.1 ya está hecha en `imagenes/historia-concierge-1..3.png`.

### 4.1 CONCIERGE — Historia 1: «El problema» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Viernes 23:00. Tu huésped pregunta. Tú duermes.** | [STOCK: recepción de noche, móvil sobre el mostrador] |
| 2 | **Farmacia, pan sin gluten, taxi… Nadie contesta.** | Iconos sobre fondo crema |
| 3 | **La solución: tu guía responde por ti. 24/7.** | Captura real: chat respondiendo |
| 4 | **Prueba la demo gratis** + pegatina «Enlace» | `https://productos.engrana-mallorca.com/es/concierge/?ref=E-IGC004` |

### 4.2 CONCIERGE — Historia 2: «La demo en 3 pasos» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Prueba la demo en 2 min. Sin registrarte.** | Captura real: chat abierto |
| 2 | **Pregunta «pan sin gluten» → responde con la panadería del pueblo.** | Captura real: respuesta |
| 3 | **Lo que no sabe, te avisa. Tú decides.** | Captura real: aviso al móvil del propietario |
| 4 | **Prueba tu demo gratis** + pegatina «Enlace» | `https://productos.engrana-mallorca.com/es/concierge/?ref=E-IGC005` |

### 4.3 CONCIERGE — Historia 3: «Para gestoras y fincas» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Gestoras: todas tus viviendas atendidas.** | [GRÁFICO: móvil con varios chats] |
| 2 | **Fincas de bodas: invitados a medianoche.** | [STOCK: finca de noche] |
| 3 | **Lo delicado te avisa. Tú decides.** | Captura real: aviso al móvil |
| 4 | **Precio piloto, 3 plazas. Sin permanencia.** + pegatina | `https://productos.engrana-mallorca.com/es/concierge/?ref=E-IGC006` |

### 4.4 SIMULADOR — Historia 1: «El problema del PDF» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **El PDF no se lee en el móvil.** | [STOCK: mano con móvil y PDF de letra pequeña] |
| 2 | **La calculadora: total y precio por invitado al momento.** | Captura real: calculadora |
| 3 | **PDF directo del navegador. Sin programas.** | Icono impresora + navegador |
| 4 | **Prueba la calculadora gratis** + pegatina | `https://productos.engrana-mallorca.com/es/simulador/?ref=E-IGS004` |

### 4.5 SIMULADOR — Historia 2: «La calculadora en acción» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Elige fecha, invitados, extras → total al momento.** | Captura real: calculadora |
| 2 | **Precio por invitado + calendario Gantt.** | Captura real: calendario + checklist |
| 3 | **PDF directo del navegador (Ctrl+P).** | Icono impresora + navegador |
| 4 | **Prueba la calculadora gratis** + pegatina | `https://productos.engrana-mallorca.com/es/simulador/?ref=E-IGS005` |

### 4.6 SIMULADOR — Historia 3: «Para wedding planners» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Wedding planners: la pareja llega a la visita con el precio claro.** | [STOCK: portátil abierto, sin personas] |
| 2 | **Total y precio por invitado al momento.** | Captura real: calculadora con desglose |
| 3 | **El contacto llega a tu hoja o a tu CRM.** | Diagrama: Web → Hoja → CRM |
| 4 | **Precio piloto, 3 plazas. Sin permanencia.** + pegatina | `https://productos.engrana-mallorca.com/es/simulador/?ref=E-IGS006` |

### 4.7 RUTAS — Historia 1: «El papel no sirve» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Un ciclista pide 80 km con café en Lluc.** | [STOCK: mostrador de recepción con mapa de papel] |
| 2 | **Recibe un papel fotocopiado. Sin desnivel, sin .gpx.** | Iconos tachados |
| 3 | **El widget: 4 perfiles, mapa, .gpx y ruta alternativa para Tramuntana o lluvia.** | Captura real: `capturas/demo-rutas-widget.png` |
| 4 | **Prueba el widget gratis** + pegatina | `https://productos.engrana-mallorca.com/es/rutas/?ref=E-IGR004` |

### 4.8 RUTAS — Historia 2: «El ciclista escanea el QR» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **El ciclista escanea el QR con su móvil.** | [STOCK: mano escaneando un QR en un mostrador] |
| 2 | **Elige perfil y descarga el .gpx.** | Captura real: botón «Descargar .gpx» |
| 3 | **Ruta alternativa recomendada para Tramuntana o lluvia.** | Captura real: ruta alternativa |
| 4 | **Prueba el widget gratis** + pegatina | `https://productos.engrana-mallorca.com/es/rutas/?ref=E-IGR005` |

### 4.9 RUTAS — Historia 3: «Hoteles, alquileres, agroturismos» (4 pantallas)

| # | Texto | Visual |
|---|---|---|
| 1 | **Hoteles: el ciclista sale con la ruta en su Garmin.** | [STOCK: bici de carretera apoyada en la entrada de un hotel, ciclocomputador GPS en el manillar, amanecer] |
| 2 | **Alquileres: widget en la web + QR en el mostrador.** | [STOCK: tablet en el mostrador de una tienda de bicis] |
| 3 | **Alternativa para Tramuntana o lluvia. Recepción elige la recomendada.** | Captura real: ruta alternativa |
| 4 | **Precio piloto, 3 plazas. Sin permanencia.** + pegatina | `https://productos.engrana-mallorca.com/es/rutas/?ref=E-IGR006` |

---

## 5. FACEBOOK (orgánico)

### 5.1 Carruseles en la página

- Los mismos 9 carruseles. Texto del post: el pie ES de la sección 7 + enlace directo a la página del producto (en Facebook sí se puede poner el enlace).
- Refs: Concierge `E-FBC001` / `E-FBC002` / `E-FBC003` · Simulador `E-FBS001` / `E-FBS002` / `E-FBS003` · Rutas `E-FBR001` / `E-FBR002` / `E-FBR003`.
- Hashtags: los de Instagram + `#EmpresasMallorca`.

### 5.2 Publicaciones en grupos (aportan valor, no anuncio puro)

| Grupo | Texto (ES) | Ref |
|---|---|---|
| **Gestoras / propietarios de alquiler vacacional** | «Muchas gestoras reciben consultas de huéspedes de noche. He hecho un asistente de WhatsApp que contesta con la guía de cada vivienda y avisa al gestor de lo delicado. Si os interesa, os enseño la demo en 2 minutos. Jaume, Engrana (Muro).» | `E-FBC004` |
| **Wedding planners / fincas de bodas** | «Muchas parejas no entienden el presupuesto en PDF desde el móvil. He hecho un simulador que les muestra al momento el precio por invitado y el calendario. Si queréis verlo, os paso la demo. Jaume, Engrana.» | `E-FBS004` |
| **Hoteles bike-friendly / alquiler de bicis** | «Los ciclistas piden ruta en recepción y se llevan un papel fotocopiado. He hecho un widget que da 4 rutas curadas con .gpx en 1 clic. Demo gratis. Jaume, Engrana.» | `E-FBR004` |

> Leer las normas de cada grupo antes de publicar. Solo en grupos que permitan compartir herramientas o recomendaciones. Si alguien pide la demo en comentarios, se le responde ahí; **nada de mensajes privados no pedidos**.

---

## 6. PERFIL DE EMPRESA DE GOOGLE (6 posts, 2 por producto)

> Solo si Engrana ya tiene ficha verificada en Google; si no, primero crearla. Botón «Más información» con la URL y su `ref`.

| Post | Título | Texto | Botón |
|---|---|---|---|
| **Concierge 1** | Tu recepción 24/7 sin estar despierto | Tu huésped pregunta a las 23 h en alemán: farmacia, pan sin gluten, taxi. El asistente de WhatsApp responde al instante con tu guía. Lo que no sabe, te avisa al móvil. Demo gratis. | `https://productos.engrana-mallorca.com/es/concierge/?ref=E-GBC001` |
| **Concierge 2** | Precio piloto para los 3 primeros | 450 € de puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin costes ocultos. Entrevista de 1 h y en marcha en unas dos semanas. Sin permanencia. | `https://productos.engrana-mallorca.com/es/concierge/?ref=E-GBC002` |
| **Simulador 1** | La pareja entiende el presupuesto en el móvil | El PDF no se lee en el móvil. El simulador muestra total, precio por invitado, calendario y checklist al instante. PDF directo del navegador. El contacto llega a tu hoja. Demo gratis. | `https://productos.engrana-mallorca.com/es/simulador/?ref=E-GBS001` |
| **Simulador 2** | Precio piloto para los 3 primeros | 600 € de puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. Entrevista de 2 h y en marcha en unas dos semanas. | `https://productos.engrana-mallorca.com/es/simulador/?ref=E-GBS002` |
| **Rutas 1** | El ciclista sale con la ruta en su Garmin | Recepción elige perfil (llano, suave, puerto, épico). El huésped escanea el QR, descarga el .gpx y sale rodando. La alternativa para Tramuntana o lluvia la elige recepción. Demo gratis. | `https://productos.engrana-mallorca.com/es/rutas/?ref=E-GBR001` |
| **Rutas 2** | Precio piloto para los 3 primeros | 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. Widget en tu web + QR en recepción. | `https://productos.engrana-mallorca.com/es/rutas/?ref=E-GBR002` |

Un post por semana, alternando productos.

---

## 7. PIES DE PUBLICACIÓN

### 7.1 Carruseles — ES

- **Concierge 1:** El huésped pregunta a las 23 h y nadie contesta. El Concierge de WhatsApp usa tu guía y responde 24/7 en 4 idiomas. Lo que no sabe, te avisa. Precio piloto para los 3 primeros: 450 € de puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Concierge 2:** Prueba la demo en 2 min: pregunta «pan sin gluten», «taxi aeropuerto», «¿hay reembolso si cancelo?». Responde con tu guía; lo delicado te avisa. Precio piloto para los 3 primeros: 450 € de puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Concierge 3:** Para gestoras y fincas de bodas: un asistente que cubre la franja 22:00–08:00. Lo delicado te avisa. Precio piloto para los 3 primeros: 450 € de puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Simulador 1:** El PDF no se lee en el móvil. La calculadora muestra total, precio por invitado, calendario y checklist al instante. PDF directo del navegador. Precio piloto para los 3 primeros: 600 € de puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Simulador 2:** Elige fecha, invitados y extras → total y precio por invitado al momento. Calendario Gantt, checklist y PDF directo del navegador. Precio piloto para los 3 primeros: 600 € de puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Simulador 3:** Para wedding planners: la pareja llega a la visita con el precio claro. Cada finca con su simulador. El contacto llega a tu hoja. Precio piloto para los 3 primeros: 600 € de puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Rutas 1:** El ciclista pide ruta y recibe un papel fotocopiado. El widget da 4 perfiles curados, mapa, elevación, .gpx y alternativa para la Tramuntana. Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. Enlace en la bio.
- **Rutas 2:** El ciclista escanea el QR, descarga el .gpx y sale con la ruta en su Garmin. La alternativa para Tramuntana o lluvia la elige recepción. Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. Enlace en la bio.
- **Rutas 3:** Hoteles, alquileres y agroturismos: rutas curadas con .gpx, alternativa para Tramuntana o lluvia y estadísticas mensuales. Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. Enlace en la bio.

### 7.2 Carrusel 1 de cada producto — EN / DE

- **Concierge 1 — EN:** Your guest asks at 11 pm and no one answers. The WhatsApp Concierge uses your guide to reply 24/7 in 4 languages. What it doesn’t know, it passes on to you. Pilot for the first 3 clients: €450 setup + €60/month + VAT for 6 months; then €120/month + VAT. No lock-in. Link in bio.
- **Concierge 1 — DE:** Ihr Gast fragt um 23 Uhr, niemand antwortet. Der WhatsApp-Concierge nutzt Ihren Guide und antwortet rund um die Uhr in 4 Sprachen. Was er nicht weiß, leitet er an Sie weiter. Pilotpreis für die ersten 3 Kunden: 450 € Einrichtung + 60 €/Monat + MwSt. für 6 Monate; danach 120 €/Monat + MwSt. Keine Bindung. Link in der Bio.
- **Simulador 1 — EN:** A PDF doesn’t read well on a phone. The calculator shows the total, price per guest, calendar and checklist instantly. PDF straight from the browser. Pilot for the first 3 clients: €600 setup + €50/month + VAT for 6 months; then €100/month + VAT. No lock-in. Link in bio.
- **Simulador 1 — DE:** Ein PDF lässt sich auf dem Handy schlecht lesen. Der Rechner zeigt Gesamtpreis, Preis pro Gast, Kalender und Checkliste sofort. PDF direkt aus dem Browser. Pilotpreis für die ersten 3 Kunden: 600 € Einrichtung + 50 €/Monat + MwSt. für 6 Monate; danach 100 €/Monat + MwSt. Keine Bindung. Link in der Bio.
- **Rutas 1 — EN:** The cyclist asks for a route and gets a photocopied sheet. The widget gives 4 curated profiles, map, elevation, .gpx and a Tramuntana/rain alternative. Pilot for the first 3 clients: €75/month + VAT for 6 months; then €150/month + VAT. No setup fee, no lock-in. Link in bio.
- **Rutas 1 — DE:** Der Radfahrer fragt nach einer Route und bekommt eine Kopie. Das Widget liefert 4 kuratierte Profile, Karte, Höhenprofil, .gpx und eine Alternative bei Tramuntana oder Regen. Pilotpreis für die ersten 3 Kunden: 75 €/Monat + MwSt. für 6 Monate; danach 150 €/Monat + MwSt. Keine Einrichtungsgebühr, keine Bindung. Link in der Bio.

### 7.3 Reels — ES

- **Reel 3.1 Concierge:** La demo del chat, en directo. Preguntas «pan sin gluten» y «¿hay reembolso si cancelo?» → aviso al móvil del propietario. Bienvenida automática con QR. Precio piloto para los 3 primeros: 450 € de puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Reel 3.2 Concierge:** Gestoras y fincas de bodas: invitados que preguntan a medianoche. Lo delicado te avisa. En marcha en unas dos semanas. Precio piloto para los 3 primeros: 450 € de puesta en marcha + 60 €/mes + IVA durante 6 meses; después, 120 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Reel 3.3 Simulador:** Calculadora real: elige fecha, invitados y extras → total y precio por invitado al momento. Barra libre por invitado y hora. Calendario Gantt, checklist, PDF directo del navegador. Precio piloto para los 3 primeros: 600 € de puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Reel 3.4 Simulador:** Para wedding planners: la pareja llega a la visita con el precio claro. Cada finca con su simulador. El contacto llega a tu hoja. En marcha en unas dos semanas. Precio piloto para los 3 primeros: 600 € de puesta en marcha + 50 €/mes + IVA durante 6 meses; después, 100 €/mes + IVA. Sin permanencia. Enlace en la bio.
- **Reel 3.5 Rutas:** Widget: 4 botones, mapa, perfil y .gpx. La alternativa para Tramuntana o lluvia la elige recepción. Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. Enlace en la bio.
- **Reel 3.6 Rutas:** Hoteles, alquileres y agroturismos: widget + QR. 4 rutas curadas, alternativa para Tramuntana o lluvia, estadísticas mensuales. Precio piloto para los 3 primeros: 75 €/mes + IVA durante 6 meses; después, 150 €/mes + IVA. Sin puesta en marcha, sin permanencia. Enlace en la bio.

---

## NOTAS PARA JAUME (Bloque C)

- **Capturas de la demo:** ya están hechas en `plantillas/capturas/` (chat y aviso de Concierge, calculadora del Simulador, widget de Rutas). Si hace falta otra (Gantt, ruta alternativa, botones de perfil), se saca igual de la demo real.
- **Grabaciones de reels:** las hace Jaume con la pantalla del móvil u ordenador. Música de la biblioteca de Instagram/Facebook.
- **Imágenes de stock:** en Adobe Stock con estas descripciones. Nada de gente posando, ni marcas visibles, ni imágenes hechas con IA. Lo marcado [GRÁFICO] se dibuja, no se busca en stock.
- **Refs:** generar en `/herramientas/enlaces/` antes de publicar. Formato `E-[CANAL][PRODUCTO][NUM]`.
- **Idiomas:** ES por defecto. EN/DE si el público del canal es extranjero.
- **Programación:** Meta Business Suite (Instagram y Facebook).
