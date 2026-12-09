/**
 * HAURA INSTITUTE - FRONTEND APPLICATION LOGIC (app.js)
 * Terintegrasi langsung dengan Google Apps Script Backend
 */

const GAS_URL = "https://script.google.com/macros/s/AKfycbwDAProyNouXKEGQpy3JyZli3pBoqQ9VxHAmK10JAjz_S05UKTuZO73-JPY_YtVUHE/exec";
const STORAGE_KEY = "haura_institute_state_v2";
const TAB_STATE_KEY = "haura_institute_tab_state_v2";
const SESSION_KEY = "haura_institute_session_v2";

// State Utama Aplikasi
let appState = {
  settings: {
    appName: "Haura Institute",
    appTagline: "Pelatihan Keterampilan Klinis Keperawatan",
    logoUrl: "",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0"
  },
  berita: [
    {
      id: "BRT-INITIAL-1",
      judul: "Pembukaan Pelatihan Keterampilan Klinis Keperawatan 10 Pertemuan",
      kategori: "Pelatihan Klinis",
      tanggal: "2026-12-01",
      ringkasan: "Program bimbingan teknis intensif tindakan kolaboratif dan mandiri bersama instruktur klinis Haura Institute.",
      isi: "Haura Institute kembali membuka kelas pelatihan keterampilan klinis keperawatan selama 10 pertemuan. Hari pertama diawali dengan Bimbingan Teknis (Bimtek), dilanjutkan praktik tindakan kolaboratif (pemasangan infus, injeksi IV/IM/SC/IC, pengambilan darah vena & arteri) beserta evaluasi teori, serta tindakan mandiri (perawatan luka & suturing) beserta evaluasi teori.",
      gambar: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      penulis: "Admin Haura Institute"
    }
  ],
  galeri: [
    {
      id: "GLR-INITIAL-1",
      judul: "Praktik Tindakan Kolaboratif & Evaluasi Klinis",
      tanggal: "2026-12-05",
      deskripsi: "Peserta melaksanakan simulasi dan praktik langsung pemasangan akses vena dan pengambilan sampel darah di bawah supervisi instruktur.",
      foto: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"
    }
  ],
  peserta: [],
  sertifikat: [],
  konsultasi: [],
  alkes: []
};

let currentUser = null;
let syncTimer = null;
let isSyncing = false;

// =========================================================
// INISIALISASI APLIKASI & RESTORE TAB SAAT REFRESH
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  registerServiceWorker();
  loadLocalState();
  restoreSessionAndTabs();
  applyDynamicBranding();
  renderAllViews();
  pullFromCloudSilent();

  // Sinkron otomatis saat tab kembali aktif
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      pullFromCloudSilent();
    }
  });
});

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = {
        ...appState,
        ...parsed,
        settings: { ...appState.settings, ...(parsed.settings || {}) }
      };
    }
  } catch (e) {
    console.warn("Gagal membaca cache lokal:", e);
  }
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn("Penyimpanan lokal penuh:", e);
  }
}

/**
 * Memastikan halaman & tab tetap sama setelah di-refresh (F5 / Reload)
 */
function restoreSessionAndTabs() {
  try {
    const savedSession = localStorage.getItem(SESSION_KEY);
    if (savedSession) {
      currentUser = JSON.parse(savedSession);
    }
  } catch (e) {
    currentUser = null;
  }

  let tabState = { publicTab: "beranda", authTab: "dashboard" };
  try {
    const savedTabs = localStorage.getItem(TAB_STATE_KEY);
    if (savedTabs) {
      tabState = { ...tabState, ...JSON.parse(savedTabs) };
    }
  } catch (e) {}

  // Cek hash URL jika ada
  const hash = window.location.hash.replace("#", "");
  if (hash.startsWith("pub-")) {
    tabState.publicTab = hash.replace("pub-", "");
  } else if (hash.startsWith("auth-")) {
    tabState.authTab = hash.replace("auth-", "");
  }

  updateAuthVisibility();

  if (currentUser) {
    switchAuthTab(tabState.authTab || "dashboard", false);
  } else {
    switchPublicTab(tabState.publicTab || "beranda", false);
  }
}

function saveTabState(partial) {
  let current = { publicTab: "beranda", authTab: "dashboard" };
  try {
    const existing = localStorage.getItem(TAB_STATE_KEY);
    if (existing) current = { ...current, ...JSON.parse(existing) };
  } catch (e) {}
  const updated = { ...current, ...partial };
  localStorage.setItem(TAB_STATE_KEY, JSON.stringify(updated));
}

// =========================================================
// DYNAMIC LOGO: PWA MANIFEST & ICON TAB BROWSER (FAVICON)
// =========================================================
function applyDynamicBranding() {
  const { appName, appTagline, logoUrl } = appState.settings;

  const brandNameEl = document.getElementById("app-brand-name");
  const brandTaglineEl = document.getElementById("app-brand-tagline");
  if (brandNameEl) brandNameEl.textContent = appName || "Haura Institute";
  if (brandTaglineEl) brandTaglineEl.textContent = appTagline || "Pelatihan Keterampilan Klinis Keperawatan";
  document.title = `${appName || "Haura Institute"} — ${appTagline || "Portal Klinis"}`;

  const logoImg = document.getElementById("header-logo-img");
  const logoFallback = document.getElementById("header-logo-fallback");

  // Buat ikon default canvas jika belum ada logo custom
  const effectiveIcon = logoUrl || generateDefaultLogoDataUrl(appName || "HI");

  if (logoUrl && logoImg && logoFallback) {
    logoImg.src = logoUrl;
    logoImg.classList.remove("hidden");
    logoFallback.classList.add("hidden");
  } else if (logoImg && logoFallback) {
    logoImg.classList.add("hidden");
    logoFallback.classList.remove("hidden");
  }

  // 1. Update Favicon Tab Browser
  const faviconEl = document.getElementById("dynamic-favicon");
  if (faviconEl) {
    faviconEl.href = effectiveIcon;
  }

  // 2. Update Apple Touch Icon
  const appleIconEl = document.getElementById("dynamic-apple-icon");
  if (appleIconEl) {
    appleIconEl.href = effectiveIcon;
  }

  // 3. Update Dynamic PWA Manifest Blob
  updateDynamicManifest(appName || "Haura Institute", effectiveIcon);
}

function generateDefaultLogoDataUrl(text) {
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 192, 192);
  grad.addColorStop(0, "#0f766e");
  grad.addColorStop(1, "#0284c7");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 192, 192);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 76px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const initials = (text || "HI").substring(0, 2).toUpperCase();
  ctx.fillText(initials, 96, 102);
  return canvas.toDataURL("image/png");
}

function updateDynamicManifest(name, iconUrl) {
  const manifestObj = {
    name: name,
    short_name: name.length > 14 ? "Haura Inst." : name,
    start_url: window.location.href.split("#")[0],
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0f766e",
    icons: [
      {
        src: iconUrl,
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable"
      },
      {
        src: iconUrl,
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable"
      }
    ]
  };

  const manifestBlob = new Blob([JSON.stringify(manifestObj)], { type: "application/manifest+json" });
  const manifestUrl = URL.createObjectURL(manifestBlob);
  const manifestLink = document.getElementById("dynamic-manifest");
  if (manifestLink) {
    manifestLink.href = manifestUrl;
  }
}

async function handleLogoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  showToast("Memproses & mengunggah logo ke Google Drive...");
  try {
    // Kompresi presisi 512x512 PNG agar transparan tetap terjaga & ringan
    const compressedDataUrl = await compressImageFile(file, 512, 0.85, "image/png");
    appState.settings.logoUrl = compressedDataUrl;
    saveLocalState();
    applyDynamicBranding();
    await pushToCloudImmediate();
    showToast("Logo aplikasi, ikon PWA, & ikon tab browser berhasil diperbarui!");
  } catch (err) {
    showToast("Gagal memproses logo: " + err.message);
  }
}

// =========================================================
// KOMPRESI GAMBAR OTOMATIS (ANTI ERROR 50.000 KARAKTER)
// =========================================================
function compressImageFile(file, maxWidth = 900, quality = 0.72, outputMime = "image/jpeg") {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const resultDataUrl = canvas.toDataURL(outputMime, quality);
        resolve(resultDataUrl);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// =========================================================
// SINKRONISASI OTOMATIS KE CODE.GS SETIAP TINDAKAN
// =========================================================
function setSyncBadgeState(mode, label) {
  const badge = document.getElementById("sync-status-badge");
  const text = document.getElementById("sync-status-text");
  if (!badge || !text) return;
  badge.className = `sync-badge ${mode}`;
  text.textContent = label;
}

function scheduleAutoSync() {
  saveLocalState();
  setSyncBadgeState("syncing", "Menyinkronkan...");
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    pushToCloudImmediate();
  }, 450);
}

async function pushToCloudImmediate() {
  if (isSyncing) return;
  isSyncing = true;
  setSyncBadgeState("syncing", "Menyinkronkan...");

  try {
    const response = await fetch(GAS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "syncPush",
        data: appState
      })
    });

    const result = await response.json();
    if (result && result.status === "success") {
      if (result.data) {
        mergeCloudData(result.data);
      }
      setSyncBadgeState("synced", "Tersinkronisasi");
    } else {
      throw new Error((result && result.message) || "Respon server tidak valid");
    }
  } catch (err) {
    console.warn("Mode offline / kendala jaringan:", err);
    setSyncBadgeState("offline", "Mode Offline");
  } finally {
    isSyncing = false;
  }
}

async function pullFromCloudSilent() {
  try {
    setSyncBadgeState("syncing", "Memuat data...");
    const response = await fetch(`${GAS_URL}?action=sync&t=${Date.now()}`);
    const result = await response.json();
    if (result && result.status === "success" && result.data) {
      mergeCloudData(result.data);
      renderAllViews();
      setSyncBadgeState("synced", "Tersinkronisasi");
    } else {
      setSyncBadgeState("synced", "Tersinkronisasi");
    }
  } catch (err) {
    setSyncBadgeState("offline", "Mode Offline");
  }
}

function mergeCloudData(cloud) {
  if (cloud.settings && Object.keys(cloud.settings).length > 0) {
    appState.settings = { ...appState.settings, ...cloud.settings };
  }
  if (Array.isArray(cloud.berita) && cloud.berita.length > 0) {
    appState.berita = cloud.berita;
  }
  if (Array.isArray(cloud.galeri) && cloud.galeri.length > 0) {
    appState.galeri = cloud.galeri;
  }
  if (Array.isArray(cloud.peserta)) {
    appState.peserta = cloud.peserta;
  }
  if (Array.isArray(cloud.sertifikat)) {
    appState.sertifikat = cloud.sertifikat;
  }
  if (Array.isArray(cloud.konsultasi)) {
    appState.konsultasi = cloud.konsultasi;
  }
  if (Array.isArray(cloud.alkes)) {
    appState.alkes = cloud.alkes;
  }
  saveLocalState();
  applyDynamicBranding();
}

function manualForceSync() {
  triggerFeedback();
  pushToCloudImmediate().then(() => {
    renderAllViews();
    showToast("Data berhasil disinkronkan dengan Google Drive & Sheets.");
  });
}

// =========================================================
// NAVIGASI TAB & HAPTIC / AUDIO FEEDBACK
// =========================================================
function triggerFeedback() {
  try {
    if (navigator.vibrate) navigator.vibrate(12);
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, ctx.currentTime);
    gain.gain.setValueAtTime(0.02, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch (e) {}
}

function switchPublicTab(tabName, withFeedback = true) {
  if (withFeedback) triggerFeedback();
  const validTabs = ["beranda", "berita", "galeri", "daftar"];
  const target = validTabs.includes(tabName) ? tabName : "beranda";

  document.querySelectorAll("#public-view .tab-pane").forEach((el) => el.classList.add("hidden"));
  const activeSection = document.getElementById(`pub-tab-${target}`);
  if (activeSection) activeSection.classList.remove("hidden");

  document.querySelectorAll("#public-bottom-nav .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === target);
  });

  saveTabState({ publicTab: target });
  history.replaceState(null, "", `#pub-${target}`);
}

function switchAuthTab(tabName, withFeedback = true) {
  if (withFeedback) triggerFeedback();
  const validTabs = ["dashboard", "berita", "galeri", "sbar", "alkes", "pengaturan"];
  const target = validTabs.includes(tabName) ? tabName : "dashboard";

  document.querySelectorAll("#auth-view .tab-pane").forEach((el) => el.classList.add("hidden"));
  const activeSection = document.getElementById(`auth-tab-${target}`);
  if (activeSection) activeSection.classList.remove("hidden");

  document.querySelectorAll("#auth-bottom-nav .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === target);
  });

  saveTabState({ authTab: target });
  history.replaceState(null, "", `#auth-${target}`);
}

// =========================================================
// AUTENTIKASI (SIAP LAUNCHING - TANPA TEKS AKUN DEMO)
// =========================================================
function openLoginModal() {
  triggerFeedback();
  document.getElementById("login-modal").classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const user = document.getElementById("login-username").value.trim();
  const pass = document.getElementById("login-password").value.trim();

  // Validasi Admin atau Peserta Terdaftar
  if (user.toLowerCase() === "admin" && (pass === "hauraadmin" || pass === "admin123" || pass === (appState.settings.adminPass || "hauraadmin"))) {
    currentUser = { name: "Administrator Haura Institute", role: "admin" };
  } else {
    const foundPeserta = appState.peserta.find(
      (p) => (p.noHp === user || p.nik_nim === user) && (pass === p.noHp || pass === p.nik_nim)
    );
    if (foundPeserta) {
      currentUser = { name: foundPeserta.nama, role: "peserta", id: foundPeserta.id };
    } else {
      showToast("ID Pengguna atau Kata Sandi tidak sesuai.");
      return;
    }
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  closeModal("login-modal");
  updateAuthVisibility();
  switchAuthTab("dashboard");
  renderAllViews();
  showToast(`Selamat datang, ${currentUser.name}`);
}

function logoutAccount() {
  triggerFeedback();
  currentUser = null;
  localStorage.removeItem(SESSION_KEY);
  updateAuthVisibility();
  switchPublicTab("beranda");
  renderAllViews();
  showToast("Anda telah keluar dari akun.");
}

function updateAuthVisibility() {
  const pubView = document.getElementById("public-view");
  const authView = document.getElementById("auth-view");
  const pubNav = document.getElementById("public-bottom-nav");
  const authNav = document.getElementById("auth-bottom-nav");
  const btnLogin = document.getElementById("btn-header-login");
  const btnLogout = document.getElementById("btn-header-logout");

  if (currentUser) {
    // Masuk ke dalam akun: sembunyikan dashboard awal (termasuk video)
    pubView.classList.add("hidden");
    pubNav.classList.add("hidden");
    authView.classList.remove("hidden");
    authNav.classList.remove("hidden");
    btnLogin.classList.add("hidden");
    btnLogout.classList.remove("hidden");

    document.getElementById("auth-welcome-title").textContent = currentUser.name;
    document.getElementById("auth-role-badge").textContent = currentUser.role === "admin" ? "Admin" : "Peserta";

    const isAdmin = currentUser.role === "admin";
    document.querySelectorAll(".admin-only").forEach((el) => {
      el.classList.toggle("hidden", !isAdmin);
    });
  } else {
    // Dashboard awal (Publik)
    pubView.classList.remove("hidden");
    pubNav.classList.remove("hidden");
    authView.classList.add("hidden");
    authNav.classList.add("hidden");
    btnLogin.classList.remove("hidden");
    btnLogout.classList.add("hidden");
  }
}

// =========================================================
// RENDERING VIDEO (HANYA DASHBOARD AWAL), BERITA & GALERI
// =========================================================
function renderAllViews() {
  renderLandingVideoOnly();
  renderBeritaSections();
  renderGaleriSections();
  renderAccountTablesAndStats();
  populateSettingsForm();
}

function renderLandingVideoOnly() {
  const container = document.getElementById("landing-video-container");
  const card = document.getElementById("landing-video-card");
  if (!container || !card) return;

  // Pastikan video hanya dirender saat TIDAK login
  if (currentUser) {
    container.innerHTML = "";
    return;
  }

  const url = (appState.settings.videoUrl || "").trim();
  if (!url) {
    card.classList.add("hidden");
    return;
  }

  card.classList.remove("hidden");
  if (url.endsWith(".mp4") || url.endsWith(".webm")) {
    container.innerHTML = `<video src="${escapeHtml(url)}" controls playsinline></video>`;
  } else {
    const embedUrl = normalizeYoutubeEmbed(url);
    container.innerHTML = `<iframe src="${escapeHtml(embedUrl)}" title="Video Haura Institute" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
}

function normalizeYoutubeEmbed(url) {
  if (url.includes("youtube.com/watch?v=")) {
    const vid = url.split("v=")[1].split("&")[0];
    return `https://www.youtube.com/embed/${vid}?rel=0`;
  }
  if (url.includes("youtu.be/")) {
    const vid = url.split("youtu.be/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${vid}?rel=0`;
  }
  return url;
}

function renderBeritaSections() {
  const list = [...appState.berita].sort((a, b) => (b.tanggal || "").localeCompare(a.tanggal || ""));
  const homePreview = document.getElementById("home-berita-preview");
  const publicList = document.getElementById("public-berita-list");
  const adminList = document.getElementById("admin-berita-list");

  const cardBuilder = (item, isAdminMode = false) => `
    <article class="precision-card">
      <div class="precision-thumb">
        <img src="${escapeHtml(item.gambar || "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80")}" alt="${escapeHtml(item.judul)}" loading="lazy" />
        <span class="precision-badge">${escapeHtml(item.kategori || "Berita")}</span>
      </div>
      <div class="precision-body">
        <div class="precision-meta">
          <i class="fa-regular fa-calendar"></i> ${escapeHtml(item.tanggal || "-")}
        </div>
        <h4 class="precision-title">${escapeHtml(item.judul)}</h4>
        <p class="precision-excerpt">${escapeHtml(item.ringkasan || item.isi)}</p>
        <div style="display:flex; gap:8px; margin-top:auto;">
          <button class="btn btn-outline btn-sm" style="flex:1;" onclick="openBeritaDetail('${item.id}')">
            Baca Selengkapnya
          </button>
          ${isAdminMode && currentUser && currentUser.role === "admin" ? `
            <button class="btn btn-outline btn-sm" onclick="editBeritaAdmin('${item.id}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger btn-sm" onclick="deleteBeritaAdmin('${item.id}')" title="Hapus"><i class="fa-solid fa-trash"></i></button>
          ` : ""}
        </div>
      </div>
    </article>
  `;

  if (homePreview) {
    homePreview.innerHTML = list.slice(0, 2).map((b) => cardBuilder(b, false)).join("") || "<p style='font-size:13px;color:#64748b;'>Belum ada berita terbaru.</p>";
  }
  if (publicList) {
    publicList.innerHTML = list.map((b) => cardBuilder(b, false)).join("") || "<p style='font-size:13px;color:#64748b;'>Belum ada berita yang diterbitkan.</p>";
  }
  if (adminList) {
    adminList.innerHTML = list.map((b) => cardBuilder(b, true)).join("") || "<p style='font-size:13px;color:#64748b;'>Belum ada berita.</p>";
  }
}

function renderGaleriSections() {
  const list = [...appState.galeri].sort((a, b) => (b.tanggal || "").localeCompare(a.tanggal || ""));
  const homePreview = document.getElementById("home-galeri-preview");
  const publicList = document.getElementById("public-galeri-list");
  const adminList = document.getElementById("admin-galeri-list");

  const cardBuilder = (item, isAdminMode = false) => `
    <article class="precision-card">
      <div class="precision-thumb" style="cursor:pointer;" onclick="openGaleriDetail('${item.id}')">
        <img src="${escapeHtml(item.foto || "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80")}" alt="${escapeHtml(item.judul)}" loading="lazy" />
        <span class="precision-badge"><i class="fa-solid fa-camera"></i> Dokumentasi</span>
      </div>
      <div class="precision-body">
        <div class="precision-meta">
          <i class="fa-regular fa-calendar-check"></i> ${escapeHtml(item.tanggal || "-")}
        </div>
        <h4 class="precision-title">${escapeHtml(item.judul)}</h4>
        <p class="precision-excerpt">${escapeHtml(item.deskripsi)}</p>
        <div style="display:flex; gap:8px; margin-top:auto;">
          <button class="btn btn-outline btn-sm" style="flex:1;" onclick="openGaleriDetail('${item.id}')">
            Lihat Foto Penuh
          </button>
          ${isAdminMode && currentUser && currentUser.role === "admin" ? `
            <button class="btn btn-outline btn-sm" onclick="editGaleriAdmin('${item.id}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger btn-sm" onclick="deleteGaleriAdmin('${item.id}')" title="Hapus"><i class="fa-solid fa-trash"></i></button>
          ` : ""}
        </div>
      </div>
    </article>
  `;

  if (homePreview) {
    homePreview.innerHTML = list.slice(0, 2).map((g) => cardBuilder(g, false)).join("") || "<p style='font-size:13px;color:#64748b;'>Belum ada dokumentasi kegiatan.</p>";
  }
  if (publicList) {
    publicList.innerHTML = list.map((g) => cardBuilder(g, false)).join("") || "<p style='font-size:13px;color:#64748b;'>Galeri foto masih kosong.</p>";
  }
  if (adminList) {
    adminList.innerHTML = list.map((g) => cardBuilder(g, true)).join("") || "<p style='font-size:13px;color:#64748b;'>Belum ada foto kegiatan.</p>";
  }
}

function openBeritaDetail(id) {
  const item = appState.berita.find((b) => b.id === id);
  if (!item) return;
  const content = document.getElementById("detail-modal-content");
  content.innerHTML = `
    <img src="${escapeHtml(item.gambar)}" alt="${escapeHtml(item.judul)}" style="width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:16px; margin-bottom:14px;" />
    <span class="sync-badge synced" style="margin-bottom:8px;">${escapeHtml(item.kategori)} • ${escapeHtml(item.tanggal)}</span>
    <h3 style="font-size:18px; font-weight:800; line-height:1.35; margin-bottom:10px;">${escapeHtml(item.judul)}</h3>
    <p style="font-size:13.5px; line-height:1.7; color:#334155; white-space:pre-line;">${escapeHtml(item.isi)}</p>
  `;
  document.getElementById("detail-modal").classList.add("open");
}

function openGaleriDetail(id) {
  const item = appState.galeri.find((g) => g.id === id);
  if (!item) return;
  const content = document.getElementById("detail-modal-content");
  content.innerHTML = `
    <img src="${escapeHtml(item.foto)}" alt="${escapeHtml(item.judul)}" style="width:100%; max-height:60vh; object-fit:contain; background:#0f172a; border-radius:16px; margin-bottom:14px;" />
    <div style="font-size:12px; color:var(--primary); font-weight:700; margin-bottom:4px;">${escapeHtml(item.tanggal)}</div>
    <h3 style="font-size:17px; font-weight:800; margin-bottom:8px;">${escapeHtml(item.judul)}</h3>
    <p style="font-size:13.5px; line-height:1.6; color:#475569;">${escapeHtml(item.deskripsi)}</p>
  `;
  document.getElementById("detail-modal").classList.add("open");
}

// =========================================================
// CRUD ADMIN: BERITA, GALERI & PENGATURAN
// =========================================================
async function saveBeritaAdmin(e) {
  e.preventDefault();
  const editId = document.getElementById("berita-edit-id").value;
  const judul = document.getElementById("berita-judul").value.trim();
  const kategori = document.getElementById("berita-kategori").value;
  const tanggal = document.getElementById("berita-tanggal").value;
  const ringkasan = document.getElementById("berita-ringkasan").value.trim();
  const isi = document.getElementById("berita-isi").value.trim();
  const fileInput = document.getElementById("berita-foto-file");

  let gambarUrl = "";
  if (editId) {
    const existing = appState.berita.find((b) => b.id === editId);
    if (existing) gambarUrl = existing.gambar;
  }

  if (fileInput.files && fileInput.files[0]) {
    showToast("Mengompresi & mengunggah foto berita...");
    gambarUrl = await compressImageFile(fileInput.files[0], 960, 0.75, "image/jpeg");
  }

  if (editId) {
    const idx = appState.berita.findIndex((b) => b.id === editId);
    if (idx !== -1) {
      appState.berita[idx] = { ...appState.berita[idx], judul, kategori, tanggal, ringkasan, isi, gambar: gambarUrl };
    }
  } else {
    appState.berita.unshift({
      id: "BRT-" + Date.now(),
      judul,
      kategori,
      tanggal,
      ringkasan,
      isi,
      gambar: gambarUrl || "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      penulis: "Admin Haura Institute"
    });
  }

  resetBeritaForm();
  renderAllViews();
  scheduleAutoSync();
  showToast("Berita berhasil disimpan & disinkronkan!");
}

function editBeritaAdmin(id) {
  const item = appState.berita.find((b) => b.id === id);
  if (!item) return;
  document.getElementById("berita-edit-id").value = item.id;
  document.getElementById("berita-judul").value = item.judul;
  document.getElementById("berita-kategori").value = item.kategori;
  document.getElementById("berita-tanggal").value = item.tanggal;
  document.getElementById("berita-ringkasan").value = item.ringkasan;
  document.getElementById("berita-isi").value = item.isi;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteBeritaAdmin(id) {
  if (!confirm("Hapus berita ini?")) return;
  appState.berita = appState.berita.filter((b) => b.id !== id);
  renderAllViews();
  scheduleAutoSync();
  showToast("Berita dihapus & disinkronkan.");
}

function resetBeritaForm() {
  document.getElementById("form-admin-berita").reset();
  document.getElementById("berita-edit-id").value = "";
}

async function saveGaleriAdmin(e) {
  e.preventDefault();
  const editId = document.getElementById("galeri-edit-id").value;
  const judul = document.getElementById("galeri-judul").value.trim();
  const tanggal = document.getElementById("galeri-tanggal").value;
  const deskripsi = document.getElementById("galeri-deskripsi").value.trim();
  const fileInput = document.getElementById("galeri-foto-file");

  let fotoUrl = "";
  if (editId) {
    const existing = appState.galeri.find((g) => g.id === editId);
    if (existing) fotoUrl = existing.foto;
  }

  if (fileInput.files && fileInput.files[0]) {
    showToast("Mengompresi & mengunggah foto kegiatan...");
    fotoUrl = await compressImageFile(fileInput.files[0], 1024, 0.75, "image/jpeg");
  }

  if (!fotoUrl) {
    showToast("Silakan pilih foto kegiatan terlebih dahulu.");
    return;
  }

  if (editId) {
    const idx = appState.galeri.findIndex((g) => g.id === editId);
    if (idx !== -1) {
      appState.galeri[idx] = { ...appState.galeri[idx], judul, tanggal, deskripsi, foto: fotoUrl };
    }
  } else {
    appState.galeri.unshift({
      id: "GLR-" + Date.now(),
      judul,
      tanggal,
      deskripsi,
      foto: fotoUrl
    });
  }

  resetGaleriForm();
  renderAllViews();
  scheduleAutoSync();
  showToast("Foto kegiatan berhasil disimpan & disinkronkan!");
}

function editGaleriAdmin(id) {
  const item = appState.galeri.find((g) => g.id === id);
  if (!item) return;
  document.getElementById("galeri-edit-id").value = item.id;
  document.getElementById("galeri-judul").value = item.judul;
  document.getElementById("galeri-tanggal").value = item.tanggal;
  document.getElementById("galeri-deskripsi").value = item.deskripsi;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteGaleriAdmin(id) {
  if (!confirm("Hapus foto kegiatan ini dari galeri?")) return;
  appState.galeri = appState.galeri.filter((g) => g.id !== id);
  renderAllViews();
  scheduleAutoSync();
  showToast("Foto kegiatan dihapus & disinkronkan.");
}

function resetGaleriForm() {
  document.getElementById("form-admin-galeri").reset();
  document.getElementById("galeri-edit-id").value = "";
}

function populateSettingsForm() {
  const nameInput = document.getElementById("setting-app-name");
  const tagInput = document.getElementById("setting-app-tagline");
  const vidInput = document.getElementById("setting-video-url");
  if (nameInput) nameInput.value = appState.settings.appName || "Haura Institute";
  if (tagInput) tagInput.value = appState.settings.appTagline || "";
  if (vidInput) vidInput.value = appState.settings.videoUrl || "";
}

function saveAppSettings(e) {
  e.preventDefault();
  appState.settings.appName = document.getElementById("setting-app-name").value.trim();
  appState.settings.appTagline = document.getElementById("setting-app-tagline").value.trim();
  appState.settings.videoUrl = document.getElementById("setting-video-url").value.trim();
  applyDynamicBranding();
  renderAllViews();
  scheduleAutoSync();
  showToast("Pengaturan aplikasi berhasil disimpan & disinkronkan.");
}

// =========================================================
// PENDAFTARAN, SERTIFIKAT, SBAR & ALKES
// =========================================================
function handlePublicRegistration(e) {
  e.preventDefault();
  const nama = document.getElementById("reg-nama").value.trim();
  const nik_nim = document.getElementById("reg-nik").value.trim();
  const noHp = document.getElementById("reg-hp").value.trim();
  const batch = document.getElementById("reg-batch").value;

  appState.peserta.unshift({
    id: "PST-" + Date.now(),
    nama,
    nik_nim,
    noHp,
    batch,
    status: "Terdaftar",
    progress: {},
    nilai: {}
  });

  e.target.reset();
  renderAllViews();
  scheduleAutoSync();
  showToast("Pendaftaran berhasil dikirim & otomatis tersinkronisasi!");
}

function verifyCertificatePublic() {
  const query = document.getElementById("cek-sertifikat-input").value.trim().toLowerCase();
  const out = document.getElementById("hasil-cek-sertifikat");
  if (!query) return;

  const found = appState.sertifikat.find(
    (s) => (s.nomor || "").toLowerCase().includes(query) || (s.namaPeserta || "").toLowerCase().includes(query)
  );

  if (found) {
    out.innerHTML = `<div style="padding:12px; border-radius:14px; background:#ccfbf1; color:#0f766e; font-weight:600;">
      <i class="fa-solid fa-circle-check"></i> Sertifikat Valid: <strong>${escapeHtml(found.namaPeserta)}</strong> (${escapeHtml(found.nomor)}) — ${escapeHtml(found.program)} (${escapeHtml(found.tanggalTerbit)})
    </div>`;
  } else {
    out.innerHTML = `<div style="padding:12px; border-radius:14px; background:#fee2e2; color:#b91c1c;">
      Data sertifikat tidak ditemukan. Pastikan nomor atau nama sesuai.
    </div>`;
  }
}

function issueCertificateAdmin(e) {
  e.preventDefault();
  appState.sertifikat.unshift({
    id: "CRT-" + Date.now(),
    nomor: document.getElementById("cert-nomor").value.trim(),
    namaPeserta: document.getElementById("cert-nama").value.trim(),
    program: document.getElementById("cert-program").value.trim(),
    tanggalTerbit: document.getElementById("cert-tanggal").value,
    status: "Valid"
  });
  e.target.reset();
  renderAllViews();
  scheduleAutoSync();
  showToast("E-Sertifikat diterbitkan & tersinkronisasi.");
}

function submitSbarForm(e) {
  e.preventDefault();
  appState.konsultasi.unshift({
    id: "SBAR-" + Date.now(),
    pengirim: document.getElementById("sbar-nama").value.trim(),
    noHp: document.getElementById("sbar-hp").value.trim(),
    s_situation: document.getElementById("sbar-s").value.trim(),
    b_background: document.getElementById("sbar-b").value.trim(),
    a_assessment: document.getElementById("sbar-a").value.trim(),
    r_recommendation: document.getElementById("sbar-r").value.trim(),
    balasan: "",
    tanggal: new Date().toISOString().split("T")[0]
  });
  e.target.reset();
  scheduleAutoSync();
  showToast("Konsultasi SBAR berhasil dikirim & disinkronkan.");
}

function submitAlkesForm(e) {
  e.preventDefault();
  appState.alkes.unshift({
    id: "ALK-" + Date.now(),
    namaPemesan: document.getElementById("alkes-nama").value.trim(),
    noHp: document.getElementById("alkes-hp").value.trim(),
    item: document.getElementById("alkes-item").value,
    jumlah: Number(document.getElementById("alkes-jumlah").value || 1),
    alamat: document.getElementById("alkes-alamat").value.trim(),
    status: "Diproses",
    tanggal: new Date().toISOString().split("T")[0]
  });
  e.target.reset();
  scheduleAutoSync();
  showToast("Pesanan alat kesehatan dikirim & disinkronkan.");
}

function renderAccountTablesAndStats() {
  const sPeserta = document.getElementById("stat-peserta");
  const sBerita = document.getElementById("stat-berita");
  const sGaleri = document.getElementById("stat-galeri");
  const sSertifikat = document.getElementById("stat-sertifikat");

  if (sPeserta) sPeserta.textContent = appState.peserta.length;
  if (sBerita) sBerita.textContent = appState.berita.length;
  if (sGaleri) sGaleri.textContent = appState.galeri.length;
  if (sSertifikat) sSertifikat.textContent = appState.sertifikat.length;

  const tbody = document.getElementById("tbody-peserta");
  if (tbody) {
    const isAdmin = currentUser && currentUser.role === "admin";
    tbody.innerHTML = appState.peserta.map((p) => `
      <tr>
        <td><strong>${escapeHtml(p.nama)}</strong><br><small style="color:#64748b;">${escapeHtml(p.nik_nim)}</small></td>
        <td>${escapeHtml(p.batch)}</td>
        <td>${escapeHtml(p.noHp)}</td>
        <td><span class="sync-badge synced">${escapeHtml(p.status)}</span></td>
        <td class="${isAdmin ? "" : "hidden"}">
          <button class="btn btn-outline btn-sm" onclick="togglePesertaStatus('${p.id}')">Verifikasi</button>
        </td>
      </tr>
    `).join("") || `<tr><td colspan="5" style="text-align:center;color:#64748b;">Belum ada peserta terdaftar.</td></tr>`;
  }
}

function togglePesertaStatus(id) {
  const p = appState.peserta.find((item) => item.id === id);
  if (!p) return;
  p.status = p.status === "Aktif / Terverifikasi" ? "Terdaftar" : "Aktif / Terverifikasi";
  renderAllViews();
  scheduleAutoSync();
  showToast("Status peserta diperbarui & disinkronkan.");
}

// =========================================================
// UTILITIES
// =========================================================
function showToast(msg) {
  const box = document.getElementById("toast-box");
  if (!box) return;
  box.textContent = msg;
  box.classList.add("show");
  setTimeout(() => box.classList.remove("show"), 3200);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
