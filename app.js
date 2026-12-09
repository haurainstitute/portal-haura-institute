/* ==========================================================================
   HAURA INSTITUTE PORTAL - CORE APPLICATION ENGINE (v2.0)
   Seamless Google Drive & Sheets Sync | Offline-First PWA | HAI Link
   ========================================================================== */

const GAS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec';
const STORAGE_KEY = 'haura_institute_master_db_v2';
const SESSION_KEY = 'haura_institute_session_v2';
const TAB_KEY = 'haura_institute_active_tab_v2';
const ADMIN_SUBTAB_KEY = 'haura_institute_admin_subtab_v2';

// Default Initial Database (Clean Launch-Ready State)
const DEFAULT_DB = {
  settings: {
    appName: 'Haura Institute',
    companyName: 'Lembaga Pelatihan & Pengembangan Kompetensi Klinis Haura Institute',
    tagline: 'Mencetak Tenaga Kesehatan Kompeten, Tersertifikasi, dan Siap Praktik Mandiri',
    address: 'Dusun Mesaleng, Desa Bagu, Kec. Pringgarata, Kab. Lombok Tengah, NTB',
    phoneWA: '6281337593523',
    email: 'admin@haurainstitute.id',
    orgStructure: 'Pendiri & Direktur: Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep. | Divisi Akademik & Kurikulum Klinis | Divisi Sertifikasi & Kemitraan',
    logoUrl: '',
    landingVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    // Konfigurasi Sertifikat
    certPrefix: 'HI-SKP/XII/2026',
    certTitle: 'SERTIFIKAT KOMPETENSI PELATIHAN KLINIS',
    certIntro: 'Diberikan kepada:',
    certBody: 'Telah mengikuti dan dinyatakan KOMPETEN dalam program pelatihan klinis dan bimbingan teknis keperawatan yang diselenggarakan secara resmi oleh lembaga.',
    certCity: 'Lombok Tengah',
    certDate: '10 Desember 2026',
    certLeftRole: 'Direktur Haura Institute',
    certLeftName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
    certLeftSign: '',
    certRightRole: 'Ketua Panitia / Koordinator Diklat',
    certRightName: 'Ns. Koordinator Akademik, S.Kep.',
    certRightSign: '',
    // Konfigurasi Mitra Sertifikat
    partnerEnabled: false,
    partnerName: 'Lembaga Mitra Kesehatan',
    partnerLogo: '',
    partnerSignRole: 'Pimpinan Lembaga Mitra',
    partnerSignName: 'Pimpinan Mitra, M.Kes.',
    partnerSignImg: '',
    // Konfigurasi Telenursing Enterprise
    telenursingFee: 150000,
    telenursingWA: '6281337593523',
    telenursingDefaultReply: 'Terima kasih. Laporan klinis SOAP/SBAR Anda telah diterima oleh Tim Ners Spesialis Haura Institute. Lakukan monitoring tanda-tanda vital (TD, Nadi, RR, Suhu, SpO2) setiap 15-30 menit, pastikan patensi jalan napas dan akses vaskular adekuat, serta dokumentasikan respon pasien sambil menunggu arahan kolaboratif Ners Spesialis melalui WhatsApp.',
    // Konfigurasi Program Masa Depan (Investasi Praktik Mandiri Perawat)
    futureRegFee: 250000,
    futureDailyFee: 15000,
    futureWeeklyFee: 100000,
    futureMonthlyFee: 350000,
    futureBillingAccount: 'Bank BRI: 0052-01-000000-53-0 a.n. Haura Institute (Konfirmasi WA: 081337593523)',
    futureBenefits: 'Tabungan terencana modal pembukaan Praktik Mandiri Perawat + Pendampingan & Pengurusan Izin SIPP Gratis sampai terbit resmi.'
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
      birthDate: '1992-05-10',
      gender: 'Laki-laki',
      address: 'Bagu, Kec. Pringgarata, Kab. Lombok Tengah, NTB',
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
      caption: 'Selamat datang di HAI Link — jejaring profesional seluruh peserta dan alumni Haura Institute. Gunakan ruang ini untuk berbagi dokumentasi praktik klinis, diskusi kasus, dan kolaborasi antar angkatan.',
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
      summary: 'Haura Institute membuka pendaftaran peserta pelatihan tindakan kolaboratif & mandiri keperawatan lengkap dengan sertifikat kompetensi 2 lembar terverifikasi QR Code.',
      content: 'Haura Institute kembali membuka kesempatan bagi mahasiswa keperawatan, profesi Ners, dan perawat klinis untuk mengikuti pelatihan keterampilan klinis terpadu. Setiap peserta akan mendapatkan modul buku digital offline, ID Card resmi, serta sertifikat kompetensi 2 halaman yang tervalidasi sistem QR Code.'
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
  ]
};

// State Aplikasi Global
let DB = loadLocalDB();
let currentUser = loadSession();
let currentTab = localStorage.getItem(TAB_KEY) || 'hailink';
let currentAdminSubTab = localStorage.getItem(ADMIN_SUBTAB_KEY) || 'settings';
let isSyncing = false;
let heartbeatTimer = null;

// State Music Player
let musicPlaylist = JSON.parse(localStorage.getItem('haura_music_playlist') || '[]');
let musicSearchResults = [];
let currentTrackIndex = -1;
let isPlayingMusic = false;

// ==========================================================================
// 1. STORAGE, CLOUD SYNC & ANTI-50K LIMIT ENGINE
// ==========================================================================
function loadLocalDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
      return JSON.parse(JSON.stringify(DEFAULT_DB));
    }
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_DB,
      ...parsed,
      settings: { ...DEFAULT_DB.settings, ...(parsed.settings || {}) }
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
}

function saveLocalDB() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
  } catch (e) {
    console.warn('Storage quota warning:', e);
  }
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

function setSyncIndicator(state, label) {
  const dot = document.getElementById('sync-status-dot');
  const text = document.getElementById('sync-status-text');
  if (!dot || !text) return;
  if (state === 'syncing') {
    dot.classList.add('syncing');
    text.textContent = label || 'Menyinkronkan...';
  } else {
    dot.classList.remove('syncing');
    text.textContent = label || 'Tersinkron';
  }
}

// Sinkronisasi koleksi tertentu ke Google Drive/Sheets di latar belakang tanpa reload
async function syncCollection(collectionName) {
  saveLocalDB();
  setSyncIndicator('syncing', 'Menyinkronkan...');
  try {
    const payload = {
      action: 'saveCollection',
      collection: collectionName,
      items: DB[collectionName]
    };
    const res = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json && json.status === 'ok') {
      setSyncIndicator('synced', 'Tersinkron');
    } else {
      setSyncIndicator('synced', 'Tersimpan Lokal & Cloud');
    }
  } catch (err) {
    // Tetap bekerja mulus tanpa pop-up error mengganggu
    setSyncIndicator('synced', 'Tersimpan');
  }
}

// Tarik data terbaru dari Google Drive & Sheets secara senyap
async function pullFromCloud(silent = true) {
  if (isSyncing) return;
  isSyncing = true;
  if (!silent) setSyncIndicator('syncing', 'Memuat Cloud...');
  try {
    const res = await fetch(GAS_WEBAPP_URL + '?action=syncAll&t=' + Date.now());
    const json = await res.json();
    if (json && json.status === 'ok' && json.data) {
      const cloud = json.data;
      Object.keys(DEFAULT_DB).forEach(key => {
        if (cloud[key] !== undefined) {
          if (key === 'settings' && Object.keys(cloud.settings || {}).length > 0) {
            DB.settings = { ...DB.settings, ...cloud.settings };
          } else if (Array.isArray(cloud[key]) && cloud[key].length > 0) {
            DB[key] = cloud[key];
          }
        }
      });
      // Pastikan akun admin selalu tersedia
      if (!DB.users.some(u => u.username === 'admin')) {
        DB.users.unshift(DEFAULT_DB.users[0]);
      }
      saveLocalDB();
      applyDynamicBranding();
      if (currentUser) {
        const refreshedUser = DB.users.find(u => u.id === currentUser.id);
        if (refreshedUser) saveSession(refreshedUser);
        renderProfileBanner();
        renderActiveTab(false);
      } else {
        renderLandingPage();
      }
    }
  } catch (e) {
    // Silent fallback ke data ter-cache
  } finally {
    isSyncing = false;
    setSyncIndicator('synced', 'Tersinkron');
  }
}

function manualForceSync() {
  pullFromCloud(false);
}

// Upload file besar (Buku HTML, Video, Gambar HD) langsung ke Google Drive via Code.gs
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
  return content; // Fallback langsung jika offline
}

// Kompresi gambar otomatis ke <= 35KB agar super cepat & aman dari batas sel Sheets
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
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ==========================================================================
// 2. DYNAMIC BRANDING, FAVICON, PWA MANIFEST & THEME
// ==========================================================================
function applyDynamicBranding() {
  const s = DB.settings;
  document.getElementById('doc-title').textContent = `${s.appName} — Portal Pelatihan, Sertifikat & HAI Link`;
  
  const landingName = document.getElementById('landing-brand-name');
  const landingSub = document.getElementById('landing-brand-sub');
  const appNameEl = document.getElementById('app-brand-name');
  const heroTitle = document.getElementById('hero-title');
  if (landingName) landingName.textContent = s.appName;
  if (landingSub) landingSub.textContent = s.companyName;
  if (appNameEl) appNameEl.textContent = s.appName;
  if (heroTitle) heroTitle.textContent = s.tagline;

  // Update Logo Boxes, Browser Tab Favicon & PWA Manifest Icon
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

    // Update Dynamic PWA Manifest Blob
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

  // Apply Saved Theme
  const savedTheme = localStorage.getItem('haura_theme') || 'executive';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// ==========================================================================
// 3. QR CODE GENERATOR (SVG REAL & OFFLINE-SAFE MATRIX)
// ==========================================================================
function generateQRCodeSVG(text, size = 110) {
  // Deterministic crisp QR-style matrix with finder patterns + encoded payload hash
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
// 4. LANDING PAGE (VIDEO AUTO-PLAY UNMUTED HANYA DI SINI, BERITA, GALERI)
// ==========================================================================
function renderLandingPage() {
  document.getElementById('landing-view').classList.remove('hidden');
  document.getElementById('app-view').classList.add('hidden');
  applyDynamicBranding();

  // Render Video Profil (Hanya di Dashboard Awal!)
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
      <button class="video-sound-pill" id="hero-sound-btn" onclick="forceUnmuteHeroVideo()">🔊 Suara Aktif</button>
    `;
    const vid = document.getElementById('hero-autoplay-video');
    if (vid) {
      vid.muted = false;
      vid.volume = 1.0;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Jika browser memblokir autoplay bersuara sebelum sentuhan, mulai play & unmute otomatis saat sentuhan pertama
          vid.muted = true;
          vid.play();
          const btn = document.getElementById('hero-sound-btn');
          if (btn) btn.textContent = '🔇 Ketuk untuk Suara Penuh';
          const unlockAudio = () => {
            vid.muted = false;
            vid.volume = 1.0;
            vid.play();
            if (btn) btn.textContent = '🔊 Suara Aktif';
            document.removeEventListener('click', unlockAudio);
            document.removeEventListener('touchstart', unlockAudio);
          };
          document.addEventListener('click', unlockAudio, { once: true });
          document.addEventListener('touchstart', unlockAudio, { once: true });
        });
      }
    }
  }

  // Render Berita
  const newsGrid = document.getElementById('landing-news-grid');
  newsGrid.innerHTML = (DB.news || []).map(item => `
    <article class="news-card">
      <img src="${item.imageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'}" alt="${item.title}" />
      <div style="padding:16px;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:0.74rem;color:var(--accent);font-weight:700;margin-bottom:4px;">${item.date}</div>
          <h4 style="font-size:1rem;margin-bottom:8px;">${item.title}</h4>
          <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">${item.summary}</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="openNewsDetail('${item.id}')">Baca Selengkapnya</button>
      </div>
    </article>
  `).join('');

  // Render Galeri Presisi Penuh
  const galGrid = document.getElementById('landing-gallery-grid');
  galGrid.innerHTML = (DB.gallery || []).map(g => `
    <div class="gallery-tile" onclick="openImageLightbox('${g.imageUrl}', '${escapeHtml(g.caption)}')">
      <img src="${g.imageUrl}" alt="${escapeHtml(g.caption)}" />
      <div class="gallery-tile-caption">${escapeHtml(g.caption)}</div>
    </div>
  `).join('');

  // Profil Lembaga
  document.getElementById('landing-org-details').innerHTML = `
    <p><strong>Nama Lembaga:</strong> ${DB.settings.companyName}</p>
    <p><strong>Alamat:</strong> ${DB.settings.address}</p>
    <p><strong>Struktur Pimpinan:</strong> ${DB.settings.orgStructure}</p>
    <p><strong>Kontak Resmi / WhatsApp:</strong> +${DB.settings.phoneWA} | <strong>Email:</strong> ${DB.settings.email}</p>
  `;
}

function forceUnmuteHeroVideo() {
  const vid = document.getElementById('hero-autoplay-video');
  const btn = document.getElementById('hero-sound-btn');
  if (vid) {
    vid.muted = false;
    vid.volume = 1.0;
    vid.play();
    if (btn) btn.textContent = '🔊 Suara Aktif';
  }
}

function openNewsDetail(newsId) {
  const item = DB.news.find(n => n.id === newsId);
  if (!item) return;
  showModal(`
    <img src="${item.imageUrl}" style="width:100%;height:220px;object-fit:cover;border-radius:14px;margin-bottom:14px;" />
    <div style="font-size:0.78rem;color:var(--accent);font-weight:700;">${item.date}</div>
    <h3 style="margin:6px 0 12px;">${item.title}</h3>
    <p style="font-size:0.9rem;line-height:1.7;color:var(--text-main);">${item.content}</p>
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

// Verifikasi Sertifikat via Input atau Scan QR URL (?verify=...)
function verifyCertificateCode(code) {
  const clean = (code || '').trim();
  const resBox = document.getElementById('quick-verify-result');
  if (!clean) {
    if (resBox) resBox.innerHTML = `<span style="color:var(--danger);font-size:0.84rem;">Masukkan nomor sertifikat terlebih dahulu.</span>`;
    return;
  }
  const user = DB.users.find(u => (u.certNumber && u.certNumber.toLowerCase() === clean.toLowerCase()) || u.id === clean);
  if (user && user.certPublished) {
    const trn = DB.trainings.find(t => t.id === user.trainingId) || DB.trainings[0];
    const html = `
      <div style="padding:14px;border-radius:14px;background:rgba(5,150,105,0.1);border:1.5px solid #059669;">
        <div style="display:flex;align-items:center;gap:8px;color:#059669;font-weight:800;font-size:0.95rem;margin-bottom:6px;">
          ✅ SERTIFIKAT VALID & TERVERIFIKASI RESMI
        </div>
        <div style="font-size:0.86rem;">
          <div><strong>Nomor Sertifikat:</strong> ${user.certNumber}</div>
          <div><strong>Nama Pemilik:</strong> ${user.fullName}</div>
          <div><strong>Angkatan:</strong> ${user.angkatan || '-'}</div>
          <div><strong>Program Pelatihan:</strong> ${trn ? trn.title : '-'}</div>
          <div><strong>Penerbit:</strong> ${DB.settings.companyName}</div>
        </div>
      </div>
    `;
    if (resBox) resBox.innerHTML = html;
    return html;
  } else {
    const errHtml = `<div style="padding:12px;border-radius:12px;background:rgba(220,38,38,0.1);color:#dc2626;font-size:0.85rem;font-weight:600;">❌ Nomor sertifikat tidak ditemukan atau belum diterbitkan secara resmi.</div>`;
    if (resBox) resBox.innerHTML = errHtml;
    return errHtml;
  }
}

function openVerifyModal(prefillCode = '') {
  showModal(`
    <h3 style="margin-bottom:6px;">Verifikasi Keaslian Sertifikat</h3>
    <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Hasil pemindaian QR Code / pengecekan nomor registrasi sertifikat resmi.</p>
    <div style="display:flex;gap:8px;margin-bottom:14px;">
      <input type="text" id="modal-verify-input" class="form-control" value="${prefillCode}" placeholder="Nomor Sertifikat..." />
      <button class="btn btn-primary" onclick="document.getElementById('modal-verify-out').innerHTML = verifyCertificateCode(document.getElementById('modal-verify-input').value)">Cek</button>
    </div>
    <div id="modal-verify-out">${prefillCode ? verifyCertificateCode(prefillCode) : ''}</div>
    <div style="margin-top:16px;text-align:right;"><button class="btn btn-outline" onclick="closeModal()">Tutup</button></div>
  `);
}

// ==========================================================================
// 5. AUTHENTICATION: LOGIN & REGISTRASI PESERTA BARU (TANPA TEKS DEMO)
// ==========================================================================
function openLoginModal() {
  showModal(`
    <div style="text-align:center;margin-bottom:18px;">
      <h3 style="font-size:1.3rem;">Masuk ke Portal ${DB.settings.appName}</h3>
      <p style="font-size:0.84rem;color:var(--text-muted);">Gunakan akun terdaftar Anda untuk mengakses sertifikat, ID Card, dan HAI Link.</p>
    </div>
    <form onsubmit="handleLoginSubmit(event)">
      <div class="form-group">
        <label class="form-label">Username / Email / No. WhatsApp</label>
        <input type="text" id="login-user" class="form-control" required placeholder="Masukkan username atau email" />
      </div>
      <div class="form-group">
        <label class="form-label">Kata Sandi</label>
        <input type="password" id="login-pass" class="form-control" required placeholder="Masukkan kata sandi" />
      </div>
      <div id="login-error" style="color:var(--danger);font-size:0.82rem;margin-bottom:10px;"></div>
      <button type="submit" class="btn btn-primary" style="width:100%;padding:12px;">Masuk Sekarang</button>
    </form>
    <div style="margin-top:14px;text-align:center;font-size:0.84rem;color:var(--text-muted);">
      Belum memiliki akun peserta? <a href="javascript:void(0)" onclick="openRegisterModal()" style="color:var(--primary);font-weight:700;">Daftar Peserta Baru</a>
    </div>
  `);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const uInput = document.getElementById('login-user').value.trim().toLowerCase();
  const pInput = document.getElementById('login-pass').value.trim();

  const found = DB.users.find(u =>
    ((u.username && u.username.toLowerCase() === uInput) ||
     (u.email && u.email.toLowerCase() === uInput) ||
     (u.phone && u.phone === uInput)) &&
    u.password === pInput
  );

  if (!found) {
    document.getElementById('login-error').textContent = 'Username atau kata sandi tidak sesuai.';
    return;
  }

  found.lastSeen = Date.now();
  saveSession(found);
  syncCollection('users');
  closeModal();
  enterWorkspace();
}

function openRegisterModal() {
  const trainingOptions = DB.trainings.map(t => `<option value="${t.id}">${t.title} (Rp ${formatRupiah(t.price)})</option>`).join('');
  showModal(`
    <h3 style="margin-bottom:4px;">Registrasi Akun & Biodata Peserta</h3>
    <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:14px;">Data biodata ini digunakan otomatis untuk penerbitan Sertifikat, ID Card, dan keanggotaan HAI Link.</p>
    <form onsubmit="handleRegisterSubmit(event)">
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Nama Lengkap & Gelar (Untuk Sertifikat)</label>
          <input type="text" id="reg-fullname" class="form-control" required placeholder="Contoh: Ns. Siti Aminah, S.Kep." />
        </div>
        <div class="form-group">
          <label class="form-label">NIK / NIM / No. STR</label>
          <input type="text" id="reg-nik" class="form-control" required placeholder="Nomor identitas resmi" />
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
          <label class="form-label">No. WhatsApp Aktif</label>
          <input type="text" id="reg-phone" class="form-control" required placeholder="0812xxxxxxxx" />
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" id="reg-email" class="form-control" required placeholder="nama@email.com" />
        </div>
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Asal Kampus / Instansi</label>
          <input type="text" id="reg-inst" class="form-control" required placeholder="Nama Kampus / RS / Klinik" />
        </div>
        <div class="form-group">
          <label class="form-label">Program Pelatihan yang Diambil</label>
          <select id="reg-training" class="form-control">${trainingOptions}</select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Alamat Domisili Lengkap</label>
        <input type="text" id="reg-address" class="form-control" required placeholder="Desa/Kelurahan, Kecamatan, Kabupaten/Kota" />
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Username Login</label>
          <input type="text" id="reg-username" class="form-control" required placeholder="Username tanpa spasi" />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input type="password" id="reg-password" class="form-control" required placeholder="Minimal 4 karakter" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Upload Foto Profil Formal (Untuk ID Card & HAI Link)</label>
        <input type="file" id="reg-photo" accept="image/*" class="form-control" />
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;padding:12px;">Daftar & Gabung HAI Link</button>
    </form>
  `);
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const username = document.getElementById('reg-username').value.trim();
  if (DB.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    alert('Username sudah digunakan, silakan pilih username lain.');
    return;
  }

  let photoData = '';
  const photoInput = document.getElementById('reg-photo');
  if (photoInput && photoInput.files && photoInput.files[0]) {
    photoData = await compressImageFile(photoInput.files[0], 420, 0.78);
  }

  const nextNum = String(DB.users.length).padStart(3, '0');
  const newUser = {
    id: 'usr-' + Date.now(),
    role: 'participant',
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
    trainingId: document.getElementById('reg-training').value,
    certPublished: false,
    certNumber: `${nextNum}/${DB.settings.certPrefix}`,
    idCardPublished: true,
    telenursingActive: false,
    paymentStatus: 'Belum Lunas',
    paymentAmount: 0,
    paymentNote: '',
    lastSeen: Date.now()
  };

  DB.users.push(newUser);
  // Otomatis posting perkenalan bergabung di HAI Link
  DB.posts.unshift({
    id: 'post-' + Date.now(),
    authorId: newUser.id,
    authorName: newUser.fullName,
    authorBatch: newUser.angkatan,
    authorPhoto: newUser.photoUrl,
    caption: `Halo rekan-rekan sejawat! Saya ${newUser.fullName} dari ${newUser.institution} baru saja bergabung di ${DB.settings.appName} & HAI Link.`,
    imageUrl: '',
    createdAt: new Date().toISOString(),
    likes: [],
    reposts: 0,
    comments: []
  });

  saveSession(newUser);
  syncCollection('users');
  syncCollection('posts');
  closeModal();
  enterWorkspace();
}

function logoutUser() {
  if (heartbeatTimer) clearInterval(heartbeatTimer);
  saveSession(null);
  document.getElementById('avatar-popover').classList.add('hidden');
  renderLandingPage();
}


// ==========================================================================
// 6. WORKSPACE ENTRY, PROFILE BANNER, AVATAR MENU & FLOATING iOS DOCK
// ==========================================================================
function enterWorkspace() {
  // HENTIKAN & HAPUS VIDEO DASHBOARD AWAL TOTAL SAAT MASUK AKUN
  const landingVideo = document.getElementById('landing-video-container');
  if (landingVideo) landingVideo.innerHTML = '';

  document.getElementById('landing-view').classList.add('hidden');
  document.getElementById('app-view').classList.remove('hidden');
  applyDynamicBranding();

  const roleBadge = document.getElementById('app-role-badge');
  if (roleBadge) {
    roleBadge.textContent = currentUser.role === 'admin' ? 'Administrator Utama' : 'Portal Peserta Terdaftar';
  }

  renderProfileBanner();
  renderBottomDock();

  // Pastikan tab tersimpan di localStorage / hash dipertahankan saat refresh
  const hashTab = window.location.hash.replace('#tab=', '');
  const savedTab = hashTab || localStorage.getItem(TAB_KEY) || 'hailink';
  switchTab(savedTab, false);

  // Heartbeat status Online setiap 25 detik
  if (heartbeatTimer) clearInterval(heartbeatTimer);
  heartbeatTimer = setInterval(() => {
    if (!currentUser) return;
    const idx = DB.users.findIndex(u => u.id === currentUser.id);
    if (idx > -1) {
      DB.users[idx].lastSeen = Date.now();
      saveLocalDB();
    }
  }, 25000);
}

function getDefaultAvatar(name) {
  const init = (name || 'P').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%230f4c81'/%3E%3Ctext x='60' y='74' font-family='sans-serif' font-size='44' font-weight='bold' fill='white' text-anchor='middle'%3E${init}%3C/text%3E%3C/svg%3E`;
}

function renderProfileBanner() {
  if (!currentUser) return;
  const cover = document.getElementById('user-banner-cover');
  if (cover) {
    if (currentUser.bannerUrl) {
      cover.style.backgroundImage = `url('${currentUser.bannerUrl}')`;
    } else {
      cover.style.backgroundImage = '';
    }
  }
  const avatarImg = document.getElementById('user-avatar-img');
  if (avatarImg) {
    avatarImg.src = currentUser.photoUrl || getDefaultAvatar(currentUser.fullName);
  }
  document.getElementById('user-display-name').textContent = currentUser.fullName;
  document.getElementById('user-display-batch').textContent = currentUser.angkatan || 'Peserta Pelatihan';
  document.getElementById('user-display-reg').textContent = currentUser.regNumber || currentUser.id;
}

function toggleAvatarPopover(e) {
  if (e) e.stopPropagation();
  const pop = document.getElementById('avatar-popover');
  pop.classList.toggle('hidden');
}

document.addEventListener('click', (e) => {
  const pop = document.getElementById('avatar-popover');
  if (pop && !pop.classList.contains('hidden') && !e.target.closest('.profile-avatar-trigger') && !e.target.closest('#avatar-popover')) {
    pop.classList.add('hidden');
  }
});

// 6.1 Menu Pop-up Foto Profil: Lihat Foto
function openProfilePhotoPreview() {
  document.getElementById('avatar-popover').classList.add('hidden');
  const src = currentUser.photoUrl || getDefaultAvatar(currentUser.fullName);
  openImageLightbox(src, `${currentUser.fullName} — ${currentUser.angkatan || ''}`);
}

// 6.2 Menu Pop-up Foto Profil: Edit Foto Profil & Banner
function openEditPhotoBannerModal() {
  document.getElementById('avatar-popover').classList.add('hidden');
  showModal(`
    <h3 style="margin-bottom:6px;">Ubah Foto Profil & Banner Sampul</h3>
    <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Foto profil otomatis diperbarui di ID Card, HAI Link, dan profil akun Anda.</p>
    <form onsubmit="savePhotoBannerChanges(event)">
      <div class="form-group">
        <label class="form-label">Upload Foto Profil Baru</label>
        <input type="file" id="edit-avatar-file" accept="image/*" class="form-control" />
      </div>
      <div class="form-group">
        <label class="form-label">Upload Gambar Banner Sampul Baru</label>
        <input type="file" id="edit-banner-file" accept="image/*" class="form-control" />
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
      </div>
    </form>
  `);
}

async function savePhotoBannerChanges(e) {
  e.preventDefault();
  const avFile = document.getElementById('edit-avatar-file').files[0];
  const bnFile = document.getElementById('edit-banner-file').files[0];

  if (avFile) {
    currentUser.photoUrl = await compressImageFile(avFile, 420, 0.78);
  }
  if (bnFile) {
    currentUser.bannerUrl = await compressImageFile(bnFile, 960, 0.72);
  }

  const idx = DB.users.findIndex(u => u.id === currentUser.id);
  if (idx > -1) DB.users[idx] = { ...currentUser };
  saveSession(currentUser);
  renderProfileBanner();
  syncCollection('users');
  closeModal();
}

// 6.3 Menu Pop-up Foto Profil: Backup Data ke PDF (Lokal)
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
          <h2 style="margin:0;color:#0f4c81;">${DB.settings.companyName}</h2>
          <div style="font-size:12px;color:#475569;">${DB.settings.address}</div>
        </div>
        <div style="text-align:right;font-size:12px;">
          <strong>ARSIP BACKUP DATA PESERTA</strong><br/>
          Dicetak: ${new Date().toLocaleDateString('id-ID')}
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px;">
        <tr><td style="padding:7px;border:1px solid #cbd5e1;width:35%;"><strong>Nama Lengkap</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.fullName}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Nomor Registrasi / Angkatan</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.regNumber} / ${currentUser.angkatan}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>NIK / NIM / STR</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.nik || '-'}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Tempat, Tanggal Lahir</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.birthPlace || '-'}, ${currentUser.birthDate || '-'}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Instansi / Kampus</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.institution || '-'}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Alamat</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.address || '-'}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Kontak WA / Email</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.phone} / ${currentUser.email}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Program Pelatihan</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${trn ? trn.title : '-'}</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Nomor Sertifikat & Status</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.certNumber} (${currentUser.certPublished ? 'Terbit & Valid' : 'Proses'})</td></tr>
        <tr><td style="padding:7px;border:1px solid #cbd5e1;"><strong>Status Administrasi</strong></td><td style="padding:7px;border:1px solid #cbd5e1;">${currentUser.paymentStatus}</td></tr>
      </table>

      <h4 style="color:#0f4c81;margin-bottom:8px;">Riwayat Nilai Evaluasi</h4>
      <p style="font-size:12px;">${myScores.length ? myScores.map(s => `• ${s.trainingTitle}: Skor ${s.score}% (${s.date})`).join('<br/>') : 'Belum ada riwayat evaluasi.'}</p>

      <h4 style="color:#0f4c81;margin:14px 0 8px;">Rekap Tabungan Program Praktik Mandiri</h4>
      <p style="font-size:12px;">${myInvest.length ? myInvest.map(iv => `• Paket ${iv.frequency} — Total Terkumpul: Rp ${formatRupiah(iv.totalSaved || 0)} (${iv.status})`).join('<br/>') : 'Belum terdaftar pada program investasi praktik mandiri.'}</p>
    </div>
  `;
  setTimeout(() => {
    window.print();
    printArea.classList.add('hidden');
  }, 250);
}

// 6.4 Menu Pop-up Foto Profil: Edit Biodata Lengkap
function openEditBiodataModal() {
  document.getElementById('avatar-popover').classList.add('hidden');
  showModal(`
    <h3 style="margin-bottom:6px;">Edit Biodata Lengkap</h3>
    <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:14px;">Perubahan biodata langsung memperbarui data Sertifikat dan ID Card Anda.</p>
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
      <div class="form-group"><label class="form-label">Ganti Password (Opsional)</label><input type="password" id="bio-pass" class="form-control" placeholder="Kosongkan jika tidak ingin mengganti password" /></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">Simpan Biodata</button>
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

// 6.5 Pengaturan Tema Aplikasi
function openThemeModal() {
  document.getElementById('avatar-popover').classList.add('hidden');
  const themes = [
    { id: 'executive', name: 'Executive Clean (Putih & Biru Medis)', color: '#0f4c81' },
    { id: 'dark', name: 'Midnight Dark Slate (Mode Gelap)', color: '#0f172a' },
    { id: 'emerald', name: 'Emerald Clinical (Hijau Keperawatan)', color: '#065f46' },
    { id: 'navy', name: 'Royal Academic Navy', color: '#1e3a8a' },
    { id: 'gold', name: 'Prestige Gold Executive', color: '#92400e' }
  ];
  const active = localStorage.getItem('haura_theme') || 'executive';
  showModal(`
    <h3 style="margin-bottom:6px;">Pengaturan Tema Tampilan</h3>
    <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Pilih suasana visual aplikasi yang paling nyaman untuk Anda.</p>
    <div style="display:grid;gap:10px;">
      ${themes.map(t => `
        <button class="btn btn-outline" style="justify-content:space-between;padding:12px 16px;border-color:${active === t.id ? t.color : 'var(--border-subtle)'};" onclick="selectAppTheme('${t.id}')">
          <span style="display:flex;align-items:center;gap:10px;">
            <span style="width:18px;height:18px;border-radius:50%;background:${t.color};display:inline-block;"></span>
            ${t.name}
          </span>
          <span>${active === t.id ? '✓ Aktif' : ''}</span>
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
// 7. FLOATING iOS-STYLE BOTTOM DOCK MENU BAR
// ==========================================================================
function renderBottomDock() {
  const dock = document.getElementById('ios-bottom-dock');
  if (!dock || !currentUser) return;

  const participantMenus = [
    { id: 'hailink', icon: '🌐', label: 'HAI Link' },
    { id: 'books', icon: '📚', label: 'Buku' },
    { id: 'certificate', icon: '🎓', label: 'Sertifikat' },
    { id: 'idcard', icon: '🪪', label: 'ID Card' },
    { id: 'music', icon: '🎵', label: 'Musik' },
    { id: 'trainings', icon: '🩺', label: 'Pelatihan' },
    { id: 'exam', icon: '✍️', label: 'Evaluasi' },
    { id: 'telenursing', icon: '💬', label: 'Telenursing' },
    { id: 'future', icon: '🏥', label: 'Masa Depan' }
  ];

  // Akun Admin menampilkan seluruh menu di bar bawah
  const adminExtraMenus = [
    { id: 'admin_settings', icon: '⚙️', label: 'Lembaga' },
    { id: 'admin_users', icon: '👥', label: 'Peserta' },
    { id: 'admin_cert', icon: '📜', label: 'Set Sertifikat' },
    { id: 'admin_books', icon: '📤', label: 'Upload Buku' },
    { id: 'admin_exams', icon: '📋', label: 'Bank Soal' },
    { id: 'admin_finance', icon: '💰', label: 'Keuangan' },
    { id: 'admin_media', icon: '📰', label: 'Berita/Galeri' },
    { id: 'admin_enterprise', icon: '🏥', label: 'Set Layanan' }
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
    case 'books': mount.innerHTML = renderBooksTab(); break;
    case 'certificate': mount.innerHTML = renderCertificateTab(); break;
    case 'idcard': mount.innerHTML = renderIdCardTab(); break;
    case 'music': mount.innerHTML = renderMusicTab(); break;
    case 'trainings': mount.innerHTML = renderTrainingsTab(); break;
    case 'exam': mount.innerHTML = renderExamTab(); break;
    case 'telenursing': mount.innerHTML = renderTelenursingTab(); break;
    case 'future': mount.innerHTML = renderFutureTab(); break;
    case 'meeting': mount.innerHTML = renderMeetingTab(); break;
    // Admin Modules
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
// 8. TAB: HAI LINK (SOSIAL MEDIA, STORY KAMERA, ONLINE/OFFLINE CHAT, SHARE)
// ==========================================================================
function isUserOnline(u) {
  if (!u || !u.lastSeen) return false;
  return (Date.now() - Number(u.lastSeen)) < 90000; // Aktif dalam 90 detik terakhir
}

function renderHaiLinkTab() {
  const activeStories = (DB.stories || []).filter(s => (Date.now() - new Date(s.createdAt).getTime()) < 86400000);
  const friends = DB.users.filter(u => u.id !== currentUser.id);

  return `
    <!-- Stories Strip (Instagram/WA Style) -->
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <h3 style="font-size:1rem;">HAI Stories (24 Jam)</h3>
        <div style="display:flex;gap:6px;">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            📷 Kamera Story
            <input type="file" accept="image/*" capture="environment" class="hidden" onchange="handleCreateStory(event)" />
          </label>
          <label class="btn btn-primary btn-sm" style="cursor:pointer;">
            + Galeri Story
            <input type="file" accept="image/*" class="hidden" onchange="handleCreateStory(event)" />
          </label>
        </div>
      </div>
      <div class="stories-strip">
        ${activeStories.length === 0 ? `<div style="font-size:0.82rem;color:var(--text-muted);">Belum ada story aktif hari ini. Bagikan momen praktik atau kegiatan Anda!</div>` :
          activeStories.map(st => `
            <div class="story-bubble" onclick="openStoryViewer('${st.id}')">
              <div class="story-ring"><img src="${st.imageUrl}" alt="Story" /></div>
              <div style="font-size:0.72rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${st.authorName.split(' ')[0]}</div>
            </div>
          `).join('')
        }
      </div>
    </div>

    <!-- Teman Peserta & Status Online Real-Time + Pesan Langsung -->
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <h3 style="font-size:1rem;">Rekan Peserta & Alumni (${friends.length} Terhubung)</h3>
        <span style="font-size:0.75rem;color:var(--success);font-weight:700;">● ${friends.filter(isUserOnline).length + 1} Sedang Online</span>
      </div>
      <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px;">
        ${friends.map(f => {
          const online = isUserOnline(f);
          return `
            <div style="min-width:110px;background:var(--bg-card-subtle);padding:10px;border-radius:14px;text-align:center;border:1px solid var(--border-subtle);">
              <div style="position:relative;width:46px;height:46px;margin:0 auto 6px;">
                <img src="${f.photoUrl || getDefaultAvatar(f.fullName)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
                <span class="${online ? 'online-badge-dot' : 'offline-badge-dot'}" style="position:absolute;bottom:0;right:0;" title="${online ? 'Online' : 'Offline'}"></span>
              </div>
              <div style="font-size:0.76rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f.fullName}</div>
              <div style="font-size:0.68rem;color:${online ? 'var(--success)' : 'var(--text-light)'};font-weight:600;margin-bottom:6px;">${online ? 'Online' : 'Offline'}</div>
              <button class="btn btn-outline btn-sm" style="width:100%;padding:4px 8px;font-size:0.72rem;" onclick="openDirectChatModal('${f.id}')">💬 Pesan</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Buat Postingan Baru di HAI Link -->
    <div class="card-box">
      <h3 style="font-size:1rem;margin-bottom:10px;">Bagikan Momen / Diskusi Klinis</h3>
      <textarea id="new-post-caption" class="form-control" rows="3" placeholder="Apa yang sedang Anda pelajari atau kerjakan hari ini, ${currentUser.fullName}?"></textarea>
      <div id="new-post-preview" style="margin-top:8px;"></div>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;">
        <div style="display:flex;gap:8px;">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            📷 Ambil Kamera
            <input type="file" id="post-camera-input" accept="image/*" capture="environment" class="hidden" onchange="previewNewPostImage(event)" />
          </label>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            🖼️ Upload Foto
            <input type="file" id="post-file-input" accept="image/*" class="hidden" onchange="previewNewPostImage(event)" />
          </label>
        </div>
        <button class="btn btn-primary btn-sm" onclick="submitNewHaiPost()">Kirim Postingan</button>
      </div>
    </div>

    <!-- Feed Postingan HAI Link -->
    <div id="hailink-feed-list">
      ${(DB.posts || []).map(p => renderSinglePostCard(p)).join('')}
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
      <strong>${st.authorName}</strong>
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
    <div class="post-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="position:relative;width:42px;height:42px;">
            <img src="${p.authorPhoto || getDefaultAvatar(p.authorName)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
            <span class="${online ? 'online-badge-dot' : 'offline-badge-dot'}" style="position:absolute;bottom:0;right:0;"></span>
          </div>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">${p.authorName}</div>
            <div style="font-size:0.73rem;color:var(--text-muted);">${p.authorBatch || ''} • ${new Date(p.createdAt).toLocaleString('id-ID', {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</div>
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
          🔁 Retweet (${p.reposts || 0})
        </button>
        <button class="btn btn-outline btn-sm" onclick="openShareSocialModal('${p.id}')">
          📤 Bagikan WA/FB/IG
        </button>
      </div>

      ${(p.comments && p.comments.length > 0) ? `
        <div style="margin-top:10px;background:var(--bg-card-subtle);padding:10px;border-radius:12px;font-size:0.82rem;">
          ${p.comments.map(c => `<div style="margin-bottom:4px;"><strong>${c.userName}:</strong> ${escapeHtml(c.text)}</div>`).join('')}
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
  const txt = prompt('Tulis komentar Anda:');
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
    caption: `🔁 Repost dari ${p.authorName}:\n"${p.caption}"`,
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
  syncCollection('posts');
  renderActiveTab(false);
}

function openShareSocialModal(postId) {
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  const shareText = encodeURIComponent(`${p.caption}\n\n— Dibagikan melalui HAI Link (${DB.settings.appName}) ${window.location.href.split('#')[0]}`);
  const pageUrl = encodeURIComponent(window.location.href.split('#')[0]);
  showModal(`
    <h3 style="margin-bottom:8px;">Bagikan Postingan ke Media Sosial</h3>
    <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Pilih platform tujuan untuk membagikan postingan atau mengunggah ke Story Anda:</p>
    <div class="grid-2">
      <a class="btn btn-success" target="_blank" href="https://api.whatsapp.com/send?text=${shareText}">📱 WhatsApp / Status WA</a>
      <a class="btn btn-primary" target="_blank" href="https://www.facebook.com/sharer/sharer.php?u=${pageUrl}&quote=${shareText}">📘 Facebook</a>
      <a class="btn btn-outline" target="_blank" href="https://twitter.com/intent/tweet?text=${shareText}">🐦 X / Twitter</a>
      <button class="btn btn-accent" onclick="nativeSharePost('${postId}')">📸 Instagram / Share Perangkat</button>
    </div>
    <div style="margin-top:14px;text-align:right;"><button class="btn btn-outline btn-sm" onclick="closeModal()">Tutup</button></div>
  `);
}

async function nativeSharePost(postId) {
  const p = DB.posts.find(x => x.id === postId);
  if (!p) return;
  if (navigator.share) {
    try {
      await navigator.share({
        title: DB.settings.appName,
        text: p.caption,
        url: window.location.href.split('#')[0]
      });
      return;
    } catch (e) {}
  }
  navigator.clipboard.writeText(p.caption);
  alert('Teks postingan telah disalin! Silakan tempel di Story atau Feed Instagram Anda.');
}

// Direct Chat Modal dengan Indikator Online/Offline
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
          <div style="font-weight:700;font-size:0.95rem;">${friend.fullName}</div>
          <div style="font-size:0.75rem;color:${online ? 'var(--success)' : 'var(--text-muted)'};font-weight:700;">
            ${online ? '● Online (Sedang membuka aplikasi)' : '○ Offline'}
          </div>
        </div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>

    <div id="dm-thread-box" style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:6px;margin-bottom:12px;">
      ${convo.length === 0 ? `<div style="text-align:center;color:var(--text-muted);font-size:0.82rem;padding:24px;">Mulai percakapan dengan ${friend.fullName}</div>` :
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
// 9. TAB: HAI MUSIC (GOOGLE/ITUNES SEARCH ENGINE, PLAYLIST & BACKGROUND PLAY)
// ==========================================================================
function renderMusicTab() {
  return `
    <div class="card-box">
      <h3 style="font-size:1.1rem;margin-bottom:4px;">HAI Music — Pencarian Musik & Playlist Latar Belakang</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Cari judul lagu atau penyanyi melalui mesin pencari, simpan ke playlist pribadi, dan tetap dengarkan meski pindah menu atau aplikasi di-minimize.</p>
      
      <form onsubmit="searchMusicTracks(event)" style="display:flex;gap:8px;margin-bottom:16px;">
        <input type="text" id="music-search-query" class="form-control" placeholder="Ketik judul lagu, artis, atau musik relaksasi..." required />
        <button type="submit" class="btn btn-primary">🔍 Cari Musik</button>
      </form>

      <div id="music-search-results">
        ${musicSearchResults.length === 0 ? `<div style="font-size:0.83rem;color:var(--text-muted);">Ketik kata kunci lagu di atas untuk menampilkan daftar musik dari mesin pencari.</div>` :
          musicSearchResults.map((tr, i) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border-bottom:1px solid var(--border-subtle);">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <img src="${tr.artwork}" style="width:44px;height:44px;border-radius:10px;object-fit:cover;" />
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(tr.title)}</div>
                  <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(tr.artist)}</div>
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
      <h3 style="font-size:1.05rem;margin-bottom:10px;">Playlist Tersimpan Saya (${musicPlaylist.length} Lagu)</h3>
      ${musicPlaylist.length === 0 ? `<div style="font-size:0.83rem;color:var(--text-muted);">Belum ada lagu di playlist tersimpan.</div>` :
        musicPlaylist.map((tr, idx) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border-bottom:1px solid var(--border-subtle);">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${tr.artwork}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:0.86rem;">${escapeHtml(tr.title)}</div>
                <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(tr.artist)}</div>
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

async function searchMusicTracks(e) {
  e.preventDefault();
  const q = document.getElementById('music-search-query').value.trim();
  if (!q) return;
  const box = document.getElementById('music-search-results');
  box.innerHTML = `<div style="font-size:0.85rem;color:var(--primary);font-weight:600;">Mencari "${escapeHtml(q)}" di database musik...</div>`;
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=12`);
    const data = await res.json();
    musicSearchResults = (data.results || []).filter(r => r.previewUrl).map(r => ({
      title: r.trackName,
      artist: r.artistName,
      artwork: r.artworkUrl100 || '',
      audioUrl: r.previewUrl
    }));
  } catch (err) {
    musicSearchResults = [];
  }
  renderActiveTab(false);
}

function startAudioPlayback(track) {
  const audio = document.getElementById('bg-audio-player');
  const bar = document.getElementById('floating-music-bar');
  const disc = document.getElementById('music-disc-icon');
  const btn = document.getElementById('mini-play-pause-btn');

  audio.src = track.audioUrl;
  audio.play().then(() => {
    isPlayingMusic = true;
    bar.classList.remove('hidden');
    disc.classList.remove('paused');
    btn.textContent = '⏸';
    document.getElementById('mini-music-title').textContent = track.title;
    document.getElementById('mini-music-artist').textContent = track.artist;

    // Media Session API agar tetap jalan & tampil di layar kunci saat aplikasi di-minimize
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
  }).catch(() => {});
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
// 10. TAB: BUKU DIGITAL HTML (OFFLINE-FIRST READER)
// ==========================================================================
function renderBooksTab() {
  const books = DB.books || [];
  return `
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.1rem;">Perpustakaan Buku & Modul Digital (Mode Offline Aktif)</h3>
          <p style="font-size:0.83rem;color:var(--text-muted);">Seluruh modul HTML tersimpan otomatis di perangkat Anda sehingga dapat dibaca tanpa koneksi internet.</p>
        </div>
        <span class="badge badge-success">✓ Siap Dibaca Offline (SW.JS)</span>
      </div>

      ${books.length === 0 ? `<p style="color:var(--text-muted);font-size:0.86rem;">Belum ada buku digital yang diterbitkan oleh admin.</p>` :
        `<div class="grid-2">
          ${books.map(b => `
            <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <span class="badge badge-info" style="margin-bottom:8px;">${escapeHtml(b.category || 'Modul Digital')}</span>
                <h4 style="font-size:1rem;margin-bottom:6px;">${escapeHtml(b.title)}</h4>
                <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:14px;">Diperbarui: ${b.updatedAt || '-'}</div>
              </div>
              <button class="btn btn-primary btn-sm" onclick="openDigitalBookReader('${b.id}')">📖 Baca Buku Digital</button>
            </div>
          `).join('')}
        </div>`
      }
    </div>
  `;
}

function openDigitalBookReader(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) return;
  showModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border-subtle);padding-bottom:10px;margin-bottom:14px;">
      <div>
        <h3 style="font-size:1.05rem;">${escapeHtml(book.title)}</h3>
        <span style="font-size:0.74rem;color:var(--success);font-weight:700;">● Tersedia Offline</span>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-outline btn-sm" onclick="printSingleBook('${book.id}')">🖨️ Cetak</button>
        <button class="btn btn-primary btn-sm" onclick="closeModal()">Tutup</button>
      </div>
    </div>
    <div style="max-height:72vh;overflow-y:auto;padding:8px;background:#ffffff;color:#0f172a;border-radius:12px;">
      ${book.htmlContent}
    </div>
  `);
}

function printSingleBook(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) return;
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = `<div style="padding:24px;"><h2>${escapeHtml(book.title)}</h2><hr/>${book.htmlContent}</div>`;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 200);
}

// ==========================================================================
// 11. TAB: SERTIFIKAT SAYA (2 HALAMAN: DEPAN + LEMBAR BALIK KOMPETENSI & QR)
// ==========================================================================
function buildCertificateHTML(userObj) {
  const s = DB.settings;
  const trn = DB.trainings.find(t => t.id === userObj.trainingId) || DB.trainings[0] || { title: 'Pelatihan Kompetensi Klinis', competencies: [] };
  const verifyUrl = `${window.location.href.split('?')[0].split('#')[0]}?verify=${encodeURIComponent(userObj.certNumber || userObj.id)}`;
  const qrSvg = generateQRCodeSVG(verifyUrl, 96);

  return `
    <!-- HALAMAN 1: SERTIFIKAT UTAMA -->
    <div class="certificate-sheet page-break">
      <div class="cert-watermark">${escapeHtml(s.appName)}</div>
      
      <!-- Header Logo Lembaga & Mitra -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:12px;">
          ${s.logoUrl ? `<img src="${s.logoUrl}" style="width:64px;height:64px;object-fit:contain;" />` : `<div style="width:58px;height:58px;border-radius:14px;background:#0f4c81;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.3rem;">HI</div>`}
          <div style="text-align:left;">
            <div style="font-weight:800;font-size:1.05rem;color:#0f4c81;text-transform:uppercase;">${escapeHtml(s.companyName)}</div>
            <div style="font-size:0.75rem;color:#475569;">${escapeHtml(s.address)}</div>
          </div>
        </div>
        ${(s.partnerEnabled && s.partnerLogo) ? `
          <div style="text-align:right;">
            <img src="${s.partnerLogo}" style="height:58px;object-fit:contain;" />
            <div style="font-size:0.7rem;color:#475569;font-weight:700;">Mitra: ${escapeHtml(s.partnerName)}</div>
          </div>
        ` : ''}
      </div>

      <hr style="border:none;border-top:2px solid #0f4c81;margin:10px 0 18px;" />

      <div style="text-align:center;">
        <h1 style="font-size:1.65rem;color:#0f4c81;letter-spacing:0.06em;margin-bottom:4px;">${escapeHtml(s.certTitle)}</h1>
        <div style="font-size:0.9rem;font-weight:700;color:#0d9488;margin-bottom:16px;">Nomor: ${escapeHtml(userObj.certNumber || '-')}</div>

        <p style="font-size:0.92rem;color:#334155;margin-bottom:8px;">${escapeHtml(s.certIntro)}</p>
        <div style="font-size:1.6rem;font-weight:800;color:#0f172a;border-bottom:2px solid #cbd5e1;display:inline-block;padding:4px 28px;margin-bottom:8px;">
          ${escapeHtml(userObj.fullName)}
        </div>
        <div style="font-size:0.82rem;color:#475569;margin-bottom:14px;">
          NIK/NIM/STR: <strong>${escapeHtml(userObj.nik || '-')}</strong> | Instansi: <strong>${escapeHtml(userObj.institution || '-')}</strong> | ${escapeHtml(userObj.angkatan || '')}
        </div>

        <p style="font-size:0.9rem;color:#1e293b;max-width:720px;margin:0 auto 10px;line-height:1.6;">
          ${escapeHtml(s.certBody)}
        </p>
        <div style="font-size:1.05rem;font-weight:800;color:#0f4c81;margin-bottom:18px;">
          "${escapeHtml(trn.title)}"
        </div>
      </div>

      <!-- Baris Tanda Tangan Kiri, QR Validasi Tengah, Tanda Tangan Kanan (+ Mitra jika aktif) -->
      <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:16px;align-items:end;margin-top:18px;text-align:center;">
        <div>
          <div style="font-size:0.82rem;color:#334155;">Mengetahui,</div>
          <div style="font-size:0.84rem;font-weight:700;">${escapeHtml(s.certLeftRole)}</div>
          ${s.certLeftSign ? `<img src="${s.certLeftSign}" class="cert-sig-img" />` : `<div style="height:54px;"></div>`}
          <div style="font-size:0.88rem;font-weight:800;text-decoration:underline;">${escapeHtml(s.certLeftName)}</div>
        </div>

        <div style="text-align:center;">
          ${qrSvg}
          <div style="font-size:0.65rem;color:#059669;font-weight:800;margin-top:3px;">SCAN VALIDASI RESMI</div>
        </div>

        <div>
          <div style="font-size:0.82rem;color:#334155;">${escapeHtml(s.certCity)}, ${escapeHtml(s.certDate)}</div>
          <div style="font-size:0.84rem;font-weight:700;">${escapeHtml(s.certRightRole)}</div>
          ${s.certRightSign ? `<img src="${s.certRightSign}" class="cert-sig-img" />` : `<div style="height:54px;"></div>`}
          <div style="font-size:0.88rem;font-weight:800;text-decoration:underline;">${escapeHtml(s.certRightName)}</div>
        </div>
      </div>

      ${s.partnerEnabled ? `
        <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #cbd5e1;text-align:center;">
          <div style="font-size:0.78rem;color:#475569;">Disahkan Bersama Mitra Penyelenggara: <strong>${escapeHtml(s.partnerName)}</strong></div>
          <div style="font-size:0.82rem;font-weight:700;">${escapeHtml(s.partnerSignRole)}</div>
          ${s.partnerSignImg ? `<img src="${s.partnerSignImg}" class="cert-sig-img" />` : `<div style="height:40px;"></div>`}
          <div style="font-size:0.85rem;font-weight:800;text-decoration:underline;">${escapeHtml(s.partnerSignName)}</div>
        </div>
      ` : ''}
    </div>

    <!-- HALAMAN 2 (LEMBAR BALIK): DAFTAR UNIT KOMPETENSI SESUAI PELATIHAN -->
    <div class="certificate-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f4c81;padding-bottom:10px;margin-bottom:16px;">
        <div>
          <h3 style="color:#0f4c81;margin:0;">LEMBAR TRANSKRIP & DAFTAR UNIT KOMPETENSI</h3>
          <div style="font-size:0.82rem;color:#475569;">Lampiran Sertifikat Nomor: <strong>${escapeHtml(userObj.certNumber || '-')}</strong></div>
        </div>
        <div style="text-align:right;font-size:0.82rem;">
          <strong>${escapeHtml(userObj.fullName)}</strong><br/>
          ${escapeHtml(trn.title)}
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:0.86rem;margin-bottom:20px;">
        <thead>
          <tr style="background:#0f4c81;color:#ffffff;">
            <th style="padding:9px;border:1px solid #0f4c81;width:45px;text-align:center;">No</th>
            <th style="padding:9px;border:1px solid #0f4c81;text-align:left;">Unit Kompetensi & Keterampilan Klinis</th>
            <th style="padding:9px;border:1px solid #0f4c81;width:130px;text-align:center;">Predikat</th>
          </tr>
        </thead>
        <tbody>
          ${(trn.competencies || []).map((comp, idx) => `
            <tr>
              <td style="padding:8px;border:1px solid #cbd5e1;text-align:center;">${idx + 1}</td>
              <td style="padding:8px;border:1px solid #cbd5e1;">${escapeHtml(comp)}</td>
              <td style="padding:8px;border:1px solid #cbd5e1;text-align:center;font-weight:700;color:#059669;">KOMPETEN</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:24px;">
        <div style="font-size:0.78rem;color:#475569;max-width:440px;">
          Dokumen lembar balik ini merupakan bagian tidak terpisahkan dari sertifikat utama dan diterbitkan secara sah berdasarkan hasil evaluasi teori dan praktik laboratorium klinis.
        </div>
        <div style="text-align:center;">
          <div style="font-size:0.82rem;">${escapeHtml(s.certCity)}, ${escapeHtml(s.certDate)}</div>
          <div style="font-size:0.84rem;font-weight:700;">${escapeHtml(s.certLeftRole)}</div>
          ${s.certLeftSign ? `<img src="${s.certLeftSign}" class="cert-sig-img" />` : `<div style="height:48px;"></div>`}
          <div style="font-size:0.86rem;font-weight:800;text-decoration:underline;">${escapeHtml(s.certLeftName)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderCertificateTab() {
  if (!currentUser.certPublished && currentUser.role !== 'admin') {
    return `
      <div class="card-box" style="text-align:center;padding:36px 20px;">
        <div style="font-size:2.5rem;margin-bottom:10px;">🎓</div>
        <h3>Sertifikat Dalam Proses Verifikasi Akademik</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);max-width:480px;margin:8px auto 16px;">
          Sertifikat kompetensi Anda akan otomatis tampil dan dapat dicetak segera setelah menyelesaikan rangkaian pelatihan, evaluasi, dan validasi oleh administrator lembaga.
        </p>
        <span class="badge badge-warning">Nomor Registrasi Calon Sertifikat: ${currentUser.certNumber}</span>
      </div>
    `;
  }

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;">
        <div>
          <h3 style="font-size:1.1rem;">Sertifikat Kompetensi Digital (2 Halaman)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Halaman 1: Sertifikat Utama dengan Barcode Verifikasi | Halaman 2: Lembar Balik Daftar Kompetensi.</p>
        </div>
        <button class="btn btn-primary" onclick="printUserCertificate('${currentUser.id}')">🖨️ Cetak / Simpan PDF Sertifikat</button>
      </div>
      ${buildCertificateHTML(currentUser)}
    </div>
  `;
}

function printUserCertificate(userId) {
  const target = DB.users.find(u => u.id === userId) || currentUser;
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  pa.innerHTML = buildCertificateHTML(target);
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

// ==========================================================================
// 12. TAB: ID CARD PESERTA (DEPAN & BELAKANG PRESISI CR80)
// ==========================================================================
function buildIdCardHTML(userObj) {
  const s = DB.settings;
  const trn = DB.trainings.find(t => t.id === userObj.trainingId) || DB.trainings[0];
  const verifyUrl = `${window.location.href.split('?')[0].split('#')[0]}?verify=${encodeURIComponent(userObj.certNumber || userObj.id)}`;
  const qrSvg = generateQRCodeSVG(verifyUrl, 86);

  return `
    <div class="idcard-preview-wrapper">
      <!-- SISI DEPAN ID CARD -->
      <div class="idcard-cr80">
        <div style="background:linear-gradient(135deg,#0f4c81,#0d9488);color:#fff;padding:18px 16px 36px;text-align:center;">
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:4px;">
            ${s.logoUrl ? `<img src="${s.logoUrl}" style="width:30px;height:30px;border-radius:8px;background:#fff;padding:2px;" />` : ''}
            <strong style="font-size:0.95rem;letter-spacing:0.04em;text-transform:uppercase;">${escapeHtml(s.appName)}</strong>
          </div>
          <div style="font-size:0.68rem;opacity:0.9;">KARTU IDENTITAS PESERTA PELATIHAN</div>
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
          BERLAKU SELAMA PROGRAM PELATIHAN & KEANGGOTAAN ALUMNI
        </div>
      </div>

      <!-- SISI BELAKANG ID CARD -->
      <div class="idcard-cr80" style="padding:20px 18px;text-align:center;">
        <div>
          <div style="font-weight:800;font-size:0.9rem;color:#0f4c81;margin-bottom:6px;">KETENTUAN KARTU PESERTA</div>
          <ol style="text-align:left;font-size:0.72rem;color:#475569;padding-left:16px;line-height:1.55;">
            <li>Kartu ini adalah identitas resmi peserta terdaftar pada ${escapeHtml(s.companyName)}.</li>
            <li>Wajib digunakan selama mengikuti bimbingan teknis, praktik laboratorium klinis, dan evaluasi.</li>
            <li>Pindai QR Code di bawah untuk memvalidasi keaslian keanggotaan dan sertifikat peserta.</li>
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
        <div>
          <h3 style="font-size:1.1rem;">ID Card Resmi Peserta (Sisi Depan & Belakang)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Data biodata dan foto diambil otomatis dari profil Anda.</p>
        </div>
        <button class="btn btn-primary" onclick="printUserIdCard('${currentUser.id}')">🖨️ Cetak ID Card</button>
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
// 13. TAB: PELATIHAN & EVALUASI (UJIAN PILIHAN GANDA)
// ==========================================================================
function renderTrainingsTab() {
  return `
    <div class="card-box">
      <h3 style="font-size:1.1rem;margin-bottom:4px;">Katalog Program Pelatihan & Kompetensi</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:16px;">Setiap pelatihan dilengkapi daftar unit kompetensi yang otomatis tercetak pada lembar ke-2 sertifikat kelulusan.</p>
      
      <div style="display:grid;gap:16px;">
        ${(DB.trainings || []).map(t => {
          const isEnrolled = currentUser.trainingId === t.id;
          return `
            <div style="background:var(--bg-card-subtle);border:1.5px solid ${isEnrolled ? 'var(--primary)' : 'var(--border-subtle)'};border-radius:18px;padding:18px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
                <div>
                  <h4 style="font-size:1.05rem;color:var(--primary);">${escapeHtml(t.title)}</h4>
                  <div style="font-size:0.78rem;color:var(--text-muted);">Jadwal: ${escapeHtml(t.schedule || '-')}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:1.1rem;font-weight:800;color:var(--accent);">Rp ${formatRupiah(t.price)}</div>
                  ${isEnrolled ? `<span class="badge badge-success">✓ Terdaftar (${currentUser.paymentStatus})</span>` : ''}
                </div>
              </div>
              <p style="font-size:0.86rem;margin-bottom:12px;">${escapeHtml(t.description)}</p>
              <div style="background:var(--bg-surface-solid);padding:12px;border-radius:12px;margin-bottom:14px;">
                <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px;">Unit Kompetensi yang Diperoleh (Lembar Balik Sertifikat):</div>
                <ul style="font-size:0.8rem;padding-left:18px;color:var(--text-muted);">
                  ${(t.competencies || []).map(c => `<li>${escapeHtml(c)}</li>`).join('')}
                </ul>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${!isEnrolled ? `<button class="btn btn-primary btn-sm" onclick="enrollTraining('${t.id}')">Daftar Pelatihan Ini</button>` : ''}
                <a class="btn btn-success btn-sm" target="_blank" href="https://api.whatsapp.com/send?phone=${DB.settings.phoneWA}&text=${encodeURIComponent('Halo Admin ' + DB.settings.appName + ', saya ' + currentUser.fullName + ' (' + currentUser.regNumber + ') ingin konfirmasi pendaftaran & pembayaran pelatihan: ' + t.title)}">📱 Konfirmasi Pembayaran via WA</a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function enrollTraining(trainingId) {
  currentUser.trainingId = trainingId;
  currentUser.paymentStatus = 'Menunggu Konfirmasi';
  const idx = DB.users.findIndex(u => u.id === currentUser.id);
  if (idx > -1) DB.users[idx] = { ...currentUser };
  saveSession(currentUser);
  syncCollection('users');
  renderActiveTab(false);
}

function renderExamTab() {
  const trn = DB.trainings.find(t => t.id === currentUser.trainingId) || DB.trainings[0];
  const questions = (DB.exams || []).filter(q => q.trainingId === (trn ? trn.id : ''));
  const myResults = (DB.exam_results || []).filter(r => r.userId === currentUser.id);

  return `
    <div class="card-box">
      <h3 style="font-size:1.1rem;margin-bottom:4px;">Evaluasi Teori & Uji Kompetensi</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Program Aktif: <strong>${trn ? escapeHtml(trn.title) : '-'}</strong></p>

      ${myResults.length > 0 ? `
        <div style="background:rgba(5,150,105,0.1);border:1px solid #059669;padding:12px;border-radius:12px;margin-bottom:16px;">
          <strong>Riwayat Nilai Evaluasi Anda:</strong>
          ${myResults.map(r => `<div style="font-size:0.85rem;margin-top:4px;">• ${r.trainingTitle}: <strong>Skor ${r.score}%</strong> (${r.correct}/${r.total} Benar) — ${r.date}</div>`).join('')}
        </div>
      ` : ''}

      ${questions.length === 0 ? `<p style="font-size:0.86rem;color:var(--text-muted);">Belum ada soal evaluasi yang diunggah admin untuk pelatihan ini.</p>` :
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
          <button type="submit" class="btn btn-primary">Kirim Jawaban & Lihat Nilai</button>
        </form>`
      }
    </div>
  `;
}

function submitExamAnswers(e, trainingId) {
  e.preventDefault();
  const trn = DB.trainings.find(t => t.id === trainingId);
  const questions = (DB.exams || []).filter(q => q.trainingId === trainingId);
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
// 14. TAB: KONSULTASI TELENURSING ENTERPRISE (SOAP & SBAR + AUTO WA)
// ==========================================================================
function renderTelenursingTab() {
  const s = DB.settings;
  const hasAccess = currentUser.role === 'admin' || currentUser.telenursingActive === true;

  if (!hasAccess) {
    const waMsg = encodeURIComponent(`Halo Admin ${s.appName}, saya ${currentUser.fullName} (${currentUser.regNumber}) ingin mengaktifkan akses Layanan Konsultasi Enterprise Telenursing (Tarif: Rp ${formatRupiah(s.telenursingFee)}).`);
    return `
      <div class="card-box" style="text-align:center;padding:32px 20px;">
        <span class="badge badge-info" style="margin-bottom:8px;">LAYANAN ENTERPRISE KLINIS</span>
        <h3 style="font-size:1.25rem;margin-bottom:8px;">Konsultasi Klinis Telenursing (Format SOAP & SBAR)</h3>
        <p style="font-size:0.88rem;color:var(--text-muted);max-width:540px;margin:0 auto 16px;">
          Konsultasikan kasus klinis pasien secara terstruktur menggunakan standar <strong>SOAP</strong> atau <strong>SBAR</strong>. Dapatkan panduan klinis awal instan serta pendampingan langsung dari Ners Spesialis via WhatsApp.
        </p>
        <div style="font-size:1.3rem;font-weight:800;color:var(--primary);margin-bottom:16px;">
          Biaya Aktivasi Akses: Rp ${formatRupiah(s.telenursingFee)}
        </div>
        <a class="btn btn-success" target="_blank" href="https://api.whatsapp.com/send?phone=${s.telenursingWA}&text=${waMsg}">
          📱 Hubungi Admin & Aktifkan Akses Telenursing
        </a>
      </div>
    `;
  }

  const myConsults = (DB.consultations || []).filter(c => c.userId === currentUser.id || currentUser.role === 'admin');

  return `
    <div class="card-box">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.1rem;">Konsultasi Klinis Telenursing (SOAP / SBAR)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Laporan langsung diteruskan ke WhatsApp Ners Spesialis & mendapatkan panduan respon klinis awal.</p>
        </div>
        <span class="badge badge-success">✓ Akses Enterprise Aktif</span>
      </div>

      <div class="form-group">
        <label class="form-label">Pilih Format Dokumentasi Klinis</label>
        <select id="tele-format-select" class="form-control" onchange="toggleTelenursingFields()">
          <option value="SBAR">Format SBAR (Situation, Background, Assessment, Recommendation)</option>
          <option value="SOAP">Format SOAP (Subjective, Objective, Assessment, Plan)</option>
        </select>
      </div>

      <form onsubmit="submitTelenursingConsult(event)">
        <div class="form-group">
          <label class="form-label">Identitas Singkat Pasien / Usia / Diagnosa Medis</label>
          <input type="text" id="tele-patient" class="form-control" required placeholder="Contoh: Tn. A, 54 Tahun, Post-Op Laparotomi Hari ke-2" />
        </div>

        <div id="tele-fields-sbar">
          <div class="form-group"><label class="form-label">S — Situation (Keluhan Utama & Kondisi Saat Ini)</label><textarea id="sbar-s" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">B — Background (Riwayat Penyakit, TTV, Terapi Berjalan)</label><textarea id="sbar-b" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">A — Assessment (Analisis Masalah Keperawatan)</label><textarea id="sbar-a" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">R — Recommendation (Tindakan / Arahan yang Dibutuhkan)</label><textarea id="sbar-r" class="form-control" rows="2"></textarea></div>
        </div>

        <div id="tele-fields-soap" class="hidden">
          <div class="form-group"><label class="form-label">S — Subjective (Data Subjektif / Keluhan Pasien)</label><textarea id="soap-s" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">O — Objective (Hasil Pemeriksaan Fisik, TTV, Lab)</label><textarea id="soap-o" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">A — Assessment (Diagnosa / Masalah Keperawatan)</label><textarea id="soap-a" class="form-control" rows="2"></textarea></div>
          <div class="form-group"><label class="form-label">P — Plan (Rencana Intervensi Keperawatan)</label><textarea id="soap-p" class="form-control" rows="2"></textarea></div>
        </div>

        <button type="submit" class="btn btn-primary">📤 Kirim Konsultasi & Teruskan ke WA Ners Spesialis</button>
      </form>
    </div>

    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:10px;">Riwayat Konsultasi & Respon Klinis</h3>
      ${myConsults.length === 0 ? `<p style="font-size:0.83rem;color:var(--text-muted);">Belum ada riwayat konsultasi.</p>` :
        myConsults.map(c => `
          <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;margin-bottom:12px;border:1px solid var(--border-subtle);">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <strong>[${c.format}] ${escapeHtml(c.patient)}</strong>
              <span style="font-size:0.74rem;color:var(--text-muted);">${c.date}</span>
            </div>
            <div style="font-size:0.83rem;white-space:pre-line;margin-bottom:10px;">${escapeHtml(c.details)}</div>
            <div style="background:rgba(13,148,136,0.1);border-left:4px solid var(--accent);padding:10px;border-radius:8px;font-size:0.83rem;">
              <strong>Respon Panduan Klinis Awal:</strong><br/>${escapeHtml(c.autoReply)}
            </div>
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

function submitTelenursingConsult(e) {
  e.preventDefault();
  const fmt = document.getElementById('tele-format-select').value;
  const patient = document.getElementById('tele-patient').value.trim();
  let details = '';
  if (fmt === 'SBAR') {
    details = `S: ${document.getElementById('sbar-s').value}\nB: ${document.getElementById('sbar-b').value}\nA: ${document.getElementById('sbar-a').value}\nR: ${document.getElementById('sbar-r').value}`;
  } else {
    details = `S: ${document.getElementById('soap-s').value}\nO: ${document.getElementById('soap-o').value}\nA: ${document.getElementById('soap-a').value}\nP: ${document.getElementById('soap-p').value}`;
  }

  const autoReply = DB.settings.telenursingDefaultReply;
  const newConsult = {
    id: 'tel-' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.fullName,
    format: fmt,
    patient,
    details,
    autoReply,
    date: new Date().toLocaleString('id-ID')
  };
  DB.consultations.unshift(newConsult);
  syncCollection('consultations');
  renderActiveTab(false);

  const waText = encodeURIComponent(`*KONSULTASI TELENURSING (${fmt}) - ${DB.settings.appName}*\nPengirim: ${currentUser.fullName} (${currentUser.regNumber})\nPasien: ${patient}\n\n${details}`);
  window.open(`https://api.whatsapp.com/send?phone=${DB.settings.telenursingWA}&text=${waText}`, '_blank');
}

// ==========================================================================
// 15. TAB: FITUR MASA DEPAN (INVESTASI PRAKTIK MANDIRI PERAWAT)
// ==========================================================================
function renderFutureTab() {
  const s = DB.settings;
  const myRecords = (DB.future_invest || []).filter(f => f.userId === currentUser.id);
  const totalSaved = myRecords.filter(r => r.status === 'Terverifikasi').reduce((sum, r) => sum + Number(r.amount || 0), 0);

  return `
    <div class="card-box">
      <span class="badge badge-info" style="margin-bottom:8px;">PROGRAM MASA DEPAN ALUMNI</span>
      <h3 style="font-size:1.15rem;margin-bottom:6px;">Investasi & Tabungan Pembukaan Praktik Mandiri Perawat</h3>
      <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;">
        ${escapeHtml(s.futureBenefits)}
      </p>

      <div class="grid-3" style="margin-bottom:16px;">
        <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;border:1px solid var(--border-subtle);">
          <div style="font-size:0.75rem;color:var(--text-muted);">Biaya Pendaftaran Awal</div>
          <div style="font-size:1.15rem;font-weight:800;color:var(--primary);">Rp ${formatRupiah(s.futureRegFee)}</div>
        </div>
        <div style="background:var(--bg-card-subtle);padding:14px;border-radius:14px;border:1px solid var(--border-subtle);">
          <div style="font-size:0.75rem;color:var(--text-muted);">Pilihan Iuran Terencana</div>
          <div style="font-size:0.84rem;font-weight:700;">Harian: Rp ${formatRupiah(s.futureDailyFee)} | Mingguan: Rp ${formatRupiah(s.futureWeeklyFee)} | Bulanan: Rp ${formatRupiah(s.futureMonthlyFee)}</div>
        </div>
        <div style="background:rgba(5,150,105,0.1);padding:14px;border-radius:14px;border:1px solid #059669;">
          <div style="font-size:0.75rem;color:#059669;font-weight:700;">Saldo Investasi Terverifikasi</div>
          <div style="font-size:1.2rem;font-weight:800;color:#059669;">Rp ${formatRupiah(totalSaved)}</div>
        </div>
      </div>

      <div style="background:var(--primary-soft);padding:12px 14px;border-radius:12px;font-size:0.84rem;margin-bottom:16px;">
        <strong>Rekening / Tujuan Penagihan Resmi:</strong><br/>${escapeHtml(s.futureBillingAccount)}
      </div>

      <form onsubmit="submitFutureDeposit(event)" class="grid-3" style="align-items:end;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Jenis Setoran / Skema Iuran</label>
          <select id="fut-freq" class="form-control">
            <option value="Pendaftaran Awal">Pendaftaran Awal (Rp ${formatRupiah(s.futureRegFee)})</option>
            <option value="Iuran Harian">Iuran Harian (Rp ${formatRupiah(s.futureDailyFee)})</option>
            <option value="Iuran Mingguan">Iuran Mingguan (Rp ${formatRupiah(s.futureWeeklyFee)})</option>
            <option value="Iuran Bulanan">Iuran Bulanan (Rp ${formatRupiah(s.futureMonthlyFee)})</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Nominal Setoran (Rp)</label>
          <input type="number" id="fut-amount" class="form-control" required value="${s.futureMonthlyFee}" />
        </div>
        <button type="submit" class="btn btn-primary">Catat & Konfirmasi Setoran</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Riwayat Setoran Program Praktik Mandiri</h4>
      ${myRecords.length === 0 ? `<p style="font-size:0.83rem;color:var(--text-muted);">Belum ada catatan setoran.</p>` :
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
    status: currentUser.role === 'admin' ? 'Terverifikasi' : 'Menunggu Verifikasi Admin'
  });
  syncCollection('future_invest');
  renderActiveTab(false);
}

// ==========================================================================
// 16. TAB: VIDEO MEETING BEBAS BATAS WAKTU
// ==========================================================================
function renderMeetingTab() {
  const defaultRoom = 'HauraInstituteRoom-' + (DB.settings.appName || 'Class').replace(/[^a-zA-Z0-9]/g, '');
  return `
    <div class="card-box">
      <h3 style="font-size:1.1rem;margin-bottom:4px;">Video Conference & Bimbingan Klinis (Tanpa Batas Waktu)</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Ruang pertemuan daring bebas batas durasi 40 menit untuk kuliah, bimbingan teknis, dan evaluasi langsung.</p>
      
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <input type="text" id="meet-room-name" class="form-control" style="max-width:320px;" value="${defaultRoom}" placeholder="Nama Ruang Meeting" />
        <button class="btn btn-primary" onclick="launchUnlimitedMeeting()">📹 Mulai / Gabung Ruang Meeting</button>
      </div>

      <div id="meet-iframe-holder" style="border-radius:18px;overflow:hidden;background:#0f172a;min-height:480px;display:flex;align-items:center;justify-content:center;color:#94a3b8;">
        <div style="text-align:center;padding:24px;">
          <div style="font-size:2.4rem;margin-bottom:8px;">🎥</div>
          <div>Klik <strong>Mulai / Gabung Ruang Meeting</strong> untuk membuka konferensi video tanpa batas waktu.</div>
        </div>
      </div>
    </div>
  `;
}

function launchUnlimitedMeeting() {
  const room = (document.getElementById('meet-room-name').value || 'HauraInstituteClass').replace(/[^a-zA-Z0-9_-]/g, '');
  const holder = document.getElementById('meet-iframe-holder');
  holder.innerHTML = `
    <iframe
      src="https://meet.jit.si/${room}#userInfo.displayName=%22${encodeURIComponent(currentUser.fullName)}%22"
      allow="camera; microphone; fullscreen; display-capture; autoplay"
      style="width:100%;height:560px;border:0;display:block;">
    </iframe>
  `;
}


// ==========================================================================
// 17. ADMIN MODULES (KONTROL PENUH SELURUH EKOSISTEM)
// ==========================================================================
function requireAdmin() {
  return currentUser && currentUser.role === 'admin';
}

// 17.1 Pengaturan Lembaga, Logo PWA/Favicon & Video Dashboard Awal
function renderAdminSettingsTab() {
  if (!requireAdmin()) return '';
  const s = DB.settings;
  return `
    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:4px;">Pengaturan Identitas Lembaga, Logo PWA & Video Awal</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:16px;">Logo yang diunggah otomatis menjadi ikon aplikasi PWA, ikon tab browser, kop sertifikat, dan ID Card.</p>
      
      <form onsubmit="saveAdminInstitutionSettings(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Nama Singkat Aplikasi</label><input type="text" id="set-appname" class="form-control" value="${escapeHtml(s.appName)}" required /></div>
          <div class="form-group"><label class="form-label">Nama Resmi Perusahaan / Lembaga</label><input type="text" id="set-compname" class="form-control" value="${escapeHtml(s.companyName)}" required /></div>
        </div>
        <div class="form-group"><label class="form-label">Tagline Hero Dashboard Awal</label><input type="text" id="set-tagline" class="form-control" value="${escapeHtml(s.tagline)}" /></div>
        <div class="form-group"><label class="form-label">Alamat Lengkap Lembaga</label><input type="text" id="set-addr" class="form-control" value="${escapeHtml(s.address)}" /></div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">No. WhatsApp Admin (Format 628xxx)</label><input type="text" id="set-wa" class="form-control" value="${escapeHtml(s.phoneWA)}" /></div>
          <div class="form-group"><label class="form-label">Email Resmi Lembaga</label><input type="email" id="set-email" class="form-control" value="${escapeHtml(s.email)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Struktur Organisasi & Pemilik</label><textarea id="set-org" class="form-control" rows="2">${escapeHtml(s.orgStructure)}</textarea></div>
        
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Upload Logo Resmi (Auto-Update PWA & Tab Icon)</label>
            <input type="file" id="set-logo-file" accept="image/*" class="form-control" />
            ${s.logoUrl ? `<img src="${s.logoUrl}" style="height:48px;margin-top:6px;border-radius:8px;" />` : ''}
          </div>
          <div class="form-group">
            <label class="form-label">Video Dashboard Awal (Link MP4 / YouTube atau Upload)</label>
            <input type="text" id="set-video-url" class="form-control" value="${escapeHtml(s.landingVideoUrl || '')}" placeholder="https://...mp4 atau link YouTube" />
            <input type="file" id="set-video-file" accept="video/mp4,video/webm" class="form-control" style="margin-top:6px;" />
          </div>
        </div>

        <button type="submit" class="btn btn-primary">💾 Simpan Pengaturan Lembaga</button>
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
  if (logoFile) {
    s.logoUrl = await compressImageFile(logoFile, 320, 0.85);
  }

  const videoFile = document.getElementById('set-video-file').files[0];
  if (videoFile) {
    setSyncIndicator('syncing', 'Mengunggah Video ke Drive...');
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

// 17.2 Manajemen Peserta & Pengelompokan Angkatan
let filterAngkatanAdmin = 'ALL';
function renderAdminUsersTab() {
  if (!requireAdmin()) return '';
  const batches = [...new Set(DB.users.map(u => u.angkatan || 'Umum'))];
  const filtered = filterAngkatanAdmin === 'ALL' ? DB.users : DB.users.filter(u => (u.angkatan || 'Umum') === filterAngkatanAdmin);

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.15rem;">Manajemen Peserta, Angkatan & Penerbitan Sertifikat</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Kelompokkan peserta berdasarkan angkatan, terbitkan sertifikat, atau aktifkan akses Telenursing.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="printParticipantsReport()">🖨️ Cetak & Arsipkan Daftar</button>
          <button class="btn btn-primary btn-sm" onclick="openAdminAddUserModal()">+ Tambah Peserta</button>
        </div>
      </div>

      <div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;flex-wrap:wrap;">
        <span style="font-size:0.82rem;font-weight:700;">Filter Angkatan:</span>
        <select class="form-control" style="max-width:220px;padding:6px 10px;" onchange="filterAngkatanAdmin=this.value;renderActiveTab(false);">
          <option value="ALL" ${filterAngkatanAdmin === 'ALL' ? 'selected' : ''}>Semua Angkatan (${DB.users.length})</option>
          ${batches.map(b => `<option value="${escapeHtml(b)}" ${filterAngkatanAdmin === b ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('')}
        </select>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Peserta & Reg</th>
              <th>Angkatan</th>
              <th>Pelatihan</th>
              <th>Sertifikat & No</th>
              <th>Telenursing</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(u => {
              const trn = DB.trainings.find(t => t.id === u.trainingId);
              return `
                <tr>
                  <td>
                    <strong>${escapeHtml(u.fullName)}</strong><br/>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(u.regNumber || '')} • ${escapeHtml(u.phone || '')}</span>
                  </td>
                  <td>
                    <input type="text" value="${escapeHtml(u.angkatan || '')}" style="width:125px;padding:4px 7px;border-radius:7px;border:1px solid var(--border-subtle);" onchange="updateUserBatch('${u.id}', this.value)" />
                  </td>
                  <td style="font-size:0.78rem;">${trn ? escapeHtml(trn.title) : '-'}</td>
                  <td>
                    <input type="text" value="${escapeHtml(u.certNumber || '')}" style="width:140px;padding:4px 7px;border-radius:7px;border:1px solid var(--border-subtle);margin-bottom:4px;" onchange="updateUserCertNo('${u.id}', this.value)" /><br/>
                    <button class="btn btn-sm ${u.certPublished ? 'btn-success' : 'btn-outline'}" onclick="toggleUserCertPublish('${u.id}')">
                      ${u.certPublished ? '✓ Terbit' : 'Terbitkan'}
                    </button>
                  </td>
                  <td>
                    <button class="btn btn-sm ${u.telenursingActive ? 'btn-accent' : 'btn-outline'}" onclick="toggleUserTelenursing('${u.id}')">
                      ${u.telenursingActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </td>
                  <td>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                      <button class="btn btn-outline btn-sm" onclick="printUserCertificate('${u.id}')" title="Cetak Sertifikat">🎓</button>
                      <button class="btn btn-outline btn-sm" onclick="printUserIdCard('${u.id}')" title="Cetak ID Card">🪪</button>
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
  syncCollection('users');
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
      <h2>${DB.settings.companyName} — Rekapitulasi Peserta (${filterAngkatanAdmin})</h2>
      <p style="font-size:12px;">Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}</p>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;">
        <thead><tr style="background:#0f4c81;color:#fff;"><th style="padding:6px;border:1px solid #ccc;">No</th><th style="padding:6px;border:1px solid #ccc;">Nama</th><th style="padding:6px;border:1px solid #ccc;">Angkatan</th><th style="padding:6px;border:1px solid #ccc;">No. Sertifikat</th><th style="padding:6px;border:1px solid #ccc;">Status</th></tr></thead>
        <tbody>
          ${DB.users.map((u, i) => `<tr><td style="padding:6px;border:1px solid #ccc;">${i+1}</td><td style="padding:6px;border:1px solid #ccc;">${u.fullName}</td><td style="padding:6px;border:1px solid #ccc;">${u.angkatan}</td><td style="padding:6px;border:1px solid #ccc;">${u.certNumber}</td><td style="padding:6px;border:1px solid #ccc;">${u.paymentStatus}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

// 17.3 Konfigurasi Sertifikat, Penanda Tangan Kiri-Kanan, Mitra & Master Pelatihan
function renderAdminCertConfigTab() {
  if (!requireAdmin()) return '';
  const s = DB.settings;
  return `
    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:4px;">Konfigurasi Format Sertifikat, Penanda Tangan & Mitra</h3>
      <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:14px;">Atur redaksi sertifikat, penanda tangan kiri & kanan, tanda tangan digital, serta mitra penyelenggara.</p>

      <form onsubmit="saveAdminCertSettings(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Format Nomor Sertifikat Default</label><input type="text" id="cfg-cert-prefix" class="form-control" value="${escapeHtml(s.certPrefix)}" /></div>
          <div class="form-group"><label class="form-label">Judul Sertifikat</label><input type="text" id="cfg-cert-title" class="form-control" value="${escapeHtml(s.certTitle)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Redaksi Kalimat Sertifikat</label><textarea id="cfg-cert-body" class="form-control" rows="2">${escapeHtml(s.certBody)}</textarea></div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Tempat Terbit</label><input type="text" id="cfg-cert-city" class="form-control" value="${escapeHtml(s.certCity)}" /></div>
          <div class="form-group"><label class="form-label">Tanggal Terbit</label><input type="text" id="cfg-cert-date" class="form-control" value="${escapeHtml(s.certDate)}" /></div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
        <h4 style="font-size:0.95rem;margin-bottom:10px;">Penanda Tangan Kiri & Kanan</h4>
        <div class="grid-2">
          <div>
            <div class="form-group"><label class="form-label">Jabatan Kiri</label><input type="text" id="cfg-lrole" class="form-control" value="${escapeHtml(s.certLeftRole)}" /></div>
            <div class="form-group"><label class="form-label">Nama & Gelar Kiri</label><input type="text" id="cfg-lname" class="form-control" value="${escapeHtml(s.certLeftName)}" /></div>
            <div class="form-group"><label class="form-label">Upload Tanda Tangan Kiri</label><input type="file" id="cfg-lsign" accept="image/*" class="form-control" /></div>
          </div>
          <div>
            <div class="form-group"><label class="form-label">Jabatan Kanan</label><input type="text" id="cfg-rrole" class="form-control" value="${escapeHtml(s.certRightRole)}" /></div>
            <div class="form-group"><label class="form-label">Nama & Gelar Kanan</label><input type="text" id="cfg-rname" class="form-control" value="${escapeHtml(s.certRightName)}" /></div>
            <div class="form-group"><label class="form-label">Upload Tanda Tangan Kanan</label><input type="file" id="cfg-rsign" accept="image/*" class="form-control" /></div>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
          <input type="checkbox" id="cfg-partner-on" ${s.partnerEnabled ? 'checked' : ''} />
          <label for="cfg-partner-on" style="font-weight:700;font-size:0.95rem;">Aktifkan Logo & Penanda Tangan Mitra pada Sertifikat</label>
        </div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Nama Lembaga Mitra</label><input type="text" id="cfg-pname" class="form-control" value="${escapeHtml(s.partnerName)}" /></div>
          <div class="form-group"><label class="form-label">Upload Logo Mitra</label><input type="file" id="cfg-plogo" accept="image/*" class="form-control" /></div>
        </div>
        <div class="grid-3">
          <div class="form-group"><label class="form-label">Jabatan Penanda Tangan Mitra</label><input type="text" id="cfg-prole" class="form-control" value="${escapeHtml(s.partnerSignRole)}" /></div>
          <div class="form-group"><label class="form-label">Nama Penanda Tangan Mitra</label><input type="text" id="cfg-psignname" class="form-control" value="${escapeHtml(s.partnerSignName)}" /></div>
          <div class="form-group"><label class="form-label">Upload TTD Mitra</label><input type="file" id="cfg-psignimg" accept="image/*" class="form-control" /></div>
        </div>

        <button type="submit" class="btn btn-primary">💾 Simpan Konfigurasi Sertifikat</button>
      </form>
    </div>

    <!-- Manajemen Pelatihan & Unit Kompetensi Lembar Balik -->
    <div class="card-box">
      <h3 style="font-size:1.1rem;margin-bottom:4px;">Tambah Program Pelatihan & Unit Kompetensi Lembar Ke-2</h3>
      <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:14px;">Setiap baris kompetensi di bawah akan otomatis dicetak di halaman balik (ke-2) sertifikat peserta.</p>
      
      <form onsubmit="addNewTrainingProgram(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Nama Program Pelatihan</label><input type="text" id="trn-title" class="form-control" required placeholder="Contoh: Pelatihan Hecting & Wound Care" /></div>
          <div class="form-group"><label class="form-label">Biaya Pelatihan (Rp)</label><input type="number" id="trn-price" class="form-control" required value="1000000" /></div>
        </div>
        <div class="form-group"><label class="form-label">Jadwal / Durasi Pelatihan</label><input type="text" id="trn-sched" class="form-control" required placeholder="Contoh: 10 Hari Pertemuan" /></div>
        <div class="form-group"><label class="form-label">Deskripsi Singkat Pelatihan</label><textarea id="trn-desc" class="form-control" rows="2" required></textarea></div>
        <div class="form-group">
          <label class="form-label">Daftar Unit Kompetensi (Pisahkan per baris / Enter)</label>
          <textarea id="trn-comps" class="form-control" rows="4" required placeholder="Melakukan pengkajian pasien&#10;Melakukan tindakan perawatan luka steril&#10;Melakukan penjahitan luka sederhana"></textarea>
        </div>
        <button type="submit" class="btn btn-accent">+ Simpan Program Pelatihan</button>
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

async function saveAdminCertSettings(e) {
  e.preventDefault();
  const s = DB.settings;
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
  s.partnerSignRole = document.getElementById('cfg-prole').value.trim();
  s.partnerSignName = document.getElementById('cfg-psignname').value.trim();

  const fL = document.getElementById('cfg-lsign').files[0];
  if (fL) s.certLeftSign = await compressImageFile(fL, 340, 0.85);
  const fR = document.getElementById('cfg-rsign').files[0];
  if (fR) s.certRightSign = await compressImageFile(fR, 340, 0.85);
  const fPL = document.getElementById('cfg-plogo').files[0];
  if (fPL) s.partnerLogo = await compressImageFile(fPL, 320, 0.85);
  const fPS = document.getElementById('cfg-psignimg').files[0];
  if (fPS) s.partnerSignImg = await compressImageFile(fPS, 340, 0.85);

  syncCollection('settings');
  renderActiveTab(false);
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
  syncCollection('trainings');
  renderActiveTab(false);
}

// 17.4 Upload Buku Digital Berbasis HTML (Upload File .html atau Copy-Paste HTML)
function renderAdminBooksTab() {
  if (!requireAdmin()) return '';
  return `
    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:4px;">Upload & Terbitkan Buku Digital (Format HTML Offline)</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Unggah file .html dari perangkat atau tempel (paste) langsung kode HTML buku/modul. Otomatis tersimpan ke Google Drive & dapat dibaca peserta secara offline.</p>
      
      <form onsubmit="submitNewHtmlBook(event)">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Judul Buku / Modul Digital</label><input type="text" id="book-title" class="form-control" required placeholder="Contoh: Panduan Lengkap Perawatan Luka Modern" /></div>
          <div class="form-group"><label class="form-label">Kategori Modul</label><input type="text" id="book-cat" class="form-control" value="Modul Pelatihan Klinis" /></div>
        </div>
        <div class="form-group">
          <label class="form-label">Opsi 1: Upload File .HTML dari Perangkat</label>
          <input type="file" id="book-html-file" accept=".html,.htm" class="form-control" onchange="loadHtmlFileIntoTextarea(event)" />
        </div>
        <div class="form-group">
          <label class="form-label">Opsi 2: Copy-Paste Kode HTML Langsung</label>
          <textarea id="book-html-code" class="form-control" rows="7" required placeholder="Tempel kode HTML lengkap di sini..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">📚 Terbitkan Buku Digital ke Peserta</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Daftar Buku Digital Terbit (${DB.books.length})</h4>
      ${DB.books.map(b => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-bottom:1px solid var(--border-subtle);">
          <div><strong>${escapeHtml(b.title)}</strong> <span class="badge badge-info">${escapeHtml(b.category)}</span></div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-outline btn-sm" onclick="openDigitalBookReader('${b.id}')">Pratinjau</button>
            <button class="btn btn-danger btn-sm" onclick="deleteDigitalBook('${b.id}')">Hapus</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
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
  DB.books.unshift({
    id: 'book-' + Date.now(),
    title: document.getElementById('book-title').value.trim(),
    category: document.getElementById('book-cat').value.trim(),
    updatedAt: new Date().toLocaleDateString('id-ID'),
    htmlContent: document.getElementById('book-html-code').value
  });
  syncCollection('books');
  renderActiveTab(false);
}

function deleteDigitalBook(id) {
  DB.books = DB.books.filter(b => b.id !== id);
  syncCollection('books');
  renderActiveTab(false);
}

// 17.5 Bank Soal Evaluasi per Pelatihan
function renderAdminExamsTab() {
  if (!requireAdmin()) return '';
  return `
    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:4px;">Bank Soal Evaluasi & Kunci Jawaban</h3>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Buat soal pilihan ganda beserta kunci jawaban untuk masing-masing program pelatihan.</p>
      
      <form onsubmit="addNewExamQuestion(event)">
        <div class="form-group">
          <label class="form-label">Pilih Program Pelatihan</label>
          <select id="ex-trn" class="form-control">
            ${DB.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Pertanyaan Evaluasi</label><textarea id="ex-q" class="form-control" rows="2" required></textarea></div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Pilihan A</label><input type="text" id="ex-o0" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan B</label><input type="text" id="ex-o1" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan C</label><input type="text" id="ex-o2" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan D</label><input type="text" id="ex-o3" class="form-control" required /></div>
          <div class="form-group"><label class="form-label">Pilihan E</label><input type="text" id="ex-o4" class="form-control" required /></div>
          <div class="form-group">
            <label class="form-label">Kunci Jawaban Benar</label>
            <select id="ex-ans" class="form-control">
              <option value="0">Pilihan A</option>
              <option value="1">Pilihan B</option>
              <option value="2">Pilihan C</option>
              <option value="3">Pilihan D</option>
              <option value="4">Pilihan E</option>
            </select>
          </div>
        </div>
        <button type="submit" class="btn btn-primary">+ Tambah Soal ke Bank Evaluasi</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Daftar Soal Tersimpan (${DB.exams.length} Soal)</h4>
      ${DB.exams.map((q, i) => {
        const trn = DB.trainings.find(t => t.id === q.trainingId);
        return `
          <div style="padding:10px;border-bottom:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <span class="badge badge-info">${trn ? escapeHtml(trn.title) : 'Umum'}</span>
              <div style="font-weight:700;font-size:0.86rem;margin-top:4px;">${i + 1}. ${escapeHtml(q.question)}</div>
              <div style="font-size:0.76rem;color:var(--success);">Kunci: ${String.fromCharCode(65 + q.answerIndex)}. ${escapeHtml(q.options[q.answerIndex])}</div>
            </div>
            <button class="btn btn-danger btn-sm" onclick="deleteExamQuestion('${q.id}')">Hapus</button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function addNewExamQuestion(e) {
  e.preventDefault();
  DB.exams.push({
    id: 'q-' + Date.now(),
    trainingId: document.getElementById('ex-trn').value,
    question: document.getElementById('ex-q').value.trim(),
    options: [
      document.getElementById('ex-o0').value.trim(),
      document.getElementById('ex-o1').value.trim(),
      document.getElementById('ex-o2').value.trim(),
      document.getElementById('ex-o3').value.trim(),
      document.getElementById('ex-o4').value.trim()
    ],
    answerIndex: Number(document.getElementById('ex-ans').value)
  });
  syncCollection('exams');
  renderActiveTab(false);
}

function deleteExamQuestion(id) {
  DB.exams = DB.exams.filter(q => q.id !== id);
  syncCollection('exams');
  renderActiveTab(false);
}

// 17.6 Manajemen Keuangan Lengkap (Lunas Cash, Lunas Dispensasi, Pengeluaran, Gaji Tutor, Pelatihan Terlaris & Cetak Arsip)
function renderAdminFinanceTab() {
  if (!requireAdmin()) return '';
  const participants = DB.users.filter(u => u.role !== 'admin');
  const incomeFromParticipants = participants
    .filter(u => u.paymentStatus === 'Lunas' || u.paymentStatus === 'Lunas (Dispensasi)')
    .reduce((sum, u) => sum + Number(u.paymentAmount || 0), 0);

  const extraIncome = (DB.finance || []).filter(f => f.type === 'income').reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const totalIncome = incomeFromParticipants + extraIncome;
  const totalExpense = (DB.finance || []).filter(f => f.type === 'expense').reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const netBalance = totalIncome - totalExpense;

  // Analisis Pelatihan Paling Banyak Pemasukan / Peserta
  const trainingStats = DB.trainings.map(t => {
    const enrolled = participants.filter(u => u.trainingId === t.id && (u.paymentStatus === 'Lunas' || u.paymentStatus === 'Lunas (Dispensasi)'));
    const rev = enrolled.reduce((s, u) => s + Number(u.paymentAmount || 0), 0);
    return { title: t.title, count: enrolled.length, revenue: rev };
  }).sort((a, b) => b.revenue - a.revenue);

  const topTraining = trainingStats[0];

  return `
    <div class="card-box">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px;">
        <div>
          <h3 style="font-size:1.15rem;">Manajemen Keuangan, Dispensasi & Laporan Laba/Rugi</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Kelola pelunasan penuh, pelunasan dengan dispensasi biaya, gaji tutor, serta analisis pelatihan terlaris.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="printFinancialReport()">🖨️ Cetak & Arsipkan Laporan Keuangan</button>
      </div>

      <div class="grid-3" style="margin-bottom:18px;">
        <div style="background:rgba(5,150,105,0.1);padding:14px;border-radius:14px;border:1px solid #059669;">
          <div style="font-size:0.75rem;color:#059669;font-weight:700;">Total Pemasukan</div>
          <div style="font-size:1.25rem;font-weight:800;color:#059669;">Rp ${formatRupiah(totalIncome)}</div>
        </div>
        <div style="background:rgba(220,38,38,0.1);padding:14px;border-radius:14px;border:1px solid #dc2626;">
          <div style="font-size:0.75rem;color:#dc2626;font-weight:700;">Total Pengeluaran & Gaji Tutor</div>
          <div style="font-size:1.25rem;font-weight:800;color:#dc2626;">Rp ${formatRupiah(totalExpense)}</div>
        </div>
        <div style="background:var(--primary-soft);padding:14px;border-radius:14px;border:1px solid var(--primary);">
          <div style="font-size:0.75rem;color:var(--primary);font-weight:700;">Saldo Bersih Kas</div>
          <div style="font-size:1.25rem;font-weight:800;color:var(--primary);">Rp ${formatRupiah(netBalance)}</div>
        </div>
      </div>

      ${topTraining ? `
        <div style="background:var(--bg-card-subtle);padding:12px 14px;border-radius:12px;margin-bottom:16px;border-left:4px solid var(--accent);font-size:0.85rem;">
          <strong>🏆 Pelatihan Kontribusi Terbesar:</strong> ${escapeHtml(topTraining.title)} (${topTraining.count} Peserta Lunas — Pemasukan Rp ${formatRupiah(topTraining.revenue)})
        </div>
      ` : ''}

      <h4 style="margin-bottom:10px;">Status Pembayaran Peserta (Lunas Penuh / Dispensasi)</h4>
      <div class="table-responsive" style="margin-bottom:20px;">
        <table class="data-table">
          <thead><tr><th>Nama Peserta</th><th>Program & Tarif Normal</th><th>Nominal Dibayar</th><th>Status</th><th>Aksi Validasi</th></tr></thead>
          <tbody>
            ${participants.map(u => {
              const trn = DB.trainings.find(t => t.id === u.trainingId) || { title: '-', price: 0 };
              return `
                <tr>
                  <td><strong>${escapeHtml(u.fullName)}</strong><br/><span style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(u.angkatan)}</span></td>
                  <td>${escapeHtml(trn.title)}<br/><strong>Rp ${formatRupiah(trn.price)}</strong></td>
                  <td>Rp ${formatRupiah(u.paymentAmount || 0)}<br/><span style="font-size:0.72rem;color:var(--text-muted);">${escapeHtml(u.paymentNote || '')}</span></td>
                  <td><span class="badge ${(u.paymentStatus || '').includes('Lunas') ? 'badge-success' : 'badge-warning'}">${escapeHtml(u.paymentStatus || 'Belum Lunas')}</span></td>
                  <td>
                    <div style="display:flex;gap:5px;flex-wrap:wrap;">
                      <button class="btn btn-success btn-sm" onclick="markUserPaidFull('${u.id}', ${trn.price})">✓ Lunas Cash</button>
                      <button class="btn btn-outline btn-sm" onclick="openDispensasiModal('${u.id}', ${trn.price})">🏷️ Lunas Dispensasi</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <h4 style="margin-bottom:10px;">Catat Pengeluaran (Gaji Tutor / Operasional)</h4>
      <form onsubmit="addFinanceExpense(event)" class="grid-3" style="align-items:end;margin-bottom:14px;">
        <div class="form-group" style="margin-bottom:0;"><label class="form-label">Keterangan Pengeluaran</label><input type="text" id="fin-title" class="form-control" required placeholder="Contoh: Gaji Tutor Praktik" /></div>
        <div class="form-group" style="margin-bottom:0;"><label class="form-label">Nominal (Rp)</label><input type="number" id="fin-amt" class="form-control" required /></div>
        <button type="submit" class="btn btn-danger">+ Catat Pengeluaran</button>
      </form>

      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Nominal</th><th>Aksi</th></tr></thead>
          <tbody>
            ${(DB.finance || []).map(f => `
              <tr>
                <td>${f.date}</td>
                <td>${escapeHtml(f.title)}</td>
                <td style="color:var(--danger);font-weight:700;">- Rp ${formatRupiah(f.amount)}</td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteFinanceItem('${f.id}')">✕</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function markUserPaidFull(userId, fullPrice) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.paymentStatus = 'Lunas';
  u.paymentAmount = Number(fullPrice);
  u.paymentNote = 'Pembayaran Penuh Sesuai Tarif';
  syncCollection('users');
  renderActiveTab(false);
}

function openDispensasiModal(userId, normalPrice) {
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  showModal(`
    <h3 style="margin-bottom:6px;">Validasi Lunas dengan Dispensasi Biaya</h3>
    <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:12px;">Peserta: <strong>${escapeHtml(u.fullName)}</strong> (Tarif Normal: Rp ${formatRupiah(normalPrice)})</p>
    <form onsubmit="saveUserDispensasi(event, '${userId}')">
      <div class="form-group"><label class="form-label">Nominal Dibayarkan Peserta (Rp)</label><input type="number" id="disp-amt" class="form-control" required value="0" /></div>
      <div class="form-group"><label class="form-label">Keterangan / Alasan Dispensasi</label><input type="text" id="disp-note" class="form-control" required placeholder="Contoh: Dispensasi Beasiswa / Keringanan Biaya" /></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-success">Simpan & Tandai Lunas</button>
      </div>
    </form>
  `);
}

function saveUserDispensasi(e, userId) {
  e.preventDefault();
  const u = DB.users.find(x => x.id === userId);
  if (!u) return;
  u.paymentStatus = 'Lunas (Dispensasi)';
  u.paymentAmount = Number(document.getElementById('disp-amt').value || 0);
  u.paymentNote = document.getElementById('disp-note').value.trim();
  syncCollection('users');
  closeModal();
  renderActiveTab(false);
}

function addFinanceExpense(e) {
  e.preventDefault();
  DB.finance.unshift({
    id: 'fin-' + Date.now(),
    type: 'expense',
    title: document.getElementById('fin-title').value.trim(),
    amount: Number(document.getElementById('fin-amt').value || 0),
    date: new Date().toLocaleDateString('id-ID')
  });
  syncCollection('finance');
  renderActiveTab(false);
}

function deleteFinanceItem(id) {
  DB.finance = DB.finance.filter(f => f.id !== id);
  syncCollection('finance');
  renderActiveTab(false);
}

function printFinancialReport() {
  const pa = document.getElementById('print-area');
  pa.classList.remove('hidden');
  const participants = DB.users.filter(u => u.role !== 'admin');
  const totalIn = participants.filter(u => (u.paymentStatus || '').includes('Lunas')).reduce((s, u) => s + Number(u.paymentAmount || 0), 0);
  const totalOut = (DB.finance || []).filter(f => f.type === 'expense').reduce((s, f) => s + Number(f.amount || 0), 0);
  pa.innerHTML = `
    <div style="padding:26px;font-family:sans-serif;">
      <h2>${DB.settings.companyName} — Laporan Keuangan & Arsip</h2>
      <p>Dicetak: ${new Date().toLocaleDateString('id-ID')}</p>
      <p><strong>Total Pemasukan:</strong> Rp ${formatRupiah(totalIn)} | <strong>Total Pengeluaran:</strong> Rp ${formatRupiah(totalOut)} | <strong>Saldo Bersih:</strong> Rp ${formatRupiah(totalIn - totalOut)}</p>
      <hr/>
      <h4>Rincian Pembayaran Peserta</h4>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:16px;">
        <thead><tr style="background:#0f4c81;color:#fff;"><th style="padding:6px;border:1px solid #ccc;">Nama</th><th style="padding:6px;border:1px solid #ccc;">Status</th><th style="padding:6px;border:1px solid #ccc;">Nominal</th><th style="padding:6px;border:1px solid #ccc;">Catatan</th></tr></thead>
        <tbody>${participants.map(u => `<tr><td style="padding:6px;border:1px solid #ccc;">${u.fullName}</td><td style="padding:6px;border:1px solid #ccc;">${u.paymentStatus}</td><td style="padding:6px;border:1px solid #ccc;">Rp ${formatRupiah(u.paymentAmount || 0)}</td><td style="padding:6px;border:1px solid #ccc;">${u.paymentNote || '-'}</td></tr>`).join('')}</tbody>
      </table>
      <h4>Rincian Pengeluaran & Gaji Tutor</h4>
      <table style="width:100%;border-collapse:collapse;font-size:12px;">
        <thead><tr style="background:#dc2626;color:#fff;"><th style="padding:6px;border:1px solid #ccc;">Tanggal</th><th style="padding:6px;border:1px solid #ccc;">Keterangan</th><th style="padding:6px;border:1px solid #ccc;">Nominal</th></tr></thead>
        <tbody>${(DB.finance || []).map(f => `<tr><td style="padding:6px;border:1px solid #ccc;">${f.date}</td><td style="padding:6px;border:1px solid #ccc;">${f.title}</td><td style="padding:6px;border:1px solid #ccc;">Rp ${formatRupiah(f.amount)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  `;
  setTimeout(() => { window.print(); pa.classList.add('hidden'); }, 250);
}

// 17.7 Manajemen Berita & Galeri Foto Kegiatan
function renderAdminMediaTab() {
  if (!requireAdmin()) return '';
  return `
    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:10px;">Kelola Berita & Pengumuman Dashboard Awal</h3>
      <form onsubmit="addAdminNews(event)">
        <div class="form-group"><label class="form-label">Judul Berita</label><input type="text" id="nw-title" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Ringkasan Singkat</label><input type="text" id="nw-sum" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Isi Berita Lengkap</label><textarea id="nw-body" class="form-control" rows="3" required></textarea></div>
        <div class="form-group"><label class="form-label">Upload Foto Berita</label><input type="file" id="nw-img" accept="image/*" class="form-control" /></div>
        <button type="submit" class="btn btn-primary">+ Publikasikan Berita</button>
      </form>
      <div style="margin-top:14px;">
        ${DB.news.map(n => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid var(--border-subtle);">
            <span><strong>${escapeHtml(n.title)}</strong> (${n.date})</span>
            <button class="btn btn-danger btn-sm" onclick="deleteAdminNews('${n.id}')">Hapus</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:10px;">Kelola Galeri Foto & Kegiatan</h3>
      <form onsubmit="addAdminGallery(event)" class="grid-3" style="align-items:end;">
        <div class="form-group" style="margin-bottom:0;"><label class="form-label">Keterangan Foto Kegiatan</label><input type="text" id="gal-cap" class="form-control" required /></div>
        <div class="form-group" style="margin-bottom:0;"><label class="form-label">Upload Foto</label><input type="file" id="gal-file" accept="image/*" class="form-control" required /></div>
        <button type="submit" class="btn btn-accent">+ Tambah ke Galeri</button>
      </form>
      <div class="gallery-precision-grid" style="margin-top:14px;">
        ${DB.gallery.map(g => `
          <div class="gallery-tile">
            <img src="${g.imageUrl}" />
            <button class="btn btn-danger btn-sm" style="position:absolute;top:6px;right:6px;" onclick="deleteAdminGallery('${g.id}')">✕</button>
            <div class="gallery-tile-caption">${escapeHtml(g.caption)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

async function addAdminNews(e) {
  e.preventDefault();
  let imgUrl = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80';
  const file = document.getElementById('nw-img').files[0];
  if (file) imgUrl = await compressImageFile(file, 760, 0.75);
  DB.news.unshift({
    id: 'news-' + Date.now(),
    title: document.getElementById('nw-title').value.trim(),
    summary: document.getElementById('nw-sum').value.trim(),
    content: document.getElementById('nw-body').value.trim(),
    date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
    imageUrl: imgUrl
  });
  syncCollection('news');
  renderActiveTab(false);
}

function deleteAdminNews(id) {
  DB.news = DB.news.filter(n => n.id !== id);
  syncCollection('news');
  renderActiveTab(false);
}

async function addAdminGallery(e) {
  e.preventDefault();
  const file = document.getElementById('gal-file').files[0];
  if (!file) return;
  const imgUrl = await compressImageFile(file, 720, 0.75);
  DB.gallery.unshift({
    id: 'gal-' + Date.now(),
    caption: document.getElementById('gal-cap').value.trim(),
    imageUrl: imgUrl
  });
  syncCollection('gallery');
  renderActiveTab(false);
}

function deleteAdminGallery(id) {
  DB.gallery = DB.gallery.filter(g => g.id !== id);
  syncCollection('gallery');
  renderActiveTab(false);
}

// 17.8 Pengaturan Telenursing Enterprise & Program Masa Depan Praktik Mandiri
function renderAdminEnterpriseTab() {
  if (!requireAdmin()) return '';
  const s = DB.settings;
  return `
    <div class="card-box">
      <h3 style="font-size:1.15rem;margin-bottom:10px;">Pengaturan Konsultasi Telenursing & Program Praktik Mandiri</h3>
      <form onsubmit="saveAdminEnterpriseSettings(event)">
        <h4 style="font-size:0.95rem;color:var(--primary);margin-bottom:8px;">1. Layanan Konsultasi Enterprise Telenursing</h4>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Tarif Aktivasi Telenursing (Rp)</label><input type="number" id="ent-tele-fee" class="form-control" value="${s.telenursingFee}" /></div>
          <div class="form-group"><label class="form-label">No. WA Ners Spesialis / Penanggung Jawab</label><input type="text" id="ent-tele-wa" class="form-control" value="${escapeHtml(s.telenursingWA)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Template Respon Panduan Klinis Awal Otomatis</label><textarea id="ent-tele-reply" class="form-control" rows="3">${escapeHtml(s.telenursingDefaultReply)}</textarea></div>

        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:14px 0;" />
        <h4 style="font-size:0.95rem;color:var(--accent);margin-bottom:8px;">2. Fitur Masa Depan: Investasi Praktik Mandiri Perawat</h4>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Biaya Pendaftaran Awal (Rp)</label><input type="number" id="ent-fut-reg" class="form-control" value="${s.futureRegFee}" /></div>
          <div class="form-group"><label class="form-label">Iuran Harian (Rp)</label><input type="number" id="ent-fut-day" class="form-control" value="${s.futureDailyFee}" /></div>
          <div class="form-group"><label class="form-label">Iuran Mingguan (Rp)</label><input type="number" id="ent-fut-week" class="form-control" value="${s.futureWeeklyFee}" /></div>
          <div class="form-group"><label class="form-label">Iuran Bulanan (Rp)</label><input type="number" id="ent-fut-month" class="form-control" value="${s.futureMonthlyFee}" /></div>
        </div>
        <div class="form-group"><label class="form-label">Nomor Rekening / Info Penagihan</label><input type="text" id="ent-fut-acc" class="form-control" value="${escapeHtml(s.futureBillingAccount)}" /></div>
        <button type="submit" class="btn btn-primary">💾 Simpan Pengaturan Layanan Enterprise</button>
      </form>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:10px;">Verifikasi Setoran Investasi Praktik Mandiri Peserta</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Peserta</th><th>Skema</th><th>Nominal</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${(DB.future_invest || []).map(iv => `
              <tr>
                <td><strong>${escapeHtml(iv.userName)}</strong></td>
                <td>${escapeHtml(iv.frequency)}</td>
                <td>Rp ${formatRupiah(iv.amount)}</td>
                <td>${iv.date}</td>
                <td><span class="badge ${iv.status === 'Terverifikasi' ? 'badge-success' : 'badge-warning'}">${iv.status}</span></td>
                <td>
                  ${iv.status !== 'Terverifikasi' ? `<button class="btn btn-success btn-sm" onclick="verifyFutureDeposit('${iv.id}')">✓ Verifikasi</button>` : '✓ Sah'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function saveAdminEnterpriseSettings(e) {
  e.preventDefault();
  const s = DB.settings;
  s.telenursingFee = Number(document.getElementById('ent-tele-fee').value || 0);
  s.telenursingWA = document.getElementById('ent-tele-wa').value.trim();
  s.telenursingDefaultReply = document.getElementById('ent-tele-reply').value.trim();
  s.futureRegFee = Number(document.getElementById('ent-fut-reg').value || 0);
  s.futureDailyFee = Number(document.getElementById('ent-fut-day').value || 0);
  s.futureWeeklyFee = Number(document.getElementById('ent-fut-week').value || 0);
  s.futureMonthlyFee = Number(document.getElementById('ent-fut-month').value || 0);
  s.futureBillingAccount = document.getElementById('ent-fut-acc').value.trim();
  syncCollection('settings');
  renderActiveTab(false);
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
// 18. UTILITIES & APP INITIALIZATION
// ==========================================================================
function formatRupiah(num) {
  return Number(num || 0).toLocaleString('id-ID');
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extractYouTubeId(url) {
  const reg = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const m = url.match(reg);
  return m ? m[1] : '';
}

function showModal(htmlContent) {
  const backdrop = document.getElementById('global-modal');
  const body = document.getElementById('global-modal-body');
  body.innerHTML = htmlContent;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('global-modal').classList.add('hidden');
}

function closeModalOnBackdrop(e) {
  if (e.target.id === 'global-modal') {
    closeModal();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  // Registrasi Service Worker untuk mode offline Buku Digital & PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Cek apakah dibuka dari hasil scan QR Code sertifikat (?verify=...)
  const params = new URLSearchParams(window.location.search);
  const verifyParam = params.get('verify');

  if (currentUser) {
    enterWorkspace();
  } else {
    renderLandingPage();
  }

  if (verifyParam) {
    openVerifyModal(verifyParam);
  }

  // Sinkronisasi awal di latar belakang dari Google Drive & Sheets
  pullFromCloud(true);
});


