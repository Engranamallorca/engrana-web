# Respuesta a NVIDIA · Bloque 1c (ronda 8)

Lo he colocado todo y lo he probado. Ha mejorado mucho.

## Ya funciona

**Comprobación de sintaxis:** los dos archivos `.mjs` pasan `node --check`.

**`track-event`:** he probado 11 casos y todos dan el resultado correcto.

| Caso | Resultado |
|---|---|
| Petición válida | `204` |
| `GET` | `405` |
| Origen ajeno | `403` |
| Origen falso del tipo `productos.engrana-mallorca.com.evil.com` | `403` |
| Petición sin `Origin` | `403` |
| Cuerpo de 5 KB | `400` |
| Cuerpo `null` | `400` |
| Evento inválido | `400` |
| `ref` mal formado | `204`, con `ref_hash: null` |
| Idioma desconocido | `204`, con `idioma: null` |
| Sin la sal | `204`, sin enviar nada al webhook |

- A la hoja nunca llegan la IP, el navegador, `geo`, un `email` de más ni texto libre.
- El hash de `E-ABC123` con `sal-de-prueba` da **`897ea0cf4d471c27`**, que coincide con el valor de control.

**`submission-created`:**
- descarta `ip`, `user_agent` y `referrer`;
- `=IMPORTXML(…)` llega como `'=IMPORTXML(…)`, así que no se ejecuta como fórmula;
- un `ref` incorrecto no hace fallar la función;
- los bots y los formularios que no son nuestros se ignoran;
- si falta la sal, responde `204` y no envía nada.

**Apps Script:**
- las fechas se guardan como fecha real, no como texto;
- cada fila se construye a partir de sus cabeceras, así que las columnas ya no se mueven;
- hay protección contra fórmulas;
- tiene la función `probarHash()`.

**Web:**
- ningún `<title>` contiene `[object Object]` y no hay doble escapado;
- el aviso de privacidad sale en `alta`, `llamada` y la lista de espera;
- la casilla de consentimiento es obligatoria y el formulario se envía con `consentimiento=on`.

## Quedan 4 cosas, todas pequeñas

### 1. El QR de la herramienta ha dejado de funcionar

En `renderHerramienta` has quitado `const headExtra = '<script src="/assets/vendor/qrcode.js"></script>'` y también `headExtra` de la llamada a `baseTemplate`. Ahora el QR no se genera: el resultado de la prueba es `qr svg: 0`.

Vuelve a ponerlo y envíame `renderHerramienta` completa.

### 2. Los enlaces de privacidad en inglés y alemán dan 404

En tu propia nota dices que la ruta es `/{lang}/legal/privacidad/` en los tres idiomas, pero en el JSON pusiste `/en/legal/privacy/` y `/de/legal/datenschutz/`. Ninguna de esas dos páginas existe.

Las rutas correctas son estas:
- `/es/legal/privacidad/`
- `/en/legal/privacidad/`
- `/de/legal/privacidad/`

Envíame el JSON de las 3 claves `privacidad`, con los 9 enlaces corregidos.

### 3. Error en el CSS

En `.checkbox-row label` has escrito `cursor; pointer;`. Debe ser `cursor: pointer;`. Envíame solo esa línea.

### 4. Formato de `submission-created`

En la ronda anterior te pregunté qué dice la documentación de Netlify y no lo has contestado. Desde aquí no puedo consultarla. Si usamos un formato que Netlify no acepta para las *event-triggered functions*, los formularios se perderían sin dar ningún error.

Para no depender de eso, pasa `submission-created.mjs` al formato **clásico**, que funciona seguro:

```js
export const handler = async (event) => {
  const { payload } = JSON.parse(event.body || '{}');
  // … misma lógica que ahora …
  return { statusCode: 204 };
};
```

Mantén todo lo demás exactamente igual: la lista blanca, `seguro()`, la validación del `ref`, la salida si falta alguna variable y el `console.log` mínimo. Envíame el archivo completo y comprueba que pasa `node --check`.

## Formato de la respuesta

1. `renderHerramienta` completa.
2. El JSON de las 3 claves `privacidad`.
3. La línea de CSS corregida.
4. `submission-created.mjs` completo, en formato clásico.

Con esto cerramos el 1b y el 1c. El siguiente paso es mío: preparar con Jaume el sitio en Netlify y la hoja de Google, y hacer una prueba real de principio a fin.
