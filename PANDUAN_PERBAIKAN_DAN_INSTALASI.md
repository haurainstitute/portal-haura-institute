# Panduan Perbaikan & Pembaruan Portal Haura Institute (v3.0)

## 1. Ringkasan Perbaikan yang Dilakukan
1. **Perbaikan Bug Peserta Hilang Saat Daftar dari Device Lain (`Code.gs` + `app.js`)**:
   - **Penyebab sebelumnya**: Pada `Code.gs` lama, fungsi `saveCollection` langsung menjalankan `sheet.clearContents()` dan menimpa seluruh baris tabel `users` dengan array lokal dari browser pendaftar baru. Akibatnya, saat ada peserta baru mendaftar dari HP/perangkat lain yang belum memiliki cache peserta lama, seluruh peserta sebelumnya di Google Sheets ikut terhapus.
   - **Solusi baru**: Ditambahkan aksi khusus `registerUser` dan `upsertItem` di dalam blok `LockService.waitLock(25000)` pada `Code.gs`. Saat peserta baru mendaftar, aplikasi menarik data server terlebih dahulu, lalu hanya menambahkan objek peserta baru ke Google Sheets tanpa menghapus baris peserta lain.
2. **Alur Persetujuan Admin (`pending` -> `active` / `inactive`)**:
   - Setiap pendaftar baru otomatis mendapat status `pending` (**Butuh Persetujuan**) dan belum dapat login sebelum disetujui Admin.
   - Admin dapat menyetujui (`✓ Setujui`), menonaktifkan (`Nonaktifkan`), atau mengaktifkan kembali akun peserta langsung dari tab **Peserta**.
3. **Filter Dropdown Status Akun, Jenis Kelamin, & Angkatan**:
   - Tersedia dropdown filter **Status Akun** (`Semua Akun`, `Akun Aktif`, `Akun Nonaktif`, `Butuh Persetujuan`), dropdown **Jenis Kelamin** (`Semua`, `Laki-laki`, `Perempuan`), serta dropdown **Angkatan** (`1` – `25`).
4. **Dropdown Angkatan Berupa Nomor/Angka (`1` – `25`)**:
   - Pada form pendaftaran peserta maupun form tambah/edit peserta oleh Admin, kolom Angkatan menggunakan dropdown angka (`1`, `2`, `3`, ..., `25`).

---

## 2. Langkah Update Backend Google Apps Script (`Code.gs`) — WAJIB
1. Buka **https://script.google.com** dan masuk ke proyek **Backend Haura Institute** Anda.
2. Hapus seluruh isi `Code.gs` lama, lalu tempelkan seluruh kode baru dari file **`Code.gs`** di dalam ZIP ini.
3. Klik **Save (Ctrl+S)**.
4. Klik **Deploy** -> **Manage deployments** -> klik ikon **Pensil (Edit)** -> pada *Version* pilih **New version** -> klik **Deploy**.

---

## 3. Langkah Update File Website di GitHub Pages
1. Ekstrak file `Haura-Institute-Portal-Fixed.zip`.
2. Buka repository GitHub Anda, lalu upload dan timpa file berikut:
   - `index.html`
   - `style.css`
   - `db-config.js`
   - `app.js`
   - `manifest.json`
   - `sw.js`
3. Klik **Commit changes** dan tunggu 1–2 menit hingga GitHub Pages selesai memperbarui tampilan.
4. **Login Admin Default**:
   - **Email**: `admin@haura.id`
   - **Kata Sandi**: `admin123`
