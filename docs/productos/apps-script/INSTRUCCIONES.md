# Instalación del Apps Script — Engrana Productos

## 1. Crear la hoja de cálculo
1. En Google Drive: **Nueva → Hoja de cálculo de Google**.
2. Nómbrala **Engrana-Productos-Tracking**.
3. Copia el **ID de la hoja** de la URL (`https://docs.google.com/spreadsheets/d/<ID_AQUI>/edit`).

## 2. Abrir el editor de Apps Script
1. En la hoja: **Extensiones → Apps Script**.
2. Borra el `Código.gs` por defecto y pega el contenido de `Codigo.gs`.
3. Archivo → Guardar (Ctrl+S). Proyecto: **Engrana-Productos-Tracking**.

## 3. Propiedades del script
1. En el editor: **Configuración (⚙) → Propiedades del script → Añadir propiedad**.
2. Añade tres propiedades:
   - `TOKEN`: una cadena aleatoria de 40+ caracteres. Sin terminal: usa tu gestor de contraseñas para generar una "frase de paso" larga, o escribe 5 palabras aleatorias seguidas (ej. `correct-horse-battery-staple-engrana-2026`).
   - `REF_SALT`: otra cadena aleatoria de 30+ caracteres (la misma regla). **Esta sal se usa como texto plano en Node y en Apps Script**.
   - `SHEET_ID`: el ID de la hoja del paso 1.

## 4. Desplegar como aplicación web
1. **Desplegar → Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Configuración:
   - Ejecutar como: **Yo** (tu cuenta de Google).
   - Quién tiene acceso: **Cualquier usuario**.
4. **Desplegar**.
5. Copia la **URL** que termina en `/exec`. Esa es `PRODUCTOS_WEBHOOK_URL`.

## 5. Variables de entorno en Netlify (sitio `productos`)
En Netlify → Site settings → Environment variables:
```
PRODUCTOS_WEBHOOK_URL   = <URL /exec del paso 4>
PRODUCTOS_WEBHOOK_TOKEN = <el TOKEN del paso 3>
PRODUCTOS_REF_SALT      = <el REF_SALT del paso 3 (texto plano)>
```

## 6. Crear disparador diario de purga
1. En el editor de Apps Script: **Reloj (⏰) → Añadir activador**.
2. Función: `purgar`.
3. Tipo: **Basado en tiempo → Temporizador diurno → Cada día 03:00-04:00**.
4. Guardar.

## 7. Hoja "Seguimiento" (para la herramienta de enlaces)
1. En la hoja de cálculo: hoja nueva → nombre **Seguimiento**.
2. Cabeceras en fila 1:
   `fecha | nombre | producto | idioma | ref | url | ref_hash`
3. Cuando copies filas con el botón «Copiar fila» de la web, pégalas aquí (Datos → Dividir texto en columnas → `;`).
4. En el menú **Engrana Productos → Calcular hashes de Seguimiento** rellena `ref_hash`.

## 8. Prueba rápida con curl
```bash
curl -X POST "https://TU_SITIO.netlify.app/.netlify/functions/track-event" \
  -H "Content-Type: application/json" \
  -H "Origin: https://productos.engrana-mallorca.com" \
  -d '{"evento":"page_view","producto":"concierge","idioma":"es","ref":"E-ABC123","detalle":""}'
# Debe devolver 204 sin cuerpo.
```
Revisa la hoja **Eventos**: debe aparecer una fila nueva con `fecha` como fecha real (no texto).

## 9. Verificación del hash (Node ↔ Apps Script)

**Sal:** `sal-de-prueba`
**Ref:** `E-ABC123`
**Hash esperado (16 hex lowercase):** `897ea0cf4d471c27`

**Node (track-event.mjs):**
```js
const crypto = require('crypto');
crypto.createHmac('sha256', 'sal-de-prueba').update('E-ABC123').digest('hex').slice(0, 16)
// → "897ea0cf4d471c27"
```

**Apps Script (calcularHash):**
```js
Utilities.computeHmacSha256Signature('E-ABC123', 'sal-de-prueba')
  .map(b => ((b+256)%256).toString(16).padStart(2,'0')).join('').slice(0,16)
// → "897ea0cf4d471c27"
```

**Deben coincidir exactamente.** En el menú **Engrana Productos → Probar hash…** verás un alert con el resultado.

## 10. Checklist final antes de producción

- [ ] `PRODUCTOS_WEBHOOK_URL`, `PRODUCTOS_WEBHOOK_TOKEN`, `PRODUCTOS_REF_SALT` en Netlify.
- [ ] Apps Script desplegado con acceso "Cualquier usuario".
- [ ] Disparador diario de `purgar` creado.
- [ ] Hoja `Seguimiento` con cabeceras correctas.
- [ ] `curl` de prueba devuelve 204 y escribe en **Eventos** (columna `fecha` es Date).
- [ ] Formulario de alta envía a **Altas** con `ref_hash`.
- [ ] Hash de Node coincide con hash de Apps Script (prueba manual con `probarHash`).
- [ ] No hay `console.log` de datos personales en funciones Netlify.
