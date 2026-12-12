/**
 * HAURA INSTITUTE PORTAL - GOOGLE APPS SCRIPT BACKEND (v2.5 Anti-50K Limit)
 * Mendukung penyimpanan relasional ringan di Google Sheets + payload besar di Google Drive.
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
      return jsonResponse({ status: 'ok', message: 'Terhubung ke Google Drive & Sheets', timestamp: new Date().toISOString() });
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
        writeCollection('meet_signals', existing.slice(-80));
      }
      return jsonResponse({ status: 'ok' });
    }

    if (action === 'saveCollection') {
      const col = payload.collection;
      const items = payload.items;
      if (COLLECTIONS.indexOf(col) === -1) {
        return jsonResponse({ status: 'error', message: 'Koleksi tidak dikenal: ' + col });
      }
      writeCollection(col, items);
      return jsonResponse({ status: 'ok', collection: col, count: Array.isArray(items) ? items.length : 1 });
    }

    if (action === 'syncFull') {
      const fullData = payload.data || {};
      COLLECTIONS.forEach(col => {
        if (fullData[col] !== undefined) {
          writeCollection(col, fullData[col]);
        }
      });
      return jsonResponse({ status: 'ok', message: 'Seluruh data tersinkron ke Google Drive & Sheets' });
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

function writeCollection(colName, data) {
  const ss = getOrCreateSpreadsheet();
  let sheet = ss.getSheetByName(colName);
  if (!sheet) {
    sheet = ss.insertSheet(colName);
  }
  sheet.clearContents();
  sheet.getRange(1, 1, 1, 2).setValues([['ID', 'PAYLOAD_JSON']]);

  if (colName === 'settings') {
    const str = JSON.stringify(data || {});
    const safeVal = wrapIfExceedsLimit('settings_config', str);
    sheet.getRange(2, 1, 1, 2).setValues([['settings', safeVal]]);
    return;
  }

  if (!Array.isArray(data) || data.length === 0) {
    return;
  }

  const rows = [];
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const id = item.id || ('item_' + i);
    const jsonStr = JSON.stringify(item);
    const safeVal = wrapIfExceedsLimit(colName + '_' + id, jsonStr);
    rows.push([id, safeVal]);
  }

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
