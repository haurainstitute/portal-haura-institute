# Panduan Pembaruan Portal Haura Institute & HAI Link (v4.0)

## 1. Fitur Baru & Peningkatan Utama
1. **Buku & Modul HTML Interaktif Full-Screen (`Buku HTML`)**:
   - Admin dapat **menempelkan kode HTML lengkap** maupun **mengunggah file `.html` / `.htm`** secara langsung.
   - Pembaca buku terbuka dalam **mode Full-Screen (`100vw x 100vh`)** menggunakan `iframe` terisolasi sehingga seluruh CSS, JavaScript, tab, kuis, dan navigasi **Daftar Isi (`#anchor`)** di dalam file HTML berjalan 100% utuh, ditambah tombol **📑 Daftar Isi Otomatis**, **Zoom (`A-` / `A+`)**, **Cetak (`🖨️`)**, dan **Layar Penuh Browser (`⛶`)**.
2. **Anamnesis Digital (Hak Akses Individual per Peserta)**:
   - Admin dapat **memberikan atau mencabut hak akses secara individual** dengan memilih nama peserta yang memesan fitur ini (tab **Anamnesis -> 🔑 Hak Akses Peserta** atau langsung di tabel **Peserta**).
   - Dilengkapi basis pengetahuan klinis berisi **21 Diagnosa Medis**, **30 Diagnosa Keperawatan Standar (SDKI, SLKI, SIKI)**, dan **1.194 Tanda & Gejala (DS & DO)** lintas 14 sistem organ.
   - Mendukung pengisian **Tanda-Tanda Vital (TTV)**, **Hasil Laboratorium** (deteksi otomatis Tinggi/Rendah), dan **Hasil Radiologi & Diagnostik**, lalu menghasilkan **Diagnosa Medis**, **Kolaborasi Medis**, serta **Intervensi Keperawatan SIKI terstruktur (Observasi, Terapeutik, Edukasi, Kolaborasi)** + **Luaran SLKI** siap salin SOAP & cetak PDF.
3. **Berita Media Kredibel Indonesia di HAI Link (Subscribe Media)**:
   - Peserta dan Admin dapat berlangganan (*subscribe*) saluran media kredibel Indonesia (**ANTARA News**, **CNN Indonesia**, **CNBC Indonesia**) untuk kategori **Kesehatan, Olahraga, Politik, Ekonomi, dan Teknologi**, lengkap dengan gambar, judul, baca artikel penuh, serta bagikan ke HAI Link atau Facebook.
4. **Share Langsung ke Facebook dari HAI Link**:
   - Setiap postingan dan berita di **HAI Link** memiliki tombol **📘 Share ke Facebook** yang otomatis menyalin teks postingan beserta tautan HAI Link dan membuka dialog berbagi Facebook.
5. **WhatsApp Web Terintegrasi (Tampilan Ponsel Ringkas)**:
   - Dapat diakses dari ikon **📱** di bilah atas maupun sub-tab **📱 WhatsApp Web Ponsel** di dalam **HAI Link**, menampilkan bingkai ponsel modern dengan **Chat Cepat Peserta & Admin** serta peluncur **WA Web Live**.

---

## 2. Cara Upload ke GitHub Pages & Google Apps Script
1. Ekstrak `Haura-Institute-Portal-v4.zip`.
2. Unggah dan timpa seluruh file web (`index.html`, `style.css`, `db-config.js`, `anamnesis-data.js`, `app.js`, `manifest.json`, `sw.js`) ke repository GitHub Pages Anda.
3. Perbarui `Code.gs` di Google Apps Script (`https://script.google.com`) dengan file `Code.gs` terbaru lalu lakukan **Deploy -> Manage deployments -> Edit -> New version**.
