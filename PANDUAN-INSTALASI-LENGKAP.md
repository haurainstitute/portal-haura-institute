# PANDUAN HOSTING GITHUB & PENGATURAN DATABASE
(Haura Institute Portal v3.0)

---

## 1. DAFTAR FILE DI DALAM ZIP INI
1. `index.html` — Halaman utama portal & struktur antarmuka.
2. `style.css` — Desain Liquid Glass, tata letak Shop PO Alkes, dan ukuran sertifikat A5/A4/F4.
3. `db-config.js` — **File khusus konfigurasi database & API**.
4. `app.js` — Seluruh logika aplikasi (HAI Link, PO Alkes, Telenursing AI, Sertifikat, HAI Music Full Duration, PWA Notifikasi).
5. `manifest.json` — Konfigurasi instalasi aplikasi PWA di Android/iOS.
6. `sw.js` — Service Worker untuk mode offline, sinkronisasi latar belakang, dan notifikasi sistem.
7. `Code.gs` — Kode backend Google Apps Script (mendukung koleksi `shop_products`, `shop_orders`, `manual_certs`, dan penyimpanan Google Drive anti-limit 50.000 karakter).

---

## 2. CARA MENGGANTI DATABASE TANPA MEMBONGKAR KODE PANJANG
Buka file **`db-config.js`** langsung di repository GitHub Anda (klik ikon pensil *Edit this file*):
- Ubah nilai **`GAS_WEBAPP_URL`** jika Anda membuat deployment Google Apps Script baru.
- Isi **`GEMINI_API_KEY`** (opsional) apabila ingin menghubungkan langsung ke Google Gemini API; jika dibiarkan kosong, Telenursing tetap otomatis memberikan rekomendasi klinis melalui mesin analisis klinis bawaan.
- Ubah **`APP_VERSION`** (misal dari `'3.0.0'` menjadi `'3.0.1'`) setiap kali Anda memperbarui kode di GitHub agar pengguna otomatis menerima notifikasi pembaruan aplikasi.

---

## 3. PEMBARUAN BACKEND GOOGLE APPS SCRIPT (`Code.gs`)
1. Buka **https://script.google.com** dan buka proyek Apps Script Anda.
2. Ganti seluruh isi `Code.gs` dengan isi file **`Code.gs`** dari ZIP ini.
3. Klik **Simpan**, lalu klik **Terapkan (Deploy) -> Kelola deployment -> Edit (ikon pensil) -> Versi baru (New version) -> Terapkan**.

---

## 4. UPLOAD KE GITHUB PAGES
1. Ekstrak file `haura-institute-portal-v3.zip`.
2. Upload ke-6 file web (`index.html`, `style.css`, `db-config.js`, `app.js`, `manifest.json`, `sw.js`) ke repository GitHub Anda, lalu klik **Commit changes**.
3. Pastikan di menu **Settings -> Pages**, branch terpilih **`main`** dan folder **`/ (root)`**.
