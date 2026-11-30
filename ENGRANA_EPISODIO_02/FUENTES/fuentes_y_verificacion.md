# Fuentes y verificación — Episodio 02

**La inteligencia artificial ya puede ver lo que tu empresa no ve.**
*De las cámaras que graban a los sistemas que interpretan lo que ocurre.*

## Afirmaciones del vídeo y en qué se apoyan

| Lo que dice el vídeo | Tipo | Fuente y matiz |
|---|---|---|
| La IA puede interpretar imágenes: identificar objetos, comparar patrones, detectar anomalías | Capacidad comercial disponible (visión artificial) | Documentación de Google Cloud (Visual Inspection AI, visión) y de Microsoft (soluciones de visión para fábricas, p. ej. detección de defectos en impulsores de bombas). |
| «Hitachi hizo una prueba de concepto con Google Cloud en una fábrica de Japón, para revisar las conexiones de los cables de sus cuadros de control» | **Prueba de concepto** (no implantación general) | Caso de cliente de Google Cloud: Hitachi, fábrica de Omika (Japón). Inspección visual de los *terminales crimpados* de los cables usados para montar cuadros de control, con Visual Inspection AI ejecutado en un ordenador industrial *edge*. La página habla de PoC y de una prueba en seco. |
| «Entrenaron el modelo con unas cien imágenes de muestra» | Dato de la fuente | Mismo caso: «Approximately 100 images were used as samples», de unas 500–600 imágenes tomadas; el modelo se creó en aproximadamente un día. |
| La inspección humana sigue siendo fundamental | Contexto del propio caso | El caso de Hitachi mantiene una inspección visual manual en fases posteriores; por eso se tolera cierta tasa de falsos avisos. |
| «Fabricantes como LG ya utilizan la inspección visual con IA en sus líneas de producción» | **En producción** | Caso de cliente de Google Cloud: LG Electronics usa MAVIN-Cloud como plataforma estándar de inspección de calidad en sus centros de fabricación de todo el mundo. |
| Ejemplos de almacén (mercancía, embalaje dañado, palé fuera de zona) | **Aplicaciones posibles** (ilustrativas) | Se indica en pantalla «Aplicaciones posibles · dependen del sistema, el entrenamiento y la integración». No se afirma que una cámara genérica lo haga sin configuración. |
| Flujo cámara → alerta → incidencia → revisión humana | Arquitectura posible | Ejemplo ilustrativo de integración con sistemas de gestión. La ficha «INC-0127» es inventada a efectos de demostración. |
| Los sistemas se equivocan: luz, ángulos, calidad de imagen y datos de entrenamiento influyen | Limitación documentada | El caso de Hitachi recoge un 13 % de falsos avisos en la PoC y explica que dependen de los datos usados. Validar, medir fiabilidad y mantener supervisión humana es la práctica recomendada. |

**Cifras:** el vídeo solo menciona una cifra («unas cien imágenes»), tomada literalmente de la fuente. Las etiquetas de detección, los nombres de cámara, horas y números de incidencia son elementos gráficos ilustrativos.

**Imágenes:** todo el metraje es de archivo (Adobe Stock) salvo dos planos generados con Runway (caja dañada en estantería y pieza con defecto en línea). Las secuencias del caso Hitachi son una **recreación** y así se indica en pantalla; no es material de Hitachi ni de LG.

## Enlaces

- Google Cloud — Caso Hitachi: https://cloud.google.com/customers/hitachi
- Google Cloud — Caso LG Electronics: https://cloud.google.com/customers/lgelectronics
- Microsoft — Intelligent factories (Microsoft Learn): https://learn.microsoft.com/en-us/industry/manufacturing/enable-intelligent-factories *(no se pudo abrir desde el entorno de producción; citado como referencia indicada por Engrana)*
- Microsoft Tech Community — Desarrollo y despliegue de soluciones de visión artificial (detección de defectos en fabricación): https://techcommunity.microsoft.com/blog/iotblog/simplify-and-accelerate-development-and-deployment-of-computer-vision-solutions-/3546418
- TechRadar — Lanzamiento de Google Cloud Visual Inspection AI: https://www.techradar.com/news/new-google-cloud-tool-could-help-businesses-leverage-ai

## Pendiente de comprobar antes de citar en detalle

- Estado actual del producto Visual Inspection AI de Google Cloud (no se encontró aviso de retirada, pero tampoco se pudo leer su página de producto actual). El vídeo no afirma que siga comercializándose: solo describe el caso de Hitachi.
