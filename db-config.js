/**
 * ==========================================================================
 * FILE KHUSUS KONFIGURASI DATABASE - HAURA INSTITUTE PORTAL
 * ==========================================================================
 * Cukup edit file ini di GitHub apabila Anda mengganti URL Web App Google Apps
 * Script (GAS) atau menambahkan kunci API Google Gemini AI.
 * Anda tidak perlu membongkar kode panjang di app.js.
 */

window.HAURA_DB_CONFIG = {
  // 1. URL Web App Google Apps Script (Backend Google Drive & Sheets)
  GAS_WEBAPP_URL: 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec',

  // 2. Kunci Penyimpanan Lokal Browser (Ubah versi jika ingin mereset cache lokal)
  STORAGE_KEY: 'haura_institute_master_db_v3',
  SESSION_KEY: 'haura_institute_session_v3',
  TAB_KEY: 'haura_institute_active_tab_v3',

  // 3. Google Gemini API Key (Opsional - jika diisi, Telenursing akan memakai
  //    Google Gemini AI secara langsung; jika kosong, otomatis menggunakan
  //    Mesin Penalaran Klinis Terintegrasi + Template Admin)
  GEMINI_API_KEY: '',
  GEMINI_MODEL: 'gemini-2.5-flash',

  // 4. Interval Sinkronisasi & Pemantauan Latar Belakang (dalam milidetik)
  BACKGROUND_POLL_INTERVAL_MS: 20000,

  // 5. Nomor Versi Aplikasi (Ubah angka ini saat update di GitHub agar muncul
  //    notifikasi pembaruan otomatis di HP pengguna)
  APP_VERSION: '3.0.0'
};
