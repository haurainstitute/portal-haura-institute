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
  // URL Web App Google Apps Script (Database Google Sheets & Google Drive)
  GAS_WEBAPP_URL: 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec',

  // (Opsional) API Key Google Gemini (dari https://aistudio.google.com)
  // Jika diisi, Telenursing akan memakai Google Gemini AI + Analisis Klinis Bawaan.
  // Jika dikosongkan (''), Telenursing tetap menghasilkan rekomendasi klinis AI otomatis secara langsung.
  GEMINI_API_KEY: '',

  // Interval sinkronisasi & pengecekan notifikasi latar belakang (ms)
  BACKGROUND_SYNC_INTERVAL: 15000
};
