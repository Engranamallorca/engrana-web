# CORRECCIONES — BLOQUE A + 2 ARREGLOS EN LA WEB DE PRODUCTOS

Dos partes:
- **Parte 1:** correcciones del bloque A de la campaña.
- **Parte 2:** dos cambios pequeños en la web de productos (`productos/`).

Entrega primero la parte 2 (código), después las filas corregidas del bloque A y luego sigue con el bloque E. Termina cada entrega con «fin».

---

## PARTE 1 — CORRECCIONES AL BLOQUE A

La estructura y los perfiles están bien. Corrige esto y reenvía SOLO las filas o frases cambiadas, indicando dónde van (tabla, perfil, fila).

1. **Cifras inventadas** (prohibidas por la regla 2). Quítalas o márcalas [VERIFICAR]:
   - Rutas: «El 60 % pide recomendación» (aparece dos veces). No existe ese dato.
   - Concierge: «probamos 200 preguntas reales».
   - Simulador: «probamos con 20 presupuestos reales».
   - Plazos que no están en el producto: «activamos en 5–10 días» (concierge y simulador), «Make/n8n a tu CRM en 10 min» y «5 min de puesta en marcha» (rutas). Quítalos o márcalos [VERIFICAR: plazo].

2. **Promesas que el producto no cumple:**
   - Rutas: «el widget actualiza la ruta alternativa por tramuntana/lluvia automáticamente». FALSO: la alternativa la ELIGE RECEPCIÓN (así lo dice la web). Corrígelo en todas las filas.
   - Rutas: «la ruta pasa por pueblos con cobertura». Quítalo.
   - Concierge, «¿Y si cierras?»: «el código y los datos son tuyos, te entregamos todo» y «tu asistente sigue funcionando si Engrana deja de operar». No está decidido ni es seguro. Sustitúyelo por: «Engrana es Jaume, de Muro. Sin permanencia: puedes darte de baja con 30 días de aviso. [VERIFICAR con Jaume: qué se entrega al cliente si se da de baja]».
   - Concierge: no prometas reservas. El concierge contesta dudas de huéspedes que YA han reservado; no vende habitaciones.
     - Quita «una reserva recuperada al mes lo paga» y «una reserva de 300 € recuperada = 5 meses de cuota».
     - Argumento de precio honesto, sin cifras: lo que cuesta tener a alguien pendiente del móvil por la noche, o una mala reseña por no contestar a tiempo.
   - Simulador: «50 €/mes = 1 boda al año» no tiene sentido. Usa: «Si te ayuda a cerrar una sola boda más al año, se paga de sobra.»

3. **Las escenas son ILUSTRATIVAS, no casos reales.** En «NOTAS PARA JAUME» pone «Son situaciones reales, no inventadas»: es falso y hay que quitarlo. En las piezas nunca se presentan como algo que le haya pasado a un cliente.
   - **Concierge:** la escena se contradice. Si el asistente SABE la respuesta (la panadería), no hay aviso de «Se lo pasé a María». Elige una de dos:
     - (a) responde él y el propietario ve la conversación por la mañana;
     - (b) el huésped pregunta algo delicado (por ejemplo, cambiar la hora de salida) y el asistente le dice que se lo pasa a la persona encargada.

     Mejor (a) como escena principal y (b) como segunda escena.
   - **Simulador:** la demo NO tiene «ceremonia civil» ni «menú premium», y las cifras no salen. NO pongas cifras en la escena: basta con «ve el total y el precio por invitado al momento». Además, el cálculo de la barra libre cambia (parte 2).
   - **Rutas:** los datos de la ruta «Épico» (92 km, 872 m) son correctos.
     - La demo no marca ninguna «parada en el café de Lluc»: di que la ruta pasa por Lluc, sin parada marcada.
     - El QR lo escanea el HUÉSPED con su móvil; recepción usa el widget. Ajusta quién hace qué.

4. **Tramuntana** se escribe así en todos los idiomas, también en alemán (no «Tramontana»).

5. **Competencia:** no hables mal de otros productos ni afirmes lo que no hacen.
   - Komoot y Strava sí exportan .gpx. Reformula: «Komoot es para el ciclista que ya sabe lo que quiere. Esto es para el que pregunta en recepción: rutas elegidas por tu hotel, con la alternativa para días de viento o lluvia.»
   - Igual con Booking y WhatsApp Business: «WhatsApp Business tiene respuestas automáticas fijas; no contesta preguntas concretas como “¿farmacia de guardia?”.»

6. **Otras:**
   - Concierge, gestoras: «un asistente por vivienda o uno central con variables» → [VERIFICAR con Jaume].
   - Simulador: «el PDF no se lee en móvil» exagera. Mejor: «un PDF de 6 páginas en el móvil se lee mal y no deja cambiar nada».
   - Piloto: el permiso para contarlo como caso real es SOLO si el cliente quiere («si te parece bien»), no una condición. Y se escribe «anonimizado», no «anonymizado».
   - EN: en las escenas usa «they» para el ciclista, no «he».

---

## PARTE 2 — WEB DE PRODUCTOS (`productos/`)

### 2.1 Simulador de boda: la barra libre se cobra por invitado y hora

Hoy la demo calcula `barraLibreHora × horas`, así que 4 horas con 120 invitados salen 60 € en total. Quien lleve una finca de bodas lo nota al instante y pierde la confianza en la demo.

- **`src/assets/js/main.js`**, en el cálculo del simulador (línea ~143): el importe de la barra debe ser `precio × invitados × horas`. En el desglose, la etiqueta debe mostrar invitados y horas (por ejemplo, «Barra libre (120 × 4 h)»).
- **`src/content/productos.json`**, demo del simulador:
  - renombra `preciosBase.barraLibreHora` a `barraLibrePorInvitadoHora`, con valor de ejemplo `8`, y actualiza el JS en consecuencia;
  - los textos `textosUI.*.barraHoras` siguen siendo las horas («Horas de barra libre» / «Open bar hours» / «Open-Bar-Stunden»). No hace falta cambiarlos.
- Sigue saliendo el aviso de «precios de ejemplo» de la finca ficticia.
- Entrega la función de cálculo completa y el bloque JSON cambiado.

### 2.2 Alemán con «Sie» y comillas tipográficas

He revisado las 192 frases en alemán de la web de productos. Solo una tutea:

- `productos.json → productos[0].problema.de` (concierge). Hoy dice:
  > Dein Gast schreibt um 23 Uhr auf Deutsch: «Wo gibt's glutenfreies Brot?», «Taxi zum Flughafen um 5», «Fahrradroute für Kinder?». Du schläfst. Rezeption geschlossen. Morgen das Gleiche.

  Pásala a «Sie», con comillas alemanas „…“ y apóstrofo ’ («gibt’s»).

Aprovecha para cambiar, en `productos.json → productos[1].problema.en` (simulador), «and ghost you» por «and stop replying», igual que en la web principal.

Entrega solo las líneas JSON cambiadas, con su ruta.

fin
