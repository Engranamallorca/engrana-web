# Grabaciones reales que faltan (para sustituir el material de archivo)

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
