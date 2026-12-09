/**
 * HAURA INSTITUTE & HAI LINK - FRONTEND APPLICATION ENGINE (app.js)
 * Offline-First (IndexedDB + LocalStorage) + Auto Sync Google Apps Script (Drive & Sheets)
 */

const DB_NAME = 'HauraInstituteDB_v1';
const DB_STORE = 'kv_store';
const STATE_KEY = 'HAURA_PORTAL_MASTER_STATE_V1';
const SESSION_KEY = 'HAURA_PORTAL_SESSION_USER_ID';
const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec';

// ==========================================
// 1. INDEXEDDB WRAPPER (OFFLINE STORAGE)
// ==========================================
const LocalDB = {
  db: null,
  async init() {
    return new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = () => resolve(null);
    });
  },
  async get(key) {
    if (this.db) {
      return new Promise((resolve) => {
        const tx = this.db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    }
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  },
  async set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    if (this.db) {
      return new Promise((resolve) => {
        const tx = this.db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).put(val, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
    return true;
  }
};

// ==========================================
// 2. DEFAULT SEED DATA (33 FITUR + BERITA & GALERI)
// ==========================================
function getDefaultState() {
  return {
    config: {
      appName: 'Haura Institute',
      appSubtitle: 'Lembaga Pelatihan Kesehatan, E-Sertifikat QR, Buku Digital & HAI Link',
      appLogo: '',
      adminWhatsapp: '6281337593523',
      gasUrl: DEFAULT_GAS_URL,
      promoVideoTitle: 'Profil & Workshop Praktik Klinis Haura Institute',
      promoVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      promoVideoType: 'mp4',
      certConfig: {
        headerTitle: 'SERTIFIKAT KOMPETENSI & PELATIHAN',
        subHeader: 'Diberikan secara resmi oleh Haura Institute sebagai bukti kelulusan pelatihan klinis:',
        directorName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        directorTitle: 'Direktur Haura Institute',
        partnerName: 'Mitra Fasilitas Pelayanan Kesehatan',
        partnerLogo: '',
        signatureImg: '',
        stampImg: ''
      }
    },
    users: [
      {
        id: 'USR-ADMIN-01',
        name: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        email: 'admin@haurainstitute.id',
        phone: '081337593523',
        password: 'admin123',
        role: 'admin',
        institution: 'Haura Institute',
        profession: 'Direktur & Instruktur Klinis',
        avatar: '',
        bio: 'Direktur Haura Institute | Praktisi & Dosen Keperawatan',
        joinedAt: '2026-01-01'
      },
      {
        id: 'USR-PESERTA-01',
        name: 'Ns. Siti Rahmawati, S.Kep.',
        email: 'peserta@haura.id',
        phone: '081234567890',
        password: 'peserta123',
        role: 'peserta',
        institution: 'RSUD Provinsi NTB',
        profession: 'Perawat Klinis',
        avatar: '',
        bio: 'Alumni Workshop Perawatan Luka & Tindakan Kolaboratif Haura Institute',
        joinedAt: '2026-02-10'
      }
    ],
    trainings: [
      {
        id: 'TRN-001',
        title: 'Workshop Perawatan Luka Modern & Penjahitan (Suturing)',
        batch: 'Batch VIII - Tahun 2026',
        schedule: '10 Pertemuan (Bimtek Hari Pertama + Praktik & Evaluasi)',
        location: 'Haura Institute Center, Bagu - Lombok Tengah',
        fee: 850000,
        quota: 25,
        status: 'Dibuka',
        description: 'Pelatihan intensif tindakan keperawatan mandiri: pengkajian luka modern (TIME), pemilihan dressing, debridement konservatif, dan teknik penjahitan luka dasar.'
      },
      {
        id: 'TRN-002',
        title: 'Pelatihan Tindakan Kolaboratif Klinis (IV Line, Injeksi & Sampling)',
        batch: 'Batch IX - Tahun 2026',
        schedule: '10 Pertemuan (Bimtek + Praktik Laboratorium & Evaluasi)',
        location: 'Haura Institute Center, Bagu - Lombok Tengah',
        fee: 750000,
        quota: 30,
        status: 'Dibuka',
        description: 'Penguasaan pemasangan infus (IV Cannulation), injeksi IV/IM/SC/IC aman, serta pengambilan sampel darah vena dan arteri sesuai standar keselamatan pasien.'
      }
    ],
    enrollments: [
      {
        id: 'ENR-001',
        userId: 'USR-PESERTA-01',
        trainingId: 'TRN-001',
        status: 'Disetujui',
        paymentProof: '',
        registeredAt: '2026-02-12'
      }
    ],
    certificates: [
      {
        id: 'CERT-2026-001',
        certNumber: 'HI/CERT/2026/001',
        userId: 'USR-PESERTA-01',
        recipientName: 'Ns. Siti Rahmawati, S.Kep.',
        trainingTitle: 'Workshop Perawatan Luka Modern & Penjahitan (Suturing)',
        skpInfo: '10 Pertemuan / 32 JPL Praktik Klinis',
        issueDate: '2026-03-01',
        predicate: 'SANGAT KOMPETEN',
        status: 'Valid'
      }
    ],
    books: [
      {
        id: 'BOOK-001',
        trainingId: 'TRN-001',
        title: 'Modul Saku Perawatan Luka Modern (TIME Management)',
        author: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        category: 'Tindakan Mandiri',
        coverColor: '#0d9488',
        content: `BAB 1. KONSEP DASAR PENYEMBUHAN LUKA\n\nPenyembuhan luka adalah proses fisiologis dinamis yang meliputi fase hemostasis, inflamasi, proliferasi, dan maturasi/remodeling.\n\nBAB 2. PENGKAJIAN LUKA METODE TIME\n1. T (Tissue Management): Identifikasi jaringan nekrotik (eschar/slough) dan lakukan debridement sesuai kewenangan klinis.\n2. I (Infection / Inflammation Control): Evaluasi tanda infeksi lokal maupun sistemik, lakukan pencucian luka dengan cairan non-sitotoksik.\n3. M (Moisture Balance): Pertahankan kelembaban optimal (moist wound healing) menggunakan modern dressing seperti hydrocolloid, foam, alginate, atau hydrogel.\n4. E (Edge of Wound): Observasi epitelisasi tepi luka dan lindungi kulit periwound.\n\nBAB 3. PRINSIP STERILITAS PENJAHITAN LUKA\nPastikan asepsis area kerja, infiltrasi anestesi lokal yang adekuat, pemilihan benang (absorbable vs non-absorbable), dan edukasi perawatan luka di rumah.`
      },
      {
        id: 'BOOK-002',
        trainingId: 'TRN-002',
        title: 'Panduan Praktis Akses Vena, Injeksi & Sampling Darah',
        author: 'Tim Instruktur Haura Institute',
        category: 'Tindakan Kolaboratif',
        coverColor: '#0284c7',
        content: `BAB 1. PRINSIP 7 BENAR PEMBERIAN OBAT\nBenar Pasien, Benar Obat, Benar Dosis, Benar Rute, Benar Waktu, Benar Informasi, dan Benar Dokumentasi.\n\nBAB 2. PEMASANGAN INFUS (IV CANNULATION)\nPilih ukuran abocath sesuai kebutuhan terapi cairan dan kondisi vena pasien. Lakukan desinfeksi sirkuler dari dalam ke luar dan tunggu hingga kering sebelum insersi pada sudut 15-30 derajat.\n\nBAB 3. SAMPLING DARAH VENA & ARTERI\nPada pengambilan darah arteri (AGD), wajib melakukan Modified Allen Test terlebih dahulu untuk memastikan sirkulasi kolateral arteri ulnaris adekuat.`
      }
    ],
    news: [
      {
        id: 'NEWS-001',
        title: 'Pembukaan Pendaftaran Workshop Perawatan Luka Modern & Tindakan Kolaboratif Batch Terbaru',
        category: 'Pengumuman Resmi',
        date: '2026-12-08',
        author: 'Admin Haura Institute',
        image: '',
        content: 'Haura Institute resmi membuka pendaftaran pelatihan keterampilan klinis bagi perawat dan mahasiswa keperawatan. Program dilaksanakan selama 10 sesi pertemuan diawali Bimbingan Teknis (Bimtek) pada hari pertama, diikuti praktik langsung dan evaluasi kompetensi setiap selesai modul tindakan kolaboratif maupun tindakan mandiri. Peserta lulus akan mendapatkan E-Sertifikat terverifikasi QR Code dan akses modul buku digital offline.'
      },
      {
        id: 'NEWS-002',
        title: 'Implementasi E-Sertifikat QR Code & Sistem Buku Digital Offline untuk Alumni',
        category: 'Inovasi Layanan',
        date: '2026-12-05',
        author: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        image: '',
        content: 'Guna menjamin keaslian dokumen pelatihan dan memudahkan akses pembelajaran di fasilitas pelayanan kesehatan, seluruh sertifikat lulusan Haura Institute kini dilengkapi QR Code verifikasi publik instan serta modul saku digital yang dapat dibaca penuh tanpa koneksi internet.'
      }
    ],
    gallery: [
      {
        id: 'GAL-001',
        title: 'Bimtek & Praktik Perawatan Luka Modern',
        date: '2026-11-24',
        location: 'Lab Klinis Haura Institute, Bagu',
        description: 'Sesi bimbingan teknis pengkajian luka metode TIME dan pemilihan balutan modern bersama instruktur klinis.',
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g1' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230f766e'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g1)'/%3E%3Ccircle cx='650' cy='110' r='140' fill='rgba(255,255,255,0.06)'/%3E%3Ctext x='60' y='210' font-family='sans-serif' font-size='34' font-weight='bold' fill='%23ffffff'%3EBimtek Perawatan Luka Modern%3C/text%3E%3Ctext x='60' y='260' font-family='sans-serif' font-size='20' fill='%2399f6e4'%3EHaura Institute Clinical Skills Workshop%3C/text%3E%3Ctext x='60' y='310' font-family='sans-serif' font-size='16' fill='%23cbd5e1'%3EPraktik langsung &amp; evaluasi kompetensi terstruktur%3C/text%3E%3C/svg%3E"
      },
      {
        id: 'GAL-002',
        title: 'Praktik Tindakan Kolaboratif: IV Cannulation & Sampling',
        date: '2026-11-28',
        location: 'Haura Institute Center, Lombok Tengah',
        description: 'Simulasi dan evaluasi prosedur pemasangan infus, injeksi aman, dan pengambilan sampel darah.',
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g2' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230369a1'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g2)'/%3E%3Ccircle cx='160' cy='390' r='150' fill='rgba(255,255,255,0.06)'/%3E%3Ctext x='60' y='210' font-family='sans-serif' font-size='34' font-weight='bold' fill='%23ffffff'%3ETindakan Kolaboratif Klinis%3C/text%3E%3Ctext x='60' y='260' font-family='sans-serif' font-size='20' fill='%23bae6fd'%3EIV Cannulation • Injeksi • Blood Sampling%3C/text%3E%3Ctext x='60' y='310' font-family='sans-serif' font-size='16' fill='%23cbd5e1'%3EStandar keselamatan pasien &amp; pendampingan mentor%3C/text%3E%3C/svg%3E"
      },
      {
        id: 'GAL-003',
        title: 'Penyerahan E-Sertifikat QR & Yudisium Angkatan',
        date: '2026-12-02',
        location: 'Aula Haura Institute, Bagu',
        description: 'Dokumentasi kelulusan peserta workshop klinis beserta penerbitan E-Sertifikat resmi terverifikasi QR.',
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g3' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23047857'/%3E%3Cstop offset='100%25' stop-color='%231e293b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g3)'/%3E%3Ccircle cx='620' cy='380' r='160' fill='rgba(255,255,255,0.06)'/%3E%3Ctext x='60' y='210' font-family='sans-serif' font-size='34' font-weight='bold' fill='%23ffffff'%3EYudisium &amp; E-Sertifikat QR%3C/text%3E%3Ctext x='60' y='260' font-family='sans-serif' font-size='20' fill='%23a7f3d0'%3EAlumni Kompeten Haura Institute%3C/text%3E%3Ctext x='60' y='310' font-family='sans-serif' font-size='16' fill='%23cbd5e1'%3ETerintegrasi dengan portal alumni HAI Link%3C/text%3E%3C/svg%3E"
      }
    ],
    telenursing: [
      {
        id: 'TLN-001',
        userId: 'USR-PESERTA-01',
        userName: 'Ns. Siti Rahmawati, S.Kep.',
        createdAt: '2026-03-04 09:15',
        situation: 'Pasien post-op hari ke-3 dengan luka insisi abdomen sepanjang 8 cm, tampak kemerahan ringan di tepi luka dan eksudat serosa minimal.',
        background: 'Riwayat DM tipe 2 terkontrol, GDS pagi ini 142 mg/dL, tidak ada demam (Suhu 36.8°C).',
        assessment: 'Risiko infeksi lokal ringan, fase inflamasi akhir menuju proliferasi, kelembaban luka perlu dijaga.',
        recommendation: 'Mohon arahan pemilihan modern dressing yang paling tepat antara foam dressing tipis atau hydrocolloid.',
        status: 'Dijawab Instruktur',
        adminReply: 'Sangat baik pengkajian SBAR-nya. Untuk eksudat serosa minimal dengan tepi kemerahan ringan, gunakan Polyurethane Foam tipis atau Hydrocolloid transparan setelah dicuci NaCl 0.9% + PHMB. Evaluasi ulang dalam 48 jam dan pertahankan GDS < 150 mg/dL.'
      }
    ],
    stories: [
      {
        id: 'STR-001',
        userId: 'USR-ADMIN-01',
        userName: 'Haura Institute',
        caption: 'Pembukaan Bimtek Group Terbaru! Semangat sejawat perawat.',
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 420'%3E%3Cdefs%3E%3ClinearGradient id='s' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230d9488'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='420' fill='url(%23s)'/%3E%3Ctext x='24' y='180' font-family='sans-serif' font-size='24' font-weight='bold' fill='white'%3EHAURA%3C/text%3E%3Ctext x='24' y='212' font-family='sans-serif' font-size='22' font-weight='bold' fill='%235eead4'%3EINSTITUTE%3C/text%3E%3Ctext x='24' y='250' font-family='sans-serif' font-size='13' fill='%23e2e8f0'%3EBimtek &amp; Praktik Klinis%3C/text%3E%3C/svg%3E",
        createdAt: Date.now()
      }
    ],
    posts: [
      {
        id: 'PST-001',
        userId: 'USR-ADMIN-01',
        userName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        userRole: 'admin',
        text: 'Selamat datang di HAI Link — Jejaring Alumni & Peserta Haura Institute! Silakan bagikan dokumentasi kegiatan klinis, diskusi kasus keperawatan, atau dengarkan musik relaksasi sembari membaca buku digital.',
        image: '',
        musicTitle: 'Relaksasi Klinik & Fokus Belajar',
        musicArtist: 'Haura Ambient Studio',
        musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        likes: ['USR-PESERTA-01'],
        comments: [
          {
            id: 'CMT-001',
            userId: 'USR-PESERTA-01',
            userName: 'Ns. Siti Rahmawati, S.Kep.',
            text: 'Terima kasih banyak ilmunya Ns. Ahmad, sangat bermanfaat saat praktik di ruangan!',
            createdAt: '2026-03-02 14:20'
          }
        ],
        createdAt: '2026-03-02 10:00'
      }
    ],
    messages: [
      {
        id: 'MSG-001',
        fromId: 'USR-ADMIN-01',
        toId: 'USR-PESERTA-01',
        text: 'Halo Ns. Siti, E-Sertifikat Workshop Perawatan Luka Anda sudah terbit dan bisa diunduh di menu Sertifikat.',
        createdAt: '2026-03-01 16:00'
      }
    ],
    finance: [
      {
        id: 'FIN-001',
        date: '2026-03-01',
        type: 'Pemasukan',
        category: 'Biaya Pelatihan Peserta',
        description: 'Registrasi Workshop Luka - Ns. Siti Rahmawati',
        amount: 850000
      },
      {
        id: 'FIN-002',
        date: '2026-03-02',
        type: 'Pengeluaran',
        category: 'Bahan Habis Pakai (BHP) Praktik',
        description: 'Pembelian Manekin Suturing, Benang Silk & Modern Dressing',
        amount: 320000
      }
    ],
    investments: [
      {
        id: 'INV-001',
        goalName: 'Dana Pendidikan & Sekolah Anak',
        targetAmount: 50000000,
        currentAmount: 12500000,
        monthlyPlan: 1000000,
        instrument: 'Tabungan Emas & Reksadana Pasar Uang Syariah',
        notes: 'Alokasi rutin bulanan untuk persiapan pendidikan jangka panjang.'
      }
    ]
  };
}

let STATE = getDefaultState();
let CURRENT_USER = null;
let ACTIVE_TAB = 'dashboard';
let CHAT_TARGET_ID = null;
let DEFERRED_INSTALL_PROMPT = null;
let LAST_SYNC_INFO = { status: 'online', text: 'Online', spreadsheetUrl: '', folderUrl: '' };

// ==========================================
// 3. UTILITIES (COMPRESS IMAGE, FORMAT, TOAST, BRANDING)
// ==========================================
function showToast(msg) {
  const box = document.getElementById('toastContainer');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 250);
  }, 3000);
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function compressImageFile(file, maxWidth = 720, quality = 0.72) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(e.target.result);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function applyBrandBranding() {
  const appName = STATE.config.appName || 'Haura Institute';
  const appSub = STATE.config.appSubtitle || 'Portal Pelatihan Kesehatan, E-Sertifikat QR, Buku Digital & HAI Link';
  const logo = STATE.config.appLogo || '';

  const authLogo = document.getElementById('authBrandLogo');
  const topLogo = document.getElementById('topBrandLogo');
  const authTitle = document.getElementById('authBrandTitle');
  const authSubtitle = document.getElementById('authBrandSubtitle');
  const topTitle = document.getElementById('topBrandTitle');

  if (authTitle) authTitle.textContent = appName;
  if (authSubtitle) authSubtitle.textContent = appSub;
  if (topTitle) topTitle.textContent = appName;
  document.title = `${appName} — Portal Pelatihan, E-Sertifikat & HAI Link`;

  if (logo) {
    if (authLogo) authLogo.innerHTML = `<img src="${logo}" alt="Logo ${escapeHtml(appName)}" />`;
    if (topLogo) topLogo.innerHTML = `<img src="${logo}" alt="Logo ${escapeHtml(appName)}" />`;

    const fav = document.getElementById('appFavicon');
    const apple = document.getElementById('appAppleTouchIcon');
    if (fav) {
      fav.type = 'image/jpeg';
      fav.href = logo;
    }
    if (apple) {
      apple.href = logo;
    }

    try {
      const dynamicManifest = {
        name: `${appName} - Portal Pelatihan & HAI Link`,
        short_name: appName.slice(0, 16),
        description: appSub,
        start_url: window.location.href.split('#')[0],
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#0d9488',
        orientation: 'portrait-primary',
        icons: [
          { src: logo, sizes: '192x192', type: 'image/jpeg', purpose: 'any maskable' },
          { src: logo, sizes: '512x512', type: 'image/jpeg', purpose: 'any maskable' }
        ]
      };
      const blob = new Blob([JSON.stringify(dynamicManifest)], { type: 'application/manifest+json' });
      const manifestUrl = URL.createObjectURL(blob);
      const manifestLink = document.getElementById('appManifestLink');
      if (manifestLink) manifestLink.setAttribute('href', manifestUrl);
    } catch (e) {}
  } else {
    const initials = appName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() || 'HI';
    if (authLogo) authLogo.textContent = initials;
    if (topLogo) topLogo.textContent = initials;
  }
}

async function saveState(triggerCloudSync = true) {
  await LocalDB.set(STATE_KEY, STATE);
  if (triggerCloudSync && STATE.config.gasUrl) {
    syncToGoogleDrive(false);
  }
}

// ==========================================
// 4. GOOGLE APPS SCRIPT CLOUD SYNC
// ==========================================
function updateSyncIndicator(mode, label) {
  LAST_SYNC_INFO.status = mode;
  LAST_SYNC_INFO.text = label;
  const dot = document.getElementById('syncDot');
  const txt = document.getElementById('syncText');
  if (dot) {
    dot.className = 'dot' + (mode === 'offline' ? ' offline' : mode === 'syncing' ? ' syncing' : '');
  }
  if (txt) txt.textContent = label;
}

async function pullFromGoogleDrive(notify = false) {
  const gasUrl = (STATE.config.gasUrl || DEFAULT_GAS_URL).trim();
  if (!gasUrl) {
    updateSyncIndicator('offline', navigator.onLine ? 'Lokal' : 'Offline');
    return;
  }
  if (!navigator.onLine) {
    updateSyncIndicator('offline', 'Offline');
    return;
  }
  updateSyncIndicator('syncing', 'Menarik...');
  try {
    const res = await fetch(`${gasUrl}?action=pull&t=${Date.now()}`);
    const data = await res.json();
    if (data && data.status === 'ok') {
      LAST_SYNC_INFO.spreadsheetUrl = data.spreadsheetUrl || '';
      LAST_SYNC_INFO.folderUrl = data.folderUrl || '';
      if (data.state && typeof data.state === 'object') {
        const currentGas = STATE.config.gasUrl || DEFAULT_GAS_URL;
        STATE = { ...getDefaultState(), ...data.state };
        STATE.config.gasUrl = data.state.config?.gasUrl || currentGas;
        await LocalDB.set(STATE_KEY, STATE);
        applyBrandBranding();
        if (CURRENT_USER) {
          CURRENT_USER = STATE.users.find((u) => u.id === CURRENT_USER.id) || CURRENT_USER;
          renderActiveTab();
        } else {
          renderFrontNewsAndGallery();
        }
      }
      updateSyncIndicator('online', 'Drive Sync');
      if (notify) showToast('✅ Data berhasil disinkronkan dari Google Drive!');
    } else {
      updateSyncIndicator('offline', 'Gagal Sync');
    }
  } catch (err) {
    updateSyncIndicator('offline', 'Mode Offline');
    if (notify) showToast('⚠️ Tidak dapat menjangkau Google Apps Script. Menggunakan database lokal.');
  }
}

async function syncToGoogleDrive(notify = true) {
  const gasUrl = (STATE.config.gasUrl || DEFAULT_GAS_URL).trim();
  if (!gasUrl) {
    updateSyncIndicator('offline', 'Lokal');
    if (notify) showToast('ℹ️ URL Google Apps Script belum diisi.');
    return;
  }
  if (!navigator.onLine) {
    updateSyncIndicator('offline', 'Offline');
    if (notify) showToast('📴 Sedang offline. Data aman di perangkat & akan tersinkron saat online.');
    return;
  }
  updateSyncIndicator('syncing', 'Menyimpan...');
  try {
    const res = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'sync', state: STATE })
    });
    const data = await res.json();
    if (data && data.status === 'ok') {
      LAST_SYNC_INFO.spreadsheetUrl = data.spreadsheetUrl || '';
      LAST_SYNC_INFO.folderUrl = data.folderUrl || '';
      updateSyncIndicator('online', 'Tersimpan');
      if (notify) showToast('✅ Berhasil disimpan ke Google Drive & Sheets!');
    } else {
      updateSyncIndicator('offline', 'Error Sync');
    }
  } catch (err) {
    updateSyncIndicator('offline', 'Offline');
  }
}

// ==========================================
// 5. INITIALIZATION & AUTHENTICATION
// ==========================================
window.addEventListener('DOMContentLoaded', async () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    DEFERRED_INSTALL_PROMPT = e;
    const btn = document.getElementById('btnInstallPwa');
    if (btn) btn.classList.remove('hidden');
  });

  await LocalDB.init();
  const saved = await LocalDB.get(STATE_KEY);
  if (saved && saved.users) {
    STATE = { ...getDefaultState(), ...saved };
    if (!STATE.config.gasUrl) STATE.config.gasUrl = DEFAULT_GAS_URL;
  } else {
    await LocalDB.set(STATE_KEY, STATE);
  }

  applyBrandBranding();
  setupAuthEvents();
  setupGlobalControls();

  const savedUserId = localStorage.getItem(SESSION_KEY);
  if (savedUserId) {
    const found = STATE.users.find((u) => u.id === savedUserId);
    if (found) {
      CURRENT_USER = found;
      bootPortal();
    } else {
      renderPromoVideo();
      renderFrontNewsAndGallery();
    }
  } else {
    renderPromoVideo();
    renderFrontNewsAndGallery();
  }

  if (STATE.config.gasUrl && navigator.onLine) {
    pullFromGoogleDrive(false);
  }
});

function setupAuthEvents() {
  document.querySelectorAll('.auth-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.authTab;
      document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
      document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
      document.getElementById('publicVerifyBox').classList.toggle('hidden', tab !== 'verify');
    });
  });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const idVal = document.getElementById('loginIdentifier').value.trim().toLowerCase();
    const pwVal = document.getElementById('loginPassword').value.trim();

    const user = STATE.users.find(
      (u) =>
        (u.email.toLowerCase() === idVal ||
          u.phone.replace(/\s+/g, '') === idVal ||
          u.name.toLowerCase() === idVal) &&
        u.password === pwVal
    );
    if (!user) {
      showToast('❌ Email / No. HP atau kata sandi salah.');
      return;
    }
    CURRENT_USER = user;
    localStorage.setItem(SESSION_KEY, user.id);
    showToast(`👋 Selamat datang, ${user.name}!`);
    bootPortal();
  });

  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const institution = document.getElementById('regInstitution').value.trim();
    const profession = document.getElementById('regProfession').value;
    const password = document.getElementById('regPassword').value.trim();

    if (STATE.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      showToast('⚠️ Email sudah terdaftar. Silakan masuk.');
      return;
    }

    const newUser = {
      id: 'USR-' + Date.now(),
      name,
      email,
      phone,
      password,
      role: 'peserta',
      institution,
      profession,
      avatar: '',
      bio: `${profession} di ${institution}`,
      joinedAt: new Date().toISOString().slice(0, 10)
    };
    STATE.users.push(newUser);
    await saveState(true);
    CURRENT_USER = newUser;
    localStorage.setItem(SESSION_KEY, newUser.id);
    showToast('🎉 Pendaftaran berhasil! Selamat datang di Haura Institute.');
    bootPortal();
  });

  document.getElementById('btnPublicCheckCert').addEventListener('click', () => {
    const code = document.getElementById('publicCertInput').value.trim();
    renderPublicCertResult(code);
  });

  document.getElementById('btnStartPublicScanner').addEventListener('click', () => {
    startQrScanner('publicQrReader', (decodedText) => {
      document.getElementById('publicCertInput').value = decodedText;
      renderPublicCertResult(decodedText);
    });
  });
}

function renderPublicCertResult(rawQuery) {
  const box = document.getElementById('publicVerifyResult');
  if (!rawQuery) {
    box.innerHTML = '<div class="glass-subcard" style="color:#be123c;font-size:0.82rem;">Masukkan nomor sertifikat terlebih dahulu.</div>';
    return;
  }
  const q = rawQuery.toUpperCase();
  const cert = STATE.certificates.find(
    (c) => q.includes(c.certNumber.toUpperCase()) || q.includes(c.id.toUpperCase())
  );
  if (!cert) {
    box.innerHTML = `<div class="glass-subcard" style="border-left:4px solid #e11d48;">
      <strong style="color:#be123c;">❌ Sertifikat Tidak Ditemukan</strong>
      <p style="font-size:0.8rem;color:#475569;margin-top:4px;">Nomor <b>${escapeHtml(rawQuery)}</b> tidak terdaftar pada database resmi ${escapeHtml(STATE.config.appName)}.</p>
    </div>`;
    return;
  }
  box.innerHTML = `<div class="glass-subcard" style="border-left:4px solid #059669;background:#ecfdf5;">
    <span class="badge badge-emerald">✅ TERVERIFIKASI RESMI</span>
    <h4 style="margin:6px 0 4px;font-size:0.95rem;color:#064e3b;">${escapeHtml(cert.recipientName)}</h4>
    <p style="font-size:0.8rem;color:#065f46;"><b>No. Sertifikat:</b> ${escapeHtml(cert.certNumber)}</p>
    <p style="font-size:0.8rem;color:#065f46;"><b>Pelatihan:</b> ${escapeHtml(cert.trainingTitle)}</p>
    <p style="font-size:0.8rem;color:#065f46;"><b>Predikat:</b> ${escapeHtml(cert.predicate)} • <b>Terbit:</b> ${escapeHtml(cert.issueDate)}</p>
  </div>`;
}

// ==========================================
// 6. FRONT DASHBOARD: PROMO VIDEO + BERITA & GALERI
// ==========================================
function pauseFrontPromoVideo() {
  const v = document.getElementById('promoVideoEl');
  if (v && !v.paused) {
    try { v.pause(); } catch (e) {}
  }
}

function renderPromoVideo() {
  const container = document.getElementById('promoMediaContainer');
  const badge = document.getElementById('promoVideoBadge');
  if (!container) return;

  badge.textContent = '🎬 ' + (STATE.config.promoVideoTitle || 'Profil Haura Institute');
  const url = STATE.config.promoVideoUrl || '';

  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    let vidId = '';
    if (url.includes('v=')) vidId = url.split('v=')[1].split('&')[0];
    else if (url.includes('youtu.be/')) vidId = url.split('youtu.be/')[1].split('?')[0];
    container.innerHTML = `<iframe src="https://www.youtube.com/embed/${vidId}?autoplay=1&loop=1&playlist=${vidId}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  } else {
    container.innerHTML = `<video id="promoVideoEl" src="${escapeHtml(url)}" autoplay playsinline loop></video>`;
    const v = document.getElementById('promoVideoEl');
    if (v) {
      v.muted = false;
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
        const btnMute = document.getElementById('btnToggleMute');
        if (btnMute) btnMute.textContent = '🔇 Ketuk Aktifkan Suara';
      });
    }
  }
}

function renderFrontNewsAndGallery() {
  const host = document.getElementById('frontNewsGallerySection');
  if (!host) return;
  const newsList = (STATE.news || []).slice(0, 3);
  const galleryList = (STATE.gallery || []).slice(0, 6);

  host.innerHTML = `
    <div class="glass-card" style="padding:18px;margin-top:4px;">
      <div class="section-title">
        <span>📰 Berita &amp; Informasi Terkini</span>
        <span class="badge badge-teal">${(STATE.news || []).length} Berita</span>
      </div>
      ${newsList.length ? newsList.map((n) => `
        <article class="news-card">
          ${n.image ? `<img src="${n.image}" alt="${escapeHtml(n.title)}" class="news-cover" />` : ''}
          <div class="news-body">
            <div class="news-meta">
              <span class="badge badge-blue">${escapeHtml(n.category || 'Berita')}</span>
              <span>📅 ${escapeHtml(n.date || '')}</span>
            </div>
            <h3 class="news-title">${escapeHtml(n.title)}</h3>
            <p class="news-excerpt">${escapeHtml(n.content.length > 170 ? n.content.slice(0, 170) + '...' : n.content)}</p>
            <div style="margin-top:10px;">
              <button type="button" class="btn btn-outline btn-sm" onclick="openNewsDetailModal('${n.id}')">Baca Selengkapnya →</button>
            </div>
          </div>
        </article>
      `).join('') : '<p style="font-size:0.82rem;color:#64748b;">Belum ada berita yang diterbitkan.</p>'}
    </div>

    <div class="glass-card" style="padding:18px;">
      <div class="section-title">
        <span>📸 Galeri Foto &amp; Kegiatan</span>
        <span class="badge badge-emerald">${(STATE.gallery || []).length} Dokumentasi</span>
      </div>
      ${galleryList.length ? `
        <div class="gallery-grid">
          ${galleryList.map((g) => `
            <div class="gallery-tile" onclick="openGalleryLightbox('${g.id}')">
              <img src="${g.image}" alt="${escapeHtml(g.title)}" />
              <div class="gallery-caption">
                <div class="gallery-caption-title">${escapeHtml(g.title)}</div>
                <div class="gallery-caption-sub">📍 ${escapeHtml(g.location || 'Haura Institute')} • ${escapeHtml(g.date || '')}</div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : '<p style="font-size:0.82rem;color:#64748b;">Belum ada dokumentasi galeri kegiatan.</p>'}
    </div>
  `;
}

function openNewsDetailModal(newsId) {
  const n = (STATE.news || []).find((item) => item.id === newsId);
  if (!n) return;
  openModal(n.category || 'Berita Haura Institute', `
    ${n.image ? `<img src="${n.image}" style="width:100%;max-height:280px;object-fit:cover;border-radius:14px;margin-bottom:12px;" />` : ''}
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;color:#64748b;margin-bottom:8px;">
      <span>✍️ ${escapeHtml(n.author || 'Admin Haura Institute')}</span>
      <span>📅 ${escapeHtml(n.date || '')}</span>
    </div>
    <h3 style="font-size:1.08rem;font-weight:800;color:#0f172a;line-height:1.35;margin-bottom:10px;">${escapeHtml(n.title)}</h3>
    <div style="font-size:0.86rem;color:#334155;line-height:1.75;white-space:pre-line;">${escapeHtml(n.content)}</div>
  `);
}

function openGalleryLightbox(galId) {
  const g = (STATE.gallery || []).find((item) => item.id === galId);
  if (!g) return;
  openModal('Dokumentasi Kegiatan', `
    <img src="${g.image}" style="width:100%;max-height:420px;object-fit:contain;background:#0f172a;border-radius:14px;margin-bottom:12px;" />
    <h4 style="font-size:1rem;font-weight:800;color:#0f172a;">${escapeHtml(g.title)}</h4>
    <p style="font-size:0.76rem;color:#0d9488;font-weight:700;margin:4px 0 8px;">📍 ${escapeHtml(g.location || 'Haura Institute')} • 📅 ${escapeHtml(g.date || '')}</p>
    <p style="font-size:0.84rem;color:#475569;line-height:1.6;">${escapeHtml(g.description || '')}</p>
  `);
}

function setupGlobalControls() {
  document.getElementById('btnToggleMute').addEventListener('click', () => {
    const v = document.getElementById('promoVideoEl');
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) v.play().catch(() => {});
    document.getElementById('btnToggleMute').textContent = v.muted ? '🔇 Suara Mati' : '🔊 Suara Aktif';
  });

  document.getElementById('btnTogglePlay').addEventListener('click', () => {
    const v = document.getElementById('promoVideoEl');
    if (!v) return;
    if (v.paused) {
      v.play();
      document.getElementById('btnTogglePlay').textContent = '⏸ Jeda';
    } else {
      v.pause();
      document.getElementById('btnTogglePlay').textContent = '▶ Putar';
    }
  });

  document.getElementById('btnLogout').addEventListener('click', () => {
    localStorage.removeItem(SESSION_KEY);
    CURRENT_USER = null;
    document.getElementById('portalView').classList.add('hidden');
    document.getElementById('authView').classList.remove('hidden');
    renderPromoVideo();
    renderFrontNewsAndGallery();
    showToast('Anda telah keluar dari portal.');
  });

  document.getElementById('btnManualSync').addEventListener('click', async () => {
    await syncToGoogleDrive(true);
    await pullFromGoogleDrive(false);
  });

  document.getElementById('btnInstallPwa').addEventListener('click', async () => {
    if (!DEFERRED_INSTALL_PROMPT) return;
    DEFERRED_INSTALL_PROMPT.prompt();
    await DEFERRED_INSTALL_PROMPT.userChoice;
    DEFERRED_INSTALL_PROMPT = null;
    document.getElementById('btnInstallPwa').classList.add('hidden');
  });

  document.getElementById('btnCloseModal').addEventListener('click', closeModal);
  document.getElementById('appModal').addEventListener('click', (e) => {
    if (e.target.id === 'appModal') closeModal();
  });

  const audioEl = document.getElementById('globalAudioPlayer');
  document.getElementById('btnMusicPlayPause').addEventListener('click', () => {
    if (!audioEl.src) return;
    if (audioEl.paused) audioEl.play();
    else audioEl.pause();
  });
  document.getElementById('btnMusicStop').addEventListener('click', () => {
    audioEl.pause();
    audioEl.currentTime = 0;
    document.getElementById('miniMusicBar').classList.add('hidden');
  });
}

function openModal(title, htmlContent) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = htmlContent;
  document.getElementById('appModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('appModal').classList.add('hidden');
}

// ==========================================
// 7. PORTAL BOOTSTRAP & FLOATING BOTTOM BAR
// ==========================================
function bootPortal() {
  pauseFrontPromoVideo();
  document.getElementById('authView').classList.add('hidden');
  document.getElementById('portalView').classList.remove('hidden');

  applyBrandBranding();
  document.getElementById('topUserSub').textContent =
    CURRENT_USER.role === 'admin' ? 'Administrator Lembaga' : `${CURRENT_USER.name}`;

  renderBottomNav();
  switchTab('dashboard');
}

function renderBottomNav() {
  const nav = document.getElementById('bottomNav');
  const isAdmin = CURRENT_USER.role === 'admin';

  const items = isAdmin
    ? [
        { id: 'dashboard', icon: '🏠', label: 'Beranda' },
        { id: 'news_gallery', icon: '📰', label: 'Berita' },
        { id: 'hailink', icon: '🌐', label: 'HAI Link' },
        { id: 'admin_certs', icon: '🎓', label: 'Sertifikat' },
        { id: 'admin_settings', icon: '⚙️', label: 'Pengaturan' }
      ]
    : [
        { id: 'dashboard', icon: '🏠', label: 'Beranda' },
        { id: 'news_gallery', icon: '📰', label: 'Berita' },
        { id: 'hailink', icon: '🌐', label: 'HAI Link' },
        { id: 'my_certs', icon: '🎓', label: 'Sertifikat' },
        { id: 'profile', icon: '👤', label: 'Profil' }
      ];

  nav.innerHTML = items
    .map(
      (it) => `
      <button type="button" class="nav-btn ${ACTIVE_TAB === it.id ? 'active' : ''}" data-tab="${it.id}">
        <span class="ico">${it.icon}</span>
        <span>${it.label}</span>
      </button>`
    )
    .join('');

  nav.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tabId) {
  ACTIVE_TAB = tabId;
  renderBottomNav();
  renderActiveTab();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderActiveTab() {
  const box = document.getElementById('dynamicContent');
  if (!box || !CURRENT_USER) return;

  switch (ACTIVE_TAB) {
    case 'dashboard':
      box.innerHTML = CURRENT_USER.role === 'admin' ? renderAdminDashboard() : renderPesertaDashboard();
      break;
    case 'news_gallery':
      box.innerHTML = renderNewsAndGallerySection();
      break;
    case 'hailink':
      box.innerHTML = renderHaiLinkSection();
      break;
    case 'my_certs':
      box.innerHTML = renderPesertaCertificates();
      break;
    case 'trainings':
      box.innerHTML = renderTrainingsCatalog();
      break;
    case 'books':
      box.innerHTML = renderDigitalBooks();
      break;
    case 'telenursing':
      box.innerHTML = renderTelenursingSection();
      break;
    case 'profile':
      box.innerHTML = renderUserProfile();
      break;
    case 'admin_certs':
      box.innerHTML = renderAdminCertificates();
      break;
    case 'admin_finance':
      box.innerHTML = renderAdminFinance();
      break;
    case 'admin_investment':
      box.innerHTML = renderAdminInvestment();
      break;
    case 'admin_settings':
      box.innerHTML = renderAdminSettings();
      break;
    default:
      box.innerHTML = renderPesertaDashboard();
  }
}

// ==========================================
// 8. DASHBOARD PESERTA & ADMIN (TANPA VIDEO PROMOSI DI DALAM AKUN)
// ==========================================
function renderPesertaDashboard() {
  const myCerts = STATE.certificates.filter((c) => c.userId === CURRENT_USER.id);
  const myEnrolls = STATE.enrollments.filter((e) => e.userId === CURRENT_USER.id);

  return `
    <div class="glass-card" style="background:linear-gradient(135deg,#0f172a,#0f766e);color:#fff;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.16);color:#ccfbf1;">ID: ${escapeHtml(CURRENT_USER.id)}</span>
          <h2 style="font-size:1.15rem;margin-top:6px;">${escapeHtml(CURRENT_USER.name)}</h2>
          <p style="font-size:0.78rem;color:#cbd5e1;">${escapeHtml(CURRENT_USER.profession)} • ${escapeHtml(CURRENT_USER.institution)}</p>
        </div>
        <button type="button" class="btn btn-sm" style="background:#fff;color:#0f172a;" onclick="openIdCardModal('${CURRENT_USER.id}')">🪪 ID Card</button>
      </div>
      <div class="grid-3" style="margin-top:14px;">
        <div style="background:rgba(255,255,255,0.1);padding:10px;border-radius:14px;text-align:center;">
          <div style="font-size:1.25rem;font-weight:800;">${myEnrolls.length}</div>
          <div style="font-size:0.7rem;color:#cbd5e1;">Pelatihan Diikuti</div>
        </div>
        <div style="background:rgba(255,255,255,0.1);padding:10px;border-radius:14px;text-align:center;">
          <div style="font-size:1.25rem;font-weight:800;">${myCerts.length}</div>
          <div style="font-size:0.7rem;color:#cbd5e1;">E-Sertifikat QR</div>
        </div>
        <div style="background:rgba(255,255,255,0.1);padding:10px;border-radius:14px;text-align:center;">
          <div style="font-size:1.25rem;font-weight:800;">${STATE.books.length}</div>
          <div style="font-size:0.7rem;color:#cbd5e1;">Buku Digital</div>
        </div>
      </div>
    </div>

    <div class="quick-grid">
      <div class="quick-item" onclick="switchTab('news_gallery')">
        <div class="quick-icon">📰</div>
        <div class="quick-label">Berita &amp; Galeri</div>
      </div>
      <div class="quick-item" onclick="switchTab('trainings')">
        <div class="quick-icon">📋</div>
        <div class="quick-label">Daftar Pelatihan</div>
      </div>
      <div class="quick-item" onclick="switchTab('my_certs')">
        <div class="quick-icon">🎓</div>
        <div class="quick-label">E-Sertifikat &amp; QR</div>
      </div>
      <div class="quick-item" onclick="openIdCardModal('${CURRENT_USER.id}')">
        <div class="quick-icon">🪪</div>
        <div class="quick-label">Cetak ID Card</div>
      </div>
      <div class="quick-item" onclick="switchTab('books')">
        <div class="quick-icon">📚</div>
        <div class="quick-label">Buku Digital</div>
      </div>
      <div class="quick-item" onclick="switchTab('telenursing')">
        <div class="quick-icon">🩺</div>
        <div class="quick-label">Telenursing SBAR</div>
      </div>
      <div class="quick-item" onclick="switchTab('hailink')">
        <div class="quick-icon">🌐</div>
        <div class="quick-label">HAI Link Sosmed</div>
      </div>
      <div class="quick-item" onclick="openQrScannerModal()">
        <div class="quick-icon">📷</div>
        <div class="quick-label">Scan QR Validasi</div>
      </div>
    </div>

    <div class="glass-card">
      <div class="section-title">
        <span>🔥 Pelatihan &amp; Bimtek Tersedia</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="switchTab('trainings')">Lihat Semua</button>
      </div>
      ${STATE.trainings
        .slice(0, 2)
        .map(
          (t) => `
        <div class="glass-subcard" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div>
              <span class="badge badge-teal">${escapeHtml(t.batch)}</span>
              <h4 style="font-size:0.95rem;margin-top:5px;">${escapeHtml(t.title)}</h4>
              <p style="font-size:0.76rem;color:#475569;margin-top:3px;">📅 ${escapeHtml(t.schedule)}</p>
              <p style="font-size:0.78rem;font-weight:700;color:#0f766e;margin-top:4px;">Investasi: ${formatRupiah(t.fee)}</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="enrollTraining('${t.id}')">Daftar</button>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

function renderAdminDashboard() {
  const totalIn = STATE.finance
    .filter((f) => f.type === 'Pemasukan')
    .reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalOut = STATE.finance
    .filter((f) => f.type === 'Pengeluaran')
    .reduce((a, b) => a + Number(b.amount || 0), 0);
  const pendingEnrolls = STATE.enrollments.filter((e) => e.status === 'Menunggu Konfirmasi');

  return `
    <div class="glass-card" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;">
      <span class="badge badge-teal">PANEL ADMINISTRATOR UTAMA</span>
      <h2 style="font-size:1.15rem;margin-top:6px;">${escapeHtml(STATE.config.appName)} Control Center</h2>
      <p style="font-size:0.78rem;color:#94a3b8;">Kelola Berita, Galeri Foto, Peserta, E-Sertifikat QR, Buku Digital, Pembukuan &amp; Sinkronisasi Google Drive.</p>

      <div class="grid-3" style="margin-top:14px;">
        <div style="background:rgba(255,255,255,0.08);padding:10px;border-radius:14px;">
          <div style="font-size:0.7rem;color:#94a3b8;">Total Peserta &amp; Alumni</div>
          <div style="font-size:1.3rem;font-weight:800;">${STATE.users.filter((u) => u.role === 'peserta').length} Orang</div>
        </div>
        <div style="background:rgba(255,255,255,0.08);padding:10px;border-radius:14px;">
          <div style="font-size:0.7rem;color:#94a3b8;">E-Sertifikat Terbit</div>
          <div style="font-size:1.3rem;font-weight:800;">${STATE.certificates.length} Dokumen</div>
        </div>
        <div style="background:rgba(255,255,255,0.08);padding:10px;border-radius:14px;">
          <div style="font-size:0.7rem;color:#94a3b8;">Saldo Bersih Kas</div>
          <div style="font-size:1.15rem;font-weight:800;color:#34d399;">${formatRupiah(totalIn - totalOut)}</div>
        </div>
      </div>
    </div>

    <div class="quick-grid">
      <div class="quick-item" onclick="switchTab('news_gallery')">
        <div class="quick-icon">📰</div>
        <div class="quick-label">Update Berita &amp; Galeri</div>
      </div>
      <div class="quick-item" onclick="switchTab('admin_certs')">
        <div class="quick-icon">🎓</div>
        <div class="quick-label">Terbitkan Sertifikat</div>
      </div>
      <div class="quick-item" onclick="switchTab('trainings')">
        <div class="quick-icon">📋</div>
        <div class="quick-label">Kelola Pelatihan</div>
      </div>
      <div class="quick-item" onclick="switchTab('books')">
        <div class="quick-icon">📚</div>
        <div class="quick-label">Upload Buku Digital</div>
      </div>
      <div class="quick-item" onclick="switchTab('admin_finance')">
        <div class="quick-icon">💰</div>
        <div class="quick-label">Pembukuan &amp; Kas</div>
      </div>
      <div class="quick-item" onclick="switchTab('admin_investment')">
        <div class="quick-icon">📈</div>
        <div class="quick-label">Tabungan Pendidikan</div>
      </div>
      <div class="quick-item" onclick="switchTab('telenursing')">
        <div class="quick-icon">🩺</div>
        <div class="quick-label">Jawab Telenursing</div>
      </div>
      <div class="quick-item" onclick="switchTab('admin_settings')">
        <div class="quick-icon">⚙️</div>
        <div class="quick-label">Logo, Video &amp; Drive</div>
      </div>
    </div>

    ${
      pendingEnrolls.length
        ? `<div class="glass-card" style="border-left:4px solid #d97706;">
            <div class="section-title"><span>⏳ Pendaftaran Menunggu Persetujuan (${pendingEnrolls.length})</span></div>
            ${pendingEnrolls
              .map((en) => {
                const u = STATE.users.find((x) => x.id === en.userId) || { name: 'Peserta' };
                const t = STATE.trainings.find((x) => x.id === en.trainingId) || { title: 'Pelatihan' };
                return `<div class="glass-subcard" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <div>
                    <strong>${escapeHtml(u.name)}</strong>
                    <div style="font-size:0.76rem;color:#475569;">${escapeHtml(t.title)}</div>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm" onclick="approveEnrollment('${en.id}')">✅ Setujui</button>
                </div>`;
              })
              .join('')}
          </div>`
        : ''
    }

    <div class="glass-card">
      <div class="section-title"><span>👥 Direktori Peserta &amp; Alumni</span></div>
      ${STATE.users
        .filter((u) => u.role === 'peserta')
        .map(
          (u) => `
        <div class="glass-subcard" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <strong>${escapeHtml(u.name)}</strong>
            <div style="font-size:0.75rem;color:#475569;">${escapeHtml(u.institution)} • ${escapeHtml(u.phone)}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="openIdCardModal('${u.id}')">🪪 ID</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="quickIssueCertForUser('${u.id}')">+ Sertifikat</button>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

// ==========================================
// 8B. MENU BERITA & GALERI FOTO KEGIATAN
// ==========================================
function renderNewsAndGallerySection() {
  const isAdmin = CURRENT_USER.role === 'admin';
  const newsList = STATE.news || [];
  const galleryList = STATE.gallery || [];

  return `
    ${isAdmin ? `
      <div class="glass-card" style="border-left:4px solid #0d9488;">
        <div class="section-title">
          <span>✍️ Panel Admin: Terbitkan Berita &amp; Upload Galeri Kegiatan</span>
        </div>
        <div class="grid-2">
          <div class="glass-subcard">
            <h4 style="font-size:0.9rem;font-weight:800;color:#0f172a;margin-bottom:8px;">📰 Tambah Berita Baru</h4>
            <div class="form-group">
              <label class="form-label">Judul Berita</label>
              <input type="text" id="adminNewsTitle" class="form-control" placeholder="Judul pengumuman / berita kegiatan..." />
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Kategori</label>
                <select id="adminNewsCategory" class="form-control">
                  <option value="Pengumuman Resmi">Pengumuman Resmi</option>
                  <option value="Info Pelatihan">Info Pelatihan</option>
                  <option value="Kegiatan Klinis">Kegiatan Klinis</option>
                  <option value="Inovasi Layanan">Inovasi Layanan</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Tanggal</label>
                <input type="date" id="adminNewsDate" class="form-control" value="${new Date().toISOString().slice(0, 10)}" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Foto Sampul Berita (Opsional)</label>
              <input type="file" id="adminNewsImgFile" accept="image/*" class="form-control" />
            </div>
            <div class="form-group">
              <label class="form-label">Isi Berita Lengkap</label>
              <textarea id="adminNewsContent" class="form-control" placeholder="Tulis isi berita lengkap dan informatif..."></textarea>
            </div>
            <button type="button" class="btn btn-primary btn-block" onclick="publishNews()">📤 Publikasikan Berita</button>
          </div>

          <div class="glass-subcard">
            <h4 style="font-size:0.9rem;font-weight:800;color:#0f172a;margin-bottom:8px;">📸 Upload Foto Kegiatan ke Galeri</h4>
            <div class="form-group">
              <label class="form-label">Judul Kegiatan</label>
              <input type="text" id="adminGalTitle" class="form-control" placeholder="Contoh: Praktik Suturing Batch VIII" />
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Tanggal Kegiatan</label>
                <input type="date" id="adminGalDate" class="form-control" value="${new Date().toISOString().slice(0, 10)}" />
              </div>
              <div class="form-group">
                <label class="form-label">Lokasi</label>
                <input type="text" id="adminGalLocation" class="form-control" value="Haura Institute, Bagu" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Pilih Foto Kegiatan (Wajib)</label>
              <input type="file" id="adminGalImgFile" accept="image/*" class="form-control" />
            </div>
            <div class="form-group">
              <label class="form-label">Keterangan Singkat Dokumentasi</label>
              <textarea id="adminGalDesc" class="form-control" placeholder="Deskripsi singkat momen atau kegiatan..."></textarea>
            </div>
            <button type="button" class="btn btn-primary btn-block" onclick="uploadGalleryPhoto()">🖼️ Simpan ke Galeri Kegiatan</button>
          </div>
        </div>
      </div>
    ` : ''}

    <div class="glass-card">
      <div class="section-title">
        <span>📰 Berita &amp; Pengumuman Resmi</span>
        <span class="badge badge-teal">${newsList.length} Artikel</span>
      </div>
      ${newsList.length ? newsList.map((n) => `
        <article class="news-card">
          ${n.image ? `<img src="${n.image}" alt="${escapeHtml(n.title)}" class="news-cover" />` : ''}
          <div class="news-body">
            <div class="news-meta">
              <span class="badge badge-blue">${escapeHtml(n.category || 'Berita')}</span>
              <span>📅 ${escapeHtml(n.date || '')} • ✍️ ${escapeHtml(n.author || 'Admin')}</span>
            </div>
            <h3 class="news-title">${escapeHtml(n.title)}</h3>
            <p class="news-excerpt">${escapeHtml(n.content)}</p>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button type="button" class="btn btn-outline btn-sm" onclick="openNewsDetailModal('${n.id}')">🔍 Tampilan Penuh</button>
              ${isAdmin ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openEditNewsModal('${n.id}')">✏️ Edit</button>
              <button type="button" class="btn btn-danger btn-sm" onclick="deleteNews('${n.id}')">🗑️ Hapus</button>` : ''}
            </div>
          </div>
        </article>
      `).join('') : '<p style="font-size:0.84rem;color:#64748b;">Belum ada berita yang diterbitkan.</p>'}
    </div>

    <div class="glass-card">
      <div class="section-title">
        <span>📸 Galeri Foto &amp; Dokumentasi Kegiatan</span>
        <span class="badge badge-emerald">${galleryList.length} Foto</span>
      </div>
      ${galleryList.length ? `
        <div class="gallery-grid">
          ${galleryList.map((g) => `
            <div class="gallery-tile">
              <img src="${g.image}" alt="${escapeHtml(g.title)}" onclick="openGalleryLightbox('${g.id}')" />
              <div class="gallery-caption" onclick="openGalleryLightbox('${g.id}')">
                <div class="gallery-caption-title">${escapeHtml(g.title)}</div>
                <div class="gallery-caption-sub">📍 ${escapeHtml(g.location || 'Haura Institute')} • ${escapeHtml(g.date || '')}</div>
              </div>
              ${isAdmin ? `<button type="button" onclick="deleteGalleryPhoto('${g.id}')" title="Hapus Foto" style="position:absolute;top:8px;right:8px;border:none;border-radius:999px;background:rgba(225,29,72,0.9);color:#fff;font-size:0.7rem;font-weight:800;padding:4px 8px;cursor:pointer;">✕</button>` : ''}
            </div>
          `).join('')}
        </div>
      ` : '<p style="font-size:0.84rem;color:#64748b;">Belum ada foto dokumentasi kegiatan.</p>'}
    </div>
  `;
}

async function publishNews() {
  const title = document.getElementById('adminNewsTitle').value.trim();
  const category = document.getElementById('adminNewsCategory').value;
  const date = document.getElementById('adminNewsDate').value || new Date().toISOString().slice(0, 10);
  const content = document.getElementById('adminNewsContent').value.trim();
  const fileInput = document.getElementById('adminNewsImgFile');

  if (!title || !content) {
    showToast('⚠️ Judul dan isi berita wajib diisi.');
    return;
  }
  let image = '';
  if (fileInput && fileInput.files && fileInput.files[0]) {
    image = await compressImageFile(fileInput.files[0], 820, 0.76);
  }
  if (!STATE.news) STATE.news = [];
  STATE.news.unshift({
    id: 'NEWS-' + Date.now(),
    title,
    category,
    date,
    author: CURRENT_USER.name,
    image,
    content
  });
  await saveState(true);
  showToast('📰 Berita baru berhasil dipublikasikan!');
  renderActiveTab();
}

function openEditNewsModal(newsId) {
  const n = (STATE.news || []).find((x) => x.id === newsId);
  if (!n) return;
  openModal('Edit Berita', `
    <div class="form-group">
      <label class="form-label">Judul Berita</label>
      <input type="text" id="editNewsTitle" class="form-control" value="${escapeHtml(n.title)}" />
    </div>
    <div class="grid-2">
      <div class="form-group">
        <label class="form-label">Kategori</label>
        <input type="text" id="editNewsCat" class="form-control" value="${escapeHtml(n.category || 'Berita')}" />
      </div>
      <div class="form-group">
        <label class="form-label">Tanggal</label>
        <input type="date" id="editNewsDate" class="form-control" value="${escapeHtml(n.date || '')}" />
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Ganti Foto Sampul (Opsional)</label>
      <input type="file" id="editNewsFile" accept="image/*" class="form-control" />
    </div>
    <div class="form-group">
      <label class="form-label">Isi Berita</label>
      <textarea id="editNewsContent" class="form-control" style="min-height:130px;">${escapeHtml(n.content)}</textarea>
    </div>
    <button type="button" class="btn btn-primary btn-block" onclick="saveEditedNews('${n.id}')">💾 Simpan Perubahan Berita</button>
  `);
}

async function saveEditedNews(newsId) {
  const n = (STATE.news || []).find((x) => x.id === newsId);
  if (!n) return;
  n.title = document.getElementById('editNewsTitle').value.trim() || n.title;
  n.category = document.getElementById('editNewsCat').value.trim() || n.category;
  n.date = document.getElementById('editNewsDate').value || n.date;
  n.content = document.getElementById('editNewsContent').value.trim() || n.content;
  const f = document.getElementById('editNewsFile');
  if (f && f.files && f.files[0]) {
    n.image = await compressImageFile(f.files[0], 820, 0.76);
  }
  await saveState(true);
  closeModal();
  showToast('✅ Berita berhasil diperbarui!');
  renderActiveTab();
}

async function deleteNews(newsId) {
  STATE.news = (STATE.news || []).filter((x) => x.id !== newsId);
  await saveState(true);
  showToast('🗑️ Berita dihapus.');
  renderActiveTab();
}

async function uploadGalleryPhoto() {
  const title = document.getElementById('adminGalTitle').value.trim();
  const date = document.getElementById('adminGalDate').value || new Date().toISOString().slice(0, 10);
  const location = document.getElementById('adminGalLocation').value.trim() || 'Haura Institute';
  const description = document.getElementById('adminGalDesc').value.trim();
  const fileInput = document.getElementById('adminGalImgFile');

  if (!title || !fileInput || !fileInput.files || !fileInput.files[0]) {
    showToast('⚠️ Judul kegiatan dan file foto wajib diisi.');
    return;
  }
  const image = await compressImageFile(fileInput.files[0], 860, 0.78);
  if (!STATE.gallery) STATE.gallery = [];
  STATE.gallery.unshift({
    id: 'GAL-' + Date.now(),
    title,
    date,
    location,
    description,
    image
  });
  await saveState(true);
  showToast('📸 Foto kegiatan berhasil ditambahkan ke galeri!');
  renderActiveTab();
}

async function deleteGalleryPhoto(galId) {
  STATE.gallery = (STATE.gallery || []).filter((x) => x.id !== galId);
  await saveState(true);
  showToast('🗑️ Foto galeri dihapus.');
  renderActiveTab();
}

// ==========================================
// 9. E-SERTIFIKAT QR, PRINT & ID CARD
// ==========================================
function renderPesertaCertificates() {
  const myCerts = STATE.certificates.filter((c) => c.userId === CURRENT_USER.id);
  return `
    <div class="glass-card">
      <div class="section-title">
        <span>🎓 E-Sertifikat Resmi &amp; Verifikasi QR</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="openQrScannerModal()">📷 Scan QR</button>
      </div>
      ${
        myCerts.length
          ? myCerts
              .map(
                (c) => `
            <div class="glass-subcard" style="margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                <div>
                  <span class="badge badge-emerald">✅ ${escapeHtml(c.status)} • ${escapeHtml(c.predicate)}</span>
                  <h4 style="margin-top:6px;font-size:0.98rem;">${escapeHtml(c.trainingTitle)}</h4>
                  <p style="font-size:0.78rem;color:#475569;">No: <b>${escapeHtml(c.certNumber)}</b> • Terbit: ${escapeHtml(c.issueDate)}</p>
                </div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-primary btn-sm" onclick="openCertificatePreview('${c.id}')">👁️ Lihat &amp; Cetak PDF</button>
                </div>
              </div>
            </div>`
              )
              .join('')
          : '<p style="font-size:0.84rem;color:#475569;">Belum ada E-Sertifikat yang diterbitkan untuk akun Anda.</p>'
      }
    </div>
  `;
}

function renderAdminCertificates() {
  const pesertaList = STATE.users.filter((u) => u.role === 'peserta');
  return `
    <div class="glass-card">
      <div class="section-title"><span>➕ Terbitkan E-Sertifikat Baru (Otomatis QR Code)</span></div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Pilih Peserta</label>
          <select id="certTargetUser" class="form-control">
            ${pesertaList.map((u) => `<option value="${u.id}">${escapeHtml(u.name)} (${escapeHtml(u.institution)})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Pilih Judul Pelatihan</label>
          <select id="certTrainingSelect" class="form-control">
            ${STATE.trainings.map((t) => `<option value="${escapeHtml(t.title)}">${escapeHtml(t.title)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="grid-3">
        <div class="form-group">
          <label class="form-label">Nomor Sertifikat</label>
          <input type="text" id="certNumberInput" class="form-control" value="HI/CERT/2026/00${STATE.certificates.length + 1}" />
        </div>
        <div class="form-group">
          <label class="form-label">JPL / Keterangan Sesi</label>
          <input type="text" id="certSkpInput" class="form-control" value="10 Pertemuan / 32 JPL" />
        </div>
        <div class="form-group">
          <label class="form-label">Predikat Kelulusan</label>
          <select id="certPredicateInput" class="form-control">
            <option value="SANGAT KOMPETEN">SANGAT KOMPETEN</option>
            <option value="KOMPETEN">KOMPETEN</option>
            <option value="LULUS DENGAN PUJIAN">LULUS DENGAN PUJIAN</option>
          </select>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="issueNewCertificate()">🎓 Terbitkan E-Sertifikat &amp; Generate QR</button>
    </div>

    <div class="glass-card">
      <div class="section-title">
        <span>📜 Daftar E-Sertifikat Terbit (${STATE.certificates.length})</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="switchTab('admin_settings')">🎨 Atur Logo &amp; TTD</button>
      </div>
      ${STATE.certificates
        .map(
          (c) => `
        <div class="glass-subcard" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${escapeHtml(c.recipientName)}</strong>
            <div style="font-size:0.75rem;color:#475569;">${escapeHtml(c.certNumber)} • ${escapeHtml(c.trainingTitle)}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-primary btn-sm" onclick="openCertificatePreview('${c.id}')">👁️ Preview / Cetak</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteCertificate('${c.id}')">🗑️</button>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

async function issueNewCertificate() {
  const userId = document.getElementById('certTargetUser').value;
  const user = STATE.users.find((u) => u.id === userId);
  if (!user) return;
  const trainingTitle = document.getElementById('certTrainingSelect').value;
  const certNumber = document.getElementById('certNumberInput').value.trim();
  const skpInfo = document.getElementById('certSkpInput').value.trim();
  const predicate = document.getElementById('certPredicateInput').value;

  STATE.certificates.unshift({
    id: 'CERT-' + Date.now(),
    certNumber,
    userId: user.id,
    recipientName: user.name,
    trainingTitle,
    skpInfo,
    issueDate: new Date().toISOString().slice(0, 10),
    predicate,
    status: 'Valid'
  });
  await saveState(true);
  showToast('🎓 E-Sertifikat berhasil diterbitkan dengan QR Code!');
  renderActiveTab();
}

function quickIssueCertForUser(userId) {
  switchTab('admin_certs');
  setTimeout(() => {
    const sel = document.getElementById('certTargetUser');
    if (sel) sel.value = userId;
  }, 50);
}

async function deleteCertificate(certId) {
  STATE.certificates = STATE.certificates.filter((c) => c.id !== certId);
  await saveState(true);
  showToast('Sertifikat dihapus.');
  renderActiveTab();
}

function buildCertificateHtml(cert) {
  const cfg = STATE.config.certConfig;
  const appLogo = STATE.config.appLogo;
  return `
    <div class="cert-paper" id="certPaperNode">
      <div class="cert-watermark">${escapeHtml(STATE.config.appName.toUpperCase())}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;z-index:2;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${appLogo ? `<img src="${appLogo}" style="height:40px;width:40px;object-fit:cover;border-radius:10px;" />` : `<div style="width:38px;height:38px;border-radius:10px;background:#0d9488;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;">HI</div>`}
          <div>
            <div style="font-size:0.9rem;font-weight:800;color:#0f766e;">${escapeHtml(STATE.config.appName.toUpperCase())}</div>
            <div style="font-size:0.65rem;color:#475569;">No: ${escapeHtml(cert.certNumber)}</div>
          </div>
        </div>
        ${cfg.partnerLogo ? `<img src="${cfg.partnerLogo}" style="height:38px;object-fit:contain;" />` : `<span style="font-size:0.65rem;font-weight:700;color:#64748b;">${escapeHtml(cfg.partnerName)}</span>`}
      </div>

      <div style="text-align:center;z-index:2;margin:6px 0;">
        <div style="font-size:1.1rem;font-weight:900;letter-spacing:0.06em;color:#0f172a;">${escapeHtml(cfg.headerTitle)}</div>
        <div style="font-size:0.68rem;color:#475569;margin-top:2px;">${escapeHtml(cfg.subHeader)}</div>
        <div style="font-size:1.25rem;font-weight:800;color:#0f766e;margin:8px 0 4px;border-bottom:1.5px solid #cbd5e1;display:inline-block;padding:0 18px 2px;">
          ${escapeHtml(cert.recipientName)}
        </div>
        <div style="font-size:0.72rem;color:#334155;">Telah menyelesaikan dan dinyatakan <b>${escapeHtml(cert.predicate)}</b> pada:</div>
        <div style="font-size:0.88rem;font-weight:800;color:#0f172a;margin-top:3px;">${escapeHtml(cert.trainingTitle)}</div>
        <div style="font-size:0.68rem;color:#64748b;">(${escapeHtml(cert.skpInfo)} • Tanggal: ${escapeHtml(cert.issueDate)})</div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:flex-end;z-index:2;">
        <div style="display:flex;align-items:center;gap:8px;">
          <div id="certQrMount" style="width:62px;height:62px;background:#fff;padding:3px;border:1px solid #cbd5e1;border-radius:6px;"></div>
          <div style="font-size:0.6rem;color:#475569;max-width:140px;">
            Scan QR Code untuk validasi keaslian E-Sertifikat secara resmi.
          </div>
        </div>
        <div style="text-align:center;position:relative;min-width:165px;">
          ${cfg.stampImg ? `<img src="${cfg.stampImg}" style="position:absolute;left:6px;bottom:14px;width:58px;opacity:0.85;pointer-events:none;" />` : ''}
          ${cfg.signatureImg ? `<img src="${cfg.signatureImg}" style="height:40px;object-fit:contain;margin:0 auto -6px;display:block;" />` : '<div style="height:30px;"></div>'}
          <div style="font-size:0.72rem;font-weight:800;border-top:1px solid #0f172a;padding-top:2px;">${escapeHtml(cfg.directorName)}</div>
          <div style="font-size:0.62rem;color:#475569;">${escapeHtml(cfg.directorTitle)}</div>
        </div>
      </div>
    </div>
  `;
}

function openCertificatePreview(certId) {
  const cert = STATE.certificates.find((c) => c.id === certId);
  if (!cert) return;
  openModal(
    'Preview E-Sertifikat Resmi',
    `
    <div style="overflow-x:auto;margin-bottom:12px;">
      <div style="min-width:520px;">${buildCertificateHtml(cert)}</div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button type="button" class="btn btn-primary" onclick="printNodeHtml('${cert.id}', 'cert')">🖨️ Cetak / Simpan PDF</button>
    </div>
  `
  );
  setTimeout(() => {
    const mount = document.getElementById('certQrMount');
    if (mount && window.QRCode) {
      mount.innerHTML = '';
      new QRCode(mount, {
        text: `${cert.certNumber} | ${cert.recipientName} | VALID`,
        width: 54,
        height: 54
      });
    }
  }, 60);
}

function openIdCardModal(userId) {
  const u = STATE.users.find((x) => x.id === userId) || CURRENT_USER;
  const appLogo = STATE.config.appLogo;
  const cardHtml = `
    <div class="idcard-box" id="idCardNode">
      <div style="padding:16px;text-align:center;background:rgba(0,0,0,0.2);">
        ${appLogo ? `<img src="${appLogo}" style="width:42px;height:42px;border-radius:12px;object-fit:cover;margin:0 auto 6px;display:block;" />` : ''}
        <div style="font-size:0.72rem;letter-spacing:0.12em;color:#5eead4;font-weight:800;">${escapeHtml(STATE.config.appName.toUpperCase())}</div>
        <div style="font-size:0.68rem;color:#cbd5e1;">KARTU IDENTITAS PESERTA &amp; ALUMNI</div>
      </div>
      <div style="padding:18px;text-align:center;">
        <div style="width:76px;height:76px;border-radius:50%;margin:0 auto 10px;background:#fff;color:#0f172a;font-size:1.6rem;font-weight:800;display:flex;align-items:center;justify-content:center;overflow:hidden;border:3px solid #5eead4;">
          ${u.avatar ? `<img src="${u.avatar}" style="width:100%;height:100%;object-fit:cover;" />` : escapeHtml(u.name.charAt(0))}
        </div>
        <h4 style="font-size:1rem;font-weight:800;">${escapeHtml(u.name)}</h4>
        <p style="font-size:0.75rem;color:#99f6e4;margin-top:2px;">${escapeHtml(u.profession)}</p>
        <p style="font-size:0.72rem;color:#e2e8f0;">${escapeHtml(u.institution)}</p>
        <div style="margin:12px auto 6px;width:82px;height:82px;background:#fff;padding:5px;border-radius:10px;" id="idCardQrMount"></div>
        <div style="font-size:0.68rem;color:#cbd5e1;font-family:monospace;">${escapeHtml(u.id)}</div>
      </div>
    </div>
  `;

  openModal(
    'ID Card Peserta & Alumni',
    `
    ${cardHtml}
    <div style="margin-top:14px;text-align:center;">
      <button type="button" class="btn btn-primary" onclick="printNodeHtml('${u.id}', 'idcard')">🖨️ Cetak / Simpan ID Card</button>
    </div>
  `
  );

  setTimeout(() => {
    const mount = document.getElementById('idCardQrMount');
    if (mount && window.QRCode) {
      mount.innerHTML = '';
      new QRCode(mount, {
        text: `MEMBER:${u.id}|${u.name}`,
        width: 72,
        height: 72
      });
    }
  }, 60);
}

function printNodeHtml(id, kind) {
  const printArea = document.getElementById('printArea');
  if (kind === 'cert') {
    const cert = STATE.certificates.find((c) => c.id === id);
    if (!cert) return;
    printArea.innerHTML = `<div style="width:780px;">${buildCertificateHtml(cert)}</div>`;
    printArea.classList.remove('hidden');
    const mount = printArea.querySelector('#certQrMount');
    if (mount && window.QRCode) {
      new QRCode(mount, { text: `${cert.certNumber} | ${cert.recipientName} | VALID`, width: 54, height: 54 });
    }
  } else {
    const node = document.getElementById('idCardNode');
    if (!node) return;
    printArea.innerHTML = node.outerHTML;
    printArea.classList.remove('hidden');
  }
  setTimeout(() => {
    window.print();
    printArea.classList.add('hidden');
  }, 250);
}

// ==========================================
// 10. QR SCANNER MODAL
// ==========================================
function openQrScannerModal() {
  openModal(
    'Scan QR Sertifikat / ID Peserta',
    `
    <p style="font-size:0.8rem;color:#475569;margin-bottom:8px;">Arahkan kamera ke QR Code pada E-Sertifikat atau ID Card Haura Institute.</p>
    <div id="portalQrReader" style="width:100%;border-radius:14px;overflow:hidden;"></div>
    <div id="portalQrResult" style="margin-top:10px;"></div>
  `
  );
  setTimeout(() => {
    startQrScanner('portalQrReader', (txt) => {
      const resBox = document.getElementById('portalQrResult');
      const cert = STATE.certificates.find(
        (c) => txt.toUpperCase().includes(c.certNumber.toUpperCase()) || txt.toUpperCase().includes(c.id.toUpperCase())
      );
      if (cert) {
        resBox.innerHTML = `<div class="glass-subcard" style="background:#ecfdf5;border-left:4px solid #059669;">
          <strong>✅ SERTIFIKAT VALID</strong><br/>
          Nama: <b>${escapeHtml(cert.recipientName)}</b><br/>
          No: ${escapeHtml(cert.certNumber)}<br/>
          Program: ${escapeHtml(cert.trainingTitle)}
        </div>`;
      } else {
        resBox.innerHTML = `<div class="glass-subcard">Hasil Scan: <b>${escapeHtml(txt)}</b></div>`;
      }
    });
  }, 150);
}

function startQrScanner(elementId, onSuccess) {
  if (!window.Html5Qrcode) {
    showToast('⚠️ Library kamera QR belum siap.');
    return;
  }
  const scanner = new Html5Qrcode(elementId);
  scanner
    .start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 220, height: 220 } },
      (decodedText) => {
        scanner.stop().catch(() => {});
        onSuccess(decodedText);
      },
      () => {}
    )
    .catch(() => {
      showToast('⚠️ Izin kamera ditolak atau perangkat tidak memiliki kamera.');
    });
}

// ==========================================
// 11. KATALOG PELATIHAN & PENDAFTARAN + WA ADMIN
// ==========================================
function renderTrainingsCatalog() {
  const isAdmin = CURRENT_USER.role === 'admin';
  return `
    ${
      isAdmin
        ? `<div class="glass-card">
            <div class="section-title"><span>➕ Tambah Program Pelatihan / Bimtek Baru</span></div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Judul Pelatihan</label>
                <input type="text" id="newTrnTitle" class="form-control" placeholder="Contoh: Workshop Kegawatdaruratan" />
              </div>
              <div class="form-group">
                <label class="form-label">Angkatan / Batch</label>
                <input type="text" id="newTrnBatch" class="form-control" value="Batch X - 2026" />
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Jadwal &amp; Struktur Pertemuan</label>
                <input type="text" id="newTrnSchedule" class="form-control" value="10 Pertemuan (Bimtek + Praktik)" />
              </div>
              <div class="form-group">
                <label class="form-label">Biaya Investasi (Rp)</label>
                <input type="number" id="newTrnFee" class="form-control" value="800000" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Deskripsi Kompetensi</label>
              <textarea id="newTrnDesc" class="form-control" placeholder="Rincian tindakan mandiri & kolaboratif..."></textarea>
            </div>
            <button type="button" class="btn btn-primary btn-block" onclick="addTrainingProgram()">Simpan Program Pelatihan</button>
          </div>`
        : ''
    }

    <div class="glass-card">
      <div class="section-title"><span>📋 Daftar Pelatihan &amp; Bimtek Haura Institute</span></div>
      ${STATE.trainings
        .map((t) => {
          const enrolled = STATE.enrollments.find((e) => e.userId === CURRENT_USER.id && e.trainingId === t.id);
          const waMsg = encodeURIComponent(
            `Halo Admin Haura Institute, saya ${CURRENT_USER.name} ingin konfirmasi pendaftaran pelatihan: ${t.title} (${t.batch}).`
          );
          return `
          <div class="glass-subcard" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge badge-teal">${escapeHtml(t.batch)}</span>
              <span class="badge badge-blue">${escapeHtml(t.status)}</span>
            </div>
            <h4 style="font-size:1rem;">${escapeHtml(t.title)}</h4>
            <p style="font-size:0.78rem;color:#475569;margin:4px 0;">📅 ${escapeHtml(t.schedule)} • 📍 ${escapeHtml(t.location)}</p>
            <p style="font-size:0.8rem;color:#334155;margin-bottom:8px;">${escapeHtml(t.description)}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <strong style="color:#0f766e;">${formatRupiah(t.fee)}</strong>
              <div style="display:flex;gap:6px;">
                ${
                  enrolled
                    ? `<span class="badge badge-emerald">Status: ${escapeHtml(enrolled.status)}</span>`
                    : `<button type="button" class="btn btn-primary btn-sm" onclick="enrollTraining('${t.id}')">Daftar Pelatihan</button>`
                }
                <a href="https://wa.me/${STATE.config.adminWhatsapp}?text=${waMsg}" target="_blank" class="btn btn-wa btn-sm">💬 WA Admin</a>
              </div>
            </div>
          </div>`;
        })
        .join('')}
    </div>
  `;
}

async function addTrainingProgram() {
  const title = document.getElementById('newTrnTitle').value.trim();
  if (!title) return showToast('Judul pelatihan wajib diisi.');
  STATE.trainings.unshift({
    id: 'TRN-' + Date.now(),
    title,
    batch: document.getElementById('newTrnBatch').value.trim(),
    schedule: document.getElementById('newTrnSchedule').value.trim(),
    location: 'Haura Institute Center, Bagu - Lombok Tengah',
    fee: Number(document.getElementById('newTrnFee').value || 0),
    quota: 25,
    status: 'Dibuka',
    description: document.getElementById('newTrnDesc').value.trim()
  });
  await saveState(true);
  showToast('✅ Program pelatihan baru ditambahkan!');
  renderActiveTab();
}

async function enrollTraining(trainingId) {
  if (STATE.enrollments.some((e) => e.userId === CURRENT_USER.id && e.trainingId === trainingId)) {
    return showToast('Anda sudah terdaftar pada pelatihan ini.');
  }
  STATE.enrollments.push({
    id: 'ENR-' + Date.now(),
    userId: CURRENT_USER.id,
    trainingId,
    status: 'Menunggu Konfirmasi',
    paymentProof: '',
    registeredAt: new Date().toISOString().slice(0, 10)
  });
  await saveState(true);
  showToast('✅ Pendaftaran terkirim! Silakan konfirmasi via WA Admin jika diperlukan.');
  renderActiveTab();
}

async function approveEnrollment(enrollId) {
  const en = STATE.enrollments.find((e) => e.id === enrollId);
  if (!en) return;
  en.status = 'Disetujui';
  const trn = STATE.trainings.find((t) => t.id === en.trainingId);
  const usr = STATE.users.find((u) => u.id === en.userId);
  if (trn && usr) {
    STATE.finance.unshift({
      id: 'FIN-' + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      type: 'Pemasukan',
      category: 'Biaya Pelatihan Peserta',
      description: `Registrasi ${trn.title} - ${usr.name}`,
      amount: Number(trn.fee || 0)
    });
  }
  await saveState(true);
  showToast('✅ Peserta disetujui & otomatis tercatat di Pembukuan Kas!');
  renderActiveTab();
}

// ==========================================
// 12. BUKU DIGITAL OFFLINE & UPLOAD ADMIN
// ==========================================
function renderDigitalBooks() {
  const isAdmin = CURRENT_USER.role === 'admin';
  return `
    ${
      isAdmin
        ? `<div class="glass-card">
            <div class="section-title"><span>➕ Upload / Buat Buku Digital Offline Baru</span></div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Judul Modul / E-Book</label>
                <input type="text" id="newBookTitle" class="form-control" placeholder="Contoh: SOP Keperawatan Paliatif" />
              </div>
              <div class="form-group">
                <label class="form-label">Kategori Modul</label>
                <input type="text" id="newBookCat" class="form-control" value="Modul Pelatihan" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Impor dari File Teks (.txt / .md) atau Ketik Materi Langsung</label>
              <input type="file" id="newBookFile" accept=".txt,.md,.csv" class="form-control" onchange="importBookTextFile(this)" style="margin-bottom:8px;" />
              <textarea id="newBookContent" class="form-control" style="min-height:120px;" placeholder="Tulis atau tempel isi lengkap buku digital agar dapat dibaca peserta secara offline..."></textarea>
            </div>
            <button type="button" class="btn btn-primary btn-block" onclick="saveDigitalBook()">📚 Simpan ke Perpustakaan Offline</button>
          </div>`
        : ''
    }

    <div class="glass-card">
      <div class="section-title">
        <span>📚 Perpustakaan Buku Digital Offline (${STATE.books.length})</span>
        <span class="badge badge-teal">Tersedia Offline</span>
      </div>
      <div class="grid-2">
        ${STATE.books
          .map(
            (b) => `
          <div class="glass-subcard" style="border-top:4px solid ${b.coverColor || '#0d9488'};">
            <span class="badge badge-slate">${escapeHtml(b.category)}</span>
            <h4 style="font-size:0.95rem;margin:6px 0 4px;">${escapeHtml(b.title)}</h4>
            <p style="font-size:0.74rem;color:#475569;margin-bottom:10px;">Penulis: ${escapeHtml(b.author)}</p>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-primary btn-sm" onclick="openBookReader('${b.id}')">📖 Baca Offline</button>
              ${isAdmin ? `<button type="button" class="btn btn-danger btn-sm" onclick="deleteBook('${b.id}')">🗑️</button>` : ''}
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function importBookTextFile(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('newBookContent').value = e.target.result;
    if (!document.getElementById('newBookTitle').value) {
      document.getElementById('newBookTitle').value = file.name.replace(/\.[^/.]+$/, '');
    }
    showToast('📄 Teks file berhasil dimuat ke editor buku!');
  };
  reader.readAsText(file);
}

async function saveDigitalBook() {
  const title = document.getElementById('newBookTitle').value.trim();
  const content = document.getElementById('newBookContent').value.trim();
  if (!title || !content) return showToast('Judul dan isi buku wajib diisi.');
  STATE.books.unshift({
    id: 'BOOK-' + Date.now(),
    trainingId: '',
    title,
    author: CURRENT_USER.name,
    category: document.getElementById('newBookCat').value.trim() || 'Modul Klinis',
    coverColor: '#0d9488',
    content
  });
  await saveState(true);
  showToast('📚 Buku digital berhasil disimpan untuk akses offline!');
  renderActiveTab();
}

async function deleteBook(bookId) {
  STATE.books = STATE.books.filter((b) => b.id !== bookId);
  await saveState(true);
  showToast('Buku dihapus.');
  renderActiveTab();
}

function openBookReader(bookId) {
  const b = STATE.books.find((x) => x.id === bookId);
  if (!b) return;
  openModal(
    b.title,
    `
    <div style="font-size:0.75rem;color:#0f766e;font-weight:700;margin-bottom:10px;">Penulis: ${escapeHtml(b.author)} • Mode Baca Offline</div>
    <div style="white-space:pre-line;font-size:0.88rem;line-height:1.75;color:#1e293b;background:#f8fafc;padding:14px;border-radius:14px;border:1px solid #e2e8f0;">
      ${escapeHtml(b.content)}
    </div>
  `
  );
}

// ==========================================
// 13. TELEKONSULTASI KLINIS SBAR
// ==========================================
function renderTelenursingSection() {
  const isAdmin = CURRENT_USER.role === 'admin';
  const list = isAdmin ? STATE.telenursing : STATE.telenursing.filter((t) => t.userId === CURRENT_USER.id);

  return `
    ${
      !isAdmin
        ? `<div class="glass-card">
            <div class="section-title"><span>🩺 Konsultasi Klinis Format SBAR</span></div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">S — Situation (Kondisi Utama Pasien/Luka)</label>
                <textarea id="sbarS" class="form-control" placeholder="Keluhan utama, kondisi luka/tindakan saat ini..."></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">B — Background (Riwayat Klinis &amp; TTV)</label>
                <textarea id="sbarB" class="form-control" placeholder="Penyakit penyerta, hasil lab, tanda vital..."></textarea>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">A — Assessment (Analisis Masalah Keperawatan)</label>
                <textarea id="sbarA" class="form-control" placeholder="Diagnosa/analisis keperawatan Anda..."></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">R — Recommendation (Saran / Pertanyaan ke Instruktur)</label>
                <textarea id="sbarR" class="form-control" placeholder="Rencana tindakan atau dressing yang ingin dikonsultasikan..."></textarea>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-block" onclick="submitSbarConsult()">📤 Kirim Konsultasi SBAR</button>
          </div>`
        : ''
    }

    <div class="glass-card">
      <div class="section-title"><span>📋 Riwayat Konsultasi SBAR (${list.length})</span></div>
      ${list
        .map(
          (item) => `
        <div class="glass-subcard" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>${escapeHtml(item.userName)}</strong>
            <span class="badge ${item.adminReply ? 'badge-emerald' : 'badge-amber'}">${escapeHtml(item.status)}</span>
          </div>
          <p style="font-size:0.78rem;"><b>S:</b> ${escapeHtml(item.situation)}</p>
          <p style="font-size:0.78rem;"><b>B:</b> ${escapeHtml(item.background)}</p>
          <p style="font-size:0.78rem;"><b>A:</b> ${escapeHtml(item.assessment)}</p>
          <p style="font-size:0.78rem;"><b>R:</b> ${escapeHtml(item.recommendation)}</p>
          ${
            item.adminReply
              ? `<div style="margin-top:8px;padding:10px;border-radius:12px;background:#ecfdf5;color:#065f46;font-size:0.8rem;">
                  <strong>🩺 Jawaban Instruktur Haura Institute:</strong><br/>${escapeHtml(item.adminReply)}
                </div>`
              : isAdmin
              ? `<div style="margin-top:8px;display:flex;gap:6px;">
                  <input type="text" id="replyInput_${item.id}" class="form-control" placeholder="Tulis arahan klinis untuk peserta..." />
                  <button type="button" class="btn btn-primary btn-sm" onclick="replySbar('${item.id}')">Kirim</button>
                </div>`
              : ''
          }
        </div>`
        )
        .join('')}
    </div>
  `;
}

async function submitSbarConsult() {
  const s = document.getElementById('sbarS').value.trim();
  const r = document.getElementById('sbarR').value.trim();
  if (!s || !r) return showToast('Bagian Situation (S) dan Recommendation (R) wajib diisi.');
  STATE.telenursing.unshift({
    id: 'TLN-' + Date.now(),
    userId: CURRENT_USER.id,
    userName: CURRENT_USER.name,
    createdAt: new Date().toLocaleString('id-ID'),
    situation: s,
    background: document.getElementById('sbarB').value.trim(),
    assessment: document.getElementById('sbarA').value.trim(),
    recommendation: r,
    status: 'Menunggu Jawaban',
    adminReply: ''
  });
  await saveState(true);
  showToast('🩺 Konsultasi SBAR terkirim ke instruktur!');
  renderActiveTab();
}

async function replySbar(id) {
  const item = STATE.telenursing.find((x) => x.id === id);
  const val = document.getElementById('replyInput_' + id).value.trim();
  if (!item || !val) return;
  item.adminReply = val;
  item.status = 'Dijawab Instruktur';
  await saveState(true);
  showToast('✅ Jawaban konsultasi SBAR tersimpan!');
  renderActiveTab();
}

// ==========================================
// 14. HAI LINK (SOSMED, STORIES, AUDIO/MUSIK & CHAT)
// ==========================================
function renderHaiLinkSection() {
  return `
    <div class="glass-card" style="padding:14px;">
      <div class="section-title">
        <span>✨ HAI Stories</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="openAddStoryModal()">+ Buat Story</button>
      </div>
      <div class="story-strip">
        ${STATE.stories
          .map(
            (st) => `
          <div class="story-card" onclick="openStoryViewer('${st.id}')">
            <img src="${st.image}" alt="Story" />
            <div class="story-card-label">${escapeHtml(st.userName)}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="glass-card">
      <div class="section-title">
        <span>🌐 HAI Link — Feed Alumni &amp; Komunitas</span>
        <button type="button" class="btn btn-secondary btn-sm" onclick="openDirectChatModal()">💬 Pesan Langsung</button>
      </div>
      <div class="form-group">
        <textarea id="haiPostText" class="form-control" placeholder="Bagikan aktivitas klinis, catatan belajar, atau diskusi sejawat..."></textarea>
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">📷 Lampirkan Foto (Kompres Otomatis)</label>
          <input type="file" id="haiPostImgFile" accept="image/*" class="form-control" />
        </div>
        <div class="form-group">
          <label class="form-label">🎵 Sematkan Musik Latar (Opsional)</label>
          <select id="haiPostMusicPreset" class="form-control">
            <option value="">Tanpa Musik Latar</option>
            <option value="Relaksasi Klinik & Fokus Belajar|Haura Ambient Studio|https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3">🎵 Relaksasi Klinik &amp; Fokus Belajar</option>
            <option value="Semangat Pagi Ners|Haura Acoustic|https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3">🎸 Semangat Pagi Ners</option>
          </select>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="publishHaiPost()">🚀 Publikasikan ke HAI Link</button>
    </div>

    ${STATE.posts
      .map((p) => {
        const liked = (p.likes || []).includes(CURRENT_USER.id);
        return `
        <div class="post-card">
          <div class="post-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="avatar">${escapeHtml(p.userName.charAt(0))}</div>
              <div>
                <div style="font-size:0.88rem;font-weight:800;">
                  ${escapeHtml(p.userName)}
                  ${p.userRole === 'admin' ? '<span class="badge badge-teal" style="margin-left:4px;">Admin</span>' : ''}
                </div>
                <div style="font-size:0.7rem;color:#64748b;">${escapeHtml(p.createdAt)}</div>
              </div>
            </div>
            ${
              p.userId === CURRENT_USER.id || CURRENT_USER.role === 'admin'
                ? `<button type="button" class="btn btn-danger btn-sm" onclick="deleteHaiPost('${p.id}')">🗑️</button>`
                : ''
            }
          </div>
          <p style="font-size:0.86rem;white-space:pre-line;">${escapeHtml(p.text)}</p>
          ${p.image ? `<img src="${p.image}" class="post-media" alt="Post Media" />` : ''}
          ${
            p.musicUrl
              ? `<div class="glass-subcard" style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;background:#f0fdfa;">
                  <div style="font-size:0.78rem;">🎵 <b>${escapeHtml(p.musicTitle)}</b> — ${escapeHtml(p.musicArtist)}</div>
                  <button type="button" class="btn btn-primary btn-sm" onclick="playBackgroundMusic('${escapeHtml(p.musicTitle)}','${escapeHtml(p.musicArtist)}','${escapeHtml(p.musicUrl)}')">▶ Putar</button>
                </div>`
              : ''
          }
          <div class="post-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="toggleLikePost('${p.id}')">
              ${liked ? '❤️' : '🤍'} ${(p.likes || []).length} Suka
            </button>
            <span style="font-size:0.76rem;color:#64748b;">💬 ${(p.comments || []).length} Komentar</span>
          </div>
          <div style="margin-top:8px;">
            ${(p.comments || [])
              .map(
                (c) => `<div style="font-size:0.78rem;background:#f8fafc;padding:6px 10px;border-radius:10px;margin-bottom:4px;">
                <b>${escapeHtml(c.userName)}:</b> ${escapeHtml(c.text)}
              </div>`
              )
              .join('')}
            <div style="display:flex;gap:6px;margin-top:6px;">
              <input type="text" id="cmtInput_${p.id}" class="form-control" style="padding:7px 10px;font-size:0.8rem;" placeholder="Tulis komentar..." />
              <button type="button" class="btn btn-outline btn-sm" onclick="addCommentPost('${p.id}')">Kirim</button>
            </div>
          </div>
        </div>`;
      })
      .join('')}
  `;
}

async function publishHaiPost() {
  const text = document.getElementById('haiPostText').value.trim();
  const fileInput = document.getElementById('haiPostImgFile');
  const musicPreset = document.getElementById('haiPostMusicPreset').value;

  if (!text && (!fileInput || !fileInput.files.length)) {
    return showToast('Tulis catatan atau pilih foto terlebih dahulu.');
  }

  let imgData = '';
  if (fileInput && fileInput.files && fileInput.files[0]) {
    imgData = await compressImageFile(fileInput.files[0], 720, 0.72);
  }

  let musicTitle = '', musicArtist = '', musicUrl = '';
  if (musicPreset) {
    [musicTitle, musicArtist, musicUrl] = musicPreset.split('|');
  }

  STATE.posts.unshift({
    id: 'PST-' + Date.now(),
    userId: CURRENT_USER.id,
    userName: CURRENT_USER.name,
    userRole: CURRENT_USER.role,
    text,
    image: imgData,
    musicTitle,
    musicArtist,
    musicUrl,
    likes: [],
    comments: [],
    createdAt: new Date().toLocaleString('id-ID')
  });
  await saveState(true);
  showToast('🚀 Postingan berhasil dibagikan di HAI Link!');
  renderActiveTab();
}

async function toggleLikePost(postId) {
  const p = STATE.posts.find((x) => x.id === postId);
  if (!p) return;
  p.likes = p.likes || [];
  const idx = p.likes.indexOf(CURRENT_USER.id);
  if (idx >= 0) p.likes.splice(idx, 1);
  else p.likes.push(CURRENT_USER.id);
  await saveState(true);
  renderActiveTab();
}

async function addCommentPost(postId) {
  const p = STATE.posts.find((x) => x.id === postId);
  const input = document.getElementById('cmtInput_' + postId);
  if (!p || !input || !input.value.trim()) return;
  p.comments = p.comments || [];
  p.comments.push({
    id: 'CMT-' + Date.now(),
    userId: CURRENT_USER.id,
    userName: CURRENT_USER.name,
    text: input.value.trim(),
    createdAt: new Date().toLocaleString('id-ID')
  });
  await saveState(true);
  renderActiveTab();
}

async function deleteHaiPost(postId) {
  STATE.posts = STATE.posts.filter((p) => p.id !== postId);
  await saveState(true);
  showToast('Postingan dihapus.');
  renderActiveTab();
}

function playBackgroundMusic(title, artist, url) {
  const bar = document.getElementById('miniMusicBar');
  const audio = document.getElementById('globalAudioPlayer');
  document.getElementById('miniTrackTitle').textContent = title;
  document.getElementById('miniTrackArtist').textContent = artist;
  bar.classList.remove('hidden');
  audio.src = url;
  audio.play().catch(() => showToast('Ketuk tombol Play pada bar musik di bawah.'));
}

function openAddStoryModal() {
  openModal(
    'Buat HAI Story Baru',
    `
    <div class="form-group">
      <label class="form-label">Pilih Foto Story</label>
      <input type="file" id="storyImgFile" accept="image/*" class="form-control" />
    </div>
    <div class="form-group">
      <label class="form-label">Keterangan Singkat</label>
      <input type="text" id="storyCaptionInput" class="form-control" placeholder="Sedang mengikuti praktik klinis..." />
    </div>
    <button type="button" class="btn btn-primary btn-block" onclick="saveNewStory()">Bagikan Story</button>
  `
  );
}

async function saveNewStory() {
  const f = document.getElementById('storyImgFile');
  const cap = document.getElementById('storyCaptionInput').value.trim();
  if (!f || !f.files || !f.files[0]) return showToast('Pilih foto terlebih dahulu.');
  const img = await compressImageFile(f.files[0], 540, 0.72);
  STATE.stories.unshift({
    id: 'STR-' + Date.now(),
    userId: CURRENT_USER.id,
    userName: CURRENT_USER.name,
    caption: cap,
    image: img,
    createdAt: Date.now()
  });
  await saveState(true);
  closeModal();
  showToast('✨ Story berhasil ditambahkan!');
  renderActiveTab();
}

function openStoryViewer(storyId) {
  const st = STATE.stories.find((s) => s.id === storyId);
  if (!st) return;
  openModal(
    `Story — ${st.userName}`,
    `
    <img src="${st.image}" style="width:100%;max-height:420px;object-fit:contain;border-radius:14px;background:#0f172a;" />
    <p style="margin-top:10px;font-size:0.88rem;font-weight:600;">${escapeHtml(st.caption)}</p>
  `
  );
}

function openDirectChatModal() {
  const others = STATE.users.filter((u) => u.id !== CURRENT_USER.id);
  if (!CHAT_TARGET_ID && others.length) CHAT_TARGET_ID = others[0].id;
  const convo = STATE.messages.filter(
    (m) =>
      (m.fromId === CURRENT_USER.id && m.toId === CHAT_TARGET_ID) ||
      (m.fromId === CHAT_TARGET_ID && m.toId === CURRENT_USER.id)
  );

  openModal(
    '💬 Pesan Langsung (HAI Direct Chat)',
    `
    <div class="form-group">
      <label class="form-label">Pilih Penerima Pesan</label>
      <select id="chatReceiverSel" class="form-control" onchange="CHAT_TARGET_ID=this.value;openDirectChatModal();">
        ${others.map((u) => `<option value="${u.id}" ${u.id === CHAT_TARGET_ID ? 'selected' : ''}>${escapeHtml(u.name)} (${u.role})</option>`).join('')}
      </select>
    </div>
    <div style="max-height:240px;overflow-y:auto;background:#f8fafc;padding:10px;border-radius:14px;margin-bottom:10px;">
      ${
        convo.length
          ? convo
              .map(
                (m) => `<div style="margin-bottom:8px;text-align:${m.fromId === CURRENT_USER.id ? 'right' : 'left'};">
              <div style="display:inline-block;padding:8px 12px;border-radius:14px;font-size:0.8rem;background:${
                m.fromId === CURRENT_USER.id ? '#0d9488;color:#fff' : '#e2e8f0;color:#0f172a'
              };">
                ${escapeHtml(m.text)}
              </div>
              <div style="font-size:0.65rem;color:#94a3b8;">${escapeHtml(m.createdAt)}</div>
            </div>`
              )
              .join('')
          : '<p style="font-size:0.8rem;color:#94a3b8;text-align:center;">Belum ada percakapan.</p>'
      }
    </div>
    <div style="display:flex;gap:6px;">
      <input type="text" id="dmInput" class="form-control" placeholder="Tulis pesan..." />
      <button type="button" class="btn btn-primary" onclick="sendDirectMessage()">Kirim</button>
    </div>
  `
  );
}

async function sendDirectMessage() {
  const txt = document.getElementById('dmInput').value.trim();
  if (!txt || !CHAT_TARGET_ID) return;
  STATE.messages.push({
    id: 'MSG-' + Date.now(),
    fromId: CURRENT_USER.id,
    toId: CHAT_TARGET_ID,
    text: txt,
    createdAt: new Date().toLocaleString('id-ID')
  });
  await saveState(true);
  openDirectChatModal();
}

// ==========================================
// 15. PEMBUKUAN KEUANGAN & INVESTASI PENDIDIKAN
// ==========================================
function renderAdminFinance() {
  const totalIn = STATE.finance.filter((f) => f.type === 'Pemasukan').reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalOut = STATE.finance.filter((f) => f.type === 'Pengeluaran').reduce((a, b) => a + Number(b.amount || 0), 0);
  const maxVal = Math.max(totalIn, totalOut, 1);

  return `
    <div class="glass-card">
      <div class="section-title">
        <span>💰 Pembukuan Keuangan &amp; Arus Kas Lembaga</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="exportFinanceCsv()">📥 Export CSV</button>
      </div>
      <div class="grid-3" style="margin-bottom:14px;">
        <div class="glass-subcard" style="border-left:4px solid #059669;">
          <div style="font-size:0.72rem;color:#475569;">Total Pemasukan</div>
          <strong style="color:#059669;font-size:1rem;">${formatRupiah(totalIn)}</strong>
        </div>
        <div class="glass-subcard" style="border-left:4px solid #e11d48;">
          <div style="font-size:0.72rem;color:#475569;">Total Pengeluaran</div>
          <strong style="color:#e11d48;font-size:1rem;">${formatRupiah(totalOut)}</strong>
        </div>
        <div class="glass-subcard" style="border-left:4px solid #0284c7;">
          <div style="font-size:0.72rem;color:#475569;">Saldo Kas Bersih</div>
          <strong style="color:#0284c7;font-size:1rem;">${formatRupiah(totalIn - totalOut)}</strong>
        </div>
      </div>

      <div class="glass-subcard" style="margin-bottom:14px;">
        <div style="font-size:0.76rem;font-weight:700;margin-bottom:6px;">Perbandingan Pemasukan vs Pengeluaran</div>
        <div style="margin-bottom:6px;">
          <div style="font-size:0.72rem;">Pemasukan</div>
          <div style="height:12px;border-radius:99px;background:#10b981;width:${Math.round((totalIn / maxVal) * 100)}%;"></div>
        </div>
        <div>
          <div style="font-size:0.72rem;">Pengeluaran</div>
          <div style="height:12px;border-radius:99px;background:#f43f5e;width:${Math.round((totalOut / maxVal) * 100)}%;"></div>
        </div>
      </div>

      <div class="grid-3">
        <div class="form-group">
          <label class="form-label">Jenis Transaksi</label>
          <select id="finType" class="form-control">
            <option value="Pemasukan">Pemasukan (+)</option>
            <option value="Pengeluaran">Pengeluaran (-)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Kategori</label>
          <input type="text" id="finCat" class="form-control" placeholder="Biaya Pelatihan / BHP / Honor" />
        </div>
        <div class="form-group">
          <label class="form-label">Nominal (Rp)</label>
          <input type="number" id="finAmount" class="form-control" placeholder="500000" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Keterangan Transaksi</label>
        <input type="text" id="finDesc" class="form-control" placeholder="Rincian transaksi..." />
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="addFinanceRecord()">Catat Transaksi Kas</button>
    </div>

    <div class="glass-card">
      <div class="section-title"><span>📒 Jurnal Transaksi (${STATE.finance.length})</span></div>
      ${STATE.finance
        .map(
          (f) => `
        <div class="glass-subcard" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <span class="badge ${f.type === 'Pemasukan' ? 'badge-emerald' : 'badge-rose'}">${escapeHtml(f.type)}</span>
            <strong style="margin-left:6px;font-size:0.86rem;">${escapeHtml(f.description)}</strong>
            <div style="font-size:0.72rem;color:#64748b;">${escapeHtml(f.date)} • ${escapeHtml(f.category)}</div>
          </div>
          <strong style="color:${f.type === 'Pemasukan' ? '#059669' : '#be123c'};">${formatRupiah(f.amount)}</strong>
        </div>`
        )
        .join('')}
    </div>
  `;
}

async function addFinanceRecord() {
  const amount = Number(document.getElementById('finAmount').value || 0);
  const description = document.getElementById('finDesc').value.trim();
  if (!amount || !description) return showToast('Nominal dan keterangan wajib diisi.');
  STATE.finance.unshift({
    id: 'FIN-' + Date.now(),
    date: new Date().toISOString().slice(0, 10),
    type: document.getElementById('finType').value,
    category: document.getElementById('finCat').value.trim() || 'Umum',
    description,
    amount
  });
  await saveState(true);
  showToast('💰 Transaksi keuangan berhasil dicatat!');
  renderActiveTab();
}

function exportFinanceCsv() {
  const rows = [['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Nominal']];
  STATE.finance.forEach((f) => rows.push([f.date, f.type, f.category, f.description, f.amount]));
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Pembukuan_Haura_Institute_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

function renderAdminInvestment() {
  return `
    <div class="glass-card">
      <div class="section-title"><span>📈 Perencanaan Tabungan &amp; Investasi Pendidikan Anak</span></div>
      ${STATE.investments
        .map((inv) => {
          const pct = Math.min(100, Math.round((Number(inv.currentAmount) / Math.max(1, Number(inv.targetAmount))) * 100));
          const remain = Math.max(0, Number(inv.targetAmount) - Number(inv.currentAmount));
          const estMonths = inv.monthlyPlan > 0 ? Math.ceil(remain / inv.monthlyPlan) : 0;
          return `
          <div class="glass-subcard" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h4>${escapeHtml(inv.goalName)}</h4>
              <span class="badge badge-teal">${pct}% Tercapai</span>
            </div>
            <p style="font-size:0.78rem;color:#475569;margin:4px 0;">Instrumen: <b>${escapeHtml(inv.instrument)}</b></p>
            <div style="height:12px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin:8px 0;">
              <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#0d9488,#0284c7);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.8rem;">
              <span>Terkumpul: <b>${formatRupiah(inv.currentAmount)}</b></span>
              <span>Target: <b>${formatRupiah(inv.targetAmount)}</b></span>
            </div>
            <p style="font-size:0.75rem;color:#0f766e;margin-top:6px;">
              Setoran Rutin: ${formatRupiah(inv.monthlyPlan)}/bulan • Estimasi tercapai dalam ± <b>${estMonths} bulan</b>.
            </p>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <input type="number" id="topupInv_${inv.id}" class="form-control" placeholder="Tambah setoran (Rp)" />
              <button type="button" class="btn btn-primary btn-sm" onclick="topupInvestment('${inv.id}')">+ Setor</button>
            </div>
          </div>`;
        })
        .join('')}
    </div>
  `;
}

async function topupInvestment(invId) {
  const inv = STATE.investments.find((x) => x.id === invId);
  const add = Number(document.getElementById('topupInv_' + invId).value || 0);
  if (!inv || !add) return;
  inv.currentAmount = Number(inv.currentAmount || 0) + add;
  await saveState(true);
  showToast('📈 Saldo tabungan pendidikan berhasil ditambahkan!');
  renderActiveTab();
}

// ==========================================
// 16. PENGATURAN ADMIN (LOGO APLIKASI/PWA/FAVICON, VIDEO DEPAN, SERTIFIKAT & GOOGLE DRIVE) & PROFIL PESERTA
// ==========================================
function renderAdminSettings() {
  const cfg = STATE.config;
  const certCfg = cfg.certConfig;
  return `
    <div class="glass-card">
      <div class="section-title"><span>☁️ Koneksi Database Google Drive &amp; Sheets (Apps Script)</span></div>
      <div class="form-group">
        <label class="form-label">URL Web App Google Apps Script (Sudah Terhubung Otomatis)</label>
        <input type="url" id="setGasUrl" class="form-control" value="${escapeHtml(cfg.gasUrl)}" placeholder="https://script.google.com/macros/s/.../exec" />
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" onclick="savePortalSettings()">💾 Simpan &amp; Sinkronkan</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="pullFromGoogleDrive(true)">⬇️ Tarik Data dari Drive</button>
        ${
          LAST_SYNC_INFO.spreadsheetUrl
            ? `<a href="${LAST_SYNC_INFO.spreadsheetUrl}" target="_blank" class="btn btn-secondary btn-sm">📊 Buka Spreadsheet</a>`
            : ''
        }
      </div>
    </div>

    <div class="glass-card">
      <div class="section-title"><span>🏢 Identitas Lembaga, Logo Aplikasi (Icon Browser &amp; PWA) &amp; Video Beranda Depan</span></div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Nama Lembaga</label>
          <input type="text" id="setAppName" class="form-control" value="${escapeHtml(cfg.appName)}" />
        </div>
        <div class="form-group">
          <label class="form-label">No. WhatsApp Konfirmasi Admin (628...)</label>
          <input type="text" id="setAdminWa" class="form-control" value="${escapeHtml(cfg.adminWhatsapp)}" />
        </div>
      </div>

      <div class="glass-subcard" style="margin-bottom:12px;">
        <label class="form-label">Upload Logo Aplikasi (Otomatis jadi Logo PWA &amp; Icon Atas Tab Browser)</label>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="width:54px;height:54px;border-radius:14px;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;font-weight:800;">
            ${cfg.appLogo ? `<img src="${cfg.appLogo}" style="width:100%;height:100%;object-fit:cover;" />` : 'HI'}
          </div>
          <div style="flex:1;min-width:200px;">
            <input type="file" id="uploadMainAppLogoFile" accept="image/*" class="form-control" onchange="uploadMainAppLogo(this)" />
            <div style="font-size:0.72rem;color:#64748b;margin-top:4px;">Logo akan langsung diterapkan pada tab browser, icon aplikasi PWA, header, dan E-Sertifikat.</div>
          </div>
          ${cfg.appLogo ? `<button type="button" class="btn btn-danger btn-sm" onclick="resetMainAppLogo()">Reset Logo</button>` : ''}
        </div>
      </div>

      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Judul Video Promosi (Halaman Depan)</label>
          <input type="text" id="setVideoTitle" class="form-control" value="${escapeHtml(cfg.promoVideoTitle)}" />
        </div>
        <div class="form-group">
          <label class="form-label">URL Video MP4 / YouTube (Hanya Tampil di Dashboard Awal)</label>
          <input type="url" id="setVideoUrl" class="form-control" value="${escapeHtml(cfg.promoVideoUrl)}" />
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="savePortalSettings()">Simpan Identitas &amp; Video Depan</button>
    </div>

    <div class="glass-card">
      <div class="section-title"><span>🎨 Kustomisasi E-Sertifikat (Logo Mitra, Tanda Tangan &amp; Stempel)</span></div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Nama Penandatangan / Direktur</label>
          <input type="text" id="setCertDirector" class="form-control" value="${escapeHtml(certCfg.directorName)}" />
        </div>
        <div class="form-group">
          <label class="form-label">Jabatan Penandatangan</label>
          <input type="text" id="setCertDirTitle" class="form-control" value="${escapeHtml(certCfg.directorTitle)}" />
        </div>
      </div>
      <div class="grid-3">
        <div class="form-group">
          <label class="form-label">Upload Logo Mitra</label>
          <input type="file" accept="image/*" class="form-control" onchange="uploadCertAsset(this, 'partnerLogo')" />
        </div>
        <div class="form-group">
          <label class="form-label">Upload Tanda Tangan (PNG/JPG)</label>
          <input type="file" accept="image/*" class="form-control" onchange="uploadCertAsset(this, 'signatureImg')" />
        </div>
        <div class="form-group">
          <label class="form-label">Upload Stempel Lembaga</label>
          <input type="file" accept="image/*" class="form-control" onchange="uploadCertAsset(this, 'stampImg')" />
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="savePortalSettings()">Simpan Konfigurasi Sertifikat</button>
    </div>
  `;
}

async function uploadMainAppLogo(input) {
  const f = input.files && input.files[0];
  if (!f) return;
  const dataUrl = await compressImageFile(f, 512, 0.85);
  STATE.config.appLogo = dataUrl;
  applyBrandBranding();
  await saveState(true);
  showToast('🎨 Logo aplikasi berhasil diperbarui di PWA, Tab Browser & Sertifikat!');
  renderActiveTab();
}

async function resetMainAppLogo() {
  STATE.config.appLogo = '';
  applyBrandBranding();
  await saveState(true);
  showToast('Logo dikembalikan ke default.');
  renderActiveTab();
}

async function uploadCertAsset(input, fieldKey) {
  const f = input.files[0];
  if (!f) return;
  const dataUrl = await compressImageFile(f, 360, 0.78);
  STATE.config.certConfig[fieldKey] = dataUrl;
  await saveState(true);
  showToast('🖼️ Aset gambar sertifikat berhasil diperbarui!');
}

async function savePortalSettings() {
  STATE.config.gasUrl = document.getElementById('setGasUrl').value.trim();
  STATE.config.appName = document.getElementById('setAppName').value.trim() || 'Haura Institute';
  STATE.config.adminWhatsapp = document.getElementById('setAdminWa').value.trim() || '6281337593523';
  STATE.config.promoVideoTitle = document.getElementById('setVideoTitle').value.trim();
  STATE.config.promoVideoUrl = document.getElementById('setVideoUrl').value.trim();
  STATE.config.certConfig.directorName = document.getElementById('setCertDirector').value.trim();
  STATE.config.certConfig.directorTitle = document.getElementById('setCertDirTitle').value.trim();

  applyBrandBranding();
  await saveState(true);
  showToast('✅ Pengaturan berhasil disimpan & disinkronkan!');
}

function renderUserProfile() {
  return `
    <div class="glass-card">
      <div class="section-title"><span>👤 Profil Peserta &amp; Alumni</span></div>
      <div class="form-group">
        <label class="form-label">Foto Profil (Untuk ID Card &amp; HAI Link)</label>
        <input type="file" accept="image/*" class="form-control" onchange="uploadUserAvatar(this)" />
      </div>
      <div class="form-group">
        <label class="form-label">Nama Lengkap &amp; Gelar</label>
        <input type="text" id="profName" class="form-control" value="${escapeHtml(CURRENT_USER.name)}" />
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Instansi / Kampus / RS</label>
          <input type="text" id="profInst" class="form-control" value="${escapeHtml(CURRENT_USER.institution)}" />
        </div>
        <div class="form-group">
          <label class="form-label">No. WhatsApp</label>
          <input type="text" id="profPhone" class="form-control" value="${escapeHtml(CURRENT_USER.phone)}" />
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="saveUserProfile()">Simpan Perubahan Profil</button>
    </div>
  `;
}

async function uploadUserAvatar(input) {
  const f = input.files[0];
  if (!f) return;
  CURRENT_USER.avatar = await compressImageFile(f, 320, 0.75);
  await saveState(true);
  showToast('📸 Foto profil diperbarui!');
}

async function saveUserProfile() {
  CURRENT_USER.name = document.getElementById('profName').value.trim();
  CURRENT_USER.institution = document.getElementById('profInst').value.trim();
  CURRENT_USER.phone = document.getElementById('profPhone').value.trim();
  await saveState(true);
  document.getElementById('topUserSub').textContent = CURRENT_USER.name;
  showToast('✅ Profil berhasil disimpan!');
}
