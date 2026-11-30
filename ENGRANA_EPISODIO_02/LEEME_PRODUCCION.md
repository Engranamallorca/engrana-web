# ENGRANA | LO QUE ESTÁ CAMBIANDO — Episodio 02

**La inteligencia artificial ya puede ver lo que tu empresa no ve.**
*De las cámaras que graban a los sistemas que interpretan lo que ocurre.*

Duración: **2:26** (146,5 s) · Vertical 1080×1920 y horizontal 1920×1080 · 30 fps · −14 LUFS

## Decisiones de producción

- **Voz:** la locución iba a ser con la voz clonada *Jaume Castellá*, pero ElevenLabs la rechazó: la cuenta había pasado a pago por uso y ese plan no permite voces clonadas. Por indicación de Jaume, narra una voz femenina de la biblioteca de ElevenLabs: **Francesca Dari – Warm & Natural** (castellano peninsular, orientada a documental). Se generó en una sola toma (2.153 créditos) y se transcribió para verificarla: 334 de 334 palabras coinciden con el guion. Luego se acortaron ligeramente las pausas largas y se aceleró un 5 % con *rubberband* (el tono se mantiene) para acercarla a 2:20.
- **Runway:** se generaron **2 clips** con Kling 3.0 Pro a través de Runway Dev (85 créditos cada uno, 170 de 220): la caja dañada en estantería y la pieza con defecto en la línea de inspección. Eran los dos planos que Adobe Stock no tenía. Quedan 50 créditos.
- **Metraje:** 15 clips de Adobe Stock en 4K, del catálogo gratuito con licencia.
- **Grafismo:** motor propio (Python + Skia + OpenCV + FFmpeg), igual que en el Ep. 01. Los recuadros de detección siguen a los objetos a través del movimiento de cámara (seguimiento por fotogramas clave).
- **Honestidad editorial:** el caso Hitachi se presenta como *prueba de concepto*, con el rótulo «Recreación con imágenes de archivo. No es material de Hitachi». El de LG se presenta como *en producción*. Los ejemplos de almacén llevan el rótulo «Aplicaciones posibles · dependen del sistema, el entrenamiento y la integración». Ver `FUENTES/`.

## Carpetas

| Carpeta | Contenido |
|---|---|
| `VIDEO_FINAL/` | Másteres vertical y horizontal + versiones ligeras para redes (`REDES/`) |
| `AUDIO/` | Locución original de ElevenLabs, locución editada, guion, mezcla final, `stems/`, `musica/`, `ambientes/` |
| `VIDEO_CLIPS/` | `4K/` (Adobe Stock) y `RUNWAY/` (clips generados) |
| `MOTION_GRAPHICS/` | Capas de grafismo con alfa (vertical y horizontal), escenas de grafismo, logotipo, fuentes |
| `SUBTITULOS/` | SRT castellano y tiempos por palabra (original y editado) |
| `PROYECTO_EDITABLE/` | XML de Premiere Pro (vertical y horizontal) + código completo |
| `PORTADAS/` | 9:16, 4:5 y 16:9 |
| `PUBLICACIONES/` | Instagram, LinkedIn, Facebook y YouTube |
| `FUENTES/` | Fuentes consultadas y matriz de verificación |
| `IMAGENES/` | Hojas de control de calidad |

## Premiere Pro

Archivo → Importar → `PROYECTO_EDITABLE/ENGRANA_EP02_horizontal_PremierePro.xml` (o el vertical). Vincula los medios apuntando a esta carpeta.
Pistas: V1 metraje original · V2 capa de grafismo con alfa · A1 voz · A2 música · A3 diseño sonoro y ambientes. Los subtítulos se importan desde el SRT.

## Licencias

Los clips y la música de Adobe Stock tienen licencia para usarse dentro de esta obra, **no para redistribuirse sueltos**: no subas `VIDEO_CLIPS/`, `AUDIO/musica/` ni `AUDIO/ambientes/` a sitios públicos.
