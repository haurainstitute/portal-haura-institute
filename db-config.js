/**
 * ============================================================================
 * KONFIGURASI DATABASE & API - HAURA INSTITUTE PORTAL
 * ============================================================================
 * File khusus ini memudahkan Anda mengganti alamat database (Google Apps Script)
 * atau menambahkan Google Gemini API Key tanpa perlu membongkar kode app.js.
 *
 * Cara mengganti database di GitHub:
 * 1. Buka file db-config.js ini di repository GitHub Anda.
 * 2. Klik ikon pensil (Edit this file).
 * 3. Ganti nilai GAS_WEBAPP_URL dengan URL Web App Google Apps Script baru Anda.
 * 4. Klik Commit changes.
 */

window.HAURA_DB_CONFIG = {
  // Mode database utama: 'firebase' (cepat, disarankan) | 'gas' (Google Sheets langsung)
  DB_MODE: 'firebase',

  // URL Firebase Realtime Database (TANPA garis miring '/' di akhir)
  // Contoh wilayah Singapura: https://haura-institute-default-rtdb.asia-southeast1.firebasedatabase.app
  FIREBASE_DB_URL: 'https://haura-institute-default-rtdb.asia-southeast1.firebasedatabase.app',

  // (Opsional) Kosongkan '' jika Rules Firebase sementara dibuka untuk pengujian.
  // Jangan menaruh Database Secret permanen di repository GitHub publik.
  FIREBASE_AUTH_TOKEN: '',

  // URL Web App Google Apps Script (untuk Backup Drive/Sheets & upload video besar)
  GAS_WEBAPP_URL: 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec',

  // Strategi backup otomatis Firebase -> Google Drive:
  // 'trigger' = PALING CEPAT & STABIL (HP user 0 beban ke Code.gs; backup via jadwal Trigger Code.gs)
  // 'instant' = Kirim diam-diam (fire-and-forget) ke Code.gs tiap 2 detik setelah simpan
  // 'both'    = Gabungan keduanya
  DRIVE_BACKUP_MODE: 'trigger',

  // (Opsional) API Key Google Gemini (dari https://aistudio.google.com)
  GEMINI_API_KEY: '',

  // Interval pengecekan versi data (meta/versions.json ~200 byte) & notifikasi (ms)
  BACKGROUND_SYNC_INTERVAL: 15000
};
