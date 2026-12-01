# Rediseño integral de Engrana · informe de entrega (1 de diciembre de 2026)

Rama: `claude/engrana-ia-video-production-7qozc0`. **No se ha publicado en producción.** Producción sigue sirviendo la web anterior (despliegue `6b00a4dfbb927938de6d9301`).

## 1. Qué ha cambiado
- Arquitectura: de HTML suelto en la raíz a un **generador estático sin dependencias** (`web/build.mjs`) que produce `dist/`. Contenidos separados por idioma en `web/content/`.
- Identidad: verde profundo `#082820`/`#103D33`, crema `#F5F3EC`, oro `#E5A52F` solo en acentos; Manrope + cursiva editorial Newsreader (fuentes autoalojadas); secciones claras y oscuras alternas; logotipo **original** (PNG/WebP a partir de los archivos limpios, sin redibujar). El logo SVG redibujado de la web anterior ya no se usa.
- Idiomas: ES/EN/DE completos con slugs traducidos, selector a página equivalente, hreflang + x-default, sitemap multilingüe, OG por idioma.
- Navegación: Inicio, Soluciones (megamenú con las 5), Proyectos, Lo que está cambiando, Sobre Engrana, Contacto + CTA «Diagnóstico gratuito».

## 2. Qué se ha creado (67 páginas: 22 por idioma + 404)
Portada con los 10 bloques pedidos · Soluciones + 5 páginas de servicio (problema, hoy/con Engrana, por qué, cómo, beneficios, ejemplo, herramientas, FAQ, relacionados) · Proyectos + INOX-BRICO, Gaspar Picó SL, Taxi 25 Muro con estado por funcionalidad (en uso / en desarrollo / previsto) · Lo que está cambiando + episodios 01 y 02 (vídeo propio, fuentes, notas, transcripción traducida) · Sobre Engrana · Blog + artículo · Diagnóstico interactivo · Contacto · Gracias · Privacidad y cookies · 404 por idioma.

## 3. Qué está terminado y probado
- **Diagnóstico**: 12 preguntas progresivas con barra de progreso, atrás/adelante (conserva respuestas), informe visual antes de pedir datos (rango de horas/semana y año, coste editable, áreas, madurez, prioridades, integraciones según herramientas), supuestos editables con recálculo al momento, fórmula visible, tope de prudencia del 35 % de horas de oficina, aviso de que no es una promesa de ahorro, guardar como PDF, solicitud del informe completo. Sin IA simulada: todo es cálculo local. 12 pruebas unitarias + prueba de punta a punta con Playwright.
- **Formularios**: validación localizada, honeypot, revalidación en servidor (`submission-created.js`, 4 pruebas nuevas), envío AJAX comprobado contra un servidor local (llega `form-name=diagnostico`, `tipo`, `idioma`, `informe`).
- **Calidad**: 62 páginas rastreadas sin errores de consola, sin enlaces internos rotos, un solo h1, todas las imágenes con alt, hreflang válidos, sin desbordamiento horizontal a 375 px.
- **Lighthouse (móvil, servidor local sin compresión)**: rendimiento 96–98, accesibilidad 100, buenas prácticas 100, SEO 100. CLS 0–0,004. LCP 2,3–2,6 s sin compresión; en Netlify (Brotli + HTTP/2) debería quedar por debajo de 2,5 s, pero no lo he medido en producción.
- Pruebas totales del repositorio: **43/43**.

## 4. Conexiones verificadas y no verificadas
| Conexión | Estado |
|---|---|
| Envío del formulario al endpoint de Netlify | Verificado en local (petición correcta). **No** verificado contra Netlify real: necesita un despliegue de vista previa. |
| Aviso por correo a info@engrana-mallorca.com | **No verificable** con las herramientas disponibles: revisar en Netlify → Forms → `diagnostico` → notificaciones. |
| Etiqueta de Google Ads tras aceptar cookies | Código revisado; no probado contra Google. |
| Diagnóstico anterior (`/diagnostico/`) y su webhook | Conservado sin cambios; sus 27 pruebas siguen pasando. |

## 5. Problemas pendientes
- Privacidad: titular, NIF, domicilio, proveedor de correo y plazo de conservación están marcados **PENDIENTE** (no se han inventado). Es un bloqueo legal para publicar.
- Material visual provisional de archivo licenciado: ver `GRABACIONES.md`. No hay retrato del fundador (se usa un monograma).
- Algunas meta descripciones en alemán superan ligeramente 160 caracteres (Google las recorta; no es un error).
- Las URLs `.html` antiguas de imágenes no listadas podrían dar 404 si estaban enlazadas desde fuera.
- El vídeo de los episodios se sirve en 720p desde Netlify (13–15 MB); si crece la serie, conviene un alojamiento de vídeo.

## 6. Intervenciones humanas necesarias
1. Completar los datos legales de `web/content/legal.mjs`.
2. Revisar textos (sobre todo EN/DE) y la historia de «Sobre Engrana».
3. Abrir un despliegue de vista previa de la rama, enviar un formulario real de contacto y otro de informe, y confirmar que llegan al correo.
4. Decidir si `/diagnostico/` (versión anterior) se redirige a la nueva.
5. Grabar el material de `GRABACIONES.md`.

## 7. Qué falta para publicar
Puntos 1 y 3 anteriores. Después: fusionar la rama en `main`; Netlify construirá con `netlify.toml` (`node web/build.mjs` → `dist`). Vuelta atrás en un clic al despliegue `6b00a4dfbb927938de6d9301` (ver `web/README.md`).
