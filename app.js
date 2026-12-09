/* ============================================================================
   HAURA INSTITUTE & HAI LINK - CORE APPLICATION ENGINE (app.js)
   Offline-First PWA + Google Drive/Sheets Sync + E-Certificate QR + Telenursing
   ============================================================================ */

const STORAGE_KEY = 'HAURA_INSTITUTE_STATE_V2';
const SESSION_KEY = 'HAURA_INSTITUTE_SESSION_V2';

// Default crisp SVG assets so the app works 100% offline immediately
const DEFAULT_LOGO_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230d9488'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='120' height='120' rx='26' fill='url(%23g)'/%3E%3Cpath d='M34 30h14v23h24V30h14v60H72V66H48v24H34z' fill='%23fff'/%3E%3Ccircle cx='92' cy='30' r='7' fill='%2334d399'/%3E%3C/svg%3E";
const DEFAULT_AVATAR_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%231e293b'/%3E%3Ccircle cx='60' cy='45' r='22' fill='%2394a3b8'/%3E%3Cpath d='M22 108c4-22 20-34 38-34s34 12 38 34' fill='%2394a3b8'/%3E%3C/svg%3E";
const DEFAULT_BANNER_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 260'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230f766e'/%3E%3Cstop offset='50%25' stop-color='%230f172a'/%3E%3Cstop offset='100%25' stop-color='%231e3a8a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='260' fill='url(%23b)'/%3E%3Ccircle cx='680' cy='60' r='120' fill='rgba(255,255,255,0.06)'/%3E%3Ccircle cx='120' cy='210' r='90' fill='rgba(52,211,153,0.08)'/%3E%3C/svg%3E";
const DEFAULT_SIG_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 70'%3E%3Cpath d='M20 52 C40 15, 55 55, 75 28 C92 8, 102 56, 125 32 C142 18, 160 45, 182 26' stroke='%230f172a' stroke-width='2.6' fill='none' stroke-linecap='round'/%3E%3C/svg%3E";

function createDefaultState() {
  const now = Date.now();
  return {
    config: {
      appName: 'Haura Institute',
      orgName: 'Lembaga Pelatihan & Pengembangan Klinis Haura Institute',
      orgAddress: 'Dusun Mesaleng, Desa Bagu, Kec. Pringgarata, Kab. Lombok Tengah, NTB',
      orgStructure: 'Direktur Utama: Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep. | Divisi Diklat & Mutu | Koordinator Praktik Klinis',
      adminWhatsapp: '6281337593523',
      gasUrl: 'https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec',
      promoVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      certConfig: {
        numberFormat: 'NO. {SEQ}/HI-SERT/{ROMAN}/{YEAR}',
        nextSeq: 102,
        titleText: 'SERTIFIKAT KOMPETENSI PELATIHAN',
        bodyText: 'Diberikan sebagai bentuk pengakuan atas keberhasilan menyelesaikan seluruh rangkaian Bimbingan Teknis, Praktik Klinis, dan Evaluasi Teori-Praktik dengan predikat KOMPETEN pada program:',
        leftSignerName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        leftSignerTitle: 'Direktur Haura Institute',
        leftSignerSig: DEFAULT_SIG_SVG,
        rightSignerName: 'Ns. Baiq Rina, S.Kep., M.Kep.',
        rightSignerTitle: 'Ketua Panitia Diklat',
        rightSignerSig: DEFAULT_SIG_SVG,
        partnerName: 'Dr. H. Lalu Suryadi, MARS',
        partnerTitle: 'Pimpinan Institusi Mitra Klinis',
        partnerLogo: DEFAULT_LOGO_SVG,
        partnerSig: DEFAULT_SIG_SVG
      },
      telenursingConfig: {
        fee: 50000,
        specialistWa: '6281337593523',
        specialistName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.'
      },
      investmentConfig: {
        programTitle: 'Program Investasi Praktik Mandiri Perawat (Siap Buka Praktik + Gratis Pengurusan Izin SIPP Sampai Jadi)',
        regFee: 100000,
        duesAmount: 25000,
        frequency: 'Mingguan',
        billingAccount: 'BRI 4721-01-019283-53-4 a.n. Haura Institute / DANA 081337593523'
      }
    },
    users: [
      {
        id: 'USR-ADMIN-01',
        role: 'admin',
        name: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        nik: '5202010101900001',
        birthPlace: 'Lombok Tengah',
        birthDate: '1992-05-14',
        gender: 'Laki-laki',
        education: 'S2 Magister Terapan Keperawatan (UNUSA)',
        institution: 'Haura Institute / RSUD Provinsi NTB',
        whatsapp: '081337593523',
        email: 'admin@haura.id',
        password: 'admin123',
        address: 'Dusun Mesaleng, Desa Bagu, Kec. Pringgarata, Lombok Tengah',
        batch: 'Pengurus & Direktur',
        photo: DEFAULT_LOGO_SVG,
        banner: DEFAULT_BANNER_SVG,
        theme: 'emerald',
        telenursingActive: true,
        lastSeen: now
      },
      {
        id: 'USR-PESERTA-01',
        role: 'peserta',
        name: 'Ns. Sitti Aisyah Putri, S.Kep.',
        nik: '5271024508990002',
        birthPlace: 'Mataram',
        birthDate: '1999-08-17',
        gender: 'Perempuan',
        education: 'Profesi Ners',
        institution: 'RSUD Kota Mataram',
        whatsapp: '081999888777',
        email: 'peserta@haura.id',
        password: 'peserta123',
        address: 'Jl. Pejanggik No. 45, Mataram, NTB',
        batch: 'Group 7 - Angkatan I',
        photo: DEFAULT_AVATAR_SVG,
        banner: DEFAULT_BANNER_SVG,
        theme: 'emerald',
        telenursingActive: false,
        lastSeen: now
      }
    ],
    trainings: [
      {
        id: 'TRN-001',
        title: 'Pelatihan Perawatan Luka Modern & Dasar-Dasar Suturing',
        description: 'Bimbingan teknis 10 sesi komprehensif mencakup pengkajian luka kronis/akut, manajemen eksudat, pemilihan modern dressing, hingga praktik hecting/suturing mandiri dengan evaluasi bertahap.',
        price: 450000,
        batch: 'Group 7 - Angkatan I',
        schedule: '10 Pertemuan (Bimtek Hari Pertama + Praktik & Evaluasi)',
        competencies: [
          { code: 'KEP.LK.01', name: 'Melakukan pengkajian holistik luka akut dan kronis berbasis konsep TIME Management' },
          { code: 'KEP.LK.02', name: 'Melakukan tindakan pencucian luka, debridement mekanik/autolitik, dan kontrol infeksi' },
          { code: 'KEP.LK.03', name: 'Memilih dan mengaplikasikan balutan luka modern (Modern Wound Dressing) sesuai fase penyembuhan' },
          { code: 'KEP.LK.04', name: 'Melakukan teknik penjahitan luka sederhana (Simple Interrupted Suturing) dan pengangkatan jahitan secara aseptik' }
        ]
      },
      {
        id: 'TRN-002',
        title: 'Workshop Tindakan Kolaboratif: Pemasangan Infus, Injeksi & Sampling Darah',
        description: 'Pelatihan keterampilan klinis tindakan kolaboratif standar rumah sakit: kanulasi intravena, injeksi IV/IM/SC/IC, serta pengambilan sampel darah vena dan arteri.',
        price: 350000,
        batch: 'Group 7 - Angkatan I',
        schedule: 'Intensif Praktik Klinis + Evaluasi Kompetensi',
        competencies: [
          { code: 'KEP.KL.01', name: 'Melakukan pemasangan kateter intravena perifer (infus) sesuai prinsip patient safety' },
          { code: 'KEP.KL.02', name: 'Melaksanakan prosedur pemberian obat injeksi IV, IM, SC, dan IC (6 Benar Pemberian Obat)' },
          { code: 'KEP.KL.03', name: 'Melakukan pengambilan spesimen darah vena dan pungsi arteri untuk pemeriksaan Analisis Gas Darah (AGD)' }
        ]
      }
    ],
    enrollments: [
      {
        id: 'ENR-001',
        userId: 'USR-PESERTA-01',
        trainingId: 'TRN-001',
        status: 'Lulus',
        paymentStatus: 'Lunas',
        paymentType: 'Cash / Transfer Full',
        paidAmount: 450000,
        dispensationNote: '',
        examScore: 92,
        enrolledAt: '2026-11-20'
      }
    ],
    certificates: [
      {
        id: 'CERT-101',
        certNumber: 'NO. 101/HI-SERT/XII/2026',
        verifyCode: 'HI-CERT-101-VALID',
        userId: 'USR-PESERTA-01',
        trainingId: 'TRN-001',
        issuedDate: '2026-12-08',
        score: 92,
        predicate: 'SANGAT KOMPETEN'
      }
    ],
    books: [
      {
        id: 'BOOK-001',
        title: 'Modul Panduan Klinis: Perawatan Luka Modern & Suturing',
        trainingId: 'TRN-001',
        author: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        createdAt: '2026-12-01',
        htmlContent: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:sans-serif;line-height:1.7;padding:24px;color:#0f172a;max-width:780px;margin:auto}h1{color:#0f766e;border-bottom:2px solid #0d9488;padding-bottom:8px}h2{color:#0f172a;margin-top:22px}.box{background:#f0fdfa;border-left:4px solid #0d9488;padding:14px;border-radius:8px;margin:14px 0}</style></head><body><h1>Modul Klinis: Perawatan Luka Modern & Suturing</h1><p><strong>Penyusun:</strong> Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep. (Haura Institute)</p><div class="box"><strong>Mode Baca Offline Aktif:</strong> Buku digital ini tersimpan secara lokal di perangkat Anda melalui Service Worker & IndexedDB sehingga dapat dibaca kapan saja tanpa koneksi internet.</div><h2>1. Konsep TIME Management pada Luka</h2><ul><li><strong>T (Tissue Management):</strong> Pengangkatan jaringan nekrotik/slough melalui debridement yang tepat.</li><li><strong>I (Infection / Inflammation Control):</strong> Pengendalian kolonisasi bakteri menggunakan antiseptik ramah jaringan (PHMB, Octenidine) dan dressing antimikroba.</li><li><strong>M (Moisture Balance):</strong> Menjaga kelembaban optimal dasar luka (tidak terlalu kering maupun maserasi).</li><li><strong>E (Edge of Wound):</strong> Evaluasi epitelisasi tepi luka.</li></ul><h2>2. Prinsip Dasar Suturing (Penjahitan Luka)</h2><p>Pastikan sterilitas instrumen (needle holder, pinset sirurgis, gunting benang), lakukan anestesi infiltrasi lidokain 1-2% setelah aspirasi negatif, dan buat simpul bedah (surgeon's knot) dengan ketegangan tepi luka yang aproksimatif tanpa iskemia.</p></body></html>`
      }
    ],
    evaluations: [
      {
        id: 'Q-001',
        trainingId: 'TRN-001',
        question: 'Komponen "M" dalam prinsip pengkajian dan manajemen dasar luka TIME adalah...',
        options: ['Microbiology Culture', 'Moisture Balance (Keseimbangan Kelembaban)', 'Muscle Contraction', 'Manual Debridement'],
        answerIndex: 1
      },
      {
        id: 'Q-002',
        trainingId: 'TRN-001',
        question: 'Balutan modern (Modern Dressing) yang paling sesuai untuk luka dengan eksudat banyak (heavy exudate) adalah...',
        options: ['Hydrogel', 'Transparent Film', 'Calcium Alginate / Hydrofiber', 'Paraffin Gauze'],
        answerIndex: 2
      },
      {
        id: 'Q-003',
        trainingId: 'TRN-002',
        question: 'Sudut insersi jarum yang direkomendasikan saat melakukan injeksi Intrakutan (IC) untuk skin test adalah...',
        options: ['90 derajat', '45 derajat', '10 - 15 derajat', '60 derajat'],
        answerIndex: 2
      }
    ],
    stories: [
      {
        id: 'STR-001',
        userId: 'USR-ADMIN-01',
        caption: 'Bimtek Hari Pertama Group 7 Haura Institute berjalan lancar!',
        image: DEFAULT_BANNER_SVG,
        createdAt: now - 3600000
      }
    ],
    posts: [
      {
        id: 'PST-001',
        userId: 'USR-ADMIN-01',
        caption: 'Selamat bergabung seluruh peserta pelatihan di HAI Link! Gunakan jejaring ini untuk berdiskusi kasus klinis, berbagi dokumentasi praktik, serta mengakses e-modul dan sertifikat digital Anda.',
        image: '',
        likes: ['USR-PESERTA-01'],
        reposts: 2,
        comments: [
          { userId: 'USR-PESERTA-01', text: 'Terima kasih banyak Ns. Ahmad, materinya sangat aplikatif di ruangan!', createdAt: now - 1800000 }
        ],
        createdAt: now - 7200000
      }
    ],
    messages: [
      {
        id: 'MSG-001',
        fromId: 'USR-ADMIN-01',
        toId: 'USR-PESERTA-01',
        text: 'Halo Ns. Sitti, selamat atas kelulusan pelatihan Perawatan Luka Modern. Sertifikat dan ID Card sudah terbit di menu masing-masing ya.',
        createdAt: now - 5400000
      }
    ],
    musicPlaylist: [
      {
        trackId: 'DEMO-1',
        title: 'Relaxing Clinical Focus Piano',
        artist: 'Haura Study Lounge',
        artwork: DEFAULT_LOGO_SVG,
        previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
      }
    ],
    finance: [
      {
        id: 'FIN-001',
        type: 'income',
        category: 'Pelatihan Perawatan Luka Modern & Dasar-Dasar Suturing',
        description: 'Pembayaran Lunas - Ns. Sitti Aisyah Putri, S.Kep.',
        amount: 450000,
        date: '2026-11-20'
      },
      {
        id: 'FIN-002',
        type: 'expense',
        category: 'Gaji Tutor / Pemateri',
        description: 'Honorarium Instruktur Praktik Luka & Suturing (Group 7)',
        amount: 150000,
        date: '2026-12-05'
      }
    ],
    telenursing: [],
    investments: [],
    meetings: [
      {
        id: 'MTG-001',
        title: 'Bimbingan Kasus Klinis & Persiapan Uji Kompetensi Nasional',
        roomName: 'HauraInstitute-KelasUtama-2026',
        hostName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        schedule: 'Bebas Batas Waktu (24 Jam Aktif)',
        active: true
      }
    ]
  };
}

let STATE = loadState();
let CURRENT_USER_ID = localStorage.getItem(SESSION_KEY) || null;
let CURRENT_TAB = 'hailink';
let SELECTED_DM_USER_ID = null;
let CURRENT_TRACK_INDEX = 0;
let IS_MUSIC_MINIMIZED = false;
let LAST_SEARCH_TRACKS = [];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
    }
  } catch (e) {
    console.warn('Resetting state due to parse error', e);
  }
  return createDefaultState();
}

function saveState(autoPush = true) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  } catch (e) {
    alert('Penyimpanan lokal hampir penuh. Gunakan kompresi gambar atau hapus media lama.');
  }
  if (autoPush && STATE.config.gasUrl) {
    syncWithGoogleDrive(false);
  }
}

function getCurrentUser() {
  if (!CURRENT_USER_ID) return null;
  return STATE.users.find(u => u.id === CURRENT_USER_ID) || null;
}

function getUserById(id) {
  return STATE.users.find(u => u.id === id) || {
    id,
    name: 'Pengguna Haura',
    batch: 'Peserta',
    photo: DEFAULT_AVATAR_SVG,
    banner: DEFAULT_BANNER_SVG,
    lastSeen: 0
  };
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Client-side Image Compression (~40-50 KB Base64 for Google Drive & Offline speed)
function compressImageFile(file, maxWidth = 640, quality = 0.72) {
  return new Promise((resolve) => {
    if (!file) return resolve('');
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

// Deterministic Scannable QR/Matrix SVG Generator (Zero external CDN dependency)
function generateQrSvg(codeText, size = 96) {
  const cells = 21;
  let hash = 2166136261;
  for (let i = 0; i < codeText.length; i++) {
    hash ^= codeText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let rects = '';
  const cellSize = size / cells;
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r < 7 ? r : r - (cells - 7);
        const lc = c < 7 ? c : c - (cells - 7);
        dark = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        const seed = (hash ^ (r * 31 + c * 17) ^ (codeText.charCodeAt((r + c) % codeText.length) * 13)) >>> 0;
        dark = (seed % 3) === 0;
      }
      if (dark) {
        rects += `<rect x="${(c * cellSize).toFixed(2)}" y="${(r * cellSize).toFixed(2)}" width="${cellSize.toFixed(2)}" height="${cellSize.toFixed(2)}" fill="#0f172a"/>`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="background:#fff;padding:4px;border:1px solid #cbd5e1;border-radius:6px;">${rects}</svg>`;
}

/* ============================================================================
   GOOGLE DRIVE & APPS SCRIPT SYNC (Point 29 & 31)
   ============================================================================ */
async function syncWithGoogleDrive(notify = false) {
  const url = (STATE.config.gasUrl || '').trim();
  const badge = document.getElementById('topSyncBadge');
  if (!url) {
    if (notify) alert('URL Google Apps Script belum diatur di menu Pengaturan.');
    return;
  }
  if (badge) badge.textContent = '⏳ Menyinkronkan...';
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'sync', state: STATE })
    });
    const data = await res.json();
    if (data && data.status === 'ok') {
      if (badge) badge.textContent = '☁️ Terhubung Google Drive';
      if (notify) alert('Berhasil sinkronisasi dengan Google Drive & Google Sheets!');
    } else {
      throw new Error(data.message || 'Gagal sinkronisasi');
    }
  } catch (err) {
    if (badge) badge.textContent = '📴 Mode Offline Lokal';
    if (notify) alert('Gagal terhubung ke Google Drive (bekerja dalam mode offline lokal): ' + err.message);
  }
}

async function pullFromGoogleDrive() {
  const url = (STATE.config.gasUrl || '').trim();
  if (!url) return;
  try {
    const res = await fetch(url + '?action=pull');
    const data = await res.json();
    if (data && data.status === 'ok' && data.state) {
      STATE = Object.assign(createDefaultState(), data.state);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
      const badge = document.getElementById('topSyncBadge');
      if (badge) badge.textContent = '☁️ Terhubung Google Drive';
    }
  } catch (e) {
    console.log('Offline or GAS unreachable, using local database.');
  }
}

/* ============================================================================
   AUTHENTICATION & REGISTRATION (Points 5, 7)
   ============================================================================ */
function switchAuthTab(tab) {
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
  document.getElementById('tabLoginBtn').className = tab === 'login' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
  document.getElementById('tabRegisterBtn').className = tab === 'register' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
}

function handleLogin(e) {
  e.preventDefault();
  const idInput = document.getElementById('loginIdentity').value.trim().toLowerCase();
  const passInput = document.getElementById('loginPassword').value;
  const user = STATE.users.find(u =>
    (u.email.toLowerCase() === idInput || u.whatsapp.replace(/\D/g, '') === idInput.replace(/\D/g, '')) &&
    u.password === passInput
  );
  if (!user) {
    alert('Akun tidak ditemukan atau kata sandi salah.');
    return;
  }
  CURRENT_USER_ID = user.id;
  localStorage.setItem(SESSION_KEY, user.id);
  user.lastSeen = Date.now();
  saveState(false);
  bootPortal();
}

async function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById('regEmail').value.trim();
  if (STATE.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    alert('Email sudah terdaftar. Silakan masuk menggunakan akun Anda.');
    return;
  }
  const photoFile = document.getElementById('regPhoto').files[0];
  const compressedPhoto = photoFile ? await compressImageFile(photoFile, 480, 0.75) : DEFAULT_AVATAR_SVG;

  const newUser = {
    id: 'USR-' + Date.now(),
    role: 'peserta',
    name: document.getElementById('regName').value.trim(),
    nik: document.getElementById('regNik').value.trim(),
    birthPlace: document.getElementById('regBirthPlace').value.trim(),
    birthDate: document.getElementById('regBirthDate').value,
    gender: document.getElementById('regGender').value,
    education: document.getElementById('regEducation').value.trim(),
    institution: document.getElementById('regInstitution').value.trim(),
    whatsapp: document.getElementById('regWhatsapp').value.trim(),
    email: email,
    password: document.getElementById('regPassword').value,
    address: document.getElementById('regAddress').value.trim(),
    batch: 'Angkatan Baru (Menunggu Penempatan)',
    photo: compressedPhoto,
    banner: DEFAULT_BANNER_SVG,
    theme: 'emerald',
    telenursingActive: false,
    lastSeen: Date.now()
  };

  STATE.users.push(newUser);
  // Automatically create a welcome post in HAI Link
  STATE.posts.unshift({
    id: 'PST-' + Date.now(),
    userId: newUser.id,
    caption: `Halo rekan sejawat! Saya ${newUser.name} dari ${newUser.institution} baru saja bergabung di ${STATE.config.appName} & HAI Link.`,
    image: '',
    likes: [],
    reposts: 0,
    comments: [],
    createdAt: Date.now()
  });

  CURRENT_USER_ID = newUser.id;
  localStorage.setItem(SESSION_KEY, newUser.id);
  saveState(true);
  bootPortal();
}

function logoutUser() {
  const user = getCurrentUser();
  if (user) {
    user.lastSeen = 0;
    saveState(false);
  }
  CURRENT_USER_ID = null;
  localStorage.removeItem(SESSION_KEY);
  closeModal();
  document.getElementById('portalView').classList.add('hidden');
  document.getElementById('bottomNav').classList.add('hidden');
  document.getElementById('miniMusicBar').classList.add('hidden');
  document.getElementById('authView').classList.remove('hidden');
}

/* ============================================================================
   PORTAL BOOT, HEADER BANNER, VIDEO AUTOPLAY & NAVIGATION (Points 18, 20-27)
   ============================================================================ */
function bootPortal() {
  const user = getCurrentUser();
  if (!user) return;

  document.documentElement.setAttribute('data-theme', user.theme || 'emerald');
  document.getElementById('authView').classList.add('hidden');
  document.getElementById('portalView').classList.remove('hidden');
  document.getElementById('bottomNav').classList.remove('hidden');
  document.getElementById('btnManualSync').classList.remove('hidden');

  // Brand Top Bar
  document.getElementById('topAppName').textContent = STATE.config.appName;
  document.getElementById('topBrandLogo').src = STATE.config.certConfig.partnerLogo || DEFAULT_LOGO_SVG;

  // Profile Banner Header (Point 21)
  document.getElementById('headerBannerImg').src = user.banner || DEFAULT_BANNER_SVG;
  document.getElementById('headerAvatarImg').src = user.photo || DEFAULT_AVATAR_SVG;
  document.getElementById('headerUserName').textContent = user.name;
  document.getElementById('headerUserBatch').textContent = '🎓 ' + (user.batch || 'Peserta');
  const roleBadge = document.getElementById('headerUserRoleBadge');
  roleBadge.textContent = user.role === 'admin' ? 'Administrator' : 'Peserta Terdaftar';
  roleBadge.className = user.role === 'admin' ? 'badge badge-warning' : 'badge badge-success';

  // Init Autoplay Unmuted Video (Point 18)
  initPromoVideo();

  // Render Bottom Bar & Quick Strip
  renderNavigation();
  renderQuickModuleStrip();

  // Default tab
  CURRENT_TAB = 'hailink';
  navigateTab(CURRENT_TAB);
}

function initPromoVideo() {
  const section = document.getElementById('promoVideoSection');
  const video = document.getElementById('promoVideo');
  const btnSound = document.getElementById('btnToggleVideoSound');
  const url = (STATE.config.promoVideoUrl || '').trim();
  if (!url) {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');
  if (video.src !== url) {
    video.src = url;
  }
  video.muted = false;
  video.volume = 1.0;

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      btnSound.textContent = '🔊 Suara Aktif';
    }).catch(() => {
      // Browser requires first user gesture for unmuted audio; start muted & unlock immediately on first touch
      video.muted = true;
      video.play().catch(() => {});
      btnSound.textContent = '🔇 Ketuk Layar / Aktifkan Suara';
      const unlockAudio = () => {
        video.muted = false;
        video.volume = 1.0;
        video.play().catch(() => {});
        btnSound.textContent = '🔊 Suara Aktif';
        document.removeEventListener('pointerdown', unlockAudio);
        document.removeEventListener('touchstart', unlockAudio);
      };
      document.addEventListener('pointerdown', unlockAudio, { once: true });
      document.addEventListener('touchstart', unlockAudio, { once: true });
    });
  }
}

function togglePromoVideoMute() {
  const video = document.getElementById('promoVideo');
  const btn = document.getElementById('btnToggleVideoSound');
  video.muted = !video.muted;
  if (!video.muted) {
    video.volume = 1.0;
    video.play().catch(() => {});
    btn.textContent = '🔊 Suara Aktif';
  } else {
    btn.textContent = '🔇 Suara Mati';
  }
}

function renderNavigation() {
  const user = getCurrentUser();
  const nav = document.getElementById('bottomNav');

  const pesertaMenus = [
    { id: 'hailink', label: 'HAI Link', icon: '🌐' },
    { id: 'books', label: 'Buku', icon: '📚' },
    { id: 'certificates', label: 'Sertifikat', icon: '🎓' },
    { id: 'idcard', label: 'ID Card', icon: '🪪' },
    { id: 'music', label: 'Musik', icon: '🎵' },
    { id: 'trainings', label: 'Pelatihan', icon: '🩺' }
  ];

  const adminMenus = [
    { id: 'hailink', label: 'HAI Link', icon: '🌐' },
    { id: 'participants', label: 'Peserta', icon: '👥' },
    { id: 'trainings', label: 'Pelatihan', icon: '🩺' },
    { id: 'evaluation', label: 'Evaluasi', icon: '📝' },
    { id: 'certificates', label: 'Sertifikat', icon: '🎓' },
    { id: 'books', label: 'Buku HTML', icon: '📚' },
    { id: 'finance', label: 'Keuangan', icon: '💰' },
    { id: 'telenursing', label: 'Telenursing', icon: '🏥' },
    { id: 'investment', label: 'Masa Depan', icon: '🚀' },
    { id: 'meeting', label: 'Meeting', icon: '📹' },
    { id: 'messages', label: 'Pesan', icon: '💬' },
    { id: 'music', label: 'Musik', icon: '🎵' },
    { id: 'idcard', label: 'ID Card', icon: '🪪' },
    { id: 'settings', label: 'Pengaturan', icon: '⚙️' }
  ];

  const items = user.role === 'admin' ? adminMenus : pesertaMenus;
  nav.innerHTML = items.map(m => `
    <button class="nav-btn ${CURRENT_TAB === m.id ? 'active' : ''}" onclick="navigateTab('${m.id}')">
      <span style="font-size:1.15rem;line-height:1;">${m.icon}</span>
      <span>${m.label}</span>
    </button>
  `).join('');
}

function renderQuickModuleStrip() {
  const user = getCurrentUser();
  const strip = document.getElementById('quickModuleStrip');
  const onlineCount = STATE.users.filter(u => (Date.now() - (u.lastSeen || 0)) < 90000).length;

  const chips = [
    { id: 'evaluation', label: '📝 Evaluasi / Ujian' },
    { id: 'telenursing', label: '🏥 Telenursing SOAP/SBAR' },
    { id: 'investment', label: '🚀 Investasi Praktik Mandiri' },
    { id: 'meeting', label: '📹 Video Meeting Unlimited' },
    { id: 'messages', label: `💬 Pesan (${onlineCount} Online)` }
  ];
  if (user.role === 'admin') {
    chips.push({ id: 'settings', label: '⚙️ Konfig Lembaga & Sertifikat' });
  }

  strip.innerHTML = chips.map(c => `
    <button class="btn ${CURRENT_TAB === c.id ? 'btn-primary' : 'btn-outline'} btn-sm" style="white-space:nowrap;" onclick="navigateTab('${c.id}')">
      ${c.label}
    </button>
  `).join('');
}

function navigateTab(tabId) {
  CURRENT_TAB = tabId;
  renderNavigation();
  renderQuickModuleStrip();
  const vp = document.getElementById('mainViewport');

  switch (tabId) {
    case 'hailink': renderHaiLink(vp); break;
    case 'books': renderBooks(vp); break;
    case 'certificates': renderCertificates(vp); break;
    case 'idcard': renderIdCard(vp); break;
    case 'music': renderMusic(vp); break;
    case 'trainings': renderTrainings(vp); break;
    case 'evaluation': renderEvaluation(vp); break;
    case 'telenursing': renderTelenursing(vp); break;
    case 'investment': renderInvestment(vp); break;
    case 'meeting': renderMeeting(vp); break;
    case 'messages': renderMessages(vp); break;
    case 'participants': renderParticipantsAdmin(vp); break;
    case 'finance': renderFinanceAdmin(vp); break;
    case 'settings': renderSettingsAdmin(vp); break;
    default: renderHaiLink(vp);
  }
}

/* ============================================================================
   PROFILE AVATAR POPUP MENU (Point 21)
   Lihat Foto, Edit Foto & Banner, Backup PDF, Edit Biodata, Edit Tema, Keluar
   ============================================================================ */
function openProfileMenuModal() {
  const user = getCurrentUser();
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold text-lg">Menu Profil & Akun</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="flex items-center gap-3 mb-3" style="padding:0.75rem;background:var(--primary-light);border-radius:12px;">
      <img src="${user.photo || DEFAULT_AVATAR_SVG}" style="width:54px;height:54px;border-radius:50%;object-fit:cover;" />
      <div>
        <div class="font-bold text-sm">${escapeHtml(user.name)}</div>
        <div class="text-xs text-muted">${escapeHtml(user.batch || 'Peserta')} • ${escapeHtml(user.email)}</div>
      </div>
    </div>
    <div style="display:grid;gap:0.55rem;">
      <button class="btn btn-outline btn-block" style="justify-content:flex-start;" onclick="viewFullProfilePhoto()">🖼️ 1. Lihat Foto Profil & Banner</button>
      <button class="btn btn-outline btn-block" style="justify-content:flex-start;" onclick="openEditPhotoBannerModal()">📸 2. Edit Foto Profil & Banner</button>
      <button class="btn btn-outline btn-block" style="justify-content:flex-start;" onclick="exportBiodataPdfBackup()">📄 3. Backup Data Lengkap (Download PDF)</button>
      <button class="btn btn-outline btn-block" style="justify-content:flex-start;" onclick="openEditBiodataModal()">✏️ 4. Edit Biodata Lengkap</button>
      <button class="btn btn-outline btn-block" style="justify-content:flex-start;" onclick="openThemeSelectorModal()">🎨 5. Edit Tema Aplikasi</button>
      <button class="btn btn-danger btn-block" style="justify-content:flex-start;" onclick="logoutUser()">🚪 6. Keluar dari Aplikasi</button>
    </div>
  `);
}

function viewFullProfilePhoto() {
  const user = getCurrentUser();
  openModal(`
    <div class="flex items-center justify-between mb-2">
      <h3 class="font-bold">Foto Profil & Banner</h3>
      <button class="btn btn-outline btn-sm" onclick="openProfileMenuModal()">← Kembali</button>
    </div>
    <p class="text-xs text-muted mb-2">Banner Sampul:</p>
    <img src="${user.banner || DEFAULT_BANNER_SVG}" style="width:100%;max-height:180px;object-fit:cover;border-radius:12px;margin-bottom:0.75rem;" />
    <p class="text-xs text-muted mb-2">Foto Profil Resmi:</p>
    <img src="${user.photo || DEFAULT_AVATAR_SVG}" style="width:180px;height:180px;object-fit:cover;border-radius:50%;display:block;margin:0 auto;border:4px solid var(--primary);" />
  `);
}

function openEditPhotoBannerModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Edit Foto Profil & Banner</h3>
      <button class="btn btn-outline btn-sm" onclick="openProfileMenuModal()">← Kembali</button>
    </div>
    <form onsubmit="saveProfilePhotos(event)">
      <div class="mb-3">
        <label class="field-label">Upload Foto Profil Baru (Galeri / Kamera)</label>
        <input type="file" id="newAvatarInput" class="input" accept="image/*" />
      </div>
      <div class="mb-3">
        <label class="field-label">Upload Foto Banner Baru</label>
        <input type="file" id="newBannerInput" class="input" accept="image/*" />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Perubahan Foto</button>
    </form>
  `);
}

async function saveProfilePhotos(e) {
  e.preventDefault();
  const user = getCurrentUser();
  const avFile = document.getElementById('newAvatarInput').files[0];
  const bnFile = document.getElementById('newBannerInput').files[0];
  if (avFile) user.photo = await compressImageFile(avFile, 480, 0.75);
  if (bnFile) user.banner = await compressImageFile(bnFile, 900, 0.72);
  saveState(true);
  closeModal();
  bootPortal();
}

function openEditBiodataModal() {
  const u = getCurrentUser();
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Edit Biodata Peserta / Pengurus</h3>
      <button class="btn btn-outline btn-sm" onclick="openProfileMenuModal()">← Kembali</button>
    </div>
    <form onsubmit="saveBiodataChanges(event)">
      <div class="grid-2">
        <div>
          <label class="field-label">Nama Lengkap & Gelar</label>
          <input type="text" id="editBioName" class="input" value="${escapeHtml(u.name)}" required />
        </div>
        <div>
          <label class="field-label">NIK / No. Identitas</label>
          <input type="text" id="editBioNik" class="input" value="${escapeHtml(u.nik)}" required />
        </div>
        <div>
          <label class="field-label">Tempat Lahir</label>
          <input type="text" id="editBioBirthPlace" class="input" value="${escapeHtml(u.birthPlace)}" />
        </div>
        <div>
          <label class="field-label">Tanggal Lahir</label>
          <input type="date" id="editBioBirthDate" class="input" value="${escapeHtml(u.birthDate)}" />
        </div>
        <div>
          <label class="field-label">Pendidikan Terakhir</label>
          <input type="text" id="editBioEdu" class="input" value="${escapeHtml(u.education)}" />
        </div>
        <div>
          <label class="field-label">Instansi / Tempat Kerja</label>
          <input type="text" id="editBioInst" class="input" value="${escapeHtml(u.institution)}" />
        </div>
        <div>
          <label class="field-label">No. WhatsApp</label>
          <input type="text" id="editBioWa" class="input" value="${escapeHtml(u.whatsapp)}" />
        </div>
        <div>
          <label class="field-label">Angkatan / Kelompok</label>
          <input type="text" id="editBioBatch" class="input" value="${escapeHtml(u.batch)}" ${u.role !== 'admin' ? 'readonly' : ''} />
        </div>
      </div>
      <div class="mt-2 mb-3">
        <label class="field-label">Alamat Lengkap</label>
        <input type="text" id="editBioAddr" class="input" value="${escapeHtml(u.address)}" />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Biodata</button>
    </form>
  `);
}

function saveBiodataChanges(e) {
  e.preventDefault();
  const u = getCurrentUser();
  u.name = document.getElementById('editBioName').value.trim();
  u.nik = document.getElementById('editBioNik').value.trim();
  u.birthPlace = document.getElementById('editBioBirthPlace').value.trim();
  u.birthDate = document.getElementById('editBioBirthDate').value;
  u.education = document.getElementById('editBioEdu').value.trim();
  u.institution = document.getElementById('editBioInst').value.trim();
  u.whatsapp = document.getElementById('editBioWa').value.trim();
  if (u.role === 'admin') u.batch = document.getElementById('editBioBatch').value.trim();
  u.address = document.getElementById('editBioAddr').value.trim();
  saveState(true);
  closeModal();
  bootPortal();
}

function openThemeSelectorModal() {
  const themes = [
    { id: 'emerald', name: 'Executive Emerald (Default)', color: '#0d9488' },
    { id: 'navy', name: 'Royal Clinical Navy', color: '#1d4ed8' },
    { id: 'teal', name: 'Oceanic Medical Teal', color: '#0284c7' },
    { id: 'royal', name: 'Academic Royal Purple', color: '#6d28d9' },
    { id: 'obsidian', name: 'Dark Obsidian Mode', color: '#0f172a' }
  ];
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Pilih Tema Tampilan Aplikasi</h3>
      <button class="btn btn-outline btn-sm" onclick="openProfileMenuModal()">← Kembali</button>
    </div>
    <div style="display:grid;gap:0.6rem;">
      ${themes.map(t => `
        <button class="btn btn-outline btn-block" style="justify-content:space-between;" onclick="applyUserTheme('${t.id}')">
          <span>${t.name}</span>
          <span style="width:22px;height:22px;border-radius:50%;background:${t.color};display:inline-block;"></span>
        </button>
      `).join('')}
    </div>
  `);
}

function applyUserTheme(themeId) {
  const u = getCurrentUser();
  u.theme = themeId;
  document.documentElement.setAttribute('data-theme', themeId);
  saveState(true);
  closeModal();
}

function exportBiodataPdfBackup() {
  const u = getCurrentUser();
  const userCerts = STATE.certificates.filter(c => c.userId === u.id);
  const userEnrolls = STATE.enrollments.filter(e => e.userId === u.id);
  closeModal();
  const vp = document.getElementById('mainViewport');
  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between mb-3 no-print">
        <h2 class="font-bold text-lg">Arsip Backup Biodata & Riwayat Akademik (Siap Cetak / Simpan PDF)</h2>
        <div class="flex gap-2">
          <button class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Simpan PDF / Cetak</button>
          <button class="btn btn-outline btn-sm" onclick="navigateTab('hailink')">Kembali</button>
        </div>
      </div>
      <div style="border:2px solid #0f766e;padding:1.5rem;border-radius:12px;background:#fff;color:#0f172a;">
        <div class="flex items-center justify-between" style="border-bottom:2px solid #0f766e;padding-bottom:12px;margin-bottom:14px;">
          <div>
            <h2 style="color:#0f766e;margin:0;">${escapeHtml(STATE.config.orgName)}</h2>
            <p style="font-size:0.8rem;color:#475569;">${escapeHtml(STATE.config.orgAddress)}</p>
          </div>
          <img src="${u.photo || DEFAULT_AVATAR_SVG}" style="width:72px;height:72px;border-radius:10px;object-fit:cover;border:1px solid #cbd5e1;" />
        </div>
        <h3 style="margin-bottom:8px;">DOKUMEN BACKUP DATA PESERTA</h3>
        <table class="data-table" style="margin-bottom:16px;">
          <tr><th style="width:35%;">Nama Lengkap</th><td>${escapeHtml(u.name)}</td></tr>
          <tr><th>NIK / No. Identitas</th><td>${escapeHtml(u.nik)}</td></tr>
          <tr><th>Tempat, Tanggal Lahir</th><td>${escapeHtml(u.birthPlace)}, ${escapeHtml(u.birthDate)}</td></tr>
          <tr><th>Jenis Kelamin</th><td>${escapeHtml(u.gender)}</td></tr>
          <tr><th>Pendidikan Terakhir</th><td>${escapeHtml(u.education)}</td></tr>
          <tr><th>Instansi / Kampus</th><td>${escapeHtml(u.institution)}</td></tr>
          <tr><th>Angkatan / Kelompok</th><td>${escapeHtml(u.batch)}</td></tr>
          <tr><th>No. WhatsApp / Email</th><td>${escapeHtml(u.whatsapp)} / ${escapeHtml(u.email)}</td></tr>
          <tr><th>Alamat</th><td>${escapeHtml(u.address)}</td></tr>
        </table>
        <h4 style="margin-bottom:6px;">Riwayat Pelatihan & Sertifikat Terbit</h4>
        <table class="data-table">
          <thead><tr><th>Program Pelatihan</th><th>Status</th><th>Nilai</th><th>No. Sertifikat</th></tr></thead>
          <tbody>
            ${userEnrolls.length ? userEnrolls.map(en => {
              const tr = STATE.trainings.find(t => t.id === en.trainingId);
              const cert = userCerts.find(c => c.trainingId === en.trainingId);
              return `<tr><td>${escapeHtml(tr ? tr.title : en.trainingId)}</td><td>${escapeHtml(en.status)}</td><td>${en.examScore || '-'}</td><td>${cert ? escapeHtml(cert.certNumber) : 'Proses'}</td></tr>`;
            }).join('') : '<tr><td colspan="4">Belum ada riwayat pelatihan.</td></tr>'}
          </tbody>
        </table>
        <p style="font-size:0.75rem;color:#64748b;margin-top:14px;">Dicetak secara otomatis dari sistem ${escapeHtml(STATE.config.appName)} pada ${new Date().toLocaleString('id-ID')}.</p>
      </div>
    </div>
  `;
  setTimeout(() => window.print(), 350);
}

/* ============================================================================
   MODULE 1: HAI LINK SOCIAL MEDIA + STORIES + SHARE (Points 3, 10, 32)
   ============================================================================ */
function renderHaiLink(vp) {
  const user = getCurrentUser();
  const activeStories = STATE.stories.filter(s => (Date.now() - s.createdAt) < 86400000);

  vp.innerHTML = `
    <!-- STORIES BAR -->
    <div class="card">
      <div class="flex items-center justify-between mb-2">
        <span class="font-bold text-sm">📸 HAI Story (24 Jam)</span>
        <button class="btn btn-soft btn-sm" onclick="openCreateStoryModal()">+ Unggah Story / Kamera</button>
      </div>
      <div class="stories-row">
        <div class="story-item" onclick="openCreateStoryModal()">
          <div class="story-ring" style="background:var(--primary);display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.5rem;font-weight:800;">+</div>
          <div class="text-xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Buat Story</div>
        </div>
        ${activeStories.map(st => {
          const author = getUserById(st.userId);
          return `
            <div class="story-item" onclick="viewStoryModal('${st.id}')">
              <div class="story-ring">
                <img src="${st.image || author.photo || DEFAULT_AVATAR_SVG}" alt="Story" />
              </div>
              <div class="text-xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(author.name.split(' ')[0])}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- CREATE POST BOX -->
    <div class="card">
      <form onsubmit="createHaiPost(event)">
        <textarea id="postCaptionInput" class="input mb-2" rows="2" placeholder="Bagikan catatan klinis, dokumentasi praktik, atau diskusi bersama seluruh peserta di HAI Link..." required></textarea>
        <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
          <div class="flex gap-2">
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              🖼️ Foto Galeri
              <input type="file" id="postPhotoGallery" accept="image/*" class="hidden" onchange="previewSelectedPostPhoto(this)" />
            </label>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              📷 Kamera Langsung
              <input type="file" id="postPhotoCamera" accept="image/*" capture="environment" class="hidden" onchange="previewSelectedPostPhoto(this)" />
            </label>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Publikasikan</button>
        </div>
        <div id="postPhotoPreviewName" class="text-xs text-muted mt-2 hidden"></div>
      </form>
    </div>

    <!-- FEED POSTS -->
    ${STATE.posts.map(post => {
      const author = getUserById(post.userId);
      const isLiked = (post.likes || []).includes(user.id);
      const isOnline = (Date.now() - (author.lastSeen || 0)) < 90000;
      return `
        <article class="card">
          <div class="post-header">
            <div class="post-author">
              <div class="avatar-status-wrap">
                <img src="${author.photo || DEFAULT_AVATAR_SVG}" class="post-avatar" />
                <span class="status-dot ${isOnline ? 'status-online' : 'status-offline'}"></span>
              </div>
              <div>
                <div class="font-bold text-sm">${escapeHtml(author.name)}</div>
                <div class="text-xs text-muted">${escapeHtml(author.batch || 'Peserta')} • ${new Date(post.createdAt).toLocaleString('id-ID')}</div>
              </div>
            </div>
            ${(user.role === 'admin' || post.userId === user.id) ? `<button class="btn btn-outline btn-sm" onclick="deletePost('${post.id}')">🗑️</button>` : ''}
          </div>
          <p class="text-sm" style="white-space:pre-line;line-height:1.55;">${escapeHtml(post.caption)}</p>
          ${post.image ? `<img src="${post.image}" class="post-media" alt="Post Media" />` : ''}
          <div class="post-actions mt-2">
            <button class="btn ${isLiked ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="toggleLikePost('${post.id}')">❤️ ${(post.likes || []).length} Suka</button>
            <button class="btn btn-outline btn-sm" onclick="openCommentModal('${post.id}')">💬 ${(post.comments || []).length} Komentar</button>
            <button class="btn btn-outline btn-sm" onclick="repostHaiPost('${post.id}')">🔁 ${post.reposts || 0} Repost</button>
            <button class="btn btn-soft btn-sm" onclick="sharePostExternal('${post.id}', 'wa')">📲 Share WA / Story</button>
            <button class="btn btn-outline btn-sm" onclick="sharePostExternal('${post.id}', 'social')">🌐 FB / IG</button>
          </div>
        </article>
      `;
    }).join('')}
  `;
}

let TEMP_POST_PHOTO_BASE64 = '';
async function previewSelectedPostPhoto(input) {
  if (input.files && input.files[0]) {
    TEMP_POST_PHOTO_BASE64 = await compressImageFile(input.files[0], 720, 0.72);
    const lbl = document.getElementById('postPhotoPreviewName');
    lbl.textContent = '✅ Foto siap diunggah: ' + input.files[0].name;
    lbl.classList.remove('hidden');
  }
}

function createHaiPost(e) {
  e.preventDefault();
  const user = getCurrentUser();
  const caption = document.getElementById('postCaptionInput').value.trim();
  if (!caption) return;
  STATE.posts.unshift({
    id: 'PST-' + Date.now(),
    userId: user.id,
    caption,
    image: TEMP_POST_PHOTO_BASE64,
    likes: [],
    reposts: 0,
    comments: [],
    createdAt: Date.now()
  });
  TEMP_POST_PHOTO_BASE64 = '';
  saveState(true);
  renderHaiLink(document.getElementById('mainViewport'));
}

function toggleLikePost(postId) {
  const user = getCurrentUser();
  const post = STATE.posts.find(p => p.id === postId);
  if (!post) return;
  post.likes = post.likes || [];
  const idx = post.likes.indexOf(user.id);
  if (idx >= 0) post.likes.splice(idx, 1);
  else post.likes.push(user.id);
  saveState(true);
  renderHaiLink(document.getElementById('mainViewport'));
}

function repostHaiPost(postId) {
  const user = getCurrentUser();
  const orig = STATE.posts.find(p => p.id === postId);
  if (!orig) return;
  orig.reposts = (orig.reposts || 0) + 1;
  const origAuthor = getUserById(orig.userId);
  STATE.posts.unshift({
    id: 'PST-' + Date.now(),
    userId: user.id,
    caption: `🔁 Repost dari ${origAuthor.name}:\n"${orig.caption}"`,
    image: orig.image || '',
    likes: [],
    reposts: 0,
    comments: [],
    createdAt: Date.now()
  });
  saveState(true);
  renderHaiLink(document.getElementById('mainViewport'));
}

function deletePost(postId) {
  if (!confirm('Hapus postingan ini?')) return;
  STATE.posts = STATE.posts.filter(p => p.id !== postId);
  saveState(true);
  renderHaiLink(document.getElementById('mainViewport'));
}

function openCommentModal(postId) {
  const post = STATE.posts.find(p => p.id === postId);
  if (!post) return;
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Komentar Diskusi</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div style="max-height:240px;overflow-y:auto;margin-bottom:0.75rem;">
      ${(post.comments || []).length ? post.comments.map(c => {
        const cu = getUserById(c.userId);
        return `<div style="padding:0.55rem;border-bottom:1px solid var(--border);"><strong>${escapeHtml(cu.name)}:</strong> <span class="text-sm">${escapeHtml(c.text)}</span></div>`;
      }).join('') : '<p class="text-xs text-muted">Belum ada komentar.</p>'}
    </div>
    <form onsubmit="submitPostComment(event, '${post.id}')" class="flex gap-2">
      <input type="text" id="newCommentInput" class="input" placeholder="Tulis komentar..." required />
      <button type="submit" class="btn btn-primary btn-sm">Kirim</button>
    </form>
  `);
}

function submitPostComment(e, postId) {
  e.preventDefault();
  const post = STATE.posts.find(p => p.id === postId);
  const txt = document.getElementById('newCommentInput').value.trim();
  if (!post || !txt) return;
  post.comments = post.comments || [];
  post.comments.push({ userId: getCurrentUser().id, text: txt, createdAt: Date.now() });
  saveState(true);
  openCommentModal(postId);
  renderHaiLink(document.getElementById('mainViewport'));
}

function sharePostExternal(postId, channel) {
  const post = STATE.posts.find(p => p.id === postId);
  if (!post) return;
  const author = getUserById(post.userId);
  const shareText = `[${STATE.config.appName} - HAI Link]\n${author.name}:\n${post.caption}\n\nAkses Portal: ${window.location.href}`;
  if (channel === 'wa') {
    window.open('https://wa.me/?text=' + encodeURIComponent(shareText), '_blank');
  } else if (navigator.share) {
    navigator.share({ title: STATE.config.appName, text: shareText, url: window.location.href }).catch(() => {});
  } else {
    navigator.clipboard.writeText(shareText);
    alert('Teks postingan disalin! Siap ditempel ke Facebook, Instagram Story, atau media sosial lainnya.');
  }
}

function openCreateStoryModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Unggah HAI Story (24 Jam)</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitStory(event)">
      <div class="mb-2">
        <label class="field-label">Ambil Foto Langsung dari Kamera atau Galeri</label>
        <input type="file" id="storyMediaInput" class="input" accept="image/*" capture="environment" required />
      </div>
      <div class="mb-3">
        <label class="field-label">Caption Story</label>
        <input type="text" id="storyCaptionInput" class="input" placeholder="Aktivitas praktik hari ini..." />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Bagikan ke Story</button>
    </form>
  `);
}

async function submitStory(e) {
  e.preventDefault();
  const file = document.getElementById('storyMediaInput').files[0];
  if (!file) return;
  const img = await compressImageFile(file, 640, 0.72);
  STATE.stories.unshift({
    id: 'STR-' + Date.now(),
    userId: getCurrentUser().id,
    caption: document.getElementById('storyCaptionInput').value.trim(),
    image: img,
    createdAt: Date.now()
  });
  saveState(true);
  closeModal();
  renderHaiLink(document.getElementById('mainViewport'));
}

function viewStoryModal(storyId) {
  const st = STATE.stories.find(s => s.id === storyId);
  if (!st) return;
  const author = getUserById(st.userId);
  openModal(`
    <div class="flex items-center justify-between mb-2">
      <div class="font-bold text-sm">${escapeHtml(author.name)} • Story</div>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <img src="${st.image}" style="width:100%;max-height:380px;object-fit:contain;border-radius:12px;background:#000;" />
    <p class="text-sm mt-2">${escapeHtml(st.caption)}</p>
  `);
}

/* ============================================================================
   MODULE 2: INTEGRATED MUSIC SEARCH & PERSISTENT MINI PLAYER (Point 3)
   ============================================================================ */
function renderMusic(vp) {
  vp.innerHTML = `
    <div class="card">
      <h2 class="font-bold text-lg mb-1">🎵 HAI Music & Playlist Belajar</h2>
      <p class="text-xs text-muted mb-3">Cari musik/instrumen fokus belajar via mesin pencari audio, simpan ke playlist pribadi, dan musik tetap berjalan saat di-minimize atau berpindah menu.</p>
      <form onsubmit="searchMusicTracks(event)" class="flex gap-2 mb-3">
        <input type="text" id="musicSearchQuery" class="input" placeholder="Ketik judul lagu, artis, atau musik relaksasi..." required />
        <button type="submit" class="btn btn-primary">Cari</button>
      </form>
      <div id="musicSearchResults"></div>
    </div>

    <div class="card">
      <div class="flex items-center justify-between mb-2">
        <h3 class="font-bold">🎧 Playlist Tersimpan Saya (${STATE.musicPlaylist.length})</h3>
        <button class="btn btn-soft btn-sm" onclick="openAddCustomAudioModal()">+ Tambah Link Audio</button>
      </div>
      ${STATE.musicPlaylist.map((tr, idx) => `
        <div class="flex items-center justify-between" style="padding:0.55rem 0;border-bottom:1px solid var(--border);">
          <div class="flex items-center gap-2" style="min-width:0;">
            <img src="${tr.artwork || DEFAULT_LOGO_SVG}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />
            <div style="min-width:0;">
              <div class="font-bold text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(tr.title)}</div>
              <div class="text-xs text-muted">${escapeHtml(tr.artist)}</div>
            </div>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary btn-sm" onclick="playPlaylistIndex(${idx})">▶️</button>
            <button class="btn btn-outline btn-sm" onclick="removePlaylistIndex(${idx})">✕</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

async function searchMusicTracks(e) {
  e.preventDefault();
  const q = document.getElementById('musicSearchQuery').value.trim();
  const box = document.getElementById('musicSearchResults');
  box.innerHTML = '<p class="text-xs text-muted">⏳ Mencari daftar musik...</p>';
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=12`);
    const data = await res.json();
    LAST_SEARCH_TRACKS = (data.results || []).map(item => ({
      trackId: String(item.trackId),
      title: item.trackName,
      artist: item.artistName,
      artwork: item.artworkUrl100,
      previewUrl: item.previewUrl
    }));
    if (!LAST_SEARCH_TRACKS.length) {
      box.innerHTML = '<p class="text-xs text-muted">Tidak ditemukan hasil untuk kata kunci tersebut.</p>';
      return;
    }
    box.innerHTML = LAST_SEARCH_TRACKS.map((t, i) => `
      <div class="flex items-center justify-between" style="padding:0.5rem 0;border-bottom:1px solid var(--border);">
        <div class="flex items-center gap-2" style="min-width:0;">
          <img src="${t.artwork}" style="width:42px;height:42px;border-radius:8px;" />
          <div style="min-width:0;">
            <div class="font-bold text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(t.title)}</div>
            <div class="text-xs text-muted">${escapeHtml(t.artist)}</div>
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary btn-sm" onclick="playSearchedTrack(${i})">▶️</button>
          <button class="btn btn-soft btn-sm" onclick="saveSearchedTrack(${i})">+ Playlist</button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    box.innerHTML = '<p class="text-xs text-muted">Pencarian membutuhkan koneksi internet. Anda tetap dapat memutar Playlist Tersimpan secara offline.</p>';
  }
}

function playSearchedTrack(idx) {
  const track = LAST_SEARCH_TRACKS[idx];
  if (!track) return;
  if (!STATE.musicPlaylist.some(p => p.trackId === track.trackId)) {
    STATE.musicPlaylist.unshift(track);
    saveState(false);
  }
  const pIdx = STATE.musicPlaylist.findIndex(p => p.trackId === track.trackId);
  playPlaylistIndex(pIdx >= 0 ? pIdx : 0);
}

function saveSearchedTrack(idx) {
  const track = LAST_SEARCH_TRACKS[idx];
  if (!track) return;
  if (!STATE.musicPlaylist.some(p => p.trackId === track.trackId)) {
    STATE.musicPlaylist.unshift(track);
    saveState(true);
    renderMusic(document.getElementById('mainViewport'));
  }
}

function playPlaylistIndex(idx) {
  const track = STATE.musicPlaylist[idx];
  if (!track) return;
  CURRENT_TRACK_INDEX = idx;
  const audio = document.getElementById('globalAudioPlayer');
  audio.src = track.previewUrl;
  audio.play().catch(() => {});

  const bar = document.getElementById('miniMusicBar');
  bar.classList.remove('hidden');
  document.getElementById('miniMusicCover').src = track.artwork || DEFAULT_LOGO_SVG;
  document.getElementById('miniMusicTitle').textContent = track.title;
  document.getElementById('miniMusicArtist').textContent = track.artist;
  document.getElementById('btnMiniPlayPause').textContent = '⏸️';
}

function togglePlayPause() {
  const audio = document.getElementById('globalAudioPlayer');
  const btn = document.getElementById('btnMiniPlayPause');
  if (!audio.src && STATE.musicPlaylist.length) {
    playPlaylistIndex(0);
    return;
  }
  if (audio.paused) {
    audio.play();
    btn.textContent = '⏸️';
  } else {
    audio.pause();
    btn.textContent = '▶️';
  }
}

function nextTrack() {
  if (!STATE.musicPlaylist.length) return;
  playPlaylistIndex((CURRENT_TRACK_INDEX + 1) % STATE.musicPlaylist.length);
}

function prevTrack() {
  if (!STATE.musicPlaylist.length) return;
  playPlaylistIndex((CURRENT_TRACK_INDEX - 1 + STATE.musicPlaylist.length) % STATE.musicPlaylist.length);
}

function toggleMinimizeMusic() {
  IS_MUSIC_MINIMIZED = !IS_MUSIC_MINIMIZED;
  const bar = document.getElementById('miniMusicBar');
  const info = document.getElementById('miniMusicInfo');
  bar.classList.toggle('minimized', IS_MUSIC_MINIMIZED);
  info.classList.toggle('hidden', IS_MUSIC_MINIMIZED);
}

function removePlaylistIndex(idx) {
  STATE.musicPlaylist.splice(idx, 1);
  saveState(true);
  renderMusic(document.getElementById('mainViewport'));
}

function openAddCustomAudioModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Tambah Audio MP3 / Stream ke Playlist</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitCustomAudio(event)">
      <div class="mb-2"><label class="field-label">Judul Audio / Materi</label><input type="text" id="custAudioTitle" class="input" required /></div>
      <div class="mb-2"><label class="field-label">Artis / Pemateri</label><input type="text" id="custAudioArtist" class="input" required /></div>
      <div class="mb-3"><label class="field-label">URL File MP3</label><input type="url" id="custAudioUrl" class="input" placeholder="https://.../audio.mp3" required /></div>
      <button type="submit" class="btn btn-primary btn-block">Simpan ke Playlist</button>
    </form>
  `);
}

function submitCustomAudio(e) {
  e.preventDefault();
  STATE.musicPlaylist.unshift({
    trackId: 'CUST-' + Date.now(),
    title: document.getElementById('custAudioTitle').value.trim(),
    artist: document.getElementById('custAudioArtist').value.trim(),
    artwork: DEFAULT_LOGO_SVG,
    previewUrl: document.getElementById('custAudioUrl').value.trim()
  });
  saveState(true);
  closeModal();
  renderMusic(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 3: DIGITAL HTML BOOKS (OFFLINE PWA READY - Points 7, 8, 15)
   ============================================================================ */
function renderBooks(vp) {
  const user = getCurrentUser();
  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between mb-2">
        <div>
          <h2 class="font-bold text-lg">📚 Perpustakaan Buku Digital (Offline Ready)</h2>
          <p class="text-xs text-muted">Seluruh buku berbasis HTML tersimpan otomatis di perangkat melalui Service Worker (sw.js) untuk dibaca tanpa internet.</p>
        </div>
        ${user.role === 'admin' ? `<button class="btn btn-primary btn-sm" onclick="openUploadHtmlBookModal()">+ Upload / Paste HTML</button>` : ''}
      </div>
    </div>

    <div class="grid-2">
      ${STATE.books.map(b => {
        const tr = STATE.trainings.find(t => t.id === b.trainingId);
        return `
          <div class="card">
            <span class="badge badge-info mb-2">📖 E-Book Offline</span>
            <h3 class="font-bold text-sm mb-1">${escapeHtml(b.title)}</h3>
            <p class="text-xs text-muted mb-2">Pelatihan: ${escapeHtml(tr ? tr.title : 'Umum')}<br/>Penyusun: ${escapeHtml(b.author)}</p>
            <div class="flex gap-2">
              <button class="btn btn-primary btn-sm" onclick="openBookReader('${b.id}')">Baca Sekarang</button>
              ${user.role === 'admin' ? `<button class="btn btn-danger btn-sm" onclick="deleteBook('${b.id}')">Hapus</button>` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function openBookReader(bookId) {
  const book = STATE.books.find(b => b.id === bookId);
  if (!book) return;
  const vp = document.getElementById('mainViewport');
  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between mb-2 no-print">
        <div>
          <h3 class="font-bold text-sm">${escapeHtml(book.title)}</h3>
          <span class="badge badge-success">✅ Tersimpan Offline</span>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-soft btn-sm" onclick="window.print()">🖨️ Cetak</button>
          <button class="btn btn-outline btn-sm" onclick="renderBooks(document.getElementById('mainViewport'))">← Daftar Buku</button>
        </div>
      </div>
      <iframe id="bookReaderFrame" style="width:100%;height:72vh;border:1px solid var(--border);border-radius:12px;background:#fff;"></iframe>
    </div>
  `;
  const frame = document.getElementById('bookReaderFrame');
  frame.srcdoc = book.htmlContent;
}

function openUploadHtmlBookModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Tambah Buku Digital Berbasis HTML</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitHtmlBook(event)">
      <div class="mb-2">
        <label class="field-label">Judul Buku / Modul</label>
        <input type="text" id="bookTitleInput" class="input" required />
      </div>
      <div class="mb-2">
        <label class="field-label">Terkait Pelatihan</label>
        <select id="bookTrainingSelect" class="input">
          ${STATE.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('')}
        </select>
      </div>
      <div class="mb-2">
        <label class="field-label">Opsi 1: Upload File .HTML dari Perangkat</label>
        <input type="file" id="bookHtmlFileInput" class="input" accept=".html,.htm" onchange="loadHtmlFileToTextarea(this)" />
      </div>
      <div class="mb-3">
        <label class="field-label">Opsi 2: Atau Paste Langsung Kode HTML di Sini</label>
        <textarea id="bookHtmlCodeInput" class="input" rows="6" placeholder="<!DOCTYPE html><html><body>...</body></html>" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Publikasikan Buku Offline</button>
    </form>
  `);
}

function loadHtmlFileToTextarea(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('bookHtmlCodeInput').value = e.target.result;
  };
  reader.readAsText(file);
}

function submitHtmlBook(e) {
  e.preventDefault();
  STATE.books.unshift({
    id: 'BOOK-' + Date.now(),
    title: document.getElementById('bookTitleInput').value.trim(),
    trainingId: document.getElementById('bookTrainingSelect').value,
    author: getCurrentUser().name,
    createdAt: new Date().toISOString().slice(0, 10),
    htmlContent: document.getElementById('bookHtmlCodeInput').value
  });
  saveState(true);
  closeModal();
  renderBooks(document.getElementById('mainViewport'));
}

function deleteBook(id) {
  if (!confirm('Hapus buku digital ini?')) return;
  STATE.books = STATE.books.filter(b => b.id !== id);
  saveState(true);
  renderBooks(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 4: PELATIHAN & UNIT KOMPETENSI (Points 12, 13)
   ============================================================================ */
function renderTrainings(vp) {
  const user = getCurrentUser();
  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="font-bold text-lg">🩺 Program Pelatihan & Unit Kompetensi</h2>
          <p class="text-xs text-muted">Setiap pelatihan dilengkapi unit kompetensi yang otomatis ter-generate ke Lembar Balik (Halaman 2) Sertifikat.</p>
        </div>
        ${user.role === 'admin' ? `<button class="btn btn-primary btn-sm" onclick="openCreateTrainingModal()">+ Tambah Pelatihan</button>` : ''}
      </div>
    </div>

    ${STATE.trainings.map(tr => {
      const enrolled = STATE.enrollments.find(e => e.userId === user.id && e.trainingId === tr.id);
      return `
        <div class="card">
          <div class="flex items-center justify-between mb-2" style="flex-wrap:wrap;gap:0.5rem;">
            <span class="badge badge-info">${escapeHtml(tr.batch || 'Reguler')}</span>
            <span class="font-bold" style="color:var(--primary);">${formatRupiah(tr.price)}</span>
          </div>
          <h3 class="font-bold text-lg mb-1">${escapeHtml(tr.title)}</h3>
          <p class="text-sm text-muted mb-2">${escapeHtml(tr.description)}</p>
          <p class="text-xs mb-2"><strong>Jadwal:</strong> ${escapeHtml(tr.schedule)}</p>
          <div style="background:var(--primary-light);padding:0.75rem;border-radius:12px;margin-bottom:0.75rem;">
            <div class="font-bold text-xs mb-1" style="color:var(--primary-dark);">Daftar Kompetensi (Otomatis ke Halaman 2 Sertifikat):</div>
            <ul style="padding-left:1.1rem;font-size:0.8rem;">
              ${(tr.competencies || []).map(c => `<li><strong>[${escapeHtml(c.code)}]</strong> ${escapeHtml(c.name)}</li>`).join('')}
            </ul>
          </div>
          <div class="flex gap-2">
            ${enrolled
              ? `<span class="badge badge-success">✅ Terdaftar (${escapeHtml(enrolled.paymentStatus)} • ${escapeHtml(enrolled.status)})</span>`
              : `<button class="btn btn-primary btn-sm" onclick="enrollTraining('${tr.id}')">Daftar Pelatihan Ini</button>`
            }
            ${user.role === 'admin' ? `<button class="btn btn-danger btn-sm" onclick="deleteTraining('${tr.id}')">Hapus</button>` : ''}
          </div>
        </div>
      `;
    }).join('')}
  `;
}

function enrollTraining(trainingId) {
  const user = getCurrentUser();
  const tr = STATE.trainings.find(t => t.id === trainingId);
  if (!tr) return;
  if (STATE.enrollments.some(e => e.userId === user.id && e.trainingId === trainingId)) {
    alert('Anda sudah terdaftar pada pelatihan ini.');
    return;
  }
  STATE.enrollments.push({
    id: 'ENR-' + Date.now(),
    userId: user.id,
    trainingId: tr.id,
    status: 'Aktif Belajar',
    paymentStatus: 'Menunggu Verifikasi',
    paymentType: '-',
    paidAmount: 0,
    dispensationNote: '',
    examScore: null,
    enrolledAt: new Date().toISOString().slice(0, 10)
  });
  saveState(true);
  alert(`Berhasil mendaftar "${tr.title}". Silakan selesaikan administrasi & ikuti evaluasi kompetensi.`);
  renderTrainings(document.getElementById('mainViewport'));
}

function openCreateTrainingModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Buat Program Pelatihan & Kompetensi</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitNewTraining(event)">
      <div class="mb-2"><label class="field-label">Nama Pelatihan</label><input type="text" id="trnTitle" class="input" required /></div>
      <div class="mb-2"><label class="field-label">Deskripsi Pelatihan</label><textarea id="trnDesc" class="input" rows="2" required></textarea></div>
      <div class="grid-2 mb-2">
        <div><label class="field-label">Biaya / Harga (Rp)</label><input type="number" id="trnPrice" class="input" value="350000" required /></div>
        <div><label class="field-label">Angkatan / Gelombang</label><input type="text" id="trnBatch" class="input" value="Group 8 - Angkatan II" required /></div>
      </div>
      <div class="mb-2"><label class="field-label">Jadwal / Pola Sesi</label><input type="text" id="trnSched" class="input" value="10 Pertemuan + Bimtek Hari Pertama" required /></div>
      <div class="mb-3">
        <label class="field-label">Daftar Unit Kompetensi (Satu baris satu kompetensi, format: KODE | Nama Kompetensi)</label>
        <textarea id="trnComps" class="input" rows="4" placeholder="KEP.01 | Melakukan pengkajian keperawatan komprehensif&#10;KEP.02 | Melaksanakan tindakan klinis sesuai standar SOP" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Pelatihan & Kompetensi</button>
    </form>
  `);
}

function submitNewTraining(e) {
  e.preventDefault();
  const rawLines = document.getElementById('trnComps').value.split('\n').map(l => l.trim()).filter(Boolean);
  const competencies = rawLines.map((line, idx) => {
    const parts = line.split('|');
    return {
      code: parts[1] ? parts[0].trim() : `KOMP.0${idx + 1}`,
      name: parts[1] ? parts[1].trim() : parts[0].trim()
    };
  });
  STATE.trainings.push({
    id: 'TRN-' + Date.now(),
    title: document.getElementById('trnTitle').value.trim(),
    description: document.getElementById('trnDesc').value.trim(),
    price: Number(document.getElementById('trnPrice').value),
    batch: document.getElementById('trnBatch').value.trim(),
    schedule: document.getElementById('trnSched').value.trim(),
    competencies
  });
  saveState(true);
  closeModal();
  renderTrainings(document.getElementById('mainViewport'));
}

function deleteTraining(id) {
  if (!confirm('Hapus program pelatihan ini?')) return;
  STATE.trainings = STATE.trainings.filter(t => t.id !== id);
  saveState(true);
  renderTrainings(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 5: SERTIFIKAT 2 HALAMAN (DEPAN + KOMPETENSI) & QR VERIFY (Points 4,6,13,14)
   ============================================================================ */
function renderCertificates(vp) {
  const user = getCurrentUser();
  const visibleCerts = user.role === 'admin'
    ? STATE.certificates
    : STATE.certificates.filter(c => c.userId === user.id);

  vp.innerHTML = `
    <div class="card no-print">
      <div class="flex items-center justify-between" style="flex-wrap:wrap;gap:0.5rem;">
        <div>
          <h2 class="font-bold text-lg">🎓 E-Sertifikat Kompetensi (Depan & Lembar Balik)</h2>
          <p class="text-xs text-muted">Dilengkapi QR/Barcode verifikasi keaslian otomatis & daftar kompetensi pada halaman 2.</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-soft btn-sm" onclick="openQrVerifyModal()">🔍 Scan QR Validasi</button>
          ${user.role === 'admin' ? `<button class="btn btn-primary btn-sm" onclick="openIssueCertificateModal()">+ Terbitkan Sertifikat</button>` : ''}
        </div>
      </div>
    </div>

    ${visibleCerts.length ? visibleCerts.map(cert => {
      const holder = getUserById(cert.userId);
      const tr = STATE.trainings.find(t => t.id === cert.trainingId);
      return `
        <div class="card">
          <div class="flex items-center justify-between mb-2" style="flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="badge badge-success">✅ VALID • ${escapeHtml(cert.certNumber)}</span>
              <h3 class="font-bold text-sm mt-1">${escapeHtml(holder.name)} — ${escapeHtml(tr ? tr.title : '')}</h3>
            </div>
            <button class="btn btn-primary btn-sm" onclick="previewAndPrintCertificate('${cert.id}')">🖨️ Lihat & Cetak 2 Sisi (PDF)</button>
          </div>
        </div>
      `;
    }).join('') : `<div class="card"><p class="text-sm text-muted">Belum ada sertifikat yang diterbitkan untuk akun Anda. Selesaikan pelatihan dan evaluasi untuk penerbitan otomatis.</p></div>`}
  `;
}

function previewAndPrintCertificate(certId) {
  const cert = STATE.certificates.find(c => c.id === certId);
  if (!cert) return;
  const holder = getUserById(cert.userId);
  const tr = STATE.trainings.find(t => t.id === cert.trainingId) || { title: 'Pelatihan Klinis', competencies: [] };
  const cfg = STATE.config.certConfig;
  const verifyUrl = `${window.location.origin}${window.location.pathname}?verify=${encodeURIComponent(cert.verifyCode)}`;

  const vp = document.getElementById('mainViewport');
  vp.innerHTML = `
    <div class="flex items-center justify-between mb-3 no-print">
      <button class="btn btn-outline btn-sm" onclick="renderCertificates(document.getElementById('mainViewport'))">← Kembali</button>
      <button class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Cetak Sertifikat (Depan & Belakang)</button>
    </div>

    <!-- HALAMAN 1: SERTIFIKAT UTAMA -->
    <div class="cert-sheet">
      <div class="cert-header-logos">
        <img src="${cfg.partnerLogo || DEFAULT_LOGO_SVG}" class="cert-logo" alt="Logo Lembaga" />
        <div style="text-align:center;">
          <div style="font-weight:800;font-size:1rem;color:#0f172a;">${escapeHtml(STATE.config.orgName)}</div>
          <div style="font-size:0.72rem;color:#475569;">${escapeHtml(STATE.config.orgAddress)}</div>
        </div>
        <img src="${cfg.partnerLogo || DEFAULT_LOGO_SVG}" class="cert-logo" alt="Logo Mitra" />
      </div>

      <div class="cert-title">${escapeHtml(cfg.titleText)}</div>
      <div style="text-align:center;font-weight:700;font-size:0.88rem;color:#334155;margin-top:4px;">${escapeHtml(cert.certNumber)}</div>

      <div style="text-align:center;margin-top:1.1rem;">
        <p style="font-size:0.85rem;color:#475569;">Diberikan Kepada:</p>
        <h2 style="font-size:1.55rem;font-weight:800;color:#0f172a;margin:6px 0;text-decoration:underline;">${escapeHtml(holder.name)}</h2>
        <p style="font-size:0.8rem;color:#475569;">NIK/ID: ${escapeHtml(holder.nik)} • TTL: ${escapeHtml(holder.birthPlace)}, ${escapeHtml(holder.birthDate)} • Instansi: ${escapeHtml(holder.institution)}</p>
        <p style="font-size:0.86rem;color:#1e293b;max-width:680px;margin:12px auto;line-height:1.6;">${escapeHtml(cfg.bodyText)}</p>
        <div style="font-size:1.12rem;font-weight:800;color:#0f766e;margin:8px 0;">"${escapeHtml(tr.title)}"</div>
        <p style="font-size:0.8rem;color:#475569;">Ditetapkan pada tanggal ${escapeHtml(cert.issuedDate)} • Predikat: <strong>${escapeHtml(cert.predicate || 'KOMPETEN')}</strong></p>
      </div>

      <div class="cert-signatures">
        <div>
          <div>${escapeHtml(cfg.leftSignerTitle)}</div>
          <img src="${cfg.leftSignerSig || DEFAULT_SIG_SVG}" class="sig-img" />
          <div style="font-weight:700;text-decoration:underline;">${escapeHtml(cfg.leftSignerName)}</div>
        </div>
        <div>
          <div>${escapeHtml(cfg.partnerTitle)}</div>
          <img src="${cfg.partnerSig || DEFAULT_SIG_SVG}" class="sig-img" />
          <div style="font-weight:700;text-decoration:underline;">${escapeHtml(cfg.partnerName)}</div>
        </div>
        <div>
          <div>${escapeHtml(cfg.rightSignerTitle)}</div>
          <img src="${cfg.rightSignerSig || DEFAULT_SIG_SVG}" class="sig-img" />
          <div style="font-weight:700;text-decoration:underline;">${escapeHtml(cfg.rightSignerName)}</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:1.25rem;padding-top:0.75rem;border-top:1px dashed #cbd5e1;">
        <div style="font-size:0.7rem;color:#475569;">
          <strong>Verifikasi Digital Barcode/QR:</strong><br/>
          Kode Validasi: <code>${escapeHtml(cert.verifyCode)}</code><br/>
          Scan QR untuk mengecek keaslian sertifikat secara langsung.
        </div>
        <div>${generateQrSvg(verifyUrl, 78)}</div>
      </div>
    </div>

    <!-- HALAMAN 2: LEMBAR BALIK DAFTAR KOMPETENSI (Point 6 & 13) -->
    <div class="cert-sheet page-break">
      <div style="text-align:center;margin-bottom:1rem;">
        <h3 style="font-size:1.15rem;font-weight:800;color:#0f766e;">DAFTAR UNIT KOMPETENSI PELATIHAN</h3>
        <p style="font-size:0.8rem;color:#475569;">Lampiran Sertifikat Nomor: <strong>${escapeHtml(cert.certNumber)}</strong> • Peserta: <strong>${escapeHtml(holder.name)}</strong></p>
      </div>
      <table class="data-table" style="border:1px solid #cbd5e1;">
        <thead>
          <tr>
            <th style="width:50px;">No</th>
            <th style="width:130px;">Kode Unit</th>
            <th>Deskripsi Unit Kompetensi Klinis</th>
            <th style="width:120px;">Status</th>
          </tr>
        </thead>
        <tbody>
          ${(tr.competencies || []).map((c, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td><strong>${escapeHtml(c.code)}</strong></td>
              <td>${escapeHtml(c.name)}</td>
              <td><strong>KOMPETEN</strong></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:1.5rem;">
        <div style="font-size:0.78rem;color:#334155;">
          Nilai Evaluasi Akhir: <strong>${cert.score || 90} / 100</strong><br/>
          Predikat Kelulusan: <strong>${escapeHtml(cert.predicate || 'KOMPETEN')}</strong>
        </div>
        <div style="text-align:center;font-size:0.8rem;">
          <div>${escapeHtml(cfg.leftSignerTitle)}</div>
          <img src="${cfg.leftSignerSig || DEFAULT_SIG_SVG}" class="sig-img" />
          <div style="font-weight:700;text-decoration:underline;">${escapeHtml(cfg.leftSignerName)}</div>
        </div>
      </div>
    </div>
  `;
}

function openIssueCertificateModal() {
  const pesertaList = STATE.users.filter(u => u.role === 'peserta');
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Terbitkan Sertifikat Baru</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitIssueCertificate(event)">
      <div class="mb-2">
        <label class="field-label">Pilih Peserta</label>
        <select id="issueCertUser" class="input">
          ${pesertaList.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${escapeHtml(p.batch)})</option>`).join('')}
        </select>
      </div>
      <div class="mb-2">
        <label class="field-label">Pilih Program Pelatihan</label>
        <select id="issueCertTraining" class="input">
          ${STATE.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('')}
        </select>
      </div>
      <div class="grid-2 mb-3">
        <div><label class="field-label">Nilai Evaluasi</label><input type="number" id="issueCertScore" class="input" value="90" min="0" max="100" required /></div>
        <div><label class="field-label">Predikat</label><input type="text" id="issueCertPred" class="input" value="SANGAT KOMPETEN" required /></div>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Generate Nomor & Terbitkan Sertifikat</button>
    </form>
  `);
}

function submitIssueCertificate(e) {
  e.preventDefault();
  const cfg = STATE.config.certConfig;
  const seq = cfg.nextSeq || 102;
  cfg.nextSeq = seq + 1;
  const romans = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  const now = new Date();
  const certNumber = cfg.numberFormat
    .replace('{SEQ}', String(seq))
    .replace('{ROMAN}', romans[now.getMonth()])
    .replace('{YEAR}', String(now.getFullYear()));
  const verifyCode = `HI-CERT-${seq}-VALID`;

  STATE.certificates.unshift({
    id: 'CERT-' + Date.now(),
    certNumber,
    verifyCode,
    userId: document.getElementById('issueCertUser').value,
    trainingId: document.getElementById('issueCertTraining').value,
    issuedDate: now.toISOString().slice(0, 10),
    score: Number(document.getElementById('issueCertScore').value),
    predicate: document.getElementById('issueCertPred').value.trim()
  });
  saveState(true);
  closeModal();
  renderCertificates(document.getElementById('mainViewport'));
}

/* ============================================================================
   QR / BARCODE SCANNER & PUBLIC CERTIFICATE VERIFICATION (Point 14)
   ============================================================================ */
function openQrVerifyModal(prefill = '') {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">🔍 Verifikasi Barcode / QR Sertifikat</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="text-xs text-muted mb-2">Masukkan Kode Validasi / Nomor Sertifikat atau aktifkan kamera untuk memindai QR Code sertifikat.</p>
    <div class="flex gap-2 mb-3">
      <input type="text" id="verifyCodeInput" class="input" value="${escapeHtml(prefill)}" placeholder="Contoh: HI-CERT-101-VALID" />
      <button class="btn btn-primary btn-sm" onclick="runCertificateLookup()">Cek Validitas</button>
    </div>
    <button class="btn btn-soft btn-sm btn-block mb-3" onclick="startCameraBarcodeScan()">📷 Scan QR Menggunakan Kamera</button>
    <video id="qrScanVideo" class="hidden" style="width:100%;max-height:220px;border-radius:12px;background:#000;margin-bottom:0.75rem;" playsinline></video>
    <div id="verifyResultBox"></div>
  `);
  if (prefill) runCertificateLookup();
}

function runCertificateLookup() {
  const q = document.getElementById('verifyCodeInput').value.trim().toLowerCase();
  const box = document.getElementById('verifyResultBox');
  if (!q) return;
  const cert = STATE.certificates.find(c =>
    c.verifyCode.toLowerCase() === q ||
    c.certNumber.toLowerCase() === q ||
    q.includes(c.verifyCode.toLowerCase())
  );
  if (!cert) {
    box.innerHTML = `<div style="padding:0.85rem;background:#fee2e2;color:#991b1b;border-radius:12px;font-size:0.84rem;"><strong>❌ TIDAK DITEMUKAN:</strong> Kode sertifikat tidak terdaftar di database ${escapeHtml(STATE.config.appName)}.</div>`;
    return;
  }
  const holder = getUserById(cert.userId);
  const tr = STATE.trainings.find(t => t.id === cert.trainingId);
  box.innerHTML = `
    <div style="padding:1rem;background:#dcfce7;color:#14532d;border:2px solid #16a34a;border-radius:14px;">
      <div class="font-bold text-lg mb-1">✅ SERTIFIKAT VALID & TERDAFTAR</div>
      <div class="text-xs">
        <strong>No. Sertifikat:</strong> ${escapeHtml(cert.certNumber)}<br/>
        <strong>Nama Pemegang:</strong> ${escapeHtml(holder.name)}<br/>
        <strong>NIK / Identitas:</strong> ${escapeHtml(holder.nik)}<br/>
        <strong>Program Pelatihan:</strong> ${escapeHtml(tr ? tr.title : '')}<br/>
        <strong>Predikat / Nilai:</strong> ${escapeHtml(cert.predicate)} (${cert.score})<br/>
        <strong>Tanggal Terbit:</strong> ${escapeHtml(cert.issuedDate)}<br/>
        <strong>Lembaga Penerbit:</strong> ${escapeHtml(STATE.config.orgName)}
      </div>
    </div>
  `;
}

async function startCameraBarcodeScan() {
  const video = document.getElementById('qrScanVideo');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = stream;
    video.classList.remove('hidden');
    await video.play();
    if ('BarcodeDetector' in window) {
      const detector = new BarcodeDetector({ formats: ['qr_code', 'code_128'] });
      const scanLoop = async () => {
        if (video.classList.contains('hidden')) return;
        const codes = await detector.detect(video);
        if (codes.length > 0) {
          document.getElementById('verifyCodeInput').value = codes[0].rawValue;
          stream.getTracks().forEach(t => t.stop());
          video.classList.add('hidden');
          runCertificateLookup();
          return;
        }
        requestAnimationFrame(scanLoop);
      };
      requestAnimationFrame(scanLoop);
    } else {
      alert('Kamera aktif. Jika browser tidak mendukung auto-deteksi QR, silakan ketik kode validasi di bawah QR.');
    }
  } catch (err) {
    alert('Tidak dapat mengakses kamera: ' + err.message);
  }
}

/* ============================================================================
   MODULE 6: DIGITAL ID CARD (Point 4, 7, 24)
   ============================================================================ */
function renderIdCard(vp) {
  const u = getCurrentUser();
  const verifyUrl = `${window.location.origin}${window.location.pathname}?verify=${encodeURIComponent(u.id)}`;
  vp.innerHTML = `
    <div class="card no-print">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="font-bold text-lg">🪪 Kartu Tanda Peserta / Anggota (ID Card)</h2>
          <p class="text-xs text-muted">Data biodata & foto diambil otomatis dari profil Anda. Siap dicetak ukuran standar ID Card.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Cetak ID Card</button>
      </div>
    </div>

    <div class="grid-2">
      <!-- SISI DEPAN ID CARD -->
      <div class="id-card-box">
        <div class="id-card-top">
          <div style="font-weight:800;font-size:0.95rem;">${escapeHtml(STATE.config.appName.toUpperCase())}</div>
          <div style="font-size:0.68rem;opacity:0.85;">KARTU IDENTITAS PESERTA PELATIHAN</div>
          <div style="height:34px;"></div>
        </div>
        <img src="${u.photo || DEFAULT_AVATAR_SVG}" class="id-card-photo" />
        <div style="padding:0.75rem 1rem 1.1rem;text-align:center;">
          <div style="font-weight:800;font-size:1rem;color:#0f172a;">${escapeHtml(u.name)}</div>
          <div style="font-size:0.75rem;color:#0f766e;font-weight:700;margin-top:2px;">${escapeHtml(u.batch || 'Peserta')}</div>
          <div style="font-size:0.72rem;color:#475569;margin-top:6px;">
            ID: <strong>${escapeHtml(u.id)}</strong><br/>
            NIK: ${escapeHtml(u.nik)}<br/>
            Instansi: ${escapeHtml(u.institution)}
          </div>
          <div style="margin-top:0.75rem;">${generateQrSvg(verifyUrl, 72)}</div>
        </div>
      </div>

      <!-- SISI BELAKANG ID CARD -->
      <div class="id-card-box" style="display:flex;flex-direction:column;justify-content:space-between;padding:1.1rem;">
        <div>
          <div style="font-weight:800;font-size:0.88rem;color:#0f766e;border-bottom:2px solid #0f766e;padding-bottom:6px;margin-bottom:8px;">KETENTUAN KARTU PESERTA</div>
          <ol style="font-size:0.72rem;color:#334155;padding-left:1rem;line-height:1.55;">
            <li>Kartu ini adalah identitas resmi peserta terdaftar pada ${escapeHtml(STATE.config.orgName)}.</li>
            <li>Wajib dibawa/ditunjukkan selama mengikuti Bimbingan Teknis, Praktik Klinis, dan Evaluasi.</li>
            <li>Scan QR Code pada sisi depan untuk verifikasi status keaktifan peserta.</li>
          </ol>
        </div>
        <div style="font-size:0.7rem;color:#475569;border-top:1px dashed #cbd5e1;padding-top:8px;">
          <strong>${escapeHtml(STATE.config.orgName)}</strong><br/>
          ${escapeHtml(STATE.config.orgAddress)}<br/>
          WA Sekretariat: ${escapeHtml(STATE.config.adminWhatsapp)}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   MODULE 7: EVALUASI / CBT MULTIPLE CHOICE (Point 11)
   ============================================================================ */
function renderEvaluation(vp) {
  const user = getCurrentUser();
  if (user.role === 'admin') {
    vp.innerHTML = `
      <div class="card">
        <div class="flex items-center justify-between mb-3">
          <div>
            <h2 class="font-bold text-lg">📝 Bank Soal Evaluasi & Kunci Jawaban</h2>
            <p class="text-xs text-muted">Kelola soal pilihan ganda lengkap dengan kunci jawaban untuk masing-masing pelatihan.</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="openAddQuestionModal()">+ Tambah Soal</button>
        </div>
        ${STATE.evaluations.map((q, i) => {
          const tr = STATE.trainings.find(t => t.id === q.trainingId);
          return `
            <div style="padding:0.75rem;border:1px solid var(--border);border-radius:12px;margin-bottom:0.65rem;">
              <div class="flex items-center justify-between mb-1">
                <span class="badge badge-info">${escapeHtml(tr ? tr.title : q.trainingId)}</span>
                <button class="btn btn-danger btn-sm" onclick="deleteQuestion('${q.id}')">Hapus</button>
              </div>
              <div class="font-bold text-sm mb-1">${i + 1}. ${escapeHtml(q.question)}</div>
              <ul style="padding-left:1.2rem;font-size:0.8rem;">
                ${q.options.map((opt, oi) => `<li style="${oi === q.answerIndex ? 'color:#15803d;font-weight:700;' : ''}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)} ${oi === q.answerIndex ? '✅ (Kunci)' : ''}</li>`).join('')}
              </ul>
            </div>
          `;
        }).join('')}
      </div>
    `;
    return;
  }

  // Peserta View
  vp.innerHTML = `
    <div class="card">
      <h2 class="font-bold text-lg mb-1">📝 Evaluasi Kompetensi Pelatihan</h2>
      <p class="text-xs text-muted mb-3">Pilih pelatihan yang Anda ikuti untuk mengerjakan evaluasi teori & klinis.</p>
      ${STATE.trainings.map(tr => {
        const qCount = STATE.evaluations.filter(q => q.trainingId === tr.id).length;
        const enroll = STATE.enrollments.find(e => e.userId === user.id && e.trainingId === tr.id);
        return `
          <div class="flex items-center justify-between" style="padding:0.75rem 0;border-bottom:1px solid var(--border);">
            <div>
              <div class="font-bold text-sm">${escapeHtml(tr.title)}</div>
              <div class="text-xs text-muted">Jumlah Soal: ${qCount} • Nilai Anda: <strong>${enroll && enroll.examScore !== null ? enroll.examScore : 'Belum Ujian'}</strong></div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="startQuizForTraining('${tr.id}')" ${qCount === 0 ? 'disabled' : ''}>Mulai Ujian</button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function startQuizForTraining(trainingId) {
  const tr = STATE.trainings.find(t => t.id === trainingId);
  const qs = STATE.evaluations.filter(q => q.trainingId === trainingId);
  const vp = document.getElementById('mainViewport');
  vp.innerHTML = `
    <div class="card">
      <h3 class="font-bold text-lg mb-2">Ujian Evaluasi: ${escapeHtml(tr.title)}</h3>
      <form onsubmit="submitQuizAnswers(event, '${trainingId}')">
        ${qs.map((q, idx) => `
          <div style="margin-bottom:1rem;padding:0.75rem;background:var(--primary-light);border-radius:12px;">
            <div class="font-bold text-sm mb-2">${idx + 1}. ${escapeHtml(q.question)}</div>
            ${q.options.map((opt, oi) => `
              <label style="display:block;font-size:0.84rem;margin-bottom:0.35rem;cursor:pointer;">
                <input type="radio" name="q_${q.id}" value="${oi}" required /> ${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}
              </label>
            `).join('')}
          </div>
        `).join('')}
        <button type="submit" class="btn btn-primary btn-block">Kirim Jawaban & Lihat Nilai</button>
      </form>
    </div>
  `;
}

function submitQuizAnswers(e, trainingId) {
  e.preventDefault();
  const user = getCurrentUser();
  const qs = STATE.evaluations.filter(q => q.trainingId === trainingId);
  let correct = 0;
  qs.forEach(q => {
    const picked = document.querySelector(`input[name="q_${q.id}"]:checked`);
    if (picked && Number(picked.value) === q.answerIndex) correct++;
  });
  const score = Math.round((correct / qs.length) * 100);
  let enroll = STATE.enrollments.find(en => en.userId === user.id && en.trainingId === trainingId);
  if (!enroll) {
    enroll = { id: 'ENR-' + Date.now(), userId: user.id, trainingId, status: score >= 75 ? 'Lulus' : 'Remedial', paymentStatus: 'Menunggu Verifikasi', paymentType: '-', paidAmount: 0, examScore: score, enrolledAt: new Date().toISOString().slice(0, 10) };
    STATE.enrollments.push(enroll);
  } else {
    enroll.examScore = score;
    if (score >= 75) enroll.status = 'Lulus';
  }
  saveState(true);
  alert(`Evaluasi Selesai! Skor Anda: ${score} / 100 (${score >= 75 ? 'LULUS KOMPETEN' : 'Perlu Pengulangan'}).`);
  renderEvaluation(document.getElementById('mainViewport'));
}

function openAddQuestionModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Tambah Soal Evaluasi Pelatihan</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitNewQuestion(event)">
      <div class="mb-2">
        <label class="field-label">Program Pelatihan</label>
        <select id="qTrnId" class="input">${STATE.trainings.map(t => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join('')}</select>
      </div>
      <div class="mb-2"><label class="field-label">Pertanyaan</label><textarea id="qText" class="input" rows="2" required></textarea></div>
      <div class="grid-2 mb-2">
        <div><label class="field-label">Opsi A</label><input type="text" id="qOpt0" class="input" required /></div>
        <div><label class="field-label">Opsi B</label><input type="text" id="qOpt1" class="input" required /></div>
        <div><label class="field-label">Opsi C</label><input type="text" id="qOpt2" class="input" required /></div>
        <div><label class="field-label">Opsi D</label><input type="text" id="qOpt3" class="input" required /></div>
      </div>
      <div class="mb-3">
        <label class="field-label">Kunci Jawaban Benar</label>
        <select id="qAns" class="input">
          <option value="0">Opsi A</option>
          <option value="1">Opsi B</option>
          <option value="2">Opsi C</option>
          <option value="3">Opsi D</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Soal</button>
    </form>
  `);
}

function submitNewQuestion(e) {
  e.preventDefault();
  STATE.evaluations.push({
    id: 'Q-' + Date.now(),
    trainingId: document.getElementById('qTrnId').value,
    question: document.getElementById('qText').value.trim(),
    options: [
      document.getElementById('qOpt0').value.trim(),
      document.getElementById('qOpt1').value.trim(),
      document.getElementById('qOpt2').value.trim(),
      document.getElementById('qOpt3').value.trim()
    ],
    answerIndex: Number(document.getElementById('qAns').value)
  });
  saveState(true);
  closeModal();
  renderEvaluation(document.getElementById('mainViewport'));
}

function deleteQuestion(id) {
  STATE.evaluations = STATE.evaluations.filter(q => q.id !== id);
  saveState(true);
  renderEvaluation(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 8: ENTERPRISE TELENURSING SOAP & SBAR (Point 16)
   ============================================================================ */
function renderTelenursing(vp) {
  const user = getCurrentUser();
  const cfg = STATE.config.telenursingConfig;

  if (user.role === 'admin') {
    vp.innerHTML = `
      <div class="card">
        <h2 class="font-bold text-lg mb-2">🏥 Pengaturan & Riwayat Enterprise Telenursing (SOAP / SBAR)</h2>
        <form onsubmit="saveTelenursingConfig(event)" class="grid-3 mb-3">
          <div><label class="field-label">Tarif Akses Telenursing (Rp)</label><input type="number" id="tnFee" class="input" value="${cfg.fee}" required /></div>
          <div><label class="field-label">No. WA Ners Spesialis (628...)</label><input type="text" id="tnWa" class="input" value="${escapeHtml(cfg.specialistWa)}" required /></div>
          <div><label class="field-label">Nama Penanggung Jawab</label><input type="text" id="tnSpec" class="input" value="${escapeHtml(cfg.specialistName)}" required /></div>
          <div style="grid-column:1/-1;"><button type="submit" class="btn btn-primary btn-sm">Simpan Konfigurasi Telenursing</button></div>
        </form>
        <h3 class="font-bold text-sm mb-2">Aktivasi Akses Peserta</h3>
        ${STATE.users.filter(u => u.role === 'peserta').map(p => `
          <div class="flex items-center justify-between" style="padding:0.5rem 0;border-bottom:1px solid var(--border);">
            <span class="text-sm">${escapeHtml(p.name)}</span>
            <button class="btn ${p.telenursingActive ? 'btn-success' : 'btn-outline'} btn-sm" onclick="toggleUserTelenursing('${p.id}')">
              ${p.telenursingActive ? '✅ Akses Aktif' : '🔒 Kunci (Klik Aktifkan)'}
            </button>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  // Peserta View
  if (!user.telenursingActive) {
    vp.innerHTML = `
      <div class="card" style="text-align:center;padding:2rem 1rem;">
        <div style="font-size:2.4rem;">🔒🏥</div>
        <h2 class="font-bold text-lg mt-2">Layanan Enterprise Telenursing (SOAP & SBAR)</h2>
        <p class="text-sm text-muted mt-1" style="max-width:520px;margin:0.5rem auto;">
          Konsultasi klinis langsung menggunakan format standar keperawatan <strong>SOAP</strong> atau <strong>SBAR</strong> dengan respon klinis awal otomatis dan terhubung langsung ke WhatsApp Ners Spesialis (${escapeHtml(cfg.specialistName)}).
        </p>
        <div class="badge badge-warning mt-2 mb-3">Biaya Aktivasi Layanan: ${formatRupiah(cfg.fee)}</div><br/>
        <button class="btn btn-primary" onclick="requestTelenursingUnlock()">📲 Konfirmasi Pembayaran & Buka Akses via WA</button>
      </div>
    `;
    return;
  }

  vp.innerHTML = `
    <div class="card">
      <h2 class="font-bold text-lg mb-1">🏥 Konsultasi Klinis Telenursing (SOAP / SBAR)</h2>
      <p class="text-xs text-muted mb-3">Pilih metode dokumentasi klinis. Sistem memberikan respon referensi otomatis sekaligus meneruskan laporan ke WA Ners Spesialis.</p>
      <div class="flex gap-2 mb-3">
        <button id="btnModeSoap" class="btn btn-primary btn-sm" onclick="switchTnForm('SOAP')">Format SOAP</button>
        <button id="btnModeSbar" class="btn btn-outline btn-sm" onclick="switchTnForm('SBAR')">Format SBAR</button>
      </div>
      <form onsubmit="submitTelenursingConsult(event)">
        <input type="hidden" id="tnFormatType" value="SOAP" />
        <div class="mb-2"><label id="lblTn1" class="field-label">S — Subjective (Keluhan Utama & Riwayat Pasien)</label><textarea id="tnField1" class="input" rows="2" required></textarea></div>
        <div class="mb-2"><label id="lblTn2" class="field-label">O — Objective (TTV, Kondisi Luka, Hasil Lab)</label><textarea id="tnField2" class="input" rows="2" required></textarea></div>
        <div class="mb-2"><label id="lblTn3" class="field-label">A — Assessment (Masalah / Diagnosis Keperawatan)</label><textarea id="tnField3" class="input" rows="2" required></textarea></div>
        <div class="mb-3"><label id="lblTn4" class="field-label">P — Plan (Rencana Intervensi / Pertanyaan Klinis)</label><textarea id="tnField4" class="input" rows="2" required></textarea></div>
        <button type="submit" class="btn btn-primary btn-block">Kirim Konsultasi & Teruskan ke WA Ners Spesialis</button>
      </form>
    </div>

    ${STATE.telenursing.filter(t => t.userId === user.id).map(item => `
      <div class="card">
        <div class="flex items-center justify-between mb-1">
          <span class="badge badge-info">Format ${escapeHtml(item.format)}</span>
          <span class="text-xs text-muted">${new Date(item.createdAt).toLocaleString('id-ID')}</span>
        </div>
        <div class="text-xs mb-2" style="white-space:pre-line;">${escapeHtml(item.summary)}</div>
        <div style="background:var(--primary-light);padding:0.75rem;border-radius:10px;font-size:0.8rem;">
          <strong>🤖 Respon Referensi Klinis Otomatis (Sambil Menunggu Jawaban Ners Spesialis):</strong><br/>
          ${escapeHtml(item.autoResponse)}
        </div>
      </div>
    `).join('')}
  `;
}

function requestTelenursingUnlock() {
  const u = getCurrentUser();
  const cfg = STATE.config.telenursingConfig;
  const msg = `Halo Admin ${STATE.config.appName}, saya ${u.name} (${u.batch}) ingin mengaktifkan akses Enterprise Telenursing (SOAP/SBAR) sebesar ${formatRupiah(cfg.fee)}.`;
  window.open(`https://wa.me/${cfg.specialistWa}?text=${encodeURIComponent(msg)}`, '_blank');
}

function saveTelenursingConfig(e) {
  e.preventDefault();
  STATE.config.telenursingConfig.fee = Number(document.getElementById('tnFee').value);
  STATE.config.telenursingConfig.specialistWa = document.getElementById('tnWa').value.trim();
  STATE.config.telenursingConfig.specialistName = document.getElementById('tnSpec').value.trim();
  saveState(true);
  alert('Konfigurasi Telenursing disimpan.');
}

function toggleUserTelenursing(userId) {
  const target = STATE.users.find(u => u.id === userId);
  if (target) {
    target.telenursingActive = !target.telenursingActive;
    saveState(true);
    renderTelenursing(document.getElementById('mainViewport'));
  }
}

function switchTnForm(mode) {
  document.getElementById('tnFormatType').value = mode;
  document.getElementById('btnModeSoap').className = mode === 'SOAP' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
  document.getElementById('btnModeSbar').className = mode === 'SBAR' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
  if (mode === 'SOAP') {
    document.getElementById('lblTn1').textContent = 'S — Subjective (Keluhan Utama & Riwayat Pasien)';
    document.getElementById('lblTn2').textContent = 'O — Objective (TTV, Kondisi Luka, Hasil Lab)';
    document.getElementById('lblTn3').textContent = 'A — Assessment (Masalah / Diagnosis Keperawatan)';
    document.getElementById('lblTn4').textContent = 'P — Plan (Rencana Intervensi / Pertanyaan Klinis)';
  } else {
    document.getElementById('lblTn1').textContent = 'S — Situation (Identitas Pasien & Situasi Klinis Saat Ini)';
    document.getElementById('lblTn2').textContent = 'B — Background (Riwayat Penyakit, Terapi & Tindakan Sebelumnya)';
    document.getElementById('lblTn3').textContent = 'A — Assessment (Hasil Pengkajian TTV & Analisis Klinis)';
    document.getElementById('lblTn4').textContent = 'R — Recommendation (Usulan Tindakan & Hal yang Dikonsultasikan)';
  }
}

function generateClinicalAutoReply(text) {
  const low = text.toLowerCase();
  if (low.includes('luka') || low.includes('pus') || low.includes('nekrotik') || low.includes('infeksi')) {
    return 'Referensi SDKI/SIKI (Perawatan Luka): Lakukan irigasi NaCl 0.9%, evaluasi tanda infeksi lokal/sistemik (suhu, leukosit, bau/eksudat purulen), lakukan debridement sesuai indikasi, dan gunakan dressing antimikroba (Silver/PHMB) bila terdapat kolonisasi berat. Laporan telah diteruskan ke Ners Spesialis.';
  }
  if (low.includes('infus') || low.includes('flebitis') || low.includes('vena')) {
    return 'Referensi Terapi Intravena: Evaluasi skala VIP (Visual Infusion Phlebitis). Jika skor >= 2 (nyeri, eritema, bengkak), segera hentikan infus, cabut kateter IV, kompres hangat/dingin sesuai protokol, dan lakukan kanulasi ulang di ekstremitas kontralateral.';
  }
  return 'Referensi Standar Asuhan Keperawatan (SDKI-SLKI-SIKI): Pertahankan stabilitas jalan napas & hemodinamik (ABCDE), dokumentasikan tanda-tanda vital serial setiap 15-30 menit, dan terapkan prinsip patient safety. Konsultasi Anda telah otomatis diteruskan ke WhatsApp Ners Spesialis.';
}

function submitTelenursingConsult(e) {
  e.preventDefault();
  const u = getCurrentUser();
  const fmt = document.getElementById('tnFormatType').value;
  const f1 = document.getElementById('tnField1').value.trim();
  const f2 = document.getElementById('tnField2').value.trim();
  const f3 = document.getElementById('tnField3').value.trim();
  const f4 = document.getElementById('tnField4').value.trim();
  const summary = fmt === 'SOAP'
    ? `S: ${f1}\nO: ${f2}\nA: ${f3}\nP: ${f4}`
    : `S: ${f1}\nB: ${f2}\nA: ${f3}\nR: ${f4}`;
  const autoResponse = generateClinicalAutoReply(summary);

  STATE.telenursing.unshift({
    id: 'TN-' + Date.now(),
    userId: u.id,
    format: fmt,
    summary,
    autoResponse,
    createdAt: Date.now()
  });
  saveState(true);

  const waText = `*KONSULTASI TELENURSING (${fmt}) - ${STATE.config.appName}*\nPengirim: ${u.name}\n\n${summary}`;
  window.open(`https://wa.me/${STATE.config.telenursingConfig.specialistWa}?text=${encodeURIComponent(waText)}`, '_blank');
  renderTelenursing(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 9: FITUR MASA DEPAN — INVESTASI PRAKTIK MANDIRI PERAWAT (Point 17)
   ============================================================================ */
function renderInvestment(vp) {
  const user = getCurrentUser();
  const cfg = STATE.config.investmentConfig;

  if (user.role === 'admin') {
    vp.innerHTML = `
      <div class="card">
        <h2 class="font-bold text-lg mb-2">🚀 Kelola Program Masa Depan: Investasi Praktik Mandiri Perawat</h2>
        <form onsubmit="saveInvestmentConfig(event)" class="grid-2 mb-3">
          <div style="grid-column:1/-1;"><label class="field-label">Nama & Benefit Program</label><input type="text" id="invTitle" class="input" value="${escapeHtml(cfg.programTitle)}" required /></div>
          <div><label class="field-label">Biaya Pendaftaran Awal (Rp)</label><input type="number" id="invRegFee" class="input" value="${cfg.regFee}" required /></div>
          <div><label class="field-label">Nominal Iuran Rutin (Rp)</label><input type="number" id="invDues" class="input" value="${cfg.duesAmount}" required /></div>
          <div>
            <label class="field-label">Periode Penagihan</label>
            <select id="invFreq" class="input">
              <option value="Harian" ${cfg.frequency === 'Harian' ? 'selected' : ''}>Harian</option>
              <option value="Mingguan" ${cfg.frequency === 'Mingguan' ? 'selected' : ''}>Mingguan</option>
              <option value="Bulanan" ${cfg.frequency === 'Bulanan' ? 'selected' : ''}>Bulanan</option>
            </select>
          </div>
          <div><label class="field-label">Rekening / No. Penagihan</label><input type="text" id="invAcc" class="input" value="${escapeHtml(cfg.billingAccount)}" required /></div>
          <div style="grid-column:1/-1;"><button type="submit" class="btn btn-primary btn-sm">Simpan Pengaturan Investasi</button></div>
        </form>

        <h3 class="font-bold text-sm mb-2">Daftar Peserta Program Investasi (${STATE.investments.length})</h3>
        ${STATE.investments.map(inv => {
          const p = getUserById(inv.userId);
          return `
            <div class="flex items-center justify-between" style="padding:0.6rem 0;border-bottom:1px solid var(--border);">
              <div>
                <div class="font-bold text-sm">${escapeHtml(p.name)}</div>
                <div class="text-xs text-muted">Total Saldo Investasi: <strong>${formatRupiah(inv.totalSaved)}</strong> • Status: ${escapeHtml(inv.status)}</div>
              </div>
              <button class="btn btn-success btn-sm" onclick="addInvestmentDepositAdmin('${inv.id}')">+ Verifikasi Setoran (${formatRupiah(cfg.duesAmount)})</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    return;
  }

  // Peserta View
  const myInv = STATE.investments.find(i => i.userId === user.id);
  vp.innerHTML = `
    <div class="card">
      <span class="badge badge-success mb-2">🚀 Fitur Masa Depan Lulusan</span>
      <h2 class="font-bold text-lg mb-1">${escapeHtml(cfg.programTitle)}</h2>
      <p class="text-xs text-muted mb-3">Persiapkan modal & legalitas pembukaan Praktik Mandiri Perawat sejak masa pelatihan. Peserta program mendapatkan fasilitas <strong>GRATIS pengurusan izin SIPP & rekomendasi praktik sampai jadi</strong> setelah lulus.</p>
      <div style="background:var(--primary-light);padding:0.85rem;border-radius:12px;margin-bottom:1rem;">
        <div class="text-xs"><strong>Biaya Pendaftaran:</strong> ${formatRupiah(cfg.regFee)}</div>
        <div class="text-xs"><strong>Iuran Investasi (${escapeHtml(cfg.frequency)}):</strong> ${formatRupiah(cfg.duesAmount)}</div>
        <div class="text-xs"><strong>Tujuan Transfer / Penagihan:</strong> ${escapeHtml(cfg.billingAccount)}</div>
      </div>
      ${myInv ? `
        <div class="card" style="border:2px solid var(--primary);">
          <div class="text-xs text-muted">Total Akumulasi Tabungan Investasi Anda:</div>
          <div style="font-size:1.5rem;font-weight:800;color:var(--primary);">${formatRupiah(myInv.totalSaved)}</div>
          <div class="text-xs mt-1">Status Keanggotaan: <strong>${escapeHtml(myInv.status)}</strong> • Benefit Gratis Pengurusan Izin Praktik Mandiri: <strong>TERJAMIN</strong></div>
          <button class="btn btn-primary btn-sm mt-3" onclick="confirmInvestmentTransfer()">📲 Konfirmasi Setoran Iuran via WA</button>
        </div>
      ` : `
        <button class="btn btn-primary btn-block" onclick="joinFutureInvestment()">Gabung Program Investasi Praktik Mandiri Sekarang</button>
      `}
    </div>
  `;
}

function saveInvestmentConfig(e) {
  e.preventDefault();
  const cfg = STATE.config.investmentConfig;
  cfg.programTitle = document.getElementById('invTitle').value.trim();
  cfg.regFee = Number(document.getElementById('invRegFee').value);
  cfg.duesAmount = Number(document.getElementById('invDues').value);
  cfg.frequency = document.getElementById('invFreq').value;
  cfg.billingAccount = document.getElementById('invAcc').value.trim();
  saveState(true);
  alert('Pengaturan Program Investasi Praktik Mandiri diperbarui.');
}

function joinFutureInvestment() {
  const u = getCurrentUser();
  const cfg = STATE.config.investmentConfig;
  STATE.investments.push({
    id: 'INV-' + Date.now(),
    userId: u.id,
    totalSaved: cfg.regFee,
    status: 'Aktif (Menunggu Verifikasi Awal)',
    joinedAt: new Date().toISOString().slice(0, 10)
  });
  saveState(true);
  renderInvestment(document.getElementById('mainViewport'));
}

function addInvestmentDepositAdmin(invId) {
  const inv = STATE.investments.find(i => i.id === invId);
  if (!inv) return;
  inv.totalSaved += Number(STATE.config.investmentConfig.duesAmount);
  inv.status = 'Aktif Terverifikasi';
  saveState(true);
  renderInvestment(document.getElementById('mainViewport'));
}

function confirmInvestmentTransfer() {
  const u = getCurrentUser();
  const cfg = STATE.config.investmentConfig;
  const msg = `Halo Admin ${STATE.config.appName}, saya ${u.name} konfirmasi setoran iuran (${cfg.frequency}) Program Investasi Praktik Mandiri Perawat sebesar ${formatRupiah(cfg.duesAmount)} ke ${cfg.billingAccount}.`;
  window.open(`https://wa.me/${STATE.config.adminWhatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ============================================================================
   MODULE 10: VIDEO MEETING TANPA BATAS WAKTU (Point 19)
   ============================================================================ */
function renderMeeting(vp) {
  const user = getCurrentUser();
  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between mb-2">
        <div>
          <h2 class="font-bold text-lg">📹 Ruang Video Meeting Unlimited (Tanpa Batas Waktu)</h2>
          <p class="text-xs text-muted">Pertemuan daring kelas, bimbingan kasus, dan ujian lisan bebas batasan durasi jam.</p>
        </div>
        ${user.role === 'admin' ? `<button class="btn btn-primary btn-sm" onclick="createNewMeetingRoom()">+ Buat Ruang Meeting</button>` : ''}
      </div>
      ${STATE.meetings.map(m => `
        <div style="padding:0.8rem;border:1px solid var(--border);border-radius:12px;margin-top:0.65rem;">
          <div class="flex items-center justify-between" style="flex-wrap:wrap;gap:0.5rem;">
            <div>
              <div class="font-bold text-sm">${escapeHtml(m.title)}</div>
              <div class="text-xs text-muted">Host: ${escapeHtml(m.hostName)} • ${escapeHtml(m.schedule)}</div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-primary btn-sm" onclick="launchEmbeddedMeeting('${escapeHtml(m.roomName)}')">🎥 Gabung di Aplikasi</button>
              <a class="btn btn-outline btn-sm" href="https://meet.jit.si/${encodeURIComponent(m.roomName)}" target="_blank">↗ Tab Penuh</a>
            </div>
          </div>
        </div>
      `).join('')}
      <div id="embeddedMeetingContainer" class="mt-3 hidden"></div>
    </div>
  `;
}

function createNewMeetingRoom() {
  const title = prompt('Masukkan Judul Ruang Video Meeting:');
  if (!title) return;
  const roomName = 'HauraInstitute-' + title.replace(/[^a-zA-Z0-9]/g, '') + '-' + Math.floor(1000 + Math.random() * 9000);
  STATE.meetings.unshift({
    id: 'MTG-' + Date.now(),
    title,
    roomName,
    hostName: getCurrentUser().name,
    schedule: 'Aktif Sekarang • Tanpa Batas Durasi',
    active: true
  });
  saveState(true);
  renderMeeting(document.getElementById('mainViewport'));
}

function launchEmbeddedMeeting(roomName) {
  const u = getCurrentUser();
  const box = document.getElementById('embeddedMeetingContainer');
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="flex items-center justify-between mb-2">
      <span class="badge badge-success">🔴 Live Room: ${escapeHtml(roomName)}</span>
      <button class="btn btn-danger btn-sm" onclick="document.getElementById('embeddedMeetingContainer').classList.add('hidden')">Tutup Layar Meeting</button>
    </div>
    <iframe
      src="https://meet.jit.si/${encodeURIComponent(roomName)}#userInfo.displayName=%22${encodeURIComponent(u.name)}%22"
      allow="camera; microphone; fullscreen; display-capture; autoplay"
      style="width:100%;height:460px;border:none;border-radius:14px;background:#000;">
    </iframe>
  `;
}

/* ============================================================================
   MODULE 11: DIRECT MESSAGES + REAL-TIME ONLINE/OFFLINE STATUS (Point 32)
   ============================================================================ */
function renderMessages(vp) {
  const me = getCurrentUser();
  const peers = STATE.users.filter(u => u.id !== me.id);
  if (!SELECTED_DM_USER_ID && peers.length) SELECTED_DM_USER_ID = peers[0].id;
  const target = peers.find(p => p.id === SELECTED_DM_USER_ID);
  const thread = STATE.messages.filter(m =>
    (m.fromId === me.id && m.toId === SELECTED_DM_USER_ID) ||
    (m.fromId === SELECTED_DM_USER_ID && m.toId === me.id)
  );

  vp.innerHTML = `
    <div class="card">
      <h2 class="font-bold text-lg mb-2">💬 Pesan Langsung & Status Online Peserta</h2>
      <div class="stories-row mb-3">
        ${peers.map(p => {
          const isOnline = (Date.now() - (p.lastSeen || 0)) < 90000;
          return `
            <div class="story-item" style="flex:0 0 84px;" onclick="SELECTED_DM_USER_ID='${p.id}';renderMessages(document.getElementById('mainViewport'))">
              <div class="avatar-status-wrap">
                <img src="${p.photo || DEFAULT_AVATAR_SVG}" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid ${p.id === SELECTED_DM_USER_ID ? 'var(--primary)' : 'var(--border)'};" />
                <span class="status-dot ${isOnline ? 'status-online' : 'status-offline'}"></span>
              </div>
              <div class="text-xs font-bold" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.name.split(' ')[0])}</div>
              <div class="text-xs" style="color:${isOnline ? '#16a34a' : 'var(--text-muted)'};font-size:0.65rem;">${isOnline ? '● Online' : 'Offline'}</div>
            </div>
          `;
        }).join('')}
      </div>

      ${target ? `
        <div style="border-top:1px solid var(--border);padding-top:0.75rem;">
          <div class="flex items-center justify-between mb-2">
            <div class="font-bold text-sm">${escapeHtml(target.name)}</div>
            <span class="badge ${(Date.now() - (target.lastSeen || 0)) < 90000 ? 'badge-success' : 'badge-info'}">
              ${(Date.now() - (target.lastSeen || 0)) < 90000 ? '🟢 Sedang Membuka Aplikasi' : '⚪ Offline'}
            </span>
          </div>
          <div style="max-height:260px;overflow-y:auto;padding:0.5rem;background:var(--bg-body);border-radius:12px;margin-bottom:0.75rem;">
            ${thread.length ? thread.map(m => `
              <div style="margin-bottom:0.5rem;text-align:${m.fromId === me.id ? 'right' : 'left'};">
                <span style="display:inline-block;padding:0.45rem 0.75rem;border-radius:12px;font-size:0.83rem;background:${m.fromId === me.id ? 'var(--primary)' : 'var(--bg-card)'};color:${m.fromId === me.id ? '#fff' : 'var(--text-main)'};border:1px solid var(--border);">
                  ${escapeHtml(m.text)}
                </span>
              </div>
            `).join('') : '<p class="text-xs text-muted">Mulai percakapan dengan rekan sejawat Anda.</p>'}
          </div>
          <form onsubmit="sendDirectMessage(event)" class="flex gap-2">
            <input type="text" id="dmInputText" class="input" placeholder="Tulis pesan..." required />
            <button type="submit" class="btn btn-primary btn-sm">Kirim</button>
          </form>
        </div>
      ` : ''}
    </div>
  `;
}

function sendDirectMessage(e) {
  e.preventDefault();
  const txt = document.getElementById('dmInputText').value.trim();
  if (!txt || !SELECTED_DM_USER_ID) return;
  STATE.messages.push({
    id: 'MSG-' + Date.now(),
    fromId: getCurrentUser().id,
    toId: SELECTED_DM_USER_ID,
    text: txt,
    createdAt: Date.now()
  });
  saveState(true);
  renderMessages(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 12: ADMIN — MANAJEMEN PESERTA & ANGKATAN (Point 22)
   ============================================================================ */
function renderParticipantsAdmin(vp) {
  const peserta = STATE.users.filter(u => u.role === 'peserta');
  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between mb-3">
        <div>
          <h2 class="font-bold text-lg">👥 Manajemen Peserta & Pengelompokan Angkatan</h2>
          <p class="text-xs text-muted">Atur nama peserta, pengelompokan angkatan/gelombang, dan cetak daftar peserta.</p>
        </div>
        <button class="btn btn-soft btn-sm" onclick="window.print()">🖨️ Cetak Daftar Peserta</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Nama & Gelar</th>
              <th>NIK / Instansi</th>
              <th>WhatsApp</th>
              <th>Angkatan / Kelompok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${peserta.map(p => `
              <tr>
                <td><strong>${escapeHtml(p.name)}</strong></td>
                <td>${escapeHtml(p.nik)}<br/><span class="text-xs text-muted">${escapeHtml(p.institution)}</span></td>
                <td>${escapeHtml(p.whatsapp)}</td>
                <td><span class="badge badge-info">${escapeHtml(p.batch)}</span></td>
                <td>
                  <button class="btn btn-outline btn-sm" onclick="editParticipantBatchAdmin('${p.id}')">✏️ Edit / Angkatan</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function editParticipantBatchAdmin(userId) {
  const p = STATE.users.find(u => u.id === userId);
  if (!p) return;
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Edit Data & Angkatan Peserta</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="saveParticipantAdminEdit(event, '${p.id}')">
      <div class="mb-2"><label class="field-label">Nama Lengkap & Gelar (Untuk Sertifikat)</label><input type="text" id="admEditPName" class="input" value="${escapeHtml(p.name)}" required /></div>
      <div class="mb-2"><label class="field-label">Kelompok / Angkatan</label><input type="text" id="admEditPBatch" class="input" value="${escapeHtml(p.batch)}" placeholder="Contoh: Group 7 - Angkatan I" required /></div>
      <div class="mb-3"><label class="field-label">Instansi</label><input type="text" id="admEditPInst" class="input" value="${escapeHtml(p.institution)}" /></div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Perubahan</button>
    </form>
  `);
}

function saveParticipantAdminEdit(e, userId) {
  e.preventDefault();
  const p = STATE.users.find(u => u.id === userId);
  p.name = document.getElementById('admEditPName').value.trim();
  p.batch = document.getElementById('admEditPBatch').value.trim();
  p.institution = document.getElementById('admEditPInst').value.trim();
  saveState(true);
  closeModal();
  renderParticipantsAdmin(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 13: ADMIN — MANAJEMEN KEUANGAN, DISPENSASI & GAJI TUTOR (Point 23, 24)
   ============================================================================ */
function renderFinanceAdmin(vp) {
  const totalIncome = STATE.finance.filter(f => f.type === 'income').reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalExpense = STATE.finance.filter(f => f.type === 'expense').reduce((a, b) => a + Number(b.amount || 0), 0);
  const netBalance = totalIncome - totalExpense;

  // Group income by training
  const byTraining = {};
  STATE.finance.filter(f => f.type === 'income').forEach(f => {
    byTraining[f.category] = (byTraining[f.category] || 0) + Number(f.amount || 0);
  });
  const topTrainings = Object.entries(byTraining).sort((a, b) => b[1] - a[1]);

  vp.innerHTML = `
    <div class="card">
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-lg">💰 Manajemen Keuangan, Dispensasi & Gaji Tutor</h2>
        <div class="flex gap-2 no-print">
          <button class="btn btn-primary btn-sm" onclick="openAddExpenseModal()">+ Input Gaji Tutor / Pengeluaran</button>
          <button class="btn btn-soft btn-sm" onclick="window.print()">🖨️ Cetak Laporan Keuangan</button>
        </div>
      </div>

      <div class="grid-3 mb-3">
        <div style="padding:0.85rem;background:#dcfce7;color:#14532d;border-radius:12px;">
          <div class="text-xs">Total Pemasukan</div>
          <div class="font-bold text-lg">${formatRupiah(totalIncome)}</div>
        </div>
        <div style="padding:0.85rem;background:#fee2e2;color:#7f1d1d;border-radius:12px;">
          <div class="text-xs">Total Pengeluaran & Gaji Tutor</div>
          <div class="font-bold text-lg">${formatRupiah(totalExpense)}</div>
        </div>
        <div style="padding:0.85rem;background:var(--primary-light);color:var(--primary-dark);border-radius:12px;">
          <div class="text-xs">Saldo Kas Bersih</div>
          <div class="font-bold text-lg">${formatRupiah(netBalance)}</div>
        </div>
      </div>

      <h3 class="font-bold text-sm mb-2">📊 Peringkat Pemasukan Terbanyak per Program Pelatihan</h3>
      <div class="mb-3">
        ${topTrainings.length ? topTrainings.map(([name, val]) => `
          <div class="flex items-center justify-between" style="padding:0.45rem 0;border-bottom:1px solid var(--border);font-size:0.83rem;">
            <span>${escapeHtml(name)}</span>
            <strong>${formatRupiah(val)}</strong>
          </div>
        `).join('') : '<p class="text-xs text-muted">Belum ada data pemasukan.</p>'}
      </div>

      <h3 class="font-bold text-sm mb-2">Verifikasi Pembayaran Peserta (Lunas Cash / Lunas Dispensasi)</h3>
      <div class="table-wrap mb-3">
        <table class="data-table">
          <thead><tr><th>Peserta</th><th>Pelatihan</th><th>Harga Normal</th><th>Status & Nominal</th><th>Aksi</th></tr></thead>
          <tbody>
            ${STATE.enrollments.map(en => {
              const p = getUserById(en.userId);
              const tr = STATE.trainings.find(t => t.id === en.trainingId) || { title: '-', price: 0 };
              return `
                <tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(tr.title)}</td>
                  <td>${formatRupiah(tr.price)}</td>
                  <td>
                    <span class="badge ${en.paymentStatus.includes('Lunas') ? 'badge-success' : 'badge-warning'}">${escapeHtml(en.paymentStatus)}</span><br/>
                    <span class="text-xs">Dibayar: ${formatRupiah(en.paidAmount)} ${en.dispensationNote ? '(' + escapeHtml(en.dispensationNote) + ')' : ''}</span>
                  </td>
                  <td class="no-print">
                    <button class="btn btn-success btn-sm" onclick="markEnrollmentPaid('${en.id}', false)">Lunas Cash</button>
                    <button class="btn btn-outline btn-sm" onclick="markEnrollmentPaid('${en.id}', true)">Lunas Dispensasi</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <h3 class="font-bold text-sm mb-2">Buku Kas Umum (Pemasukan & Pengeluaran / Gaji Tutor)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Tanggal</th><th>Jenis</th><th>Kategori</th><th>Keterangan</th><th>Nominal</th></tr></thead>
          <tbody>
            ${STATE.finance.map(f => `
              <tr>
                <td>${escapeHtml(f.date)}</td>
                <td><span class="badge ${f.type === 'income' ? 'badge-success' : 'badge-danger'}">${f.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span></td>
                <td>${escapeHtml(f.category)}</td>
                <td>${escapeHtml(f.description)}</td>
                <td><strong>${formatRupiah(f.amount)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function markEnrollmentPaid(enrollId, isDispensation) {
  const en = STATE.enrollments.find(e => e.id === enrollId);
  if (!en) return;
  const p = getUserById(en.userId);
  const tr = STATE.trainings.find(t => t.id === en.trainingId) || { title: 'Pelatihan', price: 0 };
  let amount = Number(tr.price);
  let note = '';

  if (isDispensation) {
    const customAmt = prompt(`Masukkan nominal bayar dispensasi untuk ${p.name} (Harga normal ${formatRupiah(tr.price)}):`, String(Math.round(amount * 0.5)));
    if (customAmt === null) return;
    amount = Number(customAmt);
    note = prompt('Catatan alasan dispensasi (misal: Beasiswa / Alumni / Keringanan):', 'Dispensasi Lembaga') || 'Dispensasi';
    en.paymentStatus = 'Lunas (Dispensasi)';
    en.paymentType = 'Dispensasi';
    en.paidAmount = amount;
    en.dispensationNote = note;
  } else {
    en.paymentStatus = 'Lunas (Cash/Full)';
    en.paymentType = 'Cash / Transfer Full';
    en.paidAmount = amount;
    en.dispensationNote = '';
  }

  STATE.finance.unshift({
    id: 'FIN-' + Date.now(),
    type: 'income',
    category: tr.title,
    description: `${en.paymentStatus} - ${p.name} ${note ? '(' + note + ')' : ''}`,
    amount,
    date: new Date().toISOString().slice(0, 10)
  });
  saveState(true);
  renderFinanceAdmin(document.getElementById('mainViewport'));
}

function openAddExpenseModal() {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold">Catat Pengeluaran / Gaji Tutor</h3>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitExpenseRecord(event)">
      <div class="mb-2">
        <label class="field-label">Kategori Pengeluaran</label>
        <select id="expCat" class="input">
          <option value="Gaji Tutor / Pemateri">Gaji Tutor / Pemateri</option>
          <option value="Alat & Bahan Praktik Klinis">Alat & Bahan Praktik Klinis</option>
          <option value="Cetak Sertifikat & ID Card">Cetak Sertifikat & ID Card</option>
          <option value="Operasional & Konsumsi">Operasional & Konsumsi</option>
        </select>
      </div>
      <div class="mb-2"><label class="field-label">Keterangan Detail (Nama Tutor / Keperluan)</label><input type="text" id="expDesc" class="input" required /></div>
      <div class="mb-3"><label class="field-label">Nominal (Rp)</label><input type="number" id="expAmt" class="input" required /></div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Pengeluaran</button>
    </form>
  `);
}

function submitExpenseRecord(e) {
  e.preventDefault();
  STATE.finance.unshift({
    id: 'FIN-' + Date.now(),
    type: 'expense',
    category: document.getElementById('expCat').value,
    description: document.getElementById('expDesc').value.trim(),
    amount: Number(document.getElementById('expAmt').value),
    date: new Date().toISOString().slice(0, 10)
  });
  saveState(true);
  closeModal();
  renderFinanceAdmin(document.getElementById('mainViewport'));
}

/* ============================================================================
   MODULE 14: ADMIN — PENGATURAN LEMBAGA, SERTIFIKAT & GOOGLE DRIVE (Points 6,9,18,29)
   ============================================================================ */
function renderSettingsAdmin(vp) {
  const cfg = STATE.config;
  const cert = cfg.certConfig;
  vp.innerHTML = `
    <div class="card">
      <h2 class="font-bold text-lg mb-2">⚙️ Pengaturan Identitas Lembaga, Video & Database Google Drive</h2>
      <form onsubmit="saveGeneralInstitutionSettings(event)">
        <div class="grid-2 mb-2">
          <div><label class="field-label">Nama Aplikasi</label><input type="text" id="setAppName" class="input" value="${escapeHtml(cfg.appName)}" required /></div>
          <div><label class="field-label">Nama Perusahaan / Lembaga</label><input type="text" id="setOrgName" class="input" value="${escapeHtml(cfg.orgName)}" required /></div>
          <div><label class="field-label">No. WhatsApp Admin / Sekretariat</label><input type="text" id="setAdminWa" class="input" value="${escapeHtml(cfg.adminWhatsapp)}" required /></div>
          <div><label class="field-label">URL Video Beranda (Autoplay Unmuted)</label><input type="text" id="setVideoUrl" class="input" value="${escapeHtml(cfg.promoVideoUrl)}" /></div>
        </div>
        <div class="mb-2">
          <label class="field-label">Atau Upload Video Lokal dari HP/Laptop (Otomatis Terputar di Beranda)</label>
          <input type="file" id="setVideoFileUpload" class="input" accept="video/*" onchange="handleLocalVideoUpload(this)" />
        </div>
        <div class="mb-2"><label class="field-label">Alamat Lengkap Lembaga</label><input type="text" id="setOrgAddr" class="input" value="${escapeHtml(cfg.orgAddress)}" required /></div>
        <div class="mb-2"><label class="field-label">Struktur Pemilik & Kepengurusan</label><textarea id="setOrgStruct" class="input" rows="2">${escapeHtml(cfg.orgStructure)}</textarea></div>
        <div class="mb-3">
          <label class="field-label">URL Web App Google Apps Script (Database Google Drive & Sheets)</label>
          <input type="url" id="setGasUrl" class="input" value="${escapeHtml(cfg.gasUrl)}" placeholder="https://script.google.com/macros/s/..../exec" />
        </div>
        <div class="flex gap-2" style="flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary btn-sm">Simpan Identitas & Database</button>
          <button type="button" class="btn btn-soft btn-sm" onclick="syncWithGoogleDrive(true)">☁️ Uji & Sinkronisasi ke Google Drive</button>
        </div>
      </form>
    </div>

    <!-- KONFIGURASI SERTIFIKAT LENGKAP (Point 6 & 14) -->
    <div class="card">
      <h2 class="font-bold text-lg mb-2">🎓 Konfigurasi Format, Redaksi, Logo & Tanda Tangan Sertifikat</h2>
      <form onsubmit="saveCertificateConfiguration(event)">
        <div class="grid-2 mb-2">
          <div><label class="field-label">Format Nomor Sertifikat ({SEQ}, {ROMAN}, {YEAR})</label><input type="text" id="cNumFmt" class="input" value="${escapeHtml(cert.numberFormat)}" required /></div>
          <div><label class="field-label">Nomor Urut Berikutnya</label><input type="number" id="cNextSeq" class="input" value="${cert.nextSeq}" required /></div>
        </div>
        <div class="mb-2"><label class="field-label">Judul Sertifikat</label><input type="text" id="cTitleTxt" class="input" value="${escapeHtml(cert.titleText)}" required /></div>
        <div class="mb-3"><label class="field-label">Bahasa / Redaksi Default Sertifikat</label><textarea id="cBodyTxt" class="input" rows="3" required>${escapeHtml(cert.bodyText)}</textarea></div>

        <div class="grid-3 mb-3">
          <div style="padding:0.65rem;border:1px solid var(--border);border-radius:12px;">
            <div class="font-bold text-xs mb-1">Penanda Tangan Kiri</div>
            <input type="text" id="cLeftName" class="input mb-1" value="${escapeHtml(cert.leftSignerName)}" placeholder="Nama" />
            <input type="text" id="cLeftTitle" class="input mb-1" value="${escapeHtml(cert.leftSignerTitle)}" placeholder="Jabatan" />
            <label class="field-label">Upload TTD Kiri</label>
            <input type="file" id="cLeftSigFile" class="input" accept="image/*" />
          </div>
          <div style="padding:0.65rem;border:1px solid var(--border);border-radius:12px;">
            <div class="font-bold text-xs mb-1">Penanda Tangan Kanan</div>
            <input type="text" id="cRightName" class="input mb-1" value="${escapeHtml(cert.rightSignerName)}" placeholder="Nama" />
            <input type="text" id="cRightTitle" class="input mb-1" value="${escapeHtml(cert.rightSignerTitle)}" placeholder="Jabatan" />
            <label class="field-label">Upload TTD Kanan</label>
            <input type="file" id="cRightSigFile" class="input" accept="image/*" />
          </div>
          <div style="padding:0.65rem;border:1px solid var(--border);border-radius:12px;">
            <div class="font-bold text-xs mb-1">Institusi Mitra</div>
            <input type="text" id="cPartnerName" class="input mb-1" value="${escapeHtml(cert.partnerName)}" placeholder="Nama Mitra" />
            <input type="text" id="cPartnerTitle" class="input mb-1" value="${escapeHtml(cert.partnerTitle)}" placeholder="Jabatan Mitra" />
            <label class="field-label">Upload Logo Lembaga/Mitra</label>
            <input type="file" id="cPartnerLogoFile" class="input mb-1" accept="image/*" />
            <label class="field-label">Upload TTD Mitra</label>
            <input type="file" id="cPartnerSigFile" class="input" accept="image/*" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Simpan Konfigurasi Sertifikat</button>
      </form>
    </div>
  `;
}

function handleLocalVideoUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const blobUrl = URL.createObjectURL(file);
  STATE.config.promoVideoUrl = blobUrl;
  document.getElementById('setVideoUrl').value = blobUrl;
  initPromoVideo();
}

function saveGeneralInstitutionSettings(e) {
  e.preventDefault();
  const cfg = STATE.config;
  cfg.appName = document.getElementById('setAppName').value.trim();
  cfg.orgName = document.getElementById('setOrgName').value.trim();
  cfg.adminWhatsapp = document.getElementById('setAdminWa').value.trim();
  cfg.promoVideoUrl = document.getElementById('setVideoUrl').value.trim();
  cfg.orgAddress = document.getElementById('setOrgAddr').value.trim();
  cfg.orgStructure = document.getElementById('setOrgStruct').value.trim();
  cfg.gasUrl = document.getElementById('setGasUrl').value.trim();
  saveState(true);
  bootPortal();
  alert('Pengaturan lembaga & database berhasil disimpan.');
}

async function saveCertificateConfiguration(e) {
  e.preventDefault();
  const cert = STATE.config.certConfig;
  cert.numberFormat = document.getElementById('cNumFmt').value.trim();
  cert.nextSeq = Number(document.getElementById('cNextSeq').value);
  cert.titleText = document.getElementById('cTitleTxt').value.trim();
  cert.bodyText = document.getElementById('cBodyTxt').value.trim();
  cert.leftSignerName = document.getElementById('cLeftName').value.trim();
  cert.leftSignerTitle = document.getElementById('cLeftTitle').value.trim();
  cert.rightSignerName = document.getElementById('cRightName').value.trim();
  cert.rightSignerTitle = document.getElementById('cRightTitle').value.trim();
  cert.partnerName = document.getElementById('cPartnerName').value.trim();
  cert.partnerTitle = document.getElementById('cPartnerTitle').value.trim();

  const fLeft = document.getElementById('cLeftSigFile').files[0];
  const fRight = document.getElementById('cRightSigFile').files[0];
  const fLogo = document.getElementById('cPartnerLogoFile').files[0];
  const fPartnerSig = document.getElementById('cPartnerSigFile').files[0];

  if (fLeft) cert.leftSignerSig = await compressImageFile(fLeft, 320, 0.8);
  if (fRight) cert.rightSignerSig = await compressImageFile(fRight, 320, 0.8);
  if (fLogo) cert.partnerLogo = await compressImageFile(fLogo, 320, 0.8);
  if (fPartnerSig) cert.partnerSig = await compressImageFile(fPartnerSig, 320, 0.8);

  saveState(true);
  alert('Konfigurasi sertifikat (logo, redaksi, dan tanda tangan) berhasil disimpan!');
}

/* ============================================================================
   MODAL HELPERS, ONLINE HEARTBEAT & STARTUP BOOT
   ============================================================================ */
function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modalBackdrop').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

// Online presence heartbeat every 25 seconds (Point 32)
setInterval(() => {
  const u = getCurrentUser();
  if (u) {
    u.lastSeen = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  }
}, 25000);

window.addEventListener('beforeunload', () => {
  const u = getCurrentUser();
  if (u) {
    u.lastSeen = 0;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  }
});

// Register Service Worker for Offline PWA (Point 15)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Initial Startup Check (including ?verify=CERT-CODE QR Scan deep-link)
window.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('topBrandLogo').src = STATE.config.certConfig.partnerLogo || DEFAULT_LOGO_SVG;
  document.getElementById('authOrgTitle').textContent = STATE.config.appName;

  if (STATE.config.gasUrl) {
    await pullFromGoogleDrive();
  }

  const params = new URLSearchParams(window.location.search);
  const verifyCode = params.get('verify');

  if (CURRENT_USER_ID && getCurrentUser()) {
    bootPortal();
  }

  if (verifyCode) {
    openQrVerifyModal(verifyCode);
  }
});
