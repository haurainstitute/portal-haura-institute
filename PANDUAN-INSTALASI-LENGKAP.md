# PANDUAN INSTALASI LENGKAP PORTAL HAURA INSTITUTE
(Dari Pembuatan Akun Google & GitHub Hingga Aplikasi Online Siap Pakai)

---

## BAGIAN 1: MENYIAPKAN DATABASE GOOGLE DRIVE & GOOGLE APPS SCRIPT (`Code.gs`)

Aplikasi ini sudah terhubung ke alamat Web App Anda:
`https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec`

Agar masalah **"Exception: Your input contains more than the maximum of 50000 characters in a single cell"** dan **"Gagal terhubung ke Google Drive"** tidak pernah muncul lagi, perbarui kode `Code.gs` Anda dengan langkah berikut:

1. Buka browser (Chrome) dan masuk ke akun Google Anda.
2. Buka alamat: **https://script.google.com**
3. Buka proyek Apps Script yang sudah Anda buat sebelumnya (atau buat proyek baru jika belum ada).
4. Hapus seluruh kode lama di editor `Code.gs`.
5. Buka file **`Code.gs`** yang ada di dalam folder ZIP ini, salin (*Copy*) seluruh isinya, lalu tempel (*Paste*) ke editor `Code.gs` di Google Apps Script.
6. Klik ikon **Simpan (Save / Ctrl + S)**.
7. **Penting (Agar URL Anda tetap sama dan versi baru aktif):**
   - Klik tombol biru **Terapkan (Deploy)** di kanan atas -> pilih **Kelola deployment (Manage deployments)**.
   - Klik ikon **Pensil (Edit)** pada deployment aktif Anda.
   - Pada bagian **Versi (Version)**, pilih **Versi baru (New version)**.
   - Pastikan **Yang menjalankan (Execute as)** = **Saya (Me)** dan **Yang memiliki akses (Who has access)** = **Siapa saja (Anyone)**.
   - Klik **Terapkan (Deploy)**.
   - Jika diminta **Otorisasi Akses (Authorize Access)**: klik *Review Permissions* -> pilih akun Google Anda -> klik *Advanced (Lanjutan)* -> klik *Go to ... (unsafe)* -> klik **Allow (Izinkan)**.

---

## BAGIAN 2: MEMBUAT AKUN GITHUB & MENG-HOSTING APLIKASI GRATIS

1. **Buat Akun GitHub:**
   - Buka **https://github.com** dan klik **Sign up**.
   - Masukkan email aktif, buat password, buat username (misal: `haurainstitute`), lalu selesaikan verifikasi email.

2. **Buat Repository (Tempat Menyimpan File Aplikasi):**
   - Setelah masuk ke GitHub, klik tanda **`+`** di pojok kanan atas -> pilih **New repository**.
   - Isi **Repository name**, misalnya: `portal-haura-institute`
   - Pilih **Public**.
   - Klik tombol hijau **Create repository**.

3. **Upload File Aplikasi dari ZIP:**
   - Ekstrak terlebih dahulu file `haura-institute-portal.zip` di HP atau laptop Anda sehingga muncul 6 file utama:
     - `index.html`
     - `style.css`
     - `app.js`
     - `manifest.json`
     - `sw.js`
     - `Code.gs`
   - Di halaman repository GitHub yang baru dibuat, klik tulisan **uploading an existing file**.
   - Seret atau pilih ke-5 file web (`index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`) ke kotak upload.
   - Tunggu hingga seluruh file selesai terunggah, lalu klik tombol hijau **Commit changes**.

4. **Aktifkan GitHub Pages (Agar Menjadi Link Website & Aplikasi PWA):**
   - Di dalam repository tersebut, klik tab **Settings** (ikon roda gigi di menu atas repository).
   - Di menu sebelah kiri, klik **Pages**.
   - Pada bagian **Build and deployment -> Branch**, ubah dari `None` menjadi **`main`** (dan folder `/ (root)`), lalu klik **Save**.
   - Tunggu sekitar 1–2 menit, lalu refresh halaman **Settings -> Pages**.
   - Akan muncul alamat website resmi Anda di bagian atas, contohnya:
     `https://usernameanda.github.io/portal-haura-institute/`

---

## BAGIAN 3: CARA LOGIN & KONFIGURASI AWAL SETELAH LAUNCHING

1. Buka link GitHub Pages Anda di browser HP atau laptop.
2. Klik **Masuk Akun**:
   - **Username Admin:** `admin`
   - **Password Admin:** `1234`
   *(Segera ganti password admin melalui menu foto profil -> Edit Biodata Lengkap demi keamanan).*
3. **Konfigurasi Awal yang Disarankan:**
   - Masuk ke tab **Lembaga** (ikon ⚙️ di bar bawah): Upload **Logo Resmi** (otomatis mengubah ikon tab browser & ikon instalasi aplikasi PWA di HP), isi alamat lembaga, struktur pimpinan, dan link/upload video dashboard awal.
   - Masuk ke tab **Set Sertifikat** (ikon 📜 di bar bawah): Upload **Tanda Tangan Kiri & Kanan**, atur nama penanda tangan, nomor sertifikat default, serta program pelatihan beserta daftar unit kompetensinya.
   - Untuk menginstal ke layar utama HP Android/iPhone: buka link website di Chrome/Safari -> ketuk menu titik tiga / Share -> pilih **Tambahkan ke Layar Utama (Add to Home Screen)**.
