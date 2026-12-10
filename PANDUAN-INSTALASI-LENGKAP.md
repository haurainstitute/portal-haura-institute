# PANDUAN INSTALASI & PEMBARUAN PORTAL HAURA INSTITUTE (v2.0)

---

## 1. FILE KHUSUS DATABASE (`db-config.js`) DI GITHUB
Aplikasi ini kini dilengkapi file khusus **`db-config.js`** agar Anda dapat mengganti database (URL Web App Google Apps Script) atau menambahkan **API Key Google Gemini** langsung dari GitHub tanpa perlu membongkar kode `app.js`:
1. Buka file **`db-config.js`** di repository GitHub Anda.
2. Klik ikon pensil (**Edit this file**).
3. Ganti nilai `GAS_WEBAPP_URL` dengan URL Google Apps Script Web App baru Anda (atau isi `GEMINI_API_KEY` jika ingin menghubungkan Google AI Studio).
4. Klik **Commit changes**.

---

## 2. MENYIAPKAN BACKEND GOOGLE APPS SCRIPT (`Code.gs`)
1. Buka **https://script.google.com** dan buka proyek Apps Script Anda.
2. Ganti seluruh isi `Code.gs` dengan kode terbaru dari file **`Code.gs`** di dalam ZIP ini.
3. Klik **Simpan (Ctrl + S)** -> **Terapkan (Deploy)** -> **Kelola deployment (Manage deployments)** -> ikon **Pensil (Edit)** -> pilih **Versi baru (New version)** -> **Terapkan (Deploy)**.

---

## 3. UPLOAD KE GITHUB PAGES
Upload seluruh 7 file web dari dalam folder ZIP ini ke repository GitHub Anda:
- `index.html`
- `style.css`
- `db-config.js`
- `app.js`
- `manifest.json`
- `sw.js`
- `Code.gs`

*Catatan Keamanan Data:* Seluruh akun peserta, foto profil, foto sampul, postingan HAI Link, sertifikat, dan data sebelumnya menggunakan kunci penyimpanan yang sama (`haura_institute_master_db_v2`) sehingga **tidak akan hilang** saat aplikasi diperbarui.

---

## 4. FITUR BARU YANG TERSEDIA
1. **Shop / PO Alkes & Keranjang Belanja**: Admin dapat menginput produk Alkes (Ready Stock maupun Pre-Order), peserta dapat memasukkan ke keranjang atau pesan langsung, serta memantau status pesanan.
2. **Notifikasi Latar Belakang PWA & Bar Atas Presisi**: Bar atas tetap ringkas 1 baris dengan ikon lonceng notifikasi pop-up dan pemantauan pesan/pembaruan otomatis di latar belakang.
3. **Meet Native Tanpa Pihak Ketiga**: Konferensi video/audio & berbagi layar internal berbasis WebRTC lengkap dengan penjadwalan dan pengaturan hak akses peserta (Semua / Per Angkatan / Per Pelatihan / Peserta Tertentu) oleh Admin.
4. **Telenursing dengan Rekomendasi AI Google Otomatis**: Setiap konsultasi SOAP/SBAR otomatis menghasilkan analisis & rekomendasi klinis keperawatan secara instan sambil menunggu balasan manual dari Admin/Ners Spesialis.
5. **Sertifikat Presisi (A4, A5, F4 — Portrait & Landscape) + Input Peserta Manual**: Mendukung perubahan ukuran kertas & orientasi proporsional, upload background manual, input peserta sertifikat tanpa akun, tata letak tanda tangan kiri & kanan dengan pas foto 3x4 (otomatis dari biodata atau kotak foto manual) berdampingan dengan QR Code validitas.
6. **HAI Music Full Durasi**: Mendukung pemutaran lagu penuh (> 30 detik sesuai durasi asli) melalui streaming Audius, input link audio/YouTube, maupun upload file audio lokal.
7. **Distribusi Buku Digital dengan Dropdown**: Admin dapat mengatur akses setiap modul (Semua Peserta, Per Pelatihan, Per Angkatan, atau Peserta Tertentu) menggunakan dropdown ringkas.
