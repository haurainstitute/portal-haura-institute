/**
 * HAURA INSTITUTE PORTAL - GOOGLE APPS SCRIPT BACKEND (v2.6 Anti-Overwrite Upsert)
 * - Mode Upsert per ID: TIDAK PERNAH mengosongkan/menimpa seluruh sheet saat ada perangkat baru.
 * - Baris lama tetap aman meskipun perangkat baru mengirim array yang hanya berisi 1 item.
 * - Mendukung penghapusan eksplisit (deletedIds / deleteItem) & penyimpanan payload besar (>42K) ke Google Drive.
 */

const FOLDER_NAME = 'HAURA_INSTITUTE_DATABASE_DRIVE';
const SPREADSHEET_NAME = 'HAURA_INSTITUTE_MASTER_DB';
const MAX_CELL_CHARS = 42000;

const COLLECTIONS = [
  'settings',
  'users',
  'trainings',
  'posts',
  'stories',
  'messages',
  'books',
  'finance',
  'exams',
  'exam_results',
  'consultations',
  'future_invest',
  'news',
  'gallery',
  'shop_items',
  'shop_orders',
  'meetings',
  'manual_certificates',
  'meet_signals'
];

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'syncAll';

    if (action === 'ping') {
      return jsonResponse({
        status: 'ok',
        version: 'v2.6-upsert',
        message: 'Terhubung ke Google Drive & Sheets (Mode Upsert Anti-Timpa Aktif)',
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'verify') {
      const certCode = e.parameter.code || '';
      const users = readCollection('users');
      const manuals = readCollection('manual_certificates');
      const foundUser = users.find(u => (u.certNumber && u.certNumber === certCode) || u.id === certCode);
      const foundManual = manuals.find(m => (m.certNumber && m.certNumber === certCode) || m.id === certCode);
      const found = foundUser || foundManual;
      return jsonResponse({ status: 'ok', valid: !!found, certificate: found || null });
    }

    if (action === 'getMeetSignals') {
      const roomId = e.parameter.roomId || '';
      const signals = readCollection('meet_signals').filter(s => s.roomId === roomId && (Date.now() - Number(s.time || 0)) < 120000);
      return jsonResponse({ status: 'ok', signals: signals });
    }

    const db = {};
    COLLECTIONS.forEach(col => {
      if (col !== 'meet_signals') {
        db[col] = readCollection(col);
      }
    });

    return jsonResponse({
      status: 'ok',
      data: db,
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse({ status: 'error', message: err.toString() });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(25000);
  try {
    let payload = {};
    if (e && e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    }

    const action = payload.action || 'saveCollection';

    if (action === 'uploadFile') {
      const fileUrl = saveBase64OrTextToDrive(
        payload.fileName || ('file_' + Date.now()),
        payload.mimeType || 'text/plain',
        payload.content || '',
        payload.isBase64 === true
      );
      return jsonResponse({ status: 'ok', url: fileUrl });
    }

    if (action === 'pushMeetSignal') {
      const sig = payload.signal;
      if (sig) {
        const existing = readCollection('meet_signals').filter(s => (Date.now() - Number(s.time || 0)) < 90000);
        existing.push(sig);
        replaceCollection('meet_signals', existing.slice(-80));
      }
      return jsonResponse({ status: 'ok' });
    }

    if (action === 'deleteItem') {
      const col = payload.collection;
      const itemId = String(payload.id || '').trim();
      if (COLLECTIONS.indexOf(col) === -1) {
        return jsonResponse({ status: 'error', message: 'Koleksi tidak dikenal: ' + col });
      }
      if (itemId) {
        upsertCollection(col, [], [itemId]);
      }
      return jsonResponse({ status: 'ok', collection: col, deletedId: itemId });
    }

    if (action === 'saveCollection' || action === 'upsertCollection') {
      const col = payload.collection;
      const items = payload.items;
      const deletedIds = Array.isArray(payload.deletedIds) ? payload.deletedIds : [];
      if (COLLECTIONS.indexOf(col) === -1) {
        return jsonResponse({ status: 'error', message: 'Koleksi tidak dikenal: ' + col });
      }
      const totalRows = upsertCollection(col, items, deletedIds);
      return jsonResponse({ status: 'ok', collection: col, count: totalRows });
    }

    if (action === 'syncFull') {
      const fullData = payload.data || {};
      COLLECTIONS.forEach(col => {
        if (fullData[col] !== undefined) {
          upsertCollection(col, fullData[col], []);
        }
      });
      return jsonResponse({ status: 'ok', message: 'Seluruh data tersinkron aman (mode upsert) ke Google Drive & Sheets' });
    }

    return jsonResponse({ status: 'error', message: 'Aksi tidak valid' });
  } catch (err) {
    return jsonResponse({ status: 'error', message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateAppFolder() {
  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  const folder = DriveApp.createFolder(FOLDER_NAME);
  folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return folder;
}

function getOrCreateSpreadsheet() {
  const folder = getOrCreateAppFolder();
  const files = folder.getFilesByName(SPREADSHEET_NAME);
  if (files.hasNext()) {
    return SpreadsheetApp.open(files.next());
  }
  const ss = SpreadsheetApp.create(SPREADSHEET_NAME);
  const file = DriveApp.getFileById(ss.getId());
  folder.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
  return ss;
}

function readCollection(colName) {
  const ss = getOrCreateSpreadsheet();
  let sheet = ss.getSheetByName(colName);
  if (!sheet) {
    return colName === 'settings' ? {} : [];
  }
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return colName === 'settings' ? {} : [];
  }

  const values = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  if (colName === 'settings') {
    const raw = resolveDrivePointer(values[0][1]);
    return raw ? JSON.parse(raw) : {};
  }

  const result = [];
  for (let i = 0; i < values.length; i++) {
    const rawJson = resolveDrivePointer(values[i][1]);
    if (rawJson) {
      try {
        result.push(JSON.parse(rawJson));
      } catch (e) {}
    }
  }
  return result;
}

/**
 * UPSERT PER ID (ANTI-TIMPA):
 * Menggabungkan item baru/diubah ke baris yang sudah ada berdasarkan kolom ID,
 * tanpa menghapus baris lain yang tidak ikut dikirim oleh perangkat baru.
 */
function upsertCollection(colName, incomingItems, deletedIds) {
  const ss = getOrCreateSpreadsheet();
  let sheet = ss.getSheetByName(colName);
  if (!sheet) {
    sheet = ss.insertSheet(colName);
    sheet.getRange(1, 1, 1, 2).setValues([['ID', 'PAYLOAD_JSON']]);
  }

  if (colName === 'settings') {
    const existingSettings = readCollection('settings');
    const mergedSettings = Object.assign({}, existingSettings, incomingItems || {});
    const str = JSON.stringify(mergedSettings);
    const safeVal = wrapIfExceedsLimit('settings_config', str);
    sheet.getRange(1, 1, 1, 2).setValues([['ID', 'PAYLOAD_JSON']]);
    sheet.getRange(2, 1, 1, 2).setValues([['settings', safeVal]]);
    return 1;
  }

  // 1. Baca seluruh baris yang sudah ada di Google Sheets ke dalam Map berdasarkan ID
  const orderedIds = [];
  const rowMap = {};
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    const existingRows = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
    for (let i = 0; i < existingRows.length; i++) {
      const existingId = String(existingRows[i][0] || '').trim();
      const existingPayload = existingRows[i][1];
      if (existingId) {
        if (!Object.prototype.hasOwnProperty.call(rowMap, existingId)) {
          orderedIds.push(existingId);
        }
        rowMap[existingId] = existingPayload;
      }
    }
  }

  // 2. Hapus hanya ID yang secara eksplisit diperintahkan untuk dihapus
  if (Array.isArray(deletedIds) && deletedIds.length > 0) {
    const delSet = {};
    deletedIds.forEach(d => {
      const cleanId = String(d || '').trim();
      if (cleanId) delSet[cleanId] = true;
    });
    for (let i = orderedIds.length - 1; i >= 0; i--) {
      const id = orderedIds[i];
      if (delSet[id]) {
        delete rowMap[id];
        orderedIds.splice(i, 1);
      }
    }
  }

  // 3. Perbarui baris yang ID-nya sama, atau tambahkan ID baru tanpa menghapus data lama
  if (Array.isArray(incomingItems)) {
    for (let i = 0; i < incomingItems.length; i++) {
      const item = incomingItems[i];
      if (!item || typeof item !== 'object') continue;
      const id = String(item.id || ('item_' + Date.now() + '_' + i)).trim();
      item.id = id;
      const jsonStr = JSON.stringify(item);
      const safeVal = wrapIfExceedsLimit(colName + '_' + id, jsonStr);
      if (!Object.prototype.hasOwnProperty.call(rowMap, id)) {
        orderedIds.push(id);
      }
      rowMap[id] = safeVal;
    }
  }

  // 4. Tulis kembali hasil gabungan dengan aman
  const finalRows = orderedIds.map(id => [id, rowMap[id]]);
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, 2).clearContent();
  }
  sheet.getRange(1, 1, 1, 2).setValues([['ID', 'PAYLOAD_JSON']]);
  if (finalRows.length > 0) {
    sheet.getRange(2, 1, finalRows.length, 2).setValues(finalRows);
  }
  return finalRows.length;
}

/**
 * Penggantian penuh hanya untuk sinyal sementara WebRTC (meet_signals)
 */
function replaceCollection(colName, data) {
  const ss = getOrCreateSpreadsheet();
  let sheet = ss.getSheetByName(colName);
  if (!sheet) {
    sheet = ss.insertSheet(colName);
  }
  sheet.clearContents();
  sheet.getRange(1, 1, 1, 2).setValues([['ID', 'PAYLOAD_JSON']]);
  if (!Array.isArray(data) || data.length === 0) {
    return;
  }
  const rows = data.map((item, i) => [item.id || ('sig_' + i), JSON.stringify(item)]);
  sheet.getRange(2, 1, rows.length, 2).setValues(rows);
}

function wrapIfExceedsLimit(prefix, textStr) {
  if (!textStr || textStr.length <= MAX_CELL_CHARS) {
    return textStr;
  }
  const folder = getOrCreateAppFolder();
  const fileName = prefix + '_' + Date.now() + '.json.txt';
  const file = folder.createFile(fileName, textStr, MimeType.PLAIN_TEXT);
  return '@DRIVE_FILE:' + file.getId();
}

function resolveDrivePointer(cellValue) {
  if (typeof cellValue === 'string' && cellValue.indexOf('@DRIVE_FILE:') === 0) {
    const fileId = cellValue.replace('@DRIVE_FILE:', '').trim();
    try {
      const file = DriveApp.getFileById(fileId);
      return file.getBlob().getDataAsString();
    } catch (e) {
      return '';
    }
  }
  return cellValue;
}

function saveBase64OrTextToDrive(fileName, mimeType, content, isBase64) {
  const folder = getOrCreateAppFolder();
  let blob;
  if (isBase64) {
    const base64Data = content.indexOf(',') > -1 ? content.split(',')[1] : content;
    const decoded = Utilities.base64Decode(base64Data);
    blob = Utilities.newBlob(decoded, mimeType, fileName);
  } else {
    blob = Utilities.newBlob(content, mimeType, fileName);
  }
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const fileId = file.getId();
  if (mimeType.indexOf('image/') === 0) {
    return 'https://lh3.googleusercontent.com/d/' + fileId;
  }
  return 'https://drive.google.com/uc?export=download&id=' + fileId;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
