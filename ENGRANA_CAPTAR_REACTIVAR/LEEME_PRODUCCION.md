# ENGRANA · Captar y reactivar clientes — anuncio (diciembre de 2026)

## Entregables

| Carpeta | Contenido |
|---|---|
| `VIDEO_FINAL/` | `ENGRANA_Captar_Reactivar_vertical_1080x1920.mp4` (principal) y `ENGRANA_Captar_Reactivar_horizontal_1920x1080.mp4`: H.264, 30 fps, AAC 320 kb/s, −14 LUFS. Incluye versiones `_ligero` (≈ 8 Mb/s) para subir a redes. |
| `AUDIO/` | `locucion_original_jaime_elevenlabs.mp3` (toma original), `locucion_editada_48k.wav` (editada), `mezcla_final_48k.wav`, `stems/` (A1 locución, A2 música con ducking, A3 diseño sonoro), `guion_locucion.txt` |
| `SUBTITULOS/` | `ENGRANA_Captar_Reactivar_es-ES.srt` (31 bloques, 2 líneas como máximo) y tiempos por palabra (`words_timing.json`) |
| `PORTADAS/` | Portada vertical y horizontal con el titular principal, y una `_alternativa` de cada una con el titular alternativo |
| `MOTION_GRAPHICS/` | `capa_rotulos_{v,h}.mov` (ProRes 4444 con alfa: interfaces, rótulos y subtítulos), `_base_sin_rotulos_{v,h}.mp4` (imagen sin rótulos), interfaz HTML (`ui/`), logotipos originales y seguimiento de pantallas (`tracks/`) |
| `PROYECTO_EDITABLE/` | Secuencias XML para Premiere Pro (vertical y horizontal) y todo el código que genera el anuncio (`codigo/`) |
| `PUBLICACIONES/` | Textos para Instagram, LinkedIn y Facebook, y titulares de portada (principal y alternativo) |
| `VIDEO_CLIPS/4K/` | Metraje de Adobe Stock con licencia. No se sube al repositorio. |

### Abrir en Premiere Pro
1. Ve a Archivo > Importar y elige `PROYECTO_EDITABLE/ENGRANA_Captar_Reactivar_vertical_PremierePro.xml` (o la horizontal).
2. Si Premiere pide vincular medios, señala la carpeta `ENGRANA_CAPTAR_REACTIVAR`.
3. Pistas de la secuencia:

   | Pista | Contenido |
   |---|---|
   | V1 | Metraje original con sus puntos de entrada (desactivado; sirve de referencia para re-montar) |
   | V2 | Imagen compuesta sin rótulos, cortada por planos |
   | V3 | Capa ProRes con alfa de rótulos y subtítulos |
   | A1–A3 | Stems de audio |

Los textos de la interfaz se cambian en `MOTION_GRAPHICS/ui/ui.html`. Después se vuelve a ejecutar `render.py capture` y `render.py compose v|h`.

## Cómo se ha hecho
- **Locución:**
  - Generada en ElevenLabs con la voz de biblioteca **«James – Tu Locutor Online»** (masculina, español de España).
  - La voz clonada de Jaume Castellá no está disponible en el plan actual (pago por uso). Usar una voz de biblioteca masculina fue decisión del usuario.
  - Edición propia: tempo ×1,10 con formantes preservados, pausas ajustadas y pausas dramáticas mantenidas. La duración pasó de 71,9 s a 63,3 s.
- **Imagen:**
  - Metraje real de Adobe Stock (licencias gratuitas del plan).
  - Las interfaces se insertan en las pantallas verdes con seguimiento de las cuatro esquinas, perspectiva y recorte por croma, así que las manos y cabezas quedan delante.
  - Grafismos propios en HTML/CSS con Manrope, sin generar con IA ni logotipos ni textos.
- **Logotipo:** archivo original limpio de Engrana, sin redibujar. Solo aparece en el cierre.
- **Música:**
  - Adobe Stock 511567171 «Ambient Minimal Corporate» como base y 526738101 «Aura Pulses» como capa de pulso (ambas con licencia).
  - Ducking por palabras, con la voz unos 12 dB por encima de la música.
  - La subida de la pista coincide con «En Engrana».
- **Diseño sonoro:** sintetizado (golpes, transiciones, notificación, clics). No es material de terceros.

### Metraje (Adobe Stock)
| ID | Uso |
|---|---|
| 2061531689 | Monitor con marcadores, sin personas: abre el anuncio (gancho) y vuelve en «están dentro de tu propia base de datos» |
| 692892068 | Archivadores apilados («con el tiempo…») |
| 942128864 | Mujer pensativa («olvidados en una base de datos») |
| 480976950 | Portátil con pantalla verde («En Engrana…») |
| 391423777 | Clic de ratón (revisión humana) |
| 484631392 | Hombre sonriendo ante el portátil (respuesta positiva) |

## Datos de demostración
Todos los nombres de las interfaces son **ficticios**:
- Empresas: Metalúrgica Orvalle, Hidrotec Brumal, etc.
- Contactos: Marta, Jordi, Laura (comercial).

No aparecen correos, teléfonos, conversaciones reales ni empresas reales. El anuncio no muestra cifras de clientes recuperados, tasas de conversión ni resultados económicos. No se presenta como un envío masivo: el comercial revisa y decide cada mensaje.

## Consumo de créditos
| Servicio | Consumo |
|---|---|
| ElevenLabs | 1.115 créditos (una sola toma de locución y su transcripción para los tiempos) |
| Adobe Stock | 8 clips de vídeo con licencia gratuita del plan. La música ya estaba licenciada en el episodio 02. |
| Runway y generación de imagen o vídeo con IA | 0 |

## Control de calidad (5 de diciembre de 2026)
- **Duración:** 66,5 s en los dos formatos, por debajo del máximo de 70 s.
- **Formato del vídeo:** H.264 a 30 fps, en 1080×1920 y 1920×1080.
- **Audio:** AAC a 320 kb/s en el máster y a 192 kb/s en la versión ligera.
- **Sonoridad medida en el archivo final:** −14,0 LUFS integrados, pico −1,4 dBFS.
- **Tamaño de los archivos:**

  | Archivo | Tamaño |
  |---|---|
  | Máster vertical | 563 MB (crf 14) |
  | Máster horizontal | 555 MB (crf 14) |
  | Versión ligera (cada formato) | 68 MB |

- **Revisión visual:** 16 fotogramas por formato, del gancho al cierre:
  - Los subtítulos ocupan dos líneas como máximo y llevan las palabras clave en dorado.
  - Las interfaces se integran en las pantallas, con las personas delante.
  - El logotipo solo aparece en el cierre.
- **Datos:** todos los nombres son ficticios y no hay cifras de resultados.
- **Secuencias de Premiere:** los XML están bien formados. No se han podido abrir en Premiere desde este entorno.

### Cambios tras la revisión del cliente (5 de diciembre de 2026)
- Se han quitado los planos del hombre ante la pantalla verde (Adobe Stock 593707321 y 537122279), porque se notaba el montaje y la imagen se movía demasiado.
- En su lugar va el plano estable del monitor sin personas (2061531689), al principio y al final.
- La causa del temblor estaba en el código: el encuadre seguía el centro de la pantalla fotograma a fotograma. Ahora todos los planos con pantalla usan un encuadre fijo.
