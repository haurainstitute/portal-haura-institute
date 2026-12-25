/* ==========================================================================
   HAURA INSTITUTE PORTAL - CORE APPLICATION ENGINE (v2.6 Anti-Overwrite & Per-ID Upsert)
   ========================================================================== */

const APP_CFG = window.HAURA_DB_CONFIG || {};
const DB_MODE = String(APP_CFG.DB_MODE || 'firebase').toLowerCase();
const FIREBASE_DB_URL = String(APP_CFG.FIREBASE_DB_URL || '').trim().replace(/\/+$/, '');
const FIREBASE_AUTH_TOKEN = String(APP_CFG.FIREBASE_AUTH_TOKEN || '').trim();
const DRIVE_BACKUP_MODE = String(APP_CFG.DRIVE_BACKUP_MODE || 'trigger').toLowerCase();
const GAS_WEBAPP_URL = APP_CFG.GAS_WEBAPP_URL || 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec';
const GEMINI_API_KEY_CFG = APP_CFG.GEMINI_API_KEY || '';
const BG_SYNC_INTERVAL = Number(APP_CFG.BACKGROUND_SYNC_INTERVAL) || 15000;


// Kunci penyimpanan dipertahankan 100% agar seluruh data peserta & foto profil lama tetap aman
const STORAGE_KEY = 'haura_institute_master_db_v2';
const SESSION_KEY = 'haura_institute_session_v2';
const TAB_KEY = 'haura_institute_active_tab_v2';
const ADMIN_SUBTAB_KEY = 'haura_institute_admin_subtab_v2';
const CART_KEY = 'haura_institute_shop_cart_v2';
const NOTIF_KEY = 'haura_institute_notifs_v2';

const DEFAULT_DB = {
  settings: {
    appName: 'Haura Institute',
    companyName: 'Haura Institute',
    tagline: 'Pengembangan Kompetensi Klinis & Sertifikasi Tenaga Kesehatan',
    address: 'Dusun Mesaleng, Desa Bagu, Kec. Pringgarata, Kab. Lombok Tengah, NTB',
    phoneWA: '6281337593523',
    email: 'admin@haurainstitute.id',
    orgStructure: 'Direktur: Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep. | Divisi Akademik & Kurikulum Klinis | Divisi Sertifikasi & Kemitraan',
    logoUrl: '',
    landingVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    certPrefix: 'HI-SKP/XII/2026',
    certTitle: 'SERTIFIKAT KOMPETENSI PELATIHAN KLINIS',
    certIntro: 'Diberikan kepada:',
    certBody: 'Telah mengikuti dan dinyatakan KOMPETEN dalam program pelatihan klinis dan bimbingan teknis keperawatan yang diselenggarakan secara resmi oleh lembaga.',
    certCity: 'Lombok Tengah',
    certDate: '10 Desember 2026',
    certPaperSize: 'A4',
    certOrientation: 'landscape',
    certBgImage: '',
    certBgOpacity: 0.88,
    certLeftRole: 'Direktur Haura Institute',
    certLeftName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
    certLeftSign: '',
    certRightRole: 'Ketua Panitia / Koordinator Diklat',
    certRightName: 'Ns. Koordinator Akademik, S.Kep.',
    certRightSign: '',
    partnerEnabled: false,
    partnerName: 'Lembaga Mitra Kesehatan',
    partnerLogo: '',
    partnerSignRole: 'Pimpinan Lembaga Mitra',
    partnerSignName: 'Pimpinan Mitra, M.Kes.',
    partnerSignImg: '',
    geminiApiKey: '',
    telenursingFee: 150000,
    telenursingWA: '6281337593523',
    telenursingDefaultReply: 'Laporan klinis SOAP/SBAR telah diterima oleh Tim Ners Spesialis Haura Institute. Lakukan monitoring tanda-tanda vital (TD, Nadi, RR, Suhu, SpO2) setiap 15-30 menit, pastikan patensi jalan napas dan akses vaskular adekuat, serta dokumentasikan respon pasien sambil menunggu arahan kolaboratif Ners Spesialis.',
    futureRegFee: 250000,
    futureDailyFee: 15000,
    futureWeeklyFee: 100000,
    futureMonthlyFee: 350000,
    futureBillingAccount: 'Bank BRI: 0052-01-000000-53-0 a.n. Haura Institute (Konfirmasi WA: 081337593523)',
    futureBenefits: 'Program perencanaan modal Praktik Mandiri Perawat disertai pendampingan pengurusan izin SIPP.'
  },
  users: [
    {
      id: 'admin-001',
      role: 'admin',
      username: 'admin',
      password: '1234',
      fullName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
      angkatan: 'Manajemen Pusat',
      regNumber: 'ADM-001',
      nik: '5202000000000001',
      birthPlace: 'Lombok Tengah',
      birthDate: '1993-04-20',
      gender: 'Laki-laki',
      address: 'Dusun Mesaleng, Desa Bagu, Kec. Pringgarata, Kab. Lombok Tengah, NTB',
      phone: '081337593523',
      email: 'admin@haurainstitute.id',
      institution: 'Haura Institute',
      photoUrl: '',
      bannerUrl: '',
      trainingId: 'trn-001',
      certPublished: true,
      certNumber: '000/HI-SKP/XII/2026',
      idCardPublished: true,
      telenursingActive: true,
      paymentStatus: 'Lunas',
      paymentAmount: 0,
      paymentNote: 'Administrator Utama',
      lastSeen: Date.now()
    }
  ],
  trainings: [
    {
      id: 'trn-001',
      title: 'Pelatihan Keperawatan Klinis Terpadu (Tindakan Kolaboratif & Mandiri)',
      description: 'Pelatihan intensif 10 hari meliputi Bimtek hari pertama, pemasangan infus, injeksi IV/IM/SC/IC, pengambilan darah vena & arteri, perawatan luka modern, dan hecting dengan evaluasi teori & praktik.',
      price: 1500000,
      schedule: '10 Pertemuan (Bimtek + Praktik Laboratorium & Evaluasi)',
      competencies: [
        'Melakukan Bimbingan Teknis & Keselamatan Pasien (Patient Safety)',
        'Melakukan Pemasangan Akses Vaskular Perifer (Infus / IV Cannulation)',
        'Melakukan Pemberian Terapi Injeksi Parenteral (IV, IM, SC, IC)',
        'Melakukan Pengambilan Sampel Darah Vena dan Arteri (AGD)',
        'Melakukan Perawatan Luka Modern (Modern Wound Care Dressing)',
        'Melakukan Tindakan Penjahitan Luka Sederhana (Suturing / Hecting)'
      ]
    },
    {
      id: 'trn-002',
      title: 'Workshop Modern Wound Care & Manajemen Luka Kronis',
      description: 'Penguasaan pengkajian luka TIME, debridement konservatif, pemilihan balutan modern, dan edukasi perawatan luka diabetes.',
      price: 850000,
      schedule: '3 Hari Intensif + Praktik Kasus',
      competencies: [
        'Melakukan Pengkajian Luka Holistik Berbasis Konsep TIME',
        'Melakukan Pencucian Luka dan Debridement Mekanik/Autolitik',
        'Memilih dan Mengaplikasikan Modern Dressing Sesuai Eksudat Luka',
        'Menyusun Dokumentasi Asuhan Keperawatan Luka'
      ]
    }
  ],
  posts: [
    {
      id: 'post-001',
      authorId: 'admin-001',
      authorName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
      authorBatch: 'Manajemen Pusat',
      authorPhoto: '',
      caption: 'Selamat datang di HAI Link — ruang kolaborasi, diskusi kasus klinis, dan berbagi dokumentasi praktik antar peserta dan alumni Haura Institute.',
      imageUrl: '',
      createdAt: new Date().toISOString(),
      likes: ['admin-001'],
      reposts: 0,
      comments: []
    }
  ],
  stories: [],
  messages: [],
  books: [
    {
      id: 'book-001',
      title: 'Modul Saku Tindakan Kolaboratif & Mandiri Keperawatan',
      category: 'Modul Klinis Utama',
      updatedAt: '2026-12-01',
      accessType: 'all',
      accessTrainingId: '',
      accessBatch: '',
      accessUserIds: [],
      htmlContent: `<div style="font-family:sans-serif;line-height:1.7;padding:12px;">
        <h2 style="color:#0f4c81;border-bottom:2px solid #0d9488;padding-bottom:8px;">Modul Saku Tindakan Keperawatan Klinis</h2>
        <p><strong>1. Prinsip Dasar Pemasangan Infus (IV Cannulation):</strong> Pastikan verifikasi 6 benar obat/cairan, kebersihan tangan 5 momen WHO, pemilihan vena distal yang lurus dan elastis, serta fiksasi transparan yang aman.</p>
        <p><strong>2. Injeksi Parenteral (IV, IM, SC, IC):</strong></p>
        <ul>
          <li><strong>Intrakutan (IC):</strong> Sudut 10–15°, untuk skin test antibiotik, pastikan terbentuk undulasi/gelembung kecil.</li>
          <li><strong>Subkutan (SC):</strong> Sudut 45–90°, area abdomen/lengan atas untuk insulin atau antikoagulan.</li>
          <li><strong>Intramuskular (IM):</strong> Sudut 90°, area ventrogluteal atau deltoid.</li>
          <li><strong>Intravena (IV):</strong> Sudut 15–30° langsung ke lumen vena atau melalui injection port infus.</li>
        </ul>
        <p><strong>3. Pengambilan Darah Vena & Arteri:</strong> Untuk arteri radialis wajib melakukan <em>Modified Allen's Test</em> terlebih dahulu dan menggunakan spuit berheparin dengan sudut 45°.</p>
        <p><strong>4. Perawatan Luka Modern:</strong> Gunakan prinsip <em>moist wound healing</em> dengan konsep pengkajian <strong>TIME</strong> (Tissue, Infection/Inflammation, Moisture balance, Edge of wound).</p>
      </div>`
    }
  ],
  finance: [
    {
      id: 'fin-001',
      type: 'expense',
      title: 'Honorarium Tutor & Instruktur Praktik Klinis',
      category: 'Gaji Tutor',
      amount: 500000,
      date: '2026-12-05',
      note: 'Bimtek & Evaluasi Praktik'
    }
  ],
  exams: [
    {
      id: 'q-001',
      trainingId: 'trn-001',
      question: 'Berapakah sudut insersi jarum yang tepat saat melakukan tindakan injeksi Intrakutan (IC) untuk skin test?',
      options: ['10 - 15 derajat', '30 - 45 derajat', '60 derajat', '90 derajat', '5 derajat tegak lurus'],
      answerIndex: 0
    },
    {
      id: 'q-002',
      trainingId: 'trn-001',
      question: 'Pemeriksaan sirkulasi kolateral yang wajib dilakukan sebelum pengambilan darah arteri radialis adalah:',
      options: ['Tes Romberg', 'Modified Allen Test', 'Tes Homan', 'Tes Rinne', 'Tes Phalen'],
      answerIndex: 1
    }
  ],
  exam_results: [],
  consultations: [],
  future_invest: [],
  news: [
    {
      id: 'news-001',
      title: 'Pembukaan Pendaftaran Pelatihan Keterampilan Klinis & Perawatan Luka Angkatan Terbaru',
      date: '10 Desember 2026',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
      summary: 'Pendaftaran peserta pelatihan tindakan kolaboratif & mandiri keperawatan dilengkapi sertifikat kompetensi 2 lembar terverifikasi QR Code.',
      content: 'Haura Institute membuka pendaftaran bagi mahasiswa keperawatan, profesi Ners, dan perawat klinis untuk mengikuti pelatihan keterampilan klinis terpadu. Setiap peserta mendapatkan modul buku digital offline, ID Card resmi, serta sertifikat kompetensi 2 halaman yang tervalidasi QR Code.'
    }
  ],
  gallery: [
    {
      id: 'gal-001',
      caption: 'Praktik Pemasangan Akses Vaskular & Injeksi Parenteral',
      imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'gal-002',
      caption: 'Bimbingan Teknis & Simulasi Perawatan Luka Modern',
      imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'gal-003',
      caption: 'Evaluasi Keterampilan Klinis Peserta Pelatihan',
      imageUrl: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'gal-004',
      caption: 'Penyerahan Sertifikat Kompetensi & ID Card Resmi',
      imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80'
    }
  ],
  shop_items: [
    {
      id: 'alk-001',
      name: 'Set Hecting & Bedah Minor Stainless Steril (12 Pcs)',
      category: 'Instrumen Bedah Minor',
      price: 285000,
      orderType: 'Ready Stock',
      poEstimate: 'Siap Kirim',
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=80',
      description: 'Lengkap dengan Needle Holder, Gunting Jaringan, Pinset Anatomis & Chirurgis, Klem Arteri, Scalpel Handle, dan Bak Instrumen Stainless.'
    },
    {
      id: 'alk-002',
      name: 'Modern Wound Care Dressing Starter Kit',
      category: 'Perawatan Luka',
      price: 340000,
      orderType: 'Pre-Order (PO)',
      poEstimate: 'Estimasi 3-5 Hari Kerja',
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=80',
      description: 'Paket lengkap balutan luka modern: Hydrocolloid, Calcium Alginate, Foam Dressing, Transparent Film, dan cairan pencuci luka.'
    },
    {
      id: 'alk-003',
      name: 'Nurse Clinical Kit (Tensimeter, Stetoskop, Penlight & Tas)',
      category: 'Pemeriksaan Fisik',
      price: 420000,
      orderType: 'Ready Stock',
      poEstimate: 'Siap Kirim',
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=700&q=80',
      description: 'Paket pemeriksaan tanda-tanda vital dan praktik lapangan perawat lengkap dengan tas perlengkapan klinis.'
    }
  ],
  shop_orders: [],
  meetings: [
    {
      id: 'meet-001',
      title: 'Bimbingan Teknis & Diskusi Kasus Klinis Terpadu',
      date: '2026-12-15',
      startTime: '19:30',
      endTime: '21:00',
      description: 'Sesi konferensi video langsung bersama instruktur klinis Haura Institute.',
      accessType: 'all',
      accessBatch: '',
      accessTrainingId: '',
      accessUserIds: [],
      status: 'Terjadwal',
      createdBy: 'admin-001'
    }
  ],
  manual_certificates: []
};

let DB = loadLocalDB();
let currentUser = loadSession();
let currentTab = localStorage.getItem(TAB_KEY) || 'hailink';
let currentAdminSubTab = localStorage.getItem(ADMIN_SUBTAB_KEY) || 'settings';
let isSyncing = false;
let hasInitialCloudSync = false;
let pendingSyncCollections = new Set();
let pendingDeletedIds = {};
const SYNC_COLLECTIONS = Object.keys(DEFAULT_DB);
let lastSyncedSnapshots = {};
let lastKnownMetaVersions = {};
let driveBackupTimers = {};
let driveBackupBuffers = {};
let heartbeatTimer = null;
let bgPollTimer = null;


// Shop Cart State
let shopCart = loadShopCart();
let shopFilterMode = 'ALL';
let shopSubView = 'catalog'; // 'catalog' | 'orders'

// Notifications State
let appNotifications = loadAppNotifications();
let lastKnownSnapshot = null;

// Music State
let musicPlaylist = JSON.parse(localStorage.getItem('haura_music_playlist') || '[]');
let musicSearchResults = [];
let currentTrackIndex = -1;
let isPlayingMusic = false;
let ytPlayerInstance = null;
let ytProgressTimer = null;
let activeAudioMode = 'html5'; // 'html5' | 'youtube'

// ==========================================================================
// 1. STORAGE & CLOUD SYNC ENGINE (SAFE BACKWARD-COMPATIBLE MERGE)
// ==========================================================================
function sortNewestFirst(arr) {
  if (!Array.isArray(arr)) return [];
  return [...arr].sort((a, b) => {
    const ta = new Date(a.createdAt || a.time || 0).getTime() || 0;
    const tb = new Date(b.createdAt || b.time || 0).getTime() || 0;
    return tb - ta;
  });
}

function loadLocalDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
      return JSON.parse(JSON.stringify(DEFAULT_DB));
    }
    const parsed = JSON.parse(raw);
    const merged = {
      ...DEFAULT_DB,
      ...parsed,
      settings: { ...DEFAULT_DB.settings, ...(parsed.settings || {}) }
    };
    ['shop_items', 'shop_orders', 'meetings', 'manual_certificates'].forEach(col => {
      if (!Array.isArray(parsed[col])) {
        merged[col] = JSON.parse(JSON.stringify(DEFAULT_DB[col]));
      }
    });
    merged.posts = sortNewestFirst(merged.posts || []);
    merged.stories = sortNewestFirst(merged.stories || []);
    return merged;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
}

function saveLocalDB() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
  } catch (e) {}
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveSession(userObj) {
  currentUser = userObj;
  if (userObj) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

function loadShopCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveShopCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(shopCart));
  } catch (e) {}
}

function setSyncIndicator(state, label) {
  const dot = document.getElementById('sync-status-dot');
  const text = document.getElementById('sync-status-text');
  if (!dot || !text) return;
  if (state === 'syncing') {
    dot.classList.add('syncing');
    text.textContent = label || 'Sinkron...';
  } else {
    dot.classList.remove('syncing');
    text.textContent = label || 'Aktif';
  }
}

function isFirebaseEnabled() {
  return DB_MODE === 'firebase'
    && Boolean(FIREBASE_DB_URL)
    && !FIREBASE_DB_URL.includes('NAMA-PROYEK');
}

function sanitizeFbKey(rawKey) {
  return String(rawKey || '').trim().replace(/[.$#\[\]\/]/g, '_');
}

function fbBuildUrl(path, silent = false) {
  const cleanPath = String(path || '').replace(/^\/+/, '');
  const base = `${FIREBASE_DB_URL}/${cleanPath}.json`;
  const params = [];
  if (FIREBASE_AUTH_TOKEN) params.push(`auth=${encodeURIComponent(FIREBASE_AUTH_TOKEN)}`);
  if (silent) params.push('print=silent');
  return params.length ? `${base}?${params.join('&')}` : base;
}

function firebaseNodeToArray(node) {
  if (!node) return [];
  if (Array.isArray(node)) {
    return node.filter(item => item && typeof item === 'object');
  }
  if (typeof node === 'object') {
    return Object.keys(node)
      .map(k => node[k])
      .filter(item => item && typeof item === 'object');
  }
  return [];
}

// Mirror fire-and-forget ke Code.gs (hanya dipakai bila DRIVE_BACKUP_MODE = 'instant' atau 'both')
function scheduleInstantDriveBackup(collectionName, changedItems, deletedIds) {
  if (!GAS_WEBAPP_URL || !navigator.onLine) return;
  if (!driveBackupBuffers[collectionName]) {
    driveBackupBuffers[collectionName] = { itemsMap: {}, deletedSet: new Set() };
  }
  const buf = driveBackupBuffers[collectionName];
  if (collectionName === 'settings') {
    buf.settingsObj = changedItems;
  } else {
    (deletedIds || []).forEach(d => {
      const idStr = String(d || '').trim();
      if (idStr) {
        buf.deletedSet.add(idStr);
        delete buf.itemsMap[idStr];
      }
    });
    (changedItems || []).forEach(it => {
      if (it && it.id) buf.itemsMap[String(it.id)] = it;
    });
  }

  if (driveBackupTimers[collectionName]) clearTimeout(driveBackupTimers[collectionName]);
  driveBackupTimers[collectionName] = setTimeout(() => {
    const snap = driveBackupBuffers[collectionName];
    delete driveBackupBuffers[collectionName];
    delete driveBackupTimers[collectionName];
    if (!snap) return;

    const payloadItems = collectionName === 'settings'
      ? (snap.settingsObj || DB.settings)
      : Object.values(snap.itemsMap);

    fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'saveCollection',
        collection: collectionName,
        items: payloadItems,
        deletedIds: Array.from(snap.deletedSet)
      })
    }).catch(() => {});
  }, 2000);
}

const DRIVE_PULL_LOG_KEY = 'haura_drive_pull_log';
const DRIVE_BACKUP_LOG_KEY = 'haura_drive_backup_log';
let isDriveActionBusy = false;

function readDriveActionLog(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveDriveActionLog(storageKey, message, details = '') {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      message: String(message || ''),
      details: String(details || ''),
      at: new Date().toLocaleString('id-ID')
    }));
  } catch (e) {}
}

function setDriveButtonsDisabled(disabled) {
  ['btnPullDriveSafe', 'btnBackupToDrive', 'btnPullDriveOverwrite'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.disabled = disabled;
      el.style.opacity = disabled ? '0.6' : '1';
      el.style.pointerEvents = disabled ? 'none' : 'auto';
    }
  });
}

function renderDriveSyncLogHtml() {
  const pullLog = readDriveActionLog(DRIVE_PULL_LOG_KEY);
  const backupLog = readDriveActionLog(DRIVE_BACKUP_LOG_KEY);
  const pullText = pullLog
    ? `${escapeHtml(pullLog.message)}${pullLog.details ? `<div style="margin-top:3px;opacity:0.85;word-break:break-word;">${escapeHtml(pullLog.details)}</div>` : ''}`
    : 'Belum pernah ditarik dari perangkat ini.';
  const backupText = backupLog ? escapeHtml(backupLog.message) : 'Belum ada backup manual dari perangkat ini.';

  return `
    <div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:rgba(255,255,255,0.72);border:1px solid rgba(15,23,42,0.08);font-size:0.74rem;line-height:1.45;">
      <div><strong>Riwayat Tarik (Drive → Firebase):</strong> ${pullText}</div>
      <div style="margin-top:4px;"><strong>Riwayat Backup (Firebase → Drive):</strong> ${backupText}</div>
    </div>
  `;
}

async function triggerPullDriveToFirebase(onlyMissing = true) {
  if (!requireAdmin() || isDriveActionBusy) return;
  if (!isFirebaseEnabled()) {
    showMicroToast('Belum Aktif', 'Isi FIREBASE_DB_URL di db-config.js terlebih dahulu.');
    return;
  }

  if (onlyMissing) {
    const ok = confirm(
      'Tarik data lama dari Google Drive & Sheets ke Firebase?\n\n' +
      '• Aman: hanya data yang BELUM ADA di Firebase yang ditambahkan.\n' +
      '• Data di Google Drive tetap utuh dan tidak dihapus.\n' +
      '• Data terbaru di Firebase tidak akan ditimpa.'
    );
    if (!ok) return;
  } else {
    const ok = confirm(
      'PERINGATAN: Pulihkan Penuh akan MENIMPA isi Firebase dengan arsip Google Drive & Sheets!\n\n' +
      'Lanjutkan hanya jika Anda yakin ingin mengembalikan seluruh database ke versi Drive.'
    );
    if (!ok) return;
    const verifyText = prompt('Ketik PULIHKAN (huruf kapital) untuk konfirmasi:');
    if (verifyText !== 'PULIHKAN') {
      showMicroToast('Dibatalkan', 'Pemulihan penuh dibatalkan.');
      return;
    }
  }

  isDriveActionBusy = true;
  setDriveButtonsDisabled(true);
  setSyncIndicator('syncing', onlyMissing ? 'Tarik Drive...' : 'Pulihkan...');
  const logEl = document.getElementById('driveSyncStatusLog');
  if (logEl) {
    logEl.innerHTML = `<div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:rgba(255,255,255,0.72);font-size:0.74rem;">⏳ Sedang memproses data dari Google Drive ke Firebase, mohon tunggu...</div>`;
  }

  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'migrateDriveToFirebase',
        onlyMissing: Boolean(onlyMissing)
      })
    });
    const json = await res.json();
    if (json && json.status === 'ok') {
      const detailStr = Array.isArray(json.summary) ? json.summary.join(' • ') : '';
      saveDriveActionLog(DRIVE_PULL_LOG_KEY, json.message || 'Tarik data berhasil.', detailStr);
      showMicroToast('Tarik Data Berhasil', json.message || 'Data Drive berhasil masuk ke Firebase.');
      await pullFromCloud(false, true);
      if (logEl) logEl.innerHTML = renderDriveSyncLogHtml();
    } else {
      throw new Error((json && json.message) || 'Gagal menarik data dari Google Drive.');
    }
  } catch (err) {
    showMicroToast('Tarik Data Gagal', err.message || 'Gagal menghubungi Code.gs.');
    if (logEl) {
      logEl.innerHTML = `
        <div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:0.74rem;">
          Gagal: ${escapeHtml(err.message || 'Tidak dapat terhubung ke Code.gs')}
        </div>
      ` + renderDriveSyncLogHtml();
    }
  } finally {
    isDriveActionBusy = false;
    setDriveButtonsDisabled(false);
    setSyncIndicator('synced', 'Aktif');
  }
}

async function triggerManualDriveBackup() {
  if (!requireAdmin() || isDriveActionBusy) return;
  isDriveActionBusy = true;
  setDriveButtonsDisabled(true);
  setSyncIndicator('syncing', 'Backup Drive...');
  showMicroToast('Backup Drive', 'Memulai cadangan database Firebase ke Google Drive...');

  const logEl = document.getElementById('driveSyncStatusLog');
  if (logEl) {
    logEl.innerHTML = `<div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:rgba(255,255,255,0.72);font-size:0.74rem;">⏳ Sedang mencadangkan data Firebase ke Google Drive...</div>`;
  }

  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'backupFromFirebase' })
    });
    const json = await res.json();
    if (json && json.status === 'ok') {
      saveDriveActionLog(DRIVE_BACKUP_LOG_KEY, json.message || 'Backup berhasil.');
      showMicroToast('Backup Berhasil', json.message || 'Database Firebase tersimpan di Google Drive.');
      if (logEl) logEl.innerHTML = renderDriveSyncLogHtml();
    } else {
      throw new Error((json && json.message) || 'Backup gagal');
    }
  } catch (err) {
    showMicroToast('Backup Gagal', err.message || 'Gagal menghubungi Code.gs.');
    if (logEl) {
      logEl.innerHTML = `
        <div style="margin-top:10px;padding:9px 11px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:0.74rem;">
          Gagal: ${escapeHtml(err.message || 'Tidak dapat terhubung ke Code.gs')}
        </div>
      ` + renderDriveSyncLogHtml();
    }
  } finally {
    isDriveActionBusy = false;
    setDriveButtonsDisabled(false);
    setSyncIndicator('synced', 'Aktif');
  }
}

function flushPendingCollections() {
  if (pendingSyncCollections.size === 0) return;
  const toFlush = Array.from(pendingSyncCollections);
  pendingSyncCollections.clear();
  setTimeout(() => {
    toFlush.forEach(col => syncCollection(col));
  }, 250);
}

async function syncCollection(collectionName, deletedIds = []) {
  saveLocalDB();
  if (Array.isArray(deletedIds) && deletedIds.length > 0) {
    if (!pendingDeletedIds[collectionName]) pendingDeletedIds[collectionName] = [];
    deletedIds.forEach(id => {
      const cleanId = String(id || '').trim();
      if (cleanId && !pendingDeletedIds[collectionName].includes(cleanId)) {
        pendingDeletedIds[collectionName].push(cleanId);
      }
    });
  }

  // PENGAMAN ANTI-TIMPA: Tunggu pullFromCloud() pertama selesai sebelum mendorong data
  if (!hasInitialCloudSync) {
    pendingSyncCollections.add(collectionName);
    setSyncIndicator('syncing', 'Sinkron Awal...');
    if (!isSyncing) {
      pullFromCloud(true);
    }
    return;
  }

  const delToSend = pendingDeletedIds[collectionName] ? [...pendingDeletedIds[collectionName]] : [];

  // ==================== JALUR UTAMA: FIREBASE RTDB ====================
  if (isFirebaseEnabled()) {
    setSyncIndicator('syncing', 'Sinkron...');
    try {
      let changedItemsForBackup = [];
      let didWrite = false;

      if (collectionName === 'settings') {
        const serializedSettings = JSON.stringify(DB.settings || {});
        if (lastSyncedSnapshots.settings === serializedSettings) {
          setSyncIndicator('synced', 'Aktif');
          return;
        }
        const res = await fetch(fbBuildUrl('settings', true), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: serializedSettings
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        lastSyncedSnapshots.settings = serializedSettings;
        changedItemsForBackup = DB.settings;
        didWrite = true;
      } else {
        const prevMap = lastSyncedSnapshots[collectionName] || {};
        const patchPayload = {};
        const sentSerialized = {};
        const localArr = Array.isArray(DB[collectionName]) ? DB[collectionName] : [];

        delToSend.forEach(d => {
          const safeDelKey = sanitizeFbKey(d);
          if (safeDelKey) patchPayload[safeDelKey] = null;
        });

        localArr.forEach((item, idx) => {
          if (!item || typeof item !== 'object') return;
          if (!item.id) item.id = `${collectionName}_${Date.now()}_${idx}`;
          const safeKey = sanitizeFbKey(item.id);
          const serialized = JSON.stringify(item);
          if (prevMap[safeKey] !== serialized) {
            patchPayload[safeKey] = item;
            sentSerialized[safeKey] = serialized;
            changedItemsForBackup.push(item);
          }
        });

        if (Object.keys(patchPayload).length === 0) {
          setSyncIndicator('synced', 'Aktif');
          return;
        }

        const res = await fetch(fbBuildUrl(collectionName, true), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patchPayload)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);

        if (!lastSyncedSnapshots[collectionName]) lastSyncedSnapshots[collectionName] = {};
        Object.keys(sentSerialized).forEach(k => {
          lastSyncedSnapshots[collectionName][k] = sentSerialized[k];
        });
        delToSend.forEach(d => {
          delete lastSyncedSnapshots[collectionName][sanitizeFbKey(d)];
        });
        didWrite = true;
      }

      if (pendingDeletedIds[collectionName]) {
        const sentDelSet = new Set(delToSend.map(String));
        pendingDeletedIds[collectionName] = pendingDeletedIds[collectionName].filter(id => !sentDelSet.has(String(id)));
        if (pendingDeletedIds[collectionName].length === 0) delete pendingDeletedIds[collectionName];
      }

      if (didWrite) {
        // Tandai timestamp perubahan agar perangkat lain tahu ada pembaruan (hemat kuota)
        const metaRes = await fetch(fbBuildUrl('meta/versions', false), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ [collectionName]: { '.sv': 'timestamp' } })
        });
        if (metaRes.ok) {
          const metaJson = await metaRes.json();
          if (metaJson && metaJson[collectionName] !== undefined) {
            lastKnownMetaVersions[collectionName] = metaJson[collectionName];
          }
        }

        // Backup diam-diam tanpa await jika mode 'instant' atau 'both' diaktifkan
        if (DRIVE_BACKUP_MODE === 'instant' || DRIVE_BACKUP_MODE === 'both') {
          scheduleInstantDriveBackup(collectionName, changedItemsForBackup, delToSend);
        }
      }

      setSyncIndicator('synced', 'Aktif');
    } catch (err) {
      pendingSyncCollections.add(collectionName);
      setSyncIndicator('synced', 'Offline');
    }
    return;
  }

  // ==================== FALLBACK: GOOGLE APPS SCRIPT ====================
  setSyncIndicator('syncing', 'Sinkron...');
  try {
    const payload = {
      action: 'saveCollection',
      collection: collectionName,
      items: DB[collectionName],
      deletedIds: delToSend
    };
    const res = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json && json.status === 'ok') {
      delete pendingDeletedIds[collectionName];
      setSyncIndicator('synced', 'Aktif');
    } else {
      setSyncIndicator('synced', 'Tersimpan');
    }
  } catch (err) {
    pendingSyncCollections.add(collectionName);
    setSyncIndicator('synced', 'Offline');
  }
}

async function pullFromCloud(silent = true, forceFull = false) {
  if (isSyncing) return;
  isSyncing = true;
  if (!silent) setSyncIndicator('syncing', 'Memuat...');
  let statusLabel = hasInitialCloudSync ? 'Aktif' : 'Menunggu Server';

  try {
    const cloud = {};
    let fetchedCols = [];

    // ==================== JALUR UTAMA: FIREBASE RTDB ====================
    if (isFirebaseEnabled()) {
      const metaRes = await fetch(fbBuildUrl('meta/versions', false));
      if (!metaRes.ok) throw new Error('Firebase meta HTTP ' + metaRes.status);
      const metaVersions = await metaRes.json();

      if (!hasInitialCloudSync || forceFull) {
        const fullRes = await fetch(fbBuildUrl('', false));
        if (!fullRes.ok) throw new Error('Firebase root HTTP ' + fullRes.status);
        const fullJson = await fullRes.json();

        if (!fullJson || typeof fullJson !== 'object') {
          hasInitialCloudSync = true;
          lastSyncedSnapshots = {};
          statusLabel = 'Firebase Kosong';
          flushPendingCollections();
          return;
        }

        SYNC_COLLECTIONS.forEach(key => {
          if (fullJson[key] !== undefined && fullJson[key] !== null) {
            cloud[key] = key === 'settings' ? fullJson[key] : firebaseNodeToArray(fullJson[key]);
            fetchedCols.push(key);
          } else if (metaVersions && metaVersions[key] !== undefined) {
            cloud[key] = key === 'settings' ? {} : [];
            fetchedCols.push(key);
          }
        });

        if (metaVersions && typeof metaVersions === 'object') {
          lastKnownMetaVersions = { ...metaVersions };
        }
      } else {
        // Polling latar belakang hemat bandwidth: hanya tarik koleksi yang timestamp-nya berubah
        if (!metaVersions || typeof metaVersions !== 'object') {
          statusLabel = 'Aktif';
          flushPendingCollections();
          return;
        }

        const changedCols = Object.keys(metaVersions).filter(col =>
          SYNC_COLLECTIONS.includes(col) &&
          Number(metaVersions[col]) !== Number(lastKnownMetaVersions[col] || 0)
        );

        if (changedCols.length === 0) {
          statusLabel = 'Aktif';
          flushPendingCollections();
          return;
        }

        await Promise.all(changedCols.map(async (col) => {
          const cRes = await fetch(fbBuildUrl(col, false));
          if (!cRes.ok) return;
          const cData = await cRes.json();
          cloud[col] = col === 'settings'
            ? (cData && typeof cData === 'object' ? cData : {})
            : firebaseNodeToArray(cData);
          fetchedCols.push(col);
          lastKnownMetaVersions[col] = metaVersions[col];
        }));

        if (fetchedCols.length === 0) {
          statusLabel = 'Aktif';
          flushPendingCollections();
          return;
        }
      }
    } else {
      // ==================== FALLBACK: GOOGLE APPS SCRIPT ====================
      const res = await fetch(GAS_WEBAPP_URL + '?action=syncAll&t=' + Date.now());
      const json = await res.json();
      if (!json || json.status !== 'ok' || !json.data) return;
      Object.assign(cloud, json.data);
      fetchedCols = Object.keys(DEFAULT_DB).filter(k => cloud[k] !== undefined);
    }

    if (Array.isArray(cloud.posts)) cloud.posts = sortNewestFirst(cloud.posts);
    if (Array.isArray(cloud.stories)) cloud.stories = sortNewestFirst(cloud.stories);
    detectBackgroundUpdates(cloud);

    fetchedCols.forEach(key => {
      if (key === 'settings') {
        lastSyncedSnapshots.settings = JSON.stringify(cloud.settings || {});
        if (Object.keys(cloud.settings || {}).length > 0) {
          if (pendingSyncCollections.has('settings')) {
            DB.settings = { ...DEFAULT_DB.settings, ...cloud.settings, ...DB.settings };
          } else {
            DB.settings = { ...DEFAULT_DB.settings, ...cloud.settings };
          }
        }
      } else if (Array.isArray(cloud[key])) {
        const snapMap = {};
        cloud[key].forEach(item => {
          if (item && item.id) snapMap[sanitizeFbKey(item.id)] = JSON.stringify(item);
        });
        lastSyncedSnapshots[key] = snapMap;

        const deletedSet = new Set((pendingDeletedIds[key] || []).map(String));
        if (pendingSyncCollections.has(key)) {
          const mergedMap = new Map();
          cloud[key].forEach(item => {
            if (item && item.id && !deletedSet.has(String(item.id))) {
              mergedMap.set(String(item.id), item);
            }
          });
          (DB[key] || []).forEach(localItem => {
            if (localItem && localItem.id && !deletedSet.has(String(localItem.id))) {
              mergedMap.set(String(localItem.id), localItem);
            }
          });
          if (mergedMap.size > 0 || cloud[key].length > 0) {
            DB[key] = Array.from(mergedMap.values());
          }
        } else if (cloud[key].length > 0 || (isFirebaseEnabled() && lastKnownMetaVersions[key] !== undefined)) {
          DB[key] = cloud[key].filter(item => !item || !item.id || !deletedSet.has(String(item.id)));
        }
      }
    });

    DB.posts = sortNewestFirst(DB.posts || []);
    DB.stories = sortNewestFirst(DB.stories || []);

    if (!DB.users.some(u => u.username === 'admin')) {
      DB.users.unshift(DEFAULT_DB.users[0]);
    }
    hasInitialCloudSync = true;
    statusLabel = 'Aktif';
    saveLocalDB();
    applyDynamicBranding();

    if (currentUser) {
      const refreshedUser = DB.users.find(u => u.id === currentUser.id);
      if (refreshedUser) {
        if (refreshedUser.role !== 'admin' && (refreshedUser.accountStatus === 'pending' || refreshedUser.accountStatus === 'rejected')) {
          logoutUser();
          return;
        }
        saveSession(refreshedUser);
      }
      renderProfileBanner();
      if (!silent) renderActiveTab(false);
    } else {
      renderLandingPage();
    }

    flushPendingCollections();
  } catch (e) {
    statusLabel = hasInitialCloudSync ? 'Offline' : 'Menunggu Server';
  } finally {
    isSyncing = false;
    setSyncIndicator('synced', statusLabel);
  }
}

function manualForceSync() {
  pullFromCloud(false, true);
  pushAppNotification('Sinkronisasi', 'Data diperbarui dari server.', 'sync');
}

async function uploadFileToGoogleDrive(fileName, mimeType, content, isBase64 = true) {
  try {
    const res = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'uploadFile',
        fileName,
        mimeType,
        content,
        isBase64
      })
    });
    const json = await res.json();
    if (json && json.status === 'ok' && json.url) {
      return json.url;
    }
  } catch (e) {}
  return content;
}

function compressImageFile(file, maxWidth = 720, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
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
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ==========================================================================
// 2. BACKGROUND PWA ENGINE & PRECISION COMPACT NOTIFICATIONS (ITEMS 2 & 12)
// ==========================================================================
function loadAppNotifications() {
  try {
    const raw = localStorage.getItem(NOTIF_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveAppNotifications() {
  try {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(appNotifications.slice(0, 40)));
  } catch (e) {}
  updateNotifBadgeUI();
}

function updateNotifBadgeUI() {
  const unread = appNotifications.filter(n => !n.read).length;
  const badge = document.getElementById('notif-unread-badge');
  if (badge) {
    if (unread > 0) {
      badge.textContent = unread > 9 ? '9+' : String(unread);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
  const listEl = document.getElementById('notif-list-body');
  if (listEl) {
    if (appNotifications.length === 0) {
      listEl.innerHTML = `<div style="padding:14px;text-align:center;font-size:0.75rem;color:var(--text-muted);">Belum ada notifikasi.</div>`;
    } else {
      listEl.innerHTML = appNotifications.map(n => `
        <div onclick="handleNotificationClick('${n.id}', '${n.targetTab || ''}')" style="padding:7px 9px;border-radius:9px;margin-bottom:4px;cursor:pointer;background:${n.read ? 'transparent' : 'var(--primary-soft)'};border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <strong style="font-size:0.74rem;color:var(--primary);">${escapeHtml(n.title)}</strong>
            <span style="font-size:0.64rem;color:var(--text-light);">${n.timeLabel}</span>
          </div>
          <div style="font-size:0.72rem;color:var(--text-main);line-height:1.3;margin-top:2px;">${escapeHtml(n.body)}</div>
        </div>
      `).join('');
    }
  }
}

function showMicroToast(title, body) {
  const box = document.getElementById('micro-toast-container');
  if (!box) return;
  const pill = document.createElement('div');
  pill.className = 'micro-toast-pill';
  pill.innerHTML = `<strong>${escapeHtml(title)}</strong><div style="opacity:0.9;">${escapeHtml(body)}</div>`;
  box.appendChild(pill);
  setTimeout(() => {
    pill.style.opacity = '0';
    pill.style.transition = 'opacity 0.25s';
    setTimeout(() => pill.remove(), 260);
  }, 3800);
}

function pushAppNotification(title, body, targetTab = '', sendSystemPush = true) {
  const item = {
    id: 'ntf-' + Date.now() + '-' + Math.floor(Math.random() * 999),
    title,
    body,
    targetTab,
    read: false,
    timeLabel: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  };
  appNotifications.unshift(item);
  saveAppNotifications();
  showMicroToast(title, body);

  if (sendSystemPush && 'serviceWorker' in navigator && Notification.permission === 'granted') {
    navigator.serviceWorker.ready.then(reg => {
      if (reg.active) {
        reg.active.postMessage({
          type: 'SHOW_NOTIFICATION',
          title: `${DB.settings.appName}: ${title}`,
          body,
          tag: item.id
        });
      }
    }).catch(() => {});
  }
}

function toggleNotifPopover(e) {
  if (e) e.stopPropagation();
  const panel = document.getElementById('notif-popover');
  if (!panel) return;
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    appNotifications.forEach(n => { n.read = true; });
    saveAppNotifications();
  }
}

function handleNotificationClick(notifId, targetTab) {
  const n = appNotifications.find(x => x.id === notifId);
  if (n) n.read = true;
  saveAppNotifications();
  const panel = document.getElementById('notif-popover');
  if (panel) panel.classList.add('hidden');
  if (targetTab) switchTab(targetTab);
}

function clearAllNotifications() {
  appNotifications = [];
  saveAppNotifications();
}

async function requestBgNotificationPermission() {
  if (!('Notification' in window)) {
    showMicroToast('Info', 'Browser tidak mendukung notifikasi sistem.');
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    pushAppNotification('Notifikasi Aktif', 'Aplikasi siap mengirim notifikasi pesan & pembaruan di latar belakang.', '', true);
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if ('periodicSync' in reg) {
        try {
          await reg.periodicSync.register('haura-bg-sync', { minInterval: 15 * 60 * 1000 });
        } catch (e) {}
      }
    }
  } else {
    showMicroToast('Izin Ditolak', 'Aktifkan izin notifikasi di pengaturan browser.');
  }
}

function detectBackgroundUpdates(cloudData) {
  if (!currentUser) return;
  const newMsgCount = (cloudData.messages || []).filter(m => m.toId === currentUser.id).length;
  const oldMsgCount = (DB.messages || []).filter(m => m.toId === currentUser.id).length;
  if (newMsgCount > oldMsgCount) {
    const latestMsg = (cloudData.messages || []).filter(m => m.toId === currentUser.id).pop();
    const sender = DB.users.find(u => u.id === (latestMsg && latestMsg.fromId));
    pushAppNotification('Pesan Baru', `${sender ? sender.fullName : 'Sejawat'}: ${(latestMsg && latestMsg.text) || 'Mengirim pesan'}`, 'hailink', true);
  }

  const sortedCloudPosts = sortNewestFirst(cloudData.posts || [], 'createdAt');
  const newPostsCount = sortedCloudPosts.length;
  const oldPostsCount = (DB.posts || []).length;
  if (newPostsCount > oldPostsCount && oldPostsCount > 0) {
    const latestPost = sortedCloudPosts[0];
    if (latestPost && latestPost.authorId !== currentUser.id) {
      pushAppNotification('Kiriman Baru HAI Link', `${latestPost.authorName}: ${(latestPost.caption || '').slice(0, 60)}`, 'hailink', true);
    }
  }

  if (currentUser.role === 'admin') {
    const pendingAccounts = (cloudData.users || []).filter(u => u.role !== 'admin' && u.accountStatus === 'pending');
    const oldPendingAccounts = (DB.users || []).filter(u => u.role !== 'admin' && u.accountStatus === 'pending');
    if (pendingAccounts.length > oldPendingAccounts.length) {
      const newestUser = pendingAccounts[pendingAccounts.length - 1];
      pushAppNotification('Pendaftaran Peserta Baru', `${newestUser.fullName} menunggu persetujuan aktivasi akun.`, 'admin_users', true);
    }
    const pendingTrainings = (cloudData.users || []).filter(u => u.role !== 'admin' && u.trainingApprovalStatus === 'pending');
    const oldPendingTrainings = (DB.users || []).filter(u => u.role !== 'admin' && u.trainingApprovalStatus === 'pending');
    if (pendingTrainings.length > oldPendingTrainings.length) {
      const reqUser = pendingTrainings[pendingTrainings.length - 1];
      pushAppNotification('Pengajuan Pelatihan Baru', `${reqUser.fullName} mengajukan pemilihan pelatihan.`, 'admin_users', true);
    }
  }
}

document.addEventListener('click', (e) => {
  const pop = document.getElementById('avatar-popover');
  if (pop && !pop.classList.contains('hidden') && !e.target.closest('.profile-avatar-trigger') && !e.target.closest('#avatar-popover')) {
    pop.classList.add('hidden');
  }
  const nPop = document.getElementById('notif-popover');
  if (nPop && !nPop.classList.contains('hidden') && !e.target.closest('#notif-bell-btn') && !e.target.closest('#notif-popover')) {
    nPop.classList.add('hidden');
  }
  if (!e.target.closest('.compact-dropdown-wrap')) {
    document.querySelectorAll('.compact-dropdown-menu').forEach(el => el.classList.add('hidden'));
  }
});

// ==========================================================================
// 3. DYNAMIC BRANDING & THEME
// ==========================================================================
function applyDynamicBranding() {
  const s = DB.settings;
  document.getElementById('doc-title').textContent = s.appName;

  const landingName = document.getElementById('landing-brand-name');
  const landingSub = document.getElementById('landing-brand-sub');
  const appNameEl = document.getElementById('app-brand-name');
  const heroTitle = document.getElementById('hero-title');
  if (landingName) landingName.textContent = s.appName;
  if (landingSub) landingSub.textContent = s.companyName;
  if (appNameEl) appNameEl.textContent = s.appName;
  if (heroTitle) heroTitle.textContent = s.tagline;

  const logoBoxes = ['landing-logo-box', 'app-logo-box'];
  if (s.logoUrl) {
    logoBoxes.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = `<img src="${s.logoUrl}" alt="Logo" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />`;
    });
    const fav = document.getElementById('dynamic-favicon');
    const apple = document.getElementById('dynamic-apple-icon');
    if (fav) fav.href = s.logoUrl;
    if (apple) apple.href = s.logoUrl;

    const dynamicManifest = {
      name: s.appName,
      short_name: s.appName,
      start_url: window.location.href.split('#')[0],
      display: 'standalone',
      background_color: '#f1f5f9',
      theme_color: '#0f4c81',
      icons: [
        { src: s.logoUrl, sizes: '192x192', type: 'image/png' },
        { src: s.logoUrl, sizes: '512x512', type: 'image/png' }
      ]
    };
    const blob = new Blob([JSON.stringify(dynamicManifest)], { type: 'application/json' });
    const manifestLink = document.getElementById('dynamic-manifest');
    if (manifestLink) manifestLink.href = URL.createObjectURL(blob);
  } else {
    const initials = (s.appName || 'HI').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    logoBoxes.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = initials;
    });
  }

  const savedTheme = localStorage.getItem('haura_theme') || 'executive';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// ==========================================================================
// 4. QR CODE GENERATOR
// ==========================================================================
function generateQRCodeSVG(text, size = 110) {
  const cells = 25;
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const isFinder = (r, c) => {
    if (r < 7 && c < 7) return (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
    if (r < 7 && c >= cells - 7) {
      const cc = c - (cells - 7);
      return (r === 0 || r === 6 || cc === 0 || cc === 6 || (r >= 2 && r <= 4 && cc >= 2 && cc <= 4));
    }
    if (r >= cells - 7 && c < 7) {
      const rr = r - (cells - 7);
      return (rr === 0 || rr === 6 || c === 0 || c === 6 || (rr >= 2 && rr <= 4 && c >= 2 && c <= 4));
    }
    return null;
  };

  let rects = '';
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const f = isFinder(r, c);
      let dark = false;
      if (f !== null) {
        dark = f;
      } else {
        const seed = Math.abs(Math.sin((r * 31 + c * 17 + (hash & 0xffff)) * 0.137));
        dark = seed > 0.48;
      }
      if (dark) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#0f172a"/>`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cells} ${cells}" width="${size}" height="${size}" style="background:#fff;padding:4px;border:1px solid #cbd5e1;border-radius:6px;">${rects}</svg>`;
}

// ==========================================================================
// 5. LANDING PAGE & CERTIFICATE VERIFICATION (ACCOUNTS + MANUAL CERTS)
// ==========================================================================
function renderLandingPage() {
  document.getElementById('landing-view').classList.remove('hidden');
  document.getElementById('app-view').classList.add('hidden');
  applyDynamicBranding();

  const videoContainer = document.getElementById('landing-video-container');
  const vUrl = DB.settings.landingVideoUrl || DEFAULT_DB.settings.landingVideoUrl;
  if (vUrl.includes('youtube.com') || vUrl.includes('youtu.be')) {
    const vidId = extractYouTubeId(vUrl);
    videoContainer.innerHTML = `
      <iframe src="https://www.youtube.com/embed/${vidId}?autoplay=1&mute=0&loop=1&playlist=${vidId}&controls=1&playsinline=1"
        allow="autoplay; encrypted-media" allowfullscreen frameborder="0"></iframe>
    `;
  } else {
    videoContainer.innerHTML = `
      <video id="hero-autoplay-video" src="${vUrl}" autoplay loop playsinline></video>
      <button class="video-sound-pill" id="hero-sound-btn" onclick="forceUnmuteHeroVideo()">🔊 Suara</button>
    `;
    const vid = document.getElementById('hero-autoplay-video');
    if (vid) {
      vid.muted = false;
      vid.volume = 1.0;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          vid.muted = true;
          vid.play();
          const btn = document.getElementById('hero-sound-btn');
          if (btn) btn.textContent = '🔇 Aktifkan Suara';
          const unlockAudio = () => {
            vid.muted = false;
            vid.volume = 1.0;
            vid.play();
            if (btn) btn.textContent = '🔊 Suara';
          };
          document.addEventListener('click', unlockAudio, { once: true });
          document.addEventListener('touchstart', unlockAudio, { once: true });
        });
      }
    }
  }

  const newsGrid = document.getElementById('landing-news-grid');
  newsGrid.innerHTML = (DB.news || []).map(item => `
    <article class="news-card">
      <img src="${item.imageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'}" alt="${escapeHtml(item.title)}" />
      <div style="padding:16px;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:0.74rem;color:var(--accent);font-weight:700;margin-bottom:4px;">${escapeHtml(item.date)}</div>
          <h4 style="font-size:1rem;margin-bottom:8px;">${escapeHtml(item.title)}</h4>
          <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">${escapeHtml(item.summary)}</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="openNewsDetail('${item.id}')">Selengkapnya</button>
      </div>
    </article>
  `).join('');

  const galGrid = document.getElementById('landing-gallery-grid');
  galGrid.innerHTML = (DB.gallery || []).map(g => `
    <div class="gallery-tile" onclick="openImageLightbox('${g.imageUrl}', '${escapeHtml(g.caption)}')">
      <img src="${g.imageUrl}" alt="${escapeHtml(g.caption)}" />
      <div class="gallery-tile-caption">${escapeHtml(g.caption)}</div>
    </div>
  `).join('');

  document.getElementById('landing-org-details').innerHTML = `
    <p><strong>Lembaga:</strong> ${escapeHtml(DB.settings.companyName)}</p>
    <p><strong>Alamat:</strong> ${escapeHtml(DB.settings.address)}</p>
    <p><strong>Pimpinan:</strong> ${escapeHtml(DB.settings.orgStructure)}</p>
    <p><strong>Kontak:</strong> +${escapeHtml(DB.settings.phoneWA)} | ${escapeHtml(DB.settings.email)}</p>
  `;
}

function forceUnmuteHeroVideo() {
  const vid = document.getElementById('hero-autoplay-video');
  const btn = document.getElementById('hero-sound-btn');
  if (vid) {
    vid.muted = false;
    vid.volume = 1.0;
    vid.play();
    if (btn) btn.textContent = '🔊 Suara';
  }
}

function openNewsDetail(newsId) {
  const item = DB.news.find(n => n.id === newsId);
  if (!item) return;
  showModal(`
    <img src="${item.imageUrl}" style="width:100%;height:220px;object-fit:cover;border-radius:14px;margin-bottom:14px;" />
    <div style="font-size:0.78rem;color:var(--accent);font-weight:700;">${escapeHtml(item.date)}</div>
    <h3 style="margin:6px 0 12px;">${escapeHtml(item.title)}</h3>
    <p style="font-size:0.9rem;line-height:1.7;color:var(--text-main);">${escapeHtml(item.content)}</p>
    <div style="margin-top:18px;text-align:right;">
      <button class="btn btn-primary" onclick="closeModal()">Tutup</button>
    </div>
  `);
}

function openImageLightbox(url, caption) {
  showModal(`
    <img src="${url}" style="width:100%;max-height:70vh;object-fit:contain;border-radius:14px;" />
    <p style="margin-top:12px;font-weight:600;text-align:center;">${caption || ''}</p>
    <div style="margin-top:14px;text-align:center;">
      <button class="btn btn-outline" onclick="closeModal()">Tutup</button>
    </div>
  `);
}

function verifyCertificateCode(code) {
  const clean = (code || '').trim();
  const resBox = document.getElementById('quick-verify-result');
  if (!clean) {
    if (resBox) resBox.innerHTML = `<span style="color:var(--danger);font-size:0.84rem;">Masukkan nomor sertifikat.</span>`;
    return;
  }
  const user = DB.users.find(u => u.certPublished && ((u.certNumber && u.certNumber.toLowerCase() === clean.toLowerCase()) || u.id === clean));
  const manual = (DB.manual_certificates || []).find(m => (m.certNumber && m.certNumber.toLowerCase() === clean.toLowerCase()) || m.id === clean);
  const record = user || manual;

  if (record) {
    const trn = DB.trainings.find(t => t.id === record.trainingId);
    const progTitle = record.programTitle || (trn ? trn.title : 'Pelatihan Kompetensi Klinis');
    const html = `
      <div style="padding:14px;border-radius:14px;background:rgba(5,150,105,0.1);border:1.5px solid #059669;">
        <div style="color:#059669;font-weight:800;font-size:0.92rem;margin-bottom:6px;">
          ✓ SERTIFIKAT TERVERIFIKASI RESMI
        </div>
        <div style="font-size:0.85rem;line-height:1.6;">
          <div><strong>Nomor:</strong> ${escapeHtml(record.certNumber)}</div>
          <div><strong>Nama:</strong> ${escapeHtml(record.fullName)}</div>
          <div><strong>Instansi:</strong> ${escapeHtml(record.institution || '-')}</div>
          <div><strong>Angkatan:</strong> ${escapeHtml(record.angkatan || '-')}</div>
          <div><strong>Program:</strong> ${escapeHtml(progTitle)}</div>
          <div><strong>Penerbit:</strong> ${escapeHtml(DB.settings.companyName)}</div>
        </div>
      </div>
    `;
    if (resBox) resBox.innerHTML = html;
    return html;
  } else {
    const errHtml = `<div style="padding:12px;border-radius:12px;background:rgba(220,38,38,0.1);color:#dc2626;font-size:0.85rem;font-weight:600;">Nomor sertifikat tidak ditemukan.</div>`;
    if (resBox) resBox.innerHTML = errHtml;
    return errHtml;
  }
}

function openVerifyModal(prefillCode = '') {
  showModal(`
    <h3 style="margin-bottom:14px;">Verifikasi Sertifikat</h3>
    <div style="display:flex;gap:8px;margin-bottom:14px;">
      <input type="text" id="modal-verify-input" class="form-control" value="${escapeHtml(prefillCode)}" placeholder="Nomor sertifikat" />
      <button class="btn btn-primary" onclick="document.getElementById('modal-verify-out').innerHTML = verifyCertificateCode(document.getElementById('modal-verify-input').value)">Cek</button>
    </div>
    <div id="modal-verify-out">${prefillCode ? verifyCertificateCode(prefillCode) : ''}</div>
    <div style="margin-top:16px;text-align:right;"><button class="btn btn-outline" onclick="closeModal()">Tutup</button></div>
  `);
}

// ==========================================================================
// 6. AUTHENTICATION
// ==========================================================================
// ==========================================================================
// 6. AUTHENTICATION + BIOMETRIK (WEBAUTHN LOKAL PERANGKAT)
// ==========================================================================
const BIOMETRIC_KEY = 'haura_institute_biometric_v1';

function bioBufToB64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let bin = '';
  for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function bioB64UrlToBuf(b64url) {
  const b64 = String(b64url).replace(/-/g, '+').replace(/_/g, '/');
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(b64 + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function getSavedBiometric() {
  try {
    const raw = localStorage.getItem(BIOMETRIC_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function showLoginValidOverlay(userObj, onDone) {
  const ov = document.getElementById('loginValidOverlay');
  if (!ov) {
    if (typeof onDone === 'function') onDone();
    return;
  }
  const photoEl = document.getElementById('validUserPhoto');
  const initEl = document.getElementById('validUserInitial');
  const nameEl = document.getElementById('validUserName');
  const metaEl = document.getElementById('validUserMeta');

  const init = (userObj.fullName || 'P')
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (photoEl && initEl) {
    if (userObj.photoUrl) {
      photoEl.src = userObj.photoUrl;
      photoEl.style.display = 'block';
      initEl.style.display = 'none';
    } else {
      photoEl.style.display = 'none';
      initEl.textContent = init;
      initEl.style.display = 'flex';
    }
  }
  if (nameEl) nameEl.textContent = userObj.fullName || '';
  if (metaEl) metaEl.textContent = `${userObj.regNumber || userObj.id} • ${userObj.angkatan || 'Peserta'}`;

  ov.hidden = false;
  setTimeout(() => {
    ov.hidden = true;
    if (typeof onDone === 'function') onDone();
  }, 1100);
}

window.enableBiometricLogin = async function () {
  const pop = document.getElementById('avatar-popover');
  if (pop) pop.classList.add('hidden');

  if (!currentUser) {
    showMicroToast('Biometrik', 'Silakan masuk ke akun terlebih dahulu.');
    return;
  }
  if (!window.isSecureContext || !window.PublicKeyCredential || !navigator.credentials) {
    showMicroToast('Biometrik Tidak Didukung', 'Gunakan HTTPS (GitHub Pages) di browser yang mendukung WebAuthn.');
    return;
  }

  let available = false;
  try {
    available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch (e) {}

  if (!available) {
    showMicroToast('Sensor Tidak Tersedia', 'Perangkat/browser ini belum mengaktifkan sidik jari atau Windows Hello.');
    return;
  }

  const existing = getSavedBiometric();
  if (existing && existing.userId === currentUser.id) {
    if (!confirm('Sidik jari sudah aktif di perangkat ini. Daftar ulang sidik jari?')) return;
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const userIdBytes = new TextEncoder().encode(String(currentUser.id));

    const publicKey = {
      challenge,
      rp: {
        name: (DB.settings && DB.settings.appName) || 'Haura Institute',
        ...(window.location.hostname ? { id: window.location.hostname } : {})
      },
      user: {
        id: userIdBytes,
        name: currentUser.username || currentUser.phone || String(currentUser.id),
        displayName: currentUser.fullName || 'Peserta'
      },
      pubKeyCredParams: [
        { type: 'public-key', alg: -7 },   // ES256 (Android / iOS)
        { type: 'public-key', alg: -257 }  // RS256 (Windows Hello / desktop)
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        userVerification: 'required',
        residentKey: 'preferred'
      },
      timeout: 60000,
      attestation: 'none'
    };

    const cred = await navigator.credentials.create({ publicKey });
    if (!cred || !cred.rawId) throw new Error('Kredensial kosong.');

    localStorage.setItem(BIOMETRIC_KEY, JSON.stringify({
      credentialId: bioBufToB64Url(cred.rawId),
      userId: currentUser.id,
      fullName: currentUser.fullName,
      regNumber: currentUser.regNumber || '',
      angkatan: currentUser.angkatan || ''
    }));

    showMicroToast('Biometrik Aktif', `Login sidik jari aktif untuk ${currentUser.fullName} di perangkat ini.`);
  } catch (err) {
    if (err && err.name === 'NotAllowedError') {
      showMicroToast('Dibatalkan', 'Verifikasi sidik jari dibatalkan atau waktu habis.');
    } else if (err && err.name === 'SecurityError') {
      showMicroToast('Keamanan Domain', 'Pastikan situs dibuka melalui HTTPS tanpa iframe.');
    } else {
      showMicroToast('Gagal Mengaktifkan', (err && err.message) || 'Terjadi kendala saat mendaftarkan sidik jari.');
    }
  }
};

window.clearBiometricLogin = function () {
  localStorage.removeItem(BIOMETRIC_KEY);
  showMicroToast('Biometrik Dihapus', 'Data sidik jari pada perangkat ini telah dihapus.');
  openLoginModal();
};

window.loginWithBiometric = async function () {
  const errEl = document.getElementById('login-error');
  const saved = getSavedBiometric();
  if (!saved || !saved.credentialId || !saved.userId) {
    if (errEl) errEl.textContent = 'Sidik jari belum diaktifkan di perangkat ini.';
    return;
  }
  if (!window.PublicKeyCredential || !navigator.credentials) {
    if (errEl) errEl.textContent = 'Browser tidak mendukung login biometrik.';
    return;
  }

  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        allowCredentials: [{
          type: 'public-key',
          id: bioB64UrlToBuf(saved.credentialId),
          transports: ['internal']
        }],
        userVerification: 'required',
        timeout: 60000
      }
    });

    if (!assertion) throw new Error('Verifikasi gagal.');

    let found = DB.users.find(u => u.id === saved.userId);
    if (!found && !hasInitialCloudSync) {
      if (errEl) {
        errEl.style.color = 'var(--primary)';
        errEl.textContent = 'Menghubungkan ke database server...';
      }
      await pullFromCloud(true);
      found = DB.users.find(u => u.id === saved.userId);
    }

    if (!found) {
      if (errEl) {
        errEl.style.color = 'var(--danger)';
        errEl.textContent = 'Akun terkait sidik jari tidak ditemukan. Silakan login manual.';
      }
      return;
    }

    const isPendingAcc = found.role !== 'admin' && (found.accountStatus === 'pending' || (found.paymentNote || '').includes('PENDING_ACC'));
    if (isPendingAcc || (found.role !== 'admin' && found.accountStatus === 'rejected')) {
      if (errEl) {
        errEl.style.color = 'var(--danger)';
        errEl.textContent = 'Akun tidak aktif atau masih menunggu persetujuan Admin.';
      }
      return;
    }

    found.lastSeen = Date.now();
    saveLocalDB();
    saveSession(found);
    closeModal();
    showLoginValidOverlay(found, () => enterWorkspace());
  } catch (err) {
    if (errEl) {
      errEl.style.color = 'var(--danger)';
      errEl.textContent = (err && err.name === 'NotAllowedError')
        ? 'Verifikasi sidik jari dibatalkan atau gagal.'
        : 'Gagal login dengan sidik jari. Gunakan username & kata sandi.';
    }
  }
};

function openLoginModal() {
  const bio = getSavedBiometric();
  showModal(`
    <h3 style="margin-bottom:16px;text-align:center;">Masuk Akun</h3>
    <form onsubmit="handleLoginSubmit(event)">
      <div class="form-group">
        <label class="form-label">Username / Email / No. WhatsApp</label>
        <input type="text" id="login-user" class="form-control" required />
      </div>
      <div class="form-group">
        <label class="form-label">Kata Sandi</label>
        <input type="password" id="login-pass" class="form-control" required />
      </div>
      <div id="login-error" style="color:var(--danger);font-size:0.82rem;margin-bottom:10px;"></div>
      <button type="submit" class="btn btn-primary" style="width:100%;padding:12px;">Masuk</button>
    </form>
    ${bio ? `
      <button type="button" class="btn btn-outline" style="width:100%;padding:11px;margin-top:10px;" onclick="loginWithBiometric()">
        🔐 Masuk dengan Sidik Jari (${escapeHtml((bio.fullName || '').split(' ')[0])})
      </button>
      <div style="text-align:center;margin-top:6px;">
        <a href="javascript:void(0)" onclick="clearBiometricLogin()" style="font-size:0.75rem;color:var(--text-muted);">Hapus sidik jari perangkat ini</a>
      </div>
    ` : ''}
    <div style="margin-top:14px;text-align:center;font-size:0.84rem;color:var(--text-muted);">
      Belum punya akun? <a href="javascript:void(0)" onclick="openRegisterModal()" style="color:var(--primary);font-weight:700;">Daftar Peserta</a>
    </div>
  `);
}


async function handleLoginSubmit(e) {
  e.preventDefault();
  const uInput = document.getElementById('login-user').value.trim().toLowerCase();
  const pInput = document.getElementById('login-pass').value.trim();
  const errEl = document.getElementById('login-error');

  const findAccount = () => DB.users.find(u =>
    ((u.username && u.username.toLowerCase() === uInput) ||
     (u.email && u.email.toLowerCase() === uInput) ||
     (u.phone && u.phone === uInput)) &&
    u.password === pInput
  );

  let found = findAccount();
  if (!found && !hasInitialCloudSync) {
    if (errEl) {
      errEl.style.color = 'var(--primary)';
      errEl.textContent = 'Menghubungkan ke database server, mohon tunggu...';
    }
    await pullFromCloud(true);
    found = findAccount();
  }

  if (!found) {
    if (errEl) {
      errEl.style.color = 'var(--danger)';
      errEl.textContent = 'Username atau kata sandi tidak sesuai.';
    }
    return;
  }

  const isPendingAcc = found.role !== 'admin' && (found.accountStatus === 'pending' || (found.paymentNote || '').includes('PENDING_ACC'));
  if (isPendingAcc) {
    if (errEl) {
      errEl.style.color = 'var(--warning)';
      errEl.textContent = 'Akun Anda masih menunggu persetujuan Admin. Silakan hubungi Admin untuk aktivasi akun.';
    }
    return;
  }

  if (found.role !== 'admin' && found.accountStatus === 'rejected') {
    if (errEl) {
      errEl.style.color = 'var(--danger)';
      errEl.textContent = 'Pendaftaran akun Anda ditolak/dinonaktifkan oleh Admin.';
    }
    return;
  }

  found.lastSeen = Date.now();
  saveLocalDB();
  saveSession(found);
  closeModal();
  enterWorkspace();
}

function openRegisterModal() {
  const trainingOptions = DB.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)} (Rp ${formatRupiah(t.price)})</option>`).join('');
  showModal(`
    <h3 style="margin-bottom:14px;">Registrasi Peserta</h3>
    <form onsubmit="handleRegisterSubmit(event)">
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Nama Lengkap & Gelar</label>
          <input type="text" id="reg-fullname" class="form-control" required placeholder="Contoh: Ns. Siti Aminah, S.Kep." />
        </div>
        <div class="form-group">
          <label class="form-label">NIK / NIM / No. STR</label>
          <input type="text" id="reg-nik" class="form-control" required />
        </div>
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Tempat Lahir</label>
          <input type="text" id="reg-birthplace" class="form-control" required />
        </div>
        <div class="form-group">
          <label class="form-label">Tanggal Lahir</label>
          <input type="date" id="reg-birthdate" class="form-control" required />
        </div>
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">No. WhatsApp</label>
          <input type="text" id="reg-phone" class="form-control" required placeholder="0812xxxxxxxx" />
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" id="reg-email" class="form-control" required />
        </div>
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Asal Kampus / Instansi</label>
          <input type="text" id="reg-inst" class="form-control" required />
        </div>
        <div class="form-group">
          <label class="form-label">Program Pelatihan</label>
          <select id="reg-training" class="form-control">${trainingOptions}</select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Alamat Lengkap</label>
        <input type="text" id="reg-address" class="form-control" required />
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Username</label>
          <input type="text" id="reg-username" class="form-control" required />
        </div>
        <div class="form-group">
          <label class="form-label">Kata Sandi</label>
          <input type="password" id="reg-password" class="form-control" required />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Foto Profil (3x4 untuk Sertifikat & ID Card)</label>
        <input type="file" id="reg-photo" accept="image/*" class="form-control" />
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;padding:12px;">Daftar</button>
    </form>
  `);
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const uInput = document.getElementById('login-user').value.trim().toLowerCase();
  const pInput = document.getElementById('login-pass').value.trim();
  const errEl = document.getElementById('login-error');

  const findAccount = () => DB.users.find(u =>
    ((u.username && u.username.toLowerCase() === uInput) ||
     (u.email && u.email.toLowerCase() === uInput) ||
     (u.phone && u.phone === uInput)) &&
    u.password === pInput
  );

  let found = findAccount();
  if (!found && !hasInitialCloudSync) {
    if (errEl) {
      errEl.style.color = 'var(--primary)';
      errEl.textContent = 'Menghubungkan ke database server, mohon tunggu...';
    }
    await pullFromCloud(true);
    found = findAccount();
  }

  if (!found) {
    if (errEl) {
      errEl.style.color = 'var(--danger)';
      errEl.textContent = 'Username atau kata sandi tidak sesuai.';
    }
    return;
  }

  const isPendingAcc = found.role !== 'admin' && (found.accountStatus === 'pending' || (found.paymentNote || '').includes('PENDING_ACC'));
  if (isPendingAcc) {
    if (errEl) {
      errEl.style.color = 'var(--warning)';
      errEl.textContent = 'Akun Anda masih menunggu persetujuan Admin. Silakan hubungi Admin untuk aktivasi akun.';
    }
    return;
  }

  if (found.role !== 'admin' && found.accountStatus === 'rejected') {
    if (errEl) {
      errEl.style.color = 'var(--danger)';
      errEl.textContent = 'Pendaftaran akun Anda ditolak/dinonaktifkan oleh Admin.';
    }
    return;
  }

  found.lastSeen = Date.now();
  saveLocalDB();
  saveSession(found);
  closeModal();
  enterWorkspace();
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  if (!hasInitialCloudSync) {
    await pullFromCloud(true);
  }
  const username = document.getElementById('reg-username').value.trim();
  if (DB.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    alert('Username sudah digunakan.');
    return;
  }

  let photoData = '';
  const photoInput = document.getElementById('reg-photo');
  if (photoInput && photoInput.files && photoInput.files[0]) {
    photoData = await compressImageFile(photoInput.files[0], 420, 0.78);
  }

  const selectedTrnId = document.getElementById('reg-training').value;
  const nextNum = String(DB.users.length).padStart(3, '0');
  const isCreatedByAdmin = currentUser && currentUser.role === 'admin';

  const newUser = {
    id: 'usr-' + Date.now(),
    role: 'participant',
    accountStatus: isCreatedByAdmin ? 'approved' : 'pending',
    username,
    password: document.getElementById('reg-password').value.trim(),
    fullName: document.getElementById('reg-fullname').value.trim(),
    angkatan: 'Angkatan Baru',
    regNumber: 'HI-' + nextNum,
    nik: document.getElementById('reg-nik').value.trim(),
    birthPlace: document.getElementById('reg-birthplace').value.trim(),
    birthDate: document.getElementById('reg-birthdate').value,
    gender: 'Umum',
    address: document.getElementById('reg-address').value.trim(),
    phone: document.getElementById('reg-phone').value.trim(),
    email: document.getElementById('reg-email').value.trim(),
    institution: document.getElementById('reg-inst').value.trim(),
    photoUrl: photoData,
    bannerUrl: '',
    trainingId: selectedTrnId,
    pendingTrainingId: selectedTrnId,
    trainingStatus: isCreatedByAdmin ? 'approved' : 'pending',
    certPublished: false,
    certNumber: `${nextNum}/${DB.settings.certPrefix}`,
    idCardPublished: true,
    telenursingActive: false,
    paymentStatus: isCreatedByAdmin ? 'Belum Lunas' : 'Menunggu Persetujuan Admin',
    paymentAmount: 0,
    paymentNote: isCreatedByAdmin ? '' : `PENDING_ACC|REQ_TRN:${selectedTrnId}`,
    lastSeen: Date.now()
  };

  DB.users.push(newUser);
  syncCollection('users');

  if (isCreatedByAdmin) {
    closeModal();
    renderActiveTab(false);
    showMicroToast('Peserta Ditambahkan', `${newUser.fullName} berhasil ditambahkan & aktif.`);
    return;
  }

  const trn = DB.trainings.find(t => t.id === selectedTrnId);
  const waConfirm = encodeURIComponent(`Halo Admin ${DB.settings.appName}, saya ${newUser.fullName} (${newUser.regNumber}) baru saja mendaftar akun peserta dengan pilihan pelatihan "${trn ? trn.title : '-'}". Mohon persetujuan aktivasi akun saya.`);
  showModal(`
    <div style="text-align:center;padding:10px 4px;">
      <div style="font-size:2.4rem;margin-bottom:8px;">⏳</div>
      <h3 style="margin-bottom:8px;color:var(--primary);">Pendaftaran Berhasil Dikirim</h3>
      <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.55;margin-bottom:14px;">
        Akun atas nama <strong>${escapeHtml(newUser.fullName)}</strong> (${escapeHtml(newUser.regNumber)}) saat ini berstatus <strong>Menunggu Persetujuan Admin</strong>.<br/>
        Anda dapat masuk ke aplikasi setelah Admin menyetujui pendaftaran Anda.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
        <a class="btn btn-success btn-sm" target="_blank" href="https://api.whatsapp.com/send?phone=${DB.settings.phoneWA}&text=${waConfirm}">Konfirmasi via WhatsApp Admin</a>
        <button class="btn btn-primary btn-sm" onclick="closeModal()">Tutup</button>
      </div>
    </div>
  `);
}
function logoutUser() {
  if (heartbeatTimer) clearInterval(heartbeatTimer);
  if (bgPollTimer) clearInterval(bgPollTimer);
  leaveNativeMeetRoom();
  saveSession(null);
  document.getElementById('avatar-popover').classList.add('hidden');
  renderLandingPage();
}

// ==========================================================================
// 7. WORKSPACE ENTRY, PROFILE BANNER & AVATAR MENU
// ==========================================================================
function enterWorkspace() {
  const landingVideo = document.getElementById('landing-video-container');
  if (landingVideo) landingVideo.innerHTML = '';

  document.getElementById('landing-view').classList.add('hidden');
  document.getElementById('app-view').classList.remove('hidden');
  applyDynamicBranding();
  updateNotifBadgeUI();

  const roleBadge = document.getElementById('app-role-badge');
  if (roleBadge) {
    roleBadge.textContent = currentUser.role === 'admin' ? 'Admin' : 'Peserta';
  }

  renderProfileBanner();
  renderBottomDock();

  const hashTab = window.location.hash.replace('#tab=', '');
  const savedTab = hashTab || localStorage.getItem(TAB_KEY) || 'hailink';
  switchTab(savedTab, false);

  if (heartbeatTimer) clearInterval(heartbeatTimer);
  heartbeatTimer = setInterval(() => {
    if (!currentUser) return;
    const idx = DB.users.findIndex(u => u.id === currentUser.id);
    if (idx > -1) {
      DB.users[idx].lastSeen = Date.now();
      saveLocalDB();
    }
  }, 25000);

  if (bgPollTimer) clearInterval(bgPollTimer);
  bgPollTimer = setInterval(() => {
    if (currentUser) pullFromCloud(true);
  }, BG_SYNC_INTERVAL);
}

function getDefaultAvatar(name) {
  const init = (name || 'P').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%230f4c81'/%3E%3Ctext x='60' y='74' font-family='sans-serif' font-size='44' font-weight='bold' fill='white' text-anchor='middle'%3E${init}%3C/text%3E%3C/svg%3E`;
}

function renderProfileBanner() {
  if (!currentUser) return;
  const cover = document.getElementById('user-banner-cover');
  if (cover) {
    cover.style.backgroundImage = currentUser.bannerUrl ? `url('${currentUser.bannerUrl}')` : '';
  }
  const avatarImg = document.getElementById('user-avatar-img');
  if (avatarImg) {
    avatarImg.src = currentUser.photoUrl || getDefaultAvatar(currentUser.fullName);
  }
  document.getElementById('user-display-name').textContent = currentUser.fullName;
  document.getElementById('user-display-batch').textContent = currentUser.angkatan || 'Peserta';
  document.getElementById('user-display-reg').textContent = currentUser.regNumber || currentUser.id;
}

function toggleAvatarPopover(e) {
  if (e) e.stopPropagation();
  const pop = document.getElementById('avatar-popover');
  pop.classList.toggle('hidden');
}

function openProfilePhotoPreview() {
  document.getElementById('avatar-popover').classList.add('hidden');
  const src = currentUser.photoUrl || getDefaultAvatar(currentUser.fullName);
  openImageLightbox(src, `${currentUser.fullName} — ${currentUser.angkatan || ''}`);
}

function openEditPhotoBannerModal() {
  document.getElementById('avatar-popover').classList.add('hidden');
  showModal(`
    <h3 style="margin-bottom:14px;">Foto Profil & Sampul</h3>
    <form onsubmit="savePhotoBannerChanges(event)">
      <div class="form-group">
        <label class="form-label">Foto Profil (Digunakan juga di Sertifikat 3x4 & ID Card)</label>
        <input type="file" id="edit-avatar-file" accept="image/*" class="form-control" />
      </div>
      <div class="form-group">
        <label class="form-label">Gambar Sampul</label>
        <input type="file" id="edit-banner-file" accept="image/*" class="form-control" />
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Simpan</button>
      </div>
    </form>
  `);
}

async function savePhotoBannerChanges(e) {
  e.preventDefault();
  const avFile = document.getElementById('edit-avatar-file').files[0];
  const bnFile = document.getElementById('edit-banner-file').files[0];

  if (avFile) currentUser.photoUrl = await compressImageFile(avFile, 420, 0.78);
  if (bnFile) currentUser.bannerUrl = await compressImageFile(bnFile, 960, 0.72);

  const idx = DB.users.findIndex(u => u.id === currentUser.id);
  if (idx > -1) DB.users[idx] = { ...currentUser };
  saveSession(currentUser);
  renderProfileBanner();
  syncCollection('users');
  closeModal();
}

function backupUserDataToPDF() {
  document.getElementById('avatar-popover').classList.add('hidden');
  const trn = DB.trainings.find(t => t.id === currentUser.trainingId);
  const myScores = (DB.exam_results || []).filter(r => r.userId === currentUser.id);
  const myInvest = (DB.future_invest || []).filter(f => f.userId === currentUser.id);

  const printArea = document.getElementById('print-area');
  printArea.classList.remove('hidden');
  printArea.innerHTML = `
    <div style="padding:28px;font-family:sans-serif;max-width:800px;margin:0 auto;">
      <div style="border-bottom:3px solid #0f4c81;padding-bottom:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <h2 style="margin:0;color:#0f4c81;">${escapeHtml(DB.settings.companyName)}</h2>
          <div style="font-size:12px;color:#475569;">${escapeHtml(DB.settings.address)}</div>
        </div>
        <div style="text-align:right;font-size:12px;">
          <strong>ARSIP DATA PESERTA</strong><br/>
          ${new Date().toLocaleDateString('id-ID')}
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px;">
        <tr><td style="padding:7px;border:1px solid #cbd5e1;width:35%;"><strong>Nama Lengkap</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.fullName)}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>No. Registrasi / Angkatan</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.regNumber)} / ${escapeHtml(currentUser.angkatan)}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>NIK / NIM / STR</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.nik || '-')}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Tempat, Tanggal Lahir</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.birthPlace || '-')}, ${escapeHtml(currentUser.birthDate || '-')}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Instansi</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.institution || '-')}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Alamat</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.address || '-')}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Kontak</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.phone)} / ${escapeHtml(currentUser.email)}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Program Pelatihan</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${trn ? escapeHtml(trn.title) : '-'}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Nomor Sertifikat</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.certNumber)} (${currentUser.certPublished ? 'Terbit' : 'Proses'})</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Status Pembayaran</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${escapeHtml(currentUser.paymentStatus)}</td></tr>
      </table>

      <h4 style="color:#0f4c81;margin-bottom:8px;">Riwayat Evaluasi</h4>
      <p style="font-size:12px;">${myScores.length ? myScores.map(s => `• ${escapeHtml(s.trainingTitle)}: ${s.score}% (${s.date})`).join('<br/>') : '-'}</p>

      <h4 style="color:#0f4c81;margin:14px 0 8px;">Rekap Praktik Mandiri</h4>
      <p style="font-size:12px;">${myInvest.length ? myInvest.map(iv => `• ${escapeHtml(iv.frequency)} — Rp ${formatRupiah(iv.amount || 0)} (${escapeHtml(iv.status)})`).join('<br/>') : '-'}</p>
    </div>
  `;
  setTimeout(() => {
    window.print();
    printArea.classList.add('hidden');
  }, 250);
}

function openEditBiodataModal() {
  document.getElementById('avatar-popover').classList.add('hidden');
  showModal(`
    <h3 style="margin-bottom:14px;">Edit Biodata</h3>
    <form onsubmit="saveBiodataChanges(event)">
      <div class="grid-2">
        <div class="form-group"><label class="form-label">Nama Lengkap & Gelar</label><input type="text" id="bio-name" class="form-control" value="${escapeHtml(currentUser.fullName)}" required /></div>
        <div class="form-group"><label class="form-label">NIK / NIM / STR</label><input type="text" id="bio-nik" class="form-control" value="${escapeHtml(currentUser.nik || '')}" /></div>
      </div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">Tempat Lahir</label><input type="text" id="bio-bp" class="form-control" value="${escapeHtml(currentUser.birthPlace || '')}" /></div>
        <div class="form-group"><label class="form-label">Tanggal Lahir</label><input type="date" id="bio-bd" class="form-control" value="${currentUser.birthDate || ''}" /></div>
      </div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">No. WhatsApp</label><input type="text" id="bio-phone" class="form-control" value="${escapeHtml(currentUser.phone || '')}" /></div>
        <div class="form-group"><label class="form-label">Email</label><input type="email" id="bio-email" class="form-control" value="${escapeHtml(currentUser.email || '')}" /></div>
      </div>
      <div class="form-group"><label class="form-label">Asal Kampus / Instansi</label><input type="text" id="bio-inst" class="form-control" value="${escapeHtml(currentUser.institution || '')}" /></div>
      <div class="form-group"><label class="form-label">Alamat Lengkap</label><input type="text" id="bio-addr" class="form-control" value="${escapeHtml(currentUser.address || '')}" /></div>
      <div class="form-group"><label class="form-label">Kata Sandi Baru (Opsional)</label><input type="password" id="bio-pass" class="form-control" /></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Simpan</button>
      </div>
    </form>
  `);
}

function saveBiodataChanges(e) {
  e.preventDefault();
  currentUser.fullName = document.getElementById('bio-name').value.trim();
  currentUser.nik = document.getElementById('bio-nik').value.trim();
  currentUser.birthPlace = document.getElementById('bio-bp').value.trim();
  currentUser.birthDate = document.getElementById('bio-bd').value;
  currentUser.phone = document.getElementById('bio-phone').value.trim();
  currentUser.email = document.getElementById('bio-email').value.trim();
  currentUser.institution = document.getElementById('bio-inst').value.trim();
  currentUser.address = document.getElementById('bio-addr').value.trim();
  const newPass = document.getElementById('bio-pass').value.trim();
  if (newPass) currentUser.password = newPass;

  const idx = DB.users.findIndex(u => u.id === currentUser.id);
  if (idx > -1) DB.users[idx] = { ...currentUser };
  saveSession(currentUser);
  renderProfileBanner();
  renderActiveTab(false);
  syncCollection('users');
  closeModal();
}

function openThemeModal() {
  document.getElementById('avatar-popover').classList.add('hidden');
  const themes = [
    { id: 'executive', name: 'Executive Clean', color: '#0f4c81' },
    { id: 'dark', name: 'Midnight Dark', color: '#0f172a' },
    { id: 'emerald', name: 'Emerald Clinical', color: '#065f46' },
    { id: 'navy', name: 'Royal Navy', color: '#1e3a8a' },
    { id: 'gold', name: 'Prestige Gold', color: '#92400e' }
  ];
  const active = localStorage.getItem('haura_theme') || 'executive';
  showModal(`
    <h3 style="margin-bottom:14px;">Tema Tampilan</h3>
    <div style="display:grid;gap:10px;">
      ${themes.map(t => `
        <button class="btn btn-outline" style="justify-content:space-between;padding:12px 16px;border-color:${active === t.id ? t.color : 'var(--border-subtle)'};" onclick="selectAppTheme('${t.id}')">
          <span style="display:flex;align-items:center;gap:10px;">
            <span style="width:16px;height:16px;border-radius:50%;background:${t.color};display:inline-block;"></span>
            ${t.name}
          </span>
          <span>${active === t.id ? '✓' : ''}</span>
        </button>
      `).join('')}
    </div>
    <div style="margin-top:16px;text-align:right;"><button class="btn btn-primary" onclick="closeModal()">Selesai</button></div>
  `);
}

function selectAppTheme(themeId) {
  localStorage.setItem('haura_theme', themeId);
  document.documentElement.setAttribute('data-theme', themeId);
  openThemeModal();
}

// ==========================================================================
// 8. BOTTOM NAVIGATION DOCK (INCLUDING NEW SHOP / PO ALKES MENU)
// ==========================================================================
function renderBottomDock() {
  const dock = document.getElementById('ios-bottom-dock');
  if (!dock || !currentUser) return;

  const cartQty = shopCart.reduce((s, x) => s + Number(x.qty || 1), 0);

  const participantMenus = [
    { id: 'hailink', icon: '🌐', label: 'HAI Link' },
    { id: 'shop', icon: '🛒', label: cartQty > 0 ? `PO Alkes (${cartQty})` : 'PO Alkes' },
    { id: 'books', icon: '📚', label: 'Modul' },
    { id: 'certificate', icon: '🎓', label: 'Sertifikat' },
    { id: 'idcard', icon: '🪪', label: 'ID Card' },
    { id: 'music', icon: '🎵', label: 'Musik' },
    { id: 'trainings', icon: '🩺', label: 'Pelatihan' },
    { id: 'exam', icon: '✍️', label: 'Evaluasi' },
    { id: 'telenursing', icon: '💬', label: 'Telenursing' },
    { id: 'future', icon: '🏥', label: 'Praktik Mandiri' }
  ];

  const adminExtraMenus = [
    { id: 'admin_settings', icon: '⚙️', label: 'Lembaga' },
    { id: 'admin_users', icon: '👥', label: 'Peserta' },
    { id: 'admin_cert', icon: '📜', label: 'Sertifikat & Manual' },
    { id: 'admin_books', icon: '📤', label: 'Upload Modul' },
    { id: 'admin_exams', icon: '📋', label: 'Bank Soal' },
    { id: 'admin_finance', icon: '💰', label: 'Keuangan' },
    { id: 'admin_media', icon: '📰', label: 'Publikasi' },
    { id: 'admin_enterprise', icon: '🏥', label: 'Layanan' }
  ];

  const menus = currentUser.role === 'admin'
    ? [...participantMenus, ...adminExtraMenus]
    : participantMenus;

  dock.innerHTML = menus.map(m => `
    <button class="dock-item ${currentTab === m.id ? 'active' : ''}" data-tab="${m.id}" onclick="switchTab('${m.id}')">
      <div class="dock-item-icon">${m.icon}</div>
      <span>${m.label}</span>
    </button>
  `).join('');
}

function switchTab(tabId, saveHistory = true) {
  currentTab = tabId;
  if (saveHistory) {
    localStorage.setItem(TAB_KEY, tabId);
    window.history.replaceState(null, '', '#tab=' + tabId);
  }
  if (navigator.vibrate) {
    try { navigator.vibrate(12); } catch (e) {}
  }

  document.querySelectorAll('#ios-bottom-dock .dock-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  renderActiveTab(true);
}

function renderActiveTab(scrollTop = false) {
  const mount = document.getElementById('tab-content-mount');
  if (!mount) return;
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (currentTab) {
    case 'hailink': mount.innerHTML = renderHaiLinkTab(); break;
    case 'shop': mount.innerHTML = renderShopTab(); break;
    case 'books': mount.innerHTML = renderBooksTab(); break;
    case 'certificate': mount.innerHTML = renderCertificateTab(); break;
    case 'idcard': mount.innerHTML = renderIdCardTab(); break;
    case 'music': mount.innerHTML = renderMusicTab(); break;
    case 'trainings': mount.innerHTML = renderTrainingsTab(); break;
    case 'exam': mount.innerHTML = renderExamTab(); break;
    case 'telenursing': mount.innerHTML = renderTelenursingTab(); break;
    case 'future': mount.innerHTML = renderFutureTab(); break;
    case 'meeting': mount.innerHTML = renderMeetingTab(); break;
    case 'admin_settings': mount.innerHTML = renderAdminSettingsTab(); break;
    case 'admin_users': mount.innerHTML = renderAdminUsersTab(); break;
    case 'admin_cert': mount.innerHTML = renderAdminCertConfigTab(); break;
    case 'admin_books': mount.innerHTML = renderAdminBooksTab(); break;
    case 'admin_exams': mount.innerHTML = renderAdminExamsTab(); break;
    case 'admin_finance': mount.innerHTML = renderAdminFinanceTab(); break;
    case 'admin_media': mount.innerHTML = renderAdminMediaTab(); break;
    case 'admin_enterprise': mount.innerHTML = renderAdminEnterpriseTab(); break;
    default: mount.innerHTML = renderHaiLinkTab();
  }
}

// ==========================================================================
// 9. TAB: HAI LINK
// ==========================================================================
function isUserOnline(u) {
  if (!u || !u.lastSeen) return false;
  return (Date.now() - Number(u.lastSeen)) < 90000;
}

function renderHaiLinkTab() {
  const activeStories = sortNewestFirst(
    (DB.stories || []).filter(s => (Date.now() - new Date(s.createdAt).getTime()) < 86400000),
    'createdAt'
  );
  const sortedPosts = sortNewestFirst(DB.posts || [], 'createdAt');
  const friends = DB.users.filter(u => u.id !== currentUser.id && u.accountStatus !== 'pending' && u.accountStatus !== 'rejected');

  return `
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <h3 style="font-size:1rem;">Stories</h3>
        <div style="display:flex;gap:6px;">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            📷 Kamera
            <input type="file" accept="image/*" capture="environment" class="hidden" onchange="handleCreateStory(event)" />
          </label>
          <label class="btn btn-primary btn-sm" style="cursor:pointer;">
            + Galeri
            <input type="file" accept="image/*" class="hidden" onchange="handleCreateStory(event)" />
          </label>
        </div>
      </div>
      <div class="stories-strip">
        ${activeStories.length === 0 ? `<div style="font-size:0.82rem;color:var(--text-muted);">Belum ada story aktif.</div>` :
          activeStories.map(st => `
            <div class="story-bubble" onclick="openStoryViewer('${st.id}')">
              <div class="story-ring"><img src="${st.imageUrl}" alt="Story" /></div>
              <div style="font-size:0.72rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(st.authorName.split(' ')[0])}</div>
            </div>
          `).join('')
        }
      </div>
    </div>

    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <h3 style="font-size:1rem;">Jejaring Sejawat (${friends.length})</h3>
        <span style="font-size:0.75rem;color:var(--success);font-weight:700;">● ${friends.filter(isUserOnline).length + 1} Online</span>
      </div>
      <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px;">
        ${friends.map(f => {
          const online = isUserOnline(f);
          return `
            <div style="min-width:110px;background:var(--bg-card-subtle);padding:10px;border-radius:14px;text-align:center;border:1px solid var(--border-subtle);">
              <div style="position:relative;width:46px;height:46px;margin:0 auto 6px;">
                <img src="${f.photoUrl || getDefaultAvatar(f.fullName)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
                <span class="${online ? 'online-badge-dot' : 'offline-badge-dot'}" style="position:absolute;bottom:0;right:0;"></span>
              </div>
              <div style="font-size:0.76rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(f.fullName)}</div>
              <div style="font-size:0.68rem;color:${online ? 'var(--success)' : 'var(--text-light)'};font-weight:600;margin-bottom:6px;">${online ? 'Online' : 'Offline'}</div>
              <button class="btn btn-outline btn-sm" style="width:100%;padding:4px 8px;font-size:0.72rem;" onclick="openDirectChatModal('${f.id}')">Pesan</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1rem;margin-bottom:10px;">Buat Kiriman</h3>
      <textarea id="new-post-caption" class="form-control" rows="3" placeholder="Tulis pembaruan atau diskusi klinis..."></textarea>
      <div id="new-post-preview" style="margin-top:8px;"></div>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;">
        <div style="display:flex;gap:8px;">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            📷 Kamera
            <input type="file" id="post-camera-input" accept="image/*" capture="environment" class="hidden" onchange="previewNewPostImage(event)" />
          </label>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            🖼️ Foto
            <input type="file" id="post-file-input" accept="image/*" class="hidden" onchange="previewNewPostImage(event)" />
          </label>
        </div>
        <button class="btn btn-primary btn-sm" onclick="submitNewHaiPost()">Kirim</button>
      </div>
    </div>

    <div id="hailink-feed-list">
      ${sortedPosts.map(p => renderSinglePostCard(p)).join('')}
    </div>
  `;
}

let pendingPostImageBase64 = '';
async function previewNewPostImage(e) {
  const file = e.target.files[0];
  if (!file) return;
  pendingPostImageBase64 = await compressImageFile(file, 720, 0.74);
  document.getElementById('new-post-preview').innerHTML = `
    <div style="position:relative;display:inline-block;">
      <img src="${pendingPostImageBase64}" style="max-height:180px;border-radius:12px;" />
      <button class="btn btn-danger btn-sm" style="position:absolute;top:6px;right:6px;" onclick="pendingPostImageBase64='';document.getElementById('new-post-preview').innerHTML='';">✕</button>
    </div>
  `;
}

function submitNewHaiPost() {
  const cap = document.getElementById('new-post-caption').value.trim();
  if (!cap && !pendingPostImageBase64) return;
  DB.posts.unshift({
    id: 'post-' + Date.now(),
    authorId: currentUser.id,
    authorName: currentUser.fullName,
    authorBatch: currentUser.angkatan,
    authorPhoto: currentUser.photoUrl,
    caption: cap,
    imageUrl: pendingPostImageBase64,
    createdAt: new Date().toISOString(),
    likes: [],
    reposts: 0,
    comments: []
  });
  pendingPostImageBase64 = '';
  syncCollection('posts');
  renderActiveTab(false);
}

async function handleCreateStory(e) {
  const file = e.target.files[0];
  if (!file) return;
  const imgData = await compressImageFile(file, 640, 0.72);
  DB.stories.unshift({
    id: 'st-' + Date.now(),
    authorId: currentUser.id,
    authorName: currentUser.fullName,
    imageUrl: imgData,
    createdAt: new Date().toISOString()
  });
  syncCollection('stories');
  renderActiveTab(false);
}

function openStoryViewer(storyId) {
  const st = DB.stories.find(s => s.id === storyId);
  if (!st) return;
  showModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
      <strong>${escapeHtml(st.authorName)}</strong>
      <span style="font-size:0.75rem;color:var(--text-muted);">${new Date(st.createdAt).toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'})}</span>
    </div>
    <img src="${st.imageUrl}" style="width:100%;max-height:70vh;object-fit:contain;border-radius:14px;" />
    <div style="margin-top:12px;text-align:right;"><button class="btn btn-primary btn-sm" onclick="closeModal()">Tutup</button></div>
  `);
}

function renderSinglePostCard(p) {
  const liked = (p.likes || []).includes(currentUser.id);
  const authorObj = DB.users.find(u => u.id === p.authorId);
  const online = isUserOnline(authorObj);
  return `
   <div class="post-card" id="post-card-${p.id}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="position:relative;width:42px;height:42px;">
            <img src="${p.authorPhoto || getDefaultAvatar(p.authorName)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
            <span class="${online ? 'online-badge-dot' : 'offline-badge-dot'}" style="position:absolute;bottom:0;right:0;"></span>
          </div>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(p.authorName)}</div>
            <div style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(p.authorBatch || '')} • ${new Date(p.createdAt).toLocaleString('id-ID', {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</div>
          </div>
        </div>
        ${(currentUser.role === 'admin' || p.authorId === currentUser.id) ? `<button class="btn btn-danger btn-sm" onclick="deleteHaiPost('${p.id}')">Hapus</button>` : ''}
      </div>

      <p style="margin-top:10px;font-size:0.9rem;white-space:pre-line;">${escapeHtml(p.caption)}</p>
      ${p.imageUrl ? `<img src="${p.imageUrl}" class="post-media-img" onclick="openImageLightbox('${p.imageUrl}', '${escapeHtml(p.authorName)}')" />` : ''}

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--border-subtle);">
        <button class="btn btn-outline btn-sm" style="${liked ? 'background:var(--primary-soft);color:var(--primary);border-color:var(--primary);' : ''}" onclick="toggleLikePost('${p.id}')">
          👍 Suka (${(p.likes || []).length})
        </button>
        <button class="btn btn-outline btn-sm" onclick="promptCommentPost('${p.id}')">
          💬 Komentar (${(p.comments || []).length})
        </button>
        <button class="btn btn-outline btn-sm" onclick="repostHaiPost('${p.id}')">
          🔁 Repost (${p.reposts || 0})
        </button>
        <button class="btn btn-outline btn-sm" onclick="openShareSocialModal('${p.id}')">
          📤 Bagikan
        </button>
      </div>

      ${(p.comments && p.comments.length > 0) ? `
        <div style="margin-top:10px;background:var(--bg-card-subtle);padding:10px;border-radius:12px;font-size:0.82rem;">
          ${p.comments.map(c => `<div style="margin-bottom:4px;"><strong>${escapeHtml(c.userName)}:</strong> ${escapeHtml(c.text)}</div>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function toggleLikePost(postId) {
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  p.likes = p.likes || [];
  const i = p.likes.indexOf(currentUser.id);
  if (i > -1) p.likes.splice(i, 1);
  else p.likes.push(currentUser.id);
  syncCollection('posts');
  renderActiveTab(false);
}

function promptCommentPost(postId) {
  const txt = prompt('Tulis komentar:');
  if (!txt || !txt.trim()) return;
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  p.comments = p.comments || [];
  p.comments.push({ userName: currentUser.fullName, text: txt.trim(), time: Date.now() });
  syncCollection('posts');
  renderActiveTab(false);
}

function repostHaiPost(postId) {
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  p.reposts = (p.reposts || 0) + 1;
  DB.posts.unshift({
    id: 'post-' + Date.now(),
    authorId: currentUser.id,
    authorName: currentUser.fullName,
    authorBatch: currentUser.angkatan,
    authorPhoto: currentUser.photoUrl,
    caption: `🔁 ${p.authorName}:
"${p.caption}"`,
    imageUrl: p.imageUrl,
    createdAt: new Date().toISOString(),
    likes: [],
    reposts: 0,
    comments: []
  });
  syncCollection('posts');
  renderActiveTab(false);
}

function deleteHaiPost(postId) {
  DB.posts = DB.posts.filter(p => p.id !== postId);
  syncCollection('posts', [postId]);
  renderActiveTab(false);
}

function buildPostShareUrl(postId) {
  const base = window.location.href.split('?')[0].split('#')[0];
  return `${base}?post=${encodeURIComponent(postId)}`;
}

async function imageToShareFile(imageUrl, fileName = 'haura-post.jpg') {
  if (!imageUrl) return null;
  try {
    const res = await fetch(imageUrl);
    const blob = await res.blob();
    const mime = blob.type || 'image/jpeg';
    const ext = mime.includes('png') ? 'png' : 'jpg';
    return new File([blob], fileName.replace(/\.\w+$/, '.' + ext), { type: mime });
  } catch (e) {
    return null;
  }
}

function copyPostShareLink(postId) {
  const postUrl = buildPostShareUrl(postId);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(postUrl).then(() => {
      showMicroToast('Tautan Disalin', 'Link kiriman siap ditempel dan dibagikan.');
    }).catch(() => {});
  } else {
    const tmp = document.createElement('textarea');
    tmp.value = postUrl;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
    showMicroToast('Tautan Disalin', 'Link kiriman siap ditempel dan dibagikan.');
  }
}

function openShareSocialModal(postId) {
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  const postUrl = buildPostShareUrl(postId);
  const fullText = `${p.caption ? p.caption + '\n\n' : ''}— ${p.authorName} (${DB.settings.appName})\n${postUrl}`;
  const shareText = encodeURIComponent(fullText);
  const encodedUrl = encodeURIComponent(postUrl);

  showModal(`
    <h3 style="margin-bottom:10px;">Bagikan Kiriman</h3>
    <div style="display:flex;gap:6px;margin-bottom:12px;">
      <input type="text" class="form-control" value="${escapeHtml(postUrl)}" readonly style="font-size:0.78rem;padding:7px 10px;" onclick="this.select()" />
      <button type="button" class="btn btn-outline btn-sm" onclick="copyPostShareLink('${postId}')">Salin Link</button>
    </div>
    <div class="grid-2">
      <a class="btn btn-success" target="_blank" href="https://api.whatsapp.com/send?text=${shareText}">WhatsApp</a>
      <a class="btn btn-primary" target="_blank" href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${shareText}">Facebook</a>
      <a class="btn btn-outline" target="_blank" href="https://twitter.com/intent/tweet?text=${shareText}">X / Twitter</a>
      <button type="button" class="btn btn-accent" onclick="nativeSharePost('${postId}')">${p.imageUrl ? '📷 Bagikan Foto & Lainnya' : 'Instagram / Lainnya'}</button>
    </div>
    <div style="margin-top:14px;text-align:right;">
      <button type="button" class="btn btn-outline btn-sm" onclick="closeModal()">Tutup</button>
    </div>
  `);
}

async function nativeSharePost(postId) {
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  const postUrl = buildPostShareUrl(postId);
  const shareBody = `${p.caption ? p.caption + '\n\n' : ''}— ${p.authorName} (${DB.settings.appName})`;

  if (navigator.share) {
    try {
      if (p.imageUrl) {
        const file = await imageToShareFile(p.imageUrl, `hai-link-${postId}.jpg`);
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: DB.settings.appName,
            text: `${shareBody}\n${postUrl}`,
            files: [file]
          });
          return;
        }
      }
      await navigator.share({
        title: DB.settings.appName,
        text: shareBody,
        url: postUrl
      });
      return;
    } catch (e) {}
  }

  copyPostShareLink(postId);
}
function openDirectChatModal(friendId) {
  const friend = DB.users.find(u => u.id === friendId);
  if (!friend) return;
  const online = isUserOnline(friend);
  const convo = (DB.messages || []).filter(m =>
    (m.fromId === currentUser.id && m.toId === friendId) ||
    (m.fromId === friendId && m.toId === currentUser.id)
  );

  showModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border-subtle);padding-bottom:10px;margin-bottom:12px;">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${friend.photoUrl || getDefaultAvatar(friend.fullName)}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;" />
        <div>
          <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(friend.fullName)}</div>
          <div style="font-size:0.75rem;color:${online ? 'var(--success)' : 'var(--text-muted)'};font-weight:700;">
            ${online ? '● Online' : '○ Offline'}
          </div>
        </div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>

    <div id="dm-thread-box" style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:6px;margin-bottom:12px;">
      ${convo.length === 0 ? `<div style="text-align:center;color:var(--text-muted);font-size:0.82rem;padding:24px;">Belum ada pesan.</div>` :
        convo.map(m => {
          const mine = m.fromId === currentUser.id;
          return `
            <div style="align-self:${mine ? 'flex-end' : 'flex-start'};max-width:80%;padding:9px 13px;border-radius:14px;background:${mine ? 'var(--primary)' : 'var(--bg-card-subtle)'};color:${mine ? '#fff' : 'var(--text-main)'};font-size:0.85rem;">
              <div>${escapeHtml(m.text)}</div>
              <div style="font-size:0.65rem;opacity:0.75;text-align:right;margin-top:3px;">${new Date(m.time).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}</div>
            </div>
          `;
        }).join('')
      }
    </div>

    <form onsubmit="sendDirectMessage(event, '${friend.id}')" style="display:flex;gap:8px;">
      <input type="text" id="dm-input-text" class="form-control" placeholder="Tulis pesan..." required />
      <button type="submit" class="btn btn-primary">Kirim</button>
    </form>
  `);
}

function sendDirectMessage(e, toId) {
  e.preventDefault();
  const inp = document.getElementById('dm-input-text');
  const text = inp.value.trim();
  if (!text) return;
  DB.messages.push({
    id: 'msg-' + Date.now(),
    fromId: currentUser.id,
    toId,
    text,
    time: Date.now()
  });
  syncCollection('messages');
  openDirectChatModal(toId);
}

// ==========================================================================
// 10. TAB: SHOP / PO ALKES & KERANJANG BELANJA (ITEM 1)
// ==========================================================================
function renderShopTab() {
  const isAdmin = currentUser.role === 'admin';
  const items = DB.shop_items || [];
  const filteredItems = shopFilterMode === 'ALL' ? items : items.filter(i => i.orderType === shopFilterMode);
  const cartQty = shopCart.reduce((s, x) => s + Number(x.qty || 1), 0);
  const myOrders = isAdmin ? (DB.shop_orders || []) : (DB.shop_orders || []).filter(o => o.userId === currentUser.id);

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.1rem;">Shop & Pre-Order (PO) Alkes</h3>
          <div style="font-size:0.78rem;color:var(--text-muted);">Instrumen klinis, set hecting, modern wound care & perlengkapan praktik</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm ${shopSubView === 'catalog' ? 'btn-primary' : 'btn-outline'}" onclick="shopSubView='catalog';renderActiveTab(false);">Katalog (${items.length})</button>
          <button class="btn btn-sm ${shopSubView === 'orders' ? 'btn-primary' : 'btn-outline'}" onclick="shopSubView='orders';renderActiveTab(false);">Pesanan (${myOrders.length})</button>
          <button class="btn btn-sm btn-accent" onclick="openShopCartModal()">🛒 Keranjang (${cartQty})</button>
          ${isAdmin ? `<button class="btn btn-sm btn-success" onclick="openAdminAddShopItemModal()">+ Tambah Alkes</button>` : ''}
        </div>
      </div>

      ${shopSubView === 'catalog' ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
          <button class="btn btn-sm ${shopFilterMode === 'ALL' ? 'btn-primary' : 'btn-outline'}" onclick="shopFilterMode='ALL';renderActiveTab(false);">Semua</button>
          <button class="btn btn-sm ${shopFilterMode === 'Ready Stock' ? 'btn-primary' : 'btn-outline'}" onclick="shopFilterMode='Ready Stock';renderActiveTab(false);">Ready Stock</button>
          <button class="btn btn-sm ${shopFilterMode === 'Pre-Order (PO)' ? 'btn-primary' : 'btn-outline'}" onclick="shopFilterMode='Pre-Order (PO)';renderActiveTab(false);">Pre-Order (PO)</button>
        </div>

        ${filteredItems.length === 0 ? `<p style="font-size:0.85rem;color:var(--text-muted);">Belum ada produk Alkes pada kategori ini.</p>` :
          `<div class="shop-grid">
            ${filteredItems.map(item => {
              const inCart = shopCart.find(c => c.itemId === item.id);
              return `
                <div class="shop-product-card">
                  <div>
                    <div style="position:relative;">
                      <img src="${item.imageUrl || 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=80'}" class="shop-product-img" />
                      <span class="badge ${item.orderType === 'Ready Stock' ? 'badge-success' : 'badge-warning'}" style="position:absolute;top:8px;left:8px;">
                        ${escapeHtml(item.orderType)}
                      </span>
                      ${isAdmin ? `
                        <div style="position:absolute;top:8px;right:8px;display:flex;gap:4px;">
                          <button class="btn btn-sm" style="background:rgba(15,23,42,0.8);color:#fff;padding:4px 7px;" onclick="openAdminEditShopItemModal('${item.id}')">✎</button>
                          <button class="btn btn-danger btn-sm" style="padding:4px 7px;" onclick="deleteShopItem('${item.id}')">✕</button>
                        </div>
                      ` : ''}
                    </div>
                    <div style="padding:12px;">
                      <div style="font-size:0.7rem;color:var(--accent);font-weight:700;">${escapeHtml(item.category || 'Alkes')} • ${escapeHtml(item.poEstimate || 'Siap Kirim')}</div>
                      <h4 style="font-size:0.95rem;margin:3px 0 6px;">${escapeHtml(item.name)}</h4>
                      <div style="font-size:1.08rem;font-weight:800;color:var(--primary);margin-bottom:6px;">Rp ${formatRupiah(item.price)}</div>
                      <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.45;">${escapeHtml(item.description || '')}</p>
                    </div>
                  </div>
                  <div style="padding:10px 12px;border-top:1px solid var(--border-subtle);display:flex;gap:6px;align-items:center;">
                    <button class="btn btn-outline btn-sm" style="flex:1;" onclick="addItemToShopCart('${item.id}')">
                      ${inCart ? `+ Keranjang (${inCart.qty})` : '+ Keranjang'}
                    </button>
                    <button class="btn btn-primary btn-sm" style="flex:1;" onclick="directOrderShopItem('${item.id}')">
                      Pesan Langsung
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>`
        }
      ` : `
        <h4 style="margin-bottom:10px;">${isAdmin ? 'Seluruh Pesanan & PO Masuk' : 'Riwayat Pesanan Alkes Saya'}</h4>
        ${myOrders.length === 0 ? `<p style="font-size:0.84rem;color:var(--text-muted);">Belum ada pesanan.</p>` :
          `<div style="display:grid;gap:10px;">
            ${myOrders.map(ord => `
              <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:14px;padding:13px;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                  <div>
                    <strong>Order #${escapeHtml(ord.id.slice(-6).toUpperCase())}</strong> • <span style="font-size:0.8rem;">${escapeHtml(ord.userName)} (${escapeHtml(ord.phone || '-')})</span>
                  </div>
                  <span class="badge ${ord.status === 'Selesai' ? 'badge-success' : ord.status === 'Dibatalkan' ? 'badge-danger' : 'badge-warning'}">${escapeHtml(ord.status)}</span>
                </div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">
                  ${(ord.items || []).map(it => `• ${escapeHtml(it.name)} (${it.qty}x @ Rp ${formatRupiah(it.price)})`).join('<br/>')}
                </div>
                <div style="font-size:0.82rem;margin-bottom:8px;">
                  <strong>Total: Rp ${formatRupiah(ord.totalAmount)}</strong> | ${escapeHtml(ord.deliveryMethod || '')} — ${escapeHtml(ord.address || '')}
                </div>
                ${isAdmin ? `
                  <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                    <select class="form-control" style="max-width:210px;padding:5px 9px;font-size:0.78rem;" onchange="updateShopOrderStatus('${ord.id}', this.value)">
                      <option value="Menunggu Konfirmasi" ${ord.status === 'Menunggu Konfirmasi' ? 'selected' : ''}>Menunggu Konfirmasi</option>
                      <option value="Diproses / PO Dipesan" ${ord.status === 'Diproses / PO Dipesan' ? 'selected' : ''}>Diproses / PO Dipesan</option>
                      <option value="Dikirim" ${ord.status === 'Dikirim' ? 'selected' : ''}>Dikirim</option>
                      <option value="Selesai" ${ord.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                      <option value="Dibatalkan" ${ord.status === 'Dibatalkan' ? 'selected' : ''}>Dibatalkan</option>
                    </select>
                    <a class="btn btn-success btn-sm" target="_blank" href="https://api.whatsapp.com/send?phone=${formatPhoneWA(ord.phone)}&text=${encodeURIComponent('Halo ' + ord.userName + ', status pesanan Alkes #' + ord.id.slice(-6).toUpperCase() + ' di ' + DB.settings.appName + ' saat ini: ' + ord.status)}">Hubungi Pemesan</a>
                  </div>
                ` : `
                  <a class="btn btn-outline btn-sm" target="_blank" href="https://api.whatsapp.com/send?phone=${DB.settings.phoneWA}&text=${encodeURIComponent('Halo Admin ' + DB.settings.appName + ', konfirmasi pesanan Alkes #' + ord.id.slice(-6).toUpperCase() + ' a.n. ' + ord.userName + ' Total Rp ' + formatRupiah(ord.totalAmount))}">Konfirmasi ke Admin WA</a>
                `}
              </div>
            `).join('')}
          </div>`
        }
      `}
    </div>
  `;
}

function addItemToShopCart(itemId) {
  const item = (DB.shop_items || []).find(x => x.id === itemId);
  if (!item) return;
  const existing = shopCart.find(c => c.itemId === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    shopCart.push({
      itemId: item.id,
      name: item.name,
      price: Number(item.price || 0),
      orderType: item.orderType,
      qty: 1
    });
  }
  saveShopCart();
  renderBottomDock();
  renderActiveTab(false);
  showMicroToast('Keranjang', `${item.name} ditambahkan ke keranjang.`);
}

function updateShopCartQty(itemId, delta) {
  const idx = shopCart.findIndex(c => c.itemId === itemId);
  if (idx === -1) return;
  shopCart[idx].qty += delta;
  if (shopCart[idx].qty <= 0) {
    shopCart.splice(idx, 1);
  }
  saveShopCart();
  renderBottomDock();
  openShopCartModal();
}

function directOrderShopItem(itemId) {
  const item = (DB.shop_items || []).find(x => x.id === itemId);
  if (!item) return;
  openShopCheckoutModal([{
    itemId: item.id,
    name: item.name,
    price: Number(item.price || 0),
    orderType: item.orderType,
    qty: 1
  }], false);
}

function openShopCartModal() {
  if (shopCart.length === 0) {
    showModal(`
      <h3 style="margin-bottom:10px;">Keranjang Belanja</h3>
      <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:16px;">Keranjang Anda masih kosong. Silakan pilih produk Alkes dari katalog.</p>
      <div style="text-align:right;"><button class="btn btn-primary btn-sm" onclick="closeModal()">Tutup</button></div>
    `);
    return;
  }
  const total = shopCart.reduce((s, c) => s + (c.price * c.qty), 0);
  showModal(`
    <h3 style="margin-bottom:12px;">Keranjang Belanja Alkes</h3>
    <div style="display:grid;gap:8px;margin-bottom:14px;">
      ${shopCart.map(c => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px;background:var(--bg-card-subtle);border-radius:12px;">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:700;font-size:0.86rem;">${escapeHtml(c.name)}</div>
            <div style="font-size:0.75rem;color:var(--primary);">Rp ${formatRupiah(c.price)} • ${escapeHtml(c.orderType)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button class="btn btn-outline btn-sm" onclick="updateShopCartQty('${c.itemId}', -1)">-</button>
            <strong style="font-size:0.86rem;min-width:20px;text-align:center;">${c.qty}</strong>
            <button class="btn btn-outline btn-sm" onclick="updateShopCartQty('${c.itemId}', 1)">+</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:var(--primary-soft);border-radius:12px;margin-bottom:14px;">
      <strong>Total Estimasi:</strong>
      <strong style="font-size:1.1rem;color:var(--primary);">Rp ${formatRupiah(total)}</strong>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;">
      <button class="btn btn-outline" onclick="closeModal()">Lanjut Belanja</button>
      <button class="btn btn-primary" onclick="openShopCheckoutModal(shopCart, true)">Checkout Pesanan</button>
    </div>
  `);
}

let pendingCheckoutItems = [];
let pendingCheckoutClearCart = false;

function openShopCheckoutModal(itemsList, clearCartAfter = false) {
  pendingCheckoutItems = JSON.parse(JSON.stringify(itemsList));
  pendingCheckoutClearCart = clearCartAfter;
  const total = pendingCheckoutItems.reduce((s, c) => s + (c.price * c.qty), 0);

  showModal(`
    <h3 style="margin-bottom:12px;">Checkout Pesanan / PO Alkes</h3>
    <div style="background:var(--bg-card-subtle);padding:10px;border-radius:12px;font-size:0.8rem;margin-bottom:12px;">
      ${pendingCheckoutItems.map(i => `<div>• ${escapeHtml(i.name)} (${i.qty}x) — <strong>Rp ${formatRupiah(i.price * i.qty)}</strong></div>`).join('')}
      <div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--border-subtle);font-weight:800;color:var(--primary);">
        Total Bayar: Rp ${formatRupiah(total)}
      </div>
    </div>
    <form onsubmit="submitShopOrder(event)">
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Metode Pengambilan / Kirim</label>
          <select id="chk-delivery" class="form-control">
            <option value="Ambil di Lembaga / Kampus">Ambil di Lembaga / Sekretariat</option>
            <option value="Kirim Ekspedisi / Kurir">Kirim Ekspedisi / Kurir</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">No. WhatsApp Aktif</label>
          <input type="text" id="chk-phone" class="form-control" value="${escapeHtml(currentUser.phone || '')}" required />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Alamat Pengiriman</label>
        <input type="text" id="chk-address" class="form-control" value="${escapeHtml(currentUser.address || '')}" required />
      </div>
      <div class="form-group">
        <label class="form-label">Catatan Tambahan (Ukuran/Varian)</label>
        <input type="text" id="chk-note" class="form-control" placeholder="Opsional..." />
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-success">Buat Pesanan</button>
      </div>
    </form>
  `);
}

function submitShopOrder(e) {
  e.preventDefault();
  const total = pendingCheckoutItems.reduce((s, c) => s + (c.price * c.qty), 0);
  const newOrder = {
    id: 'ord-' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.fullName,
    phone: document.getElementById('chk-phone').value.trim(),
    deliveryMethod: document.getElementById('chk-delivery').value,
    address: document.getElementById('chk-address').value.trim(),
    note: document.getElementById('chk-note').value.trim(),
    items: pendingCheckoutItems,
    totalAmount: total,
    status: 'Menunggu Konfirmasi',
    createdAt: new Date().toLocaleString('id-ID')
  };

  DB.shop_orders = DB.shop_orders || [];
  DB.shop_orders.unshift(newOrder);
  if (pendingCheckoutClearCart) {
    shopCart = [];
    saveShopCart();
    renderBottomDock();
  }
  syncCollection('shop_orders');
  closeModal();
  shopSubView = 'orders';
  renderActiveTab(false);
  pushAppNotification('Pesanan Alkes Dibuat', `Order #${newOrder.id.slice(-6).toUpperCase()} berhasil dikirim.`, 'shop', false);

  const summaryItems = newOrder.items.map(i => `- ${i.name} (${i.qty}x)`).join('\n');
  const waMsg = encodeURIComponent(`*PESANAN / PO ALKES - ${DB.settings.appName}*
Order ID: #${newOrder.id.slice(-6).toUpperCase()}
Nama: ${newOrder.userName}
Metode: ${newOrder.deliveryMethod}
Alamat: ${newOrder.address}

Item:
${summaryItems}

Total: Rp ${formatRupiah(total)}`);
  window.open(`https://api.whatsapp.com/send?phone=${DB.settings.phoneWA}&text=${waMsg}`, '_blank');
}

function openAdminAddShopItemModal() {
  showModal(`
    <h3 style="margin-bottom:12px;">Tambah Produk / PO Alkes</h3>
    <form onsubmit="saveNewShopItem(event)">
      <div class="grid-2">
        <div class="form-group"><label class="form-label">Nama Alkes / Paket</label><input type="text" id="alk-name" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Kategori</label><input type="text" id="alk-cat" class="form-control" value="Instrumen Klinis" required /></div>
      </div>
      <div class="grid-3">
        <div class="form-group"><label class="form-label">Harga (Rp)</label><input type="number" id="alk-price" class="form-control" required /></div>
        <div class="form-group">
          <label class="form-label">Status Ketersediaan</label>
          <select id="alk-type" class="form-control">
            <option value="Ready Stock">Ready Stock</option>
            <option value="Pre-Order (PO)">Pre-Order (PO)</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Estimasi / Stok</label><input type="text" id="alk-est" class="form-control" value="Siap Kirim" /></div>
      </div>
      <div class="form-group"><label class="form-label">Deskripsi Spesifikasi</label><textarea id="alk-desc" class="form-control" rows="2" required></textarea></div>
      <div class="form-group"><label class="form-label">Foto Produk Alkes</label><input type="file" id="alk-img" accept="image/*" class="form-control" /></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Simpan Produk</button>
      </div>
    </form>
  `);
}

async function saveNewShopItem(e) {
  e.preventDefault();
  let imgUrl = 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=80';
  const file = document.getElementById('alk-img').files[0];
  if (file) imgUrl = await compressImageFile(file, 680, 0.76);

  DB.shop_items = DB.shop_items || [];
  DB.shop_items.unshift({
    id: 'alk-' + Date.now(),
    name: document.getElementById('alk-name').value.trim(),
    category: document.getElementById('alk-cat').value.trim(),
    price: Number(document.getElementById('alk-price').value || 0),
    orderType: document.getElementById('alk-type').value,
    poEstimate: document.getElementById('alk-est').value.trim(),
    stock: 20,
    imageUrl: imgUrl,
    description: document.getElementById('alk-desc').value.trim()
  });
  syncCollection('shop_items');
  closeModal();
  renderActiveTab(false);
}

function openAdminEditShopItemModal(itemId) {
  const item = (DB.shop_items || []).find(x => x.id === itemId);
  if (!item) return;
  showModal(`
    <h3 style="margin-bottom:12px;">Edit Produk Alkes</h3>
    <form onsubmit="updateExistingShopItem(event, '${item.id}')">
      <div class="grid-2">
        <div class="form-group"><label class="form-label">Nama Alkes</label><input type="text" id="ealk-name" class="form-control" value="${escapeHtml(item.name)}" required /></div>
        <div class="form-group"><label class="form-label">Kategori</label><input type="text" id="ealk-cat" class="form-control" value="${escapeHtml(item.category || '')}" required /></div>
      </div>
      <div class="grid-3">
        <div class="form-group"><label class="form-label">Harga (Rp)</label><input type="number" id="ealk-price" class="form-control" value="${item.price}" required /></div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select id="ealk-type" class="form-control">
            <option value="Ready Stock" ${item.orderType === 'Ready Stock' ? 'selected' : ''}>Ready Stock</option>
            <option value="Pre-Order (PO)" ${item.orderType === 'Pre-Order (PO)' ? 'selected' : ''}>Pre-Order (PO)</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Estimasi</label><input type="text" id="ealk-est" class="form-control" value="${escapeHtml(item.poEstimate || '')}" /></div>
      </div>
      <div class="form-group"><label class="form-label">Deskripsi</label><textarea id="ealk-desc" class="form-control" rows="2">${escapeHtml(item.description || '')}</textarea></div>
      <div class="form-group"><label class="form-label">Ganti Foto (Opsional)</label><input type="file" id="ealk-img" accept="image/*" class="form-control" /></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Update</button>
      </div>
    </form>
  `);
}

async function updateExistingShopItem(e, itemId) {
  e.preventDefault();
  const item = (DB.shop_items || []).find(x => x.id === itemId);
  if (!item) return;
  item.name = document.getElementById('ealk-name').value.trim();
  item.category = document.getElementById('ealk-cat').value.trim();
  item.price = Number(document.getElementById('ealk-price').value || 0);
  item.orderType = document.getElementById('ealk-type').value;
  item.poEstimate = document.getElementById('ealk-est').value.trim();
  item.description = document.getElementById('ealk-desc').value.trim();
  const file = document.getElementById('ealk-img').files[0];
  if (file) item.imageUrl = await compressImageFile(file, 680, 0.76);
  syncCollection('shop_items');
  closeModal();
  renderActiveTab(false);
}

function deleteShopItem(itemId) {
  if (!confirm('Hapus produk Alkes ini?')) return;
  DB.shop_items = (DB.shop_items || []).filter(x => x.id !== itemId);
  syncCollection('shop_items', [itemId]);
  renderActiveTab(false);
}

function updateShopOrderStatus(orderId, newStatus) {
  const ord = (DB.shop_orders || []).find(o => o.id === orderId);
  if (ord) {
    ord.status = newStatus;
    syncCollection('shop_orders');
    renderActiveTab(false);
  }
}

// ==========================================================================
// 11. TAB: HAI MUSIC (FULL DURATION > 30 DETIK / SESUAI DURASI ASLI) (ITEM 6)
// ==========================================================================
function formatSecondsMMSS(sec) {
  if (!sec || isNaN(sec) || !isFinite(sec)) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const karaokeState = {
  mode: 'audio', // 'audio' | 'karaoke'
  micActive: false,
  micDevices: [],
  selectedMicId: '',
  micGain: 1.2,
  echoLevel: 0.22,
  echoCancellation: true,
  audioCtx: null,
  micStream: null,
  gainNode: null,
  delayNode: null,
  feedbackNode: null,
  analyser: null,
  vuAnimId: null,
  videoUrl: '',
  videoTitle: '',
  lyricsText: ''
};

async function refreshKaraokeMicDevices() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    karaokeState.micDevices = devices.filter(d => d.kind === 'audioinput');
    if (currentTab === 'music') renderActiveTab(false);
  } catch (e) {}
}

if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
  navigator.mediaDevices.addEventListener('devicechange', refreshKaraokeMicDevices);
}

async function toggleKaraokeMic() {
  if (karaokeState.micActive) {
    stopKaraokeMic();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert('Browser perangkat ini tidak mendukung akses mikrofon.');
    return;
  }
  try {
    const constraints = {
      audio: {
        deviceId: karaokeState.selectedMicId ? { exact: karaokeState.selectedMicId } : undefined,
        echoCancellation: karaokeState.echoCancellation,
        noiseSuppression: true,
        autoGainControl: false
      }
    };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const source = ctx.createMediaStreamSource(stream);
    const gainNode = ctx.createGain();
    gainNode.gain.value = karaokeState.micGain;

    // Efek Echo Karaoke ringan
    const delayNode = ctx.createDelay(1.0);
    delayNode.delayTime.value = 0.16;
    const feedbackNode = ctx.createGain();
    feedbackNode.gain.value = karaokeState.echoLevel;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;

    source.connect(gainNode);
    gainNode.connect(analyser);
    gainNode.connect(ctx.destination);

    // Jalur echo paralel
    gainNode.connect(delayNode);
    delayNode.connect(feedbackNode);
    feedbackNode.connect(delayNode);
    delayNode.connect(ctx.destination);

    karaokeState.audioCtx = ctx;
    karaokeState.micStream = stream;
    karaokeState.gainNode = gainNode;
    karaokeState.delayNode = delayNode;
    karaokeState.feedbackNode = feedbackNode;
    karaokeState.analyser = analyser;
    karaokeState.micActive = true;

    await refreshKaraokeMicDevices();
    startMicVuLoop();
    if (currentTab === 'music') renderActiveTab(false);
    showMicroToast('Mic Karaoke Aktif', 'Mic Bluetooth / USB-C terhubung ke output audio.');
  } catch (err) {
    alert('Gagal menghubungkan mikrofon. Pastikan izin mikrofon diberikan dan perangkat Bluetooth/USB-C terpasang.');
  }
}

function stopKaraokeMic() {
  if (karaokeState.vuAnimId) cancelAnimationFrame(karaokeState.vuAnimId);
  if (karaokeState.micStream) {
    karaokeState.micStream.getTracks().forEach(t => t.stop());
  }
  if (karaokeState.audioCtx) {
    try { karaokeState.audioCtx.close(); } catch (e) {}
  }
  karaokeState.micActive = false;
  karaokeState.micStream = null;
  karaokeState.audioCtx = null;
  if (currentTab === 'music') renderActiveTab(false);
}

function updateKaraokeMicGain(val) {
  karaokeState.micGain = Number(val);
  if (karaokeState.gainNode) karaokeState.gainNode.gain.value = karaokeState.micGain;
}

function updateKaraokeEcho(val) {
  karaokeState.echoLevel = Number(val);
  if (karaokeState.feedbackNode) karaokeState.feedbackNode.gain.value = karaokeState.echoLevel;
}

function startMicVuLoop() {
  const data = new Uint8Array(128);
  const tick = () => {
    if (!karaokeState.micActive || !karaokeState.analyser) return;
    karaokeState.analyser.getByteFrequencyData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i];
    const pct = Math.min(100, Math.round((sum / data.length) * 1.4));
    const bar = document.getElementById('karaoke-vu-bar');
    if (bar) bar.style.width = pct + '%';
    karaokeState.vuAnimId = requestAnimationFrame(tick);
  };
  tick();
}

function playKaraokeYouTubeUrl(e) {
  e.preventDefault();
  const raw = document.getElementById('karaoke-yt-url').value.trim();
  if (!raw) return;
  const vidId = extractYouTubeId(raw) || (raw.length === 11 ? raw : '');
  if (!vidId) {
    alert('Masukkan link video YouTube Karaoke yang valid (contoh: https://youtu.be/...)');
    return;
  }
  const bgAudio = document.getElementById('bg-audio-player');
  if (bgAudio) bgAudio.pause();
  karaokeState.mode = 'karaoke';
  karaokeState.videoUrl = `https://www.youtube.com/embed/${vidId}?autoplay=1&rel=0`;
  karaokeState.videoTitle = 'Video Karaoke YouTube';
  renderActiveTab(false);
}

function handleLocalKaraokeVideo(e) {
  const file = e.target.files[0];
  if (!file) return;
  const bgAudio = document.getElementById('bg-audio-player');
  if (bgAudio) bgAudio.pause();
  karaokeState.mode = 'karaoke';
  karaokeState.videoUrl = URL.createObjectURL(file);
  karaokeState.videoTitle = file.name;
  renderActiveTab(false);
}

function renderMusicTab() {
  if (karaokeState.micDevices.length === 0) {
    setTimeout(refreshKaraokeMicDevices, 50);
  }
  const isLocalVid = karaokeState.videoUrl.startsWith('blob:');

  return `
    <!-- PANEL KONEKSI MIC BLUETOOTH & MIC KABEL USB-C -->
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <div>
          <h3 style="font-size:1.06rem;">🎤 Studio Karaoke & Mic Bluetooth / USB-C</h3>
          <div style="font-size:0.75rem;color:var(--text-muted);">Hubungkan Mic Bluetooth atau Mic Kabel USB-C di HP dengan kontrol volume & echo live</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-outline btn-sm" onclick="refreshKaraokeMicDevices()">↻ Deteksi Mic</button>
          <button class="btn btn-sm ${karaokeState.micActive ? 'btn-danger' : 'btn-success'}" onclick="toggleKaraokeMic()">
            ${karaokeState.micActive ? '🔇 Matikan Mic' : '🎙️ Aktifkan Mic'}
          </button>
        </div>
      </div>

      <div class="grid-3" style="align-items:end;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Pilih Perangkat Mic (HP / Bluetooth / USB-C)</label>
          <select class="form-control" onchange="karaokeState.selectedMicId=this.value; if(karaokeState.micActive){stopKaraokeMic();toggleKaraokeMic();}">
            <option value="">Mic Default (Otomatis BT / USB-C)</option>
            ${karaokeState.micDevices.map((d, i) => `
              <option value="${escapeHtml(d.deviceId)}" ${karaokeState.selectedMicId === d.deviceId ? 'selected' : ''}>
                ${escapeHtml(d.label || ('Mikrofon ' + (i + 1) + ' (BT / USB-C)'))}
              </option>
            `).join('')}
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Volume / Gain Mic (${Math.round(karaokeState.micGain * 100)}%)</label>
          <input type="range" min="0" max="2" step="0.05" value="${karaokeState.micGain}" oninput="updateKaraokeMicGain(this.value)" style="width:100%;" />
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Efek Echo / Gema Karaoke</label>
          <select class="form-control" onchange="updateKaraokeEcho(this.value)">
            <option value="0" ${karaokeState.echoLevel === 0 ? 'selected' : ''}>Tanpa Echo (Studio Bersih)</option>
            <option value="0.22" ${karaokeState.echoLevel === 0.22 ? 'selected' : ''}>Echo Ruang Karaoke (Standar)</option>
            <option value="0.42" ${karaokeState.echoLevel === 0.42 ? 'selected' : ''}>Echo Panggung Hall</option>
          </select>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;font-size:0.75rem;">
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" ${karaokeState.echoCancellation ? 'checked' : ''} onchange="karaokeState.echoCancellation=this.checked; if(karaokeState.micActive){stopKaraokeMic();toggleKaraokeMic();}" />
          <span>Redam Feedback Speaker (Echo Cancellation)</span>
        </label>
        <span style="color:${karaokeState.micActive ? 'var(--success)' : 'var(--text-muted)'};font-weight:700;">
          ${karaokeState.micActive ? '● Mic Live Aktif' : '○ Mic Nonaktif'}
        </span>
      </div>
      <div class="mic-vu-track"><div id="karaoke-vu-bar" class="mic-vu-fill"></div></div>
    </div>

    <!-- VIDEO KARAOKE PLAYER -->
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">🎬 Layar Video Karaoke</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            📁 Video Karaoke HP (.mp4)
            <input type="file" accept="video/*" class="hidden" onchange="handleLocalKaraokeVideo(event)" />
          </label>
        </div>
      </div>

      <form onsubmit="playKaraokeYouTubeUrl(event)" style="display:flex;gap:8px;margin-bottom:12px;">
        <input type="text" id="karaoke-yt-url" class="form-control" placeholder="Tempel link video YouTube Karaoke (https://youtu.be/...)" />
        <button type="submit" class="btn btn-primary">Putar Video</button>
      </form>

      ${karaokeState.videoUrl ? `
        <div class="karaoke-video-stage">
          ${isLocalVid
            ? `<video src="${karaokeState.videoUrl}" controls autoplay playsinline></video>`
            : `<iframe src="${karaokeState.videoUrl}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
          }
        </div>
      ` : `
        <div style="padding:22px;text-align:center;border-radius:14px;background:var(--bg-card-subtle);border:1px dashed var(--border-subtle);font-size:0.82rem;color:var(--text-muted);margin-bottom:12px;">
          Tempel link video YouTube Karaoke di atas atau pilih file video MP4 dari HP untuk bernyanyi dengan lirik di layar.
        </div>
      `}

      <details>
        <summary style="cursor:pointer;font-size:0.82rem;font-weight:700;color:var(--primary);">📝 Catatan / Lirik Lagu Karaoke</summary>
        <textarea class="form-control" rows="4" style="margin-top:8px;font-size:0.95rem;line-height:1.6;" placeholder="Tempel lirik lagu di sini agar mudah dibaca saat bernyanyi..." oninput="karaokeState.lyricsText=this.value">${escapeHtml(karaokeState.lyricsText)}</textarea>
      </details>
    </div>

    <!-- PEMUTAR MUSIK FULL DURASI -->
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.05rem;">🎵 HAI Music — Audio Full Durasi</h3>
          <div style="font-size:0.75rem;color:var(--text-muted);">Streaming lagu full durasi & file audio lokal</div>
        </div>
        <button class="btn btn-outline btn-sm" onclick="openCustomAudioModal()">+ Tambah Link / File Audio</button>
      </div>
      
      <form onsubmit="searchMusicTracks(event)" style="display:flex;gap:8px;margin-bottom:14px;">
        <input type="text" id="music-search-query" class="form-control" placeholder="Cari judul lagu, instrumen relaksasi, mars, atau karaoke..." required />
        <button type="submit" class="btn btn-primary">Cari Lagu</button>
      </form>

      <div id="music-search-results">
        ${musicSearchResults.length === 0 ? `<div style="font-size:0.83rem;color:var(--text-muted);">Cari lagu untuk diputar secara penuh sesuai durasi aslinya, atau tambahkan file MP3/YouTube sendiri.</div>` :
          musicSearchResults.map((tr, i) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border-bottom:1px solid var(--border-subtle);">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <img src="${tr.artwork || getDefaultAvatar(tr.title)}" style="width:44px;height:44px;border-radius:10px;object-fit:cover;" />
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(tr.title)}</div>
                  <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(tr.artist)} • <span style="color:var(--accent);font-weight:700;">${tr.durationLabel || 'Full Durasi'}</span></div>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                <button class="btn btn-primary btn-sm" onclick="playSearchedTrack(${i})">▶ Putar</button>
                <button class="btn btn-outline btn-sm" onclick="saveTrackToPlaylist(${i})">+ Playlist</button>
              </div>
            </div>
          `).join('')
        }
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:10px;">Playlist Tersimpan (${musicPlaylist.length})</h3>
      ${musicPlaylist.length === 0 ? `<div style="font-size:0.83rem;color:var(--text-muted);">Playlist kosong.</div>` :
        musicPlaylist.map((tr, idx) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border-bottom:1px solid var(--border-subtle);">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${tr.artwork || getDefaultAvatar(tr.title)}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:0.86rem;">${escapeHtml(tr.title)}</div>
                <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(tr.artist)} • ${tr.durationLabel || 'Full'}</div>
              </div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-accent btn-sm" onclick="playFromPlaylist(${idx})">▶ Putar</button>
              <button class="btn btn-danger btn-sm" onclick="removeFromPlaylist(${idx})">✕</button>
            </div>
          </div>
        `).join('')
      }
    </div>
  `;
}

function openCustomAudioModal() {
  showModal(`
    <h3 style="margin-bottom:12px;">Tambah Lagu / Audio Full Durasi</h3>
    <form onsubmit="handleAddCustomAudio(event)">
      <div class="form-group">
        <label class="form-label">Judul Lagu / Mars / Audio</label>
        <input type="text" id="cust-aud-title" class="form-control" required placeholder="Contoh: Mars Haura Institute / Instrumen Relaksasi" />
      </div>
      <div class="form-group">
        <label class="form-label">Penyanyi / Keterangan</label>
        <input type="text" id="cust-aud-artist" class="form-control" value="${escapeHtml(DB.settings.appName)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Link Audio (MP3 / OGG) atau Link YouTube Full Durasi</label>
        <input type="text" id="cust-aud-url" class="form-control" placeholder="https://... atau https://youtu.be/..." />
      </div>
      <div class="form-group">
        <label class="form-label">Atau Pilih File Audio dari HP (.mp3, .wav, .m4a)</label>
        <input type="file" id="cust-aud-file" accept="audio/*" class="form-control" />
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Putar & Simpan</button>
      </div>
    </form>
  `);
}

function handleAddCustomAudio(e) {
  e.preventDefault();
  const title = document.getElementById('cust-aud-title').value.trim();
  const artist = document.getElementById('cust-aud-artist').value.trim() || DB.settings.appName;
  const urlInp = document.getElementById('cust-aud-url').value.trim();
  const fileInp = document.getElementById('cust-aud-file').files[0];

  if (fileInp) {
    const objUrl = URL.createObjectURL(fileInp);
    const track = {
      title,
      artist,
      artwork: '',
      audioUrl: objUrl,
      isYouTube: false,
      durationLabel: 'File Lokal (Full)'
    };
    closeModal();
    startAudioPlayback(track);
    return;
  }

  if (!urlInp) {
    alert('Masukkan URL audio/YouTube atau pilih file audio.');
    return;
  }

  const isYT = urlInp.includes('youtube.com') || urlInp.includes('youtu.be');
  const track = {
    title,
    artist,
    artwork: '',
    audioUrl: urlInp,
    isYouTube: isYT,
    durationLabel: isYT ? 'YouTube Full' : 'Audio Full'
  };
  musicPlaylist.unshift(track);
  localStorage.setItem('haura_music_playlist', JSON.stringify(musicPlaylist));
  closeModal();
  renderActiveTab(false);
  startAudioPlayback(track);
}

async function searchMusicTracks(e) {
  e.preventDefault();
  const q = document.getElementById('music-search-query').value.trim();
  if (!q) return;
  const box = document.getElementById('music-search-results');
  box.innerHTML = `<div style="font-size:0.85rem;color:var(--primary);font-weight:600;">Mencari lagu full durasi...</div>`;
  try {
    // Audius Public Discovery API menyediakan streaming MP3 full durasi (bukan preview 30 detik)
    const res = await fetch(`https://discoveryprovider.audius.co/v1/tracks/search?query=${encodeURIComponent(q)}&app_name=HauraInstitutePortal`);
    const json = await res.json();
    const list = (json && json.data) ? json.data : [];
    if (list.length > 0) {
      musicSearchResults = list.slice(0, 15).map(t => ({
        title: t.title || 'Tanpa Judul',
        artist: (t.user && t.user.name) ? t.user.name : 'Artis',
        artwork: (t.artwork && (t.artwork['150x150'] || t.artwork['480x480'])) || '',
        audioUrl: `https://discoveryprovider.audius.co/v1/tracks/${t.id}/stream?app_name=HauraInstitutePortal`,
        isYouTube: false,
        durationLabel: formatSecondsMMSS(t.duration || 0)
      }));
    } else {
      throw new Error('Empty Audius');
    }
  } catch (err) {
    // Fallback ke Archive.org full-length audio search jika Audius tidak merespons
    try {
      const arcRes = await fetch(`https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}+AND+mediatype:audio&fl[]=identifier,title,creator&rows=10&page=1&output=json`);
      const arcJson = await arcRes.json();
      const docs = (arcJson && arcJson.response && arcJson.response.docs) ? arcJson.response.docs : [];
      musicSearchResults = docs.map(d => ({
        title: d.title || d.identifier,
        artist: d.creator || 'Audio Archive',
        artwork: '',
        audioUrl: `https://archive.org/download/${d.identifier}/${d.identifier}.mp3`,
        isYouTube: false,
        durationLabel: 'Full Durasi'
      }));
    } catch (e2) {
      musicSearchResults = [];
    }
  }
  renderActiveTab(false);
}

function initMusicProgressListeners() {
  const audio = document.getElementById('bg-audio-player');
  if (!audio || audio.dataset.bound === '1') return;
  audio.dataset.bound = '1';

  audio.addEventListener('timeupdate', () => {
    if (activeAudioMode !== 'html5') return;
    const cur = audio.currentTime || 0;
    const dur = audio.duration || 0;
    const timeEl = document.getElementById('mini-music-time');
    const seekEl = document.getElementById('mini-music-seek');
    if (timeEl) timeEl.textContent = `${formatSecondsMMSS(cur)} / ${formatSecondsMMSS(dur)}`;
    if (seekEl && dur > 0) seekEl.value = Math.floor((cur / dur) * 100);
  });

  audio.addEventListener('ended', () => {
    if (musicPlaylist.length > 0) {
      playNextTrack();
    } else {
      isPlayingMusic = false;
      const btn = document.getElementById('mini-play-pause-btn');
      if (btn) btn.textContent = '▶';
    }
  });
}

function seekMusicProgress(pct) {
  const ratio = Number(pct) / 100;
  if (activeAudioMode === 'html5') {
    const audio = document.getElementById('bg-audio-player');
    if (audio && audio.duration) {
      audio.currentTime = audio.duration * ratio;
    }
  } else if (activeAudioMode === 'youtube' && ytPlayerInstance && ytPlayerInstance.getDuration) {
    const dur = ytPlayerInstance.getDuration();
    if (dur > 0) ytPlayerInstance.seekTo(dur * ratio, true);
  }
}

function startAudioPlayback(track) {
  initMusicProgressListeners();
  const audio = document.getElementById('bg-audio-player');
  const bar = document.getElementById('floating-music-bar');
  const disc = document.getElementById('music-disc-icon');
  const btn = document.getElementById('mini-play-pause-btn');
  const ytBox = document.getElementById('yt-hidden-container');

  bar.classList.remove('hidden');
  document.getElementById('mini-music-title').textContent = track.title;
  document.getElementById('mini-music-artist').textContent = track.artist;

  if (track.isYouTube || track.audioUrl.includes('youtube.com') || track.audioUrl.includes('youtu.be')) {
    activeAudioMode = 'youtube';
    audio.pause();
    const vidId = extractYouTubeId(track.audioUrl);
    ytBox.innerHTML = `<iframe id="yt-bg-iframe" width="200" height="200" src="https://www.youtube.com/embed/${vidId}?autoplay=1&enablejsapi=1" allow="autoplay"></iframe>`;
    isPlayingMusic = true;
    disc.classList.remove('paused');
    btn.textContent = '⏸';
    document.getElementById('mini-music-time').textContent = 'YouTube Full';
    return;
  }

  activeAudioMode = 'html5';
  ytBox.innerHTML = '';
  audio.src = track.audioUrl;
  audio.play().then(() => {
    isPlayingMusic = true;
    disc.classList.remove('paused');
    btn.textContent = '⏸';

    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: DB.settings.appName,
        artwork: track.artwork ? [{ src: track.artwork, sizes: '256x256', type: 'image/jpeg' }] : []
      });
      navigator.mediaSession.setActionHandler('play', () => togglePlayPauseMusic());
      navigator.mediaSession.setActionHandler('pause', () => togglePlayPauseMusic());
      navigator.mediaSession.setActionHandler('nexttrack', () => playNextTrack());
      navigator.mediaSession.setActionHandler('previoustrack', () => playPrevTrack());
    }
  }).catch(() => {
    showMicroToast('Audio', 'Gagal memutar sumber audio ini. Coba lagu lain.');
  });
}

function playSearchedTrack(index) {
  const tr = musicSearchResults[index];
  if (tr) startAudioPlayback(tr);
}

function saveTrackToPlaylist(index) {
  const tr = musicSearchResults[index];
  if (!tr) return;
  musicPlaylist.push(tr);
  localStorage.setItem('haura_music_playlist', JSON.stringify(musicPlaylist));
  renderActiveTab(false);
}

function playFromPlaylist(idx) {
  currentTrackIndex = idx;
  if (musicPlaylist[idx]) startAudioPlayback(musicPlaylist[idx]);
}

function removeFromPlaylist(idx) {
  musicPlaylist.splice(idx, 1);
  localStorage.setItem('haura_music_playlist', JSON.stringify(musicPlaylist));
  renderActiveTab(false);
}

function togglePlayPauseMusic() {
  const audio = document.getElementById('bg-audio-player');
  const disc = document.getElementById('music-disc-icon');
  const btn = document.getElementById('mini-play-pause-btn');
  if (activeAudioMode === 'youtube') {
    const ytBox = document.getElementById('yt-hidden-container');
    if (isPlayingMusic) {
      ytBox.innerHTML = '';
      isPlayingMusic = false;
      disc.classList.add('paused');
      btn.textContent = '▶';
    }
    return;
  }
  if (!audio.src) return;
  if (audio.paused) {
    audio.play();
    isPlayingMusic = true;
    disc.classList.remove('paused');
    btn.textContent = '⏸';
  } else {
    audio.pause();
    isPlayingMusic = false;
    disc.classList.add('paused');
    btn.textContent = '▶';
  }
}

function playNextTrack() {
  if (musicPlaylist.length === 0) return;
  currentTrackIndex = (currentTrackIndex + 1) % musicPlaylist.length;
  startAudioPlayback(musicPlaylist[currentTrackIndex]);
}

function playPrevTrack() {
  if (musicPlaylist.length === 0) return;
  currentTrackIndex = (currentTrackIndex - 1 + musicPlaylist.length) % musicPlaylist.length;
  startAudioPlayback(musicPlaylist[currentTrackIndex]);
}

// ==========================================================================
// 12. TAB: MODUL & BUKU DIGITAL (WITH DROPDOWN ACCESS FILTERING) (ITEM 11)
// ==========================================================================
function canUserAccessBook(book, user) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  const type = book.accessType || 'all';
  if (type === 'all') return true;
  if (type === 'training') return user.trainingId === book.accessTrainingId;
  if (type === 'batch') return (user.angkatan || '').toLowerCase() === (book.accessBatch || '').toLowerCase();
  if (type === 'users') return Array.isArray(book.accessUserIds) && book.accessUserIds.includes(user.id);
  return true;
}

function renderBooksTab() {
  const books = (DB.books || []).filter(b => canUserAccessBook(b, currentUser));
  return `
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.08rem;">Modul & Buku Digital Eksklusif</h3>
          <div style="font-size:0.75rem;color:var(--text-muted);">Baca layar penuh di HP • Tersedia pemesanan PO edisi cetak eksklusif</div>
        </div>
        <span class="badge badge-success">Offline Ready (${books.length})</span>
      </div>

      ${books.length === 0 ? `<p style="color:var(--text-muted);font-size:0.86rem;">Belum ada modul yang didistribusikan untuk akun Anda.</p>` :
        `<div class="grid-2">
          ${books.map(b => {
            const poText = encodeURIComponent(`Halo Admin ${DB.settings.appName}, saya ${currentUser.fullName} (${currentUser.regNumber}) ingin melakukan Pre-Order (PO) Buku Cetak Eksklusif: "${b.title}".`);
            return `
              <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <span class="badge badge-info" style="margin-bottom:8px;">${escapeHtml(b.category || 'Modul')}</span>
                  <h4 style="font-size:1rem;margin-bottom:6px;">${escapeHtml(b.title)}</h4>
                  <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:14px;">${escapeHtml(b.updatedAt || '-')} • Edisi Digital Eksklusif</div>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  <button class="btn btn-primary btn-sm" onclick="openDigitalBookReader('${b.id}')">📖 Baca Layar Penuh</button>
                  <a class="btn btn-accent btn-sm" target="_blank" href="https://api.whatsapp.com/send?phone=${formatPhoneWA(DB.settings.phoneWA)}&text=${poText}">📦 PO Buku Cetak</a>
                </div>
              </div>
            `;
          }).join('')}
        </div>`
      }
    </div>
  `;
}

function openDigitalBookReader(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) return;
  const overlay = document.getElementById('fullscreen-book-reader');
  const titleEl = document.getElementById('fs-book-title');
  const catEl = document.getElementById('fs-book-cat');
  const poBtn = document.getElementById('fs-book-po-btn');
  const iframe = document.getElementById('book-reader-iframe');

  if (!overlay || !iframe) return;
  titleEl.textContent = book.title;
  catEl.textContent = book.category || 'Modul';

  const poText = encodeURIComponent(`Halo Admin ${DB.settings.appName}, saya ${currentUser.fullName} (${currentUser.regNumber}) ingin melakukan Pre-Order (PO) Buku Cetak Eksklusif: "${book.title}".`);
  poBtn.href = `https://api.whatsapp.com/send?phone=${formatPhoneWA(DB.settings.phoneWA)}&text=${poText}`;

  const rawHtml = String(book.htmlContent || '');
  const isFullDoc = /<html[\s>]/i.test(rawHtml) || /<!doctype\s+html/i.test(rawHtml);
  iframe.srcdoc = isFullDoc
    ? rawHtml
    : `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;padding:16px;margin:0;color:#0f172a;line-height:1.65;}img,table{max-width:100%;}</style></head><body>${rawHtml}</body></html>`;

  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function toggleNativeFullscreenBook() {
  const overlay = document.getElementById('fullscreen-book-reader');
  if (!overlay) return;
  if (!document.fullscreenElement) {
    if (overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
  } else {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }
}

function closeDigitalBookReader() {
  const overlay = document.getElementById('fullscreen-book-reader');
  const iframe = document.getElementById('book-reader-iframe');
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  if (overlay) overlay.classList.add('hidden');
  if (iframe) iframe.srcdoc = '';
  document.body.style.overflow = '';
}

// ==========================================================================
// 13. TAB: SERTIFIKAT PRESISI (A4 / A5 / F4 - PORTRAIT & LANDSCAPE) (ITEMS 5 & 9)
// ==========================================================================
let certMobileZoomMode = 'fit'; // 'fit' = penuh 1 layar HP, 'full' = 100% ukuran asli

function fitCertificatesToViewport() {
  document.querySelectorAll('.cert-viewport-scroller').forEach(scroller => {
    const mode = scroller.dataset.zoomMode || certMobileZoomMode || 'fit';
    const availW = Math.max(240, scroller.clientWidth - 4);
    scroller.querySelectorAll('.cert-fit-stage').forEach(stage => {
      const sheet = stage.querySelector('.certificate-sheet');
      if (!sheet) return;
      sheet.style.transform = 'none';
      const natW = sheet.offsetWidth || 1122;
      const natH = sheet.offsetHeight || 794;
      const scale = mode === 'fit' ? Math.min(1, availW / natW) : 1;
      sheet.style.transformOrigin = 'top left';
      sheet.style.transform = `scale(${scale})`;
      stage.style.width = `${Math.round(natW * scale)}px`;
      stage.style.height = `${Math.round(natH * scale)}px`;
    });
  });
}

window.addEventListener('resize', fitCertificatesToViewport);

function toggleCertZoomMode(mode) {
  certMobileZoomMode = mode;
  document.querySelectorAll('.cert-viewport-scroller').forEach(sc => {
    sc.dataset.zoomMode = mode;
  });
  fitCertificatesToViewport();
}

function getCertificateSizeClass(paperSize, orientation) {
  const p = (paperSize || 'A4').toLowerCase();
  const o = (orientation || 'landscape').toLowerCase();
  return `cert-${p}-${o}`;
}

function applyDynamicPrintPageRule(paperSize, orientation) {
  const styleEl = document.getElementById('dynamic-print-page-style');
  if (!styleEl) return;
  const p = (paperSize || 'A4').toUpperCase();
  const o = (orientation || 'landscape').toLowerCase();
  let sizeDecl = `${p} ${o}`;
  if (p === 'F4') {
    sizeDecl = o === 'portrait' ? '215mm 330mm' : '330mm 215mm';
  }
  styleEl.textContent = `@media print { @page { size: ${sizeDecl}; margin: 0; } }`;
}

function buildCertificateHTML(userObj, overridePaper = null, overrideOrient = null) {
  const s = DB.settings;
  const paper = overridePaper || s.certPaperSize || 'A4';
  const orient = overrideOrient || s.certOrientation || 'landscape';
  const sizeClass = getCertificateSizeClass(paper, orient);

  const trn = DB.trainings.find(t => t.id === userObj.trainingId) || DB.trainings[0] || { title: 'Pelatihan Kompetensi Klinis', competencies: [] };
  const progTitle = userObj.programTitle || trn.title;
  const compsList = (Array.isArray(userObj.competencies) && userObj.competencies.length > 0)
    ? userObj.competencies
    : (trn.competencies || []);

  const verifyUrl = `${window.location.href.split('?')[0].split('#')[0]}?verify=${encodeURIComponent(userObj.certNumber || userObj.id)}`;
  const qrSvg = generateQRCodeSVG(verifyUrl, 96);

  const bgStyle = s.certBgImage
    ? `background-image:url('${s.certBgImage}');--cert-bg-overlay:${s.certBgOpacity !== undefined ? s.certBgOpacity : 0.88};`
    : `--cert-bg-overlay:1;`;

  const photoBlock = userObj.photoUrl
    ? `<div class="cert-photo-3x4"><img src="${userObj.photoUrl}" alt="Foto 3x4" /></div>`
    : `<div class="cert-photo-3x4"><div class="cert-photo-placeholder-txt">PAS FOTO<br/>3 x 4</div></div>`;

  return `
    <div class="cert-viewport-scroller" data-zoom-mode="${certMobileZoomMode}">
      <!-- HALAMAN 1: SERTIFIKAT UTAMA -->
      <div class="cert-fit-stage">
        <div class="certificate-sheet ${sizeClass} page-break" style="${bgStyle}">
          <div class="cert-watermark">${escapeHtml(s.appName)}</div>
          <div class="cert-inner-frame">
            <!-- Header Lembaga & Mitra -->
            <div class="cert-header-bar">
              <div style="display:flex;align-items:center;gap:calc(10px * var(--cert-scale, 1));">
                ${s.logoUrl
                  ? `<img src="${s.logoUrl}" style="width:calc(52px * var(--cert-scale, 1));height:calc(52px * var(--cert-scale, 1));object-fit:contain;" />`
                  : `<div style="width:calc(48px * var(--cert-scale, 1));height:calc(48px * var(--cert-scale, 1));border-radius:12px;background:#0f4c81;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:calc(1.15rem * var(--cert-scale, 1));">HI</div>`
                }
                <div style="text-align:left;">
                  <div style="font-weight:800;font-size:calc(0.98rem * var(--cert-scale, 1));color:#0f4c81;text-transform:uppercase;line-height:1.2;">${escapeHtml(s.companyName)}</div>
                  <div style="font-size:calc(0.7rem * var(--cert-scale, 1));color:#475569;">${escapeHtml(s.address)}</div>
                </div>
              </div>
              ${(s.partnerEnabled && s.partnerLogo) ? `
                <div style="text-align:right;">
                  <img src="${s.partnerLogo}" style="height:calc(48px * var(--cert-scale, 1));object-fit:contain;" />
                  <div style="font-size:calc(0.66rem * var(--cert-scale, 1));color:#475569;font-weight:700;">Mitra: ${escapeHtml(s.partnerName)}</div>
                </div>
              ` : ''}
            </div>

            <!-- Konten Utama Tengah (Presisi Proporsional) -->
            <div style="text-align:center;margin:auto 0;padding:calc(6px * var(--cert-scale, 1)) 0;">
              <h1 class="cert-title-main">${escapeHtml(s.certTitle)}</h1>
              <div class="cert-number-sub" style="margin-bottom:calc(10px * var(--cert-scale, 1));">Nomor: ${escapeHtml(userObj.certNumber || '-')}</div>

              <p style="font-size:calc(0.86rem * var(--cert-scale, 1));color:#334155;margin-bottom:calc(4px * var(--cert-scale, 1));">${escapeHtml(s.certIntro)}</p>
              <div class="cert-recipient-name">${escapeHtml(userObj.fullName)}</div>
              <div style="font-size:calc(0.76rem * var(--cert-scale, 1));color:#475569;margin-bottom:calc(10px * var(--cert-scale, 1));">
                NIK/NIM/STR: <strong>${escapeHtml(userObj.nik || '-')}</strong> | Instansi: <strong>${escapeHtml(userObj.institution || '-')}</strong>${userObj.angkatan ? ` | <strong>${escapeHtml(userObj.angkatan)}</strong>` : ''}
              </div>

              <p class="cert-body-copy">${escapeHtml(s.certBody)}</p>
              <div class="cert-program-title">"${escapeHtml(progTitle)}"</div>
            </div>

            <!-- Footer Trio: Penanda Tangan Kiri | Foto 3x4 + Barcode Validitas | Penanda Tangan Kanan -->
            <div class="cert-footer-trio">
              <div class="cert-sig-block">
                <div style="color:#334155;">Mengetahui,</div>
                <div style="font-weight:700;">${escapeHtml(s.certLeftRole)}</div>
                ${s.certLeftSign ? `<img src="${s.certLeftSign}" class="cert-sig-img" />` : `<div class="cert-sig-spacer"></div>`}
                <div style="font-weight:800;text-decoration:underline;">${escapeHtml(s.certLeftName)}</div>
              </div>

              <div class="cert-center-credentials">
                ${photoBlock}
                <div class="cert-qr-box">
                  ${qrSvg}
                  <div style="font-size:calc(0.58rem * var(--cert-scale, 1));color:#059669;font-weight:800;margin-top:2px;">VALIDASI SERTIFIKAT</div>
                </div>
              </div>

              <div class="cert-sig-block">
                <div style="color:#334155;">${escapeHtml(s.certCity)}, ${escapeHtml(s.certDate)}</div>
                <div style="font-weight:700;">${escapeHtml(s.certRightRole)}</div>
                ${s.certRightSign ? `<img src="${s.certRightSign}" class="cert-sig-img" />` : `<div class="cert-sig-spacer"></div>`}
                <div style="font-weight:800;text-decoration:underline;">${escapeHtml(s.certRightName)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- HALAMAN 2: DAFTAR UNIT KOMPETENSI -->
      <div class="cert-fit-stage">
        <div class="certificate-sheet ${sizeClass}" style="${bgStyle}">
          <div class="cert-inner-frame">
            <div class="cert-header-bar">
              <div style="text-align:left;">
                <h3 style="color:#0f4c81;margin:0;font-size:calc(1.1rem * var(--cert-scale, 1));">DAFTAR UNIT KOMPETENSI</h3>
                <div style="font-size:calc(0.76rem * var(--cert-scale, 1));color:#475569;">Nomor Sertifikat: <strong>${escapeHtml(userObj.certNumber || '-')}</strong></div>
              </div>
              <div style="text-align:right;font-size:calc(0.76rem * var(--cert-scale, 1));">
                <strong>${escapeHtml(userObj.fullName)}</strong><br/>
                ${escapeHtml(progTitle)}
              </div>
            </div>

            <div style="margin:auto 0;padding:calc(8px * var(--cert-scale, 1)) 0;">
              <table class="cert-comp-table">
                <thead>
                  <tr>
                    <th style="width:42px;text-align:center;">No</th>
                    <th style="text-align:left;">Unit Kompetensi</th>
                    <th style="width:120px;text-align:center;">Predikat</th>
                  </tr>
                </thead>
                <tbody>
                  ${compsList.map((comp, idx) => `
                    <tr>
                      <td style="text-align:center;">${idx + 1}</td>
                      <td>${escapeHtml(comp)}</td>
                      <td style="text-align:center;font-weight:700;color:#059669;">KOMPETEN</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;">
              <div style="font-size:calc(0.72rem * var(--cert-scale, 1));color:#475569;max-width:58%;">
                Lampiran resmi ini merupakan bagian tidak terpisahkan dari sertifikat utama yang diterbitkan oleh ${escapeHtml(s.companyName)}.
              </div>
              <div class="cert-sig-block" style="text-align:center;">
                <div>${escapeHtml(s.certCity)}, ${escapeHtml(s.certDate)}</div>
                <div style="font-weight:700;">${escapeHtml(s.certLeftRole)}</div>
                ${s.certLeftSign ? `<img src="${s.certLeftSign}" class="cert-sig-img" />` : `<div class="cert-sig-spacer"></div>`}
                <div style="font-weight:800;text-decoration:underline;">${escapeHtml(s.certLeftName)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

let previewCertPaper = null;
let previewCertOrient = null;

function renderCertificateTab() {
  if (!currentUser.certPublished && currentUser.role !== 'admin') {
    return `
      <div class="card-box" style="text-align:center;padding:36px 20px;">
        <h3>Sertifikat Belum Terbit</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);max-width:440px;margin:8px auto 16px;">
          Sertifikat akan tersedia setelah verifikasi akademik selesai.
        </p>
        <span class="badge badge-warning">No. Registrasi: ${escapeHtml(currentUser.certNumber)}</span>
      </div>
    `;
  }

  const activePaper = previewCertPaper || DB.settings.certPaperSize || 'A4';
  const activeOrient = previewCertOrient || DB.settings.certOrientation || 'landscape';

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.08rem;">Sertifikat Kompetensi (${activePaper} ${activeOrient === 'portrait' ? 'Portrait' : 'Landscape'})</h3>
          <div style="font-size:0.75rem;color:var(--text-muted);">Proporsi presisi otomatis sesuai ukuran kertas & orientasi</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <button class="btn btn-outline btn-sm" onclick="toggleCertZoomMode('fit')">Fit Layar</button>
          <button class="btn btn-outline btn-sm" onclick="toggleCertZoomMode('full')">100%</button>
          <select class="form-control" style="width:92px;padding:6px 8px;font-size:0.8rem;" onchange="previewCertPaper=this.value;renderActiveTab(false);">
            <option value="A4" ${activePaper === 'A4' ? 'selected' : ''}>A4</option>
            <option value="A5" ${activePaper === 'A5' ? 'selected' : ''}>A5</option>
            <option value="F4" ${activePaper === 'F4' ? 'selected' : ''}>F4</option>
          </select>
          <select class="form-control" style="width:120px;padding:6px 8px;font-size:0.8rem;" onchange="previewCertOrient=this.value;renderActiveTab(false);">
            <option value="landscape" ${activeOrient === 'landscape' ? 'selected' : ''}>Landscape</option>
            <option value="portrait" ${activeOrient === 'portrait' ? 'selected' : ''}>Portrait</option>
          </select>
          <button class="btn btn-primary btn-sm" onclick="printUserCertificate('${currentUser.id}', '${activePaper}', '${activeOrient}')">Cetak / PDF</button>
        </div>
      </div>
      ${buildCertificateHTML(currentUser, activePaper, activeOrient)}
    </div>
  `;
}

function printUserCertificate(userId, paperOverride = null, orientOverride = null) {
  const target = DB.users.find(u => u.id === userId)
    || (DB.manual_certificates || []).find(m => m.id === userId)
    || currentUser;
  const paper = paperOverride || previewCertPaper || DB.settings.certPaperSize || 'A4';
  const orient = orientOverride || previewCertOrient || DB.settings.certOrientation || 'landscape';
  applyDynamicPrintPageRule(paper, orient);

  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = buildCertificateHTML(target, paper, orient);
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 280);
}
// ==========================================================================
// 14. TAB: ID CARD
// ==========================================================================
function buildIdCardHTML(userObj) {
  const s = DB.settings;
  const trn = DB.trainings.find(t => t.id === userObj.trainingId) || DB.trainings[0];
  const verifyUrl = `${window.location.href.split('?')[0].split('#')[0]}?verify=${encodeURIComponent(userObj.certNumber || userObj.id)}`;
  const qrSvg = generateQRCodeSVG(verifyUrl, 86);

  return `
    <div class="idcard-preview-wrapper">
      <div class="idcard-cr80">
        <div style="background:linear-gradient(135deg,#0f4c81,#0d9488);color:#fff;padding:18px 16px 36px;text-align:center;">
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:4px;">
            ${s.logoUrl ? `<img src="${s.logoUrl}" style="width:30px;height:30px;border-radius:8px;background:#fff;padding:2px;" />` : ''}
            <strong style="font-size:0.95rem;letter-spacing:0.04em;text-transform:uppercase;">${escapeHtml(s.appName)}</strong>
          </div>
          <div style="font-size:0.68rem;opacity:0.9;">KARTU IDENTITAS PESERTA</div>
        </div>

        <div style="margin-top:-32px;text-align:center;padding:0 16px;">
          <img src="${userObj.photoUrl || getDefaultAvatar(userObj.fullName)}" style="width:94px;height:94px;border-radius:50%;object-fit:cover;border:4px solid #ffffff;box-shadow:0 6px 16px rgba(0,0,0,0.2);background:#e2e8f0;" />
          <h4 style="font-size:1rem;margin-top:10px;color:#0f172a;">${escapeHtml(userObj.fullName)}</h4>
          <div style="display:inline-block;background:#e0f2fe;color:#0f4c81;font-size:0.72rem;font-weight:800;padding:3px 12px;border-radius:999px;margin-top:4px;">
            ${escapeHtml(userObj.regNumber || userObj.id)} • ${escapeHtml(userObj.angkatan || 'Peserta')}
          </div>

          <div style="margin-top:14px;font-size:0.75rem;color:#334155;text-align:left;background:#f8fafc;padding:10px 12px;border-radius:12px;border:1px solid #e2e8f0;">
            <div><strong>NIK/NIM:</strong> ${escapeHtml(userObj.nik || '-')}</div>
            <div><strong>Instansi:</strong> ${escapeHtml(userObj.institution || '-')}</div>
            <div><strong>Program:</strong> ${escapeHtml(trn ? trn.title : '-')}</div>
          </div>
        </div>

        <div style="padding:12px 16px;background:#0f172a;color:#fff;text-align:center;font-size:0.68rem;">
          KARTU IDENTITAS RESMI
        </div>
      </div>

      <div class="idcard-cr80" style="padding:20px 18px;text-align:center;">
        <div>
          <div style="font-weight:800;font-size:0.9rem;color:#0f4c81;margin-bottom:6px;">KETENTUAN</div>
          <ol style="text-align:left;font-size:0.72rem;color:#475569;padding-left:16px;line-height:1.55;">
            <li>Kartu ini adalah identitas resmi peserta terdaftar pada ${escapeHtml(s.companyName)}.</li>
            <li>Wajib digunakan selama mengikuti kegiatan pelatihan dan evaluasi.</li>
            <li>Pindai QR Code untuk memvalidasi keaslian keanggotaan.</li>
          </ol>
        </div>

        <div style="margin:10px auto;">
          ${qrSvg}
          <div style="font-size:0.68rem;font-weight:700;color:#059669;margin-top:4px;">${escapeHtml(userObj.certNumber || userObj.regNumber)}</div>
        </div>

        <div>
          <div style="font-size:0.72rem;color:#334155;">${escapeHtml(s.certLeftRole)}</div>
          ${s.certLeftSign ? `<img src="${s.certLeftSign}" style="height:42px;object-fit:contain;margin:4px auto;" />` : `<div style="height:36px;"></div>`}
          <div style="font-size:0.76rem;font-weight:800;text-decoration:underline;">${escapeHtml(s.certLeftName)}</div>
          <div style="font-size:0.64rem;color:#64748b;margin-top:6px;">${escapeHtml(s.address)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderIdCardTab() {
  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px;">
        <h3 style="font-size:1.08rem;">Kartu Identitas Peserta</h3>
        <button class="btn btn-primary" onclick="printUserIdCard('${currentUser.id}')">Cetak ID Card</button>
      </div>
      ${buildIdCardHTML(currentUser)}
    </div>
  `;
}

function printUserIdCard(userId) {
  const target = DB.users.find(u => u.id === userId) || currentUser;
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = `<div style="padding:20px;">${buildIdCardHTML(target)}</div>`;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

// ==========================================================================
// 15. TAB: PELATIHAN & EVALUASI
// ==========================================================================
function getUserTrainingState(u) {
  if (!u) return { status: 'none', targetId: '' };
  if (u.role === 'admin') return { status: 'approved', targetId: u.trainingId || '' };

  const note = String(u.paymentNote || '');
  const reqMatch = note.match(/REQ_TRN:([^|\s]+)/);
  const reqFromNote = reqMatch ? reqMatch[1] : '';

  if (u.trainingStatus === 'pending' || u.paymentStatus === 'Menunggu Persetujuan Admin' || reqFromNote) {
    return {
      status: 'pending',
      targetId: u.pendingTrainingId || reqFromNote || u.trainingId || ''
    };
  }
  if (u.trainingStatus === 'rejected' || u.paymentStatus === 'Pengajuan Ditolak') {
    return {
      status: 'rejected',
      targetId: u.pendingTrainingId || u.trainingId || ''
    };
  }
  if (u.trainingStatus === 'approved' || u.trainingId) {
    return {
      status: 'approved',
      targetId: u.trainingId || ''
    };
  }
  return { status: 'none', targetId: '' };
}

function renderTrainingsTab() {
  const { status: trnStatus, targetId: activeOrPendingId } = getUserTrainingState(currentUser);

  return `
    <div class="card-box" style="max-width:100%;overflow:hidden;">
      <div style="margin-bottom:14px;">
        <h3 style="font-size:1.08rem;">Program Pelatihan</h3>
        <div style="font-size:0.76rem;color:var(--text-muted);">Setiap pemilihan program pelatihan memerlukan verifikasi dan persetujuan Admin</div>
      </div>
      
      <div style="display:grid;grid-template-columns:minmax(0, 1fr);gap:16px;width:100%;">
        ${(DB.trainings || []).map(t => {
          const isApprovedForThis = trnStatus === 'approved' && currentUser.trainingId === t.id;
          const isPendingForThis = trnStatus === 'pending' && activeOrPendingId === t.id;
          const isRejectedForThis = trnStatus === 'rejected' && activeOrPendingId === t.id;

          return `
            <div style="min-width:0;max-width:100%;box-sizing:border-box;background:var(--bg-card-subtle);border:1.5px solid ${isApprovedForThis ? 'var(--success)' : isPendingForThis ? 'var(--warning)' : 'var(--border-subtle)'};border-radius:18px;padding:15px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
                <div style="min-width:0;flex:1 1 200px;">
                  <h4 style="font-size:1.02rem;color:var(--primary);word-break:break-word;overflow-wrap:anywhere;">${escapeHtml(t.title)}</h4>
                  <div style="font-size:0.78rem;color:var(--text-muted);word-break:break-word;">${escapeHtml(t.schedule || '-')}</div>
                </div>
                <div style="text-align:left;">
                  <div style="font-size:1.05rem;font-weight:800;color:var(--accent);">Rp ${formatRupiah(t.price)}</div>
                  ${isApprovedForThis ? `<span class="badge badge-success">✓ Disetujui Admin (${escapeHtml(currentUser.paymentStatus || 'Aktif')})</span>` : ''}
                  ${isPendingForThis ? `<span class="badge badge-warning">⏳ Menunggu Persetujuan Admin</span>` : ''}
                  ${isRejectedForThis ? `<span class="badge badge-danger">✕ Ditolak Admin</span>` : ''}
                </div>
              </div>

              <p style="font-size:0.85rem;line-height:1.55;margin-bottom:12px;white-space:normal;word-break:break-word;overflow-wrap:anywhere;">${escapeHtml(t.description)}</p>

              <div style="max-width:100%;box-sizing:border-box;overflow-x:auto;background:var(--bg-surface-solid);padding:12px;border-radius:12px;margin-bottom:14px;">
                <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">Unit Kompetensi:</div>
                <ul style="margin:0;padding-left:18px;font-size:0.8rem;line-height:1.55;color:var(--text-muted);white-space:normal;word-break:break-word;overflow-wrap:anywhere;">
                  ${(t.competencies || []).map(c => `<li style="margin-bottom:4px;white-space:normal;word-break:break-word;overflow-wrap:anywhere;">${escapeHtml(c)}</li>`).join('')}
                </ul>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${(!isApprovedForThis && !isPendingForThis) ? `<button class="btn btn-primary btn-sm" style="flex:1 1 auto;white-space:normal;" onclick="enrollTraining('${t.id}')">Ajukan Pemilihan Pelatihan</button>` : ''}
                <a class="btn btn-success btn-sm" style="flex:1 1 auto;white-space:normal;text-align:center;" target="_blank" href="https://api.whatsapp.com/send?phone=${DB.settings.phoneWA}&text=${encodeURIComponent('Halo Admin ' + DB.settings.appName + ', saya ' + currentUser.fullName + ' (' + currentUser.regNumber + ') memohon persetujuan pelatihan: ' + t.title)}">Konfirmasi Persetujuan ke WA Admin</a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function enrollTraining(trainingId) {
  const trn = (DB.trainings || []).find(t => t.id === trainingId);
  if (!confirm(`Ajukan pemilihan program "${trn ? trn.title : 'Pelatihan'}"? Pilihan aktif setelah disetujui Admin.`)) return;

  currentUser.pendingTrainingId = trainingId;
  currentUser.trainingStatus = 'pending';
  currentUser.paymentStatus = 'Menunggu Persetujuan Admin';
  const cleanNote = String(currentUser.paymentNote || '').replace(/\|?REQ_TRN:[^|\s]+/g, '').replace(/^\|/, '');
  currentUser.paymentNote = cleanNote ? `${cleanNote}|REQ_TRN:${trainingId}` : `REQ_TRN:${trainingId}`;

  const idx = DB.users.findIndex(u => u.id === currentUser.id);
  if (idx > -1) {
    DB.users[idx] = { ...currentUser };
  } else {
    DB.users.push({ ...currentUser });
  }
  saveSession(currentUser);
  syncCollection('users');
  renderActiveTab(false);
  showMicroToast('Pengajuan Dikirim', 'Pilihan pelatihan Anda menunggu persetujuan Admin.');
}

function renderExamTab() {
  const { status: trnStatus } = getUserTrainingState(currentUser);
  if (currentUser.role !== 'admin' && trnStatus !== 'approved') {
    return `
      <div class="card-box" style="text-align:center;padding:34px 20px;">
        <h3>Evaluasi Kompetensi Belum Tersedia</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);max-width:440px;margin:8px auto 16px;">
          Pilihan program pelatihan Anda masih menunggu persetujuan Admin. Evaluasi otomatis terbuka setelah pelatihan disetujui.
        </p>
        <button class="btn btn-primary btn-sm" onclick="switchTab('trainings')">Lihat Status Pelatihan</button>
      </div>
    `;
  }

  const trn = DB.trainings.find(t => t.id === currentUser.trainingId) || DB.trainings[0];
 const questions = (DB.exams || []).filter(q =>
  q.trainingId === (trn ? trn.id : '') &&
  (window.hauraCanAccessExam ? window.hauraCanAccessExam(q, currentUser) : true)
);

  const myResults = (DB.exam_results || []).filter(r => r.userId === currentUser.id);

  return `
    <div class="card-box">
      <h3 style="font-size:1.08rem;margin-bottom:4px;">Evaluasi Kompetensi</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">${trn ? escapeHtml(trn.title) : '-'}</p>

      ${myResults.length > 0 ? `
        <div style="background:rgba(5,150,105,0.1);border:1px solid #059669;padding:12px;border-radius:12px;margin-bottom:16px;">
          <strong>Riwayat Nilai:</strong>
          ${myResults.map(r => `<div style="font-size:0.85rem;margin-top:4px;">• ${escapeHtml(r.trainingTitle)}: <strong>${r.score}%</strong> (${r.correct}/${r.total}) — ${r.date}</div>`).join('')}
        </div>
      ` : ''}

      ${questions.length === 0 ? `<p style="font-size:0.86rem;color:var(--text-muted);">Belum ada soal evaluasi.</p>` :
        `<form onsubmit="submitExamAnswers(event, '${trn.id}')">
          ${questions.map((q, idx) => `
            <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;margin-bottom:12px;border:1px solid var(--border-subtle);">
              <div style="font-weight:700;font-size:0.9rem;margin-bottom:8px;">${idx + 1}. ${escapeHtml(q.question)}</div>
              ${q.options.map((opt, oIdx) => `
                <label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;cursor:pointer;font-size:0.86rem;">
                  <input type="radio" name="ans_${q.id}" value="${oIdx}" required />
                  <span>${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
          `).join('')}
          <button type="submit" class="btn btn-primary">Kirim Jawaban</button>
        </form>`
      }
    </div>
  `;
}

function submitExamAnswers(e, trainingId) {
  e.preventDefault();
  const trn = DB.trainings.find(t => t.id === trainingId);
  const questions = (DB.exams || []).filter(q =>
  q.trainingId === trainingId &&
  (window.hauraCanAccessExam ? window.hauraCanAccessExam(q, currentUser) : true)
);

   let correct = 0;
  questions.forEach(q => {
    const picked = document.querySelector(`input[name="ans_${q.id}"]:checked`);
    if (picked && Number(picked.value) === Number(q.answerIndex)) {
      correct++;
    }
  });
  const score = Math.round((correct / questions.length) * 100);
  DB.exam_results.push({
    id: 'res-' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.fullName,
    trainingId,
    trainingTitle: trn ? trn.title : 'Evaluasi',
    correct,
    total: questions.length,
    score,
    date: new Date().toLocaleDateString('id-ID')
  });
  syncCollection('exam_results');
  renderActiveTab(false);
}

// ==========================================================================
// 16. TAB: TELENURSING DENGAN REKOMENDASI AI GOOGLE OTOMATIS (ITEM 4)
// ==========================================================================
let anamnesisSelectedSystem = 'ALL';
let anamnesisSearchQuery = '';
let selectedSymptomIds = new Set();

function toggleAnamnesisSymptom(symId) {
  if (selectedSymptomIds.has(symId)) {
    selectedSymptomIds.delete(symId);
  } else {
    selectedSymptomIds.add(symId);
  }
  applySelectedSymptomsToTelenursingForm();
}

function applySelectedSymptomsToTelenursingForm() {
  const db = window.HAURA_ANAMNESIS_DB;
  if (!db || !Array.isArray(db.symptoms)) return;
  const chosen = db.symptoms.filter(s => selectedSymptomIds.has(s.id));
  const dsList = chosen.filter(s => (s.type || '').includes('Subjektif')).map(s => '- ' + s.text);
  const doList = chosen.filter(s => !(s.type || '').includes('Subjektif')).map(s => '- ' + s.text);

  const fmtEl = document.getElementById('tele-format-select');
  const fmt = fmtEl ? fmtEl.value : 'SBAR';
  if (fmt === 'SBAR') {
    const sEl = document.getElementById('sbar-s');
    const aEl = document.getElementById('sbar-a');
    if (sEl && dsList.length > 0) sEl.value = dsList.join('\n');
    if (aEl && doList.length > 0) aEl.value = doList.join('\n');
  } else {
    const sEl = document.getElementById('soap-s');
    const oEl = document.getElementById('soap-o');
    if (sEl && dsList.length > 0) sEl.value = dsList.join('\n');
    if (oEl && doList.length > 0) oEl.value = doList.join('\n');
  }
}

function buildBuiltInClinicalAIAdvice(patient, fmt, details) {
  const db = window.HAURA_ANAMNESIS_DB;
  const rawText = `${patient} ${details}`.toLowerCase();

  if (db && Array.isArray(db.nursingDiagnoses) && Array.isArray(db.medicalDiagnoses)) {
    const chosenSyms = (db.symptoms || []).filter(s => selectedSymptomIds.has(s.id));
    const tagBag = new Set();
    chosenSyms.forEach(s => (s.tags || []).forEach(tg => tagBag.add(tg.toLowerCase())));

    const scoreMatch = (keywords = []) => {
      let score = 0;
      keywords.forEach(kw => {
        const k = kw.toLowerCase();
        if (rawText.includes(k)) score += 2;
        if (tagBag.has(k)) score += 3;
      });
      return score;
    };

    const matchedNursing = db.nursingDiagnoses
      .map(nd => ({ nd, score: scoreMatch(nd.keywords) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const matchedMedical = db.medicalDiagnoses
      .map(md => ({ md, score: scoreMatch(md.keywords) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    if (matchedNursing.length > 0 || matchedMedical.length > 0) {
      const blocks = [`🤖 ANALISIS CLINICAL KNOWLEDGE ENGINE (${fmt}) — STANDAR SDKI / SLKI / SIKI & ICD-10:`];

      if (matchedMedical.length > 0) {
        blocks.push('\n📌 KEMUNGKINAN DIAGNOSA MEDIS TERKAIT (ICD-10):');
        matchedMedical.forEach(({ md }) => {
          blocks.push(`• [${md.code}] ${md.name} (${md.category})\n  Kolaborasi Medis: ${md.collaboration}`);
        });
      }

      if (matchedNursing.length > 0) {
        blocks.push('\n🩺 PRIORITAS DIAGNOSIS KEPERAWATAN (SDKI), LUARAN (SLKI) & INTERVENSI (SIKI):');
        matchedNursing.forEach(({ nd }, idx) => {
          const slkiList = (nd.slki && nd.slki.criteria) ? nd.slki.criteria.slice(0, 3).join('; ') : '-';
          const obs = (nd.siki && nd.siki.observasi) ? nd.siki.observasi.slice(0, 2).join('; ') : '-';
          const ter = (nd.siki && nd.siki.terapeutik) ? nd.siki.terapeutik.slice(0, 2).join('; ') : '-';
          const edu = (nd.siki && nd.siki.edukasi) ? nd.siki.edukasi.slice(0, 1).join('; ') : '-';
          const kol = (nd.siki && nd.siki.kolaborasi) ? nd.siki.kolaborasi.slice(0, 1).join('; ') : '-';
          blocks.push(
            `${idx + 1}. [${nd.sdkiCode}] ${nd.name} (${nd.category})\n` +
            `   • Luaran (${nd.slki.code} - ${nd.slki.title}): ${slkiList}\n` +
            `   • Intervensi (${nd.siki.code} - ${nd.siki.title}):\n` +
            `     - Observasi: ${obs}\n` +
            `     - Terapeutik: ${ter}\n` +
            `     - Edukasi: ${edu}\n` +
            `     - Kolaborasi: ${kol}`
          );
        });
      }

      blocks.push('\n⚠️ TANDA BAHAYA (RED FLAGS): Segera rujuk / lapor DPJP bila terjadi penurunan kesadaran (GCS turun), TD sistolik < 90 mmHg, SpO2 < 92%, atau perdarahan aktif.');
      return blocks.join('\n');
    }
  }

  return [
    `🤖 ANALISIS ASISTEN KLINIS AI (${fmt}) — MENUNGGU VALIDASI NERS SPESIALIS:`,
    `1. Fokus Masalah Keperawatan (SDKI): Kebutuhan Pemantauan Klinis Keperawatan Komprehensif.`,
    `2. Rekomendasi Intervensi Awal (SIKI):\n   • Lakukan pengkajian tanda-tanda vital (TD, Nadi, RR, Suhu, SpO2) dan GCS secara berkala.\n   • Pastikan kepatenan jalan napas, oksigenasi adekuat, dan akses vaskular berfungsi baik.`,
    `3. Tanda Bahaya (Red Flags): Penurunan kesadaran mendadak, TD sistolik < 90 mmHg, atau SpO2 < 92%.`
  ].join('\n');
}

async function generateGoogleAITelenursingAdvice(consultObj) {
  const apiKey = (DB.settings.geminiApiKey || GEMINI_API_KEY_CFG || '').trim();
  const fallbackText = buildBuiltInClinicalAIAdvice(consultObj.patient, consultObj.format, consultObj.details);

  if (!apiKey) {
    return fallbackText;
  }

  try {
    const prompt = `Anda adalah Asisten AI Klinis Keperawatan Google untuk layanan Telenursing Haura Institute.
Analisis laporan kasus keperawatan format ${consultObj.format} berikut dan berikan rekomendasi klinis singkat, terstruktur, dan berbasis bukti (SDKI/SLKI/SIKI) dalam Bahasa Indonesia sambil menunggu jawaban langsung dari Ners Spesialis/Admin:

Identitas/Diagnosa Pasien: ${consultObj.patient}
Data Laporan (${consultObj.format}):
${consultObj.details}

Format jawaban:
1. Prioritas Triase & Diagnosis Keperawatan (SDKI)
2. Tindakan Keperawatan Mandiri & Kolaboratif Segera (SIKI)
3. Parameter Monitoring & Tanda Bahaya (Red Flags)`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    const json = await res.json();
    const aiText = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts
      ? json.candidates[0].content.parts.map(p => p.text).join('\n').trim()
      : '';

    if (aiText) {
      return `✨ REKOMENDASI GOOGLE GEMINI AI (OTOMATIS):
${aiText}`;
    }
  } catch (e) {}

  return fallbackText;
}

function renderTelenursingTab() {
  const s = DB.settings;
  const hasAccess = currentUser.role === 'admin' || currentUser.telenursingActive === true;

  if (!hasAccess) {
    const waMsg = encodeURIComponent(`Halo Admin ${s.appName}, saya ${currentUser.fullName} (${currentUser.regNumber}) ingin aktivasi layanan Telenursing (Rp ${formatRupiah(s.telenursingFee)}).`);
    return `
      <div class="card-box" style="text-align:center;padding:32px 20px;">
        <span class="badge badge-info" style="margin-bottom:8px;">ENTERPRISE</span>
        <h3 style="font-size:1.2rem;margin-bottom:8px;">Konsultasi Klinis Telenursing AI</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);max-width:480px;margin:0 auto 16px;">
          Konsultasi kasus klinis terstruktur berbasis standar SOAP & SBAR dilengkapi analisis otomatis Google AI & Ners Spesialis.
        </p>
        <div style="font-size:1.2rem;font-weight:800;color:var(--primary);margin-bottom:16px;">
          Biaya Aktivasi: Rp ${formatRupiah(s.telenursingFee)}
        </div>
        <a class="btn btn-success" target="_blank" href="https://api.whatsapp.com/send?phone=${s.telenursingWA}&text=${waMsg}">
          Aktivasi Layanan
        </a>
      </div>
    `;
  }

  const myConsults = (DB.consultations || []).filter(c => c.userId === currentUser.id || currentUser.role === 'admin');
  const anamDB = window.HAURA_ANAMNESIS_DB || { symptoms: [] };
  const systemsList = [...new Set((anamDB.symptoms || []).map(s => s.system))];
  const filteredSymptoms = (anamDB.symptoms || [])
    .filter(s => anamnesisSelectedSystem === 'ALL' || s.system === anamnesisSelectedSystem)
    .filter(s => !anamnesisSearchQuery || s.text.toLowerCase().includes(anamnesisSearchQuery.toLowerCase()))
    .slice(0, 45);

  return `
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.08rem;">Konsultasi Telenursing + Google AI</h3>
          <div style="font-size:0.75rem;color:var(--text-muted);">Rekomendasi klinis AI muncul otomatis saat mengirim laporan sambil menunggu jawaban Admin</div>
        </div>
        <span class="badge badge-success">AI & Ners Aktif</span>
      </div>

      <div class="form-group">
        <label class="form-label">Format Dokumentasi</label>
        <select id="tele-format-select" class="form-control" onchange="toggleTelenursingFields()">
          <option value="SBAR">SBAR (Situation, Background, Assessment, Recommendation)</option>
          <option value="SOAP">SOAP (Subjective, Objective, Assessment, Plan)</option>
        </select>
      </div>

      <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:14px;padding:12px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
          <strong style="font-size:0.86rem;color:var(--primary);">📋 Pengkajian Anamnesis Terstruktur (1.194 Gejala DS/DO)</strong>
          <span class="badge badge-info">${selectedSymptomIds.size} Gejala Dipilih</span>
        </div>
        <div class="grid-2" style="margin-bottom:8px;">
          <select class="form-control" style="padding:7px 10px;font-size:0.8rem;" onchange="anamnesisSelectedSystem=this.value;renderActiveTab(false);">
            <option value="ALL" ${anamnesisSelectedSystem === 'ALL' ? 'selected' : ''}>Semua Sistem Organ (14 Sistem)</option>
            ${systemsList.map(sys => `<option value="${escapeHtml(sys)}" ${anamnesisSelectedSystem === sys ? 'selected' : ''}>${escapeHtml(sys)}</option>`).join('')}
          </select>
          <input type="text" class="form-control" style="padding:7px 10px;font-size:0.8rem;" value="${escapeHtml(anamnesisSearchQuery)}" placeholder="Cari tanda & gejala (mis. sesak, luka, demam)..." oninput="anamnesisSearchQuery=this.value;renderActiveTab(false);" />
        </div>
        <div class="anamnesis-chip-list">
          ${filteredSymptoms.map(sym => `
            <label class="anamnesis-symptom-item">
              <input type="checkbox" ${selectedSymptomIds.has(sym.id) ? 'checked' : ''} onchange="toggleAnamnesisSymptom('${sym.id}')" />
              <span><strong>[${escapeHtml(sym.type)}]</strong> ${escapeHtml(sym.text)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <form onsubmit="submitTelenursingConsult(event)">
        <div class="form-group">
          <label class="form-label">Identitas Pasien / Diagnosa</label>
          <input type="text" id="tele-patient" class="form-control" required placeholder="Contoh: Tn. A, 54 Tahun, Post-Op Laparotomi / Luka Ulkus DM" />
        </div>

        <div id="tele-fields-sbar">
          <div class="form-group"><label class="form-label">S — Situation (Keluhan & Kondisi Saat Ini)</label><textarea id="sbar-s" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">B — Background (Riwayat Penyakit & Tindakan)</label><textarea id="sbar-b" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">A — Assessment (TTV, Pemeriksaan Fisik & Luka)</label><textarea id="sbar-a" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">R — Recommendation (Usulan Tindakan / Pertanyaan)</label><textarea id="sbar-r" class="form-control" rows="2"></textarea></div>
        </div>

        <div id="tele-fields-soap" class="hidden">
          <div class="form-group"><label class="form-label">S — Subjective</label><textarea id="soap-s" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">O — Objective</label><textarea id="soap-o" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">A — Assessment</label><textarea id="soap-a" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">P — Plan</label><textarea id="soap-p" class="form-control" rows="2"></textarea></div>
        </div>

        <button type="submit" class="btn btn-primary">Kirim & Analisis AI Otomatis</button>
      </form>
    </div>

    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:10px;">Riwayat Konsultasi & Rekomendasi AI</h3>
      ${myConsults.length === 0 ? `<p style="font-size:0.83rem;color:var(--text-muted);">Belum ada riwayat.</p>` :
        myConsults.map(c => `
          <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;margin-bottom:12px;border:1px solid var(--border-subtle);">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <strong>[${escapeHtml(c.format)}] ${escapeHtml(c.patient)}</strong>
              <span style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(c.userName || '')} • ${escapeHtml(c.date)}</span>
            </div>
            <div style="font-size:0.83rem;white-space:pre-line;margin-bottom:10px;">${escapeHtml(c.details)}</div>

            <!-- Rekomendasi AI Google Otomatis -->
            <div style="background:rgba(15,76,129,0.08);border-left:4px solid var(--primary);padding:10px 12px;border-radius:10px;font-size:0.82rem;white-space:pre-line;margin-bottom:8px;">
              ${escapeHtml(c.autoReply || 'Memproses analisis AI...')}
            </div>

            <!-- Jawaban Manual Admin / Ners Spesialis -->
            ${c.adminReply ? `
              <div style="background:rgba(5,150,105,0.12);border-left:4px solid var(--success);padding:10px 12px;border-radius:10px;font-size:0.82rem;white-space:pre-line;">
                <strong>✅ Jawaban Resmi Ners Spesialis / Admin:</strong><br/>${escapeHtml(c.adminReply)}
              </div>
            ` : `
              <div style="font-size:0.75rem;color:var(--warning);font-weight:700;">⏳ Menunggu jawaban langsung dari Admin / Ners Spesialis...</div>
            `}

            ${currentUser.role === 'admin' ? `
              <div style="margin-top:10px;display:flex;gap:6px;">
                <input type="text" id="admin-tele-reply-${c.id}" class="form-control" style="padding:6px 10px;font-size:0.8rem;" placeholder="Tulis jawaban resmi Ners Spesialis..." value="${escapeHtml(c.adminReply || '')}" />
                <button class="btn btn-success btn-sm" onclick="saveAdminTelenursingReply('${c.id}')">Balas</button>
              </div>
            ` : ''}
          </div>
        `).join('')
      }
    </div>
  `;
}

function toggleTelenursingFields() {
  const fmt = document.getElementById('tele-format-select').value;
  document.getElementById('tele-fields-sbar').classList.toggle('hidden', fmt !== 'SBAR');
  document.getElementById('tele-fields-soap').classList.toggle('hidden', fmt !== 'SOAP');
}

async function submitTelenursingConsult(e) {
  e.preventDefault();
  const fmt = document.getElementById('tele-format-select').value;
  const patient = document.getElementById('tele-patient').value.trim();
  let details = '';
  if (fmt === 'SBAR') {
    details = `S: ${document.getElementById('sbar-s').value}
B: ${document.getElementById('sbar-b').value}
A: ${document.getElementById('sbar-a').value}
R: ${document.getElementById('sbar-r').value}`;
  } else {
    details = `S: ${document.getElementById('soap-s').value}
O: ${document.getElementById('soap-o').value}
A: ${document.getElementById('soap-a').value}
P: ${document.getElementById('soap-p').value}`;
  }

  // Segera tampilkan analisis klinis instan sambil memanggil Google Gemini API jika key tersedia
  const instantAI = buildBuiltInClinicalAIAdvice(patient, fmt, details);
  const newConsult = {
    id: 'tel-' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.fullName,
    format: fmt,
    patient,
    details,
    autoReply: instantAI,
    adminReply: '',
    date: new Date().toLocaleString('id-ID')
  };
  DB.consultations.unshift(newConsult);
  syncCollection('consultations');
  renderActiveTab(false);
  showMicroToast('Telenursing AI', 'Rekomendasi klinis AI otomatis telah dibuat.');

  // Tingkatkan dengan Google Gemini API secara asynchronous jika API key dikonfigurasi
  const enhancedAI = await generateGoogleAITelenursingAdvice(newConsult);
  if (enhancedAI && enhancedAI !== instantAI) {
    newConsult.autoReply = enhancedAI;
    syncCollection('consultations');
    if (currentTab === 'telenursing') renderActiveTab(false);
  }
}

function saveAdminTelenursingReply(consultId) {
  const c = (DB.consultations || []).find(x => x.id === consultId);
  const inp = document.getElementById('admin-tele-reply-' + consultId);
  if (!c || !inp) return;
  c.adminReply = inp.value.trim();
  syncCollection('consultations');
  renderActiveTab(false);
  showMicroToast('Terkirim', 'Jawaban Ners Spesialis disimpan.');
}

// ==========================================================================
// 17. TAB: PRAKTIK MANDIRI
// ==========================================================================
function renderFutureTab() {
  const s = DB.settings;
  const myRecords = (DB.future_invest || []).filter(f => f.userId === currentUser.id);
  const totalSaved = myRecords.filter(r => r.status === 'Terverifikasi').reduce((sum, r) => sum + Number(r.amount || 0), 0);

  return `
    <div class="card-box">
      <span class="badge badge-info" style="margin-bottom:8px;">PROGRAM ALUMNI</span>
      <h3 style="font-size:1.12rem;margin-bottom:6px;">Perencanaan Praktik Mandiri Perawat</h3>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px;">
        ${escapeHtml(s.futureBenefits)}
      </p>

      <div class="grid-3" style="margin-bottom:16px;">
        <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;border:1px solid var(--border-subtle);">
          <div style="font-size:0.75rem;color:var(--text-muted);">Biaya Pendaftaran</div>
          <div style="font-size:1.15rem;font-weight:800;color:var(--primary);">Rp ${formatRupiah(s.futureRegFee)}</div>
        </div>
        <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;border:1px solid var(--border-subtle);">
          <div style="font-size:0.75rem;color:var(--text-muted);">Skema Iuran</div>
          <div style="font-size:0.84rem;font-weight:700;">Harian: Rp ${formatRupiah(s.futureDailyFee)} | Mingguan: Rp ${formatRupiah(s.futureWeeklyFee)} | Bulanan: Rp ${formatRupiah(s.futureMonthlyFee)}</div>
        </div>
        <div style="background:rgba(5,150,105,0.1);padding:14px;border-radius:14px;border:1px solid #059669;">
          <div style="font-size:0.75rem;color:#059669;font-weight:700;">Saldo Terverifikasi</div>
          <div style="font-size:1.2rem;font-weight:800;color:#059669;">Rp ${formatRupiah(totalSaved)}</div>
        </div>
      </div>

      <div style="background:var(--primary-soft);padding:12px 14px;border-radius:12px;font-size:0.84rem;margin-bottom:16px;">
        <strong>Rekening Resmi:</strong><br/>${escapeHtml(s.futureBillingAccount)}
      </div>

      <form onsubmit="submitFutureDeposit(event)" class="grid-3" style="align-items:end;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Skema Setoran</label>
          <select id="fut-freq" class="form-control">
            <option value="Pendaftaran Awal">Pendaftaran Awal (Rp ${formatRupiah(s.futureRegFee)})</option>
            <option value="Iuran Harian">Iuran Harian (Rp ${formatRupiah(s.futureDailyFee)})</option>
            <option value="Iuran Mingguan">Iuran Mingguan (Rp ${formatRupiah(s.futureWeeklyFee)})</option>
            <option value="Iuran Bulanan">Iuran Bulanan (Rp ${formatRupiah(s.futureMonthlyFee)})</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Nominal (Rp)</label>
          <input type="number" id="fut-amount" class="form-control" required value="${s.futureMonthlyFee}" />
        </div>
        <button type="submit" class="btn btn-primary">Konfirmasi Setoran</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Riwayat Setoran</h4>
      ${myRecords.length === 0 ? `<p style="font-size:0.83rem;color:var(--text-muted);">Belum ada riwayat.</p>` :
        `<div class="table-responsive"><table class="data-table">
          <thead><tr><th>Tanggal</th><th>Skema</th><th>Nominal</th><th>Status</th></tr></thead>
          <tbody>
            ${myRecords.map(r => `
              <tr>
                <td>${r.date}</td>
                <td>${escapeHtml(r.frequency)}</td>
                <td>Rp ${formatRupiah(r.amount)}</td>
                <td><span class="badge ${r.status === 'Terverifikasi' ? 'badge-success' : 'badge-warning'}">${r.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table></div>`
      }
    </div>
  `;
}

function submitFutureDeposit(e) {
  e.preventDefault();
  const freq = document.getElementById('fut-freq').value;
  const amount = Number(document.getElementById('fut-amount').value || 0);
  DB.future_invest.unshift({
    id: 'inv-' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.fullName,
    frequency: freq,
    amount,
    date: new Date().toLocaleDateString('id-ID'),
    status: currentUser.role === 'admin' ? 'Terverifikasi' : 'Menunggu Verifikasi'
  });
  syncCollection('future_invest');
  renderActiveTab(false);
}

// ==========================================================================
// 18. TAB: KONFERENSI VIDEO NATIVE WEBRTC TANPA PIHAK KETIGA (ITEMS 3 & 10)
// ==========================================================================
let nativeMeetState = {
  activeRoomId: null,
  activeRoomTitle: '',
  localStream: null,
  screenStream: null,
  peers: {}, // peerId -> { pc, name, stream }
  micEnabled: true,
  camEnabled: true,
  broadcastChan: null,
  pollTimer: null,
  processedSignalIds: new Set(),
  roomChats: []
};

function canUserAccessMeeting(meetObj, user) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  const type = meetObj.accessType || 'all';
  if (type === 'all') return true;
  if (type === 'batch') return (user.angkatan || '').toLowerCase() === (meetObj.accessBatch || '').toLowerCase();
  if (type === 'training') return user.trainingId === meetObj.accessTrainingId;
  if (type === 'users') return Array.isArray(meetObj.accessUserIds) && meetObj.accessUserIds.includes(user.id);
  return true;
}

function describeAccessRule(obj) {
  const t = obj.accessType || 'all';
  if (t === 'all') return 'Semua Peserta';
  if (t === 'batch') return `Angkatan: ${obj.accessBatch || '-'}`;
  if (t === 'training') {
    const trn = DB.trainings.find(x => x.id === obj.accessTrainingId);
    return `Pelatihan: ${trn ? trn.title : '-'}`;
  }
  if (t === 'users') return `Peserta Khusus (${(obj.accessUserIds || []).length} orang)`;
  return 'Semua Peserta';
}

function renderMeetingTab() {
  const isAdmin = currentUser.role === 'admin';
  const visibleMeetings = (DB.meetings || []).filter(m => canUserAccessMeeting(m, currentUser));

  if (nativeMeetState.activeRoomId) {
    return renderActiveNativeMeetRoom();
  }

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.1rem;">Ruang Meet Internal (Tanpa Aplikasi Pihak Ketiga)</h3>
          <div style="font-size:0.76rem;color:var(--text-muted);">Video conference WebRTC langsung di dalam portal dengan kontrol akses peserta</div>
        </div>
        ${isAdmin ? `
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="joinNativeMeetRoom('instant-room', 'Ruang Diskusi Cepat Admin')">⚡ Ruang Instan</button>
            <button class="btn btn-primary btn-sm" onclick="openScheduleMeetModal()">+ Jadwalkan Meet</button>
          </div>
        ` : ''}
      </div>

      ${visibleMeetings.length === 0 ? `<p style="font-size:0.85rem;color:var(--text-muted);">Belum ada jadwal konferensi video yang ditujukan untuk Anda.</p>` :
        `<div style="display:grid;gap:12px;">
          ${visibleMeetings.map(m => `
            <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:16px;padding:15px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
                <div>
                  <span class="badge ${m.status === 'Berlangsung' ? 'badge-success' : 'badge-info'}" style="margin-bottom:4px;">${escapeHtml(m.status || 'Terjadwal')}</span>
                  <h4 style="font-size:1rem;color:var(--primary);">${escapeHtml(m.title)}</h4>
                </div>
                <div style="text-align:right;font-size:0.78rem;font-weight:700;">
                  📅 ${escapeHtml(m.date)}<br/>⏰ ${escapeHtml(m.startTime)} – ${escapeHtml(m.endTime)} WITA
                </div>
              </div>
              <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">${escapeHtml(m.description || '')}</p>
              <div style="font-size:0.74rem;color:var(--accent);font-weight:700;margin-bottom:10px;">
                👥 Akses Peserta: ${escapeHtml(describeAccessRule(m))}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <button class="btn btn-primary btn-sm" onclick="joinNativeMeetRoom('${m.id}', '${escapeHtml(m.title)}')">🎥 Gabung Sekarang</button>
                ${isAdmin ? `
                  <select class="form-control" style="max-width:150px;padding:4px 8px;font-size:0.75rem;" onchange="updateMeetScheduleStatus('${m.id}', this.value)">
                    <option value="Terjadwal" ${m.status === 'Terjadwal' ? 'selected' : ''}>Terjadwal</option>
                    <option value="Berlangsung" ${m.status === 'Berlangsung' ? 'selected' : ''}>Berlangsung</option>
                    <option value="Selesai" ${m.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                  </select>
                  <button class="btn btn-danger btn-sm" onclick="deleteMeetSchedule('${m.id}')">Hapus</button>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>`
      }
    </div>
  `;
}

let tempMeetSelectedUserIds = [];

function openScheduleMeetModal() {
  tempMeetSelectedUserIds = [];
  const batches = [...new Set(DB.users.map(u => u.angkatan || 'Umum'))];
  const trainingOpts = DB.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('');
  const batchOpts = batches.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');
  const participants = DB.users.filter(u => u.role !== 'admin');

  showModal(`
    <h3 style="margin-bottom:12px;">Jadwalkan Konferensi Video (Native Meet)</h3>
    <form onsubmit="saveNewMeetSchedule(event)">
      <div class="form-group">
        <label class="form-label">Judul Sesi / Kelas</label>
        <input type="text" id="mt-title" class="form-control" required placeholder="Contoh: Bimtek Pemasangan Infus & Evaluasi" />
      </div>
      <div class="grid-3">
        <div class="form-group"><label class="form-label">Tanggal</label><input type="date" id="mt-date" class="form-control" required value="${new Date().toISOString().slice(0, 10)}" /></div>
        <div class="form-group"><label class="form-label">Waktu Mulai</label><input type="time" id="mt-start" class="form-control" required value="19:30" /></div>
        <div class="form-group"><label class="form-label">Waktu Selesai</label><input type="time" id="mt-end" class="form-control" required value="21:00" /></div>
      </div>

      <!-- Pengaturan Siapa Saja yang Bisa Gabung Menggunakan Dropdown Ringkas -->
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Izin Akses Peserta (Dropdown)</label>
          <select id="mt-access-type" class="form-control" onchange="toggleMeetAccessDropdowns()">
            <option value="all">Semua Peserta</option>
            <option value="batch">Per Angkatan</option>
            <option value="training">Per Program Pelatihan</option>
            <option value="users">Pilih Peserta Tertentu</option>
          </select>
        </div>

        <div class="form-group" id="mt-sub-batch" style="display:none;">
          <label class="form-label">Pilih Angkatan</label>
          <select id="mt-batch-val" class="form-control">${batchOpts}</select>
        </div>

        <div class="form-group" id="mt-sub-training" style="display:none;">
          <label class="form-label">Pilih Program Pelatihan</label>
          <select id="mt-training-val" class="form-control">${trainingOpts}</select>
        </div>

        <div class="form-group" id="mt-sub-users" style="display:none;">
          <label class="form-label">Peserta yang Diizinkan</label>
          <div class="compact-dropdown-wrap">
            <button type="button" class="form-control" style="text-align:left;display:flex;justify-content:space-between;align-items:center;" onclick="document.getElementById('mt-users-menu').classList.toggle('hidden')">
              <span id="mt-users-btn-label">Pilih Peserta (0)</span>
              <span>▾</span>
            </button>
            <div id="mt-users-menu" class="compact-dropdown-menu hidden">
              ${participants.length === 0 ? `<div style="font-size:0.78rem;padding:6px;">Belum ada peserta.</div>` :
                participants.map(p => `
                  <label style="display:flex;align-items:center;gap:7px;padding:5px 7px;font-size:0.8rem;cursor:pointer;">
                    <input type="checkbox" value="${p.id}" onchange="toggleTempMeetUser('${p.id}', this.checked)" />
                    <span>${escapeHtml(p.fullName)} (${escapeHtml(p.angkatan || '-')})</span>
                  </label>
                `).join('')
              }
            </div>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Agenda / Keterangan</label>
        <textarea id="mt-desc" class="form-control" rows="2"></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Simpan Jadwal</button>
      </div>
    </form>
  `);
}

function toggleMeetAccessDropdowns() {
  const val = document.getElementById('mt-access-type').value;
  document.getElementById('mt-sub-batch').style.display = val === 'batch' ? 'block' : 'none';
  document.getElementById('mt-sub-training').style.display = val === 'training' ? 'block' : 'none';
  document.getElementById('mt-sub-users').style.display = val === 'users' ? 'block' : 'none';
}

function toggleTempMeetUser(uid, checked) {
  if (checked) {
    if (!tempMeetSelectedUserIds.includes(uid)) tempMeetSelectedUserIds.push(uid);
  } else {
    tempMeetSelectedUserIds = tempMeetSelectedUserIds.filter(x => x !== uid);
  }
  const lbl = document.getElementById('mt-users-btn-label');
  if (lbl) lbl.textContent = `Pilih Peserta (${tempMeetSelectedUserIds.length})`;
}

function saveNewMeetSchedule(e) {
  e.preventDefault();
  const accessType = document.getElementById('mt-access-type').value;
  const newMeet = {
    id: 'meet-' + Date.now(),
    title: document.getElementById('mt-title').value.trim(),
    date: document.getElementById('mt-date').value,
    startTime: document.getElementById('mt-start').value,
    endTime: document.getElementById('mt-end').value,
    description: document.getElementById('mt-desc').value.trim(),
    accessType,
    accessBatch: accessType === 'batch' ? document.getElementById('mt-batch-val').value : '',
    accessTrainingId: accessType === 'training' ? document.getElementById('mt-training-val').value : '',
    accessUserIds: accessType === 'users' ? [...tempMeetSelectedUserIds] : [],
    status: 'Terjadwal',
    createdBy: currentUser.id
  };

  DB.meetings = DB.meetings || [];
  DB.meetings.unshift(newMeet);
  syncCollection('meetings');
  closeModal();
  renderActiveTab(false);
  pushAppNotification('Jadwal Meet Dibuat', `${newMeet.title} (${newMeet.date} ${newMeet.startTime})`, 'meeting', true);
}

function updateMeetScheduleStatus(meetId, status) {
  const m = (DB.meetings || []).find(x => x.id === meetId);
  if (m) {
    m.status = status;
    syncCollection('meetings');
    renderActiveTab(false);
  }
}

function deleteMeetSchedule(meetId) {
  if (!confirm('Hapus jadwal pertemuan ini?')) return;
  DB.meetings = (DB.meetings || []).filter(x => x.id !== meetId);
  syncCollection('meetings', [meetId]);
  renderActiveTab(false);
}

function renderActiveNativeMeetRoom() {
  const remoteEntries = Object.entries(nativeMeetState.peers);
  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
        <div>
          <span class="badge badge-success">● LIVE INTERNAL WEBRTC</span>
          <h3 style="font-size:1.05rem;margin-top:3px;">${escapeHtml(nativeMeetState.activeRoomTitle)}</h3>
        </div>
        <span style="font-size:0.76rem;color:var(--text-muted);">Peserta di ruang: ${remoteEntries.length + 1}</span>
      </div>

      <div class="native-meet-grid" id="native-meet-video-grid">
        <div class="meet-video-tile">
          <video id="meet-local-video" autoplay muted playsinline></video>
          <div class="meet-tile-label">${escapeHtml(currentUser.fullName)} (Anda) ${nativeMeetState.micEnabled ? '🎤' : '🔇'}</div>
        </div>
        ${remoteEntries.map(([pid, pObj]) => `
          <div class="meet-video-tile" id="peer-tile-${pid}">
            <video id="peer-vid-${pid}" autoplay playsinline></video>
            <div class="meet-tile-label">${escapeHtml(pObj.name || 'Peserta')}</div>
          </div>
        `).join('')}
      </div>

      <!-- Kontrol Ruang Meet -->
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:14px;">
        <button class="btn ${nativeMeetState.micEnabled ? 'btn-outline' : 'btn-danger'} btn-sm" onclick="toggleNativeMeetMic()">
          ${nativeMeetState.micEnabled ? '🎤 Mikrofon Aktif' : '🔇 Mikrofon Mati'}
        </button>
        <button class="btn ${nativeMeetState.camEnabled ? 'btn-outline' : 'btn-danger'} btn-sm" onclick="toggleNativeMeetCam()">
          ${nativeMeetState.camEnabled ? '📹 Kamera Aktif' : '🚫 Kamera Mati'}
        </button>
        <button class="btn btn-accent btn-sm" onclick="shareNativeMeetScreen()">
          🖥️ Bagikan Layar
        </button>
        <button class="btn btn-danger btn-sm" onclick="leaveNativeMeetRoom()">
          🔴 Keluar Ruang
        </button>
      </div>

      <!-- Obrolan Cepat Dalam Ruang -->
      <div style="margin-top:16px;background:var(--bg-card-subtle);padding:12px;border-radius:14px;border:1px solid var(--border-subtle);">
        <div style="font-weight:700;font-size:0.84rem;margin-bottom:6px;">💬 Obrolan Sesi</div>
        <div id="meet-room-chat-log" style="max-height:130px;overflow-y:auto;font-size:0.8rem;margin-bottom:8px;">
          ${nativeMeetState.roomChats.length === 0 ? `<div style="color:var(--text-muted);">Belum ada pesan di ruang ini.</div>` :
            nativeMeetState.roomChats.map(ch => `<div><strong>${escapeHtml(ch.sender)}:</strong> ${escapeHtml(ch.text)}</div>`).join('')
          }
        </div>
        <form onsubmit="sendNativeMeetChat(event)" style="display:flex;gap:6px;">
          <input type="text" id="meet-chat-inp" class="form-control" style="padding:7px 10px;font-size:0.82rem;" placeholder="Tulis pesan untuk peserta ruang..." required />
          <button type="submit" class="btn btn-primary btn-sm">Kirim</button>
        </form>
      </div>
    </div>
  `;
}

async function joinNativeMeetRoom(roomId, roomTitle) {
  nativeMeetState.activeRoomId = roomId;
  nativeMeetState.activeRoomTitle = roomTitle || 'Ruang Meet';
  nativeMeetState.peers = {};
  nativeMeetState.roomChats = [];
  nativeMeetState.processedSignalIds.clear();

  try {
    nativeMeetState.localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    nativeMeetState.micEnabled = true;
    nativeMeetState.camEnabled = true;
  } catch (err) {
    try {
      nativeMeetState.localStream = await navigator.mediaDevices.getUserMedia({ video: false, audio: true });
      nativeMeetState.camEnabled = false;
    } catch (e2) {
      nativeMeetState.localStream = null;
      nativeMeetState.micEnabled = false;
      nativeMeetState.camEnabled = false;
      showMicroToast('Kamera/Mikrofon', 'Bergabung dalam mode pemantau (izin kamera/mikrofon tidak aktif).');
    }
  }

  renderActiveTab(false);
  attachLocalMeetStream();
  startNativeMeetSignaling(roomId);
}

function attachLocalMeetStream() {
  const vid = document.getElementById('meet-local-video');
  if (vid && nativeMeetState.localStream) {
    vid.srcObject = nativeMeetState.localStream;
  }
  Object.entries(nativeMeetState.peers).forEach(([pid, pObj]) => {
    const pVid = document.getElementById('peer-vid-' + pid);
    if (pVid && pObj.stream) pVid.srcObject = pObj.stream;
  });
}

function toggleNativeMeetMic() {
  if (!nativeMeetState.localStream) return;
  nativeMeetState.micEnabled = !nativeMeetState.micEnabled;
  nativeMeetState.localStream.getAudioTracks().forEach(t => { t.enabled = nativeMeetState.micEnabled; });
  renderActiveTab(false);
  attachLocalMeetStream();
}

function toggleNativeMeetCam() {
  if (!nativeMeetState.localStream) return;
  nativeMeetState.camEnabled = !nativeMeetState.camEnabled;
  nativeMeetState.localStream.getVideoTracks().forEach(t => { t.enabled = nativeMeetState.camEnabled; });
  renderActiveTab(false);
  attachLocalMeetStream();
}

async function shareNativeMeetScreen() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    showMicroToast('Berbagi Layar', 'Perangkat/browser ini tidak mendukung screen share.');
    return;
  }
  try {
    const scrStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
    nativeMeetState.screenStream = scrStream;
    const scrTrack = scrStream.getVideoTracks()[0];
    const vid = document.getElementById('meet-local-video');
    if (vid) vid.srcObject = scrStream;

    Object.values(nativeMeetState.peers).forEach(pObj => {
      if (pObj.pc) {
        const sender = pObj.pc.getSenders().find(s => s.track && s.track.kind === 'video');
        if (sender) sender.replaceTrack(scrTrack);
      }
    });

    scrTrack.onended = () => {
      attachLocalMeetStream();
      if (nativeMeetState.localStream) {
        const camTrack = nativeMeetState.localStream.getVideoTracks()[0];
        Object.values(nativeMeetState.peers).forEach(pObj => {
          if (pObj.pc && camTrack) {
            const sender = pObj.pc.getSenders().find(s => s.track && s.track.kind === 'video');
            if (sender) sender.replaceTrack(camTrack);
          }
        });
      }
    };
  } catch (e) {}
}

function startNativeMeetSignaling(roomId) {
  if (nativeMeetState.broadcastChan) {
    try { nativeMeetState.broadcastChan.close(); } catch (e) {}
  }
  if ('BroadcastChannel' in window) {
    nativeMeetState.broadcastChan = new BroadcastChannel('haura_meet_' + roomId);
    nativeMeetState.broadcastChan.onmessage = (ev) => {
      if (ev.data) handleIncomingMeetSignal(ev.data);
    };
  }

  sendMeetSignal({
    id: 'sig-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    roomId,
    fromId: currentUser.id,
    fromName: currentUser.fullName,
    toId: 'ALL',
    kind: 'join',
    time: Date.now()
  });

    if (nativeMeetState.pollTimer) clearInterval(nativeMeetState.pollTimer);
  const pollMs = isFirebaseEnabled() ? 2000 : 3500;
  nativeMeetState.pollTimer = setInterval(async () => {
    if (!nativeMeetState.activeRoomId) return;
    try {
      if (isFirebaseEnabled()) {
        const res = await fetch(fbBuildUrl(`meet_signals/${sanitizeFbKey(roomId)}`, false));
        if (!res.ok) return;
        const data = await res.json();
        const signals = firebaseNodeToArray(data).filter(s => (Date.now() - Number(s.time || 0)) < 120000);
        signals.forEach(s => handleIncomingMeetSignal(s));
      } else {
        const res = await fetch(`${GAS_WEBAPP_URL}?action=getMeetSignals&roomId=${encodeURIComponent(roomId)}&t=${Date.now()}`);
        const json = await res.json();
        if (json && json.status === 'ok' && Array.isArray(json.signals)) {
          json.signals.forEach(s => handleIncomingMeetSignal(s));
        }
      }
    } catch (e) {}
  }, pollMs);
}

async function sendMeetSignal(sig) {
  if (nativeMeetState.broadcastChan) {
    try { nativeMeetState.broadcastChan.postMessage(sig); } catch (e) {}
  }
  try {
    if (isFirebaseEnabled()) {
      await fetch(fbBuildUrl(`meet_signals/${sanitizeFbKey(sig.roomId)}/${sanitizeFbKey(sig.id)}`, true), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sig)
      });
    } else {
      await fetch(GAS_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'pushMeetSignal', signal: sig })
      });
    }
  } catch (e) {}
}


function createPeerConnectionForUser(peerId, peerName) {
  if (nativeMeetState.peers[peerId] && nativeMeetState.peers[peerId].pc) {
    return nativeMeetState.peers[peerId].pc;
  }
  const pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
  });
  nativeMeetState.peers[peerId] = { pc, name: peerName, stream: null };

  if (nativeMeetState.localStream) {
    nativeMeetState.localStream.getTracks().forEach(track => {
      pc.addTrack(track, nativeMeetState.localStream);
    });
  }

  pc.onicecandidate = (ev) => {
    if (ev.candidate) {
      sendMeetSignal({
        id: 'sig-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        roomId: nativeMeetState.activeRoomId,
        fromId: currentUser.id,
        fromName: currentUser.fullName,
        toId: peerId,
        kind: 'ice',
        payload: JSON.stringify(ev.candidate),
        time: Date.now()
      });
    }
  };

  pc.ontrack = (ev) => {
    if (ev.streams && ev.streams[0]) {
      nativeMeetState.peers[peerId].stream = ev.streams[0];
      renderActiveTab(false);
      attachLocalMeetStream();
    }
  };

  renderActiveTab(false);
  attachLocalMeetStream();
  return pc;
}

async function handleIncomingMeetSignal(sig) {
  if (!sig || sig.fromId === currentUser.id) return;
  if (sig.toId !== 'ALL' && sig.toId !== currentUser.id) return;
  if (nativeMeetState.processedSignalIds.has(sig.id)) return;
  nativeMeetState.processedSignalIds.add(sig.id);

  if (sig.kind === 'chat') {
    nativeMeetState.roomChats.push({ sender: sig.fromName, text: sig.payload });
    const log = document.getElementById('meet-room-chat-log');
    if (log) {
      log.innerHTML = nativeMeetState.roomChats.map(ch => `<div><strong>${escapeHtml(ch.sender)}:</strong> ${escapeHtml(ch.text)}</div>`).join('');
    }
    return;
  }

  if (sig.kind === 'join') {
    const pc = createPeerConnectionForUser(sig.fromId, sig.fromName);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    sendMeetSignal({
      id: 'sig-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      roomId: nativeMeetState.activeRoomId,
      fromId: currentUser.id,
      fromName: currentUser.fullName,
      toId: sig.fromId,
      kind: 'offer',
      payload: JSON.stringify(offer),
      time: Date.now()
    });
  } else if (sig.kind === 'offer') {
    const pc = createPeerConnectionForUser(sig.fromId, sig.fromName);
    await pc.setRemoteDescription(new RTCSessionDescription(JSON.parse(sig.payload)));
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    sendMeetSignal({
      id: 'sig-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      roomId: nativeMeetState.activeRoomId,
      fromId: currentUser.id,
      fromName: currentUser.fullName,
      toId: sig.fromId,
      kind: 'answer',
      payload: JSON.stringify(answer),
      time: Date.now()
    });
  } else if (sig.kind === 'answer') {
    const pObj = nativeMeetState.peers[sig.fromId];
    if (pObj && pObj.pc) {
      await pObj.pc.setRemoteDescription(new RTCSessionDescription(JSON.parse(sig.payload)));
    }
  } else if (sig.kind === 'ice') {
    const pObj = nativeMeetState.peers[sig.fromId];
    if (pObj && pObj.pc) {
      try { await pObj.pc.addIceCandidate(new RTCIceCandidate(JSON.parse(sig.payload))); } catch (e) {}
    }
  }
}

function sendNativeMeetChat(e) {
  e.preventDefault();
  const inp = document.getElementById('meet-chat-inp');
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  nativeMeetState.roomChats.push({ sender: currentUser.fullName, text: txt });
  const log = document.getElementById('meet-room-chat-log');
  if (log) {
    log.innerHTML = nativeMeetState.roomChats.map(ch => `<div><strong>${escapeHtml(ch.sender)}:</strong> ${escapeHtml(ch.text)}</div>`).join('');
  }
  sendMeetSignal({
    id: 'sig-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
    roomId: nativeMeetState.activeRoomId,
    fromId: currentUser.id,
    fromName: currentUser.fullName,
    toId: 'ALL',
    kind: 'chat',
    payload: txt,
    time: Date.now()
  });
}

function leaveNativeMeetRoom() {
  if (nativeMeetState.pollTimer) clearInterval(nativeMeetState.pollTimer);
  if (nativeMeetState.broadcastChan) {
    try { nativeMeetState.broadcastChan.close(); } catch (e) {}
  }
  if (nativeMeetState.localStream) {
    nativeMeetState.localStream.getTracks().forEach(t => t.stop());
  }
  if (nativeMeetState.screenStream) {
    nativeMeetState.screenStream.getTracks().forEach(t => t.stop());
  }
  Object.values(nativeMeetState.peers).forEach(p => {
    if (p.pc) try { p.pc.close(); } catch (e) {}
  });
  nativeMeetState.activeRoomId = null;
  nativeMeetState.localStream = null;
  nativeMeetState.screenStream = null;
  nativeMeetState.peers = {};
  if (currentTab === 'meeting') renderActiveTab(false);
}

// ==========================================================================
// 19. ADMIN MODULES (SETTINGS, USERS, CERT + MANUAL PARTICIPANT, BOOKS DROPDOWN, EXAMS, FINANCE, MEDIA, ENTERPRISE)
// ==========================================================================
function requireAdmin() {
  return currentUser && currentUser.role === 'admin';
}

function renderAdminSettingsTab() {
  if (!requireAdmin()) return '';
  const s = DB.settings;
  return `
    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Identitas Lembaga & Koneksi Database</h3>
      
                <div style="background:var(--primary-soft);border:1px solid rgba(15,23,42,0.08);padding:14px;border-radius:14px;font-size:0.78rem;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div style="min-width:0;flex:1;">
            <strong style="font-size:0.84rem;">Pusat Sinkronisasi Firebase ↔ Google Drive</strong><br/>
            <span style="color:var(--primary);word-break:break-all;">${escapeHtml(isFirebaseEnabled() ? FIREBASE_DB_URL : GAS_WEBAPP_URL)}</span>
          </div>
          <span style="padding:3px 9px;border-radius:999px;font-size:0.7rem;font-weight:700;background:${isFirebaseEnabled() ? '#dcfce7' : '#fef3c7'};color:${isFirebaseEnabled() ? '#166534' : '#92400e'};">
            ${isFirebaseEnabled() ? 'Firebase Aktif' : 'Fallback GAS'}
          </span>
        </div>

        <div style="opacity:0.85;margin-bottom:10px;">
          Mode backup otomatis Drive: <code>${escapeHtml(DRIVE_BACKUP_MODE)}</code>
        </div>

        ${isFirebaseEnabled() ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:8px;">
            <button id="btnPullDriveSafe" type="button" class="btn btn-sm" style="background:var(--primary);color:#fff;width:100%;justify-content:center;" onclick="triggerPullDriveToFirebase(true)">
              📥 Tarik Drive → Firebase
            </button>
            <button id="btnBackupToDrive" type="button" class="btn btn-accent btn-sm" style="width:100%;justify-content:center;" onclick="triggerManualDriveBackup()">
              ☁️ Backup Firebase → Drive
            </button>
          </div>
          <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.72rem;opacity:0.8;">Data lama di Drive tetap aman & hanya ditarik yang belum ada.</span>
            <button id="btnPullDriveOverwrite" type="button" class="btn btn-sm" style="background:#fff;color:#b91c1c;border:1px solid #fca5a5;font-size:0.72rem;padding:4px 10px;" onclick="triggerPullDriveToFirebase(false)">
              ↻ Pulihkan Penuh (Timpa)
            </button>
          </div>
          <div id="driveSyncStatusLog">${renderDriveSyncLogHtml()}</div>
        ` : `
          <div style="padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.7);font-size:0.74rem;">
            Isi <code>FIREBASE_DB_URL</code> di <code>db-config.js</code> untuk mengaktifkan tombol migrasi & backup Firebase.
          </div>
        `}
      </div>



      <form onsubmit="saveAdminInstitutionSettings(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Nama Aplikasi</label><input type="text" id="set-appname" class="form-control" value="${escapeHtml(s.appName)}" required /></div>
          <div class="form-group"><label class="form-label">Nama Lembaga</label><input type="text" id="set-compname" class="form-control" value="${escapeHtml(s.companyName)}" required /></div>
        </div>
        <div class="form-group"><label class="form-label">Tagline Utama</label><input type="text" id="set-tagline" class="form-control" value="${escapeHtml(s.tagline)}" /></div>
        <div class="form-group"><label class="form-label">Alamat</label><input type="text" id="set-addr" class="form-control" value="${escapeHtml(s.address)}" /></div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">WhatsApp Admin (628xxx)</label><input type="text" id="set-wa" class="form-control" value="${escapeHtml(s.phoneWA)}" /></div>
          <div class="form-group"><label class="form-label">Email</label><input type="email" id="set-email" class="form-control" value="${escapeHtml(s.email)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Struktur Pimpinan</label><textarea id="set-org" class="form-control" rows="2">${escapeHtml(s.orgStructure)}</textarea></div>
        
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Logo Lembaga</label>
            <input type="file" id="set-logo-file" accept="image/*" class="form-control" />
            ${s.logoUrl ? `<img src="${s.logoUrl}" style="height:48px;margin-top:6px;border-radius:8px;" />` : ''}
          </div>
          <div class="form-group">
            <label class="form-label">Video Beranda (URL / MP4)</label>
            <input type="text" id="set-video-url" class="form-control" value="${escapeHtml(s.landingVideoUrl || '')}" />
            <input type="file" id="set-video-file" accept="video/mp4,video/webm" class="form-control" style="margin-top:6px;" />
          </div>
        </div>

        <button type="submit" class="btn btn-primary">Simpan</button>
      </form>
    </div>
  `;
}

async function saveAdminInstitutionSettings(e) {
  e.preventDefault();
  const s = DB.settings;
  s.appName = document.getElementById('set-appname').value.trim();
  s.companyName = document.getElementById('set-compname').value.trim();
  s.tagline = document.getElementById('set-tagline').value.trim();
  s.address = document.getElementById('set-addr').value.trim();
  s.phoneWA = document.getElementById('set-wa').value.trim();
  s.email = document.getElementById('set-email').value.trim();
  s.orgStructure = document.getElementById('set-org').value.trim();
  s.landingVideoUrl = document.getElementById('set-video-url').value.trim();

  const logoFile = document.getElementById('set-logo-file').files[0];
  if (logoFile) s.logoUrl = await compressImageFile(logoFile, 320, 0.85);

  const videoFile = document.getElementById('set-video-file').files[0];
  if (videoFile) {
    setSyncIndicator('syncing', 'Mengunggah...');
    const reader = new FileReader();
    const base64Vid = await new Promise(res => {
      reader.onload = ev => res(ev.target.result);
      reader.readAsDataURL(videoFile);
    });
    s.landingVideoUrl = await uploadFileToGoogleDrive('landing_video_' + Date.now() + '.mp4', videoFile.type || 'video/mp4', base64Vid, true);
  }

  applyDynamicBranding();
  syncCollection('settings');
  renderActiveTab(false);
}

let filterAngkatanAdmin = 'ALL';
let adminUsersAutoPulled = false;

function renderAdminUsersTab() {
  if (!requireAdmin()) return '';

  if (!adminUsersAutoPulled) {
    adminUsersAutoPulled = true;
    pullFromCloud(false);
  }

  const batches = [...new Set(DB.users.map(u => u.angkatan || 'Umum'))];
  const isAccPending = u => u.role !== 'admin' && (u.accountStatus === 'pending' || (u.paymentNote || '').includes('PENDING_ACC'));
  const isTrnPending = u => u.role !== 'admin' && getUserTrainingState(u).status === 'pending';

  const pendingAccounts = DB.users.filter(isAccPending).length;
  const pendingTrainings = DB.users.filter(isTrnPending).length;

  let filtered = DB.users;
  if (filterAngkatanAdmin === 'PENDING_ONLY') {
    filtered = DB.users.filter(u => isAccPending(u) || isTrnPending(u));
  } else if (filterAngkatanAdmin !== 'ALL') {
    filtered = DB.users.filter(u => (u.angkatan || 'Umum') === filterAngkatanAdmin);
  }

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.12rem;">Manajemen & Persetujuan Peserta</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
            <span class="badge ${pendingAccounts > 0 ? 'badge-warning' : 'badge-success'}">Akun Menunggu Persetujuan: ${pendingAccounts}</span>
            <span class="badge ${pendingTrainings > 0 ? 'badge-warning' : 'badge-info'}">Pelatihan Menunggu Persetujuan: ${pendingTrainings}</span>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="pullFromCloud(false)">↻ Muat Data Terbaru</button>
          <button class="btn btn-outline btn-sm" onclick="printParticipantsReport()">Cetak Rekap</button>
          <button class="btn btn-primary btn-sm" onclick="openAdminAddUserModal()">+ Peserta</button>
        </div>
      </div>

      ${(pendingAccounts > 0 || pendingTrainings > 0) ? `
        <div style="background:rgba(217,119,6,0.12);border:1px solid #d97706;padding:10px 12px;border-radius:12px;margin-bottom:12px;font-size:0.82rem;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div><strong>Ada pengajuan menunggu persetujuan Anda!</strong></div>
          <button class="btn btn-sm" style="background:#d97706;color:#fff;" onclick="filterAngkatanAdmin = filterAngkatanAdmin === 'PENDING_ONLY' ? 'ALL' : 'PENDING_ONLY'; renderActiveTab(false);">
            ${filterAngkatanAdmin === 'PENDING_ONLY' ? 'Tampilkan Semua Peserta' : `Tampilkan yang Menunggu (${pendingAccounts + pendingTrainings})`}
          </button>
        </div>
      ` : ''}

      <div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;flex-wrap:wrap;">
        <span style="font-size:0.82rem;font-weight:700;">Filter:</span>
        <select class="form-control" style="max-width:240px;padding:6px 10px;" onchange="filterAngkatanAdmin=this.value;renderActiveTab(false);">
          <option value="ALL" ${filterAngkatanAdmin === 'ALL' ? 'selected' : ''}>Semua Peserta (${DB.users.length})</option>
          <option value="PENDING_ONLY" ${filterAngkatanAdmin === 'PENDING_ONLY' ? 'selected' : ''}>Menunggu Persetujuan (${pendingAccounts + pendingTrainings})</option>
          ${batches.map(b => `<option value="${escapeHtml(b)}" ${filterAngkatanAdmin === b ? 'selected' : ''}>Angkatan: ${escapeHtml(b)}</option>`).join('')}
        </select>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Peserta</th>
              <th>Status Akun</th>
              <th>Angkatan</th>
              <th>Persetujuan Pelatihan</th>
              <th>Sertifikat</th>
              <th>Telenursing</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(u => {
              const accPending = isAccPending(u);
              const accStatus = u.role === 'admin' ? 'approved' : (accPending ? 'pending' : (u.accountStatus || 'approved'));
              const { status: trnStatus, targetId: targetTrnId } = getUserTrainingState(u);
              const trn = DB.trainings.find(t => t.id === targetTrnId);

              return `
                <tr>
                  <td>
                    <strong>${escapeHtml(u.fullName)}</strong><br/>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(u.regNumber || '')} • ${escapeHtml(u.phone || '')}</span>
                  </td>
                  <td>
                    ${u.role === 'admin' ? `<span class="badge badge-info">Admin</span>` :
                      accStatus === 'pending' ? `
                        <span class="badge badge-warning" style="margin-bottom:4px;">Menunggu Persetujuan</span><br/>
                        <div style="display:flex;gap:4px;">
                          <button class="btn btn-success btn-sm" style="padding:3px 7px;font-size:0.7rem;" onclick="approveUserAccount('${u.id}')">✓ Setujui</button>
                          <button class="btn btn-danger btn-sm" style="padding:3px 7px;font-size:0.7rem;" onclick="rejectUserAccount('${u.id}')">✕ Tolak</button>
                        </div>
                      ` : accStatus === 'rejected' ? `
                        <span class="badge badge-danger" style="margin-bottom:4px;">Ditolak / Nonaktif</span><br/>
                        <button class="btn btn-success btn-sm" style="padding:3px 7px;font-size:0.7rem;" onclick="approveUserAccount('${u.id}')">Aktifkan</button>
                      ` : `
                        <span class="badge badge-success">✓ Aktif</span>
                      `
                    }
                  </td>
                  <td>
                    <input type="text" value="${escapeHtml(u.angkatan || '')}" style="width:120px;padding:4px 7px;border-radius:7px;border:1px solid var(--border-subtle);" onchange="updateUserBatch('${u.id}', this.value)" />
                  </td>
                  <td style="font-size:0.78rem;min-width:190px;">
                    <div><strong>${trn ? escapeHtml(trn.title) : '-'}</strong></div>
                    ${u.role !== 'admin' ? (
                      trnStatus === 'pending' ? `
                        <span class="badge badge-warning" style="margin:4px 0;">⏳ Menunggu Persetujuan</span><br/>
                        <div style="display:flex;gap:4px;margin-top:3px;">
                          <button class="btn btn-success btn-sm" style="padding:3px 8px;font-size:0.7rem;" onclick="approveUserTraining('${u.id}')">✓ Setujui Pelatihan</button>
                          <button class="btn btn-danger btn-sm" style="padding:3px 8px;font-size:0.7rem;" onclick="rejectUserTraining('${u.id}')">✕ Tolak</button>
                        </div>
                      ` : trnStatus === 'rejected' ? `
                        <span class="badge badge-danger" style="margin-top:4px;">✕ Ditolak Admin</span>
                      ` : `
                        <span class="badge badge-success" style="margin-top:4px;">✓ Disetujui</span>
                      `
                    ) : ''}
                  </td>
                  <td>
                    <input type="text" value="${escapeHtml(u.certNumber || '')}" style="width:135px;padding:4px 7px;border-radius:7px;border:1px solid var(--border-subtle);margin-bottom:4px;" onchange="updateUserCertNo('${u.id}', this.value)" /><br/>
                    <button class="btn btn-sm ${u.certPublished ? 'btn-success' : 'btn-outline'}" onclick="toggleUserCertPublish('${u.id}')">
                      ${u.certPublished ? 'Terbit' : 'Terbitkan'}
                    </button>
                  </td>
                  <td>
                    <button class="btn btn-sm ${u.telenursingActive ? 'btn-accent' : 'btn-outline'}" onclick="toggleUserTelenursing('${u.id}')">
                      ${u.telenursingActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </td>
                  <td>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                      <button class="btn btn-outline btn-sm" onclick="printUserCertificate('${u.id}')" title="Sertifikat">🎓</button>
                      <button class="btn btn-outline btn-sm" onclick="printUserIdCard('${u.id}')" title="ID Card">🪪</button>
                      ${u.role !== 'admin' ? `<button class="btn btn-danger btn-sm" onclick="deleteUserAccount('${u.id}')">✕</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function approveUserAccount(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.accountStatus = 'approved';
  u.paymentNote = String(u.paymentNote || '').replace(/PENDING_ACC\|?/g, '');
  syncCollection('users');
  renderActiveTab(false);
  showMicroToast('Akun Disetujui', `Akun ${u.fullName} telah diaktifkan.`);
}

function rejectUserAccount(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.accountStatus = 'rejected';
  u.paymentNote = String(u.paymentNote || '').replace(/PENDING_ACC\|?/g, '');
  syncCollection('users');
  renderActiveTab(false);
  showMicroToast('Akun Ditolak', `Akun ${u.fullName} dinonaktifkan.`);
}

function approveUserTraining(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  const { targetId } = getUserTrainingState(u);
  if (targetId) {
    u.trainingId = targetId;
  }
  u.pendingTrainingId = '';
  u.trainingStatus = 'approved';
  u.paymentNote = String(u.paymentNote || '').replace(/\|?REQ_TRN:[^|\s]+/g, '').replace(/^\|/, '');
  if (u.paymentStatus === 'Menunggu Persetujuan Admin') {
    u.paymentStatus = 'Belum Lunas';
  }
  syncCollection('users');
  renderActiveTab(false);
  showMicroToast('Pelatihan Disetujui', `Pelatihan untuk ${u.fullName} telah disetujui.`);
}

function rejectUserTraining(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.trainingStatus = 'rejected';
  u.paymentStatus = 'Pengajuan Ditolak';
  u.paymentNote = String(u.paymentNote || '').replace(/\|?REQ_TRN:[^|\s]+/g, '').replace(/^\|/, '');
  syncCollection('users');
  renderActiveTab(false);
  showMicroToast('Pelatihan Ditolak', `Pengajuan pelatihan ${u.fullName} ditolak.`);
}
function updateUserBatch(userId, newBatch) {
  const u = DB.users.find(x => x.id === userId);
  if (u) {
    u.angkatan = newBatch.trim();
    syncCollection('users');
  }
}

function updateUserCertNo(userId, newNo) {
  const u = DB.users.find(x => x.id === userId);
  if (u) {
    u.certNumber = newNo.trim();
    syncCollection('users');
  }
}

function toggleUserCertPublish(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (u) {
    u.certPublished = !u.certPublished;
    syncCollection('users');
    renderActiveTab(false);
  }
}

function toggleUserTelenursing(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (u) {
    u.telenursingActive = !u.telenursingActive;
    syncCollection('users');
    renderActiveTab(false);
  }
}

function deleteUserAccount(userId) {
  if (!confirm('Hapus data peserta ini?')) return;
  DB.users = DB.users.filter(u => u.id !== userId);
  syncCollection('users', [userId]);
  renderActiveTab(false);
}

function openAdminAddUserModal() {
  openRegisterModal();
}

function printParticipantsReport() {
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = `
    <div style="padding:24px;font-family:sans-serif;">
      <h2>${escapeHtml(DB.settings.companyName)} — Rekapitulasi Peserta (${filterAngkatanAdmin})</h2>
      <p style="font-size:12px;">${new Date().toLocaleDateString('id-ID')}</p>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;">
        <thead><tr style="background:#0f4c81;color:#fff;"><th style="padding:6px;border:1px solid #ccc;">No</th><th style="padding:6px;border:1px solid #ccc;">Nama</th><th style="padding:6px;border:1px solid #ccc;">Angkatan</th><th style="padding:6px;border:1px solid #ccc;">No. Sertifikat</th><th style="padding:6px;border:1px solid #ccc;">Status</th></tr></thead>
        <tbody>
          ${DB.users.map((u, i) => `<tr><td style="padding:6px;border:1px solid #ccc;">${i+1}</td><td style="padding:6px;border:1px solid #ccc;">${escapeHtml(u.fullName)}</td><td style="padding:6px;border:1px solid #ccc;">${escapeHtml(u.angkatan)}</td><td style="padding:6px;border:1px solid #ccc;">${escapeHtml(u.certNumber)}</td><td style="padding:6px;border:1px solid #ccc;">${escapeHtml(u.paymentStatus)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

// ==========================================================================
// ADMIN SERTIFIKAT (UKURAN A4/A5/F4, PORTRAIT/LANDSCAPE, BACKGROUND MANUAL,
// INPUT PESERTA MANUAL TANPA AKUN) (ITEMS 5 & 9)
// ==========================================================================
function renderAdminCertConfigTab() {
  if (!requireAdmin()) return '';
  const s = DB.settings;
  const manuals = DB.manual_certificates || [];
  const trainingOpts = DB.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('');
  const nextManualNo = `${String(DB.users.length + manuals.length + 1).padStart(3, '0')}/${s.certPrefix}`;

  return `
    <!-- MENU KHUSUS INPUT DATA PESERTA SERTIFIKAT MANUAL (TANPA AKUN) -->
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.1rem;">Input Data Peserta Sertifikat Manual (Tanpa Akun)</h3>
          <div style="font-size:0.76rem;color:var(--text-muted);">Khusus peserta yang tidak membuat akun; jika foto tidak diunggah, otomatis tersedia kotak pas foto 3x4 manual</div>
        </div>
        <span class="badge badge-info">Total Manual: ${manuals.length}</span>
      </div>

      <form onsubmit="saveManualCertificateParticipant(event)">
        <div class="grid-3">
          <div class="form-group"><label class="form-label">Nama Lengkap & Gelar</label><input type="text" id="mcert-name" class="form-control" required placeholder="Contoh: Ns. Budi Santoso, S.Kep." /></div>
          <div class="form-group"><label class="form-label">Nomor Sertifikat</label><input type="text" id="mcert-no" class="form-control" required value="${escapeHtml(nextManualNo)}" /></div>
          <div class="form-group"><label class="form-label">NIK / NIM / STR</label><input type="text" id="mcert-nik" class="form-control" placeholder="Opsional" /></div>
        </div>
        <div class="grid-3">
          <div class="form-group"><label class="form-label">Instansi / Asal Kampus</label><input type="text" id="mcert-inst" class="form-control" placeholder="Contoh: RSUD Provinsi NTB" /></div>
          <div class="form-group"><label class="form-label">Angkatan / Gelombang</label><input type="text" id="mcert-batch" class="form-control" value="Angkatan Umum" /></div>
          <div class="form-group"><label class="form-label">Program Pelatihan</label><select id="mcert-trn" class="form-control">${trainingOpts}</select></div>
        </div>
        <div class="form-group">
          <label class="form-label">Pas Foto Peserta 3x4 (Opsional — Kosongkan jika akan ditempel foto fisik 3x4 manual)</label>
          <input type="file" id="mcert-photo" accept="image/*" class="form-control" />
        </div>
        <button type="submit" class="btn btn-success">+ Simpan & Terbitkan Sertifikat Manual</button>
      </form>

      ${manuals.length > 0 ? `
        <div class="table-responsive" style="margin-top:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Peserta</th>
                <th>No. Sertifikat</th>
                <th>Program</th>
                <th>Cetak (${escapeHtml(s.certPaperSize || 'A4')} ${escapeHtml(s.certOrientation || 'landscape')})</th>
              </tr>
            </thead>
            <tbody>
              ${manuals.map(m => {
                const trn = DB.trainings.find(t => t.id === m.trainingId);
                return `
                  <tr>
                    <td>
                      ${m.photoUrl
                        ? `<img src="${m.photoUrl}" style="width:30px;height:40px;object-fit:cover;border-radius:4px;border:1px solid #cbd5e1;" />`
                        : `<span class="badge badge-warning">Kotak 3x4</span>`
                      }
                    </td>
                    <td><strong>${escapeHtml(m.fullName)}</strong><br/><span style="font-size:0.72rem;color:var(--text-muted);">${escapeHtml(m.institution || '-')}</span></td>
                    <td>${escapeHtml(m.certNumber)}</td>
                    <td style="font-size:0.78rem;">${trn ? escapeHtml(trn.title) : '-'}</td>
                    <td>
                      <div style="display:flex;gap:5px;flex-wrap:wrap;">
                        <button class="btn btn-primary btn-sm" onclick="previewManualCertificateModal('${m.id}')">Pratinjau</button>
                        <button class="btn btn-accent btn-sm" onclick="printUserCertificate('${m.id}')">🖨️ Cetak</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteManualCertificate('${m.id}')">✕</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}
    </div>

    <!-- KONFIGURASI UKURAN, ORIENTASI, BACKGROUND & PENANDA TANGAN SERTIFIKAT -->
    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Pengaturan Ukuran, Orientasi, Background & Tanda Tangan Sertifikat</h3>

      <form onsubmit="saveAdminCertSettings(event)">
        <div class="grid-3">
          <div class="form-group">
            <label class="form-label">Ukuran Kertas Sertifikat</label>
            <select id="cfg-cert-paper" class="form-control">
              <option value="A4" ${(s.certPaperSize || 'A4') === 'A4' ? 'selected' : ''}>A4 (210 x 297 mm)</option>
              <option value="A5" ${s.certPaperSize === 'A5' ? 'selected' : ''}>A5 (148 x 210 mm)</option>
              <option value="F4" ${s.certPaperSize === 'F4' ? 'selected' : ''}>F4 / Folio (215 x 330 mm)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Orientasi Sertifikat</label>
            <select id="cfg-cert-orient" class="form-control">
              <option value="landscape" ${(s.certOrientation || 'landscape') === 'landscape' ? 'selected' : ''}>Landscape (Mendatar)</option>
              <option value="portrait" ${s.certOrientation === 'portrait' ? 'selected' : ''}>Portrait (Tegak)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Transparansi Lapisan Background</label>
            <select id="cfg-cert-bgop" class="form-control">
              <option value="0.92" ${Number(s.certBgOpacity) === 0.92 ? 'selected' : ''}>Halus (Teks Sangat Tajam)</option>
              <option value="0.82" ${Number(s.certBgOpacity) === 0.82 ? 'selected' : ''}>Seimbang (Standar)</option>
              <option value="0.65" ${Number(s.certBgOpacity) === 0.65 ? 'selected' : ''}>Background Terlihat Jelas</option>
              <option value="0.25" ${Number(s.certBgOpacity) === 0.25 ? 'selected' : ''}>Full Background</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Upload Gambar Background Sertifikat Manual (Bingkai / Desain Template)</label>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input type="file" id="cfg-cert-bgfile" accept="image/*" class="form-control" style="max-width:340px;" />
            ${s.certBgImage ? `<button type="button" class="btn btn-danger btn-sm" onclick="removeCertificateBackground()">Hapus Background</button>` : ''}
          </div>
          ${s.certBgImage ? `<img src="${s.certBgImage}" style="height:56px;margin-top:6px;border-radius:8px;border:1px solid var(--border-subtle);" />` : ''}
        </div>

        <div class="grid-2">
          <div class="form-group"><label class="form-label">Format Nomor Sertifikat</label><input type="text" id="cfg-cert-prefix" class="form-control" value="${escapeHtml(s.certPrefix)}" /></div>
          <div class="form-group"><label class="form-label">Judul Sertifikat</label><input type="text" id="cfg-cert-title" class="form-control" value="${escapeHtml(s.certTitle)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Redaksi Sertifikat</label><textarea id="cfg-cert-body" class="form-control" rows="2">${escapeHtml(s.certBody)}</textarea></div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Tempat Terbit</label><input type="text" id="cfg-cert-city" class="form-control" value="${escapeHtml(s.certCity)}" /></div>
          <div class="form-group"><label class="form-label">Tanggal Terbit</label><input type="text" id="cfg-cert-date" class="form-control" value="${escapeHtml(s.certDate)}" /></div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
        <h4 style="font-size:0.95rem;margin-bottom:10px;">Penanda Tangan Kiri & Kanan (Tengah: Foto 3x4 & Barcode Validitas)</h4>
        <div class="grid-2">
          <div>
            <div class="form-group"><label class="form-label">Jabatan Kiri</label><input type="text" id="cfg-lrole" class="form-control" value="${escapeHtml(s.certLeftRole)}" /></div>
            <div class="form-group"><label class="form-label">Nama & Gelar Kiri</label><input type="text" id="cfg-lname" class="form-control" value="${escapeHtml(s.certLeftName)}" /></div>
            <div class="form-group"><label class="form-label">Tanda Tangan Kiri</label><input type="file" id="cfg-lsign" accept="image/*" class="form-control" /></div>
          </div>
          <div>
            <div class="form-group"><label class="form-label">Jabatan Kanan</label><input type="text" id="cfg-rrole" class="form-control" value="${escapeHtml(s.certRightRole)}" /></div>
            <div class="form-group"><label class="form-label">Nama & Gelar Kanan</label><input type="text" id="cfg-rname" class="form-control" value="${escapeHtml(s.certRightName)}" /></div>
            <div class="form-group"><label class="form-label">Tanda Tangan Kanan</label><input type="file" id="cfg-rsign" accept="image/*" class="form-control" /></div>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
          <input type="checkbox" id="cfg-partner-on" ${s.partnerEnabled ? 'checked' : ''} />
          <label for="cfg-partner-on" style="font-weight:700;font-size:0.92rem;">Sertakan Logo Mitra Penyelenggara</label>
        </div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Nama Mitra</label><input type="text" id="cfg-pname" class="form-control" value="${escapeHtml(s.partnerName)}" /></div>
          <div class="form-group"><label class="form-label">Logo Mitra</label><input type="file" id="cfg-plogo" accept="image/*" class="form-control" /></div>
        </div>

        <button type="submit" class="btn btn-primary">Simpan Konfigurasi Sertifikat</button>
      </form>
    </div>

    <div class="card-box">
      <h3 style="font-size:1.08rem;margin-bottom:14px;">Program Pelatihan & Kompetensi</h3>
      
      <form onsubmit="addNewTrainingProgram(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Nama Program</label><input type="text" id="trn-title" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Biaya (Rp)</label><input type="number" id="trn-price" class="form-control" required value="1000000" /></div>
        </div>
        <div class="form-group"><label class="form-label">Jadwal / Durasi</label><input type="text" id="trn-sched" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Deskripsi</label><textarea id="trn-desc" class="form-control" rows="2" required></textarea></div>
        <div class="form-group">
          <label class="form-label">Unit Kompetensi (Satu per baris)</label>
          <textarea id="trn-comps" class="form-control" rows="4" required></textarea>
        </div>
        <button type="submit" class="btn btn-accent">+ Simpan Program</button>
      </form>

      <div style="margin-top:18px;">
        ${DB.trainings.map(t => `
          <div style="padding:12px;border:1px solid var(--border-subtle);border-radius:12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong>${escapeHtml(t.title)}</strong> (Rp ${formatRupiah(t.price)})<br/>
              <span style="font-size:0.75rem;color:var(--text-muted);">${(t.competencies || []).length} Unit Kompetensi</span>
            </div>
            <button class="btn btn-danger btn-sm" onclick="deleteTraining('${t.id}')">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

async function saveManualCertificateParticipant(e) {
  e.preventDefault();
  let photoUrl = '';
  const f = document.getElementById('mcert-photo').files[0];
  if (f) photoUrl = await compressImageFile(f, 420, 0.8);

  const rec = {
    id: 'mcert-' + Date.now(),
    fullName: document.getElementById('mcert-name').value.trim(),
    certNumber: document.getElementById('mcert-no').value.trim(),
    nik: document.getElementById('mcert-nik').value.trim(),
    institution: document.getElementById('mcert-inst').value.trim(),
    angkatan: document.getElementById('mcert-batch').value.trim(),
    trainingId: document.getElementById('mcert-trn').value,
    photoUrl,
    certPublished: true
  };
  DB.manual_certificates = DB.manual_certificates || [];
  DB.manual_certificates.unshift(rec);
  syncCollection('manual_certificates');
  renderActiveTab(false);
  showMicroToast('Sertifikat Manual', `Data sertifikat ${rec.fullName} berhasil disimpan.`);
}


function deleteManualCertificate(manualId) {
  if (!confirm('Hapus data sertifikat manual ini?')) return;
  DB.manual_certificates = (DB.manual_certificates || []).filter(m => m.id !== manualId);
  syncCollection('manual_certificates', [manualId]);
  renderActiveTab(false);
}
function previewManualCertificateModal(manualId) {
  const rec = (DB.manual_certificates || []).find(m => m.id === manualId);
  if (!rec) return;
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <strong>Pratinjau Sertifikat: ${escapeHtml(rec.fullName)}</strong>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-primary btn-sm" onclick="printUserCertificate('${rec.id}')">Cetak PDF</button>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Tutup</button>
      </div>
    </div>
    ${buildCertificateHTML(rec)}
  `);
  setTimeout(fitCertificatesToViewport, 30);
}
function removeCertificateBackground() {
  DB.settings.certBgImage = '';
  syncCollection('settings');
  renderActiveTab(false);
}

async function saveAdminCertSettings(e) {
  e.preventDefault();
  const s = DB.settings;
  s.certPaperSize = document.getElementById('cfg-cert-paper').value;
  s.certOrientation = document.getElementById('cfg-cert-orient').value;
  s.certBgOpacity = Number(document.getElementById('cfg-cert-bgop').value || 0.88);
  s.certPrefix = document.getElementById('cfg-cert-prefix').value.trim();
  s.certTitle = document.getElementById('cfg-cert-title').value.trim();
  s.certBody = document.getElementById('cfg-cert-body').value.trim();
  s.certCity = document.getElementById('cfg-cert-city').value.trim();
  s.certDate = document.getElementById('cfg-cert-date').value.trim();
  s.certLeftRole = document.getElementById('cfg-lrole').value.trim();
  s.certLeftName = document.getElementById('cfg-lname').value.trim();
  s.certRightRole = document.getElementById('cfg-rrole').value.trim();
  s.certRightName = document.getElementById('cfg-rname').value.trim();
  s.partnerEnabled = document.getElementById('cfg-partner-on').checked;
  s.partnerName = document.getElementById('cfg-pname').value.trim();

  previewCertPaper = s.certPaperSize;
  previewCertOrient = s.certOrientation;

  const fBg = document.getElementById('cfg-cert-bgfile').files[0];
  if (fBg) s.certBgImage = await compressImageFile(fBg, 1100, 0.78);
  const fL = document.getElementById('cfg-lsign').files[0];
  if (fL) s.certLeftSign = await compressImageFile(fL, 340, 0.85);
  const fR = document.getElementById('cfg-rsign').files[0];
  if (fR) s.certRightSign = await compressImageFile(fR, 340, 0.85);
  const fPL = document.getElementById('cfg-plogo').files[0];
  if (fPL) s.partnerLogo = await compressImageFile(fPL, 320, 0.85);

  syncCollection('settings');
  renderActiveTab(false);
  showMicroToast('Tersimpan', `Konfigurasi sertifikat ${s.certPaperSize} ${s.certOrientation} disimpan.`);
}

function addNewTrainingProgram(e) {
  e.preventDefault();
  const comps = document.getElementById('trn-comps').value.split('\n').map(x => x.trim()).filter(Boolean);
  DB.trainings.push({
    id: 'trn-' + Date.now(),
    title: document.getElementById('trn-title').value.trim(),
    price: Number(document.getElementById('trn-price').value || 0),
    schedule: document.getElementById('trn-sched').value.trim(),
    description: document.getElementById('trn-desc').value.trim(),
    competencies: comps
  });
  syncCollection('trainings');
  renderActiveTab(false);
}

function deleteTraining(id) {
  DB.trainings = DB.trainings.filter(t => t.id !== id);
  syncCollection('trainings', [id]);
  renderActiveTab(false);
}

// ==========================================================================
// ADMIN BOOKS WITH COMPACT DROPDOWN ACCESS CONTROL (ITEM 11)
// ==========================================================================
let tempNewBookUserIds = [];

function renderAdminBooksTab() {
  if (!requireAdmin()) return '';
  const batches = [...new Set(DB.users.map(u => u.angkatan || 'Umum'))];
  const trainingOpts = DB.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('');
  const batchOpts = batches.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');
  const participants = DB.users.filter(u => u.role !== 'admin');

  return `
    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Manajemen & Distribusi Modul Digital</h3>
      
      <form onsubmit="submitNewHtmlBook(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Judul Modul</label><input type="text" id="book-title" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Kategori</label><input type="text" id="book-cat" class="form-control" value="Modul Klinis" /></div>
        </div>

        <!-- PENGATURAN DISTRIBUSI BUKU DENGAN DROPDOWN HEMAT LAYAR -->
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Akses Distribusi Buku (Dropdown)</label>
            <select id="book-access-type" class="form-control" onchange="toggleNewBookAccessDropdown()">
              <option value="all">Semua Peserta</option>
              <option value="training">Per Program Pelatihan</option>
              <option value="batch">Per Angkatan</option>
              <option value="users">Per Peserta Tertentu</option>
            </select>
          </div>

          <div class="form-group" id="book-acc-training-box" style="display:none;">
            <label class="form-label">Pilih Program Pelatihan</label>
            <select id="book-acc-training" class="form-control">${trainingOpts}</select>
          </div>

          <div class="form-group" id="book-acc-batch-box" style="display:none;">
            <label class="form-label">Pilih Angkatan</label>
            <select id="book-acc-batch" class="form-control">${batchOpts}</select>
          </div>

          <div class="form-group" id="book-acc-users-box" style="display:none;">
            <label class="form-label">Pilih Peserta</label>
            <div class="compact-dropdown-wrap">
              <button type="button" class="form-control" style="text-align:left;display:flex;justify-content:space-between;align-items:center;" onclick="document.getElementById('book-users-dd').classList.toggle('hidden')">
                <span id="book-users-dd-label">Pilih Peserta (0)</span>
                <span>▾</span>
              </button>
              <div id="book-users-dd" class="compact-dropdown-menu hidden">
                ${participants.length === 0 ? `<div style="font-size:0.78rem;padding:6px;">Belum ada peserta.</div>` :
                  participants.map(p => `
                    <label style="display:flex;align-items:center;gap:7px;padding:5px 7px;font-size:0.8rem;cursor:pointer;">
                      <input type="checkbox" value="${p.id}" onchange="toggleTempNewBookUser('${p.id}', this.checked)" />
                      <span>${escapeHtml(p.fullName)} (${escapeHtml(p.angkatan || '-')})</span>
                    </label>
                  `).join('')
                }
              </div>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Unggah File (.html)</label>
          <input type="file" id="book-html-file" accept=".html,.htm" class="form-control" onchange="loadHtmlFileIntoTextarea(event)" />
        </div>
        <div class="form-group">
          <label class="form-label">Kode HTML</label>
          <textarea id="book-html-code" class="form-control" rows="6" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Terbitkan Modul</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Daftar Modul & Pengaturan Akses (${DB.books.length})</h4>
      ${DB.books.map(b => `
        <div style="padding:12px;border-bottom:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong>${escapeHtml(b.title)}</strong> <span class="badge badge-info">${escapeHtml(b.category)}</span><br/>
            <span style="font-size:0.75rem;color:var(--accent);font-weight:700;">🔒 Akses: ${escapeHtml(describeAccessRule(b))}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-outline btn-sm" onclick="openEditBookAccessModal('${b.id}')">Atur Akses ▾</button>
            <button class="btn btn-outline btn-sm" onclick="openDigitalBookReader('${b.id}')">Pratinjau</button>
            <button class="btn btn-danger btn-sm" onclick="deleteDigitalBook('${b.id}')">Hapus</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function toggleNewBookAccessDropdown() {
  const val = document.getElementById('book-access-type').value;
  document.getElementById('book-acc-training-box').style.display = val === 'training' ? 'block' : 'none';
  document.getElementById('book-acc-batch-box').style.display = val === 'batch' ? 'block' : 'none';
  document.getElementById('book-acc-users-box').style.display = val === 'users' ? 'block' : 'none';
}

function toggleTempNewBookUser(uid, checked) {
  if (checked) {
    if (!tempNewBookUserIds.includes(uid)) tempNewBookUserIds.push(uid);
  } else {
    tempNewBookUserIds = tempNewBookUserIds.filter(x => x !== uid);
  }
  const lbl = document.getElementById('book-users-dd-label');
  if (lbl) lbl.textContent = `Pilih Peserta (${tempNewBookUserIds.length})`;
}

let editBookTempUserIds = [];
function openEditBookAccessModal(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) return;
  editBookTempUserIds = [...(book.accessUserIds || [])];
  const batches = [...new Set(DB.users.map(u => u.angkatan || 'Umum'))];
  const trainingOpts = DB.trainings.map(t => `<option value="${t.id}" ${book.accessTrainingId === t.id ? 'selected' : ''}>${escapeHtml(t.title)}</option>`).join('');
  const batchOpts = batches.map(b => `<option value="${escapeHtml(b)}" ${book.accessBatch === b ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('');
  const participants = DB.users.filter(u => u.role !== 'admin');
  const curType = book.accessType || 'all';

  showModal(`
    <h3 style="margin-bottom:12px;">Atur Distribusi Modul</h3>
    <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(book.title)}</p>
    <div class="form-group">
      <label class="form-label">Target Penerima Modul</label>
      <select id="edit-bk-type" class="form-control" onchange="toggleEditBookAccessUI()">
        <option value="all" ${curType === 'all' ? 'selected' : ''}>Semua Peserta</option>
        <option value="training" ${curType === 'training' ? 'selected' : ''}>Per Program Pelatihan</option>
        <option value="batch" ${curType === 'batch' ? 'selected' : ''}>Per Angkatan</option>
        <option value="users" ${curType === 'users' ? 'selected' : ''}>Per Peserta Tertentu</option>
      </select>
    </div>

    <div class="form-group" id="ebk-trn-box" style="display:${curType === 'training' ? 'block' : 'none'};">
      <label class="form-label">Pilih Program Pelatihan</label>
      <select id="ebk-trn-val" class="form-control">${trainingOpts}</select>
    </div>

    <div class="form-group" id="ebk-batch-box" style="display:${curType === 'batch' ? 'block' : 'none'};">
      <label class="form-label">Pilih Angkatan</label>
      <select id="ebk-batch-val" class="form-control">${batchOpts}</select>
    </div>

    <div class="form-group" id="ebk-users-box" style="display:${curType === 'users' ? 'block' : 'none'};">
      <label class="form-label">Pilih Peserta</label>
      <div class="compact-dropdown-wrap">
        <button type="button" class="form-control" style="text-align:left;display:flex;justify-content:space-between;" onclick="document.getElementById('ebk-users-menu').classList.toggle('hidden')">
          <span id="ebk-users-lbl">Pilih Peserta (${editBookTempUserIds.length})</span>
          <span>▾</span>
        </button>
        <div id="ebk-users-menu" class="compact-dropdown-menu hidden">
          ${participants.map(p => `
            <label style="display:flex;align-items:center;gap:7px;padding:5px 7px;font-size:0.8rem;cursor:pointer;">
              <input type="checkbox" value="${p.id}" ${editBookTempUserIds.includes(p.id) ? 'checked' : ''} onchange="toggleEditBookUser('${p.id}', this.checked)" />
              <span>${escapeHtml(p.fullName)}</span>
            </label>
          `).join('')}
        </div>
      </div>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
      <button class="btn btn-outline" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveEditedBookAccess('${book.id}')">Simpan Akses</button>
    </div>
  `);
}

function toggleEditBookAccessUI() {
  const v = document.getElementById('edit-bk-type').value;
  document.getElementById('ebk-trn-box').style.display = v === 'training' ? 'block' : 'none';
  document.getElementById('ebk-batch-box').style.display = v === 'batch' ? 'block' : 'none';
  document.getElementById('ebk-users-box').style.display = v === 'users' ? 'block' : 'none';
}

function toggleEditBookUser(uid, checked) {
  if (checked) {
    if (!editBookTempUserIds.includes(uid)) editBookTempUserIds.push(uid);
  } else {
    editBookTempUserIds = editBookTempUserIds.filter(x => x !== uid);
  }
  const lbl = document.getElementById('ebk-users-lbl');
  if (lbl) lbl.textContent = `Pilih Peserta (${editBookTempUserIds.length})`;
}

function saveEditedBookAccess(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) return;
  const t = document.getElementById('edit-bk-type').value;
  book.accessType = t;
  book.accessTrainingId = t === 'training' ? document.getElementById('ebk-trn-val').value : '';
  book.accessBatch = t === 'batch' ? document.getElementById('ebk-batch-val').value : '';
  book.accessUserIds = t === 'users' ? [...editBookTempUserIds] : [];
  syncCollection('books');
  closeModal();
  renderActiveTab(false);
}

function loadHtmlFileIntoTextarea(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    document.getElementById('book-html-code').value = ev.target.result;
    if (!document.getElementById('book-title').value) {
      document.getElementById('book-title').value = file.name.replace(/\.(html|htm)$/i, '');
    }
  };
  reader.readAsText(file);
}

function submitNewHtmlBook(e) {
  e.preventDefault();
  const accessType = document.getElementById('book-access-type').value;
  DB.books.unshift({
    id: 'book-' + Date.now(),
    title: document.getElementById('book-title').value.trim(),
    category: document.getElementById('book-cat').value.trim(),
    updatedAt: new Date().toLocaleDateString('id-ID'),
    accessType,
    accessTrainingId: accessType === 'training' ? document.getElementById('book-acc-training').value : '',
    accessBatch: accessType === 'batch' ? document.getElementById('book-acc-batch').value : '',
    accessUserIds: accessType === 'users' ? [...tempNewBookUserIds] : [],
    htmlContent: document.getElementById('book-html-code').value
  });
  tempNewBookUserIds = [];
  syncCollection('books');
  renderActiveTab(false);
}

function deleteDigitalBook(id) {
  DB.books = DB.books.filter(b => b.id !== id);
  syncCollection('books', [id]);
  renderActiveTab(false);
}

function renderAdminExamsTab() {
  if (!requireAdmin()) return '';
  const trainingOpts = DB.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('');
  return `
    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Bank Soal Evaluasi</h3>
      <form onsubmit="addNewExamQuestion(event)">
        <div class="form-group"><label class="form-label">Program Pelatihan</label><select id="q-trn" class="form-control">${trainingOpts}</select></div>
        <div class="form-group"><label class="form-label">Pertanyaan</label><textarea id="q-text" class="form-control" rows="2" required></textarea></div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Pilihan A</label><input type="text" id="q-opt0" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan B</label><input type="text" id="q-opt1" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan C</label><input type="text" id="q-opt2" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan D</label><input type="text" id="q-opt3" class="form-control" required /></div>
        </div>
        <div class="form-group">
          <label class="form-label">Jawaban Benar</label>
          <select id="q-ans" class="form-control">
            <option value="0">Pilihan A</option>
            <option value="1">Pilihan B</option>
            <option value="2">Pilihan C</option>
            <option value="3">Pilihan D</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary">+ Tambah Soal</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Daftar Soal (${DB.exams.length})</h4>
      ${DB.exams.map((q, idx) => `
        <div style="padding:10px;border-bottom:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div style="font-size:0.85rem;"><strong>${idx + 1}.</strong> ${escapeHtml(q.question)} <span class="badge badge-success">Kunci: ${String.fromCharCode(65 + Number(q.answerIndex))}</span></div>
          <button class="btn btn-danger btn-sm" onclick="deleteExamQuestion('${q.id}')">Hapus</button>
        </div>
      `).join('')}
    </div>
  `;
}

function addNewExamQuestion(e) {
  e.preventDefault();
  DB.exams.push({
    id: 'q-' + Date.now(),
    trainingId: document.getElementById('q-trn').value,
    question: document.getElementById('q-text').value.trim(),
    options: [
      document.getElementById('q-opt0').value.trim(),
      document.getElementById('q-opt1').value.trim(),
      document.getElementById('q-opt2').value.trim(),
      document.getElementById('q-opt3').value.trim()
    ],
    answerIndex: Number(document.getElementById('q-ans').value)
  });
  syncCollection('exams');
  renderActiveTab(false);
}

function deleteExamQuestion(id) {
  DB.exams = DB.exams.filter(q => q.id !== id);
  syncCollection('exams', [id]);
  renderActiveTab(false);
}

function renderAdminFinanceTab() {
  if (!requireAdmin()) return '';
  const totalTuitionIncome = DB.users.reduce((sum, u) => sum + Number(u.paymentAmount || 0), 0);
  const manualIncome = (DB.finance || []).filter(f => f.type === 'income').reduce((s, f) => s + Number(f.amount || 0), 0);
  const totalExpense = (DB.finance || []).filter(f => f.type === 'expense').reduce((s, f) => s + Number(f.amount || 0), 0);
  const netBalance = (totalTuitionIncome + manualIncome) - totalExpense;

  return `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <h3 style="font-size:1.12rem;">Keuangan & Pembayaran</h3>
        <button class="btn btn-outline btn-sm" onclick="printFinanceLedger()">Cetak Laporan</button>
      </div>

      <div class="grid-3" style="margin-bottom:16px;">
        <div style="background:rgba(5,150,105,0.1);padding:14px;border-radius:14px;border:1px solid #059669;">
          <div style="font-size:0.75rem;color:#059669;font-weight:700;">Total Pemasukan</div>
          <div style="font-size:1.2rem;font-weight:800;color:#059669;">Rp ${formatRupiah(totalTuitionIncome + manualIncome)}</div>
        </div>
        <div style="background:rgba(220,38,38,0.1);padding:14px;border-radius:14px;border:1px solid #dc2626;">
          <div style="font-size:0.75rem;color:#dc2626;font-weight:700;">Total Pengeluaran</div>
          <div style="font-size:1.2rem;font-weight:800;color:#dc2626;">Rp ${formatRupiah(totalExpense)}</div>
        </div>
        <div style="background:var(--primary-soft);padding:14px;border-radius:14px;border:1px solid var(--primary);">
          <div style="font-size:0.75rem;color:var(--primary);font-weight:700;">Saldo Bersih</div>
          <div style="font-size:1.2rem;font-weight:800;color:var(--primary);">Rp ${formatRupiah(netBalance)}</div>
        </div>
      </div>

      <h4 style="font-size:0.95rem;margin-bottom:8px;">Pembayaran Peserta</h4>
      <div class="table-responsive" style="margin-bottom:18px;">
        <table class="data-table">
          <thead><tr><th>Peserta</th><th>Program</th><th>Nominal Dibayar (Rp)</th><th>Status</th><th>Kwitansi</th></tr></thead>
          <tbody>
            ${DB.users.filter(u => u.role !== 'admin').map(u => {
              const trn = DB.trainings.find(t => t.id === u.trainingId);
              return `
                <tr>
                  <td><strong>${escapeHtml(u.fullName)}</strong><br/><span style="font-size:0.73rem;">${escapeHtml(u.angkatan || '')}</span></td>
                  <td style="font-size:0.78rem;">${trn ? escapeHtml(trn.title) : '-'}</td>
                  <td><input type="number" value="${u.paymentAmount || 0}" style="width:120px;padding:4px 7px;border-radius:7px;border:1px solid var(--border-subtle);" onchange="updateUserPayment('${u.id}', this.value, null)" /></td>
                  <td>
                    <select style="padding:4px 7px;border-radius:7px;border:1px solid var(--border-subtle);" onchange="updateUserPayment('${u.id}', null, this.value)">
                      <option value="Belum Lunas" ${u.paymentStatus === 'Belum Lunas' ? 'selected' : ''}>Belum Lunas</option>
                      <option value="Menunggu Konfirmasi" ${u.paymentStatus === 'Menunggu Konfirmasi' ? 'selected' : ''}>Menunggu Konfirmasi</option>
                      <option value="Cicilan" ${u.paymentStatus === 'Cicilan' ? 'selected' : ''}>Cicilan</option>
                      <option value="Lunas" ${u.paymentStatus === 'Lunas' ? 'selected' : ''}>Lunas</option>
                    </select>
                  </td>
                  <td><button class="btn btn-outline btn-sm" onclick="printUserReceipt('${u.id}')">Cetak</button></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <h4 style="font-size:0.95rem;margin-bottom:8px;">Catat Transaksi</h4>
      <form onsubmit="addFinanceRecord(event)" class="grid-3" style="align-items:end;margin-bottom:14px;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Jenis</label>
          <select id="fin-type" class="form-control">
            <option value="expense">Pengeluaran</option>
            <option value="income">Pemasukan Lain</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Keterangan</label>
          <input type="text" id="fin-title" class="form-control" required />
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Nominal (Rp)</label>
          <input type="number" id="fin-amount" class="form-control" required />
        </div>
        <button type="submit" class="btn btn-primary">Simpan</button>
      </form>

      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Tanggal</th><th>Jenis</th><th>Keterangan</th><th>Nominal</th><th>Aksi</th></tr></thead>
          <tbody>
            ${(DB.finance || []).map(f => `
              <tr>
                <td>${f.date}</td>
                <td><span class="badge ${f.type === 'income' ? 'badge-success' : 'badge-danger'}">${f.type === 'income' ? 'Masuk' : 'Keluar'}</span></td>
                <td>${escapeHtml(f.title)}</td>
                <td>Rp ${formatRupiah(f.amount)}</td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteFinanceRecord('${f.id}')">✕</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function updateUserPayment(userId, amountVal, statusVal) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  if (amountVal !== null) u.paymentAmount = Number(amountVal || 0);
  if (statusVal !== null) u.paymentStatus = statusVal;
  syncCollection('users');
  renderActiveTab(false);
}

function addFinanceRecord(e) {
  e.preventDefault();
  DB.finance.unshift({
    id: 'fin-' + Date.now(),
    type: document.getElementById('fin-type').value,
    title: document.getElementById('fin-title').value.trim(),
    amount: Number(document.getElementById('fin-amount').value || 0),
    date: new Date().toLocaleDateString('id-ID')
  });
  syncCollection('finance');
  renderActiveTab(false);
}

function deleteFinanceRecord(id) {
  DB.finance = DB.finance.filter(f => f.id !== id);
  syncCollection('finance', [id]);
  renderActiveTab(false);
}

function printUserReceipt(userId) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  const trn = DB.trainings.find(t => t.id === u.trainingId);
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = `
    <div style="padding:28px;font-family:sans-serif;max-width:680px;margin:0 auto;border:2px solid #0f4c81;border-radius:14px;">
      <h2 style="color:#0f4c81;margin-bottom:4px;">${escapeHtml(DB.settings.companyName)}</h2>
      <div style="font-size:12px;color:#475569;margin-bottom:14px;">${escapeHtml(DB.settings.address)}</div>
      <hr/>
      <h3 style="margin:14px 0;">KWITANSI PEMBAYARAN</h3>
      <p><strong>Telah Terima Dari:</strong> ${escapeHtml(u.fullName)} (${escapeHtml(u.regNumber)})</p>
      <p><strong>Untuk Pembayaran:</strong> ${trn ? escapeHtml(trn.title) : 'Pelatihan Klinis'}</p>
      <p><strong>Nominal:</strong> Rp ${formatRupiah(u.paymentAmount || 0)} (${escapeHtml(u.paymentStatus)})</p>
      <p><strong>Tanggal:</strong> ${new Date().toLocaleDateString('id-ID')}</p>
      <div style="text-align:right;margin-top:24px;">
        <div>${escapeHtml(DB.settings.certCity)}, ${new Date().toLocaleDateString('id-ID')}</div>
        <div style="height:48px;"></div>
        <strong>${escapeHtml(DB.settings.certLeftName)}</strong>
      </div>
    </div>
  `;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

function printFinanceLedger() {
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = `
    <div style="padding:24px;font-family:sans-serif;">
      <h2>Laporan Keuangan — ${escapeHtml(DB.settings.companyName)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;">
        <thead><tr style="background:#0f4c81;color:#fff;"><th style="padding:6px;border:1px solid #ccc;">Tanggal</th><th style="padding:6px;border:1px solid #ccc;">Jenis</th><th style="padding:6px;border:1px solid #ccc;">Keterangan</th><th style="padding:6px;border:1px solid #ccc;">Nominal</th></tr></thead>
        <tbody>
          ${(DB.finance || []).map(f => `<tr><td style="padding:6px;border:1px solid #ccc;">${f.date}</td><td style="padding:6px;border:1px solid #ccc;">${f.type}</td><td style="padding:6px;border:1px solid #ccc;">${escapeHtml(f.title)}</td><td style="padding:6px;border:1px solid #ccc;">Rp ${formatRupiah(f.amount)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

function renderAdminMediaTab() {
  if (!requireAdmin()) return '';
  return `
    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Berita & Pengumuman</h3>
      <form onsubmit="addNewsItem(event)">
        <div class="form-group"><label class="form-label">Judul Berita</label><input type="text" id="news-title" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Ringkasan</label><input type="text" id="news-sum" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Isi Berita</label><textarea id="news-body" class="form-control" rows="3" required></textarea></div>
        <div class="form-group"><label class="form-label">Foto</label><input type="file" id="news-img" accept="image/*" class="form-control" /></div>
        <button type="submit" class="btn btn-primary">Terbitkan</button>
      </form>

      <div style="margin-top:16px;">
        ${(DB.news || []).map(n => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid var(--border-subtle);">
            <div><strong>${escapeHtml(n.title)}</strong> <span style="font-size:0.75rem;color:var(--text-muted);">(${n.date})</span></div>
            <button class="btn btn-danger btn-sm" onclick="deleteNewsItem('${n.id}')">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Galeri Kegiatan</h3>
      <form onsubmit="addGalleryItem(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Keterangan</label><input type="text" id="gal-cap" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Foto</label><input type="file" id="gal-img" accept="image/*" class="form-control" required /></div>
        </div>
        <button type="submit" class="btn btn-accent">+ Tambah Foto</button>
      </form>

      <div class="gallery-precision-grid" style="margin-top:16px;">
        ${(DB.gallery || []).map(g => `
          <div class="gallery-tile">
            <img src="${g.imageUrl}" />
            <button class="btn btn-danger btn-sm" style="position:absolute;top:6px;right:6px;" onclick="deleteGalleryItem('${g.id}')">✕</button>
            <div class="gallery-tile-caption">${escapeHtml(g.caption)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

async function addNewsItem(e) {
  e.preventDefault();
  let img = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80';
  const file = document.getElementById('news-img').files[0];
  if (file) img = await compressImageFile(file, 760, 0.76);
  DB.news.unshift({
    id: 'news-' + Date.now(),
    title: document.getElementById('news-title').value.trim(),
    date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    imageUrl: img,
    summary: document.getElementById('news-sum').value.trim(),
    content: document.getElementById('news-body').value.trim()
  });
  syncCollection('news');
  renderActiveTab(false);
}

function deleteNewsItem(id) {
  DB.news = DB.news.filter(n => n.id !== id);
  syncCollection('news', [id]);
  renderActiveTab(false);
}

async function addGalleryItem(e) {
  e.preventDefault();
  const file = document.getElementById('gal-img').files[0];
  if (!file) return;
  const img = await compressImageFile(file, 640, 0.76);
  DB.gallery.unshift({
    id: 'gal-' + Date.now(),
    caption: document.getElementById('gal-cap').value.trim(),
    imageUrl: img
  });
  syncCollection('gallery');
  renderActiveTab(false);
}

function deleteGalleryItem(id) {
  DB.gallery = DB.gallery.filter(g => g.id !== id);
  syncCollection('gallery', [id]);
  renderActiveTab(false);
}

function renderAdminEnterpriseTab() {
  if (!requireAdmin()) return '';
  const s = DB.settings;
  return `
    <div class="card-box">
      <h3 style="font-size:1.12rem;margin-bottom:14px;">Pengaturan Telenursing AI & Praktik Mandiri</h3>
      <form onsubmit="saveEnterpriseSettings(event)">
        <div class="form-group">
          <label class="form-label">Google Gemini API Key (Opsional — untuk AI Telenursing Cloud)</label>
          <input type="password" id="ent-gemini-key" class="form-control" value="${escapeHtml(s.geminiApiKey || '')}" placeholder="AIzaSy... (Kosongkan untuk memakai Mesin AI Klinis Bawaan)" />
        </div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Tarif Telenursing (Rp)</label><input type="number" id="ent-tele-fee" class="form-control" value="${s.telenursingFee}" /></div>
          <div class="form-group"><label class="form-label">WhatsApp Ners Konsultan</label><input type="text" id="ent-tele-wa" class="form-control" value="${escapeHtml(s.telenursingWA)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Catatan Default Telenursing</label><textarea id="ent-tele-rep" class="form-control" rows="2">${escapeHtml(s.telenursingDefaultReply)}</textarea></div>
        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Biaya Pendaftaran Praktik Mandiri (Rp)</label><input type="number" id="ent-fut-reg" class="form-control" value="${s.futureRegFee}" /></div>
          <div class="form-group"><label class="form-label">Iuran Harian (Rp)</label><input type="number" id="ent-fut-day" class="form-control" value="${s.futureDailyFee}" /></div>
          <div class="form-group"><label class="form-label">Iuran Mingguan (Rp)</label><input type="number" id="ent-fut-wk" class="form-control" value="${s.futureWeeklyFee}" /></div>
          <div class="form-group"><label class="form-label">Iuran Bulanan (Rp)</label><input type="number" id="ent-fut-mo" class="form-control" value="${s.futureMonthlyFee}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Rekening Tujuan</label><input type="text" id="ent-fut-acc" class="form-control" value="${escapeHtml(s.futureBillingAccount)}" /></div>
        <button type="submit" class="btn btn-primary">Simpan</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Verifikasi Setoran Praktik Mandiri</h4>
      ${(DB.future_invest || []).length === 0 ? `<p style="font-size:0.83rem;color:var(--text-muted);">Belum ada pengajuan.</p>` :
        `<div class="table-responsive"><table class="data-table">
          <thead><tr><th>Peserta</th><th>Skema</th><th>Nominal</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${DB.future_invest.map(f => `
              <tr>
                <td>${escapeHtml(f.userName)}</td>
                <td>${escapeHtml(f.frequency)}</td>
                <td>Rp ${formatRupiah(f.amount)}</td>
                <td><span class="badge ${f.status === 'Terverifikasi' ? 'badge-success' : 'badge-warning'}">${f.status}</span></td>
                <td>
                  ${f.status !== 'Terverifikasi' ? `<button class="btn btn-success btn-sm" onclick="verifyFutureDeposit('${f.id}')">Verifikasi</button>` : '✓'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table></div>`
      }
    </div>
  `;
}

function saveEnterpriseSettings(e) {
  e.preventDefault();
  const s = DB.settings;
  s.geminiApiKey = document.getElementById('ent-gemini-key').value.trim();
  s.telenursingFee = Number(document.getElementById('ent-tele-fee').value || 0);
  s.telenursingWA = document.getElementById('ent-tele-wa').value.trim();
  s.telenursingDefaultReply = document.getElementById('ent-tele-rep').value.trim();
  s.futureRegFee = Number(document.getElementById('ent-fut-reg').value || 0);
  s.futureDailyFee = Number(document.getElementById('ent-fut-day').value || 0);
  s.futureWeeklyFee = Number(document.getElementById('ent-fut-wk').value || 0);
  s.futureMonthlyFee = Number(document.getElementById('ent-fut-mo').value || 0);
  s.futureBillingAccount = document.getElementById('ent-fut-acc').value.trim();
  syncCollection('settings');
  showMicroToast('Tersimpan', 'Pengaturan layanan & AI diperbarui.');
}

function verifyFutureDeposit(id) {
  const item = DB.future_invest.find(x => x.id === id);
  if (item) {
    item.status = 'Terverifikasi';
    syncCollection('future_invest');
    renderActiveTab(false);
  }
}

// ==========================================================================
// 20. UTILITIES, MODAL & INITIALIZATION
// ==========================================================================
function showModal(innerHtml) {
  const backdrop = document.getElementById('global-modal');
  const body = document.getElementById('global-modal-body');
  body.innerHTML = innerHtml;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('global-modal').classList.add('hidden');
}

function closeModalOnBackdrop(e) {
  if (e.target.id === 'global-modal') closeModal();
}

function formatRupiah(num) {
  return Number(num || 0).toLocaleString('id-ID');
}

function formatPhoneWA(raw) {
  let clean = String(raw || '').replace(/[^0-9]/g, '');
  if (clean.startsWith('0')) clean = '62' + clean.slice(1);
  return clean || DB.settings.phoneWA;
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractYouTubeId(url) {
  const reg = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const m = url.match(reg);
  return m ? m[1] : '';
}
window.addEventListener('online', () => {
  if (pendingSyncCollections.size > 0) {
    flushPendingCollections();
  } else {
    pullFromCloud(true);
  }
});

window.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              pushAppNotification('Pembaruan Aplikasi', 'Versi baru aplikasi siap digunakan. Muat ulang halaman untuk menerapkan.', '', true);
            }
          });
        }
      });
    }).catch(() => {});

    navigator.serviceWorker.addEventListener('message', (ev) => {
      if (ev.data && ev.data.type === 'TRIGGER_BG_POLL') {
        pullFromCloud(true);
      }
    });
  }

  applyDynamicBranding();
  initMusicProgressListeners();

 const urlParams = new URLSearchParams(window.location.search);
  const verifyParam = urlParams.get('verify');
  const sharedPostParam = urlParams.get('post');

  if (currentUser) {
    const validUser = DB.users.find(u => u.id === currentUser.id);
    if (validUser) {
      currentUser = validUser;
      enterWorkspace();
    } else {
      saveSession(null);
      renderLandingPage();
    }
  } else {
    renderLandingPage();
  }

  if (verifyParam) {
    openVerifyModal(verifyParam);
  }

  pullFromCloud(true).then(() => {
    if (sharedPostParam) {
      handleIncomingSharedPost(sharedPostParam);
    }
  });
});

function handleIncomingSharedPost(postId) {
  const p = (DB.posts || []).find(x => x.id === postId);
  if (!p) return;

  window.history.replaceState(null, '', window.location.href.split('?')[0]);

  if (currentUser) {
    switchTab('hailink', false);
    setTimeout(() => {
      const cardEl = document.getElementById('post-card-' + postId);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        cardEl.style.boxShadow = '0 0 0 3px var(--primary)';
        setTimeout(() => { cardEl.style.boxShadow = ''; }, 3000);
      }
    }, 150);
  } else {
    showModal(`
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <img src="${p.authorPhoto || getDefaultAvatar(p.authorName)}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;" />
        <div>
          <div style="font-weight:700;font-size:0.92rem;">${escapeHtml(p.authorName)}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(p.authorBatch || '')} • ${escapeHtml(DB.settings.appName)}</div>
        </div>
      </div>
      <p style="font-size:0.9rem;white-space:pre-line;line-height:1.6;margin-bottom:10px;">${escapeHtml(p.caption)}</p>
      ${p.imageUrl ? `<img src="${p.imageUrl}" style="width:100%;max-height:320px;object-fit:cover;border-radius:12px;margin-bottom:12px;" />` : ''}
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Tutup</button>
        <button class="btn btn-primary btn-sm" onclick="closeModal();openLoginModal();">Masuk untuk Komentar</button>
      </div>
    `);
  }
}
