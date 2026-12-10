/**
 * Apps Script para Engrana Productos — tracking y formularios
 * Hoja: "Engrana-Productos-Tracking"
 * Pestañas: Eventos, Altas, Llamadas, Lista_espera, Seguimiento
 * Propiedades de script: TOKEN, REF_SALT
 *
 * ⚠️ VERSIÓN DE NVIDIA PENDIENTE DE CORREGIR (ronda 7). NO INSTALAR TODAVÍA.
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    const token = props.getProperty('TOKEN');
    if (data.token !== token) return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'token' })).setMimeType(ContentService.MimeType.JSON);

    const lock = LockService.getScriptLock();
    lock.waitLock(3000);

    const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID') || SpreadsheetApp.getActiveSpreadsheet().getId());

    if (data.tipo === 'evento') {
      appendEvento(ss, data);
    } else if (data.tipo === 'formulario') {
      appendFormulario(ss, data);
    }

    lock.releaseLock();
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function appendEvento(ss, data) {
  const sh = ss.getSheetByName('Eventos') || ss.insertSheet('Eventos');
  if (sh.getLastRow() === 0) sh.appendRow(['fecha', 'evento', 'producto', 'ref_hash', 'idioma', 'detalle']);
  sh.appendRow([data.fecha, data.evento, data.producto || '', data.ref_hash || '', data.idioma || '', data.detalle || '']);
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

  const row = [
    data.fecha,
    data.producto || data.producto_interes || '',
    data.nombre || '',
    data.email || '',
    data.web || data.telefono || data.negocio || '',
    data.notas || data.horario || data.consentimiento || '',
    data.ref_hash || '',
    ''
  ];
  sh.appendRow(row);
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
  const key = Utilities.base64Decode(salt); // guardamos la sal en base64
  const sig = Utilities.computeHmacSha256Signature(ref, key);
  return Utilities.base64Encode(sig).slice(0, 16).replace(/\+/g, '').replace(/\//g, '').replace(/=/g, '').toLowerCase();
}

// ——— PURGA AUTOMÁTICA ———

function purgar() {
  const props = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID') || SpreadsheetApp.getActiveSpreadsheet().getId());
  const now = new Date();

  // Eventos > 12 meses
  const shE = ss.getSheetByName('Eventos');
  if (shE && shE.getLastRow() > 1) {
    const cutoff = new Date(now.getFullYear(), now.getMonth() - 12, now.getDate());
    const fechas = shE.getRange(2, 1, shE.getLastRow() - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      if (fechas[i][0] instanceof Date && fechas[i][0] < cutoff) shE.deleteRow(i + 2);
    }
  }

  // Formularios > 2 años
  ['Altas', 'Llamadas', 'Lista_espera'].forEach(name => {
    const sh = ss.getSheetByName(name);
    if (!sh || sh.getLastRow() < 2) return;
    const cutoff = new Date(now.getFullYear() - 2, now.getMonth(), now.getDate());
    const fechas = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      if (fechas[i][0] instanceof Date && fechas[i][0] < cutoff) sh.deleteRow(i + 2);
    }
  });
}

// ——— MENÚ PERSONALIZADO ———

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Engrana Productos')
    .addItem('Calcular hashes de Seguimiento', 'calcularHashes')
    .addItem('Purgar datos antiguos', 'purgar')
    .addToUi();
}
