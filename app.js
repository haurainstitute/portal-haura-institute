/**
 * ============================================================================
 * HAURA INSTITUTE PORTAL & HAI LINK - CORE ENGINE (v4.0)
 * ============================================================================
 * Fitur Lengkap:
 * 1. E-Book & Modul HTML Interaktif Full-Screen (Upload .html / Tempel Kode HTML,
 *    Daftar Isi Otomatis & Internal Anchor, Zoom, Fullscreen API, Cetak).
 * 2. Anamnesis Digital (Hak Akses Individual per Peserta oleh Admin, 21 Diagnosa
 *    Medis, 30 Diagnosa Perawat SDKI-SLKI-SIKI, 1.194 Tanda & Gejala, Input
 *    Hasil Lab & Radiologi, Observasi-Terapeutik-Edukasi-Kolaborasi, SOAP/PDF).
 * 3. HAI Link + Berita Kredibel Indonesia (Subscribe Media Kesehatan, Olahraga,
 *    Politik, Ekonomi, Teknologi) + Share Langsung ke Facebook + WhatsApp Web
 *    Tampilan Ponsel Ringkas.
 * 4. Atomic Registration ('registerUser') + Cloud Merge + Filter Peserta +
 *    Sertifikat Digital Presisi (A4/A5/F4) + QR + Shop Alkes + HAI Music.
 */

const STORAGE_KEY = 'haura_institute_master_db_v2';
const SESSION_KEY = 'haura_institute_session_v2';
const DB_CFG = window.HAURA_DB_CONFIG || {};

const SAMPLE_HTML_BOOK = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Panduan Interaktif Kegawatdaruratan & Interpretasi TTV-EKG</title>
<style>
  body { font-family: 'Segoe UI', Tahoma, sans-serif; margin: 0; padding: 0; background: #f8fafc; color: #0f172a; line-height: 1.65; }
  header { background: linear-gradient(135deg, #0f4c81, #0d9488); color: #fff; padding: 28px 20px; text-align: center; }
  nav.toc { background: #ffffff; max-width: 860px; margin: -18px auto 20px; padding: 18px 22px; border-radius: 16px; box-shadow: 0 10px 25px rgba(15,23,42,0.1); border: 1px solid #e2e8f0; }
  nav.toc h3 { margin: 0 0 10px; color: #0f4c81; font-size: 1rem; }
  nav.toc a { display: inline-block; margin: 4px 6px 4px 0; padding: 6px 12px; background: #eff6ff; color: #0f4c81; border-radius: 999px; text-decoration: none; font-size: 0.84rem; font-weight: 600; }
  nav.toc a:hover { background: #0f4c81; color: #fff; }
  main { max-width: 860px; margin: 0 auto 50px; padding: 0 16px; }
  section { background: #fff; padding: 22px; border-radius: 16px; margin-bottom: 18px; border: 1px solid #e2e8f0; }
  h2 { color: #0f4c81; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; margin-top: 0; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 0.9rem; }
  th, td { border: 1px solid #cbd5e1; padding: 9px 11px; text-align: left; }
  th { background: #0f4c81; color: #fff; }
  .quiz-btn { padding: 8px 14px; border: none; border-radius: 8px; background: #0d9488; color: #fff; font-weight: 700; cursor: pointer; margin-top: 8px; }
</style>
</head>
<body>
  <header>
    <div style="font-size:0.78rem;letter-spacing:1px;opacity:0.85;">MODUL INTERAKTIF HAURA INSTITUTE</div>
    <h1 style="margin:6px 0;">Panduan Kegawatdaruratan Klinis & Interpretasi TTV-EKG</h1>
    <p style="margin:0;opacity:0.9;font-size:0.9rem;">Gunakan Daftar Isi di bawah untuk melompat langsung ke setiap bab materi.</p>
  </header>

  <nav class="toc">
    <h3>📑 Daftar Isi Interaktif</h3>
    <a href="#bab-1">Bab 1: Pengkajian Primer ABCDE</a>
    <a href="#bab-2">Bab 2: Nilai Kritis Tanda-Tanda Vital</a>
    <a href="#bab-3">Bab 3: Dasar Interpretasi EKG 12-Lead</a>
    <a href="#bab-4">Bab 4: Latihan Kasus Cepat</a>
  </nav>

  <main>
    <section id="bab-1">
      <h2>Bab 1: Pengkajian Primer ABCDE</h2>
      <p>Setiap pasien gawat darurat wajib dievaluasi secara sistematis menggunakan pendekatan <strong>ABCDE</strong>:</p>
      <ul>
        <li><strong>A (Airway):</strong> Pastikan jalan napas paten, waspadai sumbatan benda asing, sekret, atau edema laring, disertai proteksi servikal pada trauma.</li>
        <li><strong>B (Breathing):</strong> Nilai frekuensi napas, simetri dinding dada, penggunaan otot bantu napas, bunyi paru, dan saturasi oksigen (SpO2).</li>
        <li><strong>C (Circulation):</strong> Evaluasi frekuensi & kualitas nadi, tekanan darah, akral, Capillary Refill Time (CRT &lt; 2 detik), dan kontrol perdarahan aktif.</li>
        <li><strong>D (Disability):</strong> Nilai tingkat kesadaran dengan Glasgow Coma Scale (GCS), ukuran & reaksi pupil, serta kadar glukosa darah sewaktu.</li>
        <li><strong>E (Exposure):</strong> Periksa seluruh permukaan tubuh dari cedera tersembunyi sambil mencegah hipotermia.</li>
      </ul>
    </section>

    <section id="bab-2">
      <h2>Bab 2: Nilai Kritis Tanda-Tanda Vital Dewasa</h2>
      <table>
        <thead>
          <tr><th>Parameter</th><th>Rentang Normal</th><th>Tanda Bahaya (Red Flag)</th></tr>
        </thead>
        <tbody>
          <tr><td>Tekanan Darah</td><td>90/60 – 120/80 mmHg</td><td>Sistolik &lt; 90 mmHg (Syok) atau &ge; 180/120 mmHg (Krisis)</td></tr>
          <tr><td>Frekuensi Nadi</td><td>60 – 100 x/menit</td><td>&lt; 50 x/menit (Bradikardia berat) atau &gt; 130 x/menit</td></tr>
          <tr><td>Frekuensi Napas</td><td>12 – 20 x/menit</td><td>&lt; 10 x/menit atau &gt; 24 x/menit (Distres Napas)</td></tr>
          <tr><td>Saturasi Oksigen</td><td>95% – 100%</td><td>&lt; 92% (Hipoksemia akut)</td></tr>
          <tr><td>Suhu Tubuh</td><td>36,5°C – 37,5°C</td><td>&lt; 35,5°C (Hipotermia) atau &gt; 39,5°C (Hiperpireksia)</td></tr>
        </tbody>
      </table>
    </section>

    <section id="bab-3">
      <h2>Bab 3: Dasar Interpretasi EKG 12-Lead</h2>
      <p>Langkah cepat membaca EKG: <strong>Irama</strong> (reguler/ireguler), <strong>Frekuensi</strong> (300 / jumlah kotak besar R-R), <strong>Gelombang P</strong> (diikuti QRS), <strong>Interval PR</strong> (0,12–0,20 detik), <strong>Kompleks QRS</strong> (&lt; 0,12 detik), dan <strong>Segmen ST</strong> (elevasi/depresi pada sandapan berpasangan).</p>
    </section>

    <section id="bab-4">
      <h2>Bab 4: Uji Pemahaman Interaktif</h2>
      <p><strong>Kasus:</strong> Pasien datang dengan nyeri dada kiri menjalar ke lengan kiri, keringat dingin, dan ST-Elevasi pada sadapan V1–V4. Tindakan kolaborasi awal yang tepat adalah?</p>
      <button class="quiz-btn" onclick="document.getElementById('quiz-ans').style.display='block'">Lihat Jawaban & Rasional</button>
      <div id="quiz-ans" style="display:none;margin-top:10px;padding:12px;background:#ecfdf5;border-left:4px solid #059669;border-radius:8px;">
        <strong>Jawaban Tepat:</strong> Aktivasi protokol Sindrom Koroner Akut (MONACO: Oksigen bila SpO2 &lt;90%, Nitrat sublingual bila TD sistolik &gt;90 mmHg, Aspirin kunyah 160-320 mg, Clopidogrel, pemantauan EKG kontinu, dan persiapan reperfusi/PCI segera).
      </div>
    </section>
  </main>
</body>
</html>`;

const INDONESIAN_MEDIA_CATALOG = [
  {
    id: 'antara-kesehatan',
    name: 'ANTARA News Kesehatan',
    category: 'Kesehatan',
    rssUrl: 'https://www.antaranews.com/rss/humaniora.xml',
    badgeColor: '#0d9488'
  },
  {
    id: 'cnn-kesehatan',
    name: 'CNN Indonesia Kesehatan',
    category: 'Kesehatan',
    rssUrl: 'https://www.cnnindonesia.com/gaya-hidup/rss',
    badgeColor: '#dc2626'
  },
  {
    id: 'antara-olahraga',
    name: 'ANTARA News Olahraga',
    category: 'Olahraga',
    rssUrl: 'https://www.antaranews.com/rss/olahraga.xml',
    badgeColor: '#2563eb'
  },
  {
    id: 'cnn-olahraga',
    name: 'CNN Indonesia Olahraga',
    category: 'Olahraga',
    rssUrl: 'https://www.cnnindonesia.com/olahraga/rss',
    badgeColor: '#1d4ed8'
  },
  {
    id: 'antara-politik',
    name: 'ANTARA Politik & Nasional',
    category: 'Politik',
    rssUrl: 'https://www.antaranews.com/rss/politik.xml',
    badgeColor: '#7c3aed'
  },
  {
    id: 'cnn-nasional',
    name: 'CNN Indonesia Nasional',
    category: 'Politik',
    rssUrl: 'https://www.cnnindonesia.com/nasional/rss',
    badgeColor: '#9333ea'
  },
  {
    id: 'cnbc-ekonomi',
    name: 'CNBC Indonesia Ekonomi',
    category: 'Ekonomi',
    rssUrl: 'https://www.cnbcindonesia.com/market/rss',
    badgeColor: '#d97706'
  },
  {
    id: 'antara-ekonomi',
    name: 'ANTARA News Ekonomi',
    category: 'Ekonomi',
    rssUrl: 'https://www.antaranews.com/rss/ekonomi.xml',
    badgeColor: '#b45309'
  },
  {
    id: 'antara-tekno',
    name: 'ANTARA News Teknologi',
    category: 'Teknologi',
    rssUrl: 'https://www.antaranews.com/rss/tekno.xml',
    badgeColor: '#0f4c81'
  }
];

function makeNewsBannerSvg(title, category, color = '#0f4c81') {
  const shortCat = encodeURIComponent(category || 'BERITA');
  const shortTitle = encodeURIComponent((title || 'Berita Indonesia').slice(0, 34));
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 340'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='${encodeURIComponent(color)}'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='340' fill='url(%23g)'/%3E%3Ccircle cx='560' cy='60' r='110' fill='rgba(255,255,255,0.08)'/%3E%3Crect x='32' y='36' width='130' height='30' rx='15' fill='rgba(255,255,255,0.2)'/%3E%3Ctext x='97' y='56' font-family='sans-serif' font-size='14' font-weight='bold' fill='white' text-anchor='middle'%3E${shortCat}%3C/text%3E%3Ctext x='32' y='190' font-family='sans-serif' font-size='26' font-weight='bold' fill='white'%3E${shortTitle}%3C/text%3E%3Ctext x='32' y='295' font-family='sans-serif' font-size='15' fill='rgba(255,255,255,0.78)'%3EHAI Link News Reader • Media Kredibel Indonesia%3C/text%3E%3C/svg%3E`;
}

const FALLBACK_INDO_NEWS = [
  {
    id: 'IND-NWS-1',
    mediaId: 'antara-kesehatan',
    mediaName: 'ANTARA News Kesehatan',
    category: 'Kesehatan',
    title: 'Kemenkes Perkuat Standar Kompetensi Tenaga Keperawatan & Layanan Primer Nasional',
    summary: 'Penguatan kapasitas tenaga kesehatan dalam pengkajian klinis terstandar, perawatan luka modern, dan kegawatdaruratan menjadi prioritas layanan rumah sakit serta puskesmas.',
    image: makeNewsBannerSvg('Penguatan Kompetensi Klinis Perawat', 'KESEHATAN', '#0d9488'),
    pubDate: new Date().toISOString(),
    link: 'https://www.antaranews.com/humaniora'
  },
  {
    id: 'IND-NWS-2',
    mediaId: 'cnn-kesehatan',
    mediaName: 'CNN Indonesia Kesehatan',
    category: 'Kesehatan',
    title: 'Pencegahan Komplikasi Ulkus Diabetikum dengan Deteksi Dini & Perawatan Modern',
    summary: 'Kontrol kadar glukosa darah, pemeriksaan neuropati perifer berkala, serta pemilihan modern dressing terbukti menurunkan risiko amputasi pada pasien diabetes.',
    image: makeNewsBannerSvg('Deteksi Dini & Perawatan Luka DM', 'KESEHATAN', '#dc2626'),
    pubDate: new Date().toISOString(),
    link: 'https://www.cnnindonesia.com/gaya-hidup'
  },
  {
    id: 'IND-NWS-3',
    mediaId: 'antara-olahraga',
    mediaName: 'ANTARA News Olahraga',
    category: 'Olahraga',
    title: 'Persiapan Timnas Indonesia & Jadwal Kompetisi Sepak Bola Nasional Terbaru',
    summary: 'Pemusatan latihan tim nasional dan evaluasi kebugaran fisik atlet terus dipantau tim medis olahraga menjelang laga internasional.',
    image: makeNewsBannerSvg('Update Olahraga & Timnas Indonesia', 'OLAHRAGA', '#2563eb'),
    pubDate: new Date().toISOString(),
    link: 'https://www.antaranews.com/olahraga'
  },
  {
    id: 'IND-NWS-4',
    mediaId: 'antara-politik',
    mediaName: 'ANTARA Politik & Nasional',
    category: 'Politik',
    title: 'Kebijakan Transformasi Digital Pelayanan Publik & Regulasi Profesi Kesehatan',
    summary: 'Pemerintah bersama organisasi profesi membahas percepatan digitalisasi layanan pendidikan dan sertifikasi tenaga medis di seluruh Indonesia.',
    image: makeNewsBannerSvg('Kebijakan Nasional & Regulasi Kesehatan', 'POLITIK', '#7c3aed'),
    pubDate: new Date().toISOString(),
    link: 'https://www.antaranews.com/politik'
  },
  {
    id: 'IND-NWS-5',
    mediaId: 'cnbc-ekonomi',
    mediaName: 'CNBC Indonesia Ekonomi',
    category: 'Ekonomi',
    title: 'Pertumbuhan Industri Alat Kesehatan Dalam Negeri & Peluang Wirausaha Klinik',
    summary: 'Permintaan instrumen medis dan bahan habis pakai klinis meningkat seiring ekspansi layanan homecare dan praktik mandiri tenaga kesehatan.',
    image: makeNewsBannerSvg('Ekonomi & Industri Alkes Nasional', 'EKONOMI', '#d97706'),
    pubDate: new Date().toISOString(),
    link: 'https://www.cnbcindonesia.com/market'
  },
  {
    id: 'IND-NWS-6',
    mediaId: 'antara-tekno',
    mediaName: 'ANTARA News Teknologi',
    category: 'Teknologi',
    title: 'Pemanfaatan Sistem Rekam Klinis Digital & Kecerdasan Buatan di Fasilitas Kesehatan',
    summary: 'Integrasi anamnesis digital berbasis standar diagnosa membantu tenaga kesehatan mendokumentasikan asuhan lebih cepat dan akurat.',
    image: makeNewsBannerSvg('Teknologi Digital & AI Kesehatan', 'TEKNOLOGI', '#0f4c81'),
    pubDate: new Date().toISOString(),
    link: 'https://www.antaranews.com/tekno'
  }
];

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
      certBgImage: '',
      anamnesisAllowedUsers: []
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
        anamnesisAccess: true,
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
        content: 'Selamat datang di Portal Haura Institute & HAI Link! Kini tersedia E-Book HTML Full-Screen, Anamnesis Digital (21 Diagnosa Medis & 30 Diagnosa Keperawatan SDKI-SLKI-SIKI), Berita Media Kredibel Indonesia, serta WhatsApp Web terintegrasi.',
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
        id: 'BK-002',
        title: 'Panduan Interaktif Kegawatdaruratan & Interpretasi TTV-EKG (HTML Full-Screen)',
        author: 'Ns. Ahmad Fudhali, S.Kep., M.Tr.Kep.',
        category: 'Gawat Darurat & Kritis',
        accessTarget: 'all',
        allowedUserIds: [],
        isHtml: true,
        summary: 'Modul HTML interaktif lengkap dengan Daftar Isi navigasi cepat, tabel nilai kritis TTV, interpretasi EKG 12-lead, dan kuis kasus.',
        content: SAMPLE_HTML_BOOK
      },
      {
        id: 'BK-001',
        title: 'Panduan Praktis Modern Wound Care & Manajemen Luka Kronis',
        author: 'Tim Klinis Haura Institute',
        category: 'Keperawatan Medikal Bedah',
        accessTarget: 'all',
        allowedUserIds: [],
        isHtml: false,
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
    anamnesis_records: [],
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
  participantFilter: {
    search: '',
    status: 'all',
    gender: 'all',
    batch: 'all'
  },
  // Book Full-Screen Reader state
  bookReader: {
    activeBookId: null,
    zoom: 1.0
  },
  // Anamnesis Digital state
  anamnesis: {
    subTab: 'assess', // 'assess' | 'history' | 'access'
    selectedSymptomIds: [],
    symptomSearch: '',
    symptomSystem: 'all',
    symptomType: 'all',
    accessSearch: '',
    accessFilter: 'all',
    lastResult: null
  },
  // HAI Link state
  haiLink: {
    subTab: 'feed', // 'feed' | 'news' | 'waweb'
    subscribedMediaIds: [
      'antara-kesehatan',
      'cnn-kesehatan',
      'antara-olahraga',
      'antara-politik',
      'cnbc-ekonomi',
      'antara-tekno'
    ],
    newsCategoryFilter: 'all',
    newsArticles: [...FALLBACK_INDO_NEWS],
    isLoadingNews: false,
    waPhoneTab: 'contacts', // 'contacts' | 'live'
    waSearch: ''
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

function normalizeWaPhone(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  else if (!digits.startsWith('62') && digits.startsWith('8')) digits = '62' + digits;
  return digits;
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
      if (!Array.isArray(state.db.users) || state.db.users.length === 0) {
        state.db.users = base.users;
      }
      state.db.users = state.db.users.map((u) => ({
        ...u,
        status: u.role === 'admin' ? 'active' : (u.status || 'active'),
        gender: u.gender || 'Laki-laki',
        batch: normalizeBatchNumber(u.batch),
        anamnesisAccess: u.role === 'admin' ? true : Boolean(u.anamnesisAccess)
      }));
    }
    const savedSubs = JSON.parse(localStorage.getItem('haura_hai_media_subs_v1') || 'null');
    if (Array.isArray(savedSubs)) {
      state.haiLink.subscribedMediaIds = savedSubs;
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
        'finance', 'exams', 'exam_results', 'consultations', 'anamnesis_records',
        'future_invest', 'news', 'gallery', 'shop_items', 'shop_orders',
        'meetings', 'manual_certificates'
      ];
      listCols.forEach((col) => {
        if (Array.isArray(remote[col])) {
          if (col === 'users') {
            const mergedUsers = mergeArrayById(state.db.users, remote.users).map((u) => ({
              ...u,
              status: u.role === 'admin' ? 'active' : (u.status || 'active'),
              gender: u.gender || 'Laki-laki',
              batch: normalizeBatchNumber(u.batch),
              anamnesisAccess: u.role === 'admin' ? true : Boolean(u.anamnesisAccess)
            }));
            state.db.users = mergedUsers;
          } else if (remote[col].length > 0) {
            state.db[col] = mergeArrayById(state.db[col], remote[col]);
          }
        }
      });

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
      renderBottomDock();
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

  await syncFromCloud(false);

  if (state.currentUser) {
    enterWorkspace();
  } else {
    renderLandingView();
  }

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

  const galGrid = document.getElementById('landing-gallery-grid');
  if (galGrid) {
    galGrid.innerHTML = (state.db.gallery || []).map((g) => `
      <div class="gallery-tile">
        <img src="${esc(g.image)}" alt="${esc(g.caption)}" />
        <div class="gallery-tile-caption">${esc(g.caption || '')}</div>
      </div>
    `).join('') || '<div class="card-box" style="grid-column:1/-1;font-size:0.84rem;color:var(--text-muted);">Dokumentasi pelatihan klinis Haura Institute.</div>';
  }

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
// MODALS: LOGIN, REGISTRASI PESERTA, VERIFIKASI
// ----------------------------------------------------------------------------
function openModal(html, wide = false) {
  const modal = document.getElementById('global-modal');
  const body = document.getElementById('global-modal-body');
  body.style.maxWidth = wide ? '860px' : '580px';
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

  await syncFromCloud(false);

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
    status: 'pending',
    anamnesisAccess: false,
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
    { id: 'anamnesis', icon: '🩺', label: 'Anamnesis' },
    { id: 'ebooks', icon: '📚', label: 'Buku HTML' },
    { id: 'hailink', icon: '💬', label: 'HAI Link' },
    { id: 'trainings', icon: '🎓', label: 'Pelatihan' },
    { id: 'certificates', icon: '📜', label: 'Sertifikat' },
    { id: 'telenursing', icon: '📋', label: 'SOAP/SBAR' },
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
  else if (tab === 'anamnesis') renderAnamnesisDigitalTab(mount);
  else if (tab === 'ebooks') renderEbooksTab(mount);
  else if (tab === 'hailink') renderHaiLinkTab(mount);
  else if (tab === 'trainings') renderTrainingsTab(mount);
  else if (tab === 'certificates') renderCertificatesTab(mount);
  else if (tab === 'telenursing') renderTelenursingTab(mount);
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
  const anamnesisCount = participants.filter((x) => hasAnamnesisAccess(x)).length;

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
        <div class="num" style="color:#0d9488;">${anamnesisCount}</div>
        <div class="lbl">Akses Anamnesis</div>
      </div>
      <div class="stat-mini-card">
        <div class="num">${(state.db.books || []).length}</div>
        <div class="lbl">Buku & Modul HTML</div>
      </div>
    </div>

    <div class="card-box">
      <h3 style="font-size:1rem;margin-bottom:10px;">Akses Cepat Layanan Unggulan</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;">
        <button class="btn btn-primary" onclick="switchTab('anamnesis')">🩺 Anamnesis Digital</button>
        <button class="btn btn-accent" onclick="switchTab('ebooks')">📚 Buku HTML Full-Screen</button>
        <button class="btn btn-outline" onclick="switchTab('hailink')">💬 HAI Link & Berita</button>
        <button class="btn btn-outline" onclick="openWaWebPhoneModal()">📱 WhatsApp Web Ponsel</button>
        ${isAdmin ? `<button class="btn btn-outline" onclick="switchTab('participants')">👥 Kelola Peserta</button>` : ''}
        <button class="btn btn-outline" onclick="switchTab('certificates')">📜 Sertifikat & ID Card</button>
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
// TAB 2: MANAJEMEN PESERTA & PERSETUJUAN ADMIN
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

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Peserta & Kontak</th>
              <th>Gender & Angkatan</th>
              <th>Status & Hak Fitur</th>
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

              const hasAnam = hasAnamnesisAccess(u);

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
                  <td>
                    ${badgeHtml}
                    <div style="margin-top:4px;">
                      <span class="badge ${hasAnam ? 'badge-info' : 'badge-warning'}" style="font-size:0.66rem;">
                        ${hasAnam ? '🩺 Anamnesis Aktif' : '🔒 Anamnesis Terkunci'}
                      </span>
                    </div>
                  </td>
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
                      <button class="btn btn-sm ${hasAnam ? 'btn-accent' : 'btn-outline'}" onclick="toggleUserAnamnesisAccess('${u.id}')">
                        ${hasAnam ? '🩺 Cabut Anamnesis' : '🩺 Beri Anamnesis'}
                      </button>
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
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Nomor Sertifikat (Opsional)</label>
            <input type="text" id="adm-u-cert" class="form-control" placeholder="001/HI-CERT/XII/2026" />
          </div>
          <div class="form-group">
            <label class="form-label">Hak Akses Anamnesis Digital</label>
            <select id="adm-u-anamnesis" class="form-control">
              <option value="false">Tidak Aktif (Default)</option>
              <option value="true">Aktif (Diberi Akses)</option>
            </select>
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Simpan Peserta</button>
      </form>
    </div>
  `);
}

function openAdminEditUserModal(userId) {
  const u = state.db.users.find((x) => x.id === userId);
  if (!u) return;
  const hasAnam = hasAnamnesisAccess(u);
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
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Nomor Sertifikat</label>
            <input type="text" id="adm-u-cert" class="form-control" value="${esc(u.certNumber || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label">Hak Akses Anamnesis Digital</label>
            <select id="adm-u-anamnesis" class="form-control">
              <option value="false" ${!hasAnam ? 'selected' : ''}>Tidak Aktif</option>
              <option value="true" ${hasAnam ? 'selected' : ''}>Aktif (Diberi Akses)</option>
            </select>
          </div>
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
  const anamFlag = document.getElementById('adm-u-anamnesis').value === 'true';

  const userObj = {
    ...(old || {}),
    id: existingId || uid('USR'),
    regNumber: old ? old.regNumber : `HI-${new Date().getFullYear()}-A${batch}-${seq}`,
    name: document.getElementById('adm-u-name').value.trim(),
    gender: document.getElementById('adm-u-gender').value,
    batch: String(batch),
    status: document.getElementById('adm-u-status').value,
    anamnesisAccess: anamFlag,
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
// TAB 3: ANAMNESIS DIGITAL (21 DIAGNOSA MEDIS, 30 SDKI/SLKI/SIKI, 1.194 GEJALA,
//        LAB & RADIOLOGI + HAK AKSES INDIVIDUAL PER PESERTA)
// ----------------------------------------------------------------------------
function hasAnamnesisAccess(user) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  if (user.anamnesisAccess === true) return true;
  const list = (state.db.settings && state.db.settings.anamnesisAllowedUsers) || [];
  return Array.isArray(list) && list.includes(user.id);
}

async function toggleUserAnamnesisAccess(userId) {
  const idx = state.db.users.findIndex((u) => u.id === userId);
  if (idx === -1) return;
  const nextVal = !hasAnamnesisAccess(state.db.users[idx]);
  const updated = {
    ...state.db.users[idx],
    anamnesisAccess: nextVal,
    updatedAt: new Date().toISOString()
  };
  state.db.users[idx] = updated;

  const allowedSet = new Set(state.db.settings.anamnesisAllowedUsers || []);
  if (nextVal) allowedSet.add(userId);
  else allowedSet.delete(userId);
  state.db.settings.anamnesisAllowedUsers = Array.from(allowedSet);

  saveLocalDB();
  renderActiveTab();
  await pushSingleItemToCloud('users', updated);
  await pushCollectionMergeToCloud('settings', state.db.settings);
  showMicroToast(
    nextVal
      ? `Hak akses Anamnesis Digital DIBERIKAN kepada ${updated.name}.`
      : `Hak akses Anamnesis Digital DICABUT dari ${updated.name}.`,
    nextVal ? '#059669' : '#d97706'
  );
}

async function setBulkAnamnesisAccess(grantAll) {
  const allowedIds = [];
  state.db.users = state.db.users.map((u) => {
    if (u.role === 'admin') return { ...u, anamnesisAccess: true };
    const activeEligible = u.status === 'active';
    const nextVal = grantAll ? activeEligible : false;
    if (nextVal) allowedIds.push(u.id);
    return { ...u, anamnesisAccess: nextVal, updatedAt: new Date().toISOString() };
  });
  state.db.settings.anamnesisAllowedUsers = allowedIds;
  saveLocalDB();
  renderActiveTab();
  await pushCollectionMergeToCloud('users', state.db.users);
  await pushCollectionMergeToCloud('settings', state.db.settings);
  showMicroToast(grantAll ? 'Akses Anamnesis Digital diaktifkan untuk semua peserta aktif.' : 'Semua akses peserta direset.');
}

function requestAnamnesisAccessFromAdmin() {
  const u = state.currentUser;
  const s = state.db.settings;
  const adminWa = normalizeWaPhone(s.orgPhone || '087780082550');
  const msg = `Assalamualaikum Admin ${s.orgName},\n\nSaya *${u.name}* (${u.regNumber || u.id}, Angkatan ${normalizeBatchNumber(u.batch)}) ingin memesan / mengajukan pembukaan hak akses fitur *Anamnesis Digital* pada portal ${s.orgName}.\n\nTerima kasih.`;
  showMicroToast('Membuka WhatsApp ke Admin untuk pemesanan akses Anamnesis Digital...');
  window.open(`https://api.whatsapp.com/send?phone=${adminWa}&text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

function renderAnamnesisDigitalTab(mount) {
  const u = state.currentUser;
  const isAdmin = u.role === 'admin';
  const allowed = hasAnamnesisAccess(u);
  const adb = window.HAURA_ANAMNESIS_DB || { medicalDiagnoses: [], nursingDiagnoses: [], symptoms: [] };

  if (!allowed) {
    mount.innerHTML = `
      <div class="card-box" style="text-align:center;padding:28px 18px;">
        <div style="width:64px;height:64px;border-radius:20px;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:2rem;margin:0 auto 12px;">🩺</div>
        <span class="badge badge-warning" style="margin-bottom:8px;">FITUR PREMIUM / HAK AKSES KHUSUS</span>
        <h3 style="font-size:1.2rem;margin-bottom:8px;">Anamnesis Digital Klinis Terpadu</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);max-width:560px;margin:0 auto 16px;line-height:1.6;">
          Sistem pendukung keputusan klinis profesional dengan <strong>${adb.medicalDiagnoses.length} Diagnosa Medis</strong>, <strong>${adb.nursingDiagnoses.length} Diagnosa Keperawatan (SDKI, SLKI, SIKI)</strong>, <strong>${adb.symptoms.length.toLocaleString('id-ID')} Tanda & Gejala</strong>, serta analisis <strong>Hasil Laboratorium & Radiologi</strong> lengkap dengan rencana <strong>Observasi, Terapeutik, Edukasi & Kolaborasi</strong>.
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="requestAnamnesisAccessFromAdmin()">📲 Pesan / Ajukan Hak Akses ke Admin</button>
          <button class="btn btn-outline" onclick="manualForceSync()">↻ Cek Status Akses Saya</button>
        </div>
      </div>
    `;
    return;
  }

  const sub = state.anamnesis.subTab || 'assess';
  const participants = state.db.users.filter((x) => x.role !== 'admin');
  const grantedCount = participants.filter((x) => hasAnamnesisAccess(x)).length;

  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.1rem;">🩺 Anamnesis Digital — Asuhan Klinis & Keperawatan</h3>
          <p style="font-size:0.78rem;color:var(--text-muted);">
            Database: <strong>${adb.medicalDiagnoses.length} Diagnosa Medis</strong> &bull; <strong>${adb.nursingDiagnoses.length} Diagnosa Perawat (SDKI-SLKI-SIKI)</strong> &bull; <strong>${adb.symptoms.length.toLocaleString('id-ID')} Tanda & Gejala</strong>
          </p>
        </div>
        <div class="anamnesis-subnav" style="margin-bottom:0;">
          <button class="btn btn-sm ${sub === 'assess' ? 'btn-primary' : 'btn-outline'}" onclick="switchAnamnesisSubTab('assess')">🩺 Pengkajian & Diagnosa</button>
          <button class="btn btn-sm ${sub === 'history' ? 'btn-primary' : 'btn-outline'}" onclick="switchAnamnesisSubTab('history')">📂 Riwayat Rekam (${(state.db.anamnesis_records || []).length})</button>
          ${isAdmin ? `<button class="btn btn-sm ${sub === 'access' ? 'btn-accent' : 'btn-outline'}" onclick="switchAnamnesisSubTab('access')">🔑 Hak Akses Peserta (${grantedCount}/${participants.length})</button>` : ''}
        </div>
      </div>

      ${sub === 'access' && isAdmin ? renderAnamnesisAccessManagerHTML(participants) : ''}
      ${sub === 'history' ? renderAnamnesisHistoryHTML() : ''}
      ${sub === 'assess' ? renderAnamnesisFormHTML(adb) : ''}
    </div>
  `;
}

function switchAnamnesisSubTab(sub) {
  state.anamnesis.subTab = sub;
  renderActiveTab();
}

function renderAnamnesisAccessManagerHTML(participants) {
  const q = (state.anamnesis.accessSearch || '').toLowerCase();
  const flt = state.anamnesis.accessFilter || 'all';

  const list = participants.filter((p) => {
    const ok = hasAnamnesisAccess(p);
    if (flt === 'granted' && !ok) return false;
    if (flt === 'locked' && ok) return false;
    if (q) {
      const hay = `${p.name} ${p.email} ${p.regNumber} ${p.batch} ${p.institution}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div style="padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <div>
          <strong style="font-size:0.94rem;">Pengaturan Hak Akses Individual Peserta</strong>
          <div style="font-size:0.76rem;color:var(--text-muted);">Pilih nama peserta yang memesan fitur Anamnesis Digital untuk memberikan atau mencabut akses secara langsung.</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-success btn-sm" onclick="setBulkAnamnesisAccess(true)">✓ Beri Akses Semua Aktif</button>
          <button class="btn btn-outline btn-sm" onclick="setBulkAnamnesisAccess(false)">Reset Semua</button>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:12px;">
        <input type="text" class="form-control" placeholder="Ketik nama peserta yang mau diberi akses..." value="${esc(state.anamnesis.accessSearch)}" oninput="state.anamnesis.accessSearch=this.value;renderActiveTab();" />
        <select class="form-control" onchange="state.anamnesis.accessFilter=this.value;renderActiveTab();">
          <option value="all" ${flt === 'all' ? 'selected' : ''}>Tampilkan: Semua Peserta (${participants.length})</option>
          <option value="granted" ${flt === 'granted' ? 'selected' : ''}>Sudah Diberi Akses</option>
          <option value="locked" ${flt === 'locked' ? 'selected' : ''}>Belum Diberi Akses</option>
        </select>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;">
        ${list.length === 0 ? '<div style="color:var(--text-muted);font-size:0.84rem;">Tidak ada peserta ditemukan.</div>' : list.map((p) => {
          const granted = hasAnamnesisAccess(p);
          return `
            <div style="padding:12px;border-radius:14px;background:var(--bg-card-subtle);border:1.5px solid ${granted ? 'var(--accent)' : 'var(--border-subtle)'};display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.name)}</div>
                <div style="font-size:0.72rem;color:var(--text-muted);">Angkatan ${esc(normalizeBatchNumber(p.batch))} &bull; ${esc(p.institution || p.email)}</div>
                <span class="badge ${granted ? 'badge-success' : 'badge-warning'}" style="margin-top:4px;">${granted ? '✓ Akses Diberikan' : 'Belum Aktif'}</span>
              </div>
              <button class="btn btn-sm ${granted ? 'btn-danger' : 'btn-primary'}" onclick="toggleUserAnamnesisAccess('${p.id}')">
                ${granted ? 'Cabut' : '+ Beri Akses'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderAnamnesisFormHTML(adb) {
  const systems = Array.from(new Set(adb.symptoms.map((s) => s.system)));
  const q = (state.anamnesis.symptomSearch || '').trim().toLowerCase();
  const sysFilter = state.anamnesis.symptomSystem || 'all';
  const typeFilter = state.anamnesis.symptomType || 'all';
  const selectedSet = new Set(state.anamnesis.selectedSymptomIds);

  const filteredSymptoms = adb.symptoms.filter((s) => {
    if (sysFilter !== 'all' && s.system !== sysFilter) return false;
    if (typeFilter !== 'all' && s.type !== typeFilter) return false;
    if (q && !s.text.toLowerCase().includes(q) && !s.system.toLowerCase().includes(q)) return false;
    return true;
  });

  const selectedObjects = adb.symptoms.filter((s) => selectedSet.has(s.id));

  return `
    <div style="border-top:1px solid var(--border-subtle);padding-top:12px;">
      <!-- BAGIAN 1: IDENTITAS PASIEN & TANDA VITAL -->
      <h4 style="font-size:0.94rem;color:var(--primary);margin-bottom:8px;">1. Identitas Pasien & Tanda-Tanda Vital (TTV)</h4>
      <div class="grid-3">
        <div class="form-group">
          <label class="form-label">Nama / Inisial Pasien</label>
          <input type="text" id="anam-pt-name" class="form-control" placeholder="Contoh: Tn. R (56 Th)" />
        </div>
        <div class="form-group">
          <label class="form-label">Usia & Jenis Kelamin</label>
          <input type="text" id="anam-pt-age" class="form-control" placeholder="56 Tahun / Laki-laki" />
        </div>
        <div class="form-group">
          <label class="form-label">No. RM / Ruang Rawat</label>
          <input type="text" id="anam-pt-rm" class="form-control" placeholder="RM-2026-01 / IGD / Poli" />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Keluhan Utama & Riwayat Singkat</label>
        <input type="text" id="anam-pt-chief" class="form-control" placeholder="Contoh: Sesak napas memberat sejak 2 hari disertai batuk berdahak kental dan demam" />
      </div>

      <div class="lab-grid-compact" style="margin-bottom:16px;">
        <div class="lab-field-box">
          <label>TD Sistolik (mmHg)</label>
          <input type="number" id="anam-td-sys" placeholder="120" />
        </div>
        <div class="lab-field-box">
          <label>TD Diastolik (mmHg)</label>
          <input type="number" id="anam-td-dia" placeholder="80" />
        </div>
        <div class="lab-field-box">
          <label>Nadi (x/menit)</label>
          <input type="number" id="anam-hr" placeholder="84" />
        </div>
        <div class="lab-field-box">
          <label>Pernapasan RR (x/mnt)</label>
          <input type="number" id="anam-rr" placeholder="20" />
        </div>
        <div class="lab-field-box">
          <label>Suhu Tubuh (°C)</label>
          <input type="number" step="0.1" id="anam-temp" placeholder="36.8" />
        </div>
        <div class="lab-field-box">
          <label>SpO2 (%)</label>
          <input type="number" id="anam-spo2" placeholder="98" />
        </div>
        <div class="lab-field-box">
          <label>GCS (E-V-M)</label>
          <input type="text" id="anam-gcs" placeholder="E4V5M6 (15)" />
        </div>
        <div class="lab-field-box">
          <label>Skala Nyeri (0–10)</label>
          <input type="number" min="0" max="10" id="anam-pain" placeholder="0" />
        </div>
      </div>

      <!-- BAGIAN 2: PEMILIHAN 1.194 TANDA & GEJALA (DS & DO) -->
      <h4 style="font-size:0.94rem;color:var(--primary);margin-bottom:6px;">
        2. Tanda & Gejala Klinis (${adb.symptoms.length.toLocaleString('id-ID')} Database Gejala DS & DO)
      </h4>
      <div class="grid-3" style="margin-bottom:8px;">
        <input type="text" class="form-control" placeholder="Cari gejala (mis: sesak, batuk, nyeri dada, luka, edema...)" value="${esc(state.anamnesis.symptomSearch)}" oninput="updateAnamnesisSymptomFilter('symptomSearch', this.value)" />
        <select class="form-control" onchange="updateAnamnesisSymptomFilter('symptomSystem', this.value)">
          <option value="all" ${sysFilter === 'all' ? 'selected' : ''}>Semua Sistem Organ (14 Sistem)</option>
          ${systems.map((sys) => `<option value="${esc(sys)}" ${sysFilter === sys ? 'selected' : ''}>${esc(sys)}</option>`).join('')}
        </select>
        <select class="form-control" onchange="updateAnamnesisSymptomFilter('symptomType', this.value)">
          <option value="all" ${typeFilter === 'all' ? 'selected' : ''}>Semua Data (DS & DO)</option>
          <option value="Subjektif (DS)" ${typeFilter === 'Subjektif (DS)' ? 'selected' : ''}>Data Subjektif (DS)</option>
          <option value="Objektif (DO)" ${typeFilter === 'Objektif (DO)' ? 'selected' : ''}>Data Objektif (DO)</option>
        </select>
      </div>

      <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:6px;">
        Menampilkan <strong>${filteredSymptoms.length}</strong> tanda & gejala &bull; Terpilih: <strong>${selectedObjects.length}</strong> gejala
        ${selectedObjects.length > 0 ? `<button type="button" class="btn btn-outline btn-sm" style="padding:2px 8px;margin-left:6px;" onclick="clearSelectedSymptoms()">Hapus Pilihan</button>` : ''}
      </div>

      <div id="anam-symptom-pool" class="symptom-chip-pool">
        ${filteredSymptoms.slice(0, 120).map((s) => {
          const isSel = selectedSet.has(s.id);
          return `
            <div class="symptom-option-card ${isSel ? 'selected' : ''}" onclick="toggleAnamnesisSymptom('${s.id}')">
              <input type="checkbox" ${isSel ? 'checked' : ''} style="margin-top:2px;pointer-events:none;" />
              <div>
                <span class="badge ${s.type.includes('Subjektif') ? 'badge-info' : 'badge-success'}" style="font-size:0.62rem;padding:1px 6px;">${s.type.includes('Subjektif') ? 'DS' : 'DO'}</span>
                <span style="margin-left:4px;">${esc(s.text)}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${filteredSymptoms.length > 120 ? `<div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;">Menampilkan 120 hasil teratas. Ketik kata kunci pada kolom pencarian untuk mempersempit dari ${filteredSymptoms.length} gejala.</div>` : ''}

      <div id="anam-selected-chips" class="selected-symptom-pills">
        ${selectedObjects.map((s) => `
          <span class="sym-pill-tag">
            <span>${esc(s.text)}</span>
            <button type="button" onclick="toggleAnamnesisSymptom('${s.id}')">✕</button>
          </span>
        `).join('')}
      </div>

      <div class="form-group" style="margin-top:10px;">
        <label class="form-label">Catatan Pemeriksaan Fisik Tambahan (Head-to-Toe)</label>
        <textarea id="anam-phys-notes" class="form-control" rows="2" placeholder="Contoh: Auskultasi paru ronkhi basah kasar basal kanan, CRT 3 detik, edema pitting +2 pretibial..."></textarea>
      </div>

      <!-- BAGIAN 3: DATA PENUNJANG (HASIL LAB & RADIOLOGI) -->
      <h4 style="font-size:0.94rem;color:var(--primary);margin:14px 0 8px;">3. Pengisian Data Penunjang (Hasil Laboratorium & Radiologi)</h4>
      <div class="lab-grid-compact" style="margin-bottom:10px;">
        <div class="lab-field-box"><label>Hemoglobin (12–16 g/dL)</label><input type="number" step="0.1" id="lab-hb" placeholder="g/dL" /></div>
        <div class="lab-field-box"><label>Leukosit (4.000–11.000 /µL)</label><input type="number" id="lab-wbc" placeholder="/µL" /></div>
        <div class="lab-field-box"><label>Trombosit (150k–450k /µL)</label><input type="number" id="lab-plt" placeholder="/µL" /></div>
        <div class="lab-field-box"><label>Hematokrit (37–48 %)</label><input type="number" step="0.1" id="lab-ht" placeholder="%" /></div>
        <div class="lab-field-box"><label>GDS (70–140 mg/dL)</label><input type="number" id="lab-gds" placeholder="mg/dL" /></div>
        <div class="lab-field-box"><label>HbA1c (&lt; 6.5 %)</label><input type="number" step="0.1" id="lab-hba1c" placeholder="%" /></div>
        <div class="lab-field-box"><label>Ureum (10–50 mg/dL)</label><input type="number" id="lab-ureum" placeholder="mg/dL" /></div>
        <div class="lab-field-box"><label>Kreatinin (0.6–1.3 mg/dL)</label><input type="number" step="0.1" id="lab-cr" placeholder="mg/dL" /></div>
        <div class="lab-field-box"><label>Natrium (135–145 mEq/L)</label><input type="number" id="lab-na" placeholder="mEq/L" /></div>
        <div class="lab-field-box"><label>Kalium (3.5–5.0 mEq/L)</label><input type="number" step="0.1" id="lab-k" placeholder="mEq/L" /></div>
        <div class="lab-field-box"><label>Albumin (3.5–5.0 g/dL)</label><input type="number" step="0.1" id="lab-alb" placeholder="g/dL" /></div>
        <div class="lab-field-box"><label>SGOT / SGPT (&lt; 40 U/L)</label><input type="number" id="lab-sgot" placeholder="U/L" /></div>
        <div class="lab-field-box"><label>CRP (&lt; 5 mg/L)</label><input type="number" step="0.1" id="lab-crp" placeholder="mg/L" /></div>
        <div class="lab-field-box"><label>pH Arteri (7.35–7.45)</label><input type="number" step="0.01" id="lab-ph" placeholder="7.40" /></div>
        <div class="lab-field-box"><label>PaO2 (80–100 mmHg)</label><input type="number" id="lab-pao2" placeholder="mmHg" /></div>
        <div class="lab-field-box"><label>PaCO2 (35–45 mmHg)</label><input type="number" id="lab-paco2" placeholder="mmHg" /></div>
      </div>

      <div style="background:var(--bg-card-subtle);border:1px solid var(--border-subtle);border-radius:12px;padding:12px;margin-bottom:12px;">
        <label class="form-label" style="margin-bottom:6px;">Hasil Radiologi & Pemeriksaan Diagnostik</label>
        <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:0.8rem;margin-bottom:8px;">
          <label style="cursor:pointer;"><input type="checkbox" id="rad-thorax" /> Foto Thorax (Rontgen Dada)</label>
          <label style="cursor:pointer;"><input type="checkbox" id="rad-usg" /> USG Abdomen / Doppler</label>
          <label style="cursor:pointer;"><input type="checkbox" id="rad-ct" /> CT-Scan / MRI</label>
          <label style="cursor:pointer;"><input type="checkbox" id="rad-ekg" /> EKG 12-Lead</label>
          <label style="cursor:pointer;"><input type="checkbox" id="rad-echo" /> Echocardiography</label>
        </div>
        <textarea id="anam-rad-notes" class="form-control" rows="2" placeholder="Tuliskan hasil bacaan radiologi / EKG / lab tambahan (contoh: Foto thorax tampak infiltrat parakardial kanan, EKG sinus takikardia / ST elevasi V1-V4)..."></textarea>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" onclick="runAnamnesisClinicalEngine()">⚡ Proses Analisis Diagnosa Medis & Perawat (SDKI-SLKI-SIKI)</button>
        <button type="button" class="btn btn-outline" onclick="resetAnamnesisForm()">Reset Form</button>
      </div>

      <div id="anamnesis-result-mount" style="margin-top:16px;">
        ${state.anamnesis.lastResult ? renderAnamnesisResultCard(state.anamnesis.lastResult) : ''}
      </div>
    </div>
  `;
}

function updateAnamnesisSymptomFilter(key, val) {
  state.anamnesis[key] = val;
  renderActiveTab();
}

function toggleAnamnesisSymptom(symId) {
  const set = new Set(state.anamnesis.selectedSymptomIds);
  if (set.has(symId)) set.delete(symId);
  else set.add(symId);
  state.anamnesis.selectedSymptomIds = Array.from(set);
  renderActiveTab();
}

function clearSelectedSymptoms() {
  state.anamnesis.selectedSymptomIds = [];
  renderActiveTab();
}

function resetAnamnesisForm() {
  state.anamnesis.selectedSymptomIds = [];
  state.anamnesis.lastResult = null;
  renderActiveTab();
}

function runAnamnesisClinicalEngine() {
  const adb = window.HAURA_ANAMNESIS_DB;
  if (!adb) return;

  const ptName = (document.getElementById('anam-pt-name')?.value || '').trim() || 'Pasien Anonim';
  const ptAge = (document.getElementById('anam-pt-age')?.value || '').trim() || '-';
  const ptRm = (document.getElementById('anam-pt-rm')?.value || '').trim() || '-';
  const chief = (document.getElementById('anam-pt-chief')?.value || '').trim();
  const physNotes = (document.getElementById('anam-phys-notes')?.value || '').trim();
  const radNotes = (document.getElementById('anam-rad-notes')?.value || '').trim();

  const tdSys = Number(document.getElementById('anam-td-sys')?.value || 0);
  const tdDia = Number(document.getElementById('anam-td-dia')?.value || 0);
  const hr = Number(document.getElementById('anam-hr')?.value || 0);
  const rr = Number(document.getElementById('anam-rr')?.value || 0);
  const temp = Number(document.getElementById('anam-temp')?.value || 0);
  const spo2 = Number(document.getElementById('anam-spo2')?.value || 0);
  const gcs = (document.getElementById('anam-gcs')?.value || '').trim();
  const pain = Number(document.getElementById('anam-pain')?.value || 0);

  // Collect Lab Values & Detect Abnormalities
  const labFlags = [];
  const labSummary = [];
  const checkLab = (id, label, unit, lowThr, highThr, lowKey, highKey) => {
    const raw = document.getElementById(id)?.value;
    if (raw === '' || raw === null || raw === undefined) return;
    const val = Number(raw);
    if (isNaN(val)) return;
    let status = 'Normal';
    if (lowThr !== null && val < lowThr) {
      status = 'Rendah ↓';
      if (lowKey) labFlags.push(lowKey);
    } else if (highThr !== null && val > highThr) {
      status = 'Tinggi ↑';
      if (highKey) labFlags.push(highKey);
    }
    labSummary.push({ label, val: `${val} ${unit}`, status });
  };

  checkLab('lab-hb', 'Hemoglobin', 'g/dL', 12, 17, 'hb_low', null);
  checkLab('lab-wbc', 'Leukosit', '/µL', 4000, 11000, 'leukosit_low', 'leukosit_high');
  checkLab('lab-plt', 'Trombosit', '/µL', 150000, 450000, 'trombosit_low', null);
  checkLab('lab-ht', 'Hematokrit', '%', 36, 48, 'ht_low', 'ht_high');
  checkLab('lab-gds', 'GDS', 'mg/dL', 70, 180, null, 'gds_high');
  checkLab('lab-hba1c', 'HbA1c', '%', null, 6.5, null, 'hba1c_high');
  checkLab('lab-ureum', 'Ureum', 'mg/dL', null, 50, null, 'ureum_high');
  checkLab('lab-cr', 'Kreatinin', 'mg/dL', null, 1.3, null, 'kreatinin_high');
  checkLab('lab-na', 'Natrium', 'mEq/L', 135, 145, 'natrium_low', null);
  checkLab('lab-k', 'Kalium', 'mEq/L', 3.5, 5.0, 'kalium_low', 'kalium_high');
  checkLab('lab-alb', 'Albumin', 'g/dL', 3.5, null, 'albumin_low', null);
  checkLab('lab-sgot', 'SGOT/SGPT', 'U/L', null, 45, null, 'sgot_high');
  checkLab('lab-crp', 'CRP', 'mg/L', null, 5, null, 'crp_high');
  checkLab('lab-ph', 'pH Arteri', '', 7.35, 7.45, 'ph_low', null);
  checkLab('lab-pao2', 'PaO2', 'mmHg', 80, null, 'pao2_low', null);
  checkLab('lab-paco2', 'PaCO2', 'mmHg', null, 45, null, 'paco2_high');

  const radFlags = [];
  const radChecked = [];
  if (document.getElementById('rad-thorax')?.checked) { radFlags.push('foto_thorax'); radChecked.push('Foto Thorax'); }
  if (document.getElementById('rad-usg')?.checked) { radFlags.push('usg_abdomen'); radChecked.push('USG Abdomen/Doppler'); }
  if (document.getElementById('rad-ct')?.checked) { radFlags.push('ct_scan'); radChecked.push('CT-Scan/MRI'); }
  if (document.getElementById('rad-ekg')?.checked) { radFlags.push('ekg'); radChecked.push('EKG 12-Lead'); }
  if (document.getElementById('rad-echo')?.checked) { radFlags.push('echo'); radChecked.push('Echocardiography'); }

  // Build unified clinical token pool from selected symptoms, TTV, free text, lab, and radiology
  const selectedSymptoms = adb.symptoms.filter((s) => state.anamnesis.selectedSymptomIds.includes(s.id));
  const clinicalTokens = [];
  selectedSymptoms.forEach((s) => {
    clinicalTokens.push(s.text.toLowerCase());
    (s.tags || []).forEach((t) => clinicalTokens.push(t.toLowerCase()));
  });

  const ttvAlerts = [];
  if (tdSys >= 140 || tdDia >= 90) { clinicalTokens.push('hipertensi', 'tekanan darah tinggi', 'td sistolik'); ttvAlerts.push(`Hipertensi (${tdSys}/${tdDia} mmHg)`); }
  if (tdSys > 0 && tdSys < 90) { clinicalTokens.push('hipotensi', 'td rendah', 'td sistolik rendah'); ttvAlerts.push(`Hipotensi (${tdSys}/${tdDia} mmHg)`); }
  if (hr > 100) { clinicalTokens.push('takikardia', 'frekuensi nadi meningkat'); ttvAlerts.push(`Takikardia (${hr} x/mnt)`); }
  if (hr > 0 && hr < 60) { clinicalTokens.push('bradikardia'); ttvAlerts.push(`Bradikardia (${hr} x/mnt)`); }
  if (rr > 20) { clinicalTokens.push('takipnea', 'sesak napas', 'dispnea'); ttvAlerts.push(`Takipnea (${rr} x/mnt)`); }
  if (temp >= 37.8) { clinicalTokens.push('demam', 'suhu tubuh tinggi', 'demam tinggi'); ttvAlerts.push(`Hipertermia (${temp}°C)`); }
  if (temp > 0 && temp < 36.0) { clinicalTokens.push('hipotermia', 'suhu tubuh rendah'); ttvAlerts.push(`Hipotermia (${temp}°C)`); }
  if (spo2 > 0 && spo2 < 95) { clinicalTokens.push('spo2 turun', 'hipoksia'); ttvAlerts.push(`Hipoksemia (SpO2 ${spo2}%)`); }
  if (pain >= 3) { clinicalTokens.push('nyeri', 'skala nyeri'); ttvAlerts.push(`Nyeri Skala ${pain}/10`); }

  const freeTextBlob = `${chief} ${physNotes} ${radNotes}`.toLowerCase();

  // Score 21 Medical Diagnoses
  const medScored = adb.medicalDiagnoses.map((md) => {
    let score = 0;
    const matchedEvidence = [];

    (md.keywords || []).forEach((kw) => {
      const k = kw.toLowerCase();
      if (clinicalTokens.some((tok) => tok.includes(k)) || freeTextBlob.includes(k)) {
        score += 14;
        matchedEvidence.push(kw);
      }
    });
    (md.labKeys || []).forEach((lk) => {
      if (labFlags.includes(lk)) {
        score += 18;
        matchedEvidence.push(`Lab: ${lk.replace('_', ' ').toUpperCase()}`);
      }
    });
    (md.radKeys || []).forEach((rk) => {
      if (radFlags.includes(rk)) {
        score += 10;
        matchedEvidence.push(`Penunjang: ${rk.replace('_', ' ').toUpperCase()}`);
      }
    });

    const pct = Math.min(98, Math.max(score > 0 ? 25 : 0, score));
    return { ...md, score, confidence: pct, matchedEvidence: Array.from(new Set(matchedEvidence)) };
  }).filter((m) => m.score > 0).sort((a, b) => b.score - a.score);

  const topMedical = medScored.length > 0 ? medScored.slice(0, 4) : [
    { ...adb.medicalDiagnoses[14], confidence: 35, matchedEvidence: ['Pengkajian umum / observasi awal'] }
  ];

  // Collect related nursing IDs from top medical diagnoses + keyword match across all 30 SDKI
  const boostedNursingIds = new Set();
  topMedical.slice(0, 2).forEach((m) => (m.relatedNursingIds || []).forEach((nid) => boostedNursingIds.add(nid)));

  const nursScored = adb.nursingDiagnoses.map((nd) => {
    let score = boostedNursingIds.has(nd.id) ? 18 : 0;
    const matchedKw = [];
    (nd.keywords || []).forEach((kw) => {
      const k = kw.toLowerCase();
      if (clinicalTokens.some((tok) => tok.includes(k)) || freeTextBlob.includes(k)) {
        score += 15;
        matchedKw.push(kw);
      }
    });
    return { ...nd, score, matchedKw: Array.from(new Set(matchedKw)) };
  }).filter((n) => n.score > 0).sort((a, b) => b.score - a.score);

  const topNursing = nursScored.length > 0 ? nursScored.slice(0, 5) : adb.nursingDiagnoses.slice(0, 3);

  const resultRecord = {
    id: uid('ANM'),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    examinerName: state.currentUser.name,
    ptName,
    ptAge,
    ptRm,
    chief,
    vitals: { td: tdSys && tdDia ? `${tdSys}/${tdDia} mmHg` : '-', hr, rr, temp, spo2, gcs, pain },
    ttvAlerts,
    selectedSymptoms: selectedSymptoms.map((s) => `[${s.type.includes('Subjektif') ? 'DS' : 'DO'}] ${s.text}`),
    physNotes,
    labSummary,
    radChecked,
    radNotes,
    topMedical,
    topNursing
  };

  state.anamnesis.lastResult = resultRecord;
  const mount = document.getElementById('anamnesis-result-mount');
  if (mount) {
    mount.innerHTML = renderAnamnesisResultCard(resultRecord);
    mount.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  showMicroToast('Analisis Diagnosa Medis & Asuhan Keperawatan SDKI-SLKI-SIKI selesai!');
}

function renderAnamnesisResultCard(rec) {
  return `
    <div id="anamnesis-printable-report" style="border:2px solid var(--primary);border-radius:18px;padding:16px;background:var(--bg-surface-solid);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--border-subtle);padding-bottom:10px;margin-bottom:12px;">
        <div>
          <span class="badge badge-success">HASIL ANALISIS ANAMNESIS DIGITAL</span>
          <h3 style="font-size:1.08rem;margin-top:4px;">Pasien: ${esc(rec.ptName)} (${esc(rec.ptAge)}) &bull; RM: ${esc(rec.ptRm)}</h3>
          <div style="font-size:0.75rem;color:var(--text-muted);">Pemeriksa: ${esc(rec.examinerName)} &bull; Waktu: ${formatDate(rec.createdAt)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="saveCurrentAnamnesisRecord()">💾 Simpan Rekam</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="copyAnamnesisSoapText()">📋 Salin SOAP</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="printAnamnesisReport()">🖨️ Cetak PDF</button>
        </div>
      </div>

      <!-- Ringkasan Data Objektif, TTV, Lab & Radiologi -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-bottom:14px;">
        <div style="padding:10px;border-radius:12px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);font-size:0.8rem;">
          <strong>Tanda-Tanda Vital & Keluhan:</strong>
          <div>Keluhan: ${esc(rec.chief || '-')}</div>
          <div>TD: ${esc(rec.vitals.td)} | Nadi: ${rec.vitals.hr || '-'} x/m | RR: ${rec.vitals.rr || '-'} x/m | Suhu: ${rec.vitals.temp || '-'}°C | SpO2: ${rec.vitals.spo2 || '-'}%</div>
          ${rec.ttvAlerts.length ? `<div style="margin-top:4px;color:#dc2626;font-weight:700;">⚠️ Peringatan TTV: ${esc(rec.ttvAlerts.join(', '))}</div>` : ''}
        </div>
        <div style="padding:10px;border-radius:12px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);font-size:0.8rem;">
          <strong>Data Penunjang (Lab & Radiologi):</strong>
          <div>${rec.labSummary.length ? rec.labSummary.map((l) => `${esc(l.label)}: <strong>${esc(l.val)}</strong> (${esc(l.status)})`).join(' &bull; ') : 'Tidak ada input angka lab.'}</div>
          <div style="margin-top:4px;">Radiologi: ${esc(rec.radChecked.join(', ') || '-')} ${rec.radNotes ? `— ${esc(rec.radNotes)}` : ''}</div>
        </div>
      </div>

      <!-- 1. KEMUNGKINAN DIAGNOSA MEDIS (DARI 21 DIAGNOSA MEDIS) -->
      <h4 style="font-size:0.96rem;color:#0f4c81;margin-bottom:8px;">A. Analisis Kemungkinan Diagnosa Medis & Kolaborasi</h4>
      <div style="display:grid;gap:10px;margin-bottom:16px;">
        ${rec.topMedical.map((m, idx) => `
          <div style="padding:12px;border-radius:13px;background:rgba(15,76,129,0.06);border:1px solid rgba(15,76,129,0.22);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <strong style="font-size:0.92rem;color:#0f4c81;">${idx + 1}. [${esc(m.code)}] ${esc(m.name)}</strong>
              <span class="badge badge-info">Kesesuaian Klinis: ${m.confidence}%</span>
            </div>
            <div style="font-size:0.76rem;color:var(--text-muted);margin:4px 0;">
              <strong>Bukti Klinis & Penunjang:</strong> ${esc((m.matchedEvidence || []).join(', ') || 'Berdasarkan pola gejala')}
            </div>
            <div style="font-size:0.8rem;margin-top:5px;padding:8px;border-radius:9px;background:var(--bg-surface-solid);">
              <strong>🩺 Kolaborasi Medis & Penunjang:</strong> ${esc(m.collaboration)}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- 2. DIAGNOSA KEPERAWATAN SDKI - SLKI - SIKI (OBSERVASI, TERAPEUTIK, EDUKASI, KOLABORASI) -->
      <h4 style="font-size:0.96rem;color:#0d9488;margin-bottom:8px;">B. Rencana Asuhan Keperawatan Standar (SDKI &bull; SLKI &bull; SIKI)</h4>
      <div style="display:grid;gap:12px;">
        ${rec.topNursing.map((n, idx) => `
          <div style="padding:14px;border-radius:14px;border:1.5px solid var(--accent);background:var(--bg-surface-solid);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <strong style="font-size:0.95rem;color:var(--accent);">${idx + 1}. [${esc(n.sdkiCode)}] ${esc(n.name)}</strong>
              <span class="badge badge-success">${esc(n.category)}</span>
            </div>

            <div style="padding:9px 11px;border-radius:10px;background:var(--accent-soft);font-size:0.8rem;margin-bottom:8px;">
              <strong>🎯 Luaran Keperawatan (SLKI ${esc(n.slki.code)} — ${esc(n.slki.title)}):</strong>
              <ul style="padding-left:18px;margin-top:4px;">
                ${(n.slki.criteria || []).map((c) => `<li>${esc(c)}</li>`).join('')}
              </ul>
            </div>

            <div style="font-size:0.82rem;font-weight:700;margin-bottom:4px;">
              📋 Intervensi Keperawatan (SIKI ${esc(n.siki.code)} — ${esc(n.siki.title)}):
            </div>
            <div class="siki-four-grid">
              <div class="siki-pillar-card">
                <h5>1. Observasi (Mandiri)</h5>
                <ul>${(n.siki.observasi || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="siki-pillar-card">
                <h5>2. Terapeutik (Mandiri)</h5>
                <ul>${(n.siki.terapeutik || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="siki-pillar-card">
                <h5>3. Edukasi (Mandiri)</h5>
                <ul>${(n.siki.edukasi || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
              <div class="siki-pillar-card" style="border-color:var(--primary);background:var(--primary-soft);">
                <h5>4. Kolaborasi (Medis & Penunjang)</h5>
                <ul>${(n.siki.kolaborasi || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

async function saveCurrentAnamnesisRecord() {
  const rec = state.anamnesis.lastResult;
  if (!rec) return;
  if (!Array.isArray(state.db.anamnesis_records)) state.db.anamnesis_records = [];
  const exists = state.db.anamnesis_records.some((x) => x.id === rec.id);
  if (!exists) {
    state.db.anamnesis_records.push(rec);
    saveLocalDB();
    await pushSingleItemToCloud('anamnesis_records', rec);
    showMicroToast('Rekam Anamnesis Digital tersimpan ke database!');
  } else {
    showMicroToast('Rekam ini sudah tersimpan.');
  }
}

function copyAnamnesisSoapText() {
  const rec = state.anamnesis.lastResult;
  if (!rec) return;
  const medLines = rec.topMedical.map((m) => `- [${m.code}] ${m.name} (${m.confidence}%)`).join('\n');
  const nursLines = rec.topNursing.map((n) => (
    `• [${n.sdkiCode}] ${n.name}\n  SLKI (${n.slki.code}): ${n.slki.criteria.join('; ')}\n  SIKI (${n.siki.code}):\n  - Observasi: ${n.siki.observasi.join('; ')}\n  - Terapeutik: ${n.siki.terapeutik.join('; ')}\n  - Edukasi: ${n.siki.edukasi.join('; ')}\n  - Kolaborasi: ${n.siki.kolaborasi.join('; ')}`
  )).join('\n\n');

  const soap = [
    `=== DOKUMENTASI ANAMNESIS DIGITAL - ${state.db.settings.orgName} ===`,
    `Pasien: ${rec.ptName} (${rec.ptAge}) | RM: ${rec.ptRm}`,
    `S (Subjektif): ${rec.chief || '-'}`,
    `O (Objektif): TD ${rec.vitals.td}, Nadi ${rec.vitals.hr}x/m, RR ${rec.vitals.rr}x/m, Suhu ${rec.vitals.temp}C, SpO2 ${rec.vitals.spo2}%. Gejala: ${rec.selectedSymptoms.join('; ')}. Lab: ${rec.labSummary.map((l) => `${l.label} ${l.val} (${l.status})`).join(', ') || '-'}. Radiologi: ${rec.radChecked.join(', ') || '-'} ${rec.radNotes}`,
    `A (Analisis Diagnosa Medis):\n${medLines}`,
    `P (Asuhan Keperawatan SDKI-SLKI-SIKI):\n${nursLines}`
  ].join('\n\n');

  if (navigator.clipboard) {
    navigator.clipboard.writeText(soap).catch(() => {});
  }
  showMicroToast('Dokumentasi SOAP & SDKI-SLKI-SIKI berhasil disalin!');
}

function printAnamnesisReport() {
  const target = document.getElementById('anamnesis-printable-report');
  const printArea = document.getElementById('print-area');
  if (!target || !printArea) return;
  printArea.innerHTML = target.innerHTML;
  printArea.classList.remove('hidden');
  setTimeout(() => {
    window.print();
    printArea.classList.add('hidden');
  }, 150);
}

function renderAnamnesisHistoryHTML() {
  const list = (state.db.anamnesis_records || []).slice().reverse();
  if (list.length === 0) {
    return '<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.86rem;">Belum ada riwayat rekam anamnesis yang disimpan.</div>';
  }
  return `
    <div style="display:grid;gap:10px;">
      ${list.map((r) => `
        <div style="padding:12px;border-radius:13px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <strong>${esc(r.ptName)} (${esc(r.ptAge)})</strong> &bull; <span class="badge badge-info">${esc(r.ptRm)}</span>
            <div style="font-size:0.76rem;color:var(--text-muted);margin-top:3px;">
              Diagnosa Utama: <strong>${esc(r.topMedical?.[0]?.name || '-')}</strong> &bull; ${formatDate(r.createdAt)}
            </div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="loadSavedAnamnesisRecord('${r.id}')">Buka Hasil</button>
        </div>
      `).join('')}
    </div>
  `;
}

function loadSavedAnamnesisRecord(recId) {
  const rec = (state.db.anamnesis_records || []).find((x) => x.id === recId);
  if (!rec) return;
  state.anamnesis.lastResult = rec;
  state.anamnesis.subTab = 'assess';
  renderActiveTab();
}

// ----------------------------------------------------------------------------
// TAB 4: BUKU & E-BOOK HTML INTERAKTIF FULL-SCREEN (UPLOAD .HTML / TEMPEL KODE)
// ----------------------------------------------------------------------------
function canAccessBook(book) {
  if (!state.currentUser) return false;
  if (state.currentUser.role === 'admin') return true;
  if (!book.accessTarget || book.accessTarget === 'all') return true;
  if (book.accessTarget === 'individual') {
    return Array.isArray(book.allowedUserIds) && book.allowedUserIds.includes(state.currentUser.id);
  }
  return true;
}

function renderEbooksTab(mount) {
  const isAdmin = state.currentUser.role === 'admin';
  const visibleBooks = (state.db.books || []).filter((b) => canAccessBook(b));

  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <h3 style="font-size:1.08rem;">📚 Perpustakaan Buku & Modul HTML Interaktif</h3>
          <p style="font-size:0.78rem;color:var(--text-muted);">Mendukung kode HTML penuh (Daftar Isi interaktif, CSS, JavaScript, kuis) dengan tampilan Layar Penuh (Full-Screen).</p>
        </div>
        ${isAdmin ? `<button class="btn btn-primary btn-sm" onclick="openAddBookModal()">+ Tambah / Upload Buku HTML</button>` : ''}
      </div>

      ${visibleBooks.length === 0 ? `
        <div style="padding:22px;text-align:center;color:var(--text-muted);font-size:0.86rem;">Belum ada buku atau modul yang tersedia untuk akun Anda.</div>
      ` : visibleBooks.map((b) => {
        const isHtmlBook = b.isHtml || /<[a-z][\s\S]*>/i.test(b.content || '');
        return `
          <div style="padding:14px;border-radius:14px;background:var(--bg-card-subtle);border:1px solid var(--border-subtle);margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
              <div style="flex:1;min-width:220px;">
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                  <span class="badge badge-info">${esc(b.category)}</span>
                  <span class="badge ${isHtmlBook ? 'badge-success' : 'badge-warning'}">${isHtmlBook ? '⚡ HTML Interaktif' : '📄 Teks Modul'}</span>
                </div>
                <h4 style="font-size:0.96rem;">${esc(b.title)}</h4>
                <div style="font-size:0.74rem;color:var(--text-muted);margin-top:2px;">Penyusun: ${esc(b.author || 'Haura Institute')}</div>
                <p style="font-size:0.8rem;color:var(--text-muted);margin-top:5px;">${esc(b.summary)}</p>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" onclick="openFullScreenBookReader('${b.id}')">⛶ Baca Full-Screen</button>
                ${isAdmin ? `
                  <button class="btn btn-outline btn-sm" onclick="openEditBookModal('${b.id}')">Edit HTML</button>
                  <button class="btn btn-danger btn-sm" onclick="deleteBook('${b.id}')">Hapus</button>
                ` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function buildRenderableBookHtml(book) {
  const raw = String(book.content || '');
  const looksLikeHtml = book.isHtml || /<[a-z][\s\S]*>/i.test(raw);
  if (looksLikeHtml) {
    // Inject smooth scroll helper if not already present so internal #daftar-isi links glide smoothly
    const smoothHelper = `<style>html{scroll-behavior:smooth;}</style>`;
    if (/<head[^>]*>/i.test(raw)) {
      return raw.replace(/<head[^>]*>/i, (m) => `${m}\n${smoothHelper}`);
    }
    return `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">${smoothHelper}</head><body>${raw}</body></html>`;
  }

  // Convert plain text book into structured HTML with automatic chapter IDs & Daftar Isi
  const lines = raw.split('\n');
  const tocItems = [];
  const bodyHtml = lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return '<br/>';
    if (/^(BAB|BAGIAN|CHAPTER|MODUL)\s+/i.test(trimmed) || (trimmed === trimmed.toUpperCase() && trimmed.length > 4 && trimmed.length < 80)) {
      const anchorId = `bab-auto-${i}`;
      tocItems.push({ id: anchorId, title: trimmed });
      return `<h2 id="${anchorId}" style="color:#0f4c81;border-bottom:2px solid #e2e8f0;padding-bottom:6px;margin-top:24px;">${esc(trimmed)}</h2>`;
    }
    return `<p style="margin:6px 0;">${esc(trimmed)}</p>`;
  }).join('\n');

  const tocBox = tocItems.length > 0 ? `
    <nav style="background:#f1f5f9;padding:14px 18px;border-radius:12px;margin-bottom:20px;border:1px solid #cbd5e1;">
      <strong style="display:block;margin-bottom:8px;color:#0f4c81;">📑 Daftar Isi Otomatis</strong>
      ${tocItems.map((t) => `<a href="#${t.id}" style="display:block;color:#0f4c81;text-decoration:none;padding:4px 0;font-weight:600;">• ${esc(t.title)}</a>`).join('')}
    </nav>
  ` : '';

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  html { scroll-behavior: smooth; }
  body { font-family: 'Segoe UI', sans-serif; max-width: 820px; margin: 0 auto; padding: 24px 18px 60px; line-height: 1.75; color: #0f172a; background: #ffffff; }
</style>
</head>
<body>
  <h1 style="color:#0f4c81;margin-bottom:4px;">${esc(book.title)}</h1>
  <div style="color:#64748b;font-size:0.9rem;margin-bottom:18px;">Oleh: ${esc(book.author || 'Haura Institute')} &bull; Kategori: ${esc(book.category)}</div>
  ${tocBox}
  ${bodyHtml}
</body>
</html>`;
}

function openFullScreenBookReader(bookId) {
  const book = (state.db.books || []).find((x) => x.id === bookId);
  if (!book) return;

  state.bookReader.activeBookId = bookId;
  state.bookReader.zoom = 1.0;

  const overlay = document.getElementById('fullscreen-book-reader');
  const titleEl = document.getElementById('fs-book-title');
  const iframe = document.getElementById('book-html-iframe');
  const tocDrawer = document.getElementById('fs-book-toc-drawer');

  titleEl.textContent = book.title;
  tocDrawer.classList.add('hidden');
  overlay.classList.remove('hidden');

  iframe.onload = () => {
    extractBookTableOfContents();
  };
  iframe.srcdoc = buildRenderableBookHtml(book);
}

function closeFullScreenBookReader() {
  const overlay = document.getElementById('fullscreen-book-reader');
  const iframe = document.getElementById('book-html-iframe');
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
  if (iframe) iframe.srcdoc = '';
  overlay.classList.add('hidden');
}

function toggleNativeFullscreenBook() {
  const overlay = document.getElementById('fullscreen-book-reader');
  if (!document.fullscreenElement) {
    overlay.requestFullscreen().catch(() => {
      showMicroToast('Mode layar penuh penuh aktif di jendela aplikasi.');
    });
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

function extractBookTableOfContents() {
  const iframe = document.getElementById('book-html-iframe');
  const tocList = document.getElementById('fs-book-toc-list');
  if (!iframe || !tocList) return;

  try {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    const headings = Array.from(doc.querySelectorAll('h1, h2, h3, [data-toc]'));
    if (headings.length === 0) {
      tocList.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);padding:8px;">Gunakan navigasi daftar isi di dalam halaman buku atau gulir untuk membaca.</div>';
      return;
    }

    tocList.innerHTML = headings.map((el, idx) => {
      if (!el.id) el.id = `auto-heading-${idx}`;
      const tag = el.tagName.toLowerCase();
      const indent = tag === 'h3' ? '14px' : tag === 'h2' ? '6px' : '0px';
      return `
        <button type="button" class="fs-toc-item" style="padding-left:calc(10px + ${indent});" onclick="scrollToBookAnchor('${esc(el.id)}')">
          ${esc(el.textContent.trim().slice(0, 75))}
        </button>
      `;
    }).join('');
  } catch (e) {
    tocList.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);padding:8px;">Daftar isi siap digunakan langsung di dalam buku.</div>';
  }
}

function scrollToBookAnchor(anchorId) {
  const iframe = document.getElementById('book-html-iframe');
  if (!iframe) return;
  try {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    const target = doc.getElementById(anchorId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } catch {}
  document.getElementById('fs-book-toc-drawer').classList.add('hidden');
}

function toggleBookTocDrawer() {
  extractBookTableOfContents();
  document.getElementById('fs-book-toc-drawer').classList.toggle('hidden');
}

function adjustBookZoom(delta) {
  state.bookReader.zoom = Math.min(1.6, Math.max(0.7, Number((state.bookReader.zoom + delta).toFixed(2))));
  const iframe = document.getElementById('book-html-iframe');
  if (!iframe) return;
  try {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    if (doc && doc.body) {
      doc.body.style.zoom = String(state.bookReader.zoom);
    }
  } catch {}
  showMicroToast(`Zoom baca: ${Math.round(state.bookReader.zoom * 100)}%`);
}

function printCurrentHtmlBook() {
  const iframe = document.getElementById('book-html-iframe');
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  }
}

function handleBookHtmlFileUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const htmlStr = String(ev.target.result || '');
    const area = document.getElementById('bk-content');
    if (area) area.value = htmlStr;
    const titleInput = document.getElementById('bk-title');
    if (titleInput && !titleInput.value.trim()) {
      const m = htmlStr.match(/<title[^>]*>([^<]+)<\/title>/i);
      titleInput.value = m ? m[1].trim() : file.name.replace(/\.(html|htm|txt)$/i, '');
    }
    showMicroToast(`File "${file.name}" berhasil dimuat (${Math.round(htmlStr.length / 1024)} KB)!`);
  };
  reader.readAsText(file);
}

function openAddBookModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.05rem;">Tambah / Upload Buku HTML Interaktif</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitSaveBook(event, '')">
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Judul Buku / Modul</label>
            <input type="text" id="bk-title" class="form-control" required placeholder="Judul modul..." />
          </div>
          <div class="form-group">
            <label class="form-label">Kategori Klinis</label>
            <input type="text" id="bk-cat" class="form-control" value="Keperawatan Klinis" required />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Ringkasan Singkat</label>
          <input type="text" id="bk-sum" class="form-control" required placeholder="Deskripsi singkat isi buku..." />
        </div>
        <div class="form-group">
          <label class="form-label">Upload File HTML (.html / .htm) — Opsional</label>
          <input type="file" accept=".html,.htm,.txt" class="form-control" onchange="handleBookHtmlFileUpload(event)" />
        </div>
        <div class="form-group">
          <label class="form-label">Tempel Kode HTML Lengkap (Termasuk Daftar Isi, CSS, & JS) atau Teks</label>
          <textarea id="bk-content" class="form-control" rows="9" style="font-family:monospace;font-size:0.78rem;" required placeholder="<!DOCTYPE html><html>... tempel kode HTML buku Anda di sini ...</html>"></textarea>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary" style="flex:1;">💾 Simpan Buku HTML</button>
          <button type="button" class="btn btn-outline" onclick="previewUnsavedHtmlBook()">⛶ Pratinjau Full-Screen</button>
        </div>
      </form>
    </div>
  `, true);
}

function openEditBookModal(bookId) {
  const b = (state.db.books || []).find((x) => x.id === bookId);
  if (!b) return;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.05rem;">Edit Buku / Modul HTML</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <form onsubmit="submitSaveBook(event, '${b.id}')">
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Judul Buku / Modul</label>
            <input type="text" id="bk-title" class="form-control" value="${esc(b.title)}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Kategori Klinis</label>
            <input type="text" id="bk-cat" class="form-control" value="${esc(b.category)}" required />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Ringkasan Singkat</label>
          <input type="text" id="bk-sum" class="form-control" value="${esc(b.summary)}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Ganti dengan File HTML (.html / .htm)</label>
          <input type="file" accept=".html,.htm,.txt" class="form-control" onchange="handleBookHtmlFileUpload(event)" />
        </div>
        <div class="form-group">
          <label class="form-label">Kode HTML / Konten Buku</label>
          <textarea id="bk-content" class="form-control" rows="9" style="font-family:monospace;font-size:0.78rem;" required>${esc(b.content)}</textarea>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary" style="flex:1;">💾 Simpan Perubahan</button>
          <button type="button" class="btn btn-outline" onclick="previewUnsavedHtmlBook()">⛶ Pratinjau Full-Screen</button>
        </div>
      </form>
    </div>
  `, true);
}

function previewUnsavedHtmlBook() {
  const title = (document.getElementById('bk-title')?.value || '').trim() || 'Pratinjau Buku HTML';
  const category = (document.getElementById('bk-cat')?.value || '').trim() || 'Modul';
  const content = document.getElementById('bk-content')?.value || '';
  const overlay = document.getElementById('fullscreen-book-reader');
  const titleEl = document.getElementById('fs-book-title');
  const iframe = document.getElementById('book-html-iframe');
  titleEl.textContent = title;
  overlay.classList.remove('hidden');
  iframe.onload = () => extractBookTableOfContents();
  iframe.srcdoc = buildRenderableBookHtml({ title, category, author: state.currentUser.name, content });
}

async function submitSaveBook(e, existingId) {
  e.preventDefault();
  const rawContent = document.getElementById('bk-content').value;
  const isHtml = /<[a-z][\s\S]*>/i.test(rawContent);
  const old = existingId ? state.db.books.find((x) => x.id === existingId) : null;

  const bk = {
    ...(old || {}),
    id: existingId || uid('BK'),
    title: document.getElementById('bk-title').value.trim(),
    author: old ? old.author : state.currentUser.name,
    category: document.getElementById('bk-cat').value.trim(),
    summary: document.getElementById('bk-sum').value.trim(),
    content: rawContent,
    isHtml,
    accessTarget: 'all',
    updatedAt: new Date().toISOString()
  };

  if (old) {
    const idx = state.db.books.findIndex((x) => x.id === existingId);
    state.db.books[idx] = bk;
  } else {
    state.db.books.push(bk);
  }

  saveLocalDB();
  closeModal();
  renderActiveTab();
  await pushSingleItemToCloud('books', bk);
  showMicroToast('Buku / Modul HTML tersimpan.');
}

async function deleteBook(bookId) {
  if (!confirm('Hapus buku/modul ini?')) return;
  state.db.books = state.db.books.filter((x) => x.id !== bookId);
  saveLocalDB();
  renderActiveTab();
  await deleteSingleItemFromCloud('books', bookId);
  showMicroToast('Buku dihapus.', '#dc2626');
}

// ----------------------------------------------------------------------------
// TAB 5: HAI LINK (KOMUNITAS, SHARE KE FACEBOOK, BERITA MEDIA INDONESIA, WA WEB)
// ----------------------------------------------------------------------------
function renderHaiLinkTab(mount) {
  const sub = state.haiLink.subTab || 'feed';
  mount.innerHTML = `
    <div class="card-box" style="padding:12px 14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm ${sub === 'feed' ? 'btn-primary' : 'btn-outline'}" onclick="switchHaiLinkSubTab('feed')">💬 Linimasa HAI Link</button>
          <button class="btn btn-sm ${sub === 'news' ? 'btn-primary' : 'btn-outline'}" onclick="switchHaiLinkSubTab('news')">📰 Berita Media Indonesia</button>
          <button class="btn btn-sm ${sub === 'waweb' ? 'btn-accent' : 'btn-outline'}" onclick="switchHaiLinkSubTab('waweb')">📱 WhatsApp Web Ponsel</button>
        </div>
        <button class="btn btn-outline btn-sm" onclick="sharePortalLinkToFacebook()">📘 Bagikan HAI Link ke FB</button>
      </div>
    </div>

    ${sub === 'feed' ? renderHaiLinkFeedHTML() : ''}
    ${sub === 'news' ? renderHaiLinkIndoNewsHTML() : ''}
    ${sub === 'waweb' ? renderWhatsAppPhoneShellHTML() : ''}
  `;
}

function switchHaiLinkSubTab(sub) {
  state.haiLink.subTab = sub;
  renderActiveTab();
  if (sub === 'news' && !state.haiLink.hasFetchedLive) {
    fetchSubscribedIndonesianNews();
  }
}

function renderHaiLinkFeedHTML() {
  const posts = state.db.posts || [];
  const uidCurr = state.currentUser.id;
  return `
    <div class="card-box">
      <form onsubmit="submitHaiPost(event)">
        <div class="form-group" style="margin-bottom:8px;">
          <textarea id="hai-post-text" class="form-control" rows="2" required placeholder="Bagikan informasi klinis, jadwal praktik, atau diskusi dengan sesama peserta..."></textarea>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <button type="submit" class="btn btn-primary btn-sm">Posting ke HAI Link</button>
          <span style="font-size:0.74rem;color:var(--text-muted);">Setiap postingan dapat dibagikan langsung ke Facebook bersama tautan HAI Link.</span>
        </div>
      </form>
    </div>

    ${posts.slice().reverse().map((p) => {
      const likes = Array.isArray(p.likes) ? p.likes : [];
      const isLiked = likes.includes(uidCurr);
      const comments = Array.isArray(p.comments) ? p.comments : [];
      return `
        <div class="post-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;">
            <div>
              <strong style="font-size:0.9rem;">${esc(p.authorName)}</strong>
              <span class="badge badge-info" style="margin-left:6px;">${esc(p.authorRole || 'Peserta')}</span>
            </div>
            <span style="font-size:0.72rem;color:var(--text-muted);">${formatDate(p.createdAt)}</span>
          </div>
          ${p.newsImage ? `<img src="${esc(p.newsImage)}" class="post-media-img" style="margin-bottom:8px;" />` : ''}
          <p style="font-size:0.86rem;white-space:pre-line;margin-bottom:10px;">${esc(p.content)}</p>

          <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:8px;border-top:1px solid var(--border-subtle);">
            <button type="button" class="btn btn-sm ${isLiked ? 'btn-primary' : 'btn-outline'}" onclick="toggleLikeHaiPost('${p.id}')">
              👍 Suka (${likes.length})
            </button>
            <button type="button" class="btn btn-sm btn-outline" onclick="promptCommentHaiPost('${p.id}')">
              💬 Komentar (${comments.length})
            </button>
            <button type="button" class="btn btn-sm btn-fb-share" onclick="sharePostToFacebook('${p.id}')">
              📘 Share ke Facebook
            </button>
            <button type="button" class="btn btn-sm btn-outline" onclick="copyHaiPostLink('${p.id}')">
              🔗 Salin Link
            </button>
          </div>

          ${comments.length > 0 ? `
            <div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:var(--bg-card-subtle);font-size:0.78rem;">
              ${comments.map((c) => `
                <div style="margin-bottom:4px;"><strong>${esc(c.authorName)}:</strong> ${esc(c.text)}</div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('')}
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

async function toggleLikeHaiPost(postId) {
  const idx = state.db.posts.findIndex((x) => x.id === postId);
  if (idx === -1) return;
  const p = state.db.posts[idx];
  const likes = new Set(Array.isArray(p.likes) ? p.likes : []);
  if (likes.has(state.currentUser.id)) likes.delete(state.currentUser.id);
  else likes.add(state.currentUser.id);
  p.likes = Array.from(likes);
  p.updatedAt = new Date().toISOString();
  saveLocalDB();
  renderActiveTab();
  await pushSingleItemToCloud('posts', p);
}

async function promptCommentHaiPost(postId) {
  const txt = prompt('Tulis komentar Anda pada postingan HAI Link:');
  if (!txt || !txt.trim()) return;
  const idx = state.db.posts.findIndex((x) => x.id === postId);
  if (idx === -1) return;
  const p = state.db.posts[idx];
  if (!Array.isArray(p.comments)) p.comments = [];
  p.comments.push({
    id: uid('CMT'),
    authorName: state.currentUser.name,
    text: txt.trim(),
    createdAt: new Date().toISOString()
  });
  p.updatedAt = new Date().toISOString();
  saveLocalDB();
  renderActiveTab();
  await pushSingleItemToCloud('posts', p);
}

function getHaiLinkPortalUrl(postId = '') {
  const base = `${window.location.origin}${window.location.pathname}`;
  return postId ? `${base}?hailink_post=${encodeURIComponent(postId)}` : base;
}

function sharePostToFacebook(postId) {
  const p = (state.db.posts || []).find((x) => x.id === postId);
  if (!p) return;
  const shareUrl = getHaiLinkPortalUrl(postId);
  const quote = `${p.content}\n\n— ${p.authorName} via HAI Link (${state.db.settings.orgName})\nSelengkapnya di HAI Link: ${shareUrl}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(quote).catch(() => {});
  }
  showMicroToast('Teks postingan & tautan HAI Link disalin! Membuka Facebook...', '#1877f2');
  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(quote)}`;
  window.open(fbUrl, '_blank', 'noopener,noreferrer,width=620,height=540');
}

function sharePortalLinkToFacebook() {
  const shareUrl = getHaiLinkPortalUrl();
  const quote = `Bergabung dan ikuti diskusi klinis terbaru di HAI Link — Portal Resmi ${state.db.settings.orgName}: ${shareUrl}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(quote).catch(() => {});
  }
  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(quote)}`;
  window.open(fbUrl, '_blank', 'noopener,noreferrer,width=620,height=540');
}

function copyHaiPostLink(postId) {
  const p = (state.db.posts || []).find((x) => x.id === postId);
  const url = getHaiLinkPortalUrl(postId);
  const txt = p ? `${p.content}\n\nLink HAI Link: ${url}` : url;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  showMicroToast('Postingan & tautan HAI Link berhasil disalin!');
}

// ----------------------------------------------------------------------------
// HAI LINK: BERITA MEDIA KREDIBEL INDONESIA (SUBSCRIBE MEDIA)
// ----------------------------------------------------------------------------
function renderHaiLinkIndoNewsHTML() {
  const subs = new Set(state.haiLink.subscribedMediaIds || []);
  const catFilter = state.haiLink.newsCategoryFilter || 'all';
  const categories = ['all', 'Kesehatan', 'Olahraga', 'Politik', 'Ekonomi', 'Teknologi'];

  const visibleArticles = (state.haiLink.newsArticles || []).filter((art) => {
    if (subs.size > 0 && art.mediaId && !subs.has(art.mediaId)) return false;
    if (catFilter !== 'all' && art.category !== catFilter) return false;
    return true;
  });

  return `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <div>
          <h4 style="font-size:0.98rem;">📰 Subscribe Media Kredibel Indonesia</h4>
          <p style="font-size:0.76rem;color:var(--text-muted);">Klik nama media di bawah untuk berlangganan (subscribe) berita Kesehatan, Olahraga, Politik, Ekonomi, dan Teknologi langsung di beranda HAI Link Anda.</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="fetchSubscribedIndonesianNews(true)">
          ${state.haiLink.isLoadingNews ? '⏳ Memuat...' : '↻ Muat Berita Terbaru'}
        </button>
      </div>

      <div class="media-sub-strip">
        ${INDONESIAN_MEDIA_CATALOG.map((m) => {
          const isSub = subs.has(m.id);
          return `
            <button type="button" class="media-sub-pill ${isSub ? 'subscribed' : ''}" onclick="toggleSubscribeMedia('${m.id}')">
              <span>${isSub ? '✓' : '+'}</span>
              <span>${esc(m.name)}</span>
              <span style="opacity:0.75;font-size:0.66rem;">(${esc(m.category)})</span>
            </button>
          `;
        }).join('')}
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--border-subtle);">
        ${categories.map((c) => `
          <button type="button" class="btn btn-sm ${catFilter === c ? 'btn-primary' : 'btn-outline'}" onclick="state.haiLink.newsCategoryFilter='${c}';renderActiveTab();">
            ${c === 'all' ? 'Semua Kategori' : esc(c)}
          </button>
        `).join('')}
      </div>
    </div>

    ${visibleArticles.length === 0 ? `
      <div class="card-box" style="text-align:center;color:var(--text-muted);font-size:0.86rem;">
        Belum ada berita untuk filter/langganan ini. Silakan aktifkan subscribe media di atas.
      </div>
    ` : `
      <div class="hai-news-feed-grid">
        ${visibleArticles.map((art) => `
          <article class="hai-news-card">
            <div>
              <img src="${esc(art.image)}" alt="${esc(art.title)}" class="hai-news-thumb" onerror="this.src='${makeNewsBannerSvg(art.title, art.category)}'" />
              <div style="padding:12px 14px 6px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                  <span class="badge badge-info">${esc(art.mediaName)}</span>
                  <span class="badge badge-success">${esc(art.category)}</span>
                </div>
                <h4 style="font-size:0.92rem;line-height:1.35;margin-bottom:6px;">${esc(art.title)}</h4>
                <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.45;">${esc((art.summary || '').slice(0, 140))}...</p>
              </div>
            </div>
            <div style="padding:10px 14px;border-top:1px solid var(--border-subtle);display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;" onclick="openIndoNewsReaderModal('${esc(art.id)}')">📖 Baca Berita</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="shareIndoNewsToHaiFeed('${esc(art.id)}')" title="Posting ke HAI Link">💬 HAI Link</button>
              <button type="button" class="btn btn-fb-share btn-sm" onclick="shareIndoNewsToFacebook('${esc(art.id)}')" title="Share ke Facebook">📘 FB</button>
            </div>
          </article>
        `).join('')}
      </div>
    `}
  `;
}

function toggleSubscribeMedia(mediaId) {
  const set = new Set(state.haiLink.subscribedMediaIds || []);
  if (set.has(mediaId)) set.delete(mediaId);
  else set.add(mediaId);
  state.haiLink.subscribedMediaIds = Array.from(set);
  try {
    localStorage.setItem('haura_hai_media_subs_v1', JSON.stringify(state.haiLink.subscribedMediaIds));
  } catch {}
  renderActiveTab();
  fetchSubscribedIndonesianNews(false);
}

async function fetchSubscribedIndonesianNews(showToast = false) {
  const subs = state.haiLink.subscribedMediaIds || [];
  const targets = INDONESIAN_MEDIA_CATALOG.filter((m) => subs.includes(m.id)).slice(0, 5);
  if (targets.length === 0) return;

  state.haiLink.isLoadingNews = true;
  state.haiLink.hasFetchedLive = true;
  if (state.activeTab === 'hailink' && state.haiLink.subTab === 'news') {
    renderActiveTab();
  }

  const fetched = [];
  for (const media of targets) {
    try {
      const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(media.rssUrl)}`;
      const res = await fetch(api);
      const data = await res.json();
      if (data && data.status === 'ok' && Array.isArray(data.items)) {
        data.items.slice(0, 4).forEach((item, i) => {
          const cleanDesc = String(item.description || '').replace(/<[^>]+>/g, '').trim();
          const imgMatch = String(item.description || item.content || '').match(/<img[^>]+src=["']([^"']+)["']/i);
          const thumb = item.thumbnail || (item.enclosure && item.enclosure.link) || (imgMatch && imgMatch[1]) || makeNewsBannerSvg(item.title, media.category, media.badgeColor);
          fetched.push({
            id: `LIVE-${media.id}-${i}`,
            mediaId: media.id,
            mediaName: media.name,
            category: media.category,
            title: item.title,
            summary: cleanDesc || item.title,
            fullText: cleanDesc || item.title,
            image: thumb,
            pubDate: item.pubDate || new Date().toISOString(),
            link: item.link
          });
        });
      }
    } catch {}
  }

  state.haiLink.isLoadingNews = false;
  if (fetched.length > 0) {
    state.haiLink.newsArticles = [...fetched, ...FALLBACK_INDO_NEWS];
    if (showToast) showMicroToast(`Berhasil memuat ${fetched.length} berita terbaru dari media Indonesia!`);
  } else if (showToast) {
    showMicroToast('Menampilkan berita pilihan redaksi Indonesia.');
  }

  if (state.activeTab === 'hailink' && state.haiLink.subTab === 'news') {
    renderActiveTab();
  }
}

function openIndoNewsReaderModal(artId) {
  const art = (state.haiLink.newsArticles || []).find((x) => x.id === artId);
  if (!art) return;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div style="display:flex;gap:6px;">
          <span class="badge badge-info">${esc(art.mediaName)}</span>
          <span class="badge badge-success">${esc(art.category)}</span>
        </div>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <img src="${esc(art.image)}" style="width:100%;max-height:240px;object-fit:cover;border-radius:14px;margin-bottom:12px;" onerror="this.src='${makeNewsBannerSvg(art.title, art.category)}'" />
      <h3 style="font-size:1.12rem;line-height:1.35;margin-bottom:8px;">${esc(art.title)}</h3>
      <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:10px;">Dipublikasikan: ${formatDate(art.pubDate)} &bull; Sumber: ${esc(art.mediaName)}</div>
      <p style="font-size:0.88rem;line-height:1.7;margin-bottom:14px;">${esc(art.fullText || art.summary)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a href="${esc(art.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">🌐 Buka Artikel Asli</a>
        <button type="button" class="btn btn-accent btn-sm" onclick="closeModal();shareIndoNewsToHaiFeed('${esc(art.id)}')">💬 Bagikan ke HAI Link</button>
        <button type="button" class="btn btn-fb-share btn-sm" onclick="shareIndoNewsToFacebook('${esc(art.id)}')">📘 Share ke Facebook</button>
      </div>
    </div>
  `);
}

async function shareIndoNewsToHaiFeed(artId) {
  const art = (state.haiLink.newsArticles || []).find((x) => x.id === artId);
  if (!art) return;
  const post = {
    id: uid('PST'),
    authorId: state.currentUser.id,
    authorName: state.currentUser.name,
    authorRole: `Berbagi Berita • ${art.mediaName}`,
    content: `📰 [${art.category.toUpperCase()}] ${art.title}\n\n${art.summary}\n\nSumber: ${art.mediaName} (${art.link})`,
    newsImage: art.image,
    likes: [],
    comments: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  state.db.posts.push(post);
  saveLocalDB();
  state.haiLink.subTab = 'feed';
  renderActiveTab();
  await pushSingleItemToCloud('posts', post);
  showMicroToast('Berita berhasil dibagikan ke linimasa HAI Link!');
}

function shareIndoNewsToFacebook(artId) {
  const art = (state.haiLink.newsArticles || []).find((x) => x.id === artId);
  if (!art) return;
  const shareUrl = art.link || getHaiLinkPortalUrl();
  const quote = `${art.title} (${art.mediaName}) — Dibagikan via HAI Link ${state.db.settings.orgName}: ${getHaiLinkPortalUrl()}`;
  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(quote)}`;
  window.open(fbUrl, '_blank', 'noopener,noreferrer,width=620,height=540');
}

// ----------------------------------------------------------------------------
// WHATSAPP WEB DI DALAM APLIKASI (TAMPILAN PONSEL RINGKAS & KEREN)
// ----------------------------------------------------------------------------
function renderWhatsAppPhoneShellHTML() {
  const phoneTab = state.haiLink.waPhoneTab || 'contacts';
  const q = (state.haiLink.waSearch || '').toLowerCase();
  const usersWithPhone = state.db.users.filter((u) => {
    if (!q) return true;
    return `${u.name} ${u.phone} ${u.batch} ${u.institution}`.toLowerCase().includes(q);
  });

  return `
    <div style="padding:6px 0 16px;">
      <div class="wa-phone-shell">
        <div class="wa-phone-notch-bar">
          <span>09:41</span>
          <div class="wa-phone-notch-pill"></div>
          <span>5G &bull; 100%</span>
        </div>

        <div class="wa-phone-header">
          <div>
            <div style="font-weight:800;font-size:0.95rem;">WhatsApp Web &bull; HAI</div>
            <div style="font-size:0.68rem;opacity:0.88;">Chat Peserta & WA Web Terintegrasi</div>
          </div>
          <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;font-size:0.7rem;" onclick="launchWhatsAppWebPopup()">
            ↗ Buka WA Web
          </button>
        </div>

        <div class="wa-phone-tabs">
          <button type="button" class="wa-phone-tab-btn ${phoneTab === 'contacts' ? 'active' : ''}" onclick="setWaPhoneTab('contacts')">
            💬 Chat Cepat Peserta
          </button>
          <button type="button" class="wa-phone-tab-btn ${phoneTab === 'live' ? 'active' : ''}" onclick="setWaPhoneTab('live')">
            🌐 WA Web Live
          </button>
        </div>

        <div class="wa-phone-screen">
          ${phoneTab === 'contacts' ? `
            <div style="padding:10px;background:#f0f2f5;border-bottom:1px solid #d1d5db;">
              <input type="text" class="form-control" style="padding:7px 11px;font-size:0.8rem;border-radius:999px;" placeholder="🔍 Cari nama peserta atau ketik nomor WA..." value="${esc(state.haiLink.waSearch)}" oninput="state.haiLink.waSearch=this.value;refreshWaPhoneView();" />
              <div style="display:flex;gap:6px;margin-top:7px;">
                <input type="tel" id="wa-custom-num" class="form-control" style="padding:6px 10px;font-size:0.78rem;" placeholder="Nomor WA tujuan (0812...)" />
                <button type="button" class="btn btn-success btn-sm" onclick="startWaChatWithNumber(document.getElementById('wa-custom-num').value, '')">Chat</button>
              </div>
            </div>

            <div style="flex:1;overflow-y:auto;">
              ${usersWithPhone.map((u) => {
                const waNum = normalizeWaPhone(u.phone);
                return `
                  <div class="wa-contact-row" onclick="openWaQuickComposer('${esc(u.name)}', '${esc(u.phone || '')}')">
                    <div style="display:flex;align-items:center;gap:9px;min-width:0;">
                      <img src="${esc(u.avatar || getDefaultAvatar(u.name, u.gender))}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;flex-shrink:0;" />
                      <div style="min-width:0;">
                        <div style="font-weight:700;font-size:0.82rem;color:#111b21;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(u.name)}</div>
                        <div style="font-size:0.7rem;color:#667781;">Angkatan ${esc(normalizeBatchNumber(u.batch))} &bull; ${esc(u.phone || 'Belum ada nomor')}</div>
                      </div>
                    </div>
                    <span style="background:#25d366;color:#fff;font-size:0.68rem;font-weight:700;padding:4px 9px;border-radius:999px;flex-shrink:0;">
                      ${waNum ? 'Chat' : 'Input'}
                    </span>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div style="position:relative;flex:1;display:flex;flex-direction:column;background:#0b141a;color:#fff;">
              <div style="padding:10px 12px;background:#111b21;font-size:0.74rem;display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid rgba(255,255,255,0.1);">
                <span>Mode Bingkai WA Web (Scan QR di komputer/WebView)</span>
                <button type="button" class="btn btn-success btn-sm" onclick="launchWhatsAppWebPopup()">Jendela Penuh</button>
              </div>
              <iframe src="https://web.whatsapp.com" style="flex:1;width:100%;min-height:390px;border:none;background:#fff;" title="WhatsApp Web"></iframe>
              <div style="padding:10px;background:#111b21;text-align:center;font-size:0.72rem;color:#94a3b8;">
                Jika browser memblokir tampilan frame WA Web, klik tombol hijau <strong>"Jendela Penuh"</strong> di atas untuk membuka WhatsApp Web secara langsung.
              </div>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

function setWaPhoneTab(tab) {
  state.haiLink.waPhoneTab = tab;
  refreshWaPhoneView();
}

function refreshWaPhoneView() {
  const modalBox = document.getElementById('wa-phone-modal-mount');
  if (modalBox) {
    modalBox.innerHTML = renderWhatsAppPhoneShellHTML();
    return;
  }
  renderActiveTab();
}

function openWaWebPhoneModal() {
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="font-size:1.02rem;">📱 WhatsApp Web — Tampilan Ponsel</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <div id="wa-phone-modal-mount">
        ${renderWhatsAppPhoneShellHTML()}
      </div>
    </div>
  `);
}

function openWaQuickComposer(recipientName, rawPhone) {
  const cleanPhone = rawPhone || prompt(`Masukkan nomor WhatsApp untuk ${recipientName} (contoh: 08123456789):`) || '';
  if (!cleanPhone.trim()) return;
  const org = state.db.settings.orgName || 'Haura Institute';
  const defaultMsg = `Assalamualaikum ${recipientName},\nSalam hangat dari *${org}* (Portal HAI Link).\n`;
  openModal(`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="font-size:1.04rem;">💬 Kirim Pesan WhatsApp</h3>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕</button>
      </div>
      <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
        Tujuan: <strong>${esc(recipientName)}</strong> (${esc(cleanPhone)})
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('wa-msg-box').value='Assalamualaikum ${esc(recipientName)}, akun peserta ${esc(org)} Anda sudah DISETUJUI & AKTIF. Silakan login ke portal.'">Template Approval Akun</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('wa-msg-box').value='Assalamualaikum ${esc(recipientName)}, mengingatkan jadwal pelatihan klinis ${esc(org)}.'">Template Jadwal</button>
      </div>
      <textarea id="wa-msg-box" class="form-control" rows="4" style="margin-bottom:10px;">${esc(defaultMsg)}</textarea>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-success" style="flex:1;" onclick="startWaChatWithNumber('${esc(cleanPhone)}', document.getElementById('wa-msg-box').value)">Kirim via WhatsApp</button>
        <button type="button" class="btn btn-outline" onclick="launchWhatsAppWebPopup()">Buka WA Web</button>
      </div>
    </div>
  `);
}

function startWaChatWithNumber(rawPhone, text) {
  const waNum = normalizeWaPhone(rawPhone);
  if (!waNum) {
    showMicroToast('Nomor WhatsApp tidak valid.', '#dc2626');
    return;
  }
  const url = `https://api.whatsapp.com/send?phone=${waNum}&text=${encodeURIComponent(text || '')}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function launchWhatsAppWebPopup() {
  window.open('https://web.whatsapp.com', 'HauraWhatsAppWeb', 'noopener,noreferrer,width=460,height=740');
}

// ----------------------------------------------------------------------------
// TAB 6: PELATIHAN & UJIAN CBT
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
// TAB 7: SERTIFIKAT DIGITAL PRESISI & ID CARD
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
// TAB 8: TELENURSING SOAP / SBAR RINGKAS
// ----------------------------------------------------------------------------
function renderTelenursingTab(mount) {
  const list = state.db.consultations || [];
  mount.innerHTML = `
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <div>
          <h3 style="font-size:1.05rem;">Telenursing & Catatan Cepat SOAP / SBAR</h3>
          <p style="font-size:0.78rem;color:var(--text-muted);">Untuk pengkajian lengkap 21 Diagnosa Medis & 30 Diagnosa SDKI-SLKI-SIKI, gunakan menu <strong>Anamnesis</strong>.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="switchTab('anamnesis')">🩺 Buka Anamnesis Digital</button>
      </div>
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
        <button type="submit" class="btn btn-primary">Simpan Catatan SOAP</button>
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
  showMicroToast('Catatan telenursing berhasil dibuat.');
}

// ----------------------------------------------------------------------------
// TAB 9: SHOP / PO ALKES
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
// TAB 10: HAI MUSIC & MEETING NATIVE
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
// TAB 11: PENGATURAN LEMBAGA & DATABASE (ADMIN)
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
