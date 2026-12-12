/**
 * HAURA INSTITUTE PORTAL - GOOGLE APPS SCRIPT BACKEND (v3.0 Atomic Merge & Anti-50K Limit)
 * Perbaikan:
 * 1. Mendukung action 'registerUser' (atomic append dengan cek duplikat email + status default 'pending')
 *    sehingga pendaftaran dari device baru TIDAK PERNAH menimpa/menghapus peserta yang sudah ada.
 * 2. Mendukung action 'upsertItem' dan 'deleteItem' per record dengan LockService.waitLock(25000).
 * 3. Mendukung penyimpanan relasional di Google Sheets + payload > 42KB di Google Drive.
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
  'anamnesis_records',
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
        message: 'Terhubung ke Google Drive & Sheets (v3.0 Atomic)',
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'verify') {
      const certCode = String(e.parameter.code || '').trim();
      const users = readCollection('users');
      const manuals = readCollection('manual_certificates');
      const foundUser = users.find(function(u) {
        return (u.certNumber && u.certNumber === certCode) || u.id === certCode;
      });
      const foundManual = manuals.find(function(m) {
        return (m.certNumber && m.certNumber === certCode) || m.id === certCode;
      });
      const found = foundUser || foundManual;
      return jsonResponse({ status: 'ok', valid: !!found, certificate: found || null });
    }

    if (action === 'getMeetSignals') {
      const roomId = e.parameter.roomId || '';
      const signals = readCollection('meet_signals').filter(function(s) {
        return s.roomId === roomId && (Date.now() - Number(s.time || 0)) < 120000;
      });
      return jsonResponse({ status: 'ok', signals: signals });
    }

    const db = {};
    COLLECTIONS.forEach(function(col) {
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
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    return jsonResponse({ status: 'error', message: 'Server sibuk, silakan coba beberapa detik lagi.' });
  }

  try {
    let payload = {};
    if (e && e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    }

    const action = payload.action || 'saveCollection';

    // 1. REGISTRASI PESERTA BARU (ATOMIC - TIDAK MENIMPA PESERTA LAIN)
    if (action === 'registerUser') {
      const newUser = payload.user;
      if (!newUser || !newUser.email || !newUser.name) {
        return jsonResponse({ status: 'error', message: 'Data pendaftaran tidak lengkap.' });
      }
      const users = readCollection('users');
      const emailLower = String(newUser.email).trim().toLowerCase();
      const duplicate = users.find(function(u) {
        return String(u.email || '').trim().toLowerCase() === emailLower;
      });
      if (duplicate) {
        return jsonResponse({
          status: 'error',
          message: 'Email ' + newUser.email + ' sudah terdaftar. Silakan masuk atau hubungi Admin.'
        });
      }

      // Pastikan status default adalah 'pending' (butuh persetujuan admin)
      newUser.status = 'pending';
      newUser.role = 'peserta';
      newUser.createdAt = newUser.createdAt || new Date().toISOString();
      newUser.updatedAt = new Date().toISOString();

      users.push(newUser);
      writeCollection('users', users);

      return jsonResponse({
        status: 'ok',
        message: 'Pendaftaran berhasil dikirim. Menunggu persetujuan Admin.',
        user: newUser,
        totalUsers: users.length
      });
    }

    // 2. UPSERT SATU ITEM KE KOLEKSI (AMAN DARI KONFLIK ANTAR DEVICE)
    if (action === 'upsertItem') {
      const col = payload.collection;
      const item = payload.item;
      if (COLLECTIONS.indexOf(col) === -1 || col === 'settings') {
        return jsonResponse({ status: 'error', message: 'Koleksi tidak valid untuk upsertItem: ' + col });
      }
      if (!item || !item.id) {
        return jsonResponse({ status: 'error', message: 'Item harus memiliki id.' });
      }
      const list = readCollection(col);
      item.updatedAt = new Date().toISOString();
      const idx = list.findIndex(function(x) { return x.id === item.id; });
      if (idx >= 0) {
        list[idx] = item;
      } else {
        list.push(item);
      }
      writeCollection(col, list);
      return jsonResponse({ status: 'ok', collection: col, item: item, count: list.length });
    }

    // 3. HAPUS SATU ITEM DARI KOLEKSI
    if (action === 'deleteItem') {
      const col = payload.collection;
      const itemId = payload.id;
      if (COLLECTIONS.indexOf(col) === -1 || col === 'settings') {
        return jsonResponse({ status: 'error', message: 'Koleksi tidak valid: ' + col });
      }
      const list = readCollection(col).filter(function(x) { return x.id !== itemId; });
      writeCollection(col, list);
      return jsonResponse({ status: 'ok', collection: col, count: list.length });
    }

    // 4. UPLOAD FILE KE GOOGLE DRIVE
    if (action === 'uploadFile') {
      const fileUrl = saveBase64OrTextToDrive(
        payload.fileName || ('file_' + Date.now()),
        payload.mimeType || 'text/plain',
        payload.content || '',
        payload.isBase64 === true
      );
      return jsonResponse({ status: 'ok', url: fileUrl });
    }

    // 5. WEBRTC MEET SIGNALING
    if (action === 'pushMeetSignal') {
      const sig = payload.signal;
      if (sig) {
        const existing = readCollection('meet_signals').filter(function(s) {
          return (Date.now() - Number(s.time || 0)) < 90000;
        });
        existing.push(sig);
        writeCollection('meet_signals', existing.slice(-80));
      }
      return jsonResponse({ status: 'ok' });
    }

    // 6. SIMPAN KOLEKSI (DENGAN OPSI SAFE MERGE BY ID)
    if (action === 'saveCollection') {
      const col = payload.collection;
      const items = payload.items;
      const shouldMerge = payload.merge === true;
      if (COLLECTIONS.indexOf(col) === -1) {
        return jsonResponse({ status: 'error', message: 'Koleksi tidak dikenal: ' + col });
      }
      if (shouldMerge && Array.isArray(items) && col !== 'settings') {
        const existing = readCollection(col);
        const mapById = {};
        existing.forEach(function(it) { if (it && it.id) mapById[it.id] = it; });
        items.forEach(function(it) { if (it && it.id) mapById[it.id] = it; });
        const merged = Object.keys(mapById).map(function(k) { return mapById[k]; });
        writeCollection(col, merged);
        return jsonResponse({ status: 'ok', collection: col, count: merged.length });
      }
      writeCollection(col, items);
      return jsonResponse({ status: 'ok', collection: col, count: Array.isArray(items) ? items.length : 1 });
    }

    // 7. SINKRONISASI PENUH (ADMIN FORCE PUSH / MERGE)
    if (action === 'syncFull') {
      const fullData = payload.data || {};
      const shouldMerge = payload.merge === true;
      COLLECTIONS.forEach(function(col) {
        if (fullData[col] !== undefined) {
          if (shouldMerge && Array.isArray(fullData[col]) && col !== 'settings') {
            const existing = readCollection(col);
            const mapById = {};
            existing.forEach(function(it) { if (it && it.id) mapById[it.id] = it; });
            fullData[col].forEach(function(it) { if (it && it.id) mapById[it.id] = it; });
            const merged = Object.keys(mapById).map(function(k) { return mapById[k]; });
            writeCollection(col, merged);
          } else {
            writeCollection(col, fullData[col]);
          }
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
