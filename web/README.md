# Engrana · web v6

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

## Estructura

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

### Tareas habituales

- **Cambiar un texto**: edítalo en `web/content/*.mjs` (cada bloque tiene `es`, `en`, `de`). En los titulares, `*palabra*` sale en cursiva dorada/verde.
- **Añadir un artículo**: añade la ruta en `ROUTES` (site.mjs) con su slug en los 3 idiomas y el artículo en `posts.mjs`.
- **Añadir un episodio**: vídeo en `web/assets/video/`, portada en `web/assets/img/` (vía `media.py` o a mano con los 3 formatos y anchos del manifiesto), ruta en `ROUTES` y entrada en `episodes.mjs`.
- **Añadir un proyecto**: ruta + entrada en `projects.mjs`. Marca cada funcionalidad como `live`, `dev` o `planned`. No pongas métricas que no se puedan demostrar.
- **Sustituir una imagen de archivo por una propia**: genera los anchos con `media.py` (o con cualquier herramienta) con el mismo nombre y cambia `kind` a `real` en `media.json`.

## Idiomas y SEO

- URLs `/es/`, `/en/`, `/de/` con slugs traducidos. El selector `ES | EN | DE` lleva a la **página equivalente**.
- Cada página tiene canonical, `hreflang` (es, en, de y `x-default` → español), Open Graph con `og:locale` y alternativas, y JSON-LD: `ProfessionalService` (solo localidad Muro, sin calle inventada), `BreadcrumbList`, `Service` + `FAQPage` en soluciones, `VideoObject` en episodios, `BlogPosting`, `ContactPage`, `AboutPage`.
- `sitemap.xml` con alternativas `xhtml:link` por idioma.
- `/` redirige a `/en/` o `/de/` según el idioma del navegador y, si no, a `/es/` (301).
- Todas las URLs antiguas redirigen con 301 a su equivalente (`_redirects` generado en `build.mjs`, función `redirects()`).

## Formularios

Todos los formularios de la web nueva usan **el mismo formulario de Netlify, `diagnostico`** (el que ya recibía mensajes en la web anterior), con estos campos: `nombre, empresa, correo, telefono, sector, mensaje, privacidad, servicio, pagina-origen, idioma, tipo, informe` + honeypot `empresa-web`.

- `tipo=contacto` → página de contacto (envío normal y página de gracias por idioma).
- `tipo=informe-diagnostico` → solicitud del informe desde el diagnóstico (envío AJAX); `informe` lleva el resumen del cálculo, las respuestas y los supuestos, para que una persona lo revise.
- Validación en el navegador (mensajes en 3 idiomas) y **revalidación en servidor** en `netlify/functions/submission-created.js` (`validarContacto`). Netlify Forms aplica además su filtro antispam y el honeypot.
- Si se define `CONTACTO_WEBHOOK_URL` en Netlify, los envíos válidos se reenvían también allí (sin claves en el navegador).
- **Verificación pendiente (humana)**: en Netlify → Forms → `diagnostico` → *Form notifications*, comprobar que el aviso por correo va a `info@engrana-mallorca.com`, y hacer un envío real desde la vista previa del despliegue. La API disponible no permite leer esa configuración.

La herramienta de diagnóstico **anterior** (`/diagnostico/`, formulario `diagnostico-automatizacion` con reenvío a Google Apps Script) se conserva intacta y se sigue publicando, porque puede estar enlazada desde campañas. Cuando la nueva esté validada, se puede redirigir `/diagnostico/` → `/es/diagnostico/` añadiendo una línea forzada (`301!`) en `redirects()`.

## Cookies y medición

Sin consentimiento no se carga nada de Google. Al pulsar «Aceptar» se carga la etiqueta `AW-18540834573` (y GA4 si se rellena `SITE.ga4`). La elección se guarda en `localStorage` (`cookies-engrana`, la misma clave que la web anterior) y se puede cambiar desde «Configurar cookies» en el pie. Eventos: `generate_lead`, `contact_email_click`, `diagnostic_complete`.

## Medios

- **Fotografías reales**: Muro (aérea y vista), almacén de fertilizantes (contexto sectorial), tarjetas de ideas.
- **Capturas reales anonimizadas**: INOX-BRICO (pipeline, panel «Hoy»), Taxi 25 Muro (acceso, administración).
- **Material propio**: portadas y vídeos de los episodios 01 y 02.
- **Archivo licenciado (provisional)**: los fotogramas `st-*` y el vídeo de portada proceden de clips documentales de Adobe Stock licenciados (sin personas generadas por IA). Se usan dentro de la web, no se redistribuyen sueltos. Sustitúyelos por grabación propia (ver `docs/web-v6/GRABACIONES.md`).
- Vídeo de portada: `portada-escritorio.mp4` (1600×900, 3,1 MB, 18,8 s) y `portada-movil.mp4` (720×1280, 1,9 MB), sin audio, con póster AVIF/WebP/JPG; no se reproduce con *reduced motion* ni con ahorro de datos, y tiene botón de pausa.
- `web/tools/media.py` reconstruye todo desde las carpetas originales (`ENGRANA_EPISODIO_0X`, clips de Stock fuera del repositorio).

## Plan de vuelta atrás

1. La web anterior sigue entera en la raíz del repositorio (no se ha borrado ningún archivo) y en el historial de Git.
2. Despliegue de producción anterior a este cambio en Netlify: **`6b00a4dfbb927938de6d9301`**. Para volver en un minuto: Netlify → Deploys → ese despliegue → *Publish deploy*.
3. Para volver por código: borrar `netlify.toml` (Netlify vuelve a publicar la raíz tal como estaba).
