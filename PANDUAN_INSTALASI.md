# Panduan Lengkap Instalasi & Hosting (Dari Nol Sampai Online)
## Aplikasi Haura Institute & HAI Link (GitHub Pages + Google Drive Database)

---

### BAGIAN 1: Menyiapkan Database Google Drive & Google Apps Script (`Code.gs`)

1. **Login Akun Google**
   - Buka browser (Chrome) dan masuk ke akun Google Anda (`@gmail.com`).
2. **Buka Google Apps Script**
   - Kunjungi alamat: **https://script.google.com**
   - Klik tombol **New Project** (Proyek Baru) di pojok kiri atas.
3. **Tempelkan Kode `Code.gs`**
   - Hapus seluruh tulisan bawaan (`function myFunction() {}`) di layar editor.
   - Buka file `Code.gs` yang ada di dalam folder hasil ekstrak ZIP ini, salin seluruh isinya (`Ctrl+A` lalu `Ctrl+C`), kemudian tempelkan (`Ctrl+V`) ke editor Google Apps Script.
   - Klik ikon **Save** (Simpan) dan beri nama proyek: `Backend Haura Institute`.
4. **Deploy sebagai Web App**
   - Klik tombol biru **Deploy** di pojok kanan atas -> pilih **New deployment**.
   - Klik ikon roda gigi di sebelah *Select type* -> pilih **Web app**.
   - Isi pengaturan berikut dengan tepat:
     - **Description**: `API Database Haura Institute`
     - **Execute as**: `Me` (Saya)
     - **Who has access**: `Anyone` (Siapa saja) — *Wajib memilih Anyone agar aplikasi GitHub bisa terhubung!*
   - Klik **Deploy**.
5. **Izinkan Akses Google Drive & Spreadsheet**
   - Klik **Authorize access** -> pilih akun Google Anda.
   - Jika muncul peringatan *"Google hasn't verified this app"*, klik **Advanced** (Lanjutan) -> klik **Go to Backend Haura Institute (unsafe)** -> klik **Allow** (Izinkan).
6. **Salin URL Web App**
   - Anda akan mendapatkan **Web app URL** yang berakhiran `/exec` (contoh: `https://script.google.com/macros/s/AKfycb.../exec`).
   - **Simpan/Salin URL ini** untuk dimasukkan ke menu Pengaturan aplikasi nanti.
   - *Catatan: Saat pertama kali terhubung, sistem akan otomatis membuat folder `Haura_Institute_Database_Drive` dan file database `DB_Haura_Institute_Master` di Google Drive Anda.*

---

### BAGIAN 2: Membuat Akun GitHub & Meng-host Aplikasi Gratis

1. **Buat Akun GitHub**
   - Buka **https://github.com** dan klik **Sign up**.
   - Masukkan email aktif, buat kata sandi, buat username (contoh: `haurainstitute`), dan selesaikan verifikasi email.
2. **Buat Repository Baru**
   - Setelah masuk ke GitHub, klik tanda **`+`** di pojok kanan atas -> pilih **New repository**.
   - **Repository name**: isi dengan `portal-haura-institute`
   - Pilih **Public**.
   - Klik tombol hijau **Create repository**.
3. **Upload File Aplikasi**
   - Di halaman repository yang baru dibuat, klik tulisan **uploading an existing file**.
   - Ekstrak file `Haura-Institute-Portal.zip` di komputer/HP Anda terlebih dahulu.
   - Seret atau pilih **semua file** (`index.html`, `style.css`, `app.js`, `sw.js`, `manifest.json`, `Code.gs`, `PANDUAN_INSTALASI.md`) ke area upload GitHub.
   - Tunggu hingga seluruh file selesai terunggah, lalu klik tombol hijau **Commit changes**.
4. **Aktifkan GitHub Pages (Hosting Gratis HTTPS)**
   - Klik tab **Settings** pada repository Anda.
   - Di menu sebelah kiri, klik **Pages**.
   - Pada bagian **Branch**, ubah `None` menjadi **`main`** (atau `master`), biarkan folder `/ (root)`, lalu klik **Save**.
   - Tunggu sekitar 1–2 menit lalu refresh halaman tersebut. Akan muncul link publik aplikasi Anda, misalnya:
     `https://usernameanda.github.io/portal-haura-institute/`

---

### BAGIAN 3: Menghubungkan Aplikasi ke Database Google Drive

1. Buka link GitHub Pages aplikasi Anda di browser atau HP.
2. Login menggunakan akun Admin bawaan:
   - **Email**: `admin@haura.id`
   - **Kata Sandi**: `admin123`
3. Buka menu **Pengaturan (⚙️)** di bar bawah.
4. Tempelkan **Web App URL** dari Langkah 6 (Bagian 1) ke kolom **URL Web App Google Apps Script**.
5. Klik **Simpan Identitas & Database**, lalu klik tombol **☁️ Uji & Sinkronisasi ke Google Drive**.
6. Selesai! Seluruh data peserta, pelatihan, sertifikat QR, buku digital offline, keuangan, dan HAI Link kini tersimpan otomatis di Google Drive Anda dan dapat di-install ke layar utama HP (Add to Home Screen / Install App) sebagai aplikasi PWA.
