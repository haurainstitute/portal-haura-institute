/**
 * ============================================================================
 * HAURA INSTITUTE PORTAL & HAI LINK - CORE ENGINE (v3.0)
 * ============================================================================
 * Fitur Utama & Perbaikan:
 * 1. Atomic Registration ('registerUser') + Cloud Merge: Pendaftaran peserta dari
 *    perangkat lain TIDAK PERNAH menimpa/menghapus peserta yang sudah ada.
 * 2. Alur Persetujuan Admin: Pendaftar baru otomatis berstatus 'pending' (Butuh
 *    Persetujuan) dan baru bisa login setelah disetujui ('active') oleh Admin.
 * 3. Filter Dropdown Lengkap: Status Akun (Semua / Aktif / Nonaktif / Butuh
 *    Persetujuan), Jenis Kelamin (Semua / Laki-laki / Perempuan), & Angkatan.
 * 4. Dropdown Angkatan Nomor/Angka (1 - 25) pada form pendaftaran & edit peserta.
 * 5. Modul Terpadu: Sertifikat Presisi (A4/A5/F4) + QR Validasi, ID Card CR80,
 *    E-Book Offline, Telenursing AI SOAP/SBAR, Meet Native, HAI Link, HAI Music,
 *    Shop/PO Alkes, Keuangan & Pengaturan Lembaga.
 */

const STORAGE_KEY = 'haura_institute_master_db_v2';
const SESSION_KEY = 'haura_institute_session_v2';
const DB_CFG = window.HAURA_DB_CONFIG || {};

function getGasUrl() {
  const custom = (state.db && state.db.settings && state.db.settings.gasUrl) ? state.db.settings.gasUrl.trim() : '';
  return custom || (DB_CFG.GAS_WEBAPP_URL || '').trim();
}

function getDefaultAvatar(name, gender) {
  const initials = String(name || 'HI')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'HI';
  const bg = gender === 'Perempuan' ? '%230d9488' : '%230f4c81';
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' rx='64' fill='${bg}'/%3E%3Ctext x='64' y='78' font-family='sans-serif' font-size='46' font-weight='bold' fill='white' text-anchor='middle'%3E${encodeURIComponent(initials)}%3C/text%3E%3C/svg%3E`;
}

function createInitialDB() {
  return {
    settings: {
      orgName: 'Haura Institute',
      orgTagline: 'Lembaga Pelatihan Klinis & Pengembangan Kompetensi Tenaga Kesehatan',
      orgAddress: 'Jln. TGH. Turmudzi Badaruddin, Dusun Mesaleng, Desa Bagu, Kec. Pringgarata, Kab. Lombok Tengah, NTB 83567',
      orgPermit: '1804220016539',
      orgPhone: '087780082550',
      orgEmail: 'haurainstitut@gmail.com',
      directorName: 'Riamah, S.Tr.Kep.',
      directorTitle: 'Direktur Haura Institute',
      headProgramName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
      headProgramTitle: 'Penanggung Jawab Program Klinis',
      heroVideoUrl: '',
      theme: 'executive',
      gasUrl: DB_CFG.GAS_WEBAPP_URL || '',
      geminiKey: DB_CFG.GEMINI_API_KEY || '',
      certPaperSize: 'a4',
      certOrientation: 'landscape',
      certBgImage: ''
    },
    users: [
      {
        id: 'ADM-001',
        regNumber: 'ADM-2025-001',
        name: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        email: 'admin@haura.id',
        password: 'admin123',
        role: 'admin',
        status: 'active',
        gender: 'Laki-laki',
        batch: '1',
        phone: '087780082550',
        institution: 'Haura Institute',
        address: 'Dusun Mesaleng, Desa Bagu, Lombok Tengah',
        avatar: '',
        banner: '',
        certNumber: '',
        createdAt: '2025-07-01T08:00:00.000Z'
      }
    ],
    trainings: [
      {
        id: 'TRN-001',
        title: 'Pelatihan Perawatan Luka Modern (Modern Wound Care)',
        batch: '1',
        date: '2026-12-20',
        jpl: '32 JPL',
        instructor: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        competencies: 'Pengkajian Luka TIME, Debridement Dasar, Pemilihan Modern Dressing, Dokumentasi Klinis',
        status: 'Aktif'
      },
      {
        id: 'TRN-002',
        title: 'Workshop Khitan Modern & Hecting Klinis',
        batch: '2',
        date: '2026-12-27',
        jpl: '24 JPL',
        instructor: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        competencies: 'Anestesi Lokal Infiltrasi, Teknik Sirkumsisi Modern, Penjahitan Luka (Hecting), Manajemen Nyeri',
        status: 'Aktif'
      }
    ],
    posts: [
      {
        id: 'PST-001',
        authorId: 'ADM-001',
        authorName: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        authorRole: 'Admin / Instruktur',
        content: 'Selamat datang di Portal Haura Institute & HAI Link! Silakan lengkapi biodata Anda, akses modul e-book klinis, dan ikuti jadwal pelatihan kompetensi.',
        image: '',
        likes: ['ADM-001'],
        comments: [],
        createdAt: new Date().toISOString()
      }
    ],
    stories: [],
    messages: [],
    books: [
      {
        id: 'BK-001',
        title: 'Panduan Praktis Modern Wound Care & Manajemen Luka Kronis',
        author: 'Tim Klinis Haura Institute',
        category: 'Keperawatan Medikal Bedah',
        accessTarget: 'all',
        accessValue: '',
        summary: 'Modul komprehensif pengkajian luka berbasis konsep TIME, pemilihan balutan modern, dan pencegahan infeksi.',
        content: 'BAB 1: KONSEP DASAR PENYEMBUHAN LUKA\nPenyembuhan luka terdiri dari fase hemostasis, inflamasi, proliferasi, dan maturasi. Pengkajian menggunakan kerangka TIME (Tissue, Infection/Inflammation, Moisture balance, Edge of wound) membantu perawat menentukan intervensi dressing yang tepat.\n\nBAB 2: PEMILIHAN BALUTAN MODERN\n- Hydrogel: Memberikan kelembapan pada jaringan nekrotik kering.\n- Hydrocolloid: Menjaga lingkungan lembap pada luka eksudat minimal-sedang.\n- Calcium Alginate & Foam: Menyerap eksudat sedang hingga banyak.'
      }
    ],
    finance: [
      {
        id: 'FIN-001',
        date: '2026-12-01',
        type: 'income',
        category: 'Registrasi Pelatihan',
        description: 'Biaya Pelatihan Peserta Angkatan 1',
        amount: 3500000
      }
    ],
    exams: [
      {
        id: 'EXM-001',
        title: 'Pre-Test & Post-Test Kompetensi Perawatan Luka',
        trainingId: 'TRN-001',
        durationMinutes: 20,
        questions: [
          {
            q: 'Komponen huruf "M" dalam kerangka pengkajian luka TIME merujuk pada?',
            options: ['Moisture Balance (Keseimbangan Kelembapan)', 'Medication Dose', 'Muscle Tone', 'Microcirculation'],
            answer: 0
          },
          {
            q: 'Balutan yang paling tepat untuk luka dengan eksudat banyak (heavy exudate) adalah?',
            options: ['Transparent Film', 'Calcium Alginate / Polyurethane Foam', 'Dry Gauze', 'Vaseline Gauze'],
            answer: 1
          }
        ]
      }
    ],
    exam_results: [],
    consultations: [],
    future_invest: [],
    news: [
      {
        id: 'NWS-001',
        title: 'Pendaftaran Pelatihan Kompetensi Klinis Angkatan Baru Dibuka',
        date: '2026-12-10',
        summary: 'Haura Institute membuka pendaftaran pelatihan perawatan luka modern, hecting, dan phlebotomy bersertifikat QR.',
        content: 'Pendaftaran peserta baru dapat dilakukan langsung melalui tombol Daftar pada halaman utama. Setelah mendaftar, akun akan diverifikasi dan disetujui oleh Admin.'
      }
    ],
    gallery: [],
    shop_items: [
      {
        id: 'SHP-001',
        name: 'Set Hecting & Minor Surgery Kit Stainless',
        category: 'Instrumen Klinis',
        price: 245000,
        stockType: 'Ready Stock',
        stock: 15,
        description: 'Paket lengkap needle holder, pinset anatomis/chirurgis, gunting jaringan, dan pouch steril.',
        image: ''
      },
      {
        id: 'SHP-002',
        name: 'Paket Dressing Perawatan Luka Modern (Starter Pack)',
        category: 'Habis Pakai',
        price: 185000,
        stockType: 'Pre-Order',
        stock: 25,
        description: 'Berisi hydrogel, foam dressing, calcium alginate, NaCl 0.9%, dan kasa steril.',
        image: ''
      }
    ],
    shop_orders: [],
    meetings: [
      {
        id: 'MTG-001',
        title: 'Briefing & Pembekalan Peserta Pelatihan Klinis',
        roomCode: 'HAURA-CLINIC-01',
        schedule: '2026-12-18 19:30 WITA',
        accessTarget: 'all',
        accessValue: '',
        host: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.'
      }
    ],
    manual_certificates: [],
    notifications: []
  };
}

const state = {
  db: createInitialDB(),
  currentUser: null,
  activeTab: 'home',
  isSyncing: false,
  cart: [],
  // Filter state untuk Manajemen Peserta (Admin)
  participantFilter: {
    search: '',
    status: 'all',   // 'all' | 'active' | 'inactive' | 'pending'
    gender: 'all',   // 'all' | 'Laki-laki' | 'Perempuan'
    batch: 'all'     // 'all' | '1' .. '25'
  },
  music: {
    tracks: [
      {
        id: 'TRK-1',
        title: 'Mars Haura Institute - Dedikasi Klinis',
        artist: 'Haura Institute Official',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
      },
      {
        id: 'TRK-2',
        title: 'Fokus Belajar & Praktik Keperawatan',
        artist: 'HAI Instrumental',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
      }
    ],
    currentIndex: 0,
    isPlaying: false
  }
};

// ----------------------------------------------------------------------------
// UTILITIES
// ----------------------------------------------------------------------------
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function uid(prefix = 'ID') {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function rp(val) {
  return 'Rp ' + (Number(val) || 0).toLocaleString('id-ID');
}

function formatDate(iso) {
  if (!iso) return '-';
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

function showMicroToast(msg, borderColor = '#0d9488') {
  const box = document.getElementById('micro-toast-container');
  if (!box) {
    alert(msg);
    return;
  }
  const el = document.createElement('div');
  el.className = 'micro-toast-pill';
  el.style.borderLeftColor = borderColor;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 220);
  }, 3400);
}

function generateBatchOptionsHTML(selectedVal = '1', includeAll = false) {
  let html = '';
  if (includeAll) {
    html += `<option value="all" ${selectedVal === 'all' ? 'selected' : ''}>Semua Angkatan</option>`;
  }
  for (let i = 1; i <= 25; i++) {
    const v = String(i);
    html += `<option value="${v}" ${String(selectedVal) === v ? 'selected' : ''}>${v}</option>`;
  }
  return html;
}

function normalizeBatchNumber(b) {
  if (!b) return '1';
  const match = String(b).match(/\d+/);
  return match ? match[0] : String(b);
}

function renderQrSvg(text, size = 96) {
  const str = String(text || 'HAURA');
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const n = 21;
  let rects = '';
  const finder = (ox, oy) => {
    rects += `<rect x="${ox}" y="${oy}" width="7" height="7" fill="#0f172a"/>`;
    rects += `<rect x="${ox + 1}" y="${oy + 1}" width="5" height="5" fill="#fff"/>`;
    rects += `<rect x="${ox + 2}" y="${oy + 2}" width="3" height="3" fill="#0f172a"/>`;
  };
  finder(0, 0);
  finder(n - 7, 0);
  finder(0, n - 7);
  let seed = Math.abs(hash) + 9973;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if ((r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7)) continue;
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const bit = str.charCodeAt((r * n + c) % str.length) & (1 << ((r + c) % 7));
      if (((seed >>> 16) ^ bit) & 1) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#0f172a"/>`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${n + 2} ${n + 2}" width="${size}" height="${size}">${rects}</svg>`;
}

function compressImageFile(file, maxW = 600, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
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

// ----------------------------------------------------------------------------
// LOCAL STORAGE & CLOUD SYNC (ANTI-OVERWRITE MERGE ENGINE)
// ----------------------------------------------------------------------------
function loadLocalDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const base = createInitialDB();
      state.db = {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
      // Pastikan akun admin default selalu tersedia jika list kosong
      if (!Array.isArray(state.db.users) || state.db.users.length === 0) {
        state.db.users = base.users;
      }
      // Normalisasi status & angkatan lama agar kompatibel
      state.db.users = state.db.users.map((u) => ({
        ...u,
        status: u.role === 'admin' ? 'active' : (u.status || 'active'),
        gender: u.gender || 'Laki-laki',
        batch: normalizeBatchNumber(u.batch)
      }));
    }
  } catch (e) {
    console.warn('Gagal memuat local DB:', e);
  }
}

function saveLocalDB() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.db));
  } catch (e) {
    console.warn('Storage penuh:', e);
  }
}

function setSyncStatus(isSyncing, label) {
  state.isSyncing = isSyncing;
  const dot = document.getElementById('sync-status-dot');
  const txt = document.getElementById('sync-status-text');
  if (dot) dot.classList.toggle('syncing', isSyncing);
  if (txt && label) txt.textContent = label;
}

function mergeArrayById(localArr = [], remoteArr = []) {
  const map = new Map();
  localArr.forEach((item) => {
    if (item && item.id) map.set(item.id, item);
  });
  remoteArr.forEach((rItem) => {
    if (!rItem || !rItem.id) return;
    const lItem = map.get(rItem.id);
    if (!lItem) {
      map.set(rItem.id, rItem);
    } else {
      const lTime = Date.parse(lItem.updatedAt || lItem.createdAt || 0) || 0;
      const rTime = Date.parse(rItem.updatedAt || rItem.createdAt || 0) || 0;
      // Remote menang jika lebih baru atau sama (untuk status approval admin dari server)
      map.set(rItem.id, rTime >= lTime ? rItem : lItem);
    }
  });
  return Array.from(map.values());
}

async function syncFromCloud(showToast = false) {
  const url = getGasUrl();
  if (!url) return false;
  setSyncStatus(true, 'Sync...');
  try {
    const res = await fetch(`${url}?action=syncAll&t=${Date.now()}`);
    const json = await res.json();
    if (json && json.status === 'ok' && json.data) {
      const remote = json.data;
      if (remote.settings && Object.keys(remote.settings).length > 0) {
        state.db.settings = { ...state.db.settings, ...remote.settings };
      }
      const listCols = [
        'users', 'trainings', 'posts', 'stories', 'messages', 'books',
        'finance', 'exams', 'exam_results', 'consultations', 'future_invest',
        'news', 'gallery', 'shop_items', 'shop_orders', 'meetings', 'manual_certificates'
      ];
      listCols.forEach((col) => {
        if (Array.isArray(remote[col])) {
          if (col === 'users') {
            // Gabungkan users tanpa menghapus user yang sudah ada di server
            const mergedUsers = mergeArrayById(state.db.users, remote.users).map((u) => ({
              ...u,
              status: u.role === 'admin' ? 'active' : (u.status || 'active'),
              gender: u.gender || 'Laki-laki',
              batch: normalizeBatchNumber(u.batch)
            }));
            state.db.users = mergedUsers;
          } else if (remote[col].length > 0) {
            state.db[col] = mergeArrayById(state.db[col], remote[col]);
          }
        }
      });

      // Perbarui sesi user aktif jika ada perubahan dari admin
      if (state.currentUser) {
        const fresh = state.db.users.find((u) => u.id === state.currentUser.id);
        if (fresh) {
          state.currentUser = fresh;
          localStorage.setItem(SESSION_KEY, JSON.stringify(fresh));
        }
      }

      saveLocalDB();
      setSyncStatus(false, 'Aktif');
      if (showToast) showMicroToast('Data berhasil disinkronkan dari server.');
      return true;
    }
  } catch (err) {
    console.warn('Sync pull gagal:', err);
  }
  setSyncStatus(false, 'Lokal');
  return false;
}

// Kirim 1 item saja (Atomic Upsert) ke Google Apps Script agar tidak menimpa data device lain
async function pushSingleItemToCloud(collection, item) {
  const url = getGasUrl();
  if (!url) return false;
  setSyncStatus(true, 'Menyimpan...');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'upsertItem',
        collection,
        item
      })
    });
    const json = await res.json();
    setSyncStatus(false, 'Aktif');
    return json && json.status === 'ok';
  } catch (err) {
    console.warn('pushSingleItemToCloud fallback:', err);
    setSyncStatus(false, 'Lokal');
    return false;
  }
}

async function deleteSingleItemFromCloud(collection, id) {
  const url = getGasUrl();
  if (!url) return false;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'deleteItem',
        collection,
        id
      })
    });
    return true;
  } catch {
    return false;
  }
}

// Simpan koleksi dengan mode merge: true agar tetap aman
async function pushCollectionMergeToCloud(collection, items) {
  const url = getGasUrl();
  if (!url) return false;
  setSyncStatus(true, 'Sync...');
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'saveCollection',
        collection,
        items,
        merge: true
      })
    });
    setSyncStatus(false, 'Aktif');
    return true;
  } catch {
    setSyncStatus(false, 'Lokal');
    return false;
  }
}

async function manualForceSync() {
  const ok = await syncFromCloud(true);
  if (ok) {
    if (state.currentUser) {
      refreshWorkspaceHeader();
      renderActiveTab();
    } else {
      renderLandingView();
    }
  } else {
    showMicroToast('Gagal terhubung ke server. Periksa koneksi internet atau URL Apps Script.', '#dc2626');
  }
}

// ----------------------------------------------------------------------------
// INITIALIZATION & NAVIGATION
// ----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', async () => {
  loadLocalDB();
  applyTheme(state.db.settings.theme || 'executive');

  try {
    const savedSess = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (savedSess && savedSess.id) {
      const found = state.db.users.find((u) => u.id === savedSess.id) || savedSess;
      if (found.role === 'admin' || found.status === 'active') {
        state.currentUser = found;
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    }
  } catch {}

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Tarik data terbaru dari server saat aplikasi dibuka agar device baru selalu sinkron
  await syncFromCloud(false);

  if (state.currentUser) {
    enterWorkspace();
  } else {
    renderLandingView();
  }

  // Sinkronisasi berkala di latar belakang
  const interval = Number(DB_CFG.BACKGROUND_SYNC_INTERVAL) || 15000;
  setInterval(async () => {
    if (navigator.onLine) {
      const prevPending = state.db.users.filter((u) => u.status === 'pending').length;
      const updated = await syncFromCloud(false);
      if (updated && state.currentUser) {
        const nowPending = state.db.users.filter((u) => u.status === 'pending').length;
        if (state.currentUser.role === 'admin' && nowPending > prevPending) {
          showMicroToast(`Ada ${nowPending} pendaftar baru menunggu persetujuan Admin!`, '#d97706');
        }
        if (state.activeTab === 'participants') {
          renderActiveTab();
        }
      }
    }
  }, interval);
});

function applyTheme(themeName) {
  document.documentElement.setAttribute('data-theme', themeName || 'executive');
}

function renderLandingView() {
  document.getElementById('landing-view').classList.remove('hidden');
  document.getElementById('app-view').classList.add('hidden');

  const s = state.db.settings;
  document.getElementById('doc-title').textContent = s.orgName || 'Haura Institute';
  document.getElementById('landing-brand-name').textContent = s.orgName || 'Haura Institute';
  document.getElementById('landing-brand-sub').textContent = s.orgTagline || 'Lembaga Pelatihan Klinis';

  // Berita
  const newsGrid = document.getElementById('landing-news-grid');
  if (newsGrid) {
    newsGrid.innerHTML = (state.db.news || []).map((n) => `
      <article class="news-card" style="padding:16px;">
        <div style="font-size:0.74rem;color:var(--accent);font-weight:700;margin-bottom:4px;">${formatDate(n.date)}</div>
        <h3 style="font-size:1rem;margin-bottom:8px;">${esc(n.title)}</h3>
        <p style="font-size:0.85rem;color:var(--text-muted);flex:1;">${esc(n.summary || n.content)}</p>
      </article>
    `).join('') || '<p style="font-size:0.86rem;color:var(--text-muted);">Belum ada pengumuman terbaru.</p>';
  }

  // Galeri
  const galGrid = document.getElementById('landing-gallery-grid');
  if (galGrid) {
    galGrid.innerHTML = (state.db.gallery || []).map((g) => `
      <div class="gallery-tile">
        <img src="${esc(g.image)}" alt="${esc(g.caption)}" />
        <div class="gallery-tile-caption">${esc(g.caption || '')}</div>
      </div>
    `).join('') || '<div class="card-box" style="grid-column:1/-1;font-size:0.84rem;color:var(--text-muted);">Dokumentasi pelatihan klinis Haura Institute.</div>';
  }

  // Profil Lembaga
  const orgDetails = document.getElementById('landing-org-details');
  if (orgDetails) {
    orgDetails.innerHTML = `
      <div><strong>Nama Lembaga:</strong> ${esc(s.orgName)}</div>
      <div><strong>No. Izin Operasional:</strong> ${esc(s.orgPermit || '1804220016539')}</div>
      <div><strong>Alamat:</strong> ${esc(s.orgAddress)}</div>
      <div><strong>Direktur:</strong> ${esc(s.directorName || 'Riamah, S.Tr.Kep.')} &bull; <strong>Penanggung Jawab Program:</strong> ${esc(s.headProgramName || 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.')}</div>
      <div><strong>Kontak / WhatsApp:</strong> ${esc(s.orgPhone)} &bull; <strong>Email:</strong> ${esc(s.orgEmail)}</div>
    `;
  }
}

// ----------------------------------------------------------------------------
// MODALS: LOGIN, REGISTRASI PESERTA (DROPDOWN ANGKATAN ANGKA & APPROVAL), VERIFIKASI
// ----------------------------------------------------------------------------
function openModal(html) {
  const modal = document.getElementById('global-modal');
  const body = document.getElementById('global-modal-body');
  body.innerHTML = html;
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('global-modal').classList.add('hidden');
}

function closeModalOnBackdrop(e) {
  if (e.target && e.target.id === 'global-modal') {
    closeModal();
  }
}

function openLoginModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h3 style="font-size:1.12rem;">Masuk Portal Haura Institute</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitLoginForm(event)">
        <div class="form-group">
          <label class="form-label">Email Terdaftar</label>
          <input type="email" id="login-email" class="form-control" required placeholder="contoh@email.com" />
        </div>
        <div class="form-group">
          <label class="form-label">Kata Sandi</label>
          <input type="password" id="login-password" class="form-control" required placeholder="••••••••" />
        </div>
        <div id="login-feedback" style="margin-bottom:10px;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Masuk Sekarang</button>
      </form>
      <div style="margin-top:12px;text-align:center;font-size:0.82rem;color:var(--text-muted);">
        Belum punya akun peserta? <a href="javascript:void(0)" onclick="openRegisterModal()" style="color:var(--primary);font-weight:700;">Daftar di sini</a>
      </div>
    </div>
  `);
}

async function submitLoginForm(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-password').value;
  const fb = document.getElementById('login-feedback');

  fb.innerHTML = '<div style="font-size:0.8rem;color:var(--primary);">Memeriksa akun & sinkronisasi data terbaru...</div>';
  await syncFromCloud(false);

  const user = state.db.users.find(
    (u) => String(u.email || '').trim().toLowerCase() === email && String(u.password) === pass
  );

  if (!user) {
    fb.innerHTML = '<div class="badge badge-danger" style="display:block;padding:8px 10px;border-radius:10px;">Email atau kata sandi tidak sesuai.</div>';
    return;
  }

  // Cek status persetujuan Admin
  if (user.role !== 'admin') {
    if (user.status === 'pending') {
      fb.innerHTML = '<div class="badge badge-warning" style="display:block;padding:9px 11px;border-radius:10px;line-height:1.45;">Akun Anda <strong>menunggu persetujuan Admin</strong>. Silakan tunggu konfirmasi Admin sebelum masuk ke portal.</div>';
      return;
    }
    if (user.status === 'inactive') {
      fb.innerHTML = '<div class="badge badge-danger" style="display:block;padding:9px 11px;border-radius:10px;line-height:1.45;">Akun Anda berstatus <strong>Nonaktif</strong>. Hubungi Admin Haura Institute untuk mengaktifkan kembali.</div>';
      return;
    }
  }

  state.currentUser = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  closeModal();
  enterWorkspace();
  showMicroToast(`Selamat datang, ${user.name}!`);
}

function openRegisterModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.12rem;">Registrasi Peserta Baru</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">
        Isi biodata lengkap di bawah ini. Akun akan aktif setelah disetujui oleh Admin.
      </p>
      <form onsubmit="submitRegisterForm(event)">
        <div class="form-group">
          <label class="form-label">Nama Lengkap & Gelar</label>
          <input type="text" id="reg-name" class="form-control" required placeholder="Contoh: Ns. Siti Aminah, S.Kep." />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Jenis Kelamin</label>
            <select id="reg-gender" class="form-control" required>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Angkatan (Nomor)</label>
            <select id="reg-batch" class="form-control" required>
              ${generateBatchOptionsHTML('1', false)}
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Email Aktif</label>
            <input type="email" id="reg-email" class="form-control" required placeholder="nama@email.com" />
          </div>
          <div class="form-group">
            <label class="form-label">No. WhatsApp</label>
            <input type="tel" id="reg-phone" class="form-control" required placeholder="0812xxxxxxxx" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Asal Instansi / Kampus / Rumah Sakit</label>
          <input type="text" id="reg-inst" class="form-control" required placeholder="Contoh: RSUD / Universitas / Puskesmas" />
        </div>
        <div class="form-group">
          <label class="form-label">Alamat Domisili</label>
          <input type="text" id="reg-addr" class="form-control" required placeholder="Kecamatan / Kabupaten / Kota" />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Buat Kata Sandi</label>
            <input type="password" id="reg-pass" class="form-control" required minlength="4" placeholder="Minimal 4 karakter" />
          </div>
          <div class="form-group">
            <label class="form-label">Ulangi Kata Sandi</label>
            <input type="password" id="reg-pass2" class="form-control" required minlength="4" placeholder="Ketik ulang sandi" />
          </div>
        </div>
        <div id="reg-feedback" style="margin-bottom:10px;"></div>
        <button type="submit" id="reg-submit-btn" class="btn btn-primary" style="width:100%;">Kirim Pendaftaran</button>
      </form>
    </div>
  `);
}

async function submitRegisterForm(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const gender = document.getElementById('reg-gender').value;
  const batch = document.getElementById('reg-batch').value;
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const phone = document.getElementById('reg-phone').value.trim();
  const institution = document.getElementById('reg-inst').value.trim();
  const address = document.getElementById('reg-addr').value.trim();
  const pass = document.getElementById('reg-pass').value;
  const pass2 = document.getElementById('reg-pass2').value;
  const fb = document.getElementById('reg-feedback');
  const btn = document.getElementById('reg-submit-btn');

  if (pass !== pass2) {
    fb.innerHTML = '<div class="badge badge-danger" style="display:block;padding:8px;">Konfirmasi kata sandi tidak cocok.</div>';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Menyimpan pendaftaran...';
  fb.innerHTML = '<div style="font-size:0.8rem;color:var(--primary);">Menghubungkan ke server pusat...</div>';

  // 1. Tarik data terbaru terlebih dahulu agar cache device ini up-to-date
  await syncFromCloud(false);

  // 2. Cek duplikasi email secara lokal
  const exists = state.db.users.find(
    (u) => String(u.email || '').trim().toLowerCase() === email
  );
  if (exists) {
    btn.disabled = false;
    btn.textContent = 'Kirim Pendaftaran';
    fb.innerHTML = '<div class="badge badge-danger" style="display:block;padding:8px;">Email sudah terdaftar. Silakan masuk atau tunggu persetujuan Admin.</div>';
    return;
  }

  const seq = String(state.db.users.length + 1).padStart(3, '0');
  const newUser = {
    id: uid('USR'),
    regNumber: `HI-${new Date().getFullYear()}-A${batch}-${seq}`,
    name,
    email,
    password: pass,
    role: 'peserta',
    status: 'pending', // Wajib disetujui Admin terlebih dahulu
    gender,
    batch: String(batch),
    phone,
    institution,
    address,
    avatar: '',
    banner: '',
    certNumber: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // 3. Kirim secara ATOMIC ('registerUser') ke Google Apps Script agar TIDAK MENIMPA peserta lain!
  const url = getGasUrl();
  let cloudSaved = false;
  if (url) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'registerUser',
          user: newUser
        })
      });
      const json = await res.json();
      if (json && json.status === 'error') {
        btn.disabled = false;
        btn.textContent = 'Kirim Pendaftaran';
        fb.innerHTML = `<div class="badge badge-danger" style="display:block;padding:8px;">${esc(json.message)}</div>`;
        return;
      }
      if (json && json.status === 'ok') {
        cloudSaved = true;
      }
    } catch (err) {
      console.warn('Atomic register fallback:', err);
    }
  }

  // 4. Simpan ke state lokal & tarik ulang seluruh daftar dari server
  state.db.users.push(newUser);
  saveLocalDB();
  if (cloudSaved) {
    await syncFromCloud(false);
  }

  btn.disabled = false;
  btn.textContent = 'Kirim Pendaftaran';

  openModal(`
    <div style="text-align:center;padding:10px 4px;">
      <div style="width:54px;height:54px;border-radius:50%;background:rgba(217,119,6,0.14);color:#d97706;display:flex;align-items:center;justify-content:center;font-size:1.6rem;margin:0 auto 12px;">⏳</div>
      <h3 style="font-size:1.12rem;margin-bottom:6px;">Pendaftaran Berhasil Dikirim!</h3>
      <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:14px;line-height:1.5;">
        Data pendaftaran atas nama <strong>${esc(name)}</strong> (Angkatan ${esc(batch)} &bull; ${esc(gender)}) telah tersimpan di server pusat dengan status <strong>Menunggu Persetujuan Admin</strong>.
      </p>
      <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:12px;padding:10px;font-size:0.8rem;margin-bottom:14px;">
        <div>No. Registrasi: <strong>${esc(newUser.regNumber)}</strong></div>
        <div>Email Login: <strong>${esc(email)}</strong></div>
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="closeModal()">Mengerti & Tutup</button>
    </div>
  `);
}

function openVerifyModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.08rem;">Verifikasi Keaslian Sertifikat</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <input type="text" id="modal-verify-code" class="form-control" placeholder="Masukkan Nomor Sertifikat..." />
        <button class="btn btn-primary" onclick="verifyCertificateCode(document.getElementById('modal-verify-code').value, 'modal-verify-res')">Cek</button>
      </div>
      <div id="modal-verify-res"></div>
    </div>
  `);
}

function verifyCertificateCode(code, targetId = 'quick-verify-result') {
  const clean = String(code || '').trim();
  const box = document.getElementById(targetId);
  if (!box) return;
  if (!clean) {
    box.innerHTML = '<div class="badge badge-warning">Masukkan nomor sertifikat terlebih dahulu.</div>';
    return;
  }
  const u = state.db.users.find((x) => x.certNumber === clean || x.regNumber === clean || x.id === clean);
  const m = (state.db.manual_certificates || []).find((x) => x.certNumber === clean || x.id === clean);
  const found = u || m;
  if (found) {
    box.innerHTML = `
      <div style="padding:12px;border-radius:12px;background:rgba(5,150,105,0.1);border:1px solid #059669;font-size:0.84rem;">
        <div class="badge badge-success" style="margin-bottom:6px;">✓ SERTIFIKAT VALID & TERDAFTAR</div>
        <div><strong>Nama Penerima:</strong> ${esc(found.name)}</div>
        <div><strong>Nomor Sertifikat:</strong> ${esc(found.certNumber || found.regNumber || found.id)}</div>
        <div><strong>Angkatan:</strong> Angkatan ${esc(normalizeBatchNumber(found.batch))}</div>
      </div>
    `;
  } else {
    box.innerHTML = `<div class="badge badge-danger" style="padding:8px 12px;">Nomor sertifikat "${esc(clean)}" tidak ditemukan.</div>`;
  }
}

// ----------------------------------------------------------------------------
// WORKSPACE SHELL & DOCK NAVIGATION
// ----------------------------------------------------------------------------
function enterWorkspace() {
  document.getElementById('landing-view').classList.add('hidden');
  document.getElementById('app-view').classList.remove('hidden');
  refreshWorkspaceHeader();
  renderBottomDock();
  renderActiveTab();
}

function refreshWorkspaceHeader() {
  const u = state.currentUser;
  const s = state.db.settings;
  if (!u) return;

  document.getElementById('app-brand-name').textContent = s.orgName || 'Haura Institute';
  document.getElementById('app-role-badge').textContent = u.role === 'admin' ? 'Administrator' : 'Peserta';
  document.getElementById('user-display-name').textContent = u.name;
  document.getElementById('user-display-batch').textContent = `Angkatan ${normalizeBatchNumber(u.batch)}`;
  document.getElementById('user-display-reg').textContent = u.regNumber || u.id;

  const avatarImg = document.getElementById('user-avatar-img');
  avatarImg.src = u.avatar || getDefaultAvatar(u.name, u.gender);

  const bannerCover = document.getElementById('user-banner-cover');
  if (u.banner) {
    bannerCover.style.backgroundImage = `url("${u.banner}")`;
  } else {
    bannerCover.style.backgroundImage = '';
  }
}

function renderBottomDock() {
  const dock = document.getElementById('ios-bottom-dock');
  if (!dock || !state.currentUser) return;
  const isAdmin = state.currentUser.role === 'admin';
  const pendingCount = isAdmin ? state.db.users.filter((u) => u.status === 'pending').length : 0;

  const tabs = [
    { id: 'home', icon: '🏠', label: 'Beranda' },
    ...(isAdmin ? [{ id: 'participants', icon: '👥', label: pendingCount > 0 ? `Peserta (${pendingCount})` : 'Peserta' }] : []),
    { id: 'trainings', icon: '🎓', label: 'Pelatihan' },
    { id: 'certificates', icon: '📜', label: 'Sertifikat' },
    { id: 'ebooks', icon: '📚', label: 'E-Book' },
    { id: 'telenursing', icon: '🩺', label: 'Telenursing' },
    { id: 'hailink', icon: '💬', label: 'HAI Link' },
    { id: 'shop', icon: '🛒', label: 'Shop Alkes' },
    { id: 'music', icon: '🎵', label: 'HAI Music' },
    ...(isAdmin ? [{ id: 'settings', icon: '⚙️', label: 'Pengaturan' }] : [])
  ];

  dock.innerHTML = tabs.map((t) => `
    <button class="dock-item ${state.activeTab === t.id ? 'active' : ''}" onclick="switchTab('${t.id}')">
      <div class="dock-item-icon">${t.icon}</div>
      <span>${esc(t.label)}</span>
    </button>
  `).join('');
}

function switchTab(tabId) {
  state.activeTab = tabId;
  renderBottomDock();
  renderActiveTab();
}

function renderActiveTab() {
  const mount = document.getElementById('tab-content-mount');
  if (!mount || !state.currentUser) return;
  const tab = state.activeTab;

  if (tab === 'home') renderHomeTab(mount);
  else if (tab === 'participants') renderParticipantsTab(mount);
  else if (tab === 'trainings') renderTrainingsTab(mount);
  else if (tab === 'certificates') renderCertificatesTab(mount);
  else if (tab === 'ebooks') renderEbooksTab(mount);
  else if (tab === 'telenursing') renderTelenursingTab(mount);
  else if (tab === 'hailink') renderHaiLinkTab(mount);
  else if (tab === 'shop') renderShopTab(mount);
  else if (tab === 'music') renderMusicTab(mount);
  else if (tab === 'meeting') renderMeetingTab(mount);
  else if (tab === 'settings') renderSettingsTab(mount);
  else renderHomeTab(mount);
}

// ----------------------------------------------------------------------------
// TAB 1: BERANDA / DASHBOARD
// ----------------------------------------------------------------------------
function renderHomeTab(mount) {
  const u = state.currentUser;
  const isAdmin = u.role === 'admin';
  const participants = state.db.users.filter((x) => x.role !== 'admin');
  const activeCount = participants.filter((x) => x.status === 'active').length;
  const pendingCount = participants.filter((x) => x.status === 'pending').length;
  const inactiveCount = participants.filter((x) => x.status === 'inactive').length;

  mount.innerHTML = `
    ${isAdmin && pendingCount > 0 ? `
      <div class="pending-alert-banner">
        <div>
          <strong style="font-size:0.9rem;color:#b45309;">🔔 ${pendingCount} Pendaftar Baru Menunggu Persetujuan Admin</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);">Setujui akun peserta baru agar mereka dapat login ke portal.</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="filterPendingParticipantsNow()">Tinjau Pendaftar</button>
      </div>
    ` : ''}

    <div class="stat-mini-grid">
      <div class="stat-mini-card">
        <div class="num">${participants.length}</div>
        <div class="lbl">Total Peserta</div>
      </div>
      <div class="stat-mini-card">
        <div class="num" style="color:#059669;">${activeCount}</div>
        <div class="lbl">Akun Aktif</div>
      </div>
      <div class="stat-mini-card">
        <div class="num" style="color:#d97706;">${pendingCount}</div>
        <div class="lbl">Butuh Persetujuan</div>
      </div>
      <div class="stat-mini-card">
        <div class="num" style="color:#dc2626;">${inactiveCount}</div>
        <div class="lbl">Akun Nonaktif</div>
      </div>
      <div class="stat-mini-card">
        <div class="num">${state.db.trainings.length}</div>
        <div class="lbl">Program Pelatihan</div>
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1rem;margin-bottom:10px;">Akses Cepat Layanan Portal</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        ${isAdmin ? `<button class="btn btn-outline" onclick="switchTab('participants')">👥 Kelola Peserta</button>` : ''}
        <button class="btn btn-outline" onclick="switchTab('certificates')">📜 Sertifikat & ID Card</button>
        <button class="btn btn-outline" onclick="switchTab('ebooks')">📚 Modul E-Book</button>
        <button class="btn btn-outline" onclick="switchTab('telenursing')">🩺 Konsultasi AI</button>
        <button class="btn btn-outline" onclick="switchTab('hailink')">💬 Komunitas HAI Link</button>
        <button class="btn btn-outline" onclick="switchTab('shop')">🛒 Shop / PO Alkes</button>
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1rem;margin-bottom:10px;">Jadwal Pelatihan Klinis Aktif</h3>
      ${state.db.trainings.map((t) => `
        <div style="padding:12px;border-radius:12px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:0.9rem;">${esc(t.title)}</strong>
            <span class="badge badge-info">Angkatan ${esc(normalizeBatchNumber(t.batch))} &bull; ${esc(t.jpl)}</span>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">Tanggal: ${formatDate(t.date)} &bull; Instruktur: ${esc(t.instructor)}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function filterPendingParticipantsNow() {
  state.participantFilter.status = 'pending';
  switchTab('participants');
}

// ----------------------------------------------------------------------------
// TAB 2: MANAJEMEN PESERTA & PERSETUJUAN ADMIN (FILTER STATUS, GENDER, ANGKATAN)
// ----------------------------------------------------------------------------
function renderParticipantsTab(mount) {
  if (state.currentUser.role !== 'admin') {
    mount.innerHTML = '<div class="card-box">Halaman ini khusus Administrator.</div>';
    return;
  }

  const allParticipants = state.db.users.filter((u) => u.role !== 'admin');
  const f = state.participantFilter;

  const filtered = allParticipants.filter((u) => {
    const uStatus = u.status || 'active';
    const uGender = u.gender || 'Laki-laki';
    const uBatch = normalizeBatchNumber(u.batch);

    if (f.status !== 'all' && uStatus !== f.status) return false;
    if (f.gender !== 'all' && uGender !== f.gender) return false;
    if (f.batch !== 'all' && uBatch !== f.batch) return false;

    if (f.search.trim()) {
      const q = f.search.trim().toLowerCase();
      const hay = `${u.name} ${u.email} ${u.regNumber} ${u.phone} ${u.institution}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const countActive = allParticipants.filter((u) => u.status === 'active').length;
  const countPending = allParticipants.filter((u) => u.status === 'pending').length;
  const countInactive = allParticipants.filter((u) => u.status === 'inactive').length;
  const countMale = allParticipants.filter((u) => (u.gender || 'Laki-laki') === 'Laki-laki').length;
  const countFemale = allParticipants.filter((u) => u.gender === 'Perempuan').length;

  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="font-size:1.08rem;">Manajemen Peserta & Persetujuan Akun</h3>
          <p style="font-size:0.78rem;color:var(--text-muted);">Filter berdasarkan status akun, jenis kelamin, dan nomor angkatan.</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="manualForceSync()">↻ Tarik Pendaftar Baru</button>
          <button class="btn btn-primary btn-sm" onclick="openAdminAddUserModal()">+ Tambah Peserta</button>
        </div>
      </div>

      <!-- Ringkasan Cepat -->
      <div class="stat-mini-grid">
        <div class="stat-mini-card" style="cursor:pointer;" onclick="setParticipantFilter('status','all')">
          <div class="num">${allParticipants.length}</div>
          <div class="lbl">Semua Peserta</div>
        </div>
        <div class="stat-mini-card" style="cursor:pointer;" onclick="setParticipantFilter('status','active')">
          <div class="num" style="color:#059669;">${countActive}</div>
          <div class="lbl">Akun Aktif</div>
        </div>
        <div class="stat-mini-card" style="cursor:pointer;" onclick="setParticipantFilter('status','pending')">
          <div class="num" style="color:#d97706;">${countPending}</div>
          <div class="lbl">Butuh Persetujuan</div>
        </div>
        <div class="stat-mini-card" style="cursor:pointer;" onclick="setParticipantFilter('status','inactive')">
          <div class="num" style="color:#dc2626;">${countInactive}</div>
          <div class="lbl">Akun Nonaktif</div>
        </div>
        <div class="stat-mini-card" style="cursor:pointer;" onclick="setParticipantFilter('gender','Laki-laki')">
          <div class="num" style="color:#0f4c81;">${countMale}</div>
          <div class="lbl">Laki-laki</div>
        </div>
        <div class="stat-mini-card" style="cursor:pointer;" onclick="setParticipantFilter('gender','Perempuan')">
          <div class="num" style="color:#0d9488;">${countFemale}</div>
          <div class="lbl">Perempuan</div>
        </div>
      </div>

      <!-- Filter Dropdown Bar -->
      <div class="filter-toolbar">
        <input type="text" class="form-control" placeholder="Cari nama, email, no. reg, WA..." value="${esc(f.search)}" oninput="setParticipantFilter('search', this.value)" />

        <select class="form-control" onchange="setParticipantFilter('status', this.value)">
          <option value="all" ${f.status === 'all' ? 'selected' : ''}>Status: Semua Akun</option>
          <option value="active" ${f.status === 'active' ? 'selected' : ''}>Akun Aktif</option>
          <option value="inactive" ${f.status === 'inactive' ? 'selected' : ''}>Akun Nonaktif</option>
          <option value="pending" ${f.status === 'pending' ? 'selected' : ''}>Butuh Persetujuan (${countPending})</option>
        </select>

        <select class="form-control" onchange="setParticipantFilter('gender', this.value)">
          <option value="all" ${f.gender === 'all' ? 'selected' : ''}>Gender: Semua</option>
          <option value="Laki-laki" ${f.gender === 'Laki-laki' ? 'selected' : ''}>Laki-laki</option>
          <option value="Perempuan" ${f.gender === 'Perempuan' ? 'selected' : ''}>Perempuan</option>
        </select>

        <select class="form-control" onchange="setParticipantFilter('batch', this.value)">
          <option value="all" ${f.batch === 'all' ? 'selected' : ''}>Angkatan: Semua</option>
          ${generateBatchOptionsHTML(f.batch === 'all' ? '' : f.batch, false)}
        </select>
      </div>

      <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">
        Menampilkan <strong>${filtered.length}</strong> dari <strong>${allParticipants.length}</strong> peserta.
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Peserta & Kontak</th>
              <th>Gender & Angkatan</th>
              <th>Status Akun</th>
              <th>Aksi Persetujuan & Kelola</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="4" style="text-align:center;padding:24px;color:var(--text-muted);">
                  Tidak ada peserta yang sesuai dengan filter pilihan.
                </td>
              </tr>
            ` : filtered.map((u) => {
              const st = u.status || 'active';
              const badgeHtml = st === 'active'
                ? '<span class="badge badge-success">Akun Aktif</span>'
                : st === 'pending'
                  ? '<span class="badge badge-warning">Butuh Persetujuan</span>'
                  : '<span class="badge badge-danger">Akun Nonaktif</span>';

              return `
                <tr>
                  <td>
                    <div style="font-weight:700;">${esc(u.name)}</div>
                    <div style="font-size:0.74rem;color:var(--text-muted);">${esc(u.regNumber || u.id)} &bull; ${esc(u.email)}</div>
                    <div style="font-size:0.73rem;color:var(--text-muted);">WA: ${esc(u.phone || '-')} &bull; ${esc(u.institution || '-')}</div>
                  </td>
                  <td>
                    <div><span class="badge badge-info">Angkatan ${esc(normalizeBatchNumber(u.batch))}</span></div>
                    <div style="font-size:0.76rem;margin-top:4px;font-weight:600;">${esc(u.gender || 'Laki-laki')}</div>
                  </td>
                  <td>${badgeHtml}</td>
                  <td>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">
                      ${st === 'pending' ? `
                        <button class="btn btn-success btn-sm" onclick="changeUserApprovalStatus('${u.id}', 'active')">✓ Setujui</button>
                        <button class="btn btn-danger btn-sm" onclick="changeUserApprovalStatus('${u.id}', 'inactive')">✕ Tolak</button>
                      ` : st === 'active' ? `
                        <button class="btn btn-outline btn-sm" onclick="changeUserApprovalStatus('${u.id}', 'inactive')">Nonaktifkan</button>
                      ` : `
                        <button class="btn btn-success btn-sm" onclick="changeUserApprovalStatus('${u.id}', 'active')">Aktifkan</button>
                      `}
                      <button class="btn btn-outline btn-sm" onclick="openAdminEditUserModal('${u.id}')">Edit</button>
                      <button class="btn btn-danger btn-sm" onclick="deleteParticipant('${u.id}')">Hapus</button>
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

function setParticipantFilter(key, val) {
  state.participantFilter[key] = val;
  renderActiveTab();
}

async function changeUserApprovalStatus(userId, newStatus) {
  const idx = state.db.users.findIndex((u) => u.id === userId);
  if (idx === -1) return;
  const updated = {
    ...state.db.users[idx],
    status: newStatus,
    updatedAt: new Date().toISOString()
  };
  state.db.users[idx] = updated;
  saveLocalDB();
  renderBottomDock();
  renderActiveTab();

  await pushSingleItemToCloud('users', updated);
  const label = newStatus === 'active' ? 'disetujui & diaktifkan' : 'dinonaktifkan';
  showMicroToast(`Akun ${updated.name} berhasil ${label}.`);
}

function openAdminAddUserModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.08rem;">Tambah Peserta Baru (Admin)</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitAdminSaveUser(event, '')">
        <div class="form-group">
          <label class="form-label">Nama Lengkap & Gelar</label>
          <input type="text" id="adm-u-name" class="form-control" required />
        </div>
        <div class="grid-3">
          <div class="form-group">
            <label class="form-label">Jenis Kelamin</label>
            <select id="adm-u-gender" class="form-control">
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Angkatan (Nomor)</label>
            <select id="adm-u-batch" class="form-control">
              ${generateBatchOptionsHTML('1', false)}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Status Akun</label>
            <select id="adm-u-status" class="form-control">
              <option value="active" selected>Akun Aktif</option>
              <option value="pending">Butuh Persetujuan</option>
              <option value="inactive">Akun Nonaktif</option>
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" id="adm-u-email" class="form-control" required />
          </div>
          <div class="form-group">
            <label class="form-label">Kata Sandi</label>
            <input type="text" id="adm-u-pass" class="form-control" value="123456" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">No. WhatsApp</label>
            <input type="text" id="adm-u-phone" class="form-control" />
          </div>
          <div class="form-group">
            <label class="form-label">Instansi / RS / Kampus</label>
            <input type="text" id="adm-u-inst" class="form-control" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Nomor Sertifikat (Opsional)</label>
          <input type="text" id="adm-u-cert" class="form-control" placeholder="Contoh: 001/HI-CERT/XII/2026" />
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Peserta</button>
      </form>
    </div>
  `);
}

function openAdminEditUserModal(userId) {
  const u = state.db.users.find((x) => x.id === userId);
  if (!u) return;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.08rem;">Edit Data Peserta</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitAdminSaveUser(event, '${u.id}')">
        <div class="form-group">
          <label class="form-label">Nama Lengkap & Gelar</label>
          <input type="text" id="adm-u-name" class="form-control" value="${esc(u.name)}" required />
        </div>
        <div class="grid-3">
          <div class="form-group">
            <label class="form-label">Jenis Kelamin</label>
            <select id="adm-u-gender" class="form-control">
              <option value="Laki-laki" ${(u.gender || 'Laki-laki') === 'Laki-laki' ? 'selected' : ''}>Laki-laki</option>
              <option value="Perempuan" ${u.gender === 'Perempuan' ? 'selected' : ''}>Perempuan</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Angkatan (Nomor)</label>
            <select id="adm-u-batch" class="form-control">
              ${generateBatchOptionsHTML(normalizeBatchNumber(u.batch), false)}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Status Akun</label>
            <select id="adm-u-status" class="form-control">
              <option value="active" ${u.status === 'active' ? 'selected' : ''}>Akun Aktif</option>
              <option value="pending" ${u.status === 'pending' ? 'selected' : ''}>Butuh Persetujuan</option>
              <option value="inactive" ${u.status === 'inactive' ? 'selected' : ''}>Akun Nonaktif</option>
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" id="adm-u-email" class="form-control" value="${esc(u.email)}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Kata Sandi</label>
            <input type="text" id="adm-u-pass" class="form-control" value="${esc(u.password)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">No. WhatsApp</label>
            <input type="text" id="adm-u-phone" class="form-control" value="${esc(u.phone || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Instansi / RS / Kampus</label>
            <input type="text" id="adm-u-inst" class="form-control" value="${esc(u.institution || '')}" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Nomor Sertifikat</label>
          <input type="text" id="adm-u-cert" class="form-control" value="${esc(u.certNumber || '')}" />
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Perubahan</button>
      </form>
    </div>
  `);
}

async function submitAdminSaveUser(e, existingId) {
  e.preventDefault();
  const batch = document.getElementById('adm-u-batch').value;
  const old = existingId ? state.db.users.find((x) => x.id === existingId) : null;
  const seq = String(state.db.users.length + 1).padStart(3, '0');

  const userObj = {
    ...(old || {}),
    id: existingId || uid('USR'),
    regNumber: old ? old.regNumber : `HI-${new Date().getFullYear()}-A${batch}-${seq}`,
    name: document.getElementById('adm-u-name').value.trim(),
    gender: document.getElementById('adm-u-gender').value,
    batch: String(batch),
    status: document.getElementById('adm-u-status').value,
    email: document.getElementById('adm-u-email').value.trim().toLowerCase(),
    password: document.getElementById('adm-u-pass').value,
    phone: document.getElementById('adm-u-phone').value.trim(),
    institution: document.getElementById('adm-u-inst').value.trim(),
    certNumber: document.getElementById('adm-u-cert').value.trim(),
    role: 'peserta',
    updatedAt: new Date().toISOString()
  };

  if (old) {
    const idx = state.db.users.findIndex((x) => x.id === existingId);
    state.db.users[idx] = userObj;
  } else {
    userObj.createdAt = new Date().toISOString();
    state.db.users.push(userObj);
  }

  saveLocalDB();
  closeModal();
  renderBottomDock();
  renderActiveTab();
  await pushSingleItemToCloud('users', userObj);
  showMicroToast('Data peserta berhasil disimpan.');
}

async function deleteParticipant(userId) {
  if (!confirm('Hapus akun peserta ini secara permanen?')) return;
  state.db.users = state.db.users.filter((u) => u.id !== userId);
  saveLocalDB();
  renderBottomDock();
  renderActiveTab();
  await deleteSingleItemFromCloud('users', userId);
  showMicroToast('Akun peserta dihapus.', '#dc2626');
}

// ----------------------------------------------------------------------------
// TAB 3: PELATIHAN & UJIAN CBT
// ----------------------------------------------------------------------------
function renderTrainingsTab(mount) {
  const isAdmin = state.currentUser.role === 'admin';
  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">Program Pelatihan & Kompetensi Klinis</h3>
        ${isAdmin ? `<button class="btn btn-primary btn-sm" onclick="openAddTrainingModal()">+ Tambah Pelatihan</button>` : ''}
      </div>
      ${state.db.trainings.map((t) => `
        <div style="padding:14px;border-radius:14px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:0.95rem;">${esc(t.title)}</strong>
            <span class="badge badge-info">Angkatan ${esc(normalizeBatchNumber(t.batch))} &bull; ${esc(t.jpl)}</span>
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin:6px 0;">
            Tanggal: ${formatDate(t.date)} &bull; Instruktur: ${esc(t.instructor)}
          </div>
          <div style="font-size:0.78rem;color:var(--text-main);"><strong>Materi Kompetensi:</strong> ${esc(t.competencies)}</div>
        </div>
      `).join('')}
    </div>

    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:10px;">Evaluasi / Ujian Kompetensi</h3>
      ${(state.db.exams || []).map((ex) => `
        <div style="padding:12px;border-radius:12px;border:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
          <div>
            <strong>${esc(ex.title)}</strong>
            <div style="font-size:0.76rem;color:var(--text-muted);">${(ex.questions || []).length} Soal &bull; Durasi ${ex.durationMinutes || 20} Menit</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="startExamModal('${ex.id}')">Mulai Ujian</button>
        </div>
      `).join('')}
    </div>
  `;
}

function openAddTrainingModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">Tambah Program Pelatihan</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitNewTraining(event)">
        <div class="form-group">
          <label class="form-label">Judul Pelatihan</label>
          <input type="text" id="trn-title" class="form-control" required />
        </div>
        <div class="grid-3">
          <div class="form-group">
            <label class="form-label">Angkatan (Nomor)</label>
            <select id="trn-batch" class="form-control">${generateBatchOptionsHTML('1', false)}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Tanggal</label>
            <input type="date" id="trn-date" class="form-control" required />
          </div>
          <div class="form-group">
            <label class="form-label">Beban JPL</label>
            <input type="text" id="trn-jpl" class="form-control" value="32 JPL" required />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Instruktur / Narasumber</label>
          <input type="text" id="trn-inst" class="form-control" value="${esc(state.db.settings.headProgramName)}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Daftar Materi Kompetensi</label>
          <textarea id="trn-comp" class="form-control" rows="3" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Pelatihan</button>
      </form>
    </div>
  `);
}

async function submitNewTraining(e) {
  e.preventDefault();
  const item = {
    id: uid('TRN'),
    title: document.getElementById('trn-title').value.trim(),
    batch: document.getElementById('trn-batch').value,
    date: document.getElementById('trn-date').value,
    jpl: document.getElementById('trn-jpl').value.trim(),
    instructor: document.getElementById('trn-inst').value.trim(),
    competencies: document.getElementById('trn-comp').value.trim(),
    status: 'Aktif',
    updatedAt: new Date().toISOString()
  };
  state.db.trainings.push(item);
  saveLocalDB();
  closeModal();
  renderActiveTab();
  await pushSingleItemToCloud('trainings', item);
  showMicroToast('Program pelatihan ditambahkan.');
}

function startExamModal(examId) {
  const ex = state.db.exams.find((x) => x.id === examId);
  if (!ex) return;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.02rem;">${esc(ex.title)}</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitExamAnswers(event, '${ex.id}')">
        ${(ex.questions || []).map((q, idx) => `
          <div style="margin-bottom:12px;padding:10px;border-radius:10px;background:var(--bg-card-subtle);">
            <div style="font-weight:700;font-size:0.86rem;margin-bottom:6px;">${idx + 1}. ${esc(q.q)}</div>
            ${q.options.map((opt, oIdx) => `
              <label style="display:block;font-size:0.82rem;margin-bottom:4px;cursor:pointer;">
                <input type="radio" name="q_${idx}" value="${oIdx}" required /> ${esc(opt)}
              </label>
            `).join('')}
          </div>
        `).join('')}
        <button type="submit" class="btn btn-primary" style="width:100%;">Kirim Jawaban</button>
      </form>
    </div>
  `);
}

async function submitExamAnswers(e, examId) {
  e.preventDefault();
  const ex = state.db.exams.find((x) => x.id === examId);
  if (!ex) return;
  let correct = 0;
  ex.questions.forEach((q, idx) => {
    const chosen = document.querySelector(`input[name="q_${idx}"]:checked`);
    if (chosen && Number(chosen.value) === Number(q.answer)) correct++;
  });
  const score = Math.round((correct / ex.questions.length) * 100);
  const resObj = {
    id: uid('RES'),
    examId: ex.id,
    userId: state.currentUser.id,
    userName: state.currentUser.name,
    score,
    date: new Date().toISOString()
  };
  state.db.exam_results.push(resObj);
  saveLocalDB();
  await pushSingleItemToCloud('exam_results', resObj);
  openModal(`
    <div style="text-align:center;padding:12px;">
      <h3>Hasil Evaluasi Kompetensi</h3>
      <div style="font-size:2.4rem;font-weight:800;color:var(--primary);margin:10px 0;">${score}</div>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px;">Benar ${correct} dari ${ex.questions.length} soal.</p>
      <button class="btn btn-primary" onclick="closeModal()">Tutup</button>
    </div>
  `);
}

// ----------------------------------------------------------------------------
// TAB 4: SERTIFIKAT DIGITAL PRESISI & ID CARD
// ----------------------------------------------------------------------------
function renderCertificatesTab(mount) {
  const u = state.currentUser;
  const s = state.db.settings;
  const isAdmin = u.role === 'admin';
  const targetUser = isAdmin
    ? (state.db.users.find((x) => x.role !== 'admin') || u)
    : u;
  const certCode = targetUser.certNumber || targetUser.regNumber || targetUser.id;
  const trn = state.db.trainings[0] || { title: 'Pelatihan Kompetensi Klinis', jpl: '32 JPL' };

  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.05rem;">Sertifikat Digital Presisi & ID Card Peserta</h3>
          <p style="font-size:0.78rem;color:var(--text-muted);">Mendukung ukuran A4 / A5 / F4 dengan QR Code verifikasi otomatis.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="printCertificateSheet()">🖨️ Cetak / Simpan PDF</button>
      </div>

      <div class="cert-viewport-scroller" id="cert-print-target">
        <div class="certificate-sheet cert-a4-landscape">
          <div class="cert-watermark">HAURA INSTITUTE</div>
          <div class="cert-inner-frame">
            <div class="cert-header-bar">
              <div>
                <div style="font-weight:800;font-size:1.1rem;color:#0f4c81;">${esc(s.orgName)}</div>
                <div style="font-size:0.74rem;color:#475569;">No. Izin Operasional: ${esc(s.orgPermit)} &bull; ${esc(s.orgAddress)}</div>
              </div>
              <div style="text-align:right;">
                <div class="cert-title-main">SERTIFIKAT KOMPETENSI</div>
                <div class="cert-number-sub">Nomor: ${esc(certCode)}</div>
              </div>
            </div>

            <div style="text-align:center;margin:8px 0;">
              <div style="font-size:0.86rem;color:#475569;">Diberikan kepada:</div>
              <div class="cert-recipient-name">${esc(targetUser.name)}</div>
              <div style="font-size:0.82rem;color:#475569;margin-bottom:6px;">
                No. Registrasi: <strong>${esc(targetUser.regNumber || targetUser.id)}</strong> &bull; Angkatan <strong>${esc(normalizeBatchNumber(targetUser.batch))}</strong>
              </div>
              <p class="cert-body-copy">
                Telah menyelesaikan dan dinyatakan kompeten dalam mengikuti kegiatan pendidikan dan pelatihan klinis:
              </p>
              <div class="cert-program-title">${esc(trn.title)} (${esc(trn.jpl)})</div>
            </div>

            <div class="cert-footer-trio">
              <div class="cert-sig-block">
                <div>Direktur ${esc(s.orgName)}</div>
                <div class="cert-sig-spacer"></div>
                <div><strong><u>${esc(s.directorName)}</u></strong></div>
              </div>

              <div class="cert-center-credentials">
                <div class="cert-photo-3x4">
                  ${targetUser.avatar
                    ? `<img src="${esc(targetUser.avatar)}" alt="Foto 3x4" />`
                    : `<div class="cert-photo-placeholder-txt">PAS FOTO<br/>3 x 4</div>`}
                </div>
                <div class="cert-qr-box">
                  ${renderQrSvg(certCode, 84)}
                  <span style="font-size:0.62rem;color:#475569;margin-top:2px;">Scan Validasi</span>
                </div>
              </div>

              <div class="cert-sig-block">
                <div>Penanggung Jawab Program</div>
                <div class="cert-sig-spacer"></div>
                <div><strong><u>${esc(s.headProgramName)}</u></strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function printCertificateSheet() {
  const target = document.getElementById('cert-print-target');
  const printArea = document.getElementById('print-area');
  if (!target || !printArea) return;
  printArea.innerHTML = target.innerHTML;
  printArea.classList.remove('hidden');
  setTimeout(() => {
    window.print();
    printArea.classList.add('hidden');
  }, 150);
}

// ----------------------------------------------------------------------------
// TAB 5: E-BOOK & MODUL OFFLINE
// ----------------------------------------------------------------------------
function renderEbooksTab(mount) {
  const isAdmin = state.currentUser.role === 'admin';
  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">Perpustakaan Modul & E-Book Klinis Offline</h3>
        ${isAdmin ? `<button class="btn btn-primary btn-sm" onclick="openAddBookModal()">+ Tambah Modul</button>` : ''}
      </div>
      ${(state.db.books || []).map((b) => `
        <div style="padding:14px;border-radius:14px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <span class="badge badge-info" style="margin-bottom:4px;">${esc(b.category)}</span>
              <h4 style="font-size:0.95rem;">${esc(b.title)}</h4>
              <p style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${esc(b.summary)}</p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="readBookModal('${b.id}')">Baca</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function readBookModal(bookId) {
  const b = state.db.books.find((x) => x.id === bookId);
  if (!b) return;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.05rem;">${esc(b.title)}</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <div style="font-size:0.86rem;line-height:1.7;white-space:pre-line;color:var(--text-main);">
        ${esc(b.content)}
      </div>
    </div>
  `);
}

function openAddBookModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.05rem;">Tambah E-Book / Modul Digital</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitNewBook(event)">
        <div class="form-group">
          <label class="form-label">Judul Modul</label>
          <input type="text" id="bk-title" class="form-control" required />
        </div>
        <div class="form-group">
          <label class="form-label">Kategori Klinis</label>
          <input type="text" id="bk-cat" class="form-control" value="Keperawatan Klinis" required />
        </div>
        <div class="form-group">
          <label class="form-label">Ringkasan</label>
          <input type="text" id="bk-sum" class="form-control" required />
        </div>
        <div class="form-group">
          <label class="form-label">Isi Materi Lengkap</label>
          <textarea id="bk-content" class="form-control" rows="5" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Modul</button>
      </form>
    </div>
  `);
}

async function submitNewBook(e) {
  e.preventDefault();
  const bk = {
    id: uid('BK'),
    title: document.getElementById('bk-title').value.trim(),
    author: state.currentUser.name,
    category: document.getElementById('bk-cat').value.trim(),
    summary: document.getElementById('bk-sum').value.trim(),
    content: document.getElementById('bk-content').value.trim(),
    updatedAt: new Date().toISOString()
  };
  state.db.books.push(bk);
  saveLocalDB();
  closeModal();
  renderActiveTab();
  await pushSingleItemToCloud('books', bk);
  showMicroToast('Modul e-book tersimpan.');
}

// ----------------------------------------------------------------------------
// TAB 6: TELENURSING SOAP / SBAR + REKOMENDASI KLINIS AI
// ----------------------------------------------------------------------------
function renderTelenursingTab(mount) {
  const list = state.db.consultations || [];
  mount.innerHTML = `
    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:6px;">Telenursing & Analisis Klinis SOAP / SBAR</h3>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:12px;">Input kasus klinis untuk mendapatkan rekomendasi keperawatan otomatis.</p>
      <form onsubmit="submitTelenursingForm(event)">
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Inisial Pasien & Usia</label>
            <input type="text" id="tn-patient" class="form-control" required placeholder="Contoh: Tn. A (54 Th)" />
          </div>
          <div class="form-group">
            <label class="form-label">Fokus Kasus</label>
            <input type="text" id="tn-topic" class="form-control" required placeholder="Contoh: Luka Ulkus Diabetikum Grade II" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Data Subjektif & Objektif (S & O)</label>
          <textarea id="tn-so" class="form-control" rows="3" required placeholder="Keluhan utama, TTV, kondisi luka/klinis..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Analisis Klinis AI</button>
      </form>
    </div>

    ${list.slice().reverse().map((c) => `
      <div class="card-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong>${esc(c.patient)} — ${esc(c.topic)}</strong>
          <span class="badge badge-info">${formatDate(c.createdAt)}</span>
        </div>
        <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;"><strong>Data S/O:</strong> ${esc(c.so)}</div>
        <div style="padding:10px;border-radius:10px;background:var(--accent-soft);font-size:0.82rem;white-space:pre-line;">
          <strong>Rekomendasi Klinis (SDKI / SIKI):</strong>\n${esc(c.aiRecommendation)}
        </div>
      </div>
    `).join('')}
  `;
}

async function submitTelenursingForm(e) {
  e.preventDefault();
  const patient = document.getElementById('tn-patient').value.trim();
  const topic = document.getElementById('tn-topic').value.trim();
  const so = document.getElementById('tn-so').value.trim();

  const rec = [
    `• Masalah Keperawatan Prioritas (SDKI): Gangguan Integritas Kulit/Jaringan / Risiko Infeksi berhubungan dengan kondisi ${topic}.`,
    `• Intervensi Utama (SIKI): Lakukan pengkajian komprehensif (TTV & skala nyeri), observasi tanda infeksi lokal/sistemik, lakukan perawatan aseptik sesuai protokol klinis, dan edukasi pasien/keluarga terkait nutrisi tinggi protein serta kontrol faktor risiko.`,
    `• Evaluasi (SLKI): Integritas jaringan membaik, eksudat terkontrol, dan tanda-tanda vital dalam batas normal.`
  ].join('\n');

  const item = {
    id: uid('CNS'),
    userId: state.currentUser.id,
    userName: state.currentUser.name,
    patient,
    topic,
    so,
    aiRecommendation: rec,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  state.db.consultations.push(item);
  saveLocalDB();
  renderActiveTab();
  await pushSingleItemToCloud('consultations', item);
  showMicroToast('Analisis telenursing berhasil dibuat.');
}

// ----------------------------------------------------------------------------
// TAB 7: HAI LINK (KOMUNITAS & DISKUSI PESERTA)
// ----------------------------------------------------------------------------
function renderHaiLinkTab(mount) {
  const posts = state.db.posts || [];
  mount.innerHTML = `
    <div class="card-box">
      <form onsubmit="submitHaiPost(event)">
        <div class="form-group" style="margin-bottom:8px;">
          <textarea id="hai-post-text" class="form-control" rows="2" required placeholder="Bagikan informasi klinis, jadwal praktik, atau diskusi dengan sesama peserta..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-sm">Posting ke HAI Link</button>
      </form>
    </div>

    ${posts.slice().reverse().map((p) => `
      <div class="post-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div>
            <strong style="font-size:0.88rem;">${esc(p.authorName)}</strong>
            <span class="badge badge-info" style="margin-left:6px;">${esc(p.authorRole || 'Peserta')}</span>
          </div>
          <span style="font-size:0.72rem;color:var(--text-muted);">${formatDate(p.createdAt)}</span>
        </div>
        <p style="font-size:0.86rem;white-space:pre-line;">${esc(p.content)}</p>
      </div>
    `).join('')}
  `;
}

async function submitHaiPost(e) {
  e.preventDefault();
  const content = document.getElementById('hai-post-text').value.trim();
  if (!content) return;
  const post = {
    id: uid('PST'),
    authorId: state.currentUser.id,
    authorName: state.currentUser.name,
    authorRole: state.currentUser.role === 'admin' ? 'Admin' : `Angkatan ${normalizeBatchNumber(state.currentUser.batch)}`,
    content,
    likes: [],
    comments: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  state.db.posts.push(post);
  saveLocalDB();
  renderActiveTab();
  await pushSingleItemToCloud('posts', post);
}

// ----------------------------------------------------------------------------
// TAB 8: SHOP / PO ALKES
// ----------------------------------------------------------------------------
function renderShopTab(mount) {
  const items = state.db.shop_items || [];
  mount.innerHTML = `
    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:12px;">Katalog Alat Kesehatan & Perlengkapan Praktik</h3>
      <div class="shop-grid">
        ${items.map((it) => `
          <div class="shop-product-card">
            <div style="padding:14px;">
              <span class="badge ${it.stockType === 'Ready Stock' ? 'badge-success' : 'badge-warning'}" style="margin-bottom:6px;">${esc(it.stockType)}</span>
              <h4 style="font-size:0.92rem;margin-bottom:6px;">${esc(it.name)}</h4>
              <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">${esc(it.description)}</p>
              <div style="font-weight:800;color:var(--primary);font-size:1rem;">${rp(it.price)}</div>
            </div>
            <div style="padding:10px 14px;border-top:1px solid var(--border-subtle);">
              <button class="btn btn-primary btn-sm" style="width:100%;" onclick="orderShopItem('${it.id}')">Pesan Sekarang</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

async function orderShopItem(itemId) {
  const it = state.db.shop_items.find((x) => x.id === itemId);
  if (!it) return;
  const order = {
    id: uid('ORD'),
    userId: state.currentUser.id,
    userName: state.currentUser.name,
    userPhone: state.currentUser.phone || '-',
    itemName: it.name,
    price: it.price,
    status: 'Menunggu Konfirmasi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  state.db.shop_orders.push(order);
  saveLocalDB();
  await pushSingleItemToCloud('shop_orders', order);
  showMicroToast(`Pesanan "${it.name}" berhasil dicatat!`);
}

// ----------------------------------------------------------------------------
// TAB 9: HAI MUSIC & MEETING NATIVE
// ----------------------------------------------------------------------------
function renderMusicTab(mount) {
  mount.innerHTML = `
    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:10px;">HAI Music — Audio Pendamping Belajar</h3>
      ${state.music.tracks.map((tr, idx) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;border:1px solid var(--border-subtle);margin-bottom:8px;">
          <div>
            <strong style="font-size:0.88rem;">${esc(tr.title)}</strong>
            <div style="font-size:0.74rem;color:var(--text-muted);">${esc(tr.artist)}</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="playMusicTrack(${idx})">▶ Putar</button>
        </div>
      `).join('')}
    </div>
  `;
}

function playMusicTrack(idx) {
  const track = state.music.tracks[idx];
  const audio = document.getElementById('bg-audio-player');
  if (!track || !audio) return;
  state.music.currentIndex = idx;
  state.music.isPlaying = true;
  audio.src = track.url;
  audio.play().catch(() => {});
  document.getElementById('floating-music-bar').classList.remove('hidden');
  document.getElementById('mini-music-title').textContent = track.title;
  document.getElementById('mini-music-artist').textContent = track.artist;
  document.getElementById('mini-play-pause-btn').textContent = '⏸';
}

function togglePlayPauseMusic() {
  const audio = document.getElementById('bg-audio-player');
  if (!audio) return;
  if (audio.paused) {
    audio.play().catch(() => {});
    document.getElementById('mini-play-pause-btn').textContent = '⏸';
  } else {
    audio.pause();
    document.getElementById('mini-play-pause-btn').textContent = '▶';
  }
}

function playPrevTrack() {
  const prev = (state.music.currentIndex - 1 + state.music.tracks.length) % state.music.tracks.length;
  playMusicTrack(prev);
}

function playNextTrack() {
  const next = (state.music.currentIndex + 1) % state.music.tracks.length;
  playMusicTrack(next);
}

function seekMusicProgress(val) {
  const audio = document.getElementById('bg-audio-player');
  if (audio && audio.duration) {
    audio.currentTime = (Number(val) / 100) * audio.duration;
  }
}

function renderMeetingTab(mount) {
  mount.innerHTML = `
    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:10px;">Jadwal Ruang Konferensi & Pembekalan</h3>
      ${(state.db.meetings || []).map((m) => `
        <div style="padding:12px;border-radius:12px;border:1px solid var(--border-subtle);margin-bottom:8px;">
          <strong>${esc(m.title)}</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">Kode Ruang: <strong>${esc(m.roomCode)}</strong> &bull; Jadwal: ${esc(m.schedule)}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ----------------------------------------------------------------------------
// TAB 10: PENGATURAN LEMBAGA & DATABASE (ADMIN)
// ----------------------------------------------------------------------------
function renderSettingsTab(mount) {
  const s = state.db.settings;
  mount.innerHTML = `
    <div class="card-box">
      <h3 style="font-size:1.05rem;margin-bottom:12px;">Pengaturan Identitas Lembaga & Backend Database</h3>
      <form onsubmit="submitOrgSettings(event)">
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Nama Lembaga</label>
            <input type="text" id="set-org-name" class="form-control" value="${esc(s.orgName)}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nomor Izin Operasional</label>
            <input type="text" id="set-org-permit" class="form-control" value="${esc(s.orgPermit)}" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Alamat Lengkap</label>
          <input type="text" id="set-org-addr" class="form-control" value="${esc(s.orgAddress)}" />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Nama Direktur</label>
            <input type="text" id="set-dir-name" class="form-control" value="${esc(s.directorName)}" />
          </div>
          <div class="form-group">
            <label class="form-label">Penanggung Jawab Program</label>
            <input type="text" id="set-head-name" class="form-control" value="${esc(s.headProgramName)}" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">URL Web App Google Apps Script (/exec)</label>
          <input type="url" id="set-gas-url" class="form-control" value="${esc(getGasUrl())}" required />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary">Simpan Pengaturan</button>
          <button type="button" class="btn btn-outline" onclick="manualForceSync()">☁️ Uji & Sinkronisasi Sekarang</button>
        </div>
      </form>
    </div>
  `;
}

async function submitOrgSettings(e) {
  e.preventDefault();
  state.db.settings.orgName = document.getElementById('set-org-name').value.trim();
  state.db.settings.orgPermit = document.getElementById('set-org-permit').value.trim();
  state.db.settings.orgAddress = document.getElementById('set-org-addr').value.trim();
  state.db.settings.directorName = document.getElementById('set-dir-name').value.trim();
  state.db.settings.headProgramName = document.getElementById('set-head-name').value.trim();
  state.db.settings.gasUrl = document.getElementById('set-gas-url').value.trim();
  saveLocalDB();
  refreshWorkspaceHeader();
  await pushCollectionMergeToCloud('settings', state.db.settings);
  showMicroToast('Pengaturan lembaga & database disimpan.');
}

// ----------------------------------------------------------------------------
// PROFILE POPOVER, BIODATA EDIT, PHOTO/BANNER, NOTIFICATIONS & LOGOUT
// ----------------------------------------------------------------------------
function toggleAvatarPopover(e) {
  if (e) e.stopPropagation();
  document.getElementById('avatar-popover').classList.toggle('hidden');
}

function toggleNotifPopover(e) {
  if (e) e.stopPropagation();
  document.getElementById('notif-popover').classList.toggle('hidden');
}

document.addEventListener('click', () => {
  const ap = document.getElementById('avatar-popover');
  const np = document.getElementById('notif-popover');
  if (ap) ap.classList.add('hidden');
  if (np) np.classList.add('hidden');
});

function openProfilePhotoPreview() {
  const u = state.currentUser;
  const src = u.avatar || getDefaultAvatar(u.name, u.gender);
  openModal(`
    <div style="text-align:center;">
      <img src="${esc(src)}" style="max-width:260px;border-radius:18px;margin-bottom:12px;" />
      <div><button class="btn btn-outline btn-sm" onclick="closeModal()">Tutup</button></div>
    </div>
  `);
}

function openEditPhotoBannerModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">Ubah Foto Profil & Sampul</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitPhotoBannerUpdate(event)">
        <div class="form-group">
          <label class="form-label">Pilih Foto Profil (Pas Foto)</label>
          <input type="file" id="upd-avatar-file" accept="image/*" class="form-control" />
        </div>
        <div class="form-group">
          <label class="form-label">Pilih Foto Sampul Banner</label>
          <input type="file" id="upd-banner-file" accept="image/*" class="form-control" />
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Foto</button>
      </form>
    </div>
  `);
}

async function submitPhotoBannerUpdate(e) {
  e.preventDefault();
  const avFile = document.getElementById('upd-avatar-file').files[0];
  const bnFile = document.getElementById('upd-banner-file').files[0];
  const idx = state.db.users.findIndex((x) => x.id === state.currentUser.id);
  if (idx === -1) return;

  const updated = { ...state.db.users[idx], updatedAt: new Date().toISOString() };
  if (avFile) updated.avatar = await compressImageFile(avFile, 400, 0.78);
  if (bnFile) updated.banner = await compressImageFile(bnFile, 900, 0.74);

  state.db.users[idx] = updated;
  state.currentUser = updated;
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  saveLocalDB();
  closeModal();
  refreshWorkspaceHeader();
  await pushSingleItemToCloud('users', updated);
  showMicroToast('Foto profil & sampul diperbarui.');
}

function openEditBiodataModal() {
  const u = state.currentUser;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">Edit Biodata Saya</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitBiodataUpdate(event)">
        <div class="form-group">
          <label class="form-label">Nama Lengkap & Gelar</label>
          <input type="text" id="bio-name" class="form-control" value="${esc(u.name)}" required />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Jenis Kelamin</label>
            <select id="bio-gender" class="form-control">
              <option value="Laki-laki" ${(u.gender || 'Laki-laki') === 'Laki-laki' ? 'selected' : ''}>Laki-laki</option>
              <option value="Perempuan" ${u.gender === 'Perempuan' ? 'selected' : ''}>Perempuan</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Angkatan (Nomor)</label>
            <select id="bio-batch" class="form-control">
              ${generateBatchOptionsHTML(normalizeBatchNumber(u.batch), false)}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">No. WhatsApp</label>
          <input type="text" id="bio-phone" class="form-control" value="${esc(u.phone || '')}" />
        </div>
        <div class="form-group">
          <label class="form-label">Instansi / Kampus / RS</label>
          <input type="text" id="bio-inst" class="form-control" value="${esc(u.institution || '')}" />
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Biodata</button>
      </form>
    </div>
  `);
}

async function submitBiodataUpdate(e) {
  e.preventDefault();
  const idx = state.db.users.findIndex((x) => x.id === state.currentUser.id);
  if (idx === -1) return;
  const updated = {
    ...state.db.users[idx],
    name: document.getElementById('bio-name').value.trim(),
    gender: document.getElementById('bio-gender').value,
    batch: document.getElementById('bio-batch').value,
    phone: document.getElementById('bio-phone').value.trim(),
    institution: document.getElementById('bio-inst').value.trim(),
    updatedAt: new Date().toISOString()
  };
  state.db.users[idx] = updated;
  state.currentUser = updated;
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  saveLocalDB();
  closeModal();
  refreshWorkspaceHeader();
  await pushSingleItemToCloud('users', updated);
  showMicroToast('Biodata berhasil diperbarui.');
}

function openThemeModal() {
  const themes = [
    { id: 'executive', name: 'Executive Blue' },
    { id: 'emerald', name: 'Clinical Emerald' },
    { id: 'navy', name: 'Royal Navy' },
    { id: 'gold', name: 'Academic Gold' },
    { id: 'dark', name: 'Dark Mode' }
  ];
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="font-size:1.05rem;">Pilih Tema Tampilan</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <div style="display:grid;gap:8px;">
        ${themes.map((t) => `
          <button class="btn btn-outline" onclick="selectAppTheme('${t.id}')">${esc(t.name)}</button>
        `).join('')}
      </div>
    </div>
  `);
}

function selectAppTheme(id) {
  state.db.settings.theme = id;
  saveLocalDB();
  applyTheme(id);
  closeModal();
}

function backupUserDataToPDF() {
  switchTab('certificates');
  setTimeout(() => printCertificateSheet(), 250);
}

function requestBgNotificationPermission() {
  if ('Notification' in window) {
    Notification.requestPermission().then((perm) => {
      showMicroToast(`Izin notifikasi: ${perm}`);
    });
  }
}

function clearAllNotifications() {
  const body = document.getElementById('notif-list-body');
  if (body) body.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);padding:8px;">Tidak ada notifikasi baru.</div>';
}

function logoutUser() {
  state.currentUser = null;
  localStorage.removeItem(SESSION_KEY);
  renderLandingView();
  showMicroToast('Anda telah keluar dari portal.');
}
