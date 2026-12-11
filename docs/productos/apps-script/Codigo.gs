/**
 * Apps Script — Engrana Productos Tracking
 * Hoja: "Engrana-Productos-Tracking"
 * Props: TOKEN, REF_SALT, SHEET_ID
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    if (data.token !== props.getProperty('TOKEN')) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'token' })).setMimeType(ContentService.MimeType.JSON);
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(3000);

    const ssId = props.getProperty('SHEET_ID');
    const ss = ssId ? SpreadsheetApp.openById(ssId) : SpreadsheetApp.getActiveSpreadsheet();

    if (data.tipo === 'evento') appendEvento(ss, data);
    else if (data.tipo === 'formulario') appendFormulario(ss, data);

    lock.releaseLock();
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function appendEvento(ss, data) {
  const sh = ss.getSheetByName('Eventos') || ss.insertSheet('Eventos');
  if (sh.getLastRow() === 0) sh.appendRow(['fecha', 'evento', 'producto', 'ref_hash', 'idioma', 'detalle']);
  sh.appendRow([
    new Date(data.fecha),           // Date object
    data.evento || '',
    data.producto || '',
    data.ref_hash || '',
    data.idioma || '',
    data.detalle || ''
  ]);
}

function appendFormulario(ss, data) {
  const map = { alta: 'Altas', llamada: 'Llamadas', waitlist: 'Lista_espera' };
  const name = map[data.formulario] || 'Otros';
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);

  const headers = {
    alta: ['fecha', 'producto', 'nombre', 'email', 'web', 'notas', 'ref_hash', 'estado'],
    llamada: ['fecha', 'producto', 'nombre', 'email', 'telefono', 'horario', 'ref_hash', 'estado'],
    waitlist: ['fecha', 'producto_interes', 'nombre', 'email', 'negocio', 'ref_hash', 'consentimiento', 'estado']
  };

  if (sh.getLastRow() === 0) sh.appendRow(headers[data.formulario]);

  const h = headers[data.formulario];
  const row = h.map(col => {
    if (col === 'estado') return '';
    if (col === 'fecha') return new Date(data.fecha);
    const val = data[col];
    return seguro(val ?? '');
  });

  sh.appendRow(row);
  avisarPorCorreo(data);
}

// ——— AVISO POR CORREO ———
// Manda un correo a info@ cada vez que llega un formulario.
// Si el correo falla, la fila ya está guardada y la web sigue funcionando.
function avisarPorCorreo(data) {
  try {
    const nombres = { alta: 'Alta', llamada: 'Te llamamos', waitlist: 'Lista de espera' };
    const tipo = nombres[data.formulario] || data.formulario;
    const campos = ['producto', 'producto_interes', 'nombre', 'email', 'telefono', 'horario', 'web', 'negocio', 'notas'];
    const lineas = campos
      .filter(c => data[c])
      .map(c => c + ': ' + data[c]);
    MailApp.sendEmail({
      to: 'info@engrana-mallorca.com',
      subject: 'Nuevo formulario en productos: ' + tipo + (data.nombre ? ' — ' + data.nombre : ''),
      body: lineas.join('\n') + '\n\nEstá guardado en la hoja, pestaña correspondiente.'
    });
  } catch (err) {
    console.log('Aviso por correo no enviado: ' + err);
  }
}

// Ejecútala una vez a mano desde el editor para dar permiso de correo.
function probarCorreo() {
  avisarPorCorreo({ formulario: 'llamada', nombre: 'Prueba', producto: 'concierge', email: 'prueba@ejemplo.com' });
}

function seguro(v) {
  if (typeof v !== 'string') return v;
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

// ——— SEGUIMIENTO (herramienta enlaces) ———

function calcularHashes() {
  const props = PropertiesService.getScriptProperties();
  const salt = props.getProperty('REF_SALT');
  if (!salt) { SpreadsheetApp.getUi().alert('Falta REF_SALT en propiedades'); return; }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName('Seguimiento');
  if (!sh) { SpreadsheetApp.getUi().alert('No existe la hoja "Seguimiento"'); return; }

  const data = sh.getDataRange().getValues();
  if (data.length < 2) return;

  const headers = data[0];
  const refIdx = headers.indexOf('ref');
  const hashIdx = headers.indexOf('ref_hash');
  if (refIdx === -1 || hashIdx === -1) { SpreadsheetApp.getUi().alert('Columnas ref/ref_hash no encontradas'); return; }

  for (let i = 1; i < data.length; i++) {
    const ref = data[i][refIdx];
    if (ref && !data[i][hashIdx]) {
      const hash = calcularHash(salt, ref);
      sh.getRange(i + 1, hashIdx + 1).setValue(hash);
    }
  }
  SpreadsheetApp.flush();
}

function calcularHash(salt, ref) {
  // HMAC-SHA256 con sal como texto, salida hex lowercase 16 chars
  const bytes = Utilities.computeHmacSha256Signature(String(ref), salt);
  return bytes.map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join('').slice(0, 16);
}

// Función de prueba para el menú
function probarHash() {
  const salt = 'sal-de-prueba';
  const ref = 'E-ABC123';
  const esperado = '897ea0cf4d471c27';
  const resultado = calcularHash(salt, ref);
  const ui = SpreadsheetApp.getUi();
  ui.alert('Prueba de hash', `Sal: ${salt}\nRef: ${ref}\nEsperado: ${esperado}\nObtenido: ${resultado}\n${resultado === esperado ? '✅ COINCIDE' : '❌ DIFIERE'}`, ui.ButtonSet.OK);
}

// ——— PURGA AUTOMÁTICA ———

function purgar() {
  const props = PropertiesService.getScriptProperties();
  const ssId = props.getProperty('SHEET_ID');
  const ss = ssId ? SpreadsheetApp.openById(ssId) : SpreadsheetApp.getActiveSpreadsheet();
  const now = new Date();

  // Eventos > 12 meses
  const shE = ss.getSheetByName('Eventos');
  if (shE && shE.getLastRow() > 1) {
    const cutoff = new Date(now.getFullYear(), now.getMonth() - 12, now.getDate());
    const fechas = shE.getRange(2, 1, shE.getLastRow() - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      const d = new Date(fechas[i][0]);
      if (d instanceof Date && !isNaN(d) && d < cutoff) shE.deleteRow(i + 2);
    }
  }

  // Formularios > 2 años
  ['Altas', 'Llamadas', 'Lista_espera'].forEach(name => {
    const sh = ss.getSheetByName(name);
    if (!sh || sh.getLastRow() < 2) return;
    const cutoff = new Date(now.getFullYear() - 2, now.getMonth(), now.getDate());
    const fechas = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      const d = new Date(fechas[i][0]);
      if (d instanceof Date && !isNaN(d) && d < cutoff) sh.deleteRow(i + 2);
    }
  });
}

// ——— MENÚ PERSONALIZADO ———

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Engrana Productos')
    .addItem('Calcular hashes de Seguimiento', 'calcularHashes')
    .addItem('Probar hash (sal-de-prueba / E-ABC123)', 'probarHash')
    .addItem('Purgar datos antiguos', 'purgar')
    .addToUi();
}
