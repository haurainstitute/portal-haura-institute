/* ==========================================================================
   HAURA INSTITUTE - ADDON: ANGKATAN, DISTRIBUSI SOAL & SERTIFIKAT KOLEKTIF
   Kompatibel dengan Firebase RTDB + Google Apps Script fallback (tanpa ubah Code.gs)
   ========================================================================== */
(function () {
  'use strict';

  const hiState = {
    tab: 'batch',
    batchSearch: '',
    batchFilter: '__all__',
    selectedUserIds: new Set(),
    activeExamId: '',
    examUserSearch: '',
    examDraftMode: 'all',
    examDraftTrainings: new Set(),
    examDraftBatches: new Set(),
    examDraftUsers: new Set(),
    certGroupBy: 'batch',
    certGroupVal: '__all__',
    certDateVal: '__all__',
    certIncludeBack: true,
    certOnlyWithNumber: false,
    certSelectedKeys: new Set()
  };

  function hiEsc(str) {
    if (typeof window.escapeHtml === 'function') return window.escapeHtml(String(str ?? ''));
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hiToast(title, msg) {
    if (typeof window.showMicroToast === 'function') {
      window.showMicroToast(title, msg);
    } else {
      alert(title + ': ' + msg);
    }
  }

  function hiGetDB() {
    return (typeof DB !== 'undefined' && DB && typeof DB === 'object') ? DB : {};
  }

  function hiIsAdmin() {
    return typeof currentUser !== 'undefined'
      && currentUser
      && String(currentUser.role || '').toLowerCase() === 'admin';
  }

  function hiSync(col) {
    if (typeof saveLocalDB === 'function') saveLocalDB();
    if (typeof syncCollection === 'function') syncCollection(col);
  }

  function hiParticipants() {
    const db = hiGetDB();
    return (Array.isArray(db.users) ? db.users : [])
      .filter(u => u && String(u.role || '').toLowerCase() !== 'admin');
  }

  function hiGetUserBatch(u) {
    return String((u && (u.batch || u.angkatan)) || '').trim();
  }

  function hiGetUserTraining(u) {
    return String((u && (u.trainingName || u.training || u.pelatihan || u.program || u.trainingId)) || '').trim();
  }

  function hiGetBatches() {
    const db = hiGetDB();
    const s = db.settings || {};
    const fromSettings = Array.isArray(s.batches) ? s.batches : [];
    const set = new Set();
    fromSettings.forEach(b => {
      const name = typeof b === 'object' ? (b && (b.name || b.nama || b.id)) : b;
      if (String(name || '').trim()) set.add(String(name).trim());
    });
    hiParticipants().forEach(u => {
      const b = hiGetUserBatch(u);
      if (b) set.add(b);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'id'));
  }

  function hiGetTrainings() {
    const db = hiGetDB();
    const arr = Array.isArray(db.trainings) ? db.trainings : [];
    const list = [];
    const seen = new Set();

    arr.forEach(t => {
      if (!t || typeof t !== 'object') return;
      const key = String(t.id || t.title || t.name || t.nama || '').trim();
      const label = String(t.title || t.name || t.nama || t.id || '').trim();
      if (label && !seen.has(label.toLowerCase())) {
        seen.add(label.toLowerCase());
        list.push({ id: key, label: label, raw: t });
      }
    });

    hiParticipants().forEach(u => {
      const label = hiGetUserTraining(u);
      if (label && !seen.has(label.toLowerCase())) {
        seen.add(label.toLowerCase());
        list.push({ id: label, label: label, raw: null });
      }
    });

    return list.sort((a, b) => a.label.localeCompare(b.label, 'id'));
  }

  function hiNormDate(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (iso) return `${iso[1]}-${iso[2].padStart(2, '0')}-${iso[3].padStart(2, '0')}`;
    const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    const months = {
      januari: '01', februari: '02', maret: '03', april: '04', mei: '05', juni: '06',
      juli: '07', agustus: '08', september: '09', oktober: '10', november: '11', desember: '12',
      jan: '01', feb: '02', mar: '03', apr: '04', jun: '06', jul: '07', agu: '08', sep: '09', okt: '10', nov: '11', des: '12'
    };
    const indo = s.toLowerCase().match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})/);
    if (indo && months[indo[2]]) {
      return `${indo[3]}-${months[indo[2]]}-${indo[1].padStart(2, '0')}`;
    }
    return s;
  }

  function hiFmtDateId(normKey) {
    if (!normKey) return 'Tanpa Tanggal';
    const m = normKey.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return normKey;
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${parseInt(m[3], 10)} ${months[parseInt(m[2], 10) - 1] || m[2]} ${m[1]}`;
  }

  function hiGetExamTitle(ex) {
    return String((ex && (ex.title || ex.name || ex.nama || ex.judul || ex.id)) || 'Soal Tanpa Judul');
  }

  /* ==================== FILTER AKSES SOAL UNTUK PESERTA ==================== */
  window.hauraCanAccessExam = function (exam, user) {
    if (!exam) return false;
    if (user && String(user.role || '').toLowerCase() === 'admin') return true;
    if (!user) return false;

    const mode = String(exam.targetMode || 'all').toLowerCase();
    if (mode === 'all' || !exam.targetMode) return true;

    if (mode === 'training') {
      const allowed = (Array.isArray(exam.targetTrainings) ? exam.targetTrainings : [])
        .map(v => String(v || '').trim().toLowerCase())
        .filter(Boolean);
      if (allowed.length === 0) return false;
      const userVals = [
        user.trainingId, user.pelatihanId, user.trainingName,
        user.training, user.pelatihan, user.program
      ].map(v => String(v || '').trim().toLowerCase()).filter(Boolean);
      return userVals.some(v => allowed.includes(v));
    }

    if (mode === 'batch') {
      const allowed = (Array.isArray(exam.targetBatches) ? exam.targetBatches : [])
        .map(v => String(v || '').trim().toLowerCase())
        .filter(Boolean);
      if (allowed.length === 0) return false;
      const uBatch = hiGetUserBatch(user).toLowerCase();
      return Boolean(uBatch && allowed.includes(uBatch));
    }

    if (mode === 'users') {
      const allowedIds = (Array.isArray(exam.targetUserIds) ? exam.targetUserIds : [])
        .map(v => String(v || '').trim());
      return allowedIds.includes(String(user.id || '').trim());
    }

    return true;
  };

  /* ==================== STYLES & PRINT ENGINE ==================== */
  function hiInjectStyles() {
    if (document.getElementById('hauraAddonsStyle')) return;
    const style = document.createElement('style');
    style.id = 'hauraAddonsStyle';
    style.textContent = `
      #hiAdminAddonFab {
        position: fixed;
        right: 16px;
        bottom: 84px;
        z-index: 9500;
        border: none;
        border-radius: 999px;
        padding: 10px 15px;
        background: #0f766e;
        color: #fff;
        font-weight: 700;
        font-size: 0.78rem;
        box-shadow: 0 8px 22px rgba(15, 118, 110, 0.35);
        cursor: pointer;
        display: none;
        align-items: center;
        gap: 6px;
      }
      #hiAddonBackdrop {
        position: fixed;
        inset: 0;
        z-index: 99980;
        background: rgba(15, 23, 42, 0.62);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      #hiAddonModal {
        background: #ffffff;
        color: #0f172a;
        width: min(920px, 100%);
        max-height: 92vh;
        border-radius: 16px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
        font-family: Arial, Tahoma, sans-serif;
      }
      .hi-head {
        background: #0f766e;
        color: #fff;
        padding: 12px 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
      }
      .hi-tabs {
        display: flex;
        gap: 6px;
        padding: 8px 12px;
        background: #f1f5f9;
        border-bottom: 1px solid #e2e8f0;
        overflow-x: auto;
      }
      .hi-tab-btn {
        border: 1px solid #cbd5e1;
        background: #fff;
        color: #334155;
        padding: 7px 12px;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }
      .hi-tab-btn.active {
        background: #0f766e;
        color: #fff;
        border-color: #0f766e;
      }
      .hi-body {
        padding: 14px 16px;
        overflow-y: auto;
        flex: 1;
        font-size: 0.8rem;
      }
      .hi-card {
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        border-radius: 12px;
        padding: 11px;
        margin-bottom: 12px;
      }
      .hi-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      .hi-input, .hi-select {
        padding: 7px 10px;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        font-size: 0.78rem;
        background: #fff;
        color: #0f172a;
      }
      .hi-btn {
        border: none;
        border-radius: 8px;
        padding: 7px 12px;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
        background: #0f766e;
        color: #fff;
      }
      .hi-btn-sec { background: #e2e8f0; color: #1e293b; }
      .hi-btn-danger { background: #fee2e2; color: #991b1b; }
      .hi-btn-accent { background: #b45309; color: #fff; }
      .hi-list-box {
        max-height: 290px;
        overflow-y: auto;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        background: #fff;
      }
      .hi-list-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 8px 10px;
        border-bottom: 1px solid #f1f5f9;
        cursor: pointer;
      }
      .hi-list-item:last-child { border-bottom: none; }
      .hi-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        background: #e6fffa;
        border: 1px solid #99f6e4;
        color: #115e59;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 0.72rem;
        font-weight: 700;
      }
      #hauraCollectivePrintRoot { display: none; }

      /* CETAK KOLEKTIF A4 LANDSCAPE */
      .hi-cert-sheet {
        width: 297mm;
        height: 210mm;
        box-sizing: border-box;
        padding: 10mm;
        background: #fff;
        color: #111827;
        page-break-after: always;
        break-after: page;
        overflow: hidden;
        position: relative;
        font-family: Arial, Tahoma, sans-serif;
      }
      .hi-cert-sheet:last-child {
        page-break-after: auto;
        break-after: auto;
      }
      .hi-cert-frame {
        border: 3px double #0f766e;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        padding: 10mm 14mm;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      @media print {
        body.haura-printing-batch > *:not(#hauraCollectivePrintRoot) {
          display: none !important;
        }
        body.haura-printing-batch {
          margin: 0 !important;
          padding: 0 !important;
          background: #fff !important;
        }
        body.haura-printing-batch #hauraCollectivePrintRoot {
          display: block !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function hiEnsureShell() {
    if (!document.getElementById('hiAdminAddonFab')) {
      const fab = document.createElement('button');
      fab.id = 'hiAdminAddonFab';
      fab.type = 'button';
      fab.textContent = '⚙️ Angkatan & Kolektif';
      fab.onclick = () => window.hauraOpenAddonModal('batch');
      document.body.appendChild(fab);
    }

    if (!document.getElementById('hiAddonBackdrop')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'hiAddonBackdrop';
      backdrop.innerHTML = `
        <div id="hiAddonModal" role="dialog" aria-modal="true">
          <div class="hi-head">
            <strong style="font-size:0.9rem;">Kelola Angkatan, Distribusi Soal & Sertifikat Kolektif</strong>
            <button type="button" class="hi-btn" style="background:rgba(255,255,255,0.2);" onclick="window.hiAddonClose()">✕ Tutup</button>
          </div>
          <div class="hi-tabs">
            <button type="button" class="hi-tab-btn" id="hiTabBtn-batch" onclick="window.hiAddonSwitchTab('batch')">👥 Angkatan</button>
            <button type="button" class="hi-tab-btn" id="hiTabBtn-exam" onclick="window.hiAddonSwitchTab('exam')">📝 Distribusi Soal</button>
            <button type="button" class="hi-tab-btn" id="hiTabBtn-cert" onclick="window.hiAddonSwitchTab('cert')">🎓 Sertifikat Kolektif</button>
          </div>
          <div class="hi-body" id="hiAddonBody"></div>
        </div>
      `;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) window.hiAddonClose();
      });
      document.body.appendChild(backdrop);
    }

    if (!document.getElementById('hauraCollectivePrintRoot')) {
      const pr = document.createElement('div');
      pr.id = 'hauraCollectivePrintRoot';
      document.body.appendChild(pr);
    }
  }

  window.hauraOpenAddonModal = function (tabName) {
    if (!hiIsAdmin()) {
      hiToast('Akses Terbatas', 'Menu ini khusus untuk akun Admin.');
      return;
    }
    hiEnsureShell();
    if (tabName) hiState.tab = tabName;
    document.getElementById('hiAddonBackdrop').style.display = 'flex';
    hiRenderActiveTab();
  };
  window.hauraOpenBatchModal = () => window.hauraOpenAddonModal('batch');
  window.hauraOpenExamDistModal = (examId) => {
    if (examId) hiState.activeExamId = String(examId);
    window.hauraOpenAddonModal('exam');
  };
  window.hauraOpenCollectiveCertModal = () => window.hauraOpenAddonModal('cert');

  window.hiAddonClose = function () {
    const bd = document.getElementById('hiAddonBackdrop');
    if (bd) bd.style.display = 'none';
  };

  window.hiAddonSwitchTab = function (tabName) {
    hiState.tab = tabName;
    hiRenderActiveTab();
  };

  function hiRenderActiveTab() {
    ['batch', 'exam', 'cert'].forEach(t => {
      const btn = document.getElementById('hiTabBtn-' + t);
      if (btn) btn.classList.toggle('active', t === hiState.tab);
    });
    const body = document.getElementById('hiAddonBody');
    if (!body) return;
    if (hiState.tab === 'batch') body.innerHTML = hiRenderBatchTab();
    if (hiState.tab === 'exam') body.innerHTML = hiRenderExamTab();
    if (hiState.tab === 'cert') body.innerHTML = hiRenderCertTab();
  }

  /* ==================== TAB 1: MANAJEMEN ANGKATAN ==================== */
  function hiFilteredBatchUsers() {
    const q = hiState.batchSearch.trim().toLowerCase();
    return hiParticipants().filter(u => {
      const b = hiGetUserBatch(u);
      if (hiState.batchFilter === '__none__' && b) return false;
      if (hiState.batchFilter !== '__all__' && hiState.batchFilter !== '__none__' && b !== hiState.batchFilter) return false;
      if (!q) return true;
      const hay = `${u.name || u.fullName || ''} ${u.username || ''} ${u.id || ''} ${hiGetUserTraining(u)} ${b}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function hiRenderBatchTab() {
    const batches = hiGetBatches();
    const list = hiFilteredBatchUsers();
    const targetOpts = batches.map(b => `<option value="${hiEsc(b)}">${hiEsc(b)}</option>`).join('');

    return `
      <div class="hi-card">
        <div style="font-weight:700;margin-bottom:6px;">1. Daftar Master Angkatan</div>
        <div class="hi-row" style="margin-bottom:8px;">
          <input id="hiNewBatchInput" class="hi-input" style="flex:1;min-width:180px;" placeholder="Contoh: Angkatan I - 2026" />
          <button type="button" class="hi-btn" onclick="window.hiAddBatch()">+ Tambah Angkatan</button>
        </div>
        <div class="hi-row">
          ${batches.length ? batches.map(b => `
            <span class="hi-chip">${hiEsc(b)}
              <button type="button" style="border:none;background:none;color:#991b1b;font-weight:700;cursor:pointer;padding:0 2px;" onclick="window.hiRemoveBatch('${hiEsc(b).replace(/'/g, '&#39;')}')">×</button>
            </span>`).join('') : '<span style="color:#64748b;font-size:0.74rem;">Belum ada angkatan. Tambahkan dulu di atas.</span>'}
        </div>
      </div>

      <div class="hi-card">
        <div style="font-weight:700;margin-bottom:6px;">2. Pilih Peserta & Aksi Massal (${hiState.selectedUserIds.size} dicentang)</div>
        <div class="hi-row" style="margin-bottom:8px;">
          <input class="hi-input" style="flex:1;min-width:160px;" placeholder="Cari nama / ID / pelatihan..." value="${hiEsc(hiState.batchSearch)}" oninput="window.hiBatchSearch(this.value)" />
          <select class="hi-select" onchange="window.hiBatchFilterChange(this.value)">
            <option value="__all__" ${hiState.batchFilter === '__all__' ? 'selected' : ''}>Semua Angkatan</option>
            <option value="__none__" ${hiState.batchFilter === '__none__' ? 'selected' : ''}>Belum Ada Angkatan</option>
            ${batches.map(b => `<option value="${hiEsc(b)}" ${hiState.batchFilter === b ? 'selected' : ''}>${hiEsc(b)}</option>`).join('')}
          </select>
          <button type="button" class="hi-btn hi-btn-sec" onclick="window.hiBatchSelectVisible(true)">Pilih Semua</button>
          <button type="button" class="hi-btn hi-btn-sec" onclick="window.hiBatchSelectVisible(false)">Bersihkan</button>
        </div>

        <div class="hi-list-box" style="margin-bottom:10px;">
          ${list.length ? list.map(u => {
            const uid = String(u.id || '');
            const checked = hiState.selectedUserIds.has(uid);
            const b = hiGetUserBatch(u);
            const tr = hiGetUserTraining(u);
            const dt = hiNormDate(u.certDate || u.issueDate || u.tanggalTerbit || '');
            return `
              <label class="hi-list-item">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="window.hiBatchToggleUser('${hiEsc(uid).replace(/'/g, '&#39;')}', this.checked)" />
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:700;">${hiEsc(u.fullName || u.name || u.username || uid)}</div>
                  <div style="font-size:0.72rem;color:#475569;">
                    ID: ${hiEsc(uid)}
                    ${tr ? ' • ' + hiEsc(tr) : ''}
                    ${b ? ' • <strong style="color:#0f766e;">' + hiEsc(b) + '</strong>' : ' • <em>Belum ada angkatan</em>'}
                    ${dt ? ' • Tgl Sertifikat: ' + hiEsc(hiFmtDateId(dt)) : ''}
                  </div>
                </div>
              </label>`;
          }).join('') : '<div style="padding:14px;text-align:center;color:#64748b;">Tidak ada peserta yang cocok.</div>'}
        </div>

        <div class="hi-row" style="margin-bottom:8px;">
          <select id="hiTargetBatchSel" class="hi-select" style="flex:1;min-width:170px;">
            <option value="">-- Pilih Angkatan Tujuan --</option>
            ${targetOpts}
          </select>
          <button type="button" class="hi-btn" onclick="window.hiAssignSelectedToBatch()">Masukkan ke Angkatan</button>
          <button type="button" class="hi-btn hi-btn-danger" onclick="window.hiClearSelectedBatch()">Keluarkan</button>
        </div>

        <div class="hi-row" style="padding-top:8px;border-top:1px dashed #cbd5e1;">
          <label style="font-size:0.74rem;font-weight:700;">Set Tanggal Terbit Massal:</label>
          <input type="date" id="hiMassCertDateInput" class="hi-input" />
          <button type="button" class="hi-btn hi-btn-accent" onclick="window.hiSetMassCertDate()">Terapkan ke Peserta Dicentang</button>
        </div>
      </div>
    `;
  }

  window.hiBatchSearch = (v) => { hiState.batchSearch = v; hiRenderActiveTab(); };
  window.hiBatchFilterChange = (v) => { hiState.batchFilter = v; hiRenderActiveTab(); };
  window.hiBatchToggleUser = (id, checked) => {
    if (checked) hiState.selectedUserIds.add(id); else hiState.selectedUserIds.delete(id);
    hiRenderActiveTab();
  };
  window.hiBatchSelectVisible = (pick) => {
    if (pick) hiFilteredBatchUsers().forEach(u => hiState.selectedUserIds.add(String(u.id || '')));
    else hiState.selectedUserIds.clear();
    hiRenderActiveTab();
  };
  window.hiAddBatch = () => {
    const inp = document.getElementById('hiNewBatchInput');
    const name = String(inp ? inp.value : '').trim();
    if (!name) return hiToast('Kosong', 'Ketik nama angkatan terlebih dahulu.');
    const db = hiGetDB();
    if (!db.settings) db.settings = {};
    const list = hiGetBatches();
    if (!list.includes(name)) list.push(name);
    db.settings.batches = list;
    hiSync('settings');
    hiToast('Tersimpan', `Angkatan "${name}" ditambahkan.`);
    hiRenderActiveTab();
  };
  window.hiRemoveBatch = (name) => {
    if (!confirm(`Hapus "${name}" dari daftar master angkatan? (Data peserta tetap aman)`)) return;
    const db = hiGetDB();
    if (!db.settings) db.settings = {};
    db.settings.batches = hiGetBatches().filter(b => b !== name);
    hiSync('settings');
    if (hiState.batchFilter === name) hiState.batchFilter = '__all__';
    hiRenderActiveTab();
  };
  window.hiAssignSelectedToBatch = () => {
    const sel = document.getElementById('hiTargetBatchSel');
    const batchName = String(sel ? sel.value : '').trim();
    if (!batchName) return hiToast('Pilih Angkatan', 'Pilih angkatan tujuan terlebih dahulu.');
    if (hiState.selectedUserIds.size === 0) return hiToast('Pilih Peserta', 'Centang minimal 1 peserta.');
    let count = 0;
    hiParticipants().forEach(u => {
      if (hiState.selectedUserIds.has(String(u.id || ''))) {
        u.batch = batchName;
        u.angkatan = batchName;
        count++;
      }
    });
    hiSync('users');
    hiToast('Berhasil', `${count} peserta dimasukkan ke ${batchName}.`);
    hiRenderActiveTab();
  };
  window.hiClearSelectedBatch = () => {
    if (hiState.selectedUserIds.size === 0) return hiToast('Pilih Peserta', 'Centang minimal 1 peserta.');
    let count = 0;
    hiParticipants().forEach(u => {
      if (hiState.selectedUserIds.has(String(u.id || ''))) {
        u.batch = '';
        u.angkatan = '';
        count++;
      }
    });
    hiSync('users');
    hiToast('Dikeluarkan', `${count} peserta dikeluarkan dari angkatan.`);
    hiRenderActiveTab();
  };
  window.hiSetMassCertDate = () => {
    const inp = document.getElementById('hiMassCertDateInput');
    const dt = String(inp ? inp.value : '').trim();
    if (!dt) return hiToast('Tanggal Kosong', 'Pilih tanggal terbit sertifikat.');
    if (hiState.selectedUserIds.size === 0) return hiToast('Pilih Peserta', 'Centang minimal 1 peserta.');
    let count = 0;
    hiParticipants().forEach(u => {
      if (hiState.selectedUserIds.has(String(u.id || ''))) {
        u.certDate = dt;
        u.issueDate = dt;
        u.tanggalTerbit = dt;
        count++;
      }
    });
    hiSync('users');
    hiToast('Tanggal Disimpan', `Tanggal terbit ${hiFmtDateId(dt)} diterapkan ke ${count} peserta.`);
    hiRenderActiveTab();
  };

  /* ==================== TAB 2: DISTRIBUSI SOAL EVALUASI ==================== */
  function hiLoadExamDraft(examId) {
    const db = hiGetDB();
    const exams = Array.isArray(db.exams) ? db.exams : [];
    const ex = exams.find(e => String(e.id || '') === String(examId));
    hiState.activeExamId = ex ? String(ex.id) : '';
    hiState.examDraftMode = (ex && ex.targetMode) ? String(ex.targetMode) : 'all';
    hiState.examDraftTrainings = new Set(Array.isArray(ex && ex.targetTrainings) ? ex.targetTrainings.map(String) : []);
    hiState.examDraftBatches = new Set(Array.isArray(ex && ex.targetBatches) ? ex.targetBatches.map(String) : []);
    hiState.examDraftUsers = new Set(Array.isArray(ex && ex.targetUserIds) ? ex.targetUserIds.map(String) : []);
  }

  function hiRenderExamTab() {
    const db = hiGetDB();
    const exams = Array.isArray(db.exams) ? db.exams : [];
    if (!exams.length) {
      return `<div class="hi-card">Belum ada soal evaluasi di <code>DB.exams</code>. Buat soal terlebih dahulu di menu Bank Soal.</div>`;
    }
    if (!hiState.activeExamId || !exams.some(e => String(e.id || '') === hiState.activeExamId)) {
      hiLoadExamDraft(exams[0].id);
    }
    const mode = hiState.examDraftMode;
    const trainings = hiGetTrainings();
    const batches = hiGetBatches();
    const q = hiState.examUserSearch.trim().toLowerCase();
    const users = hiParticipants().filter(u => {
      if (!q) return true;
      return `${u.fullName || u.name || ''} ${u.id || ''} ${hiGetUserBatch(u)} ${hiGetUserTraining(u)}`.toLowerCase().includes(q);
    });

    let targetPanel = `<div style="color:#0f766e;font-weight:700;">Soal ini dapat dikerjakan oleh SEMUA peserta terdaftar.</div>`;
    if (mode === 'training') {
      targetPanel = trainings.length
        ? `<div class="hi-list-box">${trainings.map(t => `
            <label class="hi-list-item">
              <input type="checkbox" ${hiState.examDraftTrainings.has(t.label) || hiState.examDraftTrainings.has(t.id) ? 'checked' : ''}
                onchange="window.hiExamToggleSet('training', '${hiEsc(t.label).replace(/'/g, '&#39;')}', this.checked)" />
              <span><strong>${hiEsc(t.label)}</strong></span>
            </label>`).join('')}</div>`
        : `<div style="color:#64748b;">Belum ada data pelatihan.</div>`;
    } else if (mode === 'batch') {
      targetPanel = batches.length
        ? `<div class="hi-list-box">${batches.map(b => `
            <label class="hi-list-item">
              <input type="checkbox" ${hiState.examDraftBatches.has(b) ? 'checked' : ''}
                onchange="window.hiExamToggleSet('batch', '${hiEsc(b).replace(/'/g, '&#39;')}', this.checked)" />
              <span><strong>${hiEsc(b)}</strong></span>
            </label>`).join('')}</div>`
        : `<div style="color:#64748b;">Belum ada angkatan. Tambahkan di tab <strong>Angkatan</strong>.</div>`;
    } else if (mode === 'users') {
      targetPanel = `
        <input class="hi-input" style="width:100%;margin-bottom:8px;" placeholder="Cari nama peserta..." value="${hiEsc(hiState.examUserSearch)}" oninput="window.hiExamUserSearch(this.value)" />
        <div class="hi-list-box">${users.map(u => {
          const uid = String(u.id || '');
          return `
            <label class="hi-list-item">
              <input type="checkbox" ${hiState.examDraftUsers.has(uid) ? 'checked' : ''}
                onchange="window.hiExamToggleSet('users', '${hiEsc(uid).replace(/'/g, '&#39;')}', this.checked)" />
              <div>
                <strong>${hiEsc(u.fullName || u.name || uid)}</strong>
                <div style="font-size:0.72rem;color:#475569;">${hiEsc(hiGetUserBatch(u) || 'Tanpa angkatan')} • ${hiEsc(hiGetUserTraining(u) || 'Umum')}</div>
              </div>
            </label>`;
        }).join('')}</div>`;
    }

    return `
      <div class="hi-card">
        <div style="font-weight:700;margin-bottom:6px;">1. Pilih Soal Evaluasi / Ujian</div>
        <select class="hi-select" style="width:100%;" onchange="window.hiSelectExam(this.value)">
          ${exams.map(e => `<option value="${hiEsc(e.id)}" ${String(e.id) === hiState.activeExamId ? 'selected' : ''}>${hiEsc(hiGetExamTitle(e))} [${hiEsc(e.targetMode || 'all')}]</option>`).join('')}
        </select>
      </div>

      <div class="hi-card">
        <div style="font-weight:700;margin-bottom:8px;">2. Distribusi Target Peserta</div>
        <div class="hi-row" style="margin-bottom:10px;">
          ${[
            ['all', 'Semua Peserta'],
            ['training', 'Per Pelatihan'],
            ['batch', 'Per Angkatan'],
            ['users', 'Per Peserta']
          ].map(([k, lbl]) => `
            <label class="hi-chip" style="cursor:pointer;background:${mode === k ? '#0f766e' : '#f1f5f9'};color:${mode === k ? '#fff' : '#334155'};border-color:${mode === k ? '#0f766e' : '#cbd5e1'};">
              <input type="radio" name="hiExamMode" ${mode === k ? 'checked' : ''} onchange="window.hiExamModeChange('${k}')" style="margin:0;" />
              ${lbl}
            </label>`).join('')}
        </div>
        ${targetPanel}
        <div style="margin-top:12px;display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" class="hi-btn" onclick="window.hiSaveExamDistribution()">💾 Simpan Distribusi Soal</button>
        </div>
      </div>
    `;
  }

  window.hiSelectExam = (id) => { hiLoadExamDraft(id); hiRenderActiveTab(); };
  window.hiExamModeChange = (mode) => { hiState.examDraftMode = mode; hiRenderActiveTab(); };
  window.hiExamUserSearch = (v) => { hiState.examUserSearch = v; hiRenderActiveTab(); };
  window.hiExamToggleSet = (kind, val, checked) => {
    const set = kind === 'training' ? hiState.examDraftTrainings : (kind === 'batch' ? hiState.examDraftBatches : hiState.examDraftUsers);
    if (checked) set.add(val); else set.delete(val);
  };
  window.hiSaveExamDistribution = () => {
    const db = hiGetDB();
    const exams = Array.isArray(db.exams) ? db.exams : [];
    const ex = exams.find(e => String(e.id || '') === hiState.activeExamId);
    if (!ex) return;
    ex.targetMode = hiState.examDraftMode;
    ex.targetTrainings = Array.from(hiState.examDraftTrainings);
    ex.targetBatches = Array.from(hiState.examDraftBatches);
    ex.targetUserIds = Array.from(hiState.examDraftUsers);
    hiSync('exams');
    hiToast('Tersimpan', `Distribusi soal "${hiGetExamTitle(ex)}" diperbarui.`);
    hiRenderActiveTab();
  };

  /* ==================== TAB 3: CETAK SERTIFIKAT KOLEKTIF ==================== */
  function hiCollectCertRecords() {
    const db = hiGetDB();
    const records = [];

    hiParticipants().forEach(u => {
      const certNo = String(u.certNumber || u.nomorSertifikat || '').trim();
      if (hiState.certOnlyWithNumber && !certNo) return;
      records.push({
        key: 'u_' + String(u.id || ''),
        source: 'users',
        name: String(u.fullName || u.name || u.username || 'Peserta'),
        certNumber: certNo || ('HI/' + new Date().getFullYear() + '/' + String(u.id || '').slice(-4)),
        batch: hiGetUserBatch(u),
        training: hiGetUserTraining(u),
        rawDate: u.certDate || u.issueDate || u.tanggalTerbit || '',
        dateKey: hiNormDate(u.certDate || u.issueDate || u.tanggalTerbit || ''),
        photo: u.photo || u.avatar || u.foto || '',
        competencies: u.competencies || u.kompetensi || null,
        raw: u
      });
    });

    (Array.isArray(db.manual_certificates) ? db.manual_certificates : []).forEach((m, idx) => {
      if (!m || typeof m !== 'object') return;
      const certNo = String(m.certNumber || m.nomorSertifikat || '').trim();
      records.push({
        key: 'm_' + String(m.id || idx),
        source: 'manual',
        name: String(m.fullName || m.name || m.recipient || 'Peserta'),
        certNumber: certNo || ('HI/M/' + (idx + 1)),
        batch: String(m.batch || m.angkatan || '').trim(),
        training: String(m.trainingName || m.training || m.pelatihan || m.program || '').trim(),
        rawDate: m.certDate || m.issueDate || m.tanggalTerbit || '',
        dateKey: hiNormDate(m.certDate || m.issueDate || m.tanggalTerbit || ''),
        photo: m.photo || m.foto || '',
        competencies: m.competencies || m.kompetensi || null,
        raw: m
      });
    });

    return records;
  }

  function hiFilteredCerts() {
    const all = hiCollectCertRecords();
    const byGroup = all.filter(r => {
      if (hiState.certGroupVal === '__all__') return true;
      if (hiState.certGroupBy === 'batch') return r.batch === hiState.certGroupVal;
      if (hiState.certGroupBy === 'training') return r.training === hiState.certGroupVal;
      return true;
    });
    const dateCounts = {};
    byGroup.forEach(r => {
      const k = r.dateKey || '__none__';
      dateCounts[k] = (dateCounts[k] || 0) + 1;
    });
    const finalItems = byGroup.filter(r => {
      if (hiState.certDateVal === '__all__') return true;
      return (r.dateKey || '__none__') === hiState.certDateVal;
    });
    return { all, byGroup, dateCounts, finalItems };
  }

  function hiRenderCertTab() {
    const { all, dateCounts, finalItems } = hiFilteredCerts();
    const groupSet = new Set();
    all.forEach(r => {
      const v = hiState.certGroupBy === 'batch' ? r.batch : r.training;
      if (v) groupSet.add(v);
    });
    const groupList = Array.from(groupSet).sort((a, b) => a.localeCompare(b, 'id'));
    const dateKeys = Object.keys(dateCounts).sort((a, b) => b.localeCompare(a));

    return `
      <div class="hi-card">
        <div style="font-weight:700;margin-bottom:8px;">Filter Kelompok & Kesamaan Tanggal Terbit</div>
        <div class="hi-row" style="margin-bottom:8px;">
          <select class="hi-select" onchange="window.hiCertGroupBy(this.value)">
            <option value="batch" ${hiState.certGroupBy === 'batch' ? 'selected' : ''}>Berdasarkan Angkatan</option>
            <option value="training" ${hiState.certGroupBy === 'training' ? 'selected' : ''}>Berdasarkan Pelatihan</option>
            <option value="all" ${hiState.certGroupBy === 'all' ? 'selected' : ''}>Semua Data</option>
          </select>
          ${hiState.certGroupBy !== 'all' ? `
            <select class="hi-select" style="flex:1;min-width:160px;" onchange="window.hiCertGroupVal(this.value)">
              <option value="__all__" ${hiState.certGroupVal === '__all__' ? 'selected' : ''}>Semua ${hiState.certGroupBy === 'batch' ? 'Angkatan' : 'Pelatihan'}</option>
              ${groupList.map(g => `<option value="${hiEsc(g)}" ${hiState.certGroupVal === g ? 'selected' : ''}>${hiEsc(g)}</option>`).join('')}
            </select>` : ''}
          <select class="hi-select" style="flex:1;min-width:185px;" onchange="window.hiCertDateVal(this.value)">
            <option value="__all__" ${hiState.certDateVal === '__all__' ? 'selected' : ''}>Semua Tanggal Terbit</option>
            ${dateKeys.map(dk => `<option value="${hiEsc(dk)}" ${hiState.certDateVal === dk ? 'selected' : ''}>${dk === '__none__' ? 'Tanpa Tanggal' : hiEsc(hiFmtDateId(dk))} (${dateCounts[dk]} org)</option>`).join('')}
          </select>
        </div>
        <div class="hi-row" style="justify-content:space-between;">
          <div class="hi-row">
            <label style="font-size:0.74rem;display:flex;align-items:center;gap:4px;">
              <input type="checkbox" ${hiState.certIncludeBack ? 'checked' : ''} onchange="window.hiCertOpt('back', this.checked)" />
              Sertakan halaman belakang (Kompetensi)
            </label>
            <label style="font-size:0.74rem;display:flex;align-items:center;gap:4px;">
              <input type="checkbox" ${hiState.certOnlyWithNumber ? 'checked' : ''} onchange="window.hiCertOpt('num', this.checked)" />
              Hanya yang punya No. Sertifikat
            </label>
          </div>
          <div class="hi-row">
            <button type="button" class="hi-btn hi-btn-sec" onclick="window.hiCertSelectAll(true)">Centang Semua</button>
            <button type="button" class="hi-btn hi-btn-sec" onclick="window.hiCertSelectAll(false)">Batal</button>
          </div>
        </div>
      </div>

      <div class="hi-card">
        <div class="hi-list-box" style="margin-bottom:10px;">
          ${finalItems.length ? finalItems.map(r => {
            const checked = hiState.certSelectedKeys.has(r.key);
            return `
              <label class="hi-list-item">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="window.hiCertToggle('${hiEsc(r.key).replace(/'/g, '&#39;')}', this.checked)" />
                <div style="flex:1;">
                  <strong>${hiEsc(r.name)}</strong>
                  <span style="font-size:0.7rem;color:#64748b;"> (${r.source === 'manual' ? 'Manual' : 'Peserta'})</span>
                  <div style="font-size:0.72rem;color:#475569;">
                    No: ${hiEsc(r.certNumber)}
                    ${r.batch ? ' • ' + hiEsc(r.batch) : ''}
                    ${r.training ? ' • ' + hiEsc(r.training) : ''}
                    • Tgl: <strong>${hiEsc(hiFmtDateId(r.dateKey))}</strong>
                  </div>
                </div>
              </label>`;
          }).join('') : '<div style="padding:14px;text-align:center;color:#64748b;">Tidak ada sertifikat pada filter ini.</div>'}
        </div>

        <div class="hi-row" style="justify-content:space-between;">
          <span style="font-size:0.74rem;color:#334155;">Tips: Pada dialog cetak, pilih <strong>Save as PDF</strong> + ukuran <strong>A4 Landscape</strong>.</span>
          <button type="button" class="hi-btn" onclick="window.hiPrintCollectiveCerts()">🖨️ Cetak / Simpan PDF Kolektif (${hiState.certSelectedKeys.size})</button>
        </div>
      </div>
    `;
  }

  window.hiCertGroupBy = (v) => { hiState.certGroupBy = v; hiState.certGroupVal = '__all__'; hiState.certDateVal = '__all__'; hiRenderActiveTab(); };
  window.hiCertGroupVal = (v) => { hiState.certGroupVal = v; hiState.certDateVal = '__all__'; hiRenderActiveTab(); };
  window.hiCertDateVal = (v) => { hiState.certDateVal = v; hiRenderActiveTab(); };
  window.hiCertOpt = (k, checked) => {
    if (k === 'back') hiState.certIncludeBack = checked;
    if (k === 'num') hiState.certOnlyWithNumber = checked;
    hiRenderActiveTab();
  };
  window.hiCertToggle = (k, checked) => {
    if (checked) hiState.certSelectedKeys.add(k); else hiState.certSelectedKeys.delete(k);
    hiRenderActiveTab();
  };
  window.hiCertSelectAll = (pick) => {
    if (pick) hiFilteredCerts().finalItems.forEach(r => hiState.certSelectedKeys.add(r.key));
    else hiState.certSelectedKeys.clear();
    hiRenderActiveTab();
  };

  function hiBuildDefaultCertFront(rec, s) {
    const appName = s.appName || s.institutionName || 'HAURA INSTITUTE';
    const leftName = s.leftSignName || s.founderName || 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.';
    const leftTitle = s.leftSignTitle || 'Master of Trainer';
    const leftSig = s.leftSignature || s.sigLeft || s.ttdKiri || '';
    const rightName = s.rightSignName || s.directorName || 'Riamah, S.Tr.Kep.';
    const rightTitle = s.rightSignTitle || 'Direktur Haura Institute';
    const rightSig = s.rightSignature || s.sigRight || s.ttdKanan || '';
    const logo = s.logo || s.logoUrl || '';
    const stamp = s.stamp || s.stampUrl || s.stempel || '';
    const verifyUrl = `${location.origin}${location.pathname}?verify=${encodeURIComponent(rec.certNumber)}`;
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(verifyUrl)}`;

    return `
      <div class="hi-cert-sheet">
        <div class="hi-cert-frame">
          <div style="text-align:center;">
            ${logo ? `<img src="${hiEsc(logo)}" alt="" style="height:48px;object-fit:contain;margin-bottom:4px;" />` : ''}
            <div style="font-size:13px;font-weight:700;letter-spacing:1px;color:#0f766e;">${hiEsc(appName).toUpperCase()}</div>
            <div style="font-size:28px;font-weight:800;letter-spacing:3px;margin:6px 0 2px;">SERTIFIKAT</div>
            <div style="font-size:12px;color:#475569;">Nomor: <strong>${hiEsc(rec.certNumber)}</strong></div>
          </div>

          <div style="text-align:center;margin:8px 0;">
            <div style="font-size:13px;margin-bottom:6px;">Diberikan kepada:</div>
            <div style="display:flex;align-items:center;justify-content:center;gap:14px;">
              ${rec.photo ? `<img src="${hiEsc(rec.photo)}" alt="" style="width:24mm;height:32mm;object-fit:cover;border:1px solid #94a3b8;" />` : ''}
              <div style="font-size:24px;font-weight:800;border-bottom:2px solid #0f766e;padding:2px 18px;">${hiEsc(rec.name)}</div>
            </div>
            <div style="font-size:13px;margin-top:10px;line-height:1.5;">
              Telah menyelesaikan pelatihan <strong>${hiEsc(rec.training || 'Pelatihan Klinis Haura Institute')}</strong>
              ${rec.batch ? ` (${hiEsc(rec.batch)})` : ''}
              <br/>Diterbitkan pada tanggal <strong>${hiEsc(hiFmtDateId(rec.dateKey))}</strong>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 120px 1fr;align-items:end;gap:12px;text-align:center;font-size:11.5px;">
            <div>
              <div>${hiEsc(leftTitle)}</div>
              <div style="height:52px;display:flex;align-items:center;justify-content:center;">
                ${leftSig ? `<img src="${hiEsc(leftSig)}" alt="" style="max-height:48px;object-fit:contain;" />` : ''}
              </div>
              <div style="font-weight:700;text-decoration:underline;">${hiEsc(leftName)}</div>
            </div>
            <div>
              <img src="${qrSrc}" alt="QR" style="width:74px;height:74px;object-fit:contain;" onerror="this.style.display='none'" />
              <div style="font-size:9px;color:#475569;">Scan Verifikasi</div>
            </div>
            <div style="position:relative;">
              <div>${hiEsc(rightTitle)}</div>
              <div style="height:52px;display:flex;align-items:center;justify-content:center;position:relative;">
                ${stamp ? `<img src="${hiEsc(stamp)}" alt="" style="max-height:52px;opacity:0.65;position:absolute;left:22%;object-fit:contain;" />` : ''}
                ${rightSig ? `<img src="${hiEsc(rightSig)}" alt="" style="max-height:48px;position:relative;object-fit:contain;" />` : ''}
              </div>
              <div style="font-weight:700;text-decoration:underline;">${hiEsc(rightName)}</div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function hiBuildDefaultCertBack(rec) {
    const db = hiGetDB();
    const tr = (Array.isArray(db.trainings) ? db.trainings : []).find(t =>
      t && [t.id, t.title, t.name, t.nama].some(v => v && String(v).toLowerCase() === rec.training.toLowerCase())
    );
    const rawComp = rec.competencies || (tr && (tr.competencies || tr.kompetensi)) || [];
    const items = Array.isArray(rawComp)
      ? rawComp
      : String(rawComp || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);

    return `
      <div class="hi-cert-sheet">
        <div class="hi-cert-frame">
          <div>
            <div style="text-align:center;font-size:18px;font-weight:800;color:#0f766e;margin-bottom:4px;">DAFTAR KOMPETENSI LULUSAN</div>
            <div style="text-align:center;font-size:12px;color:#475569;margin-bottom:14px;">
              ${hiEsc(rec.name)} • ${hiEsc(rec.certNumber)} • ${hiEsc(rec.training || 'Haura Institute')}
            </div>
            ${items.length ? `
              <table style="width:100%;border-collapse:collapse;font-size:11.5px;">
                <thead>
                  <tr style="background:#f1f5f9;">
                    <th style="border:1px solid #94a3b8;padding:6px;width:44px;">No</th>
                    <th style="border:1px solid #94a3b8;padding:6px;text-align:left;">Kompetensi / Materi</th>
                  </tr>
                </thead>
                <tbody>
                  ${items.map((it, idx) => {
                    const txt = typeof it === 'object' ? `${it.code ? it.code + ' - ' : ''}${it.title || it.name || it.kompetensi || ''}` : String(it);
                    return `<tr><td style="border:1px solid #94a3b8;padding:5px;text-align:center;">${idx + 1}</td><td style="border:1px solid #94a3b8;padding:5px;">${hiEsc(txt)}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>` : `<div style="border:1px dashed #94a3b8;padding:18px;text-align:center;color:#475569;">Daftar kompetensi belum diisi untuk pelatihan ini.</div>`}
          </div>
          <div style="font-size:11px;text-align:right;color:#475569;">
            Tanggal Terbit: ${hiEsc(hiFmtDateId(rec.dateKey))}
          </div>
        </div>
      </div>`;
  }

  window.hiPrintCollectiveCerts = function () {
    const { all } = hiFilteredCerts();
    const picked = all.filter(r => hiState.certSelectedKeys.has(r.key));
    if (picked.length === 0) {
      return hiToast('Belum Dipilih', 'Centang minimal 1 sertifikat yang ingin dicetak.');
    }

    const db = hiGetDB();
    const s = db.settings || {};
    const htmlParts = [];

    picked.forEach(rec => {
      if (typeof window.HAURA_CUSTOM_CERT_RENDERER === 'function') {
        htmlParts.push(window.HAURA_CUSTOM_CERT_RENDERER(rec, 'front', s));
        if (hiState.certIncludeBack) htmlParts.push(window.HAURA_CUSTOM_CERT_RENDERER(rec, 'back', s));
      } else {
        htmlParts.push(hiBuildDefaultCertFront(rec, s));
        if (hiState.certIncludeBack) htmlParts.push(hiBuildDefaultCertBack(rec));
      }
    });

    const root = document.getElementById('hauraCollectivePrintRoot');
    root.innerHTML = htmlParts.join('');

    let pageStyle = document.getElementById('hauraPrintPageStyle');
    if (!pageStyle) {
      pageStyle = document.createElement('style');
      pageStyle.id = 'hauraPrintPageStyle';
      document.head.appendChild(pageStyle);
    }
    pageStyle.textContent = '@page { size: A4 landscape; margin: 0; }';

    document.body.classList.add('haura-printing-batch');
    const cleanup = () => {
      document.body.classList.remove('haura-printing-batch');
      if (pageStyle) pageStyle.textContent = '';
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);

    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 2500);
    }, 350);
  };

  /* ==================== INIT ==================== */
  function hiInit() {
    hiInjectStyles();
    hiEnsureShell();
    const refreshFab = () => {
      const fab = document.getElementById('hiAdminAddonFab');
      if (fab) fab.style.display = hiIsAdmin() ? 'inline-flex' : 'none';
    };
    refreshFab();
    setInterval(refreshFab, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hiInit);
  } else {
    hiInit();
  }
})();
if (typeof window.enableBiometricLogin !== 'function') {
  window.enableBiometricLogin = function () {
    if (typeof showMicroToast === 'function') {
      showMicroToast('Biometrik', 'Fitur login sidik jari belum diaktifkan pada build ini.');
    } else {
      alert('Fitur login sidik jari belum diaktifkan pada build ini.');
    }
  };
}

