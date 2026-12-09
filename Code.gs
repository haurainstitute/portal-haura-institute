/**
 * HAURA INSTITUTE & HAI LINK - GOOGLE APPS SCRIPT BACKEND (Code.gs)
 * Database Otomatis menggunakan Google Spreadsheet & Google Drive
 * -----------------------------------------------------------------
 * Cara Deploy:
 * 1. Buka https://script.google.com -> Project Baru -> Paste seluruh kode ini.
 * 2. Klik Deploy -> New Deployment -> Type: Web App.
 * 3. Execute as: Me | Who has access: Anyone.
 * 4. Salin Web App URL dan tempelkan ke menu Pengaturan di aplikasi.
 */

const FOLDER_NAME = 'Haura_Institute_Database_Drive';
const SPREADSHEET_NAME = 'DB_Haura_Institute_Master';

function getOrCreateBackend_() {
  const props = PropertiesService.getScriptProperties();
  let folderId = props.getProperty('FOLDER_ID');
  let ssId = props.getProperty('SS_ID');
  let folder, ss;

  try {
    if (folderId) folder = DriveApp.getFolderById(folderId);
  } catch (e) { folder = null; }

  if (!folder) {
    const folders = DriveApp.getFoldersByName(FOLDER_NAME);
    folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(FOLDER_NAME);
    props.setProperty('FOLDER_ID', folder.getId());
  }

  try {
    if (ssId) ss = SpreadsheetApp.openById(ssId);
  } catch (e) { ss = null; }

  if (!ss) {
    const files = folder.getFilesByName(SPREADSHEET_NAME);
    if (files.hasNext()) {
      ss = SpreadsheetApp.open(files.next());
    } else {
      ss = SpreadsheetApp.create(SPREADSHEET_NAME);
      const file = DriveApp.getFileById(ss.getId());
      folder.addFile(file);
      DriveApp.getRootFolder().removeFile(file);
    }
    props.setProperty('SS_ID', ss.getId());
  }

  return { folder: folder, ss: ss };
}

function getOrCreateSheet_(ss, sheetName) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(['id', 'updatedAt', 'payload_json']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function saveBase64ToDrive_(folder, base64Data, fileName) {
  if (!base64Data || typeof base64Data !== 'string' || !base64Data.startsWith('data:')) {
    return base64Data;
  }
  try {
    const parts = base64Data.split(',');
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    const bytes = Utilities.base64Decode(parts[1]);
    const blob = Utilities.newBlob(bytes, mimeType, fileName);
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return 'https://drive.google.com/uc?export=view&id=' + file.getId();
  } catch (err) {
    return base64Data;
  }
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'pull';
  const backend = getOrCreateBackend_();

  if (action === 'ping') {
    return jsonResponse_({
      status: 'ok',
      message: 'Koneksi Google Drive & Sheets Haura Institute Aktif',
      folderUrl: backend.folder.getUrl(),
      spreadsheetUrl: backend.ss.getUrl(),
      timestamp: new Date().toISOString()
    });
  }

  // Pull entire state snapshot from StateStore sheet
  const sheet = getOrCreateSheet_(backend.ss, 'StateStore');
  const lastRow = sheet.getLastRow();
  let state = null;
  if (lastRow >= 2) {
    const raw = sheet.getRange(lastRow, 3).getValue();
    try { state = JSON.parse(raw); } catch (err) { state = null; }
  }

  return jsonResponse_({
    status: 'ok',
    state: state,
    folderUrl: backend.folder.getUrl(),
    spreadsheetUrl: backend.ss.getUrl(),
    serverTime: new Date().toISOString()
  });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const action = body.action || 'sync';
    const backend = getOrCreateBackend_();

    if (action === 'uploadMedia' && body.base64) {
      const url = saveBase64ToDrive_(backend.folder, body.base64, body.fileName || ('media_' + Date.now()));
      return jsonResponse_({ status: 'ok', url: url });
    }

    if (action === 'sync' && body.state) {
      const state = body.state;
      const now = new Date().toISOString();

      // 1. Save master state snapshot
      const masterSheet = getOrCreateSheet_(backend.ss, 'StateStore');
      if (masterSheet.getLastRow() >= 2) {
        masterSheet.getRange(2, 1, 1, 3).setValues([['MASTER_STATE', now, JSON.stringify(state)]]);
      } else {
        masterSheet.appendRow(['MASTER_STATE', now, JSON.stringify(state)]);
      }

      // 2. Mirror structured tables for easy viewing in Google Sheets
      mirrorCollection_(backend.ss, 'Users', state.users || []);
      mirrorCollection_(backend.ss, 'Trainings', state.trainings || []);
      mirrorCollection_(backend.ss, 'Certificates', state.certificates || []);
      mirrorCollection_(backend.ss, 'Books', (state.books || []).map(b => ({
        id: b.id, title: b.title, trainingId: b.trainingId, author: b.author, createdAt: b.createdAt
      })));
      mirrorCollection_(backend.ss, 'Finance', state.finance || []);
      mirrorCollection_(backend.ss, 'Telenursing', state.telenursing || []);
      mirrorCollection_(backend.ss, 'Investments', state.investments || []);

      return jsonResponse_({
        status: 'ok',
        message: 'Data berhasil disinkronkan ke Google Drive & Sheets',
        folderUrl: backend.folder.getUrl(),
        spreadsheetUrl: backend.ss.getUrl(),
        syncedAt: now
      });
    }

    return jsonResponse_({ status: 'error', message: 'Action tidak dikenali' });
  } catch (err) {
    return jsonResponse_({ status: 'error', message: err.toString() });
  }
}

function mirrorCollection_(ss, sheetName, items) {
  const sheet = getOrCreateSheet_(ss, sheetName);
  sheet.clearContents();
  sheet.appendRow(['id', 'updatedAt', 'payload_json']);
  if (!items || !items.length) return;
  const now = new Date().toISOString();
  const rows = items.map(item => [
    item.id || Utilities.getUuid(),
    now,
    JSON.stringify(item)
  ]);
  sheet.getRange(2, 1, rows.length, 3).setValues(rows);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
