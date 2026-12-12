/**
 * ============================================================================
 * ANAMNESIS DIGITAL - CLINICAL KNOWLEDGE ENGINE (HAURA INSTITUTE)
 * ============================================================================
 * Berisi:
 * - 21 Diagnosa Medis Lengkap (ICD-10, Gejala Kunci, Lab, Radiologi, Kolaborasi)
 * - 30 Diagnosa Keperawatan Standar SDKI, Luaran SLKI, & Intervensi SIKI
 *   (Observasi, Terapeutik, Edukasi, Kolaborasi)
 * - 1194 Tanda & Gejala Klinis Terstruktur (14 Sistem Organ)
 */

window.HAURA_ANAMNESIS_DB = {
  medicalDiagnoses: [
  {
    "id": "MED-01",
    "code": "E11",
    "name": "Diabetes Mellitus Tipe 2 (Hiperglikemia / Ulkus Diabetikum)",
    "category": "Endokrin & Metabolik",
    "keywords": [
      "poliuria",
      "polidipsia",
      "polifagia",
      "gds tinggi",
      "hba1c",
      "luka kaki",
      "ulkus",
      "kesemutan",
      "neuropati",
      "lemas",
      "penurunan berat badan",
      "ulkus diabetikum"
    ],
    "labKeys": [
      "gds_high",
      "hba1c_high",
      "leukosit_high"
    ],
    "radKeys": [
      "usg_doppler",
      "foto_pedis"
    ],
    "nursingIds": [
      "SDKI-11",
      "SDKI-23",
      "SDKI-24",
      "SDKI-05",
      "SDKI-20"
    ],
    "collaboration": "Kolaborasi pemberian insulin / OAD (Metformin, Glimepiride), pemeriksaan GDS serial & HbA1c, kultur pus luka, debridement bedah, antibiotik spektrum luas bila terinfeksi, dan konsultasi gizi DM."
  },
  {
    "id": "MED-02",
    "code": "I10",
    "name": "Hipertensi Esensial / Krisis Hipertensi",
    "category": "Kardiovaskular",
    "keywords": [
      "tekanan darah tinggi",
      "hipertensi",
      "sakit kepala",
      "tengkuk berat",
      "pusing",
      "berdebar",
      "pandangan kabur",
      "epistaksis",
      "td sistolik",
      "td diastolik"
    ],
    "labKeys": [
      "kreatinin_high",
      "ureum_high",
      "kalium_low"
    ],
    "radKeys": [
      "ekg",
      "foto_thorax",
      "echo"
    ],
    "nursingIds": [
      "SDKI-04",
      "SDKI-16",
      "SDKI-06",
      "SDKI-20",
      "SDKI-30"
    ],
    "collaboration": "Kolaborasi pemberian antihipertensi (Amlodipine, Captopril, Candesartan, atau Nicardipine IV pada krisis), pemantauan EKG 12-lead, evaluasi fungsi ginjal & elektrolit, serta diet rendah garam (DASH)."
  },
  {
    "id": "MED-03",
    "code": "J18.9",
    "name": "Pneumonia Komunitas / Infeksi Saluran Napas Bawah",
    "category": "Sistem Pernapasan",
    "keywords": [
      "batuk berdahak",
      "sputum purulen",
      "sesak napas",
      "dispnea",
      "demam tinggi",
      "menggigil",
      "ronkhi",
      "takipnea",
      "nyeri dada pleuritik",
      "spo2 turun"
    ],
    "labKeys": [
      "leukosit_high",
      "crp_high",
      "pao2_low"
    ],
    "radKeys": [
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-01",
      "SDKI-02",
      "SDKI-03",
      "SDKI-21",
      "SDKI-14"
    ],
    "collaboration": "Kolaborasi terapi oksigen sesuai target SpO2, antibiotik empiris (Ceftriaxone / Azithromycin / Levofloxacin), mukolitik & nebulisasi, pemeriksaan foto thorax & kultur sputum."
  },
  {
    "id": "MED-04",
    "code": "A15.0",
    "name": "Tuberkulosis Paru (TB Paru BTA Positif / Klinis)",
    "category": "Sistem Pernapasan",
    "keywords": [
      "batuk lebih 2 minggu",
      "batuk darah",
      "hemoptisis",
      "keringat malam",
      "penurunan berat badan",
      "demam subfebris",
      "anoreksia",
      "ronkhi apeks",
      "limfadenopati"
    ],
    "labKeys": [
      "leukosit_high",
      "hb_low",
      "crp_high"
    ],
    "radKeys": [
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-01",
      "SDKI-10",
      "SDKI-24",
      "SDKI-20",
      "SDKI-28"
    ],
    "collaboration": "Kolaborasi pemeriksaan TCM GeneXpert / BTA sputum, foto thorax PA, pemberian Obat Anti Tuberkulosis (OAT KDT Kategori 1/2), evaluasi fungsi hati (SGOT/SGPT), dan edukasi etika batuk & PMO."
  },
  {
    "id": "MED-05",
    "code": "J44.9",
    "name": "Penyakit Paru Obstruktif Kronis (PPOK Eksaserbasi Akut)",
    "category": "Sistem Pernapasan",
    "keywords": [
      "sesak napas kronis",
      "riwayat merokok",
      "mengi",
      "wheezing",
      "ekspirasi memanjang",
      "barrel chest",
      "batuk kronis",
      "sputum kental",
      "penggunaan otot bantu napas"
    ],
    "labKeys": [
      "paco2_high",
      "ph_low",
      "pao2_low"
    ],
    "radKeys": [
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-02",
      "SDKI-03",
      "SDKI-01",
      "SDKI-14",
      "SDKI-19"
    ],
    "collaboration": "Kolaborasi oksigenasi terkontrol (nasal kanul / venturi mask target SpO2 88-92%), bronkodilator inhalasi (Salbutamol + Ipratropium), kortikosteroid sistemik, dan Analisa Gas Darah (AGD)."
  },
  {
    "id": "MED-06",
    "code": "J45.9",
    "name": "Asma Bronkial Serangan Akut",
    "category": "Sistem Pernapasan",
    "keywords": [
      "mengi",
      "wheezing",
      "sesak napas mendadak",
      "dada terasa terikat",
      "batuk malam hari",
      "riwayat alergi",
      "takipnea",
      "retraksi dinding dada"
    ],
    "labKeys": [
      "pao2_low",
      "leukosit_high"
    ],
    "radKeys": [
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-03",
      "SDKI-01",
      "SDKI-19",
      "SDKI-02"
    ],
    "collaboration": "Kolaborasi nebulisasi SABA (Salbutamol) tiap 20 menit pada jam pertama, kortikosteroid intravena/oral (Metilprednisolon/Prednison), oksigenasi, dan pemantauan Peak Flow."
  },
  {
    "id": "MED-07",
    "code": "I50.9",
    "name": "Gagal Jantung Kongestif (Congestive Heart Failure / CHF)",
    "category": "Kardiovaskular",
    "keywords": [
      "ortopnea",
      "paroxysmal nocturnal dyspnea",
      "edema tungkai",
      "jvp meningkat",
      "ronkhi basal",
      "hepatomegali",
      "cepat lelah",
      "sesak saat aktivitas",
      "kardiomegali"
    ],
    "labKeys": [
      "natrium_low",
      "kreatinin_high",
      "hb_low"
    ],
    "radKeys": [
      "foto_thorax",
      "ekg",
      "echo"
    ],
    "nursingIds": [
      "SDKI-04",
      "SDKI-09",
      "SDKI-14",
      "SDKI-02",
      "SDKI-28"
    ],
    "collaboration": "Kolaborasi diuretik loop (Furosemide IV/PO), ACE-Inhibitor/ARB, Beta-blocker, pembatasan cairan & natrium, pemantauan balance cairan ketat, dan Echocardiography."
  },
  {
    "id": "MED-08",
    "code": "I24.9",
    "name": "Sindrom Koroner Akut (SKA / Angina Pektoris / STEMI-NSTEMI)",
    "category": "Kardiovaskular",
    "keywords": [
      "nyeri dada kiri",
      "nyeri menjalar ke lengan",
      "keringat dingin",
      "diaforesis",
      "sesak napas",
      "mual",
      "rasa tertekan di dada",
      "st elevasi",
      "troponin"
    ],
    "labKeys": [
      "leukosit_high",
      "gds_high"
    ],
    "radKeys": [
      "ekg",
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-04",
      "SDKI-16",
      "SDKI-05",
      "SDKI-19",
      "SDKI-26"
    ],
    "collaboration": "Kolaborasi protokol MONACO (Morfin, Oksigen, Nitrat, Aspirin, Clopidogrel/Ticagrelor), perekaman EKG 12-lead serial, pemeriksaan Troponin I/T & CKMB, serta persiapan reperfusi/PCI."
  },
  {
    "id": "MED-09",
    "code": "I64",
    "name": "Stroke Iskemik / Hemoragik (Cerebrovascular Accident)",
    "category": "Sistem Persarafan",
    "keywords": [
      "hemiparesis",
      "kelemahan sesisi tubuh",
      "bicara pelo",
      "disartria",
      "afasia",
      "wajah asimetris",
      "penurunan kesadaran",
      "gcs turun",
      "disfagia",
      "pusing berputar"
    ],
    "labKeys": [
      "gds_high",
      "leukosit_high"
    ],
    "radKeys": [
      "ct_scan",
      "ekg"
    ],
    "nursingIds": [
      "SDKI-06",
      "SDKI-13",
      "SDKI-01",
      "SDKI-25",
      "SDKI-20"
    ],
    "collaboration": "Kolaborasi CT-Scan Kepala non-kontras cito, manajemen tekanan darah target stroke, terapi neuroprotektan / antiplatelet (pada iskemik), pemasangan NGT bila disfagia, dan fisioterapi dini."
  },
  {
    "id": "MED-10",
    "code": "A09",
    "name": "Gastroenteritis Akut (GEA) dengan Dehidrasi",
    "category": "Sistem Pencernaan",
    "keywords": [
      "diare cair",
      "bab lebih 3 kali",
      "muntah",
      "turgor kulit menurun",
      "mukosa bibir kering",
      "mata cekung",
      "bising usus meningkat",
      "nyeri perut kolik",
      "haus"
    ],
    "labKeys": [
      "kalium_low",
      "natrium_low",
      "ureum_high",
      "leukosit_high"
    ],
    "radKeys": [
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-07",
      "SDKI-08",
      "SDKI-27",
      "SDKI-18",
      "SDKI-10"
    ],
    "collaboration": "Kolaborasi rehidrasi cairan intravena (Ringer Laktat / NaCl 0.9%) sesuai derajat dehidrasi, pemberian Zinc, probiotik, koreksi elektrolit (kalium), dan pemeriksaan feses lengkap."
  },
  {
    "id": "MED-11",
    "code": "A91",
    "name": "Demam Berdarah Dengue (DBD / Dengue Hemorrhagic Fever)",
    "category": "Infeksi & Hematologi",
    "keywords": [
      "demam tinggi mendadak",
      "nyeri retroorbital",
      "nyeri otot sendi",
      "petekie",
      "epistaksis",
      "gusi berdarah",
      "trombositopenia",
      "hemokonsentrasi",
      "mual muntah",
      "nyeri ulu hati"
    ],
    "labKeys": [
      "trombosit_low",
      "ht_high",
      "leukosit_low"
    ],
    "radKeys": [
      "foto_thorax",
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-21",
      "SDKI-08",
      "SDKI-26",
      "SDKI-18",
      "SDKI-16"
    ],
    "collaboration": "Kolaborasi terapi cairan kristaloid intravena sesuai fase kritis DBD, pemantauan Trombosit & Hematokrit serial tiap 6-12 jam, antipiretik Paracetamol (hindari NSAID/Aspirin), dan waspada tanda syok."
  },
  {
    "id": "MED-12",
    "code": "A01.0",
    "name": "Demam Tifoid (Typhoid Fever)",
    "category": "Infeksi & Pencernaan",
    "keywords": [
      "demam sore malam",
      "demam step ladder",
      "lidah kotor",
      "typhoid tongue",
      "nyeri perut",
      "konstipasi",
      "diare",
      "mual",
      "bradikardia relatif",
      "malaise"
    ],
    "labKeys": [
      "leukosit_low",
      "sgot_high",
      "sgpt_high"
    ],
    "radKeys": [
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-21",
      "SDKI-10",
      "SDKI-29",
      "SDKI-18",
      "SDKI-28"
    ],
    "collaboration": "Kolaborasi pemeriksaan Tubex TF / Widal / kultur darah, pemberian antibiotik (Ceftriaxone / Cefixime / Kloramfenikol), antipiretik, cairan intravena, dan diet lunak rendah serat."
  },
  {
    "id": "MED-13",
    "code": "N18.9",
    "name": "Penyakit Ginjal Kronis (Chronic Kidney Disease / CKD)",
    "category": "Sistem Perkemihan",
    "keywords": [
      "oliguria",
      "anuria",
      "edema anasarka",
      "ureum tinggi",
      "kreatinin tinggi",
      "pucat",
      "anemia",
      "mual muntah uremik",
      "pruritus",
      "sesak napas",
      "hipertensi"
    ],
    "labKeys": [
      "ureum_high",
      "kreatinin_high",
      "hb_low",
      "kalium_high"
    ],
    "radKeys": [
      "usg_abdomen",
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-09",
      "SDKI-12",
      "SDKI-27",
      "SDKI-28",
      "SDKI-10"
    ],
    "collaboration": "Kolaborasi jadwal Hemodialisis (HD), pembatasan asupan cairan & diet rendah protein/kalium/natrium, pemberian eritropoietin/transfusi PRC bila Hb <7 g/dL, dan pemantauan EKG hiperkalemia."
  },
  {
    "id": "MED-14",
    "code": "N39.0",
    "name": "Infeksi Saluran Kemih (ISK / Sistitis / Pielonefritis)",
    "category": "Sistem Perkemihan",
    "keywords": [
      "disuria",
      "nyeri saat berkemih",
      "anyang-anyangan",
      "polakisuria",
      "urgensi urin",
      "nyeri suprapubik",
      "nyeri ketok cva",
      "urin keruh",
      "demam"
    ],
    "labKeys": [
      "leukosit_high",
      "crp_high"
    ],
    "radKeys": [
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-12",
      "SDKI-16",
      "SDKI-21",
      "SDKI-24",
      "SDKI-20"
    ],
    "collaboration": "Kolaborasi pemeriksaan urinalisis & kultur urin, pemberian antibiotik sesuai sensitivitas (Ciprofloxacin / Cefixime / Ceftriaxone), analgesik saluran kemih, dan hidrasi oral adekuat."
  },
  {
    "id": "MED-15",
    "code": "K29.7",
    "name": "Gastritis Akut / GERD / Sindrom Dispepsia",
    "category": "Sistem Pencernaan",
    "keywords": [
      "nyeri epigastrium",
      "nyeri ulu hati",
      "heartburn",
      "rasa terbakar di dada",
      "regurgitasi asam",
      "mual",
      "muntah",
      "kembung",
      "cepat kenyang",
      "sendawa"
    ],
    "labKeys": [
      "hb_low"
    ],
    "radKeys": [
      "ekg",
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-16",
      "SDKI-18",
      "SDKI-10",
      "SDKI-20",
      "SDKI-19"
    ],
    "collaboration": "Kolaborasi pemberian Proton Pump Inhibitor (Omeprazole / Pantoprazole IV/PO), antasida, sukralfat, antiemetik (Ondansetron), dan edukasi pola makan porsi kecil tapi sering."
  },
  {
    "id": "MED-16",
    "code": "K35.8",
    "name": "Appendisitis Akut (Peradangan Usus Buntu)",
    "category": "Bedah & Pencernaan",
    "keywords": [
      "nyeri perut kanan bawah",
      "titik mc burney",
      "nyeri tekan lepas",
      "rebound tenderness",
      "rovsing sign",
      "demam",
      "mual muntah",
      "anoreksia",
      "leukositosis"
    ],
    "labKeys": [
      "leukosit_high",
      "crp_high"
    ],
    "radKeys": [
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-16",
      "SDKI-24",
      "SDKI-19",
      "SDKI-18",
      "SDKI-21"
    ],
    "collaboration": "Kolaborasi konsultasi dokter spesialis bedah cito untuk appendektomi, puasa pra-operasi, pemasangan infus cairan rumatan, antibiotik profilaksis pra-bedah, dan pemantauan tanda peritonitis."
  },
  {
    "id": "MED-17",
    "code": "A41.9",
    "name": "Sepsis & Syok Septik",
    "category": "Kegawatdaruratan & Infeksi",
    "keywords": [
      "hipotensi",
      "td rendah",
      "takikardia",
      "takipnea",
      "demam tinggi",
      "hipotermia",
      "akral dingin",
      "crt memanjang",
      "penurunan kesadaran",
      "oliguria",
      "leukositosis"
    ],
    "labKeys": [
      "leukosit_high",
      "crp_high",
      "trombosit_low",
      "kreatinin_high",
      "ph_low"
    ],
    "radKeys": [
      "foto_thorax",
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-26",
      "SDKI-05",
      "SDKI-21",
      "SDKI-08",
      "SDKI-02"
    ],
    "collaboration": "Kolaborasi Hour-1 Sepsis Bundle: pengambilan kultur darah sebelum antibiotik, antibiotik spektrum luas IV dalam 1 jam, resusitasi kristaloid 30 mL/kgBB, dan vasopressor (Norepinefrin) bila MAP <65 mmHg."
  },
  {
    "id": "MED-18",
    "code": "D64.9",
    "name": "Anemia Berat / Anemia Defisiensi Besi",
    "category": "Hematologi",
    "keywords": [
      "konjungtiva anemis",
      "pucat",
      "lemas",
      "cepat lelah",
      "pusing berkunang",
      "takikardia",
      "sesak saat aktivitas",
      "crt melambat",
      "hb rendah"
    ],
    "labKeys": [
      "hb_low",
      "ht_low"
    ],
    "radKeys": [
      "ekg"
    ],
    "nursingIds": [
      "SDKI-05",
      "SDKI-14",
      "SDKI-28",
      "SDKI-10",
      "SDKI-25"
    ],
    "collaboration": "Kolaborasi pemeriksaan darah lengkap, gambaran darah tepi & profil besi, transfusi Packed Red Cells (PRC) bila Hb <7-8 g/dL atau simtomatik, serta suplementasi zat besi & asam folat."
  },
  {
    "id": "MED-19",
    "code": "K74.6",
    "name": "Sirosis Hepatis Dekompensata / Hepatitis Akut",
    "category": "Hepatobilier",
    "keywords": [
      "ikterus",
      "sklera ikterik",
      "asites",
      "perut membuncit",
      "spider nevi",
      "edema tungkai",
      "hematemesis",
      "melena",
      "urin seperti teh",
      "ensefalopati hepatik"
    ],
    "labKeys": [
      "sgot_high",
      "sgpt_high",
      "albumin_low",
      "trombosit_low"
    ],
    "radKeys": [
      "usg_abdomen"
    ],
    "nursingIds": [
      "SDKI-09",
      "SDKI-10",
      "SDKI-26",
      "SDKI-23",
      "SDKI-28"
    ],
    "collaboration": "Kolaborasi pemberian hepatoprotektor, infus Albumin, diuretik (Spironolakton + Furosemide), laktulosa bila ensefalopati, pemantauan lingkar perut harian, dan evaluasi fungsi koagulasi."
  },
  {
    "id": "MED-20",
    "code": "T14.1",
    "name": "Luka Akut / Luka Pasca Operasi / Infeksi Luka Operasi (ILO)",
    "category": "Bedah & Integumen",
    "keywords": [
      "luka terbuka",
      "robekan jaringan",
      "eksudat purulen",
      "pus",
      "kemerahan sekitar luka",
      "eritema",
      "bengkak lokal",
      "nyeri tekan luka",
      "jaringan nekrotik",
      "slough"
    ],
    "labKeys": [
      "leukosit_high",
      "crp_high",
      "albumin_low"
    ],
    "radKeys": [
      "foto_pedis"
    ],
    "nursingIds": [
      "SDKI-23",
      "SDKI-24",
      "SDKI-16",
      "SDKI-10",
      "SDKI-20"
    ],
    "collaboration": "Kolaborasi perawatan luka modern (pengkajian TIME, debridement, pemilihan dressing sesuai eksudat), pemberian antibiotik topikal/sistemik, analgesik, dan diet tinggi kalori tinggi protein (TKTP)."
  },
  {
    "id": "MED-21",
    "code": "E11.1",
    "name": "Ketoasidosis Diabetikum (KAD / Hiperglikemia Krisis)",
    "category": "Kegawatdaruratan Endokrin",
    "keywords": [
      "napas kussmaul",
      "napas bau aseton",
      "hiperglikemia berat",
      "dehidrasi berat",
      "muntah hebat",
      "nyeri perut difus",
      "penurunan kesadaran",
      "takikardia",
      "poliuria"
    ],
    "labKeys": [
      "gds_high",
      "ph_low",
      "kalium_low",
      "natrium_low"
    ],
    "radKeys": [
      "ekg",
      "foto_thorax"
    ],
    "nursingIds": [
      "SDKI-11",
      "SDKI-08",
      "SDKI-27",
      "SDKI-03",
      "SDKI-26"
    ],
    "collaboration": "Kolaborasi protokol KAD: rehidrasi NaCl 0.9% bertahap, drip insulin reguler IV kontinu dengan pemantauan GDS tiap jam, koreksi kalium serum, dan pemantauan Analisa Gas Darah."
  }
],
  nursingDiagnoses: [
  {
    "id": "SDKI-01",
    "sdkiCode": "D.0001",
    "name": "Bersihan Jalan Napas Tidak Efektif",
    "category": "Fisiologis - Respirasi",
    "keywords": [
      "batuk berdahak",
      "batuk tidak efektif",
      "sputum",
      "ronkhi",
      "mengi",
      "wheezing",
      "sesak napas",
      "dispnea",
      "sulit mengeluarkan dahak"
    ],
    "slki": {
      "code": "L.01001",
      "title": "Bersihan Jalan Napas",
      "criteria": [
        "Batuk efektif meningkat (Skor 5)",
        "Produksi sputum menurun (Skor 5)",
        "Mengi / wheezing / ronkhi menurun (Skor 5)",
        "Dispnea dan gelisah menurun (Skor 5)",
        "Frekuensi dan pola napas membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.01011",
      "title": "Manajemen Jalan Napas & Latihan Batuk Efektif",
      "observasi": [
        "Monitor pola napas (frekuensi, kedalaman, usaha napas) setiap 2-4 jam",
        "Monitor bunyi napas tambahan (gurgling, mengi, wheezing, ronkhi kering/basah)",
        "Monitor sputum (jumlah, warna, konsistensi, dan aroma)"
      ],
      "terapeutik": [
        "Pertahankan kepatenan jalan napas dengan head-tilt chin-lift atau jaw-thrust bila perlu",
        "Posisikan pasien semi-Fowler atau Fowler (30-45 derajat)",
        "Berikan minuman air hangat untuk membantu mengencerkan sekret",
        "Lakukan fisioterapi dada (perkusi & vibrasi) dan penghisapan lendir (suction) <15 detik bila perlu",
        "Berikan oksigen sesuai kebutuhan klinis"
      ],
      "edukasi": [
        "Anjurkan asupan cairan 2000 mL/hari jika tidak ada kontraindikasi",
        "Ajarkan teknik batuk efektif (tarik napas dalam 2x, tahan 3 detik, batukkan kuat pada tarikan ke-3)"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian bronkodilator, ekspektoran, atau mukolitik via nebulizer/oral sesuai program medis"
      ]
    }
  },
  {
    "id": "SDKI-02",
    "sdkiCode": "D.0003",
    "name": "Gangguan Pertukaran Gas",
    "category": "Fisiologis - Respirasi",
    "keywords": [
      "spo2 turun",
      "hipoksia",
      "sianosis",
      "dispnea",
      "pao2",
      "paco2",
      "ph",
      "gelisah",
      "napas cuping hidung",
      "ronkhi"
    ],
    "slki": {
      "code": "L.01003",
      "title": "Pertukaran Gas",
      "criteria": [
        "Tingkat kesadaran meningkat (Skor 5)",
        "Dispnea dan bunyi napas tambahan menurun (Skor 5)",
        "PCO2 dan PO2 dalam rentang normal membaik (Skor 5)",
        "pH arteri dan saturasi oksigen (SpO2 >= 95%) membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.01014",
      "title": "Pemantauan Respirasi & Terapi Oksigen",
      "observasi": [
        "Monitor frekuensi, irama, kedalaman, dan upaya napas",
        "Monitor saturasi oksigen (SpO2) secara kontinu/berkala",
        "Monitor nilai Analisa Gas Darah (AGD: pH, PaCO2, PaO2, HCO3) dan tanda hipoksia/sianosis"
      ],
      "terapeutik": [
        "Atur interval pemantauan respirasi sesuai kondisi pasien",
        "Pertahankan kepatenan jalan napas dan berikan oksigenasi sesuai aliran yang ditentukan",
        "Dokumentasikan hasil pemantauan respirasi secara berkala"
      ],
      "edukasi": [
        "Jelaskan tujuan dan prosedur pemantauan respirasi serta penggunaan alat oksigen kepada pasien/keluarga"
      ],
      "kolaborasi": [
        "Kolaborasi penentuan dosis oksigen (Nasal Kanul / NRM / HFNC) dan pengambilan sampel AGD"
      ]
    }
  },
  {
    "id": "SDKI-03",
    "sdkiCode": "D.0005",
    "name": "Pola Napas Tidak Efektif",
    "category": "Fisiologis - Respirasi",
    "keywords": [
      "takipnea",
      "bradipnea",
      "napas kussmaul",
      "otot bantu napas",
      "retraksi",
      "ekspirasi memanjang",
      "sesak napas",
      "ortopnea"
    ],
    "slki": {
      "code": "L.01004",
      "title": "Pola Napas",
      "criteria": [
        "Dispnea dan penggunaan otot bantu napas menurun (Skor 5)",
        "Pemanjangan fase ekspirasi menurun (Skor 5)",
        "Frekuensi napas membaik (16-20 x/menit) (Skor 5)",
        "Kedalaman napas membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.01011",
      "title": "Manajemen Jalan Napas & Dukungan Ventilasi",
      "observasi": [
        "Monitor frekuensi, irama, kedalaman, dan simetri ekspansi dinding dada",
        "Monitor adanya penggunaan otot bantu pernapasan (sternokleidomastoideus, interkostal)"
      ],
      "terapeutik": [
        "Posisikan pasien semi-Fowler atau posisi tripod untuk memaksimalkan ekspansi paru",
        "Longgarkan pakaian yang ketat di area dada dan leher",
        "Ciptakan lingkungan tenang untuk menurunkan kecemasan yang memperberat sesak"
      ],
      "edukasi": [
        "Ajarkan teknik pernapasan bibir dirapatkan (pursed-lip breathing) dan relaksasi napas dalam"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian bronkodilator inhalasi dan terapi oksigen"
      ]
    }
  },
  {
    "id": "SDKI-04",
    "sdkiCode": "D.0008",
    "name": "Penurunan Curah Jantung",
    "category": "Fisiologis - Sirkulasi",
    "keywords": [
      "takikardia",
      "bradikardia",
      "palpitasi",
      "berdebar",
      "edema tungkai",
      "jvp meningkat",
      "ortopnea",
      "tekanan darah",
      "lelah",
      "akral dingin"
    ],
    "slki": {
      "code": "L.02008",
      "title": "Curah Jantung",
      "criteria": [
        "Kekuatan nadi perifer meningkat (Skor 5)",
        "Palpitasi, bradikardia/takikardia, dan lelah menurun (Skor 5)",
        "Edema perifer dan distensi vena jugularis menurun (Skor 5)",
        "Tekanan darah dan Capillary Refill Time (CRT < 2 detik) membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.02075",
      "title": "Perawatan Jantung Akut",
      "observasi": [
        "Identifikasi tanda/gejala primer dan sekunder penurunan curah jantung (dispnea, kelelahan, edema, ortopnea)",
        "Monitor tekanan darah, frekuensi nadi, saturasi oksigen, dan intake-output cairan tiap jam/shift",
        "Monitor rekaman EKG 12-lead untuk perubahan segmen ST dan aritmia"
      ],
      "terapeutik": [
        "Posisikan pasien semi-Fowler atau Fowler dengan kaki menggantung/nyaman",
        "Berikan diet jantung yang sesuai (batasi kafein, natrium, kolesterol, dan makanan tinggi lemak)",
        "Pertahankan tirah baring (bedrest) selama fase akut"
      ],
      "edukasi": [
        "Anjurkan beraktivitas fisik secara bertahap sesuai toleransi jantung",
        "Anjurkan pasien dan keluarga mengukur berat badan harian dan melaporkan bila naik >1 kg/hari"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian antiaritmia, inotropik, vasodilator, atau diuretik sesuai indikasi medis"
      ]
    }
  },
  {
    "id": "SDKI-05",
    "sdkiCode": "D.0009",
    "name": "Perfusi Perifer Tidak Efektif",
    "category": "Fisiologis - Sirkulasi",
    "keywords": [
      "crt memanjang",
      "akral dingin",
      "pucat",
      "konjungtiva anemis",
      "nadi perifer lemah",
      "kesemutan",
      "parestesia",
      "klaudikasio",
      "edema ekstremitas"
    ],
    "slki": {
      "code": "L.02011",
      "title": "Perfusi Perifer",
      "criteria": [
        "Denyut nadi perifer meningkat (Skor 5)",
        "Warna kulit pucat dan akral dingin menurun (Skor 5)",
        "Pengisian kapiler (CRT) membaik (< 2 detik) (Skor 5)",
        "Turgor kulit dan sensasi ekstremitas membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.02079",
      "title": "Perawatan Sirkulasi",
      "observasi": [
        "Periksa sirkulasi perifer (nadi perifer, edema, pengisian kapiler/CRT, warna, suhu ekstremitas)",
        "Identifikasi faktor risiko gangguan sirkulasi (diabetes, perokok, hipertensi, anemia)"
      ],
      "terapeutik": [
        "Hindari pemasangan infus atau pengambilan darah di area keterbatasan perfusi",
        "Hindari pengukuran tekanan darah pada ekstremitas dengan keterbatasan perfusi",
        "Lakukan perawatan kaki dan kuku secara higienis tanpa trauma"
      ],
      "edukasi": [
        "Anjurkan berhenti merokok dan berolahraga rutin ringan sesuai kemampuan",
        "Anjurkan memeriksa kulit kaki setiap hari terutama pada pasien diabetes"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian antiplatelet, antikoagulan, atau transfusi darah bila anemia berat"
      ]
    }
  },
  {
    "id": "SDKI-06",
    "sdkiCode": "D.0017",
    "name": "Risiko Perfusi Serebral Tidak Efektif",
    "category": "Fisiologis - Sirkulasi",
    "keywords": [
      "penurunan kesadaran",
      "gcs turun",
      "hemiparesis",
      "bicara pelo",
      "sakit kepala hebat",
      "pupil anisokor",
      "muntah proyektil",
      "krisis hipertensi"
    ],
    "slki": {
      "code": "L.02014",
      "title": "Perfusi Serebral",
      "criteria": [
        "Tingkat kesadaran (GCS) meningkat (Skor 5)",
        "Sakit kepala, gelisah, dan kecemasan menurun (Skor 5)",
        "Tekanan darah sistolik dan diastolik membaik dalam batas aman (Skor 5)",
        "Refleks saraf membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.06194",
      "title": "Manajemen Peningkatan Tekanan Intrakranial (TIK)",
      "observasi": [
        "Monitor tanda/gejala peningkatan TIK (tekanan darah meningkat, bradikardia, pola napas ireguler, kesadaran menurun)",
        "Monitor status neurologis menggunakan Glasgow Coma Scale (GCS) dan reaksi pupil tiap jam"
      ],
      "terapeutik": [
        "Minimalkan stimulus dengan menyediakan lingkungan yang tenang",
        "Berikan posisi semi-Fowler 30 derajat dengan kepala netral (hindari fleksi leher)",
        "Cegah terjadinya kejang dan pertahankan suhu tubuh normal"
      ],
      "edukasi": [
        "Informasikan kepada keluarga mengenai tanda bahaya neurologis yang harus segera dilaporkan"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian sedasi, antikonvulsan, atau diuretik osmotik (Manitol) sesuai instruksi dokter"
      ]
    }
  },
  {
    "id": "SDKI-07",
    "sdkiCode": "D.0020",
    "name": "Diare",
    "category": "Fisiologis - Eliminasi",
    "keywords": [
      "diare",
      "bab cair",
      "frekuensi bab",
      "bising usus meningkat",
      "nyeri perut",
      "kram abdomen",
      "feses encer"
    ],
    "slki": {
      "code": "L.04033",
      "title": "Eliminasi Fekal",
      "criteria": [
        "Kontrol pengeluaran feses meningkat (Skor 5)",
        "Konsistensi feses membaik (berbentuk) (Skor 5)",
        "Frekuensi defekasi membaik (1-2x/hari) (Skor 5)",
        "Peristaltik usus membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03101",
      "title": "Manajemen Diare",
      "observasi": [
        "Identifikasi penyebab diare (infeksi, makanan, efek obat)",
        "Monitor warna, volume, frekuensi, dan konsistensi tinja serta bising usus"
      ],
      "terapeutik": [
        "Berikan asupan cairan oral (Oralit / larutan gula-garam) setiap kali selesai BAB",
        "Pasang jalur intravena dan berikan cairan rehidrasi bila dehidrasi sedang-berat",
        "Ambil sampel feses untuk pemeriksaan laboratorium bila diare berdarah/berlendir"
      ],
      "edukasi": [
        "Anjurkan makanan porsi kecil dan sering secara bertahap, hindari makanan pedas/berserat tinggi sementara",
        "Edukasi cuci tangan pakai sabun dan kebersihan makanan"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian obat antimotilitas (sesuai indikasi), Zinc, probiotik, atau antibiotik spesifik"
      ]
    }
  },
  {
    "id": "SDKI-08",
    "sdkiCode": "D.0023",
    "name": "Hipovolemia",
    "category": "Fisiologis - Nutrisi & Cairan",
    "keywords": [
      "turgor kulit menurun",
      "mukosa bibir kering",
      "mata cekung",
      "haus",
      "oliguria",
      "urin pekat",
      "hipotensi",
      "takikardia",
      "hematokrit meningkat"
    ],
    "slki": {
      "code": "L.03028",
      "title": "Status Cairan",
      "criteria": [
        "Kekuatan nadi dan turgor kulit meningkat (Skor 5)",
        "Output urin meningkat (>= 0.5-1 mL/kgBB/jam) (Skor 5)",
        "Dispnea, perasaan lemah, dan keluhan haus menurun (Skor 5)",
        "Membran mukosa lembap dan tekanan darah membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03116",
      "title": "Manajemen Hipovolemia",
      "observasi": [
        "Periksa tanda dan gejala hipovolemia (frekuensi nadi meningkat, nadi teraba lemah, TD menurun, turgor kulit menurun, mukosa kering, volume urin menurun)",
        "Monitor intake dan output cairan (balance cairan) setiap 4-8 jam"
      ],
      "terapeutik": [
        "Hitung kebutuhan cairan harian pasien",
        "Berikan posisi modified Trendelenburg bila terjadi hipotensi ortostatik/syok",
        "Berikan asupan cairan oral adekuat bila tidak mual/muntah"
      ],
      "edukasi": [
        "Anjurkan memperbanyak asupan cairan oral dan menghindari perubahan posisi mendadak"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian cairan IV isotonis (NaCl 0.9%, Ringer Laktat) atau produk darah sesuai kebutuhan"
      ]
    }
  },
  {
    "id": "SDKI-09",
    "sdkiCode": "D.0022",
    "name": "Hipervolemia",
    "category": "Fisiologis - Nutrisi & Cairan",
    "keywords": [
      "edema",
      "anasarka",
      "asites",
      "jvp meningkat",
      "ronkhi basah",
      "berat badan naik cepat",
      "oliguria",
      "orthopnea"
    ],
    "slki": {
      "code": "L.03020",
      "title": "Keseimbangan Cairan",
      "criteria": [
        "Asupan cairan dan haluaran urin seimbang membaik (Skor 5)",
        "Edema perifer dan asites menurun (Skor 5)",
        "Tekanan darah dan berat badan stabil membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03114",
      "title": "Manajemen Hipervolemia",
      "observasi": [
        "Periksa tanda dan gejala hipervolemia (ortopnea, dispnea, edema pitting, JVP meningkat, suara napas tambahan)",
        "Monitor intake dan output cairan serta timbang berat badan setiap hari pada waktu yang sama"
      ],
      "terapeutik": [
        "Batasi asupan cairan dan garam sesuai protokol klinis",
        "Tinggikan kepala tempat tidur 30-40 derajat dan elevasikan ekstremitas yang edema"
      ],
      "edukasi": [
        "Ajarkan cara membatasi cairan harian dan mencatat jumlah minuman yang dikonsumsi"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian diuretik (Furosemide / Spironolakton) dan persiapan hemodialisis bila perlu"
      ]
    }
  },
  {
    "id": "SDKI-10",
    "sdkiCode": "D.0019",
    "name": "Defisit Nutrisi",
    "category": "Fisiologis - Nutrisi & Cairan",
    "keywords": [
      "penurunan berat badan",
      "nafsu makan menurun",
      "anoreksia",
      "cepat kenyang",
      "albumin rendah",
      "membran mukosa pucat",
      "otot mengunyah lemah",
      "imt kurang"
    ],
    "slki": {
      "code": "L.03030",
      "title": "Status Nutrisi",
      "criteria": [
        "Porsi makan yang dihabiskan meningkat (Skor 5)",
        "Nafsu makan membaik (Skor 5)",
        "Berat badan dan Indeks Massa Tubuh (IMT) membaik (Skor 5)",
        "Kadar serum albumin membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03119",
      "title": "Manajemen Nutrisi",
      "observasi": [
        "Identifikasi status nutrisi, alergi makanan, dan intoleransi makanan",
        "Monitor asupan makanan (porsi yang dihabiskan), berat badan, dan hasil pemeriksaan laboratorium (albumin, Hb)"
      ],
      "terapeutik": [
        "Lakukan oral hygiene sebelum makan untuk meningkatkan kenyamanan",
        "Sajikan makanan secara menarik pada suhu yang sesuai dan berikan makanan tinggi kalori tinggi protein (TKTP)"
      ],
      "edukasi": [
        "Anjurkan posisi duduk saat makan dan makan porsi kecil tapi sering"
      ],
      "kolaborasi": [
        "Kolaborasi dengan ahli gizi untuk menentukan jumlah kalori dan jenis nutrien yang dibutuhkan"
      ]
    }
  },
  {
    "id": "SDKI-11",
    "sdkiCode": "D.0027",
    "name": "Ketidakstabilan Kadar Glukosa Darah",
    "category": "Fisiologis - Nutrisi & Cairan",
    "keywords": [
      "gds tinggi",
      "hiperglikemia",
      "hipoglikemia",
      "poliuria",
      "polidipsia",
      "lemas",
      "gemetar",
      "keringat dingin",
      "pusing",
      "mengantuk"
    ],
    "slki": {
      "code": "L.03022",
      "title": "Kestabilan Kadar Glukosa Darah",
      "criteria": [
        "Koordinasi dan tingkat kesadaran meningkat (Skor 5)",
        "Mengantuk, pusing, lelah/lesu, dan keluhan lapar menurun (Skor 5)",
        "Kadar glukosa dalam darah membaik (80-140 mg/dL) (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03115",
      "title": "Manajemen Hiperglikemia / Hipoglikemia",
      "observasi": [
        "Identifikasi kemungkinan penyebab hiperglikemia atau hipoglikemia",
        "Monitor kadar glukosa darah (GDS/GDP) sesuai jadwal serta tanda-tanda ketonuria/napas bau aseton"
      ],
      "terapeutik": [
        "Berikan asupan cairan oral bila hiperglikemia tanpa muntah, atau glukosa oral/IV bila hipoglikemia",
        "Konsultasikan dengan medis jika tanda dan gejala hiperglikemia tetap ada atau memburuk"
      ],
      "edukasi": [
        "Anjurkan kepatuhan terhadap diet DM (3J: Jadwal, Jumlah, Jenis) dan olahraga teratur",
        "Ajarkan pengelolaan diabetes mandiri dan pengenalan tanda hipoglikemia"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian insulin, cairan IV, dan koreksi kalium sesuai protokol"
      ]
    }
  },
  {
    "id": "SDKI-12",
    "sdkiCode": "D.0040",
    "name": "Gangguan Eliminasi Urin",
    "category": "Fisiologis - Eliminasi",
    "keywords": [
      "disuria",
      "nyeri berkemih",
      "polakisuria",
      "urgensi",
      "nokturia",
      "retensi urin",
      "distensi kandung kemih",
      "urin menetes"
    ],
    "slki": {
      "code": "L.04034",
      "title": "Eliminasi Urin",
      "criteria": [
        "Sensasi berkemih meningkat (Skor 5)",
        "Desakan berkemih (urgensi), disuria, dan distensi kandung kemih menurun (Skor 5)",
        "Frekuensi BAK dan karakteristik urin membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.04152",
      "title": "Manajemen Eliminasi Urin",
      "observasi": [
        "Identifikasi tanda dan gejala retensi atau inkontinensia urin",
        "Monitor eliminasi urin (frekuensi, konsistensi, aroma, volume, dan warna)"
      ],
      "terapeutik": [
        "Catat waktu-waktu dan haluaran berkemih",
        "Ambil sampel urin tengah (midstream) untuk pemeriksaan urinalisis/kultur"
      ],
      "edukasi": [
        "Ajarkan tanda dan gejala infeksi saluran kemih serta anjurkan minum air putih 2-2.5 L/hari bila tidak ada pembatasan cairan",
        "Anjurkan tidak menahan keinginan berkemih dan membersihkan area perineal dari depan ke belakang"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian obat antispasmodik, antibiotik, atau pemasangan kateter urin bila retensi"
      ]
    }
  },
  {
    "id": "SDKI-13",
    "sdkiCode": "D.0054",
    "name": "Gangguan Mobilitas Fisik",
    "category": "Fisiologis - Aktivitas & Istirahat",
    "keywords": [
      "hemiparesis",
      "kelemahan ekstremitas",
      "kekuatan otot menurun",
      "rentang gerak menurun",
      "rom terbatas",
      "sulit menggerakkan",
      "nyeri saat bergerak"
    ],
    "slki": {
      "code": "L.05042",
      "title": "Mobilitas Fisik",
      "criteria": [
        "Pergerakan ekstremitas meningkat (Skor 5)",
        "Kekuatan otot dan rentang gerak (ROM) meningkat (Skor 5)",
        "Nyeri, kecemasan, dan kekakuan sendi menurun (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.05173",
      "title": "Dukungan Mobilisasi & Latihan Rentang Gerak (ROM)",
      "observasi": [
        "Identifikasi adanya nyeri atau keluhan fisik lainnya serta toleransi fisik melakukan pergerakan",
        "Monitor frekuensi jantung dan tekanan darah sebelum memulai mobilisasi"
      ],
      "terapeutik": [
        "Fasilitasi aktivitas mobilisasi dengan alat bantu (pagar tempat tidur, tongkat, kursi roda)",
        "Lakukan latihan ROM pasif/aktif setiap 8 jam dan ubah posisi miring kanan-kiri tiap 2 jam"
      ],
      "edukasi": [
        "Jelaskan tujuan dan prosedur mobilisasi serta ajarkan mobilisasi sederhana di tempat tidur"
      ],
      "kolaborasi": [
        "Kolaborasi dengan fisioterapis untuk program rehabilitasi medik bertahap"
      ]
    }
  },
  {
    "id": "SDKI-14",
    "sdkiCode": "D.0056",
    "name": "Intoleransi Aktivitas",
    "category": "Fisiologis - Aktivitas & Istirahat",
    "keywords": [
      "mengeluh lelah",
      "sesak saat aktivitas",
      "frekuensi jantung meningkat saat aktivitas",
      "merasa lemah",
      "sianosis setelah aktivitas"
    ],
    "slki": {
      "code": "L.05047",
      "title": "Toleransi Aktivitas",
      "criteria": [
        "Kemudahan melakukan aktivitas sehari-hari meningkat (Skor 5)",
        "Keluhan lelah dan dispnea saat/setelah aktivitas menurun (Skor 5)",
        "Frekuensi nadi dan tekanan darah setelah aktivitas membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.05178",
      "title": "Manajemen Energi",
      "observasi": [
        "Identifikasi gangguan fungsi tubuh yang mengakibatkan kelelahan",
        "Monitor kelelahan fisik dan emosional serta lokasi/ketidaknyamanan selama bergerak"
      ],
      "terapeutik": [
        "Sediakan lingkungan nyaman dan rendah stimulus",
        "Lakukan latihan rentang gerak pasif/aktif dan fasilitasi duduk di sisi tempat tidur"
      ],
      "edukasi": [
        "Anjurkan tirah baring saat fase akut dan melakukan aktivitas secara bertahap",
        "Anjurkan menghubungi perawat jika tanda dan gejala kelelahan tidak berkurang"
      ],
      "kolaborasi": [
        "Kolaborasi dengan ahli gizi tentang cara meningkatkan asupan makanan berenergi"
      ]
    }
  },
  {
    "id": "SDKI-15",
    "sdkiCode": "D.0055",
    "name": "Gangguan Pola Tidur",
    "category": "Fisiologis - Aktivitas & Istirahat",
    "keywords": [
      "sulit tidur",
      "insomnia",
      "sering terjaga",
      "tidak puas tidur",
      "istirahat tidak cukup",
      "lingkaran hitam mata"
    ],
    "slki": {
      "code": "L.05045",
      "title": "Pola Tidur",
      "criteria": [
        "Keluhan sulit tidur dan sering terjaga menurun (Skor 5)",
        "Keluhan tidak puas tidur menurun (Skor 5)",
        "Kemampuan beraktivitas setelah bangun tidur meningkat (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.05174",
      "title": "Dukungan Tidur",
      "observasi": [
        "Identifikasi pola aktivitas dan tidur serta faktor pengganggu tidur (fisik/psikologis)"
      ],
      "terapeutik": [
        "Modifikasi lingkungan (pencahayaan redup, kebisingan minimal, suhu nyaman)",
        "Batasi waktu tidur siang jika perlu dan jadwalkan tindakan keperawatan agar tidak mengganggu jam tidur malam"
      ],
      "edukasi": [
        "Jelaskan pentingnya tidur cukup selama sakit dan ajarkan relaksasi otot autogenik sebelum tidur"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian obat tidur/ansiolitik hanya bila sangat diperlukan dan sesuai instruksi dokter"
      ]
    }
  },
  {
    "id": "SDKI-16",
    "sdkiCode": "D.0077",
    "name": "Nyeri Akut",
    "category": "Psikologis - Nyeri & Kenyamanan",
    "keywords": [
      "nyeri",
      "meringis",
      "skala nyeri",
      "bersikap protektif",
      "gelisah",
      "frekuensi nadi meningkat",
      "nyeri tekan",
      "nyeri dada",
      "nyeri ulu hati",
      "nyeri perut"
    ],
    "slki": {
      "code": "L.08066",
      "title": "Tingkat Nyeri",
      "criteria": [
        "Keluhan nyeri menurun (Skala nyeri <= 2/10) (Skor 5)",
        "Meringis, sikap protektif, dan gelisah menurun (Skor 5)",
        "Frekuensi nadi dan tekanan darah membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.08238",
      "title": "Manajemen Nyeri",
      "observasi": [
        "Identifikasi lokasi, karakteristik, durasi, frekuensi, kualitas, dan intensitas nyeri (PQRST)",
        "Identifikasi skala nyeri (NRS 0-10) dan respons nyeri non-verbal"
      ],
      "terapeutik": [
        "Berikan teknik nonfarmakologis untuk mengurangi rasa nyeri (napas dalam, kompres hangat/dingin, terapi musik, distraksi)",
        "Kontrol lingkungan yang memperberat rasa nyeri (suhu ruangan, pencahayaan, kebisingan)"
      ],
      "edukasi": [
        "Jelaskan penyebab, periode, dan pemicu nyeri serta ajarkan teknik nonfarmakologis secara mandiri"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian analgetik (Paracetamol, Ketorolac, Tramadol, atau Morfin sesuai skala nyeri dan instruksi medis)"
      ]
    }
  },
  {
    "id": "SDKI-17",
    "sdkiCode": "D.0078",
    "name": "Nyeri Kronis",
    "category": "Psikologis - Nyeri & Kenyamanan",
    "keywords": [
      "nyeri lebih 3 bulan",
      "nyeri kronis",
      "merasa depresi",
      "takut mengalami cedera berulang",
      "pola tidur berubah",
      "anoreksia"
    ],
    "slki": {
      "code": "L.08066",
      "title": "Tingkat Nyeri & Kontrol Nyeri",
      "criteria": [
        "Kemampuan mengenali onset dan penyebab nyeri meningkat (Skor 5)",
        "Kemampuan menggunakan teknik non-farmakologis meningkat (Skor 5)",
        "Keluhan nyeri kronis menurun (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.08238",
      "title": "Manajemen Nyeri Kronis & Terapi Relaksasi",
      "observasi": [
        "Identifikasi riwayat nyeri kronis, dampak pada kualitas hidup, dan faktor yang memperingan/memperberat"
      ],
      "terapeutik": [
        "Fasilitasi istirahat dan tidur, serta libatkan keluarga dalam dukungan psikologis pasien"
      ],
      "edukasi": [
        "Edukasi strategi meredakan nyeri jangka panjang dan pentingnya kepatuhan terapi"
      ],
      "kolaborasi": [
        "Kolaborasi dengan tim manajemen nyeri / rehabilitasi medik untuk terapi multimodal"
      ]
    }
  },
  {
    "id": "SDKI-18",
    "sdkiCode": "D.0076",
    "name": "Nausea (Mual & Muntah)",
    "category": "Psikologis - Nyeri & Kenyamanan",
    "keywords": [
      "mual",
      "muntah",
      "ingin muntah",
      "tidak berminat makan",
      "saliva meningkat",
      "pucat",
      "takikardia"
    ],
    "slki": {
      "code": "L.08065",
      "title": "Tingkat Nausea",
      "criteria": [
        "Keluhan mual dan perasaan ingin muntah menurun (Skor 5)",
        "Nafsu makan meningkat (Skor 5)",
        "Jumlah saliva dan frekuensi menelan membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03117",
      "title": "Manajemen Mual & Muntah",
      "observasi": [
        "Identifikasi pengalaman mual, frekuensi, durasi, tingkat keparahan, dan faktor pemicu",
        "Monitor asupan nutrisi dan cairan serta tanda dehidrasi akibat muntah"
      ],
      "terapeutik": [
        "Kendalikan faktor lingkungan penyebab mual (bau tidak sedap, suara bising)",
        "Berikan makanan dingin/suhu ruang, tidak berbau menyengat, dan dalam porsi kecil"
      ],
      "edukasi": [
        "Anjurkan istirahat dan tidur yang cukup serta ajarkan teknik nonfarmakologis (relaksasi, akupresur P6, aromaterapi)"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian antiemetik (Ondansetron, Metoclopramide, atau Domperidone)"
      ]
    }
  },
  {
    "id": "SDKI-19",
    "sdkiCode": "D.0080",
    "name": "Ansietas (Kecemasan)",
    "category": "Psikologis - Integritas Ego",
    "keywords": [
      "cemas",
      "khawatir",
      "gelisah",
      "tegang",
      "sulit berkonsentrasi",
      "frekuensi napas meningkat",
      "tremor",
      "takut operasi"
    ],
    "slki": {
      "code": "L.09093",
      "title": "Tingkat Ansietas",
      "criteria": [
        "Verbalisasi khawatir akibat kondisi yang dihadapi menurun (Skor 5)",
        "Perilaku gelisah dan tegang menurun (Skor 5)",
        "Konsentrasi dan pola tidur membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.09314",
      "title": "Reduksi Ansietas",
      "observasi": [
        "Identifikasi saat tingkat ansietas berubah (kondisi, waktu, stresor) dan tanda verbal/nonverbal kecemasan"
      ],
      "terapeutik": [
        "Ciptakan suasana terapeutik untuk menumbuhkan kepercayaan",
        "Temani pasien untuk mengurangi kecemasan, dengarkan dengan penuh perhatian, dan gunakan pendekatan tenang"
      ],
      "edukasi": [
        "Jelaskan prosedur tindakan medis/keperawatan secara jelas dan ajarkan teknik relaksasi napas dalam"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian obat antiansietas bila ansietas berat tidak teratasi dengan teknik nonfarmakologis"
      ]
    }
  },
  {
    "id": "SDKI-20",
    "sdkiCode": "D.0111",
    "name": "Defisit Pengetahuan",
    "category": "Perilaku - Penyuluhan & Pembelajaran",
    "keywords": [
      "menanyakan masalah",
      "perilaku tidak sesuai anjuran",
      "persepsi keliru",
      "kurang informasi",
      "tidak paham perawatan"
    ],
    "slki": {
      "code": "L.12111",
      "title": "Tingkat Pengetahuan",
      "criteria": [
        "Perilaku sesuai anjuran dan verbalisasi minat dalam belajar meningkat (Skor 5)",
        "Kemampuan menjelaskan pengetahuan tentang topik kesehatan meningkat (Skor 5)",
        "Persepsi yang keliru terhadap masalah kesehatan menurun (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.12383",
      "title": "Edukasi Kesehatan",
      "observasi": [
        "Identifikasi kesiapan dan kemampuan menerima informasi serta faktor yang dapat meningkatkan motivasi"
      ],
      "terapeutik": [
        "Sediakan materi dan media pendidikan kesehatan yang mudah dipahami serta jadwalkan sesi edukasi"
      ],
      "edukasi": [
        "Jelaskan faktor risiko yang dapat mempengaruhi kesehatan, ajarkan perilaku hidup bersih dan sehat (PHBS), dan demonstrasikan perawatan mandiri di rumah"
      ],
      "kolaborasi": [
        "Kolaborasi dengan tim multidisiplin (dokter, apoteker, ahli gizi) dalam penyuluhan terpadu"
      ]
    }
  },
  {
    "id": "SDKI-21",
    "sdkiCode": "D.0130",
    "name": "Hipertermia",
    "category": "Lingkungan - Keamanan & Proteksi",
    "keywords": [
      "demam",
      "suhu tubuh tinggi",
      "kulit merah",
      "kulit terasa hangat",
      "menggigil",
      "takikardia",
      "takipnea",
      "kejang demam"
    ],
    "slki": {
      "code": "L.14134",
      "title": "Termoregulasi",
      "criteria": [
        "Menggigil dan kulit merah menurun (Skor 5)",
        "Suhu tubuh membaik dalam rentang normal (36.5 - 37.5 C) (Skor 5)",
        "Suhu kulit dan frekuensi nadi membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.15506",
      "title": "Manajemen Hipertermia",
      "observasi": [
        "Identifikasi penyebab hipertermia (infeksi, dehidrasi, terpapar lingkungan panas)",
        "Monitor suhu tubuh setiap 2-4 jam, kadar elektrolit, dan haluaran urin"
      ],
      "terapeutik": [
        "Longgarkan atau lepaskan pakaian yang tebal dan kenakan pakaian tipis menyerap keringat",
        "Lakukan pendinginan eksternal (kompres hangat di dahi, leher, ketiak, dan lipat paha / tepid sponge)",
        "Berikan cairan oral lebih banyak"
      ],
      "edukasi": [
        "Anjurkan tirah baring dan memperbanyak minum air putih"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian cairan intravena dan antipiretik (Paracetamol) sesuai berat badan/indikasi"
      ]
    }
  },
  {
    "id": "SDKI-22",
    "sdkiCode": "D.0131",
    "name": "Hipotermia",
    "category": "Lingkungan - Keamanan & Proteksi",
    "keywords": [
      "suhu tubuh rendah",
      "hipotermia",
      "kulit teraba dingin",
      "menggigil",
      "akrosianosis",
      "piloreksi",
      "crt lambat"
    ],
    "slki": {
      "code": "L.14134",
      "title": "Termoregulasi",
      "criteria": [
        "Menggigil menurun (Skor 5)",
        "Suhu tubuh dan suhu kulit membaik (36.5 - 37.5 C) (Skor 5)",
        "Pengisian kapiler (CRT) membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.14507",
      "title": "Manajemen Hipotermia",
      "observasi": [
        "Monitor suhu tubuh secara berkala dan identifikasi tanda-tanda hipotermia ringan-berat"
      ],
      "terapeutik": [
        "Sediakan lingkungan yang hangat (atur suhu ruangan, matikan kipas/AC berlebih)",
        "Ganti pakaian atau linen yang basah dan lakukan penghangatan pasif (selimut hangat, tutup kepala)"
      ],
      "edukasi": [
        "Anjurkan makan/minum hangat bila pasien sadar penuh"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian cairan infus yang dihangatkan (warm IV fluid) bila hipotermia sedang-berat"
      ]
    }
  },
  {
    "id": "SDKI-23",
    "sdkiCode": "D.0129",
    "name": "Gangguan Integritas Kulit / Jaringan",
    "category": "Lingkungan - Keamanan & Proteksi",
    "keywords": [
      "luka",
      "kerusakan jaringan",
      "ulkus",
      "kemerahan",
      "eritema",
      "hematoma",
      "jaringan nekrotik",
      "eksudat",
      "slough",
      "perdarahan luka"
    ],
    "slki": {
      "code": "L.14125",
      "title": "Integritas Kulit dan Jaringan",
      "criteria": [
        "Perfusi jaringan dan elastisitas kulit meningkat (Skor 5)",
        "Kerusakan jaringan, nyeri, perdarahan, kemerahan, dan jaringan nekrotik menurun (Skor 5)",
        "Pertumbuhan jaringan granulasi dan epitelisasi membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.14564",
      "title": "Perawatan Luka Modern (TIME Management)",
      "observasi": [
        "Monitor karakteristik luka (drainase/eksudat, warna dasar luka, ukuran P x L x T, bau) dengan prinsip TIME",
        "Monitor tanda-tanda infeksi lokal pada tepi luka"
      ],
      "terapeutik": [
        "Bersihkan luka dengan cairan fisiologis NaCl 0.9% atau cairan pembersih non-toksik",
        "Lakukan debridement jaringan nekrotik/slough secara hati-hati",
        "Pasang balutan modern (modern dressing) sesuai kondisi eksudat (Hydrogel, Hydrocolloid, Alginate, atau Foam)"
      ],
      "edukasi": [
        "Jelaskan tanda dan gejala infeksi luka dan anjurkan mengonsumsi makanan tinggi kalori dan protein"
      ],
      "kolaborasi": [
        "Kolaborasi prosedur debridement bedah dan pemberian antibiotik bila ada infeksi sistemik"
      ]
    }
  },
  {
    "id": "SDKI-24",
    "sdkiCode": "D.0142",
    "name": "Risiko Infeksi",
    "category": "Lingkungan - Keamanan & Proteksi",
    "keywords": [
      "leukosit tinggi",
      "pus",
      "eksudat purulen",
      "luka terbuka",
      "tindakan invasif",
      "demam",
      "crp tinggi",
      "eritema"
    ],
    "slki": {
      "code": "L.14137",
      "title": "Tingkat Infeksi",
      "criteria": [
        "Kebersihan tangan dan kebersihan badan meningkat (Skor 5)",
        "Demam, kemerahan, nyeri, bengkak, dan cairan berbau busuk menurun (Skor 5)",
        "Kadar sel darah putih (leukosit) membaik dalam batas normal (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.14539",
      "title": "Pencegahan Infeksi",
      "observasi": [
        "Monitor tanda dan gejala infeksi lokal dan sistemik (rubor, calor, dolor, tumor, functio laesa, demam)"
      ],
      "terapeutik": [
        "Batasi jumlah pengunjung dan cuci tangan sebelum dan sesudah kontak dengan pasien (5 Moments WHO)",
        "Pertahankan teknik aseptik pada pasien berisiko tinggi dan ganti balutan/akses IV sesuai jadwal"
      ],
      "edukasi": [
        "Jelaskan tanda dan gejala infeksi serta ajarkan cara mencuci tangan dengan benar kepada pasien/keluarga"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian antibiotik profilaksis atau terapeutik sesuai hasil kultur"
      ]
    }
  },
  {
    "id": "SDKI-25",
    "sdkiCode": "D.0143",
    "name": "Risiko Jatuh",
    "category": "Lingkungan - Keamanan & Proteksi",
    "keywords": [
      "pusing",
      "vertigo",
      "kelemahan otot",
      "riwayat jatuh",
      "gangguan keseimbangan",
      "penglihatan kabur",
      "hipotensi ortostatik",
      "usia lanjut"
    ],
    "slki": {
      "code": "L.14138",
      "title": "Tingkat Jatuh",
      "criteria": [
        "Jatuh dari tempat tidur, saat berdiri, saat duduk, dan saat berjalan menurun (0 kejadian) (Skor 5)",
        "Keseimbangan dan keamanan lingkungan meningkat (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.14540",
      "title": "Pencegahan Jatuh",
      "observasi": [
        "Identifikasi faktor risiko jatuh (usia >=65 tahun, penurunan kesadaran, defisit motorik/sensorik, efek obat sedatif) menggunakan skala Morse/Humpty Dumpty"
      ],
      "terapeutik": [
        "Pastikan roda tempat tidur terkunci, pasang pagar pengaman tempat tidur (handrail), dan pasang gelang penanda risiko jatuh",
        "Dekatkan bel pemanggil dan barang pribadi dalam jangkauan pasien serta pastikan lantai tidak licin"
      ],
      "edukasi": [
        "Anjurkan memanggil perawat jika membutuhkan bantuan untuk berpindah dan gunakan alas kaki tidak licin"
      ],
      "kolaborasi": [
        "Kolaborasi peninjauan ulang obat-obatan yang meningkatkan risiko jatuh (antihipertensi, sedatif, diuretik)"
      ]
    }
  },
  {
    "id": "SDKI-26",
    "sdkiCode": "D.0039",
    "name": "Risiko Syok",
    "category": "Fisiologis - Nutrisi & Cairan",
    "keywords": [
      "hipotensi",
      "td sistolik rendah",
      "takikardia",
      "nadi lemah",
      "akral dingin",
      "pucat",
      "trombosit rendah",
      "perdarahan",
      "sepsis"
    ],
    "slki": {
      "code": "L.03032",
      "title": "Tingkat Syok",
      "criteria": [
        "Kekuatan nadi, output urin, dan tingkat kesadaran meningkat (Skor 5)",
        "Akral dingin dan pucat menurun (Skor 5)",
        "Tekanan darah sistolik, diastolik, dan MAP (>= 65 mmHg) membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.02068",
      "title": "Pencegahan Syok",
      "observasi": [
        "Monitor status kardiopulmonal (frekuensi dan kekuatan nadi, frekuensi napas, TD, MAP) tiap 15-30 menit",
        "Monitor status oksigenasi, status cairan (intake/output urin per jam), dan tingkat kesadaran"
      ],
      "terapeutik": [
        "Berikan oksigen untuk mempertahankan saturasi oksigen >94%",
        "Pasang jalur IV berukuran besar (16G-18G) dan siapkan resusitasi cairan"
      ],
      "edukasi": [
        "Jelaskan tanda awal syok (pusing hebat, keringat dingin, jantung berdebar) agar segera melapor"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian cairan kristaloid/koloid IV, transfusi darah, atau vasopressor"
      ]
    }
  },
  {
    "id": "SDKI-27",
    "sdkiCode": "D.0037",
    "name": "Risiko Ketidakseimbangan Elektrolit",
    "category": "Fisiologis - Nutrisi & Cairan",
    "keywords": [
      "kalium rendah",
      "kalium tinggi",
      "natrium rendah",
      "muntah",
      "diare",
      "kram otot",
      "aritmia",
      "ureum tinggi"
    ],
    "slki": {
      "code": "L.03021",
      "title": "Keseimbangan Elektrolit",
      "criteria": [
        "Serum natrium (135-145 mEq/L) dan kalium (3.5-5.0 mEq/L) membaik (Skor 5)",
        "Kram otot, kelemahan, dan gangguan irama jantung menurun (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.03122",
      "title": "Pemantauan Elektrolit",
      "observasi": [
        "Identifikasi kemungkinan penyebab ketidakseimbangan elektrolit (muntah, diare, diuretik, gagal ginjal)",
        "Monitor kadar elektrolit serum dan gambaran EKG (gelombang T tinggi/datar)"
      ],
      "terapeutik": [
        "Atur interval waktu pemantauan sesuai dengan kondisi pasien dan dokumentasikan hasil"
      ],
      "edukasi": [
        "Jelaskan tujuan pemantauan dan diet sesuai kadar elektrolit (makanan kaya kalium atau rendah kalium)"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian suplemen elektrolit (KCl drip / Ca Glukonas / NaCl) sesuai protokol keamanan"
      ]
    }
  },
  {
    "id": "SDKI-28",
    "sdkiCode": "D.0057",
    "name": "Keletihan",
    "category": "Fisiologis - Aktivitas & Istirahat",
    "keywords": [
      "merasa kurang tenaga",
      "lelah",
      "lesu",
      "tidak mampu mempertahankan aktivitas",
      "mengantuk",
      "konsentrasi menurun"
    ],
    "slki": {
      "code": "L.05046",
      "title": "Tingkat Keletihan",
      "criteria": [
        "Verbalisasi kepulihan energi dan tenaga meningkat (Skor 5)",
        "Lesu, sakit kepala, dan kesulitan berkonsentrasi menurun (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.05178",
      "title": "Manajemen Energi & Edukasi Aktivitas/Istirahat",
      "observasi": [
        "Monitor pola dan jam tidur serta lokasi ketidaknyamanan fisik"
      ],
      "terapeutik": [
        "Sediakan lingkungan tenang dan jadwalkan periode istirahat di antara aktivitas perawatan"
      ],
      "edukasi": [
        "Anjurkan menyusun jadwal aktivitas dan istirahat harian serta mengidentifikasi prioritas kegiatan"
      ],
      "kolaborasi": [
        "Kolaborasi evaluasi penyebab medis keletihan (anemia, hipotiroid, gagal jantung, infeksi kronis)"
      ]
    }
  },
  {
    "id": "SDKI-29",
    "sdkiCode": "D.0049",
    "name": "Konstipasi",
    "category": "Fisiologis - Eliminasi",
    "keywords": [
      "konstipasi",
      "sulit bab",
      "feses keras",
      "mengejan saat defekasi",
      "distensi abdomen",
      "bising usus menurun",
      "perut penuh"
    ],
    "slki": {
      "code": "L.04033",
      "title": "Eliminasi Fekal",
      "criteria": [
        "Keluhan defekasi lama dan sulit menurun (Skor 5)",
        "Konsistensi feses menjadi lunak dan frekuensi BAB membaik (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.04155",
      "title": "Manajemen Konstipasi",
      "observasi": [
        "Periksa tanda dan gejala konstipasi serta monitor pergerakan usus (frekuensi, konsistensi, volume)"
      ],
      "terapeutik": [
        "Anjurkan diet tinggi serat dan asupan cairan yang cukup bila tidak ada kontraindikasi"
      ],
      "edukasi": [
        "Jelaskan etiologi masalah dan anjurkan peningkatan aktivitas fisik/mobilisasi sesuai toleransi"
      ],
      "kolaborasi": [
        "Kolaborasi pemberian obat pencahar (laksatif / pelunak feses) bila diperlukan"
      ]
    }
  },
  {
    "id": "SDKI-30",
    "sdkiCode": "D.0116",
    "name": "Manajemen Kesehatan Tidak Efektif",
    "category": "Perilaku - Penyuluhan & Pembelajaran",
    "keywords": [
      "gagal melakukan tindakan",
      "tidak patuh obat",
      "putus obat",
      "kesulitan menjalankan perawatan",
      "kambuh berulang"
    ],
    "slki": {
      "code": "L.12104",
      "title": "Manajemen Kesehatan",
      "criteria": [
        "Melakukan tindakan untuk mengurangi faktor risiko meningkat (Skor 5)",
        "Menerapkan program perawatan dan aktivitas hidup sehari-hari efektif memenuhi tujuan kesehatan (Skor 5)"
      ]
    },
    "siki": {
      "code": "I.12360",
      "title": "Dukungan Pengambilan Keputusan & Kepatuhan Pengobatan",
      "observasi": [
        "Identifikasi pemahaman pasien tentang kondisi kesehatan dan hambatan dalam menjalankan program terapi"
      ],
      "terapeutik": [
        "Libatkan keluarga sebagai Pengawas Minum Obat (PMO) dan pendukung perawatan di rumah"
      ],
      "edukasi": [
        "Informasikan alternatif atau solusi pengelolaan penyakit jangka panjang serta jadwal kontrol rutin"
      ],
      "kolaborasi": [
        "Kolaborasi dengan layanan kesehatan primer / homecare / telenursing untuk pemantauan berkelanjutan"
      ]
    }
  }
],
  symptoms: [{"id": "SYM-0001", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas (dispnea) saat beristirahat", "tags": ["sesak napas", "dispnea"]}, {"id": "SYM-0002", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas memberat saat beraktivitas ringan", "tags": ["sesak saat aktivitas", "dispnea"]}, {"id": "SYM-0003", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas saat berbaring telentang (ortopnea)", "tags": ["ortopnea", "sesak napas"]}, {"id": "SYM-0004", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Terbangun di malam hari karena sesak napas mendadak (PND)", "tags": ["paroxysmal nocturnal dyspnea", "ortopnea"]}, {"id": "SYM-0005", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak purulen berwarna kuning kehijauan", "tags": ["batuk berdahak", "sputum purulen", "sputum"]}, {"id": "SYM-0006", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak kental sulit dikeluarkan", "tags": ["batuk berdahak", "sulit mengeluarkan dahak", "sputum kental"]}, {"id": "SYM-0007", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kering terus-menerus terutama malam hari", "tags": ["batuk malam hari", "batuk kronis"]}, {"id": "SYM-0008", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kronis lebih dari 2 minggu", "tags": ["batuk lebih 2 minggu", "batuk kronis"]}, {"id": "SYM-0009", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk disertai bercak darah segar (hemoptisis)", "tags": ["batuk darah", "hemoptisis"]}, {"id": "SYM-0010", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada tajam saat menarik napas dalam (nyeri pleuritik)", "tags": ["nyeri dada pleuritik", "nyeri"]}, {"id": "SYM-0011", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh dada terasa terikat atau penuh", "tags": ["dada terasa terikat", "sesak napas"]}, {"id": "SYM-0012", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat merokok jangka panjang (>10 bungkus-tahun)", "tags": ["riwayat merokok"]}, {"id": "SYM-0013", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat alergi debu, cuaca dingin, atau asma keluarga", "tags": ["riwayat alergi"]}, {"id": "SYM-0014", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas meningkat / takipnea (RR > 20-24 x/menit)", "tags": ["takipnea"]}, {"id": "SYM-0015", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas melambat / bradipnea (RR < 12 x/menit)", "tags": ["bradipnea"]}, {"id": "SYM-0016", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Pola napas cepat dan dalam (pernapasan Kussmaul)", "tags": ["napas kussmaul", "takipnea"]}, {"id": "SYM-0017", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi napas tambahan mengi / wheezing ekspirasi", "tags": ["mengi", "wheezing"]}, {"id": "SYM-0018", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah kasar pada basal paru bilateral", "tags": ["ronkhi basal", "ronkhi"]}, {"id": "SYM-0019", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah halus pada apeks paru", "tags": ["ronkhi apeks", "ronkhi"]}, {"id": "SYM-0020", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi stridor inspirasi pada saluran napas atas", "tags": ["sesak napas", "sputum"]}, {"id": "SYM-0021", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak penggunaan otot bantu pernapasan (sternokleidomastoideus)", "tags": ["penggunaan otot bantu napas", "otot bantu napas"]}, {"id": "SYM-0022", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak retraksi dinding dada interkostal / suprasternal", "tags": ["retraksi dinding dada", "retraksi"]}, {"id": "SYM-0023", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak pernapasan cuping hidung saat inspirasi", "tags": ["napas cuping hidung", "dispnea"]}, {"id": "SYM-0024", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Fase ekspirasi tampak memanjang", "tags": ["ekspirasi memanjang"]}, {"id": "SYM-0025", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Bentuk dada tong (barrel chest) dengan diameter AP meningkat", "tags": ["barrel chest"]}, {"id": "SYM-0026", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) menurun < 95% tanpa oksigen tambahan", "tags": ["spo2 turun", "hipoksia"]}, {"id": "SYM-0027", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) < 90% disertai sianosis perifer/sentral", "tags": ["spo2 turun", "sianosis", "hipoksia"]}, {"id": "SYM-0028", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Refleks batuk tampak lemah atau tidak efektif mengeluarkan sekret", "tags": ["batuk tidak efektif", "sulit mengeluarkan dahak"]}, {"id": "SYM-0029", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks redup (dullness) pada area konsolidasi/efusi", "tags": ["ronkhi"]}, {"id": "SYM-0030", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks hipersonor pada lapang paru", "tags": ["barrel chest"]}, {"id": "SYM-0031", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas (dispnea) saat beristirahat — onset akut (< 24 jam)", "tags": ["sesak napas", "dispnea", "onset akut"]}, {"id": "SYM-0032", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas memberat saat beraktivitas ringan — onset akut (< 24 jam)", "tags": ["sesak saat aktivitas", "dispnea", "onset akut"]}, {"id": "SYM-0033", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas saat berbaring telentang (ortopnea) — onset akut (< 24 jam)", "tags": ["ortopnea", "sesak napas", "onset akut"]}, {"id": "SYM-0034", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Terbangun di malam hari karena sesak napas mendadak (PND) — onset akut (< 24 jam)", "tags": ["paroxysmal nocturnal dyspnea", "ortopnea", "onset akut"]}, {"id": "SYM-0035", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak purulen berwarna kuning kehijauan — onset akut (< 24 jam)", "tags": ["batuk berdahak", "sputum purulen", "sputum", "onset akut"]}, {"id": "SYM-0036", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak kental sulit dikeluarkan — onset akut (< 24 jam)", "tags": ["batuk berdahak", "sulit mengeluarkan dahak", "sputum kental", "onset akut"]}, {"id": "SYM-0037", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kering terus-menerus terutama malam hari — onset akut (< 24 jam)", "tags": ["batuk malam hari", "batuk kronis", "onset akut"]}, {"id": "SYM-0038", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kronis lebih dari 2 minggu — onset akut (< 24 jam)", "tags": ["batuk lebih 2 minggu", "batuk kronis", "onset akut"]}, {"id": "SYM-0039", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk disertai bercak darah segar (hemoptisis) — onset akut (< 24 jam)", "tags": ["batuk darah", "hemoptisis", "onset akut"]}, {"id": "SYM-0040", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada tajam saat menarik napas dalam (nyeri pleuritik) — onset akut (< 24 jam)", "tags": ["nyeri dada pleuritik", "nyeri", "onset akut"]}, {"id": "SYM-0041", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh dada terasa terikat atau penuh — onset akut (< 24 jam)", "tags": ["dada terasa terikat", "sesak napas", "onset akut"]}, {"id": "SYM-0042", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat merokok jangka panjang (>10 bungkus-tahun) — onset akut (< 24 jam)", "tags": ["riwayat merokok", "onset akut"]}, {"id": "SYM-0043", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat alergi debu, cuaca dingin, atau asma keluarga — onset akut (< 24 jam)", "tags": ["riwayat alergi", "onset akut"]}, {"id": "SYM-0044", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas meningkat / takipnea (RR > 20-24 x/menit) — onset akut (< 24 jam)", "tags": ["takipnea", "onset akut"]}, {"id": "SYM-0045", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas melambat / bradipnea (RR < 12 x/menit) — onset akut (< 24 jam)", "tags": ["bradipnea", "onset akut"]}, {"id": "SYM-0046", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Pola napas cepat dan dalam (pernapasan Kussmaul) — onset akut (< 24 jam)", "tags": ["napas kussmaul", "takipnea", "onset akut"]}, {"id": "SYM-0047", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi napas tambahan mengi / wheezing ekspirasi — onset akut (< 24 jam)", "tags": ["mengi", "wheezing", "onset akut"]}, {"id": "SYM-0048", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah kasar pada basal paru bilateral — onset akut (< 24 jam)", "tags": ["ronkhi basal", "ronkhi", "onset akut"]}, {"id": "SYM-0049", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah halus pada apeks paru — onset akut (< 24 jam)", "tags": ["ronkhi apeks", "ronkhi", "onset akut"]}, {"id": "SYM-0050", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi stridor inspirasi pada saluran napas atas — onset akut (< 24 jam)", "tags": ["sesak napas", "sputum", "onset akut"]}, {"id": "SYM-0051", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak penggunaan otot bantu pernapasan (sternokleidomastoideus) — onset akut (< 24 jam)", "tags": ["penggunaan otot bantu napas", "otot bantu napas", "onset akut"]}, {"id": "SYM-0052", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak retraksi dinding dada interkostal / suprasternal — onset akut (< 24 jam)", "tags": ["retraksi dinding dada", "retraksi", "onset akut"]}, {"id": "SYM-0053", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak pernapasan cuping hidung saat inspirasi — onset akut (< 24 jam)", "tags": ["napas cuping hidung", "dispnea", "onset akut"]}, {"id": "SYM-0054", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Fase ekspirasi tampak memanjang — onset akut (< 24 jam)", "tags": ["ekspirasi memanjang", "onset akut"]}, {"id": "SYM-0055", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Bentuk dada tong (barrel chest) dengan diameter AP meningkat — onset akut (< 24 jam)", "tags": ["barrel chest", "onset akut"]}, {"id": "SYM-0056", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) menurun < 95% tanpa oksigen tambahan — onset akut (< 24 jam)", "tags": ["spo2 turun", "hipoksia", "onset akut"]}, {"id": "SYM-0057", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) < 90% disertai sianosis perifer/sentral — onset akut (< 24 jam)", "tags": ["spo2 turun", "sianosis", "hipoksia", "onset akut"]}, {"id": "SYM-0058", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Refleks batuk tampak lemah atau tidak efektif mengeluarkan sekret — onset akut (< 24 jam)", "tags": ["batuk tidak efektif", "sulit mengeluarkan dahak", "onset akut"]}, {"id": "SYM-0059", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks redup (dullness) pada area konsolidasi/efusi — onset akut (< 24 jam)", "tags": ["ronkhi", "onset akut"]}, {"id": "SYM-0060", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks hipersonor pada lapang paru — onset akut (< 24 jam)", "tags": ["barrel chest", "onset akut"]}, {"id": "SYM-0061", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas (dispnea) saat beristirahat — berlangsung progresif / memberat", "tags": ["sesak napas", "dispnea", "progresif"]}, {"id": "SYM-0062", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas memberat saat beraktivitas ringan — berlangsung progresif / memberat", "tags": ["sesak saat aktivitas", "dispnea", "progresif"]}, {"id": "SYM-0063", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas saat berbaring telentang (ortopnea) — berlangsung progresif / memberat", "tags": ["ortopnea", "sesak napas", "progresif"]}, {"id": "SYM-0064", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Terbangun di malam hari karena sesak napas mendadak (PND) — berlangsung progresif / memberat", "tags": ["paroxysmal nocturnal dyspnea", "ortopnea", "progresif"]}, {"id": "SYM-0065", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak purulen berwarna kuning kehijauan — berlangsung progresif / memberat", "tags": ["batuk berdahak", "sputum purulen", "sputum", "progresif"]}, {"id": "SYM-0066", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak kental sulit dikeluarkan — berlangsung progresif / memberat", "tags": ["batuk berdahak", "sulit mengeluarkan dahak", "sputum kental", "progresif"]}, {"id": "SYM-0067", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kering terus-menerus terutama malam hari — berlangsung progresif / memberat", "tags": ["batuk malam hari", "batuk kronis", "progresif"]}, {"id": "SYM-0068", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kronis lebih dari 2 minggu — berlangsung progresif / memberat", "tags": ["batuk lebih 2 minggu", "batuk kronis", "progresif"]}, {"id": "SYM-0069", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk disertai bercak darah segar (hemoptisis) — berlangsung progresif / memberat", "tags": ["batuk darah", "hemoptisis", "progresif"]}, {"id": "SYM-0070", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada tajam saat menarik napas dalam (nyeri pleuritik) — berlangsung progresif / memberat", "tags": ["nyeri dada pleuritik", "nyeri", "progresif"]}, {"id": "SYM-0071", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh dada terasa terikat atau penuh — berlangsung progresif / memberat", "tags": ["dada terasa terikat", "sesak napas", "progresif"]}, {"id": "SYM-0072", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat merokok jangka panjang (>10 bungkus-tahun) — berlangsung progresif / memberat", "tags": ["riwayat merokok", "progresif"]}, {"id": "SYM-0073", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat alergi debu, cuaca dingin, atau asma keluarga — berlangsung progresif / memberat", "tags": ["riwayat alergi", "progresif"]}, {"id": "SYM-0074", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas meningkat / takipnea (RR > 20-24 x/menit) — berlangsung progresif / memberat", "tags": ["takipnea", "progresif"]}, {"id": "SYM-0075", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas melambat / bradipnea (RR < 12 x/menit) — berlangsung progresif / memberat", "tags": ["bradipnea", "progresif"]}, {"id": "SYM-0076", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Pola napas cepat dan dalam (pernapasan Kussmaul) — berlangsung progresif / memberat", "tags": ["napas kussmaul", "takipnea", "progresif"]}, {"id": "SYM-0077", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi napas tambahan mengi / wheezing ekspirasi — berlangsung progresif / memberat", "tags": ["mengi", "wheezing", "progresif"]}, {"id": "SYM-0078", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah kasar pada basal paru bilateral — berlangsung progresif / memberat", "tags": ["ronkhi basal", "ronkhi", "progresif"]}, {"id": "SYM-0079", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah halus pada apeks paru — berlangsung progresif / memberat", "tags": ["ronkhi apeks", "ronkhi", "progresif"]}, {"id": "SYM-0080", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi stridor inspirasi pada saluran napas atas — berlangsung progresif / memberat", "tags": ["sesak napas", "sputum", "progresif"]}, {"id": "SYM-0081", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak penggunaan otot bantu pernapasan (sternokleidomastoideus) — berlangsung progresif / memberat", "tags": ["penggunaan otot bantu napas", "otot bantu napas", "progresif"]}, {"id": "SYM-0082", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak retraksi dinding dada interkostal / suprasternal — berlangsung progresif / memberat", "tags": ["retraksi dinding dada", "retraksi", "progresif"]}, {"id": "SYM-0083", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak pernapasan cuping hidung saat inspirasi — berlangsung progresif / memberat", "tags": ["napas cuping hidung", "dispnea", "progresif"]}, {"id": "SYM-0084", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Fase ekspirasi tampak memanjang — berlangsung progresif / memberat", "tags": ["ekspirasi memanjang", "progresif"]}, {"id": "SYM-0085", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Bentuk dada tong (barrel chest) dengan diameter AP meningkat — berlangsung progresif / memberat", "tags": ["barrel chest", "progresif"]}, {"id": "SYM-0086", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) menurun < 95% tanpa oksigen tambahan — berlangsung progresif / memberat", "tags": ["spo2 turun", "hipoksia", "progresif"]}, {"id": "SYM-0087", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) < 90% disertai sianosis perifer/sentral — berlangsung progresif / memberat", "tags": ["spo2 turun", "sianosis", "hipoksia", "progresif"]}, {"id": "SYM-0088", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Refleks batuk tampak lemah atau tidak efektif mengeluarkan sekret — berlangsung progresif / memberat", "tags": ["batuk tidak efektif", "sulit mengeluarkan dahak", "progresif"]}, {"id": "SYM-0089", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks redup (dullness) pada area konsolidasi/efusi — berlangsung progresif / memberat", "tags": ["ronkhi", "progresif"]}, {"id": "SYM-0090", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks hipersonor pada lapang paru — berlangsung progresif / memberat", "tags": ["barrel chest", "progresif"]}, {"id": "SYM-0091", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas (dispnea) saat beristirahat — disertai kelemahan umum", "tags": ["sesak napas", "dispnea", "lemas"]}, {"id": "SYM-0092", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas memberat saat beraktivitas ringan — disertai kelemahan umum", "tags": ["sesak saat aktivitas", "dispnea", "lemas"]}, {"id": "SYM-0093", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas saat berbaring telentang (ortopnea) — disertai kelemahan umum", "tags": ["ortopnea", "sesak napas", "lemas"]}, {"id": "SYM-0094", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Terbangun di malam hari karena sesak napas mendadak (PND) — disertai kelemahan umum", "tags": ["paroxysmal nocturnal dyspnea", "ortopnea", "lemas"]}, {"id": "SYM-0095", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak purulen berwarna kuning kehijauan — disertai kelemahan umum", "tags": ["batuk berdahak", "sputum purulen", "sputum", "lemas"]}, {"id": "SYM-0096", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak kental sulit dikeluarkan — disertai kelemahan umum", "tags": ["batuk berdahak", "sulit mengeluarkan dahak", "sputum kental", "lemas"]}, {"id": "SYM-0097", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kering terus-menerus terutama malam hari — disertai kelemahan umum", "tags": ["batuk malam hari", "batuk kronis", "lemas"]}, {"id": "SYM-0098", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kronis lebih dari 2 minggu — disertai kelemahan umum", "tags": ["batuk lebih 2 minggu", "batuk kronis", "lemas"]}, {"id": "SYM-0099", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk disertai bercak darah segar (hemoptisis) — disertai kelemahan umum", "tags": ["batuk darah", "hemoptisis", "lemas"]}, {"id": "SYM-0100", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada tajam saat menarik napas dalam (nyeri pleuritik) — disertai kelemahan umum", "tags": ["nyeri dada pleuritik", "nyeri", "lemas"]}, {"id": "SYM-0101", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh dada terasa terikat atau penuh — disertai kelemahan umum", "tags": ["dada terasa terikat", "sesak napas", "lemas"]}, {"id": "SYM-0102", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat merokok jangka panjang (>10 bungkus-tahun) — disertai kelemahan umum", "tags": ["riwayat merokok", "lemas"]}, {"id": "SYM-0103", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat alergi debu, cuaca dingin, atau asma keluarga — disertai kelemahan umum", "tags": ["riwayat alergi", "lemas"]}, {"id": "SYM-0104", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas meningkat / takipnea (RR > 20-24 x/menit) — disertai kelemahan umum", "tags": ["takipnea", "lemas"]}, {"id": "SYM-0105", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas melambat / bradipnea (RR < 12 x/menit) — disertai kelemahan umum", "tags": ["bradipnea", "lemas"]}, {"id": "SYM-0106", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Pola napas cepat dan dalam (pernapasan Kussmaul) — disertai kelemahan umum", "tags": ["napas kussmaul", "takipnea", "lemas"]}, {"id": "SYM-0107", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi napas tambahan mengi / wheezing ekspirasi — disertai kelemahan umum", "tags": ["mengi", "wheezing", "lemas"]}, {"id": "SYM-0108", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah kasar pada basal paru bilateral — disertai kelemahan umum", "tags": ["ronkhi basal", "ronkhi", "lemas"]}, {"id": "SYM-0109", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah halus pada apeks paru — disertai kelemahan umum", "tags": ["ronkhi apeks", "ronkhi", "lemas"]}, {"id": "SYM-0110", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi stridor inspirasi pada saluran napas atas — disertai kelemahan umum", "tags": ["sesak napas", "sputum", "lemas"]}, {"id": "SYM-0111", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak penggunaan otot bantu pernapasan (sternokleidomastoideus) — disertai kelemahan umum", "tags": ["penggunaan otot bantu napas", "otot bantu napas", "lemas"]}, {"id": "SYM-0112", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak retraksi dinding dada interkostal / suprasternal — disertai kelemahan umum", "tags": ["retraksi dinding dada", "retraksi", "lemas"]}, {"id": "SYM-0113", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak pernapasan cuping hidung saat inspirasi — disertai kelemahan umum", "tags": ["napas cuping hidung", "dispnea", "lemas"]}, {"id": "SYM-0114", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Fase ekspirasi tampak memanjang — disertai kelemahan umum", "tags": ["ekspirasi memanjang", "lemas"]}, {"id": "SYM-0115", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Bentuk dada tong (barrel chest) dengan diameter AP meningkat — disertai kelemahan umum", "tags": ["barrel chest", "lemas"]}, {"id": "SYM-0116", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) menurun < 95% tanpa oksigen tambahan — disertai kelemahan umum", "tags": ["spo2 turun", "hipoksia", "lemas"]}, {"id": "SYM-0117", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) < 90% disertai sianosis perifer/sentral — disertai kelemahan umum", "tags": ["spo2 turun", "sianosis", "hipoksia", "lemas"]}, {"id": "SYM-0118", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Refleks batuk tampak lemah atau tidak efektif mengeluarkan sekret — disertai kelemahan umum", "tags": ["batuk tidak efektif", "sulit mengeluarkan dahak", "lemas"]}, {"id": "SYM-0119", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks redup (dullness) pada area konsolidasi/efusi — disertai kelemahan umum", "tags": ["ronkhi", "lemas"]}, {"id": "SYM-0120", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks hipersonor pada lapang paru — disertai kelemahan umum", "tags": ["barrel chest", "lemas"]}, {"id": "SYM-0121", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas (dispnea) saat beristirahat — ditemukan saat pemeriksaan fisik awal", "tags": ["sesak napas", "dispnea", "pemeriksaan fisik"]}, {"id": "SYM-0122", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas memberat saat beraktivitas ringan — ditemukan saat pemeriksaan fisik awal", "tags": ["sesak saat aktivitas", "dispnea", "pemeriksaan fisik"]}, {"id": "SYM-0123", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas saat berbaring telentang (ortopnea) — ditemukan saat pemeriksaan fisik awal", "tags": ["ortopnea", "sesak napas", "pemeriksaan fisik"]}, {"id": "SYM-0124", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Terbangun di malam hari karena sesak napas mendadak (PND) — ditemukan saat pemeriksaan fisik awal", "tags": ["paroxysmal nocturnal dyspnea", "ortopnea", "pemeriksaan fisik"]}, {"id": "SYM-0125", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak purulen berwarna kuning kehijauan — ditemukan saat pemeriksaan fisik awal", "tags": ["batuk berdahak", "sputum purulen", "sputum", "pemeriksaan fisik"]}, {"id": "SYM-0126", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak kental sulit dikeluarkan — ditemukan saat pemeriksaan fisik awal", "tags": ["batuk berdahak", "sulit mengeluarkan dahak", "sputum kental", "pemeriksaan fisik"]}, {"id": "SYM-0127", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kering terus-menerus terutama malam hari — ditemukan saat pemeriksaan fisik awal", "tags": ["batuk malam hari", "batuk kronis", "pemeriksaan fisik"]}, {"id": "SYM-0128", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kronis lebih dari 2 minggu — ditemukan saat pemeriksaan fisik awal", "tags": ["batuk lebih 2 minggu", "batuk kronis", "pemeriksaan fisik"]}, {"id": "SYM-0129", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk disertai bercak darah segar (hemoptisis) — ditemukan saat pemeriksaan fisik awal", "tags": ["batuk darah", "hemoptisis", "pemeriksaan fisik"]}, {"id": "SYM-0130", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada tajam saat menarik napas dalam (nyeri pleuritik) — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri dada pleuritik", "nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0131", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh dada terasa terikat atau penuh — ditemukan saat pemeriksaan fisik awal", "tags": ["dada terasa terikat", "sesak napas", "pemeriksaan fisik"]}, {"id": "SYM-0132", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat merokok jangka panjang (>10 bungkus-tahun) — ditemukan saat pemeriksaan fisik awal", "tags": ["riwayat merokok", "pemeriksaan fisik"]}, {"id": "SYM-0133", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat alergi debu, cuaca dingin, atau asma keluarga — ditemukan saat pemeriksaan fisik awal", "tags": ["riwayat alergi", "pemeriksaan fisik"]}, {"id": "SYM-0134", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas meningkat / takipnea (RR > 20-24 x/menit) — ditemukan saat pemeriksaan fisik awal", "tags": ["takipnea", "pemeriksaan fisik"]}, {"id": "SYM-0135", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas melambat / bradipnea (RR < 12 x/menit) — ditemukan saat pemeriksaan fisik awal", "tags": ["bradipnea", "pemeriksaan fisik"]}, {"id": "SYM-0136", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Pola napas cepat dan dalam (pernapasan Kussmaul) — ditemukan saat pemeriksaan fisik awal", "tags": ["napas kussmaul", "takipnea", "pemeriksaan fisik"]}, {"id": "SYM-0137", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi napas tambahan mengi / wheezing ekspirasi — ditemukan saat pemeriksaan fisik awal", "tags": ["mengi", "wheezing", "pemeriksaan fisik"]}, {"id": "SYM-0138", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah kasar pada basal paru bilateral — ditemukan saat pemeriksaan fisik awal", "tags": ["ronkhi basal", "ronkhi", "pemeriksaan fisik"]}, {"id": "SYM-0139", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah halus pada apeks paru — ditemukan saat pemeriksaan fisik awal", "tags": ["ronkhi apeks", "ronkhi", "pemeriksaan fisik"]}, {"id": "SYM-0140", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi stridor inspirasi pada saluran napas atas — ditemukan saat pemeriksaan fisik awal", "tags": ["sesak napas", "sputum", "pemeriksaan fisik"]}, {"id": "SYM-0141", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak penggunaan otot bantu pernapasan (sternokleidomastoideus) — ditemukan saat pemeriksaan fisik awal", "tags": ["penggunaan otot bantu napas", "otot bantu napas", "pemeriksaan fisik"]}, {"id": "SYM-0142", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak retraksi dinding dada interkostal / suprasternal — ditemukan saat pemeriksaan fisik awal", "tags": ["retraksi dinding dada", "retraksi", "pemeriksaan fisik"]}, {"id": "SYM-0143", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak pernapasan cuping hidung saat inspirasi — ditemukan saat pemeriksaan fisik awal", "tags": ["napas cuping hidung", "dispnea", "pemeriksaan fisik"]}, {"id": "SYM-0144", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Fase ekspirasi tampak memanjang — ditemukan saat pemeriksaan fisik awal", "tags": ["ekspirasi memanjang", "pemeriksaan fisik"]}, {"id": "SYM-0145", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Bentuk dada tong (barrel chest) dengan diameter AP meningkat — ditemukan saat pemeriksaan fisik awal", "tags": ["barrel chest", "pemeriksaan fisik"]}, {"id": "SYM-0146", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) menurun < 95% tanpa oksigen tambahan — ditemukan saat pemeriksaan fisik awal", "tags": ["spo2 turun", "hipoksia", "pemeriksaan fisik"]}, {"id": "SYM-0147", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) < 90% disertai sianosis perifer/sentral — ditemukan saat pemeriksaan fisik awal", "tags": ["spo2 turun", "sianosis", "hipoksia", "pemeriksaan fisik"]}, {"id": "SYM-0148", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Refleks batuk tampak lemah atau tidak efektif mengeluarkan sekret — ditemukan saat pemeriksaan fisik awal", "tags": ["batuk tidak efektif", "sulit mengeluarkan dahak", "pemeriksaan fisik"]}, {"id": "SYM-0149", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks redup (dullness) pada area konsolidasi/efusi — ditemukan saat pemeriksaan fisik awal", "tags": ["ronkhi", "pemeriksaan fisik"]}, {"id": "SYM-0150", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks hipersonor pada lapang paru — ditemukan saat pemeriksaan fisik awal", "tags": ["barrel chest", "pemeriksaan fisik"]}, {"id": "SYM-0151", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas (dispnea) saat beristirahat — teramati berulang selama observasi", "tags": ["sesak napas", "dispnea", "observasi"]}, {"id": "SYM-0152", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas memberat saat beraktivitas ringan — teramati berulang selama observasi", "tags": ["sesak saat aktivitas", "dispnea", "observasi"]}, {"id": "SYM-0153", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh sesak napas saat berbaring telentang (ortopnea) — teramati berulang selama observasi", "tags": ["ortopnea", "sesak napas", "observasi"]}, {"id": "SYM-0154", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Terbangun di malam hari karena sesak napas mendadak (PND) — teramati berulang selama observasi", "tags": ["paroxysmal nocturnal dyspnea", "ortopnea", "observasi"]}, {"id": "SYM-0155", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak purulen berwarna kuning kehijauan — teramati berulang selama observasi", "tags": ["batuk berdahak", "sputum purulen", "sputum", "observasi"]}, {"id": "SYM-0156", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk berdahak kental sulit dikeluarkan — teramati berulang selama observasi", "tags": ["batuk berdahak", "sulit mengeluarkan dahak", "sputum kental", "observasi"]}, {"id": "SYM-0157", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kering terus-menerus terutama malam hari — teramati berulang selama observasi", "tags": ["batuk malam hari", "batuk kronis", "observasi"]}, {"id": "SYM-0158", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk kronis lebih dari 2 minggu — teramati berulang selama observasi", "tags": ["batuk lebih 2 minggu", "batuk kronis", "observasi"]}, {"id": "SYM-0159", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh batuk disertai bercak darah segar (hemoptisis) — teramati berulang selama observasi", "tags": ["batuk darah", "hemoptisis", "observasi"]}, {"id": "SYM-0160", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada tajam saat menarik napas dalam (nyeri pleuritik) — teramati berulang selama observasi", "tags": ["nyeri dada pleuritik", "nyeri", "observasi"]}, {"id": "SYM-0161", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Mengeluh dada terasa terikat atau penuh — teramati berulang selama observasi", "tags": ["dada terasa terikat", "sesak napas", "observasi"]}, {"id": "SYM-0162", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat merokok jangka panjang (>10 bungkus-tahun) — teramati berulang selama observasi", "tags": ["riwayat merokok", "observasi"]}, {"id": "SYM-0163", "system": "1. Sistem Pernapasan", "type": "Subjektif (DS)", "text": "Riwayat alergi debu, cuaca dingin, atau asma keluarga — teramati berulang selama observasi", "tags": ["riwayat alergi", "observasi"]}, {"id": "SYM-0164", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas meningkat / takipnea (RR > 20-24 x/menit) — teramati berulang selama observasi", "tags": ["takipnea", "observasi"]}, {"id": "SYM-0165", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Frekuensi napas melambat / bradipnea (RR < 12 x/menit) — teramati berulang selama observasi", "tags": ["bradipnea", "observasi"]}, {"id": "SYM-0166", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Pola napas cepat dan dalam (pernapasan Kussmaul) — teramati berulang selama observasi", "tags": ["napas kussmaul", "takipnea", "observasi"]}, {"id": "SYM-0167", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi napas tambahan mengi / wheezing ekspirasi — teramati berulang selama observasi", "tags": ["mengi", "wheezing", "observasi"]}, {"id": "SYM-0168", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah kasar pada basal paru bilateral — teramati berulang selama observasi", "tags": ["ronkhi basal", "ronkhi", "observasi"]}, {"id": "SYM-0169", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi ronkhi basah halus pada apeks paru — teramati berulang selama observasi", "tags": ["ronkhi apeks", "ronkhi", "observasi"]}, {"id": "SYM-0170", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Terdengar bunyi stridor inspirasi pada saluran napas atas — teramati berulang selama observasi", "tags": ["sesak napas", "sputum", "observasi"]}, {"id": "SYM-0171", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak penggunaan otot bantu pernapasan (sternokleidomastoideus) — teramati berulang selama observasi", "tags": ["penggunaan otot bantu napas", "otot bantu napas", "observasi"]}, {"id": "SYM-0172", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak retraksi dinding dada interkostal / suprasternal — teramati berulang selama observasi", "tags": ["retraksi dinding dada", "retraksi", "observasi"]}, {"id": "SYM-0173", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Tampak pernapasan cuping hidung saat inspirasi — teramati berulang selama observasi", "tags": ["napas cuping hidung", "dispnea", "observasi"]}, {"id": "SYM-0174", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Fase ekspirasi tampak memanjang — teramati berulang selama observasi", "tags": ["ekspirasi memanjang", "observasi"]}, {"id": "SYM-0175", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Bentuk dada tong (barrel chest) dengan diameter AP meningkat — teramati berulang selama observasi", "tags": ["barrel chest", "observasi"]}, {"id": "SYM-0176", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) menurun < 95% tanpa oksigen tambahan — teramati berulang selama observasi", "tags": ["spo2 turun", "hipoksia", "observasi"]}, {"id": "SYM-0177", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Saturasi oksigen (SpO2) < 90% disertai sianosis perifer/sentral — teramati berulang selama observasi", "tags": ["spo2 turun", "sianosis", "hipoksia", "observasi"]}, {"id": "SYM-0178", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Refleks batuk tampak lemah atau tidak efektif mengeluarkan sekret — teramati berulang selama observasi", "tags": ["batuk tidak efektif", "sulit mengeluarkan dahak", "observasi"]}, {"id": "SYM-0179", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks redup (dullness) pada area konsolidasi/efusi — teramati berulang selama observasi", "tags": ["ronkhi", "observasi"]}, {"id": "SYM-0180", "system": "1. Sistem Pernapasan", "type": "Objektif (DO)", "text": "Perkusi toraks hipersonor pada lapang paru — teramati berulang selama observasi", "tags": ["barrel chest", "observasi"]}, {"id": "SYM-0181", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada kiri seperti tertindih beban berat", "tags": ["nyeri dada kiri", "rasa tertekan di dada", "nyeri dada"]}, {"id": "SYM-0182", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada menjalar ke lengan kiri, bahu, leher, atau rahang", "tags": ["nyeri menjalar ke lengan", "nyeri dada kiri"]}, {"id": "SYM-0183", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh jantung berdebar-debar kencang atau tidak teratur (palpitasi)", "tags": ["berdebar", "palpitasi"]}, {"id": "SYM-0184", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh tengkuk terasa berat dan tegang", "tags": ["tengkuk berat", "hipertensi"]}, {"id": "SYM-0185", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh cepat lelah dan napas pendek saat berjalan jarak dekat", "tags": ["cepat lelah", "sesak saat aktivitas"]}, {"id": "SYM-0186", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh kedua tungkai bengkak terutama sore hari", "tags": ["edema tungkai", "edema"]}, {"id": "SYM-0187", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri betis saat berjalan yang membaik saat istirahat (klaudikasio)", "tags": ["klaudikasio"]}, {"id": "SYM-0188", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh pusing berkunang-kunang saat berdiri dari posisi duduk", "tags": ["hipotensi ortostatik", "pusing"]}, {"id": "SYM-0189", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Tekanan darah sistolik >= 140 mmHg dan/atau diastolik >= 90 mmHg", "tags": ["tekanan darah tinggi", "hipertensi", "td sistolik", "td diastolik"]}, {"id": "SYM-0190", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Krisis hipertensi: Tekanan darah >= 180/120 mmHg", "tags": ["tekanan darah tinggi", "krisis hipertensi", "hipertensi"]}, {"id": "SYM-0191", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Hipotensi: Tekanan darah sistolik < 90 mmHg atau MAP < 65 mmHg", "tags": ["hipotensi", "td rendah", "td sistolik rendah"]}, {"id": "SYM-0192", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Takikardia: Frekuensi nadi > 100 x/menit", "tags": ["takikardia", "frekuensi nadi meningkat"]}, {"id": "SYM-0193", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia: Frekuensi nadi < 60 x/menit", "tags": ["bradikardia"]}, {"id": "SYM-0194", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia relatif (suhu tinggi namun kenaikan nadi tidak sebanding)", "tags": ["bradikardia relatif"]}, {"id": "SYM-0195", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Denyut nadi perifer (dorsalis pedis / radialis) teraba lemah dan cepat", "tags": ["nadi perifer lemah", "nadi lemah"]}, {"id": "SYM-0196", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Irama nadi teraba ireguler / aritmia", "tags": ["palpitasi", "aritmia"]}, {"id": "SYM-0197", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Peningkatan Jugular Venous Pressure (JVP > 5+2 cmH2O)", "tags": ["jvp meningkat"]}, {"id": "SYM-0198", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Edema pitting (+2 hingga +4) pada kedua tungkai bawah / pretibial", "tags": ["edema tungkai", "edema", "edema ekstremitas"]}, {"id": "SYM-0199", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Pengisian kapiler (Capillary Refill Time / CRT) melambat > 2-3 detik", "tags": ["crt memanjang", "crt lambat"]}, {"id": "SYM-0200", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Akral teraba dingin, pucat, dan lembap (diaforesis)", "tags": ["akral dingin", "keringat dingin", "diaforesis", "pucat"]}, {"id": "SYM-0201", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Iktus kordis bergeser ke lateral (tanda kardiomegali)", "tags": ["kardiomegali"]}, {"id": "SYM-0202", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Terdengar bunyi jantung tambahan S3 gallop pada auskultasi apeks", "tags": ["kardiomegali", "jvp meningkat"]}, {"id": "SYM-0203", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada kiri seperti tertindih beban berat — onset akut (< 24 jam)", "tags": ["nyeri dada kiri", "rasa tertekan di dada", "nyeri dada", "onset akut"]}, {"id": "SYM-0204", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada menjalar ke lengan kiri, bahu, leher, atau rahang — onset akut (< 24 jam)", "tags": ["nyeri menjalar ke lengan", "nyeri dada kiri", "onset akut"]}, {"id": "SYM-0205", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh jantung berdebar-debar kencang atau tidak teratur (palpitasi) — onset akut (< 24 jam)", "tags": ["berdebar", "palpitasi", "onset akut"]}, {"id": "SYM-0206", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh tengkuk terasa berat dan tegang — onset akut (< 24 jam)", "tags": ["tengkuk berat", "hipertensi", "onset akut"]}, {"id": "SYM-0207", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh cepat lelah dan napas pendek saat berjalan jarak dekat — onset akut (< 24 jam)", "tags": ["cepat lelah", "sesak saat aktivitas", "onset akut"]}, {"id": "SYM-0208", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh kedua tungkai bengkak terutama sore hari — onset akut (< 24 jam)", "tags": ["edema tungkai", "edema", "onset akut"]}, {"id": "SYM-0209", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri betis saat berjalan yang membaik saat istirahat (klaudikasio) — onset akut (< 24 jam)", "tags": ["klaudikasio", "onset akut"]}, {"id": "SYM-0210", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh pusing berkunang-kunang saat berdiri dari posisi duduk — onset akut (< 24 jam)", "tags": ["hipotensi ortostatik", "pusing", "onset akut"]}, {"id": "SYM-0211", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Tekanan darah sistolik >= 140 mmHg dan/atau diastolik >= 90 mmHg — onset akut (< 24 jam)", "tags": ["tekanan darah tinggi", "hipertensi", "td sistolik", "td diastolik", "onset akut"]}, {"id": "SYM-0212", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Krisis hipertensi: Tekanan darah >= 180/120 mmHg — onset akut (< 24 jam)", "tags": ["tekanan darah tinggi", "krisis hipertensi", "hipertensi", "onset akut"]}, {"id": "SYM-0213", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Hipotensi: Tekanan darah sistolik < 90 mmHg atau MAP < 65 mmHg — onset akut (< 24 jam)", "tags": ["hipotensi", "td rendah", "td sistolik rendah", "onset akut"]}, {"id": "SYM-0214", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Takikardia: Frekuensi nadi > 100 x/menit — onset akut (< 24 jam)", "tags": ["takikardia", "frekuensi nadi meningkat", "onset akut"]}, {"id": "SYM-0215", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia: Frekuensi nadi < 60 x/menit — onset akut (< 24 jam)", "tags": ["bradikardia", "onset akut"]}, {"id": "SYM-0216", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia relatif (suhu tinggi namun kenaikan nadi tidak sebanding) — onset akut (< 24 jam)", "tags": ["bradikardia relatif", "onset akut"]}, {"id": "SYM-0217", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Denyut nadi perifer (dorsalis pedis / radialis) teraba lemah dan cepat — onset akut (< 24 jam)", "tags": ["nadi perifer lemah", "nadi lemah", "onset akut"]}, {"id": "SYM-0218", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Irama nadi teraba ireguler / aritmia — onset akut (< 24 jam)", "tags": ["palpitasi", "aritmia", "onset akut"]}, {"id": "SYM-0219", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Peningkatan Jugular Venous Pressure (JVP > 5+2 cmH2O) — onset akut (< 24 jam)", "tags": ["jvp meningkat", "onset akut"]}, {"id": "SYM-0220", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Edema pitting (+2 hingga +4) pada kedua tungkai bawah / pretibial — onset akut (< 24 jam)", "tags": ["edema tungkai", "edema", "edema ekstremitas", "onset akut"]}, {"id": "SYM-0221", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Pengisian kapiler (Capillary Refill Time / CRT) melambat > 2-3 detik — onset akut (< 24 jam)", "tags": ["crt memanjang", "crt lambat", "onset akut"]}, {"id": "SYM-0222", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Akral teraba dingin, pucat, dan lembap (diaforesis) — onset akut (< 24 jam)", "tags": ["akral dingin", "keringat dingin", "diaforesis", "pucat", "onset akut"]}, {"id": "SYM-0223", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Iktus kordis bergeser ke lateral (tanda kardiomegali) — onset akut (< 24 jam)", "tags": ["kardiomegali", "onset akut"]}, {"id": "SYM-0224", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Terdengar bunyi jantung tambahan S3 gallop pada auskultasi apeks — onset akut (< 24 jam)", "tags": ["kardiomegali", "jvp meningkat", "onset akut"]}, {"id": "SYM-0225", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada kiri seperti tertindih beban berat — berlangsung progresif / memberat", "tags": ["nyeri dada kiri", "rasa tertekan di dada", "nyeri dada", "progresif"]}, {"id": "SYM-0226", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada menjalar ke lengan kiri, bahu, leher, atau rahang — berlangsung progresif / memberat", "tags": ["nyeri menjalar ke lengan", "nyeri dada kiri", "progresif"]}, {"id": "SYM-0227", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh jantung berdebar-debar kencang atau tidak teratur (palpitasi) — berlangsung progresif / memberat", "tags": ["berdebar", "palpitasi", "progresif"]}, {"id": "SYM-0228", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh tengkuk terasa berat dan tegang — berlangsung progresif / memberat", "tags": ["tengkuk berat", "hipertensi", "progresif"]}, {"id": "SYM-0229", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh cepat lelah dan napas pendek saat berjalan jarak dekat — berlangsung progresif / memberat", "tags": ["cepat lelah", "sesak saat aktivitas", "progresif"]}, {"id": "SYM-0230", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh kedua tungkai bengkak terutama sore hari — berlangsung progresif / memberat", "tags": ["edema tungkai", "edema", "progresif"]}, {"id": "SYM-0231", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri betis saat berjalan yang membaik saat istirahat (klaudikasio) — berlangsung progresif / memberat", "tags": ["klaudikasio", "progresif"]}, {"id": "SYM-0232", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh pusing berkunang-kunang saat berdiri dari posisi duduk — berlangsung progresif / memberat", "tags": ["hipotensi ortostatik", "pusing", "progresif"]}, {"id": "SYM-0233", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Tekanan darah sistolik >= 140 mmHg dan/atau diastolik >= 90 mmHg — berlangsung progresif / memberat", "tags": ["tekanan darah tinggi", "hipertensi", "td sistolik", "td diastolik", "progresif"]}, {"id": "SYM-0234", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Krisis hipertensi: Tekanan darah >= 180/120 mmHg — berlangsung progresif / memberat", "tags": ["tekanan darah tinggi", "krisis hipertensi", "hipertensi", "progresif"]}, {"id": "SYM-0235", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Hipotensi: Tekanan darah sistolik < 90 mmHg atau MAP < 65 mmHg — berlangsung progresif / memberat", "tags": ["hipotensi", "td rendah", "td sistolik rendah", "progresif"]}, {"id": "SYM-0236", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Takikardia: Frekuensi nadi > 100 x/menit — berlangsung progresif / memberat", "tags": ["takikardia", "frekuensi nadi meningkat", "progresif"]}, {"id": "SYM-0237", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia: Frekuensi nadi < 60 x/menit — berlangsung progresif / memberat", "tags": ["bradikardia", "progresif"]}, {"id": "SYM-0238", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia relatif (suhu tinggi namun kenaikan nadi tidak sebanding) — berlangsung progresif / memberat", "tags": ["bradikardia relatif", "progresif"]}, {"id": "SYM-0239", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Denyut nadi perifer (dorsalis pedis / radialis) teraba lemah dan cepat — berlangsung progresif / memberat", "tags": ["nadi perifer lemah", "nadi lemah", "progresif"]}, {"id": "SYM-0240", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Irama nadi teraba ireguler / aritmia — berlangsung progresif / memberat", "tags": ["palpitasi", "aritmia", "progresif"]}, {"id": "SYM-0241", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Peningkatan Jugular Venous Pressure (JVP > 5+2 cmH2O) — berlangsung progresif / memberat", "tags": ["jvp meningkat", "progresif"]}, {"id": "SYM-0242", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Edema pitting (+2 hingga +4) pada kedua tungkai bawah / pretibial — berlangsung progresif / memberat", "tags": ["edema tungkai", "edema", "edema ekstremitas", "progresif"]}, {"id": "SYM-0243", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Pengisian kapiler (Capillary Refill Time / CRT) melambat > 2-3 detik — berlangsung progresif / memberat", "tags": ["crt memanjang", "crt lambat", "progresif"]}, {"id": "SYM-0244", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Akral teraba dingin, pucat, dan lembap (diaforesis) — berlangsung progresif / memberat", "tags": ["akral dingin", "keringat dingin", "diaforesis", "pucat", "progresif"]}, {"id": "SYM-0245", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Iktus kordis bergeser ke lateral (tanda kardiomegali) — berlangsung progresif / memberat", "tags": ["kardiomegali", "progresif"]}, {"id": "SYM-0246", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Terdengar bunyi jantung tambahan S3 gallop pada auskultasi apeks — berlangsung progresif / memberat", "tags": ["kardiomegali", "jvp meningkat", "progresif"]}, {"id": "SYM-0247", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada kiri seperti tertindih beban berat — disertai kelemahan umum", "tags": ["nyeri dada kiri", "rasa tertekan di dada", "nyeri dada", "lemas"]}, {"id": "SYM-0248", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada menjalar ke lengan kiri, bahu, leher, atau rahang — disertai kelemahan umum", "tags": ["nyeri menjalar ke lengan", "nyeri dada kiri", "lemas"]}, {"id": "SYM-0249", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh jantung berdebar-debar kencang atau tidak teratur (palpitasi) — disertai kelemahan umum", "tags": ["berdebar", "palpitasi", "lemas"]}, {"id": "SYM-0250", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh tengkuk terasa berat dan tegang — disertai kelemahan umum", "tags": ["tengkuk berat", "hipertensi", "lemas"]}, {"id": "SYM-0251", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh cepat lelah dan napas pendek saat berjalan jarak dekat — disertai kelemahan umum", "tags": ["cepat lelah", "sesak saat aktivitas", "lemas"]}, {"id": "SYM-0252", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh kedua tungkai bengkak terutama sore hari — disertai kelemahan umum", "tags": ["edema tungkai", "edema", "lemas"]}, {"id": "SYM-0253", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri betis saat berjalan yang membaik saat istirahat (klaudikasio) — disertai kelemahan umum", "tags": ["klaudikasio", "lemas"]}, {"id": "SYM-0254", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh pusing berkunang-kunang saat berdiri dari posisi duduk — disertai kelemahan umum", "tags": ["hipotensi ortostatik", "pusing", "lemas"]}, {"id": "SYM-0255", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Tekanan darah sistolik >= 140 mmHg dan/atau diastolik >= 90 mmHg — disertai kelemahan umum", "tags": ["tekanan darah tinggi", "hipertensi", "td sistolik", "td diastolik", "lemas"]}, {"id": "SYM-0256", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Krisis hipertensi: Tekanan darah >= 180/120 mmHg — disertai kelemahan umum", "tags": ["tekanan darah tinggi", "krisis hipertensi", "hipertensi", "lemas"]}, {"id": "SYM-0257", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Hipotensi: Tekanan darah sistolik < 90 mmHg atau MAP < 65 mmHg — disertai kelemahan umum", "tags": ["hipotensi", "td rendah", "td sistolik rendah", "lemas"]}, {"id": "SYM-0258", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Takikardia: Frekuensi nadi > 100 x/menit — disertai kelemahan umum", "tags": ["takikardia", "frekuensi nadi meningkat", "lemas"]}, {"id": "SYM-0259", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia: Frekuensi nadi < 60 x/menit — disertai kelemahan umum", "tags": ["bradikardia", "lemas"]}, {"id": "SYM-0260", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia relatif (suhu tinggi namun kenaikan nadi tidak sebanding) — disertai kelemahan umum", "tags": ["bradikardia relatif", "lemas"]}, {"id": "SYM-0261", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Denyut nadi perifer (dorsalis pedis / radialis) teraba lemah dan cepat — disertai kelemahan umum", "tags": ["nadi perifer lemah", "nadi lemah", "lemas"]}, {"id": "SYM-0262", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Irama nadi teraba ireguler / aritmia — disertai kelemahan umum", "tags": ["palpitasi", "aritmia", "lemas"]}, {"id": "SYM-0263", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Peningkatan Jugular Venous Pressure (JVP > 5+2 cmH2O) — disertai kelemahan umum", "tags": ["jvp meningkat", "lemas"]}, {"id": "SYM-0264", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Edema pitting (+2 hingga +4) pada kedua tungkai bawah / pretibial — disertai kelemahan umum", "tags": ["edema tungkai", "edema", "edema ekstremitas", "lemas"]}, {"id": "SYM-0265", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Pengisian kapiler (Capillary Refill Time / CRT) melambat > 2-3 detik — disertai kelemahan umum", "tags": ["crt memanjang", "crt lambat", "lemas"]}, {"id": "SYM-0266", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Akral teraba dingin, pucat, dan lembap (diaforesis) — disertai kelemahan umum", "tags": ["akral dingin", "keringat dingin", "diaforesis", "pucat", "lemas"]}, {"id": "SYM-0267", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Iktus kordis bergeser ke lateral (tanda kardiomegali) — disertai kelemahan umum", "tags": ["kardiomegali", "lemas"]}, {"id": "SYM-0268", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Terdengar bunyi jantung tambahan S3 gallop pada auskultasi apeks — disertai kelemahan umum", "tags": ["kardiomegali", "jvp meningkat", "lemas"]}, {"id": "SYM-0269", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada kiri seperti tertindih beban berat — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri dada kiri", "rasa tertekan di dada", "nyeri dada", "pemeriksaan fisik"]}, {"id": "SYM-0270", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada menjalar ke lengan kiri, bahu, leher, atau rahang — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri menjalar ke lengan", "nyeri dada kiri", "pemeriksaan fisik"]}, {"id": "SYM-0271", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh jantung berdebar-debar kencang atau tidak teratur (palpitasi) — ditemukan saat pemeriksaan fisik awal", "tags": ["berdebar", "palpitasi", "pemeriksaan fisik"]}, {"id": "SYM-0272", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh tengkuk terasa berat dan tegang — ditemukan saat pemeriksaan fisik awal", "tags": ["tengkuk berat", "hipertensi", "pemeriksaan fisik"]}, {"id": "SYM-0273", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh cepat lelah dan napas pendek saat berjalan jarak dekat — ditemukan saat pemeriksaan fisik awal", "tags": ["cepat lelah", "sesak saat aktivitas", "pemeriksaan fisik"]}, {"id": "SYM-0274", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh kedua tungkai bengkak terutama sore hari — ditemukan saat pemeriksaan fisik awal", "tags": ["edema tungkai", "edema", "pemeriksaan fisik"]}, {"id": "SYM-0275", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri betis saat berjalan yang membaik saat istirahat (klaudikasio) — ditemukan saat pemeriksaan fisik awal", "tags": ["klaudikasio", "pemeriksaan fisik"]}, {"id": "SYM-0276", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh pusing berkunang-kunang saat berdiri dari posisi duduk — ditemukan saat pemeriksaan fisik awal", "tags": ["hipotensi ortostatik", "pusing", "pemeriksaan fisik"]}, {"id": "SYM-0277", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Tekanan darah sistolik >= 140 mmHg dan/atau diastolik >= 90 mmHg — ditemukan saat pemeriksaan fisik awal", "tags": ["tekanan darah tinggi", "hipertensi", "td sistolik", "td diastolik", "pemeriksaan fisik"]}, {"id": "SYM-0278", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Krisis hipertensi: Tekanan darah >= 180/120 mmHg — ditemukan saat pemeriksaan fisik awal", "tags": ["tekanan darah tinggi", "krisis hipertensi", "hipertensi", "pemeriksaan fisik"]}, {"id": "SYM-0279", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Hipotensi: Tekanan darah sistolik < 90 mmHg atau MAP < 65 mmHg — ditemukan saat pemeriksaan fisik awal", "tags": ["hipotensi", "td rendah", "td sistolik rendah", "pemeriksaan fisik"]}, {"id": "SYM-0280", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Takikardia: Frekuensi nadi > 100 x/menit — ditemukan saat pemeriksaan fisik awal", "tags": ["takikardia", "frekuensi nadi meningkat", "pemeriksaan fisik"]}, {"id": "SYM-0281", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia: Frekuensi nadi < 60 x/menit — ditemukan saat pemeriksaan fisik awal", "tags": ["bradikardia", "pemeriksaan fisik"]}, {"id": "SYM-0282", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia relatif (suhu tinggi namun kenaikan nadi tidak sebanding) — ditemukan saat pemeriksaan fisik awal", "tags": ["bradikardia relatif", "pemeriksaan fisik"]}, {"id": "SYM-0283", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Denyut nadi perifer (dorsalis pedis / radialis) teraba lemah dan cepat — ditemukan saat pemeriksaan fisik awal", "tags": ["nadi perifer lemah", "nadi lemah", "pemeriksaan fisik"]}, {"id": "SYM-0284", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Irama nadi teraba ireguler / aritmia — ditemukan saat pemeriksaan fisik awal", "tags": ["palpitasi", "aritmia", "pemeriksaan fisik"]}, {"id": "SYM-0285", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Peningkatan Jugular Venous Pressure (JVP > 5+2 cmH2O) — ditemukan saat pemeriksaan fisik awal", "tags": ["jvp meningkat", "pemeriksaan fisik"]}, {"id": "SYM-0286", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Edema pitting (+2 hingga +4) pada kedua tungkai bawah / pretibial — ditemukan saat pemeriksaan fisik awal", "tags": ["edema tungkai", "edema", "edema ekstremitas", "pemeriksaan fisik"]}, {"id": "SYM-0287", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Pengisian kapiler (Capillary Refill Time / CRT) melambat > 2-3 detik — ditemukan saat pemeriksaan fisik awal", "tags": ["crt memanjang", "crt lambat", "pemeriksaan fisik"]}, {"id": "SYM-0288", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Akral teraba dingin, pucat, dan lembap (diaforesis) — ditemukan saat pemeriksaan fisik awal", "tags": ["akral dingin", "keringat dingin", "diaforesis", "pucat", "pemeriksaan fisik"]}, {"id": "SYM-0289", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Iktus kordis bergeser ke lateral (tanda kardiomegali) — ditemukan saat pemeriksaan fisik awal", "tags": ["kardiomegali", "pemeriksaan fisik"]}, {"id": "SYM-0290", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Terdengar bunyi jantung tambahan S3 gallop pada auskultasi apeks — ditemukan saat pemeriksaan fisik awal", "tags": ["kardiomegali", "jvp meningkat", "pemeriksaan fisik"]}, {"id": "SYM-0291", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada kiri seperti tertindih beban berat — teramati berulang selama observasi", "tags": ["nyeri dada kiri", "rasa tertekan di dada", "nyeri dada", "observasi"]}, {"id": "SYM-0292", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri dada menjalar ke lengan kiri, bahu, leher, atau rahang — teramati berulang selama observasi", "tags": ["nyeri menjalar ke lengan", "nyeri dada kiri", "observasi"]}, {"id": "SYM-0293", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh jantung berdebar-debar kencang atau tidak teratur (palpitasi) — teramati berulang selama observasi", "tags": ["berdebar", "palpitasi", "observasi"]}, {"id": "SYM-0294", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh tengkuk terasa berat dan tegang — teramati berulang selama observasi", "tags": ["tengkuk berat", "hipertensi", "observasi"]}, {"id": "SYM-0295", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh cepat lelah dan napas pendek saat berjalan jarak dekat — teramati berulang selama observasi", "tags": ["cepat lelah", "sesak saat aktivitas", "observasi"]}, {"id": "SYM-0296", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh kedua tungkai bengkak terutama sore hari — teramati berulang selama observasi", "tags": ["edema tungkai", "edema", "observasi"]}, {"id": "SYM-0297", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh nyeri betis saat berjalan yang membaik saat istirahat (klaudikasio) — teramati berulang selama observasi", "tags": ["klaudikasio", "observasi"]}, {"id": "SYM-0298", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Subjektif (DS)", "text": "Mengeluh pusing berkunang-kunang saat berdiri dari posisi duduk — teramati berulang selama observasi", "tags": ["hipotensi ortostatik", "pusing", "observasi"]}, {"id": "SYM-0299", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Tekanan darah sistolik >= 140 mmHg dan/atau diastolik >= 90 mmHg — teramati berulang selama observasi", "tags": ["tekanan darah tinggi", "hipertensi", "td sistolik", "td diastolik", "observasi"]}, {"id": "SYM-0300", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Krisis hipertensi: Tekanan darah >= 180/120 mmHg — teramati berulang selama observasi", "tags": ["tekanan darah tinggi", "krisis hipertensi", "hipertensi", "observasi"]}, {"id": "SYM-0301", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Hipotensi: Tekanan darah sistolik < 90 mmHg atau MAP < 65 mmHg — teramati berulang selama observasi", "tags": ["hipotensi", "td rendah", "td sistolik rendah", "observasi"]}, {"id": "SYM-0302", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Takikardia: Frekuensi nadi > 100 x/menit — teramati berulang selama observasi", "tags": ["takikardia", "frekuensi nadi meningkat", "observasi"]}, {"id": "SYM-0303", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia: Frekuensi nadi < 60 x/menit — teramati berulang selama observasi", "tags": ["bradikardia", "observasi"]}, {"id": "SYM-0304", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Bradikardia relatif (suhu tinggi namun kenaikan nadi tidak sebanding) — teramati berulang selama observasi", "tags": ["bradikardia relatif", "observasi"]}, {"id": "SYM-0305", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Denyut nadi perifer (dorsalis pedis / radialis) teraba lemah dan cepat — teramati berulang selama observasi", "tags": ["nadi perifer lemah", "nadi lemah", "observasi"]}, {"id": "SYM-0306", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Irama nadi teraba ireguler / aritmia — teramati berulang selama observasi", "tags": ["palpitasi", "aritmia", "observasi"]}, {"id": "SYM-0307", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Peningkatan Jugular Venous Pressure (JVP > 5+2 cmH2O) — teramati berulang selama observasi", "tags": ["jvp meningkat", "observasi"]}, {"id": "SYM-0308", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Edema pitting (+2 hingga +4) pada kedua tungkai bawah / pretibial — teramati berulang selama observasi", "tags": ["edema tungkai", "edema", "edema ekstremitas", "observasi"]}, {"id": "SYM-0309", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Pengisian kapiler (Capillary Refill Time / CRT) melambat > 2-3 detik — teramati berulang selama observasi", "tags": ["crt memanjang", "crt lambat", "observasi"]}, {"id": "SYM-0310", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Akral teraba dingin, pucat, dan lembap (diaforesis) — teramati berulang selama observasi", "tags": ["akral dingin", "keringat dingin", "diaforesis", "pucat", "observasi"]}, {"id": "SYM-0311", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Iktus kordis bergeser ke lateral (tanda kardiomegali) — teramati berulang selama observasi", "tags": ["kardiomegali", "observasi"]}, {"id": "SYM-0312", "system": "2. Sistem Kardiovaskular & Hemodinamik", "type": "Objektif (DO)", "text": "Terdengar bunyi jantung tambahan S3 gallop pada auskultasi apeks — teramati berulang selama observasi", "tags": ["kardiomegali", "jvp meningkat", "observasi"]}, {"id": "SYM-0313", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala berdenyut intensitas sedang-berat", "tags": ["sakit kepala", "nyeri"]}, {"id": "SYM-0314", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala hebat mendadak seperti petir (thunderclap)", "tags": ["sakit kepala hebat"]}, {"id": "SYM-0315", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pusing berputar (vertigo) disertai mual", "tags": ["pusing berputar", "vertigo", "pusing"]}, {"id": "SYM-0316", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kelemahan atau kelumpuhan pada separuh sisi tubuh", "tags": ["hemiparesis", "kelemahan sesisi tubuh"]}, {"id": "SYM-0317", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kesemutan / baal (parestesia) pada ujung jari tangan dan kaki", "tags": ["kesemutan", "neuropati", "parestesia"]}, {"id": "SYM-0318", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pandangan kabur atau ganda (diplopia)", "tags": ["pandangan kabur", "penglihatan kabur"]}, {"id": "SYM-0319", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit menelan makanan atau sering tersedak (disfagia)", "tags": ["disfagia"]}, {"id": "SYM-0320", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit mengingat atau penurunan konsentrasi", "tags": ["sulit berkonsentrasi", "konsentrasi menurun"]}, {"id": "SYM-0321", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Penurunan tingkat kesadaran (Somnolen / Sopor / Koma)", "tags": ["penurunan kesadaran"]}, {"id": "SYM-0322", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Skor Glasgow Coma Scale (GCS) menurun < 15", "tags": ["gcs turun", "penurunan kesadaran"]}, {"id": "SYM-0323", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Hemiparesis dekstra atau sinistra (kekuatan otot ekstremitas < 3)", "tags": ["hemiparesis", "kelemahan ekstremitas", "kekuatan otot menurun"]}, {"id": "SYM-0324", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Bicara pelo / cadel (disartria) saat diajak berkomunikasi", "tags": ["bicara pelo", "disartria"]}, {"id": "SYM-0325", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan berbahasa ekspresif atau reseptif (afasia)", "tags": ["afasia"]}, {"id": "SYM-0326", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Wajah tampak asimetris / sudut bibir mencong ke satu sisi", "tags": ["wajah asimetris"]}, {"id": "SYM-0327", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Pupil anisokor atau refleks cahaya melambat", "tags": ["pupil anisokor"]}, {"id": "SYM-0328", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Muntah menyemprot tanpa didahului mual (muntah proyektil)", "tags": ["muntah proyektil"]}, {"id": "SYM-0329", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak kejang fokal maupun umum (tonik-klonik)", "tags": ["kejang demam", "penurunan kesadaran"]}, {"id": "SYM-0330", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak tremor halus pada kedua tangan", "tags": ["tremor", "gemetar"]}, {"id": "SYM-0331", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan keseimbangan tubuh / uji Romberg positif", "tags": ["gangguan keseimbangan"]}, {"id": "SYM-0332", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala berdenyut intensitas sedang-berat — onset akut (< 24 jam)", "tags": ["sakit kepala", "nyeri", "onset akut"]}, {"id": "SYM-0333", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala hebat mendadak seperti petir (thunderclap) — onset akut (< 24 jam)", "tags": ["sakit kepala hebat", "onset akut"]}, {"id": "SYM-0334", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pusing berputar (vertigo) disertai mual — onset akut (< 24 jam)", "tags": ["pusing berputar", "vertigo", "pusing", "onset akut"]}, {"id": "SYM-0335", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kelemahan atau kelumpuhan pada separuh sisi tubuh — onset akut (< 24 jam)", "tags": ["hemiparesis", "kelemahan sesisi tubuh", "onset akut"]}, {"id": "SYM-0336", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kesemutan / baal (parestesia) pada ujung jari tangan dan kaki — onset akut (< 24 jam)", "tags": ["kesemutan", "neuropati", "parestesia", "onset akut"]}, {"id": "SYM-0337", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pandangan kabur atau ganda (diplopia) — onset akut (< 24 jam)", "tags": ["pandangan kabur", "penglihatan kabur", "onset akut"]}, {"id": "SYM-0338", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit menelan makanan atau sering tersedak (disfagia) — onset akut (< 24 jam)", "tags": ["disfagia", "onset akut"]}, {"id": "SYM-0339", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit mengingat atau penurunan konsentrasi — onset akut (< 24 jam)", "tags": ["sulit berkonsentrasi", "konsentrasi menurun", "onset akut"]}, {"id": "SYM-0340", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Penurunan tingkat kesadaran (Somnolen / Sopor / Koma) — onset akut (< 24 jam)", "tags": ["penurunan kesadaran", "onset akut"]}, {"id": "SYM-0341", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Skor Glasgow Coma Scale (GCS) menurun < 15 — onset akut (< 24 jam)", "tags": ["gcs turun", "penurunan kesadaran", "onset akut"]}, {"id": "SYM-0342", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Hemiparesis dekstra atau sinistra (kekuatan otot ekstremitas < 3) — onset akut (< 24 jam)", "tags": ["hemiparesis", "kelemahan ekstremitas", "kekuatan otot menurun", "onset akut"]}, {"id": "SYM-0343", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Bicara pelo / cadel (disartria) saat diajak berkomunikasi — onset akut (< 24 jam)", "tags": ["bicara pelo", "disartria", "onset akut"]}, {"id": "SYM-0344", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan berbahasa ekspresif atau reseptif (afasia) — onset akut (< 24 jam)", "tags": ["afasia", "onset akut"]}, {"id": "SYM-0345", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Wajah tampak asimetris / sudut bibir mencong ke satu sisi — onset akut (< 24 jam)", "tags": ["wajah asimetris", "onset akut"]}, {"id": "SYM-0346", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Pupil anisokor atau refleks cahaya melambat — onset akut (< 24 jam)", "tags": ["pupil anisokor", "onset akut"]}, {"id": "SYM-0347", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Muntah menyemprot tanpa didahului mual (muntah proyektil) — onset akut (< 24 jam)", "tags": ["muntah proyektil", "onset akut"]}, {"id": "SYM-0348", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak kejang fokal maupun umum (tonik-klonik) — onset akut (< 24 jam)", "tags": ["kejang demam", "penurunan kesadaran", "onset akut"]}, {"id": "SYM-0349", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak tremor halus pada kedua tangan — onset akut (< 24 jam)", "tags": ["tremor", "gemetar", "onset akut"]}, {"id": "SYM-0350", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan keseimbangan tubuh / uji Romberg positif — onset akut (< 24 jam)", "tags": ["gangguan keseimbangan", "onset akut"]}, {"id": "SYM-0351", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala berdenyut intensitas sedang-berat — berlangsung progresif / memberat", "tags": ["sakit kepala", "nyeri", "progresif"]}, {"id": "SYM-0352", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala hebat mendadak seperti petir (thunderclap) — berlangsung progresif / memberat", "tags": ["sakit kepala hebat", "progresif"]}, {"id": "SYM-0353", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pusing berputar (vertigo) disertai mual — berlangsung progresif / memberat", "tags": ["pusing berputar", "vertigo", "pusing", "progresif"]}, {"id": "SYM-0354", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kelemahan atau kelumpuhan pada separuh sisi tubuh — berlangsung progresif / memberat", "tags": ["hemiparesis", "kelemahan sesisi tubuh", "progresif"]}, {"id": "SYM-0355", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kesemutan / baal (parestesia) pada ujung jari tangan dan kaki — berlangsung progresif / memberat", "tags": ["kesemutan", "neuropati", "parestesia", "progresif"]}, {"id": "SYM-0356", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pandangan kabur atau ganda (diplopia) — berlangsung progresif / memberat", "tags": ["pandangan kabur", "penglihatan kabur", "progresif"]}, {"id": "SYM-0357", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit menelan makanan atau sering tersedak (disfagia) — berlangsung progresif / memberat", "tags": ["disfagia", "progresif"]}, {"id": "SYM-0358", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit mengingat atau penurunan konsentrasi — berlangsung progresif / memberat", "tags": ["sulit berkonsentrasi", "konsentrasi menurun", "progresif"]}, {"id": "SYM-0359", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Penurunan tingkat kesadaran (Somnolen / Sopor / Koma) — berlangsung progresif / memberat", "tags": ["penurunan kesadaran", "progresif"]}, {"id": "SYM-0360", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Skor Glasgow Coma Scale (GCS) menurun < 15 — berlangsung progresif / memberat", "tags": ["gcs turun", "penurunan kesadaran", "progresif"]}, {"id": "SYM-0361", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Hemiparesis dekstra atau sinistra (kekuatan otot ekstremitas < 3) — berlangsung progresif / memberat", "tags": ["hemiparesis", "kelemahan ekstremitas", "kekuatan otot menurun", "progresif"]}, {"id": "SYM-0362", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Bicara pelo / cadel (disartria) saat diajak berkomunikasi — berlangsung progresif / memberat", "tags": ["bicara pelo", "disartria", "progresif"]}, {"id": "SYM-0363", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan berbahasa ekspresif atau reseptif (afasia) — berlangsung progresif / memberat", "tags": ["afasia", "progresif"]}, {"id": "SYM-0364", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Wajah tampak asimetris / sudut bibir mencong ke satu sisi — berlangsung progresif / memberat", "tags": ["wajah asimetris", "progresif"]}, {"id": "SYM-0365", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Pupil anisokor atau refleks cahaya melambat — berlangsung progresif / memberat", "tags": ["pupil anisokor", "progresif"]}, {"id": "SYM-0366", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Muntah menyemprot tanpa didahului mual (muntah proyektil) — berlangsung progresif / memberat", "tags": ["muntah proyektil", "progresif"]}, {"id": "SYM-0367", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak kejang fokal maupun umum (tonik-klonik) — berlangsung progresif / memberat", "tags": ["kejang demam", "penurunan kesadaran", "progresif"]}, {"id": "SYM-0368", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak tremor halus pada kedua tangan — berlangsung progresif / memberat", "tags": ["tremor", "gemetar", "progresif"]}, {"id": "SYM-0369", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan keseimbangan tubuh / uji Romberg positif — berlangsung progresif / memberat", "tags": ["gangguan keseimbangan", "progresif"]}, {"id": "SYM-0370", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala berdenyut intensitas sedang-berat — disertai kelemahan umum", "tags": ["sakit kepala", "nyeri", "lemas"]}, {"id": "SYM-0371", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala hebat mendadak seperti petir (thunderclap) — disertai kelemahan umum", "tags": ["sakit kepala hebat", "lemas"]}, {"id": "SYM-0372", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pusing berputar (vertigo) disertai mual — disertai kelemahan umum", "tags": ["pusing berputar", "vertigo", "pusing", "lemas"]}, {"id": "SYM-0373", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kelemahan atau kelumpuhan pada separuh sisi tubuh — disertai kelemahan umum", "tags": ["hemiparesis", "kelemahan sesisi tubuh", "lemas"]}, {"id": "SYM-0374", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kesemutan / baal (parestesia) pada ujung jari tangan dan kaki — disertai kelemahan umum", "tags": ["kesemutan", "neuropati", "parestesia", "lemas"]}, {"id": "SYM-0375", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pandangan kabur atau ganda (diplopia) — disertai kelemahan umum", "tags": ["pandangan kabur", "penglihatan kabur", "lemas"]}, {"id": "SYM-0376", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit menelan makanan atau sering tersedak (disfagia) — disertai kelemahan umum", "tags": ["disfagia", "lemas"]}, {"id": "SYM-0377", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit mengingat atau penurunan konsentrasi — disertai kelemahan umum", "tags": ["sulit berkonsentrasi", "konsentrasi menurun", "lemas"]}, {"id": "SYM-0378", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Penurunan tingkat kesadaran (Somnolen / Sopor / Koma) — disertai kelemahan umum", "tags": ["penurunan kesadaran", "lemas"]}, {"id": "SYM-0379", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Skor Glasgow Coma Scale (GCS) menurun < 15 — disertai kelemahan umum", "tags": ["gcs turun", "penurunan kesadaran", "lemas"]}, {"id": "SYM-0380", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Hemiparesis dekstra atau sinistra (kekuatan otot ekstremitas < 3) — disertai kelemahan umum", "tags": ["hemiparesis", "kelemahan ekstremitas", "kekuatan otot menurun", "lemas"]}, {"id": "SYM-0381", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Bicara pelo / cadel (disartria) saat diajak berkomunikasi — disertai kelemahan umum", "tags": ["bicara pelo", "disartria", "lemas"]}, {"id": "SYM-0382", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan berbahasa ekspresif atau reseptif (afasia) — disertai kelemahan umum", "tags": ["afasia", "lemas"]}, {"id": "SYM-0383", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Wajah tampak asimetris / sudut bibir mencong ke satu sisi — disertai kelemahan umum", "tags": ["wajah asimetris", "lemas"]}, {"id": "SYM-0384", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Pupil anisokor atau refleks cahaya melambat — disertai kelemahan umum", "tags": ["pupil anisokor", "lemas"]}, {"id": "SYM-0385", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Muntah menyemprot tanpa didahului mual (muntah proyektil) — disertai kelemahan umum", "tags": ["muntah proyektil", "lemas"]}, {"id": "SYM-0386", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak kejang fokal maupun umum (tonik-klonik) — disertai kelemahan umum", "tags": ["kejang demam", "penurunan kesadaran", "lemas"]}, {"id": "SYM-0387", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak tremor halus pada kedua tangan — disertai kelemahan umum", "tags": ["tremor", "gemetar", "lemas"]}, {"id": "SYM-0388", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan keseimbangan tubuh / uji Romberg positif — disertai kelemahan umum", "tags": ["gangguan keseimbangan", "lemas"]}, {"id": "SYM-0389", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala berdenyut intensitas sedang-berat — ditemukan saat pemeriksaan fisik awal", "tags": ["sakit kepala", "nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0390", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala hebat mendadak seperti petir (thunderclap) — ditemukan saat pemeriksaan fisik awal", "tags": ["sakit kepala hebat", "pemeriksaan fisik"]}, {"id": "SYM-0391", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pusing berputar (vertigo) disertai mual — ditemukan saat pemeriksaan fisik awal", "tags": ["pusing berputar", "vertigo", "pusing", "pemeriksaan fisik"]}, {"id": "SYM-0392", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kelemahan atau kelumpuhan pada separuh sisi tubuh — ditemukan saat pemeriksaan fisik awal", "tags": ["hemiparesis", "kelemahan sesisi tubuh", "pemeriksaan fisik"]}, {"id": "SYM-0393", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kesemutan / baal (parestesia) pada ujung jari tangan dan kaki — ditemukan saat pemeriksaan fisik awal", "tags": ["kesemutan", "neuropati", "parestesia", "pemeriksaan fisik"]}, {"id": "SYM-0394", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pandangan kabur atau ganda (diplopia) — ditemukan saat pemeriksaan fisik awal", "tags": ["pandangan kabur", "penglihatan kabur", "pemeriksaan fisik"]}, {"id": "SYM-0395", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit menelan makanan atau sering tersedak (disfagia) — ditemukan saat pemeriksaan fisik awal", "tags": ["disfagia", "pemeriksaan fisik"]}, {"id": "SYM-0396", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit mengingat atau penurunan konsentrasi — ditemukan saat pemeriksaan fisik awal", "tags": ["sulit berkonsentrasi", "konsentrasi menurun", "pemeriksaan fisik"]}, {"id": "SYM-0397", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Penurunan tingkat kesadaran (Somnolen / Sopor / Koma) — ditemukan saat pemeriksaan fisik awal", "tags": ["penurunan kesadaran", "pemeriksaan fisik"]}, {"id": "SYM-0398", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Skor Glasgow Coma Scale (GCS) menurun < 15 — ditemukan saat pemeriksaan fisik awal", "tags": ["gcs turun", "penurunan kesadaran", "pemeriksaan fisik"]}, {"id": "SYM-0399", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Hemiparesis dekstra atau sinistra (kekuatan otot ekstremitas < 3) — ditemukan saat pemeriksaan fisik awal", "tags": ["hemiparesis", "kelemahan ekstremitas", "kekuatan otot menurun", "pemeriksaan fisik"]}, {"id": "SYM-0400", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Bicara pelo / cadel (disartria) saat diajak berkomunikasi — ditemukan saat pemeriksaan fisik awal", "tags": ["bicara pelo", "disartria", "pemeriksaan fisik"]}, {"id": "SYM-0401", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan berbahasa ekspresif atau reseptif (afasia) — ditemukan saat pemeriksaan fisik awal", "tags": ["afasia", "pemeriksaan fisik"]}, {"id": "SYM-0402", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Wajah tampak asimetris / sudut bibir mencong ke satu sisi — ditemukan saat pemeriksaan fisik awal", "tags": ["wajah asimetris", "pemeriksaan fisik"]}, {"id": "SYM-0403", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Pupil anisokor atau refleks cahaya melambat — ditemukan saat pemeriksaan fisik awal", "tags": ["pupil anisokor", "pemeriksaan fisik"]}, {"id": "SYM-0404", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Muntah menyemprot tanpa didahului mual (muntah proyektil) — ditemukan saat pemeriksaan fisik awal", "tags": ["muntah proyektil", "pemeriksaan fisik"]}, {"id": "SYM-0405", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak kejang fokal maupun umum (tonik-klonik) — ditemukan saat pemeriksaan fisik awal", "tags": ["kejang demam", "penurunan kesadaran", "pemeriksaan fisik"]}, {"id": "SYM-0406", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak tremor halus pada kedua tangan — ditemukan saat pemeriksaan fisik awal", "tags": ["tremor", "gemetar", "pemeriksaan fisik"]}, {"id": "SYM-0407", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan keseimbangan tubuh / uji Romberg positif — ditemukan saat pemeriksaan fisik awal", "tags": ["gangguan keseimbangan", "pemeriksaan fisik"]}, {"id": "SYM-0408", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala berdenyut intensitas sedang-berat — teramati berulang selama observasi", "tags": ["sakit kepala", "nyeri", "observasi"]}, {"id": "SYM-0409", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sakit kepala hebat mendadak seperti petir (thunderclap) — teramati berulang selama observasi", "tags": ["sakit kepala hebat", "observasi"]}, {"id": "SYM-0410", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pusing berputar (vertigo) disertai mual — teramati berulang selama observasi", "tags": ["pusing berputar", "vertigo", "pusing", "observasi"]}, {"id": "SYM-0411", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kelemahan atau kelumpuhan pada separuh sisi tubuh — teramati berulang selama observasi", "tags": ["hemiparesis", "kelemahan sesisi tubuh", "observasi"]}, {"id": "SYM-0412", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh kesemutan / baal (parestesia) pada ujung jari tangan dan kaki — teramati berulang selama observasi", "tags": ["kesemutan", "neuropati", "parestesia", "observasi"]}, {"id": "SYM-0413", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh pandangan kabur atau ganda (diplopia) — teramati berulang selama observasi", "tags": ["pandangan kabur", "penglihatan kabur", "observasi"]}, {"id": "SYM-0414", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit menelan makanan atau sering tersedak (disfagia) — teramati berulang selama observasi", "tags": ["disfagia", "observasi"]}, {"id": "SYM-0415", "system": "3. Sistem Persarafan (Neurologis)", "type": "Subjektif (DS)", "text": "Mengeluh sulit mengingat atau penurunan konsentrasi — teramati berulang selama observasi", "tags": ["sulit berkonsentrasi", "konsentrasi menurun", "observasi"]}, {"id": "SYM-0416", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Penurunan tingkat kesadaran (Somnolen / Sopor / Koma) — teramati berulang selama observasi", "tags": ["penurunan kesadaran", "observasi"]}, {"id": "SYM-0417", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Skor Glasgow Coma Scale (GCS) menurun < 15 — teramati berulang selama observasi", "tags": ["gcs turun", "penurunan kesadaran", "observasi"]}, {"id": "SYM-0418", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Hemiparesis dekstra atau sinistra (kekuatan otot ekstremitas < 3) — teramati berulang selama observasi", "tags": ["hemiparesis", "kelemahan ekstremitas", "kekuatan otot menurun", "observasi"]}, {"id": "SYM-0419", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Bicara pelo / cadel (disartria) saat diajak berkomunikasi — teramati berulang selama observasi", "tags": ["bicara pelo", "disartria", "observasi"]}, {"id": "SYM-0420", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan berbahasa ekspresif atau reseptif (afasia) — teramati berulang selama observasi", "tags": ["afasia", "observasi"]}, {"id": "SYM-0421", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Wajah tampak asimetris / sudut bibir mencong ke satu sisi — teramati berulang selama observasi", "tags": ["wajah asimetris", "observasi"]}, {"id": "SYM-0422", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Pupil anisokor atau refleks cahaya melambat — teramati berulang selama observasi", "tags": ["pupil anisokor", "observasi"]}, {"id": "SYM-0423", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Muntah menyemprot tanpa didahului mual (muntah proyektil) — teramati berulang selama observasi", "tags": ["muntah proyektil", "observasi"]}, {"id": "SYM-0424", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak kejang fokal maupun umum (tonik-klonik) — teramati berulang selama observasi", "tags": ["kejang demam", "penurunan kesadaran", "observasi"]}, {"id": "SYM-0425", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Tampak tremor halus pada kedua tangan — teramati berulang selama observasi", "tags": ["tremor", "gemetar", "observasi"]}, {"id": "SYM-0426", "system": "3. Sistem Persarafan (Neurologis)", "type": "Objektif (DO)", "text": "Gangguan keseimbangan tubuh / uji Romberg positif — teramati berulang selama observasi", "tags": ["gangguan keseimbangan", "observasi"]}, {"id": "SYM-0427", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri ulu hati / epigastrium perih atau panas", "tags": ["nyeri epigastrium", "nyeri ulu hati", "nyeri"]}, {"id": "SYM-0428", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh rasa panas terbakar dari dada ke tenggorokan (heartburn)", "tags": ["heartburn", "rasa terbakar di dada"]}, {"id": "SYM-0429", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh cairan asam atau pahit naik ke mulut (regurgitasi)", "tags": ["regurgitasi asam"]}, {"id": "SYM-0430", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh mual (nausea) dan perasaan ingin muntah", "tags": ["mual", "ingin muntah"]}, {"id": "SYM-0431", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah berisi sisa makanan atau cairan > 3 kali", "tags": ["muntah"]}, {"id": "SYM-0432", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah darah segar atau kehitaman (hematemesis)", "tags": ["hematemesis"]}, {"id": "SYM-0433", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB cair > 3-5 kali dalam 24 jam", "tags": ["diare cair", "bab lebih 3 kali", "diare"]}, {"id": "SYM-0434", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB hitam pekat seperti ter (melena)", "tags": ["melena"]}, {"id": "SYM-0435", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh sulit BAB > 3 hari dengan feses keras (konstipasi)", "tags": ["konstipasi", "sulit bab", "feses keras"]}, {"id": "SYM-0436", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut kanan bawah yang awalnya di sekitar pusar", "tags": ["nyeri perut kanan bawah", "titik mc burney"]}, {"id": "SYM-0437", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut melilit / kolik abdomen", "tags": ["nyeri perut kolik", "nyeri perut", "kram abdomen"]}, {"id": "SYM-0438", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh perut terasa penuh, kembung, dan cepat kenyang", "tags": ["kembung", "cepat kenyang", "perut penuh"]}, {"id": "SYM-0439", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh tidak nafsu makan (anoreksia) sejak beberapa hari", "tags": ["nafsu makan menurun", "anoreksia", "tidak berminat makan"]}, {"id": "SYM-0440", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan epigastrium positif pada palpasi abdomen", "tags": ["nyeri epigastrium", "nyeri tekan"]}, {"id": "SYM-0441", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan titik McBurney positif di kuadran kanan bawah", "tags": ["titik mc burney", "nyeri perut kanan bawah"]}, {"id": "SYM-0442", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan lepas (rebound tenderness / Blumberg sign) positif", "tags": ["nyeri tekan lepas", "rebound tenderness"]}, {"id": "SYM-0443", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Rovsing sign positif (nyeri kanan bawah saat kuadran kiri bawah ditekan)", "tags": ["rovsing sign"]}, {"id": "SYM-0444", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus meningkat hiperaktif (> 25-30 x/menit)", "tags": ["bising usus meningkat"]}, {"id": "SYM-0445", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus menurun hipoaktif (< 5 x/menit)", "tags": ["bising usus menurun"]}, {"id": "SYM-0446", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Distensi abdomen / perut tampak membuncit dengan shifting dullness (asites)", "tags": ["asites", "perut membuncit", "distensi abdomen"]}, {"id": "SYM-0447", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Sklera mata dan kulit tampak kuning (ikterus)", "tags": ["ikterus", "sklera ikterik"]}, {"id": "SYM-0448", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Lidah tampak kotor berselaput putih di tengah dengan tepi hiperemis", "tags": ["lidah kotor", "typhoid tongue"]}, {"id": "SYM-0449", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Teraba pembesaran hati (hepatomegali) di bawah arkus kosta kanan", "tags": ["hepatomegali"]}, {"id": "SYM-0450", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Tampak spider nevi pada dinding dada atas", "tags": ["spider nevi"]}, {"id": "SYM-0451", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri ulu hati / epigastrium perih atau panas — onset akut (< 24 jam)", "tags": ["nyeri epigastrium", "nyeri ulu hati", "nyeri", "onset akut"]}, {"id": "SYM-0452", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh rasa panas terbakar dari dada ke tenggorokan (heartburn) — onset akut (< 24 jam)", "tags": ["heartburn", "rasa terbakar di dada", "onset akut"]}, {"id": "SYM-0453", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh cairan asam atau pahit naik ke mulut (regurgitasi) — onset akut (< 24 jam)", "tags": ["regurgitasi asam", "onset akut"]}, {"id": "SYM-0454", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh mual (nausea) dan perasaan ingin muntah — onset akut (< 24 jam)", "tags": ["mual", "ingin muntah", "onset akut"]}, {"id": "SYM-0455", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah berisi sisa makanan atau cairan > 3 kali — onset akut (< 24 jam)", "tags": ["muntah", "onset akut"]}, {"id": "SYM-0456", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah darah segar atau kehitaman (hematemesis) — onset akut (< 24 jam)", "tags": ["hematemesis", "onset akut"]}, {"id": "SYM-0457", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB cair > 3-5 kali dalam 24 jam — onset akut (< 24 jam)", "tags": ["diare cair", "bab lebih 3 kali", "diare", "onset akut"]}, {"id": "SYM-0458", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB hitam pekat seperti ter (melena) — onset akut (< 24 jam)", "tags": ["melena", "onset akut"]}, {"id": "SYM-0459", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh sulit BAB > 3 hari dengan feses keras (konstipasi) — onset akut (< 24 jam)", "tags": ["konstipasi", "sulit bab", "feses keras", "onset akut"]}, {"id": "SYM-0460", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut kanan bawah yang awalnya di sekitar pusar — onset akut (< 24 jam)", "tags": ["nyeri perut kanan bawah", "titik mc burney", "onset akut"]}, {"id": "SYM-0461", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut melilit / kolik abdomen — onset akut (< 24 jam)", "tags": ["nyeri perut kolik", "nyeri perut", "kram abdomen", "onset akut"]}, {"id": "SYM-0462", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh perut terasa penuh, kembung, dan cepat kenyang — onset akut (< 24 jam)", "tags": ["kembung", "cepat kenyang", "perut penuh", "onset akut"]}, {"id": "SYM-0463", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh tidak nafsu makan (anoreksia) sejak beberapa hari — onset akut (< 24 jam)", "tags": ["nafsu makan menurun", "anoreksia", "tidak berminat makan", "onset akut"]}, {"id": "SYM-0464", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan epigastrium positif pada palpasi abdomen — onset akut (< 24 jam)", "tags": ["nyeri epigastrium", "nyeri tekan", "onset akut"]}, {"id": "SYM-0465", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan titik McBurney positif di kuadran kanan bawah — onset akut (< 24 jam)", "tags": ["titik mc burney", "nyeri perut kanan bawah", "onset akut"]}, {"id": "SYM-0466", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan lepas (rebound tenderness / Blumberg sign) positif — onset akut (< 24 jam)", "tags": ["nyeri tekan lepas", "rebound tenderness", "onset akut"]}, {"id": "SYM-0467", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Rovsing sign positif (nyeri kanan bawah saat kuadran kiri bawah ditekan) — onset akut (< 24 jam)", "tags": ["rovsing sign", "onset akut"]}, {"id": "SYM-0468", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus meningkat hiperaktif (> 25-30 x/menit) — onset akut (< 24 jam)", "tags": ["bising usus meningkat", "onset akut"]}, {"id": "SYM-0469", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus menurun hipoaktif (< 5 x/menit) — onset akut (< 24 jam)", "tags": ["bising usus menurun", "onset akut"]}, {"id": "SYM-0470", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Distensi abdomen / perut tampak membuncit dengan shifting dullness (asites) — onset akut (< 24 jam)", "tags": ["asites", "perut membuncit", "distensi abdomen", "onset akut"]}, {"id": "SYM-0471", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Sklera mata dan kulit tampak kuning (ikterus) — onset akut (< 24 jam)", "tags": ["ikterus", "sklera ikterik", "onset akut"]}, {"id": "SYM-0472", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Lidah tampak kotor berselaput putih di tengah dengan tepi hiperemis — onset akut (< 24 jam)", "tags": ["lidah kotor", "typhoid tongue", "onset akut"]}, {"id": "SYM-0473", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Teraba pembesaran hati (hepatomegali) di bawah arkus kosta kanan — onset akut (< 24 jam)", "tags": ["hepatomegali", "onset akut"]}, {"id": "SYM-0474", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Tampak spider nevi pada dinding dada atas — onset akut (< 24 jam)", "tags": ["spider nevi", "onset akut"]}, {"id": "SYM-0475", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri ulu hati / epigastrium perih atau panas — berlangsung progresif / memberat", "tags": ["nyeri epigastrium", "nyeri ulu hati", "nyeri", "progresif"]}, {"id": "SYM-0476", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh rasa panas terbakar dari dada ke tenggorokan (heartburn) — berlangsung progresif / memberat", "tags": ["heartburn", "rasa terbakar di dada", "progresif"]}, {"id": "SYM-0477", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh cairan asam atau pahit naik ke mulut (regurgitasi) — berlangsung progresif / memberat", "tags": ["regurgitasi asam", "progresif"]}, {"id": "SYM-0478", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh mual (nausea) dan perasaan ingin muntah — berlangsung progresif / memberat", "tags": ["mual", "ingin muntah", "progresif"]}, {"id": "SYM-0479", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah berisi sisa makanan atau cairan > 3 kali — berlangsung progresif / memberat", "tags": ["muntah", "progresif"]}, {"id": "SYM-0480", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah darah segar atau kehitaman (hematemesis) — berlangsung progresif / memberat", "tags": ["hematemesis", "progresif"]}, {"id": "SYM-0481", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB cair > 3-5 kali dalam 24 jam — berlangsung progresif / memberat", "tags": ["diare cair", "bab lebih 3 kali", "diare", "progresif"]}, {"id": "SYM-0482", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB hitam pekat seperti ter (melena) — berlangsung progresif / memberat", "tags": ["melena", "progresif"]}, {"id": "SYM-0483", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh sulit BAB > 3 hari dengan feses keras (konstipasi) — berlangsung progresif / memberat", "tags": ["konstipasi", "sulit bab", "feses keras", "progresif"]}, {"id": "SYM-0484", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut kanan bawah yang awalnya di sekitar pusar — berlangsung progresif / memberat", "tags": ["nyeri perut kanan bawah", "titik mc burney", "progresif"]}, {"id": "SYM-0485", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut melilit / kolik abdomen — berlangsung progresif / memberat", "tags": ["nyeri perut kolik", "nyeri perut", "kram abdomen", "progresif"]}, {"id": "SYM-0486", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh perut terasa penuh, kembung, dan cepat kenyang — berlangsung progresif / memberat", "tags": ["kembung", "cepat kenyang", "perut penuh", "progresif"]}, {"id": "SYM-0487", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh tidak nafsu makan (anoreksia) sejak beberapa hari — berlangsung progresif / memberat", "tags": ["nafsu makan menurun", "anoreksia", "tidak berminat makan", "progresif"]}, {"id": "SYM-0488", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan epigastrium positif pada palpasi abdomen — berlangsung progresif / memberat", "tags": ["nyeri epigastrium", "nyeri tekan", "progresif"]}, {"id": "SYM-0489", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan titik McBurney positif di kuadran kanan bawah — berlangsung progresif / memberat", "tags": ["titik mc burney", "nyeri perut kanan bawah", "progresif"]}, {"id": "SYM-0490", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan lepas (rebound tenderness / Blumberg sign) positif — berlangsung progresif / memberat", "tags": ["nyeri tekan lepas", "rebound tenderness", "progresif"]}, {"id": "SYM-0491", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Rovsing sign positif (nyeri kanan bawah saat kuadran kiri bawah ditekan) — berlangsung progresif / memberat", "tags": ["rovsing sign", "progresif"]}, {"id": "SYM-0492", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus meningkat hiperaktif (> 25-30 x/menit) — berlangsung progresif / memberat", "tags": ["bising usus meningkat", "progresif"]}, {"id": "SYM-0493", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus menurun hipoaktif (< 5 x/menit) — berlangsung progresif / memberat", "tags": ["bising usus menurun", "progresif"]}, {"id": "SYM-0494", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Distensi abdomen / perut tampak membuncit dengan shifting dullness (asites) — berlangsung progresif / memberat", "tags": ["asites", "perut membuncit", "distensi abdomen", "progresif"]}, {"id": "SYM-0495", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Sklera mata dan kulit tampak kuning (ikterus) — berlangsung progresif / memberat", "tags": ["ikterus", "sklera ikterik", "progresif"]}, {"id": "SYM-0496", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Lidah tampak kotor berselaput putih di tengah dengan tepi hiperemis — berlangsung progresif / memberat", "tags": ["lidah kotor", "typhoid tongue", "progresif"]}, {"id": "SYM-0497", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Teraba pembesaran hati (hepatomegali) di bawah arkus kosta kanan — berlangsung progresif / memberat", "tags": ["hepatomegali", "progresif"]}, {"id": "SYM-0498", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Tampak spider nevi pada dinding dada atas — berlangsung progresif / memberat", "tags": ["spider nevi", "progresif"]}, {"id": "SYM-0499", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri ulu hati / epigastrium perih atau panas — disertai kelemahan umum", "tags": ["nyeri epigastrium", "nyeri ulu hati", "nyeri", "lemas"]}, {"id": "SYM-0500", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh rasa panas terbakar dari dada ke tenggorokan (heartburn) — disertai kelemahan umum", "tags": ["heartburn", "rasa terbakar di dada", "lemas"]}, {"id": "SYM-0501", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh cairan asam atau pahit naik ke mulut (regurgitasi) — disertai kelemahan umum", "tags": ["regurgitasi asam", "lemas"]}, {"id": "SYM-0502", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh mual (nausea) dan perasaan ingin muntah — disertai kelemahan umum", "tags": ["mual", "ingin muntah", "lemas"]}, {"id": "SYM-0503", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah berisi sisa makanan atau cairan > 3 kali — disertai kelemahan umum", "tags": ["muntah", "lemas"]}, {"id": "SYM-0504", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah darah segar atau kehitaman (hematemesis) — disertai kelemahan umum", "tags": ["hematemesis", "lemas"]}, {"id": "SYM-0505", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB cair > 3-5 kali dalam 24 jam — disertai kelemahan umum", "tags": ["diare cair", "bab lebih 3 kali", "diare", "lemas"]}, {"id": "SYM-0506", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB hitam pekat seperti ter (melena) — disertai kelemahan umum", "tags": ["melena", "lemas"]}, {"id": "SYM-0507", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh sulit BAB > 3 hari dengan feses keras (konstipasi) — disertai kelemahan umum", "tags": ["konstipasi", "sulit bab", "feses keras", "lemas"]}, {"id": "SYM-0508", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut kanan bawah yang awalnya di sekitar pusar — disertai kelemahan umum", "tags": ["nyeri perut kanan bawah", "titik mc burney", "lemas"]}, {"id": "SYM-0509", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut melilit / kolik abdomen — disertai kelemahan umum", "tags": ["nyeri perut kolik", "nyeri perut", "kram abdomen", "lemas"]}, {"id": "SYM-0510", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh perut terasa penuh, kembung, dan cepat kenyang — disertai kelemahan umum", "tags": ["kembung", "cepat kenyang", "perut penuh", "lemas"]}, {"id": "SYM-0511", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh tidak nafsu makan (anoreksia) sejak beberapa hari — disertai kelemahan umum", "tags": ["nafsu makan menurun", "anoreksia", "tidak berminat makan", "lemas"]}, {"id": "SYM-0512", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan epigastrium positif pada palpasi abdomen — disertai kelemahan umum", "tags": ["nyeri epigastrium", "nyeri tekan", "lemas"]}, {"id": "SYM-0513", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan titik McBurney positif di kuadran kanan bawah — disertai kelemahan umum", "tags": ["titik mc burney", "nyeri perut kanan bawah", "lemas"]}, {"id": "SYM-0514", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan lepas (rebound tenderness / Blumberg sign) positif — disertai kelemahan umum", "tags": ["nyeri tekan lepas", "rebound tenderness", "lemas"]}, {"id": "SYM-0515", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Rovsing sign positif (nyeri kanan bawah saat kuadran kiri bawah ditekan) — disertai kelemahan umum", "tags": ["rovsing sign", "lemas"]}, {"id": "SYM-0516", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus meningkat hiperaktif (> 25-30 x/menit) — disertai kelemahan umum", "tags": ["bising usus meningkat", "lemas"]}, {"id": "SYM-0517", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus menurun hipoaktif (< 5 x/menit) — disertai kelemahan umum", "tags": ["bising usus menurun", "lemas"]}, {"id": "SYM-0518", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Distensi abdomen / perut tampak membuncit dengan shifting dullness (asites) — disertai kelemahan umum", "tags": ["asites", "perut membuncit", "distensi abdomen", "lemas"]}, {"id": "SYM-0519", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Sklera mata dan kulit tampak kuning (ikterus) — disertai kelemahan umum", "tags": ["ikterus", "sklera ikterik", "lemas"]}, {"id": "SYM-0520", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Lidah tampak kotor berselaput putih di tengah dengan tepi hiperemis — disertai kelemahan umum", "tags": ["lidah kotor", "typhoid tongue", "lemas"]}, {"id": "SYM-0521", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Teraba pembesaran hati (hepatomegali) di bawah arkus kosta kanan — disertai kelemahan umum", "tags": ["hepatomegali", "lemas"]}, {"id": "SYM-0522", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Tampak spider nevi pada dinding dada atas — disertai kelemahan umum", "tags": ["spider nevi", "lemas"]}, {"id": "SYM-0523", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri ulu hati / epigastrium perih atau panas — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri epigastrium", "nyeri ulu hati", "nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0524", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh rasa panas terbakar dari dada ke tenggorokan (heartburn) — ditemukan saat pemeriksaan fisik awal", "tags": ["heartburn", "rasa terbakar di dada", "pemeriksaan fisik"]}, {"id": "SYM-0525", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh cairan asam atau pahit naik ke mulut (regurgitasi) — ditemukan saat pemeriksaan fisik awal", "tags": ["regurgitasi asam", "pemeriksaan fisik"]}, {"id": "SYM-0526", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh mual (nausea) dan perasaan ingin muntah — ditemukan saat pemeriksaan fisik awal", "tags": ["mual", "ingin muntah", "pemeriksaan fisik"]}, {"id": "SYM-0527", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah berisi sisa makanan atau cairan > 3 kali — ditemukan saat pemeriksaan fisik awal", "tags": ["muntah", "pemeriksaan fisik"]}, {"id": "SYM-0528", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah darah segar atau kehitaman (hematemesis) — ditemukan saat pemeriksaan fisik awal", "tags": ["hematemesis", "pemeriksaan fisik"]}, {"id": "SYM-0529", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB cair > 3-5 kali dalam 24 jam — ditemukan saat pemeriksaan fisik awal", "tags": ["diare cair", "bab lebih 3 kali", "diare", "pemeriksaan fisik"]}, {"id": "SYM-0530", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB hitam pekat seperti ter (melena) — ditemukan saat pemeriksaan fisik awal", "tags": ["melena", "pemeriksaan fisik"]}, {"id": "SYM-0531", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh sulit BAB > 3 hari dengan feses keras (konstipasi) — ditemukan saat pemeriksaan fisik awal", "tags": ["konstipasi", "sulit bab", "feses keras", "pemeriksaan fisik"]}, {"id": "SYM-0532", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut kanan bawah yang awalnya di sekitar pusar — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri perut kanan bawah", "titik mc burney", "pemeriksaan fisik"]}, {"id": "SYM-0533", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut melilit / kolik abdomen — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri perut kolik", "nyeri perut", "kram abdomen", "pemeriksaan fisik"]}, {"id": "SYM-0534", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh perut terasa penuh, kembung, dan cepat kenyang — ditemukan saat pemeriksaan fisik awal", "tags": ["kembung", "cepat kenyang", "perut penuh", "pemeriksaan fisik"]}, {"id": "SYM-0535", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh tidak nafsu makan (anoreksia) sejak beberapa hari — ditemukan saat pemeriksaan fisik awal", "tags": ["nafsu makan menurun", "anoreksia", "tidak berminat makan", "pemeriksaan fisik"]}, {"id": "SYM-0536", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan epigastrium positif pada palpasi abdomen — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri epigastrium", "nyeri tekan", "pemeriksaan fisik"]}, {"id": "SYM-0537", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan titik McBurney positif di kuadran kanan bawah — ditemukan saat pemeriksaan fisik awal", "tags": ["titik mc burney", "nyeri perut kanan bawah", "pemeriksaan fisik"]}, {"id": "SYM-0538", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan lepas (rebound tenderness / Blumberg sign) positif — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri tekan lepas", "rebound tenderness", "pemeriksaan fisik"]}, {"id": "SYM-0539", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Rovsing sign positif (nyeri kanan bawah saat kuadran kiri bawah ditekan) — ditemukan saat pemeriksaan fisik awal", "tags": ["rovsing sign", "pemeriksaan fisik"]}, {"id": "SYM-0540", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus meningkat hiperaktif (> 25-30 x/menit) — ditemukan saat pemeriksaan fisik awal", "tags": ["bising usus meningkat", "pemeriksaan fisik"]}, {"id": "SYM-0541", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus menurun hipoaktif (< 5 x/menit) — ditemukan saat pemeriksaan fisik awal", "tags": ["bising usus menurun", "pemeriksaan fisik"]}, {"id": "SYM-0542", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Distensi abdomen / perut tampak membuncit dengan shifting dullness (asites) — ditemukan saat pemeriksaan fisik awal", "tags": ["asites", "perut membuncit", "distensi abdomen", "pemeriksaan fisik"]}, {"id": "SYM-0543", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Sklera mata dan kulit tampak kuning (ikterus) — ditemukan saat pemeriksaan fisik awal", "tags": ["ikterus", "sklera ikterik", "pemeriksaan fisik"]}, {"id": "SYM-0544", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Lidah tampak kotor berselaput putih di tengah dengan tepi hiperemis — ditemukan saat pemeriksaan fisik awal", "tags": ["lidah kotor", "typhoid tongue", "pemeriksaan fisik"]}, {"id": "SYM-0545", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Teraba pembesaran hati (hepatomegali) di bawah arkus kosta kanan — ditemukan saat pemeriksaan fisik awal", "tags": ["hepatomegali", "pemeriksaan fisik"]}, {"id": "SYM-0546", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Tampak spider nevi pada dinding dada atas — ditemukan saat pemeriksaan fisik awal", "tags": ["spider nevi", "pemeriksaan fisik"]}, {"id": "SYM-0547", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri ulu hati / epigastrium perih atau panas — teramati berulang selama observasi", "tags": ["nyeri epigastrium", "nyeri ulu hati", "nyeri", "observasi"]}, {"id": "SYM-0548", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh rasa panas terbakar dari dada ke tenggorokan (heartburn) — teramati berulang selama observasi", "tags": ["heartburn", "rasa terbakar di dada", "observasi"]}, {"id": "SYM-0549", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh cairan asam atau pahit naik ke mulut (regurgitasi) — teramati berulang selama observasi", "tags": ["regurgitasi asam", "observasi"]}, {"id": "SYM-0550", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh mual (nausea) dan perasaan ingin muntah — teramati berulang selama observasi", "tags": ["mual", "ingin muntah", "observasi"]}, {"id": "SYM-0551", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah berisi sisa makanan atau cairan > 3 kali — teramati berulang selama observasi", "tags": ["muntah", "observasi"]}, {"id": "SYM-0552", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh muntah darah segar atau kehitaman (hematemesis) — teramati berulang selama observasi", "tags": ["hematemesis", "observasi"]}, {"id": "SYM-0553", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB cair > 3-5 kali dalam 24 jam — teramati berulang selama observasi", "tags": ["diare cair", "bab lebih 3 kali", "diare", "observasi"]}, {"id": "SYM-0554", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh BAB hitam pekat seperti ter (melena) — teramati berulang selama observasi", "tags": ["melena", "observasi"]}, {"id": "SYM-0555", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh sulit BAB > 3 hari dengan feses keras (konstipasi) — teramati berulang selama observasi", "tags": ["konstipasi", "sulit bab", "feses keras", "observasi"]}, {"id": "SYM-0556", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut kanan bawah yang awalnya di sekitar pusar — teramati berulang selama observasi", "tags": ["nyeri perut kanan bawah", "titik mc burney", "observasi"]}, {"id": "SYM-0557", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh nyeri perut melilit / kolik abdomen — teramati berulang selama observasi", "tags": ["nyeri perut kolik", "nyeri perut", "kram abdomen", "observasi"]}, {"id": "SYM-0558", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh perut terasa penuh, kembung, dan cepat kenyang — teramati berulang selama observasi", "tags": ["kembung", "cepat kenyang", "perut penuh", "observasi"]}, {"id": "SYM-0559", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Subjektif (DS)", "text": "Mengeluh tidak nafsu makan (anoreksia) sejak beberapa hari — teramati berulang selama observasi", "tags": ["nafsu makan menurun", "anoreksia", "tidak berminat makan", "observasi"]}, {"id": "SYM-0560", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan epigastrium positif pada palpasi abdomen — teramati berulang selama observasi", "tags": ["nyeri epigastrium", "nyeri tekan", "observasi"]}, {"id": "SYM-0561", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan titik McBurney positif di kuadran kanan bawah — teramati berulang selama observasi", "tags": ["titik mc burney", "nyeri perut kanan bawah", "observasi"]}, {"id": "SYM-0562", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Nyeri tekan lepas (rebound tenderness / Blumberg sign) positif — teramati berulang selama observasi", "tags": ["nyeri tekan lepas", "rebound tenderness", "observasi"]}, {"id": "SYM-0563", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Rovsing sign positif (nyeri kanan bawah saat kuadran kiri bawah ditekan) — teramati berulang selama observasi", "tags": ["rovsing sign", "observasi"]}, {"id": "SYM-0564", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus meningkat hiperaktif (> 25-30 x/menit) — teramati berulang selama observasi", "tags": ["bising usus meningkat", "observasi"]}, {"id": "SYM-0565", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Peristaltik / bising usus menurun hipoaktif (< 5 x/menit) — teramati berulang selama observasi", "tags": ["bising usus menurun", "observasi"]}, {"id": "SYM-0566", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Distensi abdomen / perut tampak membuncit dengan shifting dullness (asites) — teramati berulang selama observasi", "tags": ["asites", "perut membuncit", "distensi abdomen", "observasi"]}, {"id": "SYM-0567", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Sklera mata dan kulit tampak kuning (ikterus) — teramati berulang selama observasi", "tags": ["ikterus", "sklera ikterik", "observasi"]}, {"id": "SYM-0568", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Lidah tampak kotor berselaput putih di tengah dengan tepi hiperemis — teramati berulang selama observasi", "tags": ["lidah kotor", "typhoid tongue", "observasi"]}, {"id": "SYM-0569", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Teraba pembesaran hati (hepatomegali) di bawah arkus kosta kanan — teramati berulang selama observasi", "tags": ["hepatomegali", "observasi"]}, {"id": "SYM-0570", "system": "4. Sistem Pencernaan & Hepatobilier", "type": "Objektif (DO)", "text": "Tampak spider nevi pada dinding dada atas — teramati berulang selama observasi", "tags": ["spider nevi", "observasi"]}, {"id": "SYM-0571", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri atau perih seperti terbakar saat berkemih (disuria)", "tags": ["disuria", "nyeri saat berkemih", "nyeri berkemih"]}, {"id": "SYM-0572", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering berkemih sedikit-sedikit / anyang-anyangan (polakisuria)", "tags": ["anyang-anyangan", "polakisuria"]}, {"id": "SYM-0573", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh dorongan berkemih mendadak yang sulit ditahan (urgensi)", "tags": ["urgensi urin", "urgensi"]}, {"id": "SYM-0574", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering terbangun malam hari untuk berkemih (nokturia)", "tags": ["nokturia"]}, {"id": "SYM-0575", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pada perut bagian bawah / suprapubik", "tags": ["nyeri suprapubik"]}, {"id": "SYM-0576", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pinggang belakang menjalar ke depan", "tags": ["nyeri ketok cva", "nyeri"]}, {"id": "SYM-0577", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh jumlah air kencing sangat sedikit atau tidak keluar sama sekali", "tags": ["oliguria", "anuria"]}, {"id": "SYM-0578", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Haluaran urin menurun / oliguria (< 0.5 mL/kgBB/jam atau < 400 mL/24 jam)", "tags": ["oliguria"]}, {"id": "SYM-0579", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Anuria (produksi urin < 100 mL/24 jam)", "tags": ["anuria", "oliguria"]}, {"id": "SYM-0580", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Nyeri ketok sudut kostovertebra (CVA tenderness) positif", "tags": ["nyeri ketok cva"]}, {"id": "SYM-0581", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Distensi kandung kemih teraba penuh di suprapubik (retensi urin)", "tags": ["retensi urin", "distensi kandung kemih"]}, {"id": "SYM-0582", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin tampak keruh, berbau menyengat, atau kemerahan (hematuria)", "tags": ["urin keruh"]}, {"id": "SYM-0583", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin berwarna gelap kecokelatan seperti teh pekat", "tags": ["urin seperti teh", "urin pekat"]}, {"id": "SYM-0584", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Edema periorbital pada pagi hari dan edema anasarka", "tags": ["edema anasarka", "anasarka", "edema"]}, {"id": "SYM-0585", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri atau perih seperti terbakar saat berkemih (disuria) — onset akut (< 24 jam)", "tags": ["disuria", "nyeri saat berkemih", "nyeri berkemih", "onset akut"]}, {"id": "SYM-0586", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering berkemih sedikit-sedikit / anyang-anyangan (polakisuria) — onset akut (< 24 jam)", "tags": ["anyang-anyangan", "polakisuria", "onset akut"]}, {"id": "SYM-0587", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh dorongan berkemih mendadak yang sulit ditahan (urgensi) — onset akut (< 24 jam)", "tags": ["urgensi urin", "urgensi", "onset akut"]}, {"id": "SYM-0588", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering terbangun malam hari untuk berkemih (nokturia) — onset akut (< 24 jam)", "tags": ["nokturia", "onset akut"]}, {"id": "SYM-0589", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pada perut bagian bawah / suprapubik — onset akut (< 24 jam)", "tags": ["nyeri suprapubik", "onset akut"]}, {"id": "SYM-0590", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pinggang belakang menjalar ke depan — onset akut (< 24 jam)", "tags": ["nyeri ketok cva", "nyeri", "onset akut"]}, {"id": "SYM-0591", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh jumlah air kencing sangat sedikit atau tidak keluar sama sekali — onset akut (< 24 jam)", "tags": ["oliguria", "anuria", "onset akut"]}, {"id": "SYM-0592", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Haluaran urin menurun / oliguria (< 0.5 mL/kgBB/jam atau < 400 mL/24 jam) — onset akut (< 24 jam)", "tags": ["oliguria", "onset akut"]}, {"id": "SYM-0593", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Anuria (produksi urin < 100 mL/24 jam) — onset akut (< 24 jam)", "tags": ["anuria", "oliguria", "onset akut"]}, {"id": "SYM-0594", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Nyeri ketok sudut kostovertebra (CVA tenderness) positif — onset akut (< 24 jam)", "tags": ["nyeri ketok cva", "onset akut"]}, {"id": "SYM-0595", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Distensi kandung kemih teraba penuh di suprapubik (retensi urin) — onset akut (< 24 jam)", "tags": ["retensi urin", "distensi kandung kemih", "onset akut"]}, {"id": "SYM-0596", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin tampak keruh, berbau menyengat, atau kemerahan (hematuria) — onset akut (< 24 jam)", "tags": ["urin keruh", "onset akut"]}, {"id": "SYM-0597", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin berwarna gelap kecokelatan seperti teh pekat — onset akut (< 24 jam)", "tags": ["urin seperti teh", "urin pekat", "onset akut"]}, {"id": "SYM-0598", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Edema periorbital pada pagi hari dan edema anasarka — onset akut (< 24 jam)", "tags": ["edema anasarka", "anasarka", "edema", "onset akut"]}, {"id": "SYM-0599", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri atau perih seperti terbakar saat berkemih (disuria) — berlangsung progresif / memberat", "tags": ["disuria", "nyeri saat berkemih", "nyeri berkemih", "progresif"]}, {"id": "SYM-0600", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering berkemih sedikit-sedikit / anyang-anyangan (polakisuria) — berlangsung progresif / memberat", "tags": ["anyang-anyangan", "polakisuria", "progresif"]}, {"id": "SYM-0601", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh dorongan berkemih mendadak yang sulit ditahan (urgensi) — berlangsung progresif / memberat", "tags": ["urgensi urin", "urgensi", "progresif"]}, {"id": "SYM-0602", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering terbangun malam hari untuk berkemih (nokturia) — berlangsung progresif / memberat", "tags": ["nokturia", "progresif"]}, {"id": "SYM-0603", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pada perut bagian bawah / suprapubik — berlangsung progresif / memberat", "tags": ["nyeri suprapubik", "progresif"]}, {"id": "SYM-0604", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pinggang belakang menjalar ke depan — berlangsung progresif / memberat", "tags": ["nyeri ketok cva", "nyeri", "progresif"]}, {"id": "SYM-0605", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh jumlah air kencing sangat sedikit atau tidak keluar sama sekali — berlangsung progresif / memberat", "tags": ["oliguria", "anuria", "progresif"]}, {"id": "SYM-0606", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Haluaran urin menurun / oliguria (< 0.5 mL/kgBB/jam atau < 400 mL/24 jam) — berlangsung progresif / memberat", "tags": ["oliguria", "progresif"]}, {"id": "SYM-0607", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Anuria (produksi urin < 100 mL/24 jam) — berlangsung progresif / memberat", "tags": ["anuria", "oliguria", "progresif"]}, {"id": "SYM-0608", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Nyeri ketok sudut kostovertebra (CVA tenderness) positif — berlangsung progresif / memberat", "tags": ["nyeri ketok cva", "progresif"]}, {"id": "SYM-0609", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Distensi kandung kemih teraba penuh di suprapubik (retensi urin) — berlangsung progresif / memberat", "tags": ["retensi urin", "distensi kandung kemih", "progresif"]}, {"id": "SYM-0610", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin tampak keruh, berbau menyengat, atau kemerahan (hematuria) — berlangsung progresif / memberat", "tags": ["urin keruh", "progresif"]}, {"id": "SYM-0611", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin berwarna gelap kecokelatan seperti teh pekat — berlangsung progresif / memberat", "tags": ["urin seperti teh", "urin pekat", "progresif"]}, {"id": "SYM-0612", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Edema periorbital pada pagi hari dan edema anasarka — berlangsung progresif / memberat", "tags": ["edema anasarka", "anasarka", "edema", "progresif"]}, {"id": "SYM-0613", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri atau perih seperti terbakar saat berkemih (disuria) — disertai kelemahan umum", "tags": ["disuria", "nyeri saat berkemih", "nyeri berkemih", "lemas"]}, {"id": "SYM-0614", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering berkemih sedikit-sedikit / anyang-anyangan (polakisuria) — disertai kelemahan umum", "tags": ["anyang-anyangan", "polakisuria", "lemas"]}, {"id": "SYM-0615", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh dorongan berkemih mendadak yang sulit ditahan (urgensi) — disertai kelemahan umum", "tags": ["urgensi urin", "urgensi", "lemas"]}, {"id": "SYM-0616", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering terbangun malam hari untuk berkemih (nokturia) — disertai kelemahan umum", "tags": ["nokturia", "lemas"]}, {"id": "SYM-0617", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pada perut bagian bawah / suprapubik — disertai kelemahan umum", "tags": ["nyeri suprapubik", "lemas"]}, {"id": "SYM-0618", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pinggang belakang menjalar ke depan — disertai kelemahan umum", "tags": ["nyeri ketok cva", "nyeri", "lemas"]}, {"id": "SYM-0619", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh jumlah air kencing sangat sedikit atau tidak keluar sama sekali — disertai kelemahan umum", "tags": ["oliguria", "anuria", "lemas"]}, {"id": "SYM-0620", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Haluaran urin menurun / oliguria (< 0.5 mL/kgBB/jam atau < 400 mL/24 jam) — disertai kelemahan umum", "tags": ["oliguria", "lemas"]}, {"id": "SYM-0621", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Anuria (produksi urin < 100 mL/24 jam) — disertai kelemahan umum", "tags": ["anuria", "oliguria", "lemas"]}, {"id": "SYM-0622", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Nyeri ketok sudut kostovertebra (CVA tenderness) positif — disertai kelemahan umum", "tags": ["nyeri ketok cva", "lemas"]}, {"id": "SYM-0623", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Distensi kandung kemih teraba penuh di suprapubik (retensi urin) — disertai kelemahan umum", "tags": ["retensi urin", "distensi kandung kemih", "lemas"]}, {"id": "SYM-0624", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin tampak keruh, berbau menyengat, atau kemerahan (hematuria) — disertai kelemahan umum", "tags": ["urin keruh", "lemas"]}, {"id": "SYM-0625", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin berwarna gelap kecokelatan seperti teh pekat — disertai kelemahan umum", "tags": ["urin seperti teh", "urin pekat", "lemas"]}, {"id": "SYM-0626", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Edema periorbital pada pagi hari dan edema anasarka — disertai kelemahan umum", "tags": ["edema anasarka", "anasarka", "edema", "lemas"]}, {"id": "SYM-0627", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri atau perih seperti terbakar saat berkemih (disuria) — ditemukan saat pemeriksaan fisik awal", "tags": ["disuria", "nyeri saat berkemih", "nyeri berkemih", "pemeriksaan fisik"]}, {"id": "SYM-0628", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering berkemih sedikit-sedikit / anyang-anyangan (polakisuria) — ditemukan saat pemeriksaan fisik awal", "tags": ["anyang-anyangan", "polakisuria", "pemeriksaan fisik"]}, {"id": "SYM-0629", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh dorongan berkemih mendadak yang sulit ditahan (urgensi) — ditemukan saat pemeriksaan fisik awal", "tags": ["urgensi urin", "urgensi", "pemeriksaan fisik"]}, {"id": "SYM-0630", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering terbangun malam hari untuk berkemih (nokturia) — ditemukan saat pemeriksaan fisik awal", "tags": ["nokturia", "pemeriksaan fisik"]}, {"id": "SYM-0631", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pada perut bagian bawah / suprapubik — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri suprapubik", "pemeriksaan fisik"]}, {"id": "SYM-0632", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pinggang belakang menjalar ke depan — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri ketok cva", "nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0633", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh jumlah air kencing sangat sedikit atau tidak keluar sama sekali — ditemukan saat pemeriksaan fisik awal", "tags": ["oliguria", "anuria", "pemeriksaan fisik"]}, {"id": "SYM-0634", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Haluaran urin menurun / oliguria (< 0.5 mL/kgBB/jam atau < 400 mL/24 jam) — ditemukan saat pemeriksaan fisik awal", "tags": ["oliguria", "pemeriksaan fisik"]}, {"id": "SYM-0635", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Anuria (produksi urin < 100 mL/24 jam) — ditemukan saat pemeriksaan fisik awal", "tags": ["anuria", "oliguria", "pemeriksaan fisik"]}, {"id": "SYM-0636", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Nyeri ketok sudut kostovertebra (CVA tenderness) positif — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri ketok cva", "pemeriksaan fisik"]}, {"id": "SYM-0637", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Distensi kandung kemih teraba penuh di suprapubik (retensi urin) — ditemukan saat pemeriksaan fisik awal", "tags": ["retensi urin", "distensi kandung kemih", "pemeriksaan fisik"]}, {"id": "SYM-0638", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin tampak keruh, berbau menyengat, atau kemerahan (hematuria) — ditemukan saat pemeriksaan fisik awal", "tags": ["urin keruh", "pemeriksaan fisik"]}, {"id": "SYM-0639", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin berwarna gelap kecokelatan seperti teh pekat — ditemukan saat pemeriksaan fisik awal", "tags": ["urin seperti teh", "urin pekat", "pemeriksaan fisik"]}, {"id": "SYM-0640", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Edema periorbital pada pagi hari dan edema anasarka — ditemukan saat pemeriksaan fisik awal", "tags": ["edema anasarka", "anasarka", "edema", "pemeriksaan fisik"]}, {"id": "SYM-0641", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri atau perih seperti terbakar saat berkemih (disuria) — teramati berulang selama observasi", "tags": ["disuria", "nyeri saat berkemih", "nyeri berkemih", "observasi"]}, {"id": "SYM-0642", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering berkemih sedikit-sedikit / anyang-anyangan (polakisuria) — teramati berulang selama observasi", "tags": ["anyang-anyangan", "polakisuria", "observasi"]}, {"id": "SYM-0643", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh dorongan berkemih mendadak yang sulit ditahan (urgensi) — teramati berulang selama observasi", "tags": ["urgensi urin", "urgensi", "observasi"]}, {"id": "SYM-0644", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh sering terbangun malam hari untuk berkemih (nokturia) — teramati berulang selama observasi", "tags": ["nokturia", "observasi"]}, {"id": "SYM-0645", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pada perut bagian bawah / suprapubik — teramati berulang selama observasi", "tags": ["nyeri suprapubik", "observasi"]}, {"id": "SYM-0646", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh nyeri pinggang belakang menjalar ke depan — teramati berulang selama observasi", "tags": ["nyeri ketok cva", "nyeri", "observasi"]}, {"id": "SYM-0647", "system": "5. Sistem Perkemihan & Ginjal", "type": "Subjektif (DS)", "text": "Mengeluh jumlah air kencing sangat sedikit atau tidak keluar sama sekali — teramati berulang selama observasi", "tags": ["oliguria", "anuria", "observasi"]}, {"id": "SYM-0648", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Haluaran urin menurun / oliguria (< 0.5 mL/kgBB/jam atau < 400 mL/24 jam) — teramati berulang selama observasi", "tags": ["oliguria", "observasi"]}, {"id": "SYM-0649", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Anuria (produksi urin < 100 mL/24 jam) — teramati berulang selama observasi", "tags": ["anuria", "oliguria", "observasi"]}, {"id": "SYM-0650", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Nyeri ketok sudut kostovertebra (CVA tenderness) positif — teramati berulang selama observasi", "tags": ["nyeri ketok cva", "observasi"]}, {"id": "SYM-0651", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Distensi kandung kemih teraba penuh di suprapubik (retensi urin) — teramati berulang selama observasi", "tags": ["retensi urin", "distensi kandung kemih", "observasi"]}, {"id": "SYM-0652", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin tampak keruh, berbau menyengat, atau kemerahan (hematuria) — teramati berulang selama observasi", "tags": ["urin keruh", "observasi"]}, {"id": "SYM-0653", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Urin berwarna gelap kecokelatan seperti teh pekat — teramati berulang selama observasi", "tags": ["urin seperti teh", "urin pekat", "observasi"]}, {"id": "SYM-0654", "system": "5. Sistem Perkemihan & Ginjal", "type": "Objektif (DO)", "text": "Edema periorbital pada pagi hari dan edema anasarka — teramati berulang selama observasi", "tags": ["edema anasarka", "anasarka", "edema", "observasi"]}, {"id": "SYM-0655", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering buang air kecil dalam jumlah banyak (poliuria)", "tags": ["poliuria"]}, {"id": "SYM-0656", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering merasa sangat haus dan banyak minum (polidipsia)", "tags": ["polidipsia", "haus"]}, {"id": "SYM-0657", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh mudah lapar meski sudah makan banyak (polifagia)", "tags": ["polifagia"]}, {"id": "SYM-0658", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh berat badan turun drastis tanpa diet dalam 3 bulan terakhir", "tags": ["penurunan berat badan"]}, {"id": "SYM-0659", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemas, gemetar, dan keringat dingin", "tags": ["lemas", "gemetar", "keringat dingin"]}, {"id": "SYM-0660", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh luka di kaki tidak sembuh-sembuh sejak berminggu-minggu", "tags": ["luka kaki", "ulkus diabetikum"]}, {"id": "SYM-0661", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Kadar Glukosa Darah Sewaktu (GDS) tinggi >= 200 mg/dL", "tags": ["gds tinggi", "hiperglikemia"]}, {"id": "SYM-0662", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hiperglikemia berat (GDS > 300 mg/dL) disertai tanda dehidrasi", "tags": ["hiperglikemia berat", "gds tinggi"]}, {"id": "SYM-0663", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hipoglikemia (GDS < 70 mg/dL) disertai diaforesis dan tremor", "tags": ["hipoglikemia", "keringat dingin"]}, {"id": "SYM-0664", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tercium bau napas khas buah / aseton (ketosis)", "tags": ["napas bau aseton"]}, {"id": "SYM-0665", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tampak ulkus diabetikum pada plantar / dorsum pedis", "tags": ["ulkus diabetikum", "ulkus", "luka kaki"]}, {"id": "SYM-0666", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Penurunan sensasi protektif kaki pada uji monofilamen 10g", "tags": ["neuropati", "kesemutan"]}, {"id": "SYM-0667", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering buang air kecil dalam jumlah banyak (poliuria) — onset akut (< 24 jam)", "tags": ["poliuria", "onset akut"]}, {"id": "SYM-0668", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering merasa sangat haus dan banyak minum (polidipsia) — onset akut (< 24 jam)", "tags": ["polidipsia", "haus", "onset akut"]}, {"id": "SYM-0669", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh mudah lapar meski sudah makan banyak (polifagia) — onset akut (< 24 jam)", "tags": ["polifagia", "onset akut"]}, {"id": "SYM-0670", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh berat badan turun drastis tanpa diet dalam 3 bulan terakhir — onset akut (< 24 jam)", "tags": ["penurunan berat badan", "onset akut"]}, {"id": "SYM-0671", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemas, gemetar, dan keringat dingin — onset akut (< 24 jam)", "tags": ["lemas", "gemetar", "keringat dingin", "onset akut"]}, {"id": "SYM-0672", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh luka di kaki tidak sembuh-sembuh sejak berminggu-minggu — onset akut (< 24 jam)", "tags": ["luka kaki", "ulkus diabetikum", "onset akut"]}, {"id": "SYM-0673", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Kadar Glukosa Darah Sewaktu (GDS) tinggi >= 200 mg/dL — onset akut (< 24 jam)", "tags": ["gds tinggi", "hiperglikemia", "onset akut"]}, {"id": "SYM-0674", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hiperglikemia berat (GDS > 300 mg/dL) disertai tanda dehidrasi — onset akut (< 24 jam)", "tags": ["hiperglikemia berat", "gds tinggi", "onset akut"]}, {"id": "SYM-0675", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hipoglikemia (GDS < 70 mg/dL) disertai diaforesis dan tremor — onset akut (< 24 jam)", "tags": ["hipoglikemia", "keringat dingin", "onset akut"]}, {"id": "SYM-0676", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tercium bau napas khas buah / aseton (ketosis) — onset akut (< 24 jam)", "tags": ["napas bau aseton", "onset akut"]}, {"id": "SYM-0677", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tampak ulkus diabetikum pada plantar / dorsum pedis — onset akut (< 24 jam)", "tags": ["ulkus diabetikum", "ulkus", "luka kaki", "onset akut"]}, {"id": "SYM-0678", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Penurunan sensasi protektif kaki pada uji monofilamen 10g — onset akut (< 24 jam)", "tags": ["neuropati", "kesemutan", "onset akut"]}, {"id": "SYM-0679", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering buang air kecil dalam jumlah banyak (poliuria) — berlangsung progresif / memberat", "tags": ["poliuria", "progresif"]}, {"id": "SYM-0680", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering merasa sangat haus dan banyak minum (polidipsia) — berlangsung progresif / memberat", "tags": ["polidipsia", "haus", "progresif"]}, {"id": "SYM-0681", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh mudah lapar meski sudah makan banyak (polifagia) — berlangsung progresif / memberat", "tags": ["polifagia", "progresif"]}, {"id": "SYM-0682", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh berat badan turun drastis tanpa diet dalam 3 bulan terakhir — berlangsung progresif / memberat", "tags": ["penurunan berat badan", "progresif"]}, {"id": "SYM-0683", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemas, gemetar, dan keringat dingin — berlangsung progresif / memberat", "tags": ["lemas", "gemetar", "keringat dingin", "progresif"]}, {"id": "SYM-0684", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh luka di kaki tidak sembuh-sembuh sejak berminggu-minggu — berlangsung progresif / memberat", "tags": ["luka kaki", "ulkus diabetikum", "progresif"]}, {"id": "SYM-0685", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Kadar Glukosa Darah Sewaktu (GDS) tinggi >= 200 mg/dL — berlangsung progresif / memberat", "tags": ["gds tinggi", "hiperglikemia", "progresif"]}, {"id": "SYM-0686", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hiperglikemia berat (GDS > 300 mg/dL) disertai tanda dehidrasi — berlangsung progresif / memberat", "tags": ["hiperglikemia berat", "gds tinggi", "progresif"]}, {"id": "SYM-0687", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hipoglikemia (GDS < 70 mg/dL) disertai diaforesis dan tremor — berlangsung progresif / memberat", "tags": ["hipoglikemia", "keringat dingin", "progresif"]}, {"id": "SYM-0688", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tercium bau napas khas buah / aseton (ketosis) — berlangsung progresif / memberat", "tags": ["napas bau aseton", "progresif"]}, {"id": "SYM-0689", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tampak ulkus diabetikum pada plantar / dorsum pedis — berlangsung progresif / memberat", "tags": ["ulkus diabetikum", "ulkus", "luka kaki", "progresif"]}, {"id": "SYM-0690", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Penurunan sensasi protektif kaki pada uji monofilamen 10g — berlangsung progresif / memberat", "tags": ["neuropati", "kesemutan", "progresif"]}, {"id": "SYM-0691", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering buang air kecil dalam jumlah banyak (poliuria) — disertai kelemahan umum", "tags": ["poliuria", "lemas"]}, {"id": "SYM-0692", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering merasa sangat haus dan banyak minum (polidipsia) — disertai kelemahan umum", "tags": ["polidipsia", "haus", "lemas"]}, {"id": "SYM-0693", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh mudah lapar meski sudah makan banyak (polifagia) — disertai kelemahan umum", "tags": ["polifagia", "lemas"]}, {"id": "SYM-0694", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh berat badan turun drastis tanpa diet dalam 3 bulan terakhir — disertai kelemahan umum", "tags": ["penurunan berat badan", "lemas"]}, {"id": "SYM-0695", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemas, gemetar, dan keringat dingin — disertai kelemahan umum", "tags": ["lemas", "gemetar", "keringat dingin", "lemas"]}, {"id": "SYM-0696", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh luka di kaki tidak sembuh-sembuh sejak berminggu-minggu — disertai kelemahan umum", "tags": ["luka kaki", "ulkus diabetikum", "lemas"]}, {"id": "SYM-0697", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Kadar Glukosa Darah Sewaktu (GDS) tinggi >= 200 mg/dL — disertai kelemahan umum", "tags": ["gds tinggi", "hiperglikemia", "lemas"]}, {"id": "SYM-0698", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hiperglikemia berat (GDS > 300 mg/dL) disertai tanda dehidrasi — disertai kelemahan umum", "tags": ["hiperglikemia berat", "gds tinggi", "lemas"]}, {"id": "SYM-0699", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hipoglikemia (GDS < 70 mg/dL) disertai diaforesis dan tremor — disertai kelemahan umum", "tags": ["hipoglikemia", "keringat dingin", "lemas"]}, {"id": "SYM-0700", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tercium bau napas khas buah / aseton (ketosis) — disertai kelemahan umum", "tags": ["napas bau aseton", "lemas"]}, {"id": "SYM-0701", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tampak ulkus diabetikum pada plantar / dorsum pedis — disertai kelemahan umum", "tags": ["ulkus diabetikum", "ulkus", "luka kaki", "lemas"]}, {"id": "SYM-0702", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Penurunan sensasi protektif kaki pada uji monofilamen 10g — disertai kelemahan umum", "tags": ["neuropati", "kesemutan", "lemas"]}, {"id": "SYM-0703", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering buang air kecil dalam jumlah banyak (poliuria) — ditemukan saat pemeriksaan fisik awal", "tags": ["poliuria", "pemeriksaan fisik"]}, {"id": "SYM-0704", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering merasa sangat haus dan banyak minum (polidipsia) — ditemukan saat pemeriksaan fisik awal", "tags": ["polidipsia", "haus", "pemeriksaan fisik"]}, {"id": "SYM-0705", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh mudah lapar meski sudah makan banyak (polifagia) — ditemukan saat pemeriksaan fisik awal", "tags": ["polifagia", "pemeriksaan fisik"]}, {"id": "SYM-0706", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh berat badan turun drastis tanpa diet dalam 3 bulan terakhir — ditemukan saat pemeriksaan fisik awal", "tags": ["penurunan berat badan", "pemeriksaan fisik"]}, {"id": "SYM-0707", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemas, gemetar, dan keringat dingin — ditemukan saat pemeriksaan fisik awal", "tags": ["lemas", "gemetar", "keringat dingin", "pemeriksaan fisik"]}, {"id": "SYM-0708", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh luka di kaki tidak sembuh-sembuh sejak berminggu-minggu — ditemukan saat pemeriksaan fisik awal", "tags": ["luka kaki", "ulkus diabetikum", "pemeriksaan fisik"]}, {"id": "SYM-0709", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Kadar Glukosa Darah Sewaktu (GDS) tinggi >= 200 mg/dL — ditemukan saat pemeriksaan fisik awal", "tags": ["gds tinggi", "hiperglikemia", "pemeriksaan fisik"]}, {"id": "SYM-0710", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hiperglikemia berat (GDS > 300 mg/dL) disertai tanda dehidrasi — ditemukan saat pemeriksaan fisik awal", "tags": ["hiperglikemia berat", "gds tinggi", "pemeriksaan fisik"]}, {"id": "SYM-0711", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hipoglikemia (GDS < 70 mg/dL) disertai diaforesis dan tremor — ditemukan saat pemeriksaan fisik awal", "tags": ["hipoglikemia", "keringat dingin", "pemeriksaan fisik"]}, {"id": "SYM-0712", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tercium bau napas khas buah / aseton (ketosis) — ditemukan saat pemeriksaan fisik awal", "tags": ["napas bau aseton", "pemeriksaan fisik"]}, {"id": "SYM-0713", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tampak ulkus diabetikum pada plantar / dorsum pedis — ditemukan saat pemeriksaan fisik awal", "tags": ["ulkus diabetikum", "ulkus", "luka kaki", "pemeriksaan fisik"]}, {"id": "SYM-0714", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Penurunan sensasi protektif kaki pada uji monofilamen 10g — ditemukan saat pemeriksaan fisik awal", "tags": ["neuropati", "kesemutan", "pemeriksaan fisik"]}, {"id": "SYM-0715", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering buang air kecil dalam jumlah banyak (poliuria) — teramati berulang selama observasi", "tags": ["poliuria", "observasi"]}, {"id": "SYM-0716", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh sering merasa sangat haus dan banyak minum (polidipsia) — teramati berulang selama observasi", "tags": ["polidipsia", "haus", "observasi"]}, {"id": "SYM-0717", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh mudah lapar meski sudah makan banyak (polifagia) — teramati berulang selama observasi", "tags": ["polifagia", "observasi"]}, {"id": "SYM-0718", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh berat badan turun drastis tanpa diet dalam 3 bulan terakhir — teramati berulang selama observasi", "tags": ["penurunan berat badan", "observasi"]}, {"id": "SYM-0719", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemas, gemetar, dan keringat dingin — teramati berulang selama observasi", "tags": ["lemas", "gemetar", "keringat dingin", "observasi"]}, {"id": "SYM-0720", "system": "6. Sistem Endokrin & Metabolik", "type": "Subjektif (DS)", "text": "Mengeluh luka di kaki tidak sembuh-sembuh sejak berminggu-minggu — teramati berulang selama observasi", "tags": ["luka kaki", "ulkus diabetikum", "observasi"]}, {"id": "SYM-0721", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Kadar Glukosa Darah Sewaktu (GDS) tinggi >= 200 mg/dL — teramati berulang selama observasi", "tags": ["gds tinggi", "hiperglikemia", "observasi"]}, {"id": "SYM-0722", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hiperglikemia berat (GDS > 300 mg/dL) disertai tanda dehidrasi — teramati berulang selama observasi", "tags": ["hiperglikemia berat", "gds tinggi", "observasi"]}, {"id": "SYM-0723", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Hipoglikemia (GDS < 70 mg/dL) disertai diaforesis dan tremor — teramati berulang selama observasi", "tags": ["hipoglikemia", "keringat dingin", "observasi"]}, {"id": "SYM-0724", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tercium bau napas khas buah / aseton (ketosis) — teramati berulang selama observasi", "tags": ["napas bau aseton", "observasi"]}, {"id": "SYM-0725", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Tampak ulkus diabetikum pada plantar / dorsum pedis — teramati berulang selama observasi", "tags": ["ulkus diabetikum", "ulkus", "luka kaki", "observasi"]}, {"id": "SYM-0726", "system": "6. Sistem Endokrin & Metabolik", "type": "Objektif (DO)", "text": "Penurunan sensasi protektif kaki pada uji monofilamen 10g — teramati berulang selama observasi", "tags": ["neuropati", "kesemutan", "observasi"]}, {"id": "SYM-0727", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri berdenyut dan panas pada area luka", "tags": ["nyeri tekan luka", "luka"]}, {"id": "SYM-0728", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh gatal-gatal menyeluruh pada kulit (pruritus uremik/alergi)", "tags": ["pruritus"]}, {"id": "SYM-0729", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh luka pasca operasi basah dan mengeluarkan nanah", "tags": ["eksudat purulen", "pus"]}, {"id": "SYM-0730", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak luka terbuka / laserasi dengan kerusakan epidermis-dermis", "tags": ["luka terbuka", "robekan jaringan", "luka", "kerusakan jaringan"]}, {"id": "SYM-0731", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak ulkus kronis dengan dasar luka merah-kuning-hitam (RYB)", "tags": ["ulkus", "luka"]}, {"id": "SYM-0732", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak jaringan nekrotik hitam (eschar) atau slough kuning menempel", "tags": ["jaringan nekrotik", "slough"]}, {"id": "SYM-0733", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak eksudat purulen (pus) berbau khas dari dasar luka", "tags": ["eksudat purulen", "pus", "eksudat"]}, {"id": "SYM-0734", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak kemerahan (eritema) meluas > 2 cm di sekitar tepi luka", "tags": ["kemerahan sekitar luka", "eritema", "kemerahan"]}, {"id": "SYM-0735", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak pembengkakan lokal dan teraba hangat di sekitar luka", "tags": ["bengkak lokal"]}, {"id": "SYM-0736", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak bintik-bintik perdarahan bawah kulit (petekie) / purpura", "tags": ["petekie"]}, {"id": "SYM-0737", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak hematoma / memar kebiruan pada jaringan subkutan", "tags": ["hematoma"]}, {"id": "SYM-0738", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Turgor kulit kembali lambat (> 2 detik) saat dicubit", "tags": ["turgor kulit menurun"]}, {"id": "SYM-0739", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak kemerahan (flushing) dan teraba panas", "tags": ["kulit merah", "kulit terasa hangat"]}, {"id": "SYM-0740", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak pucat, kering, dan bersisik", "tags": ["pucat"]}, {"id": "SYM-0741", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri berdenyut dan panas pada area luka — onset akut (< 24 jam)", "tags": ["nyeri tekan luka", "luka", "onset akut"]}, {"id": "SYM-0742", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh gatal-gatal menyeluruh pada kulit (pruritus uremik/alergi) — onset akut (< 24 jam)", "tags": ["pruritus", "onset akut"]}, {"id": "SYM-0743", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh luka pasca operasi basah dan mengeluarkan nanah — onset akut (< 24 jam)", "tags": ["eksudat purulen", "pus", "onset akut"]}, {"id": "SYM-0744", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak luka terbuka / laserasi dengan kerusakan epidermis-dermis — onset akut (< 24 jam)", "tags": ["luka terbuka", "robekan jaringan", "luka", "kerusakan jaringan", "onset akut"]}, {"id": "SYM-0745", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak ulkus kronis dengan dasar luka merah-kuning-hitam (RYB) — onset akut (< 24 jam)", "tags": ["ulkus", "luka", "onset akut"]}, {"id": "SYM-0746", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak jaringan nekrotik hitam (eschar) atau slough kuning menempel — onset akut (< 24 jam)", "tags": ["jaringan nekrotik", "slough", "onset akut"]}, {"id": "SYM-0747", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak eksudat purulen (pus) berbau khas dari dasar luka — onset akut (< 24 jam)", "tags": ["eksudat purulen", "pus", "eksudat", "onset akut"]}, {"id": "SYM-0748", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak kemerahan (eritema) meluas > 2 cm di sekitar tepi luka — onset akut (< 24 jam)", "tags": ["kemerahan sekitar luka", "eritema", "kemerahan", "onset akut"]}, {"id": "SYM-0749", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak pembengkakan lokal dan teraba hangat di sekitar luka — onset akut (< 24 jam)", "tags": ["bengkak lokal", "onset akut"]}, {"id": "SYM-0750", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak bintik-bintik perdarahan bawah kulit (petekie) / purpura — onset akut (< 24 jam)", "tags": ["petekie", "onset akut"]}, {"id": "SYM-0751", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak hematoma / memar kebiruan pada jaringan subkutan — onset akut (< 24 jam)", "tags": ["hematoma", "onset akut"]}, {"id": "SYM-0752", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Turgor kulit kembali lambat (> 2 detik) saat dicubit — onset akut (< 24 jam)", "tags": ["turgor kulit menurun", "onset akut"]}, {"id": "SYM-0753", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak kemerahan (flushing) dan teraba panas — onset akut (< 24 jam)", "tags": ["kulit merah", "kulit terasa hangat", "onset akut"]}, {"id": "SYM-0754", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak pucat, kering, dan bersisik — onset akut (< 24 jam)", "tags": ["pucat", "onset akut"]}, {"id": "SYM-0755", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri berdenyut dan panas pada area luka — berlangsung progresif / memberat", "tags": ["nyeri tekan luka", "luka", "progresif"]}, {"id": "SYM-0756", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh gatal-gatal menyeluruh pada kulit (pruritus uremik/alergi) — berlangsung progresif / memberat", "tags": ["pruritus", "progresif"]}, {"id": "SYM-0757", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh luka pasca operasi basah dan mengeluarkan nanah — berlangsung progresif / memberat", "tags": ["eksudat purulen", "pus", "progresif"]}, {"id": "SYM-0758", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak luka terbuka / laserasi dengan kerusakan epidermis-dermis — berlangsung progresif / memberat", "tags": ["luka terbuka", "robekan jaringan", "luka", "kerusakan jaringan", "progresif"]}, {"id": "SYM-0759", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak ulkus kronis dengan dasar luka merah-kuning-hitam (RYB) — berlangsung progresif / memberat", "tags": ["ulkus", "luka", "progresif"]}, {"id": "SYM-0760", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak jaringan nekrotik hitam (eschar) atau slough kuning menempel — berlangsung progresif / memberat", "tags": ["jaringan nekrotik", "slough", "progresif"]}, {"id": "SYM-0761", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak eksudat purulen (pus) berbau khas dari dasar luka — berlangsung progresif / memberat", "tags": ["eksudat purulen", "pus", "eksudat", "progresif"]}, {"id": "SYM-0762", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak kemerahan (eritema) meluas > 2 cm di sekitar tepi luka — berlangsung progresif / memberat", "tags": ["kemerahan sekitar luka", "eritema", "kemerahan", "progresif"]}, {"id": "SYM-0763", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak pembengkakan lokal dan teraba hangat di sekitar luka — berlangsung progresif / memberat", "tags": ["bengkak lokal", "progresif"]}, {"id": "SYM-0764", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak bintik-bintik perdarahan bawah kulit (petekie) / purpura — berlangsung progresif / memberat", "tags": ["petekie", "progresif"]}, {"id": "SYM-0765", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak hematoma / memar kebiruan pada jaringan subkutan — berlangsung progresif / memberat", "tags": ["hematoma", "progresif"]}, {"id": "SYM-0766", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Turgor kulit kembali lambat (> 2 detik) saat dicubit — berlangsung progresif / memberat", "tags": ["turgor kulit menurun", "progresif"]}, {"id": "SYM-0767", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak kemerahan (flushing) dan teraba panas — berlangsung progresif / memberat", "tags": ["kulit merah", "kulit terasa hangat", "progresif"]}, {"id": "SYM-0768", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak pucat, kering, dan bersisik — berlangsung progresif / memberat", "tags": ["pucat", "progresif"]}, {"id": "SYM-0769", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri berdenyut dan panas pada area luka — disertai kelemahan umum", "tags": ["nyeri tekan luka", "luka", "lemas"]}, {"id": "SYM-0770", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh gatal-gatal menyeluruh pada kulit (pruritus uremik/alergi) — disertai kelemahan umum", "tags": ["pruritus", "lemas"]}, {"id": "SYM-0771", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh luka pasca operasi basah dan mengeluarkan nanah — disertai kelemahan umum", "tags": ["eksudat purulen", "pus", "lemas"]}, {"id": "SYM-0772", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak luka terbuka / laserasi dengan kerusakan epidermis-dermis — disertai kelemahan umum", "tags": ["luka terbuka", "robekan jaringan", "luka", "kerusakan jaringan", "lemas"]}, {"id": "SYM-0773", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak ulkus kronis dengan dasar luka merah-kuning-hitam (RYB) — disertai kelemahan umum", "tags": ["ulkus", "luka", "lemas"]}, {"id": "SYM-0774", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak jaringan nekrotik hitam (eschar) atau slough kuning menempel — disertai kelemahan umum", "tags": ["jaringan nekrotik", "slough", "lemas"]}, {"id": "SYM-0775", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak eksudat purulen (pus) berbau khas dari dasar luka — disertai kelemahan umum", "tags": ["eksudat purulen", "pus", "eksudat", "lemas"]}, {"id": "SYM-0776", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak kemerahan (eritema) meluas > 2 cm di sekitar tepi luka — disertai kelemahan umum", "tags": ["kemerahan sekitar luka", "eritema", "kemerahan", "lemas"]}, {"id": "SYM-0777", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak pembengkakan lokal dan teraba hangat di sekitar luka — disertai kelemahan umum", "tags": ["bengkak lokal", "lemas"]}, {"id": "SYM-0778", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak bintik-bintik perdarahan bawah kulit (petekie) / purpura — disertai kelemahan umum", "tags": ["petekie", "lemas"]}, {"id": "SYM-0779", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak hematoma / memar kebiruan pada jaringan subkutan — disertai kelemahan umum", "tags": ["hematoma", "lemas"]}, {"id": "SYM-0780", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Turgor kulit kembali lambat (> 2 detik) saat dicubit — disertai kelemahan umum", "tags": ["turgor kulit menurun", "lemas"]}, {"id": "SYM-0781", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak kemerahan (flushing) dan teraba panas — disertai kelemahan umum", "tags": ["kulit merah", "kulit terasa hangat", "lemas"]}, {"id": "SYM-0782", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak pucat, kering, dan bersisik — disertai kelemahan umum", "tags": ["pucat", "lemas"]}, {"id": "SYM-0783", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri berdenyut dan panas pada area luka — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri tekan luka", "luka", "pemeriksaan fisik"]}, {"id": "SYM-0784", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh gatal-gatal menyeluruh pada kulit (pruritus uremik/alergi) — ditemukan saat pemeriksaan fisik awal", "tags": ["pruritus", "pemeriksaan fisik"]}, {"id": "SYM-0785", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh luka pasca operasi basah dan mengeluarkan nanah — ditemukan saat pemeriksaan fisik awal", "tags": ["eksudat purulen", "pus", "pemeriksaan fisik"]}, {"id": "SYM-0786", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak luka terbuka / laserasi dengan kerusakan epidermis-dermis — ditemukan saat pemeriksaan fisik awal", "tags": ["luka terbuka", "robekan jaringan", "luka", "kerusakan jaringan", "pemeriksaan fisik"]}, {"id": "SYM-0787", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak ulkus kronis dengan dasar luka merah-kuning-hitam (RYB) — ditemukan saat pemeriksaan fisik awal", "tags": ["ulkus", "luka", "pemeriksaan fisik"]}, {"id": "SYM-0788", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak jaringan nekrotik hitam (eschar) atau slough kuning menempel — ditemukan saat pemeriksaan fisik awal", "tags": ["jaringan nekrotik", "slough", "pemeriksaan fisik"]}, {"id": "SYM-0789", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak eksudat purulen (pus) berbau khas dari dasar luka — ditemukan saat pemeriksaan fisik awal", "tags": ["eksudat purulen", "pus", "eksudat", "pemeriksaan fisik"]}, {"id": "SYM-0790", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak kemerahan (eritema) meluas > 2 cm di sekitar tepi luka — ditemukan saat pemeriksaan fisik awal", "tags": ["kemerahan sekitar luka", "eritema", "kemerahan", "pemeriksaan fisik"]}, {"id": "SYM-0791", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak pembengkakan lokal dan teraba hangat di sekitar luka — ditemukan saat pemeriksaan fisik awal", "tags": ["bengkak lokal", "pemeriksaan fisik"]}, {"id": "SYM-0792", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak bintik-bintik perdarahan bawah kulit (petekie) / purpura — ditemukan saat pemeriksaan fisik awal", "tags": ["petekie", "pemeriksaan fisik"]}, {"id": "SYM-0793", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak hematoma / memar kebiruan pada jaringan subkutan — ditemukan saat pemeriksaan fisik awal", "tags": ["hematoma", "pemeriksaan fisik"]}, {"id": "SYM-0794", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Turgor kulit kembali lambat (> 2 detik) saat dicubit — ditemukan saat pemeriksaan fisik awal", "tags": ["turgor kulit menurun", "pemeriksaan fisik"]}, {"id": "SYM-0795", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak kemerahan (flushing) dan teraba panas — ditemukan saat pemeriksaan fisik awal", "tags": ["kulit merah", "kulit terasa hangat", "pemeriksaan fisik"]}, {"id": "SYM-0796", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak pucat, kering, dan bersisik — ditemukan saat pemeriksaan fisik awal", "tags": ["pucat", "pemeriksaan fisik"]}, {"id": "SYM-0797", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh nyeri berdenyut dan panas pada area luka — teramati berulang selama observasi", "tags": ["nyeri tekan luka", "luka", "observasi"]}, {"id": "SYM-0798", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh gatal-gatal menyeluruh pada kulit (pruritus uremik/alergi) — teramati berulang selama observasi", "tags": ["pruritus", "observasi"]}, {"id": "SYM-0799", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Subjektif (DS)", "text": "Mengeluh luka pasca operasi basah dan mengeluarkan nanah — teramati berulang selama observasi", "tags": ["eksudat purulen", "pus", "observasi"]}, {"id": "SYM-0800", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak luka terbuka / laserasi dengan kerusakan epidermis-dermis — teramati berulang selama observasi", "tags": ["luka terbuka", "robekan jaringan", "luka", "kerusakan jaringan", "observasi"]}, {"id": "SYM-0801", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak ulkus kronis dengan dasar luka merah-kuning-hitam (RYB) — teramati berulang selama observasi", "tags": ["ulkus", "luka", "observasi"]}, {"id": "SYM-0802", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak jaringan nekrotik hitam (eschar) atau slough kuning menempel — teramati berulang selama observasi", "tags": ["jaringan nekrotik", "slough", "observasi"]}, {"id": "SYM-0803", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak eksudat purulen (pus) berbau khas dari dasar luka — teramati berulang selama observasi", "tags": ["eksudat purulen", "pus", "eksudat", "observasi"]}, {"id": "SYM-0804", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak kemerahan (eritema) meluas > 2 cm di sekitar tepi luka — teramati berulang selama observasi", "tags": ["kemerahan sekitar luka", "eritema", "kemerahan", "observasi"]}, {"id": "SYM-0805", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak pembengkakan lokal dan teraba hangat di sekitar luka — teramati berulang selama observasi", "tags": ["bengkak lokal", "observasi"]}, {"id": "SYM-0806", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak bintik-bintik perdarahan bawah kulit (petekie) / purpura — teramati berulang selama observasi", "tags": ["petekie", "observasi"]}, {"id": "SYM-0807", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Tampak hematoma / memar kebiruan pada jaringan subkutan — teramati berulang selama observasi", "tags": ["hematoma", "observasi"]}, {"id": "SYM-0808", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Turgor kulit kembali lambat (> 2 detik) saat dicubit — teramati berulang selama observasi", "tags": ["turgor kulit menurun", "observasi"]}, {"id": "SYM-0809", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak kemerahan (flushing) dan teraba panas — teramati berulang selama observasi", "tags": ["kulit merah", "kulit terasa hangat", "observasi"]}, {"id": "SYM-0810", "system": "7. Sistem Integumen, Luka & Jaringan", "type": "Objektif (DO)", "text": "Kulit tampak pucat, kering, dan bersisik — teramati berulang selama observasi", "tags": ["pucat", "observasi"]}, {"id": "SYM-0811", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri otot dan sendi menyeluruh (myalgia / arthralgia)", "tags": ["nyeri otot sendi", "nyeri"]}, {"id": "SYM-0812", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh sulit menggerakkan anggota gerak kanan atau kiri", "tags": ["sulit menggerakkan", "kelemahan ekstremitas"]}, {"id": "SYM-0813", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri bertambah hebat saat sendi/ekstremitas digerakkan", "tags": ["nyeri saat bergerak"]}, {"id": "SYM-0814", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh kaku pada persendian di pagi hari atau setelah tirah baring", "tags": ["kekuatan otot menurun"]}, {"id": "SYM-0815", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Riwayat jatuh dalam 3 bulan terakhir", "tags": ["riwayat jatuh"]}, {"id": "SYM-0816", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Penurunan kekuatan otot (skala 0 - 3 dari 5)", "tags": ["kekuatan otot menurun", "kelemahan otot"]}, {"id": "SYM-0817", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Keterbatasan rentang gerak sendi (Range of Motion / ROM terbatas)", "tags": ["rentang gerak menurun", "rom terbatas"]}, {"id": "SYM-0818", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak ketergantungan bantuan alat atau orang lain untuk berpindah", "tags": ["sulit menggerakkan"]}, {"id": "SYM-0819", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak kram atau spasme otot betis/ekstremitas", "tags": ["kram otot"]}, {"id": "SYM-0820", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri otot dan sendi menyeluruh (myalgia / arthralgia) — onset akut (< 24 jam)", "tags": ["nyeri otot sendi", "nyeri", "onset akut"]}, {"id": "SYM-0821", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh sulit menggerakkan anggota gerak kanan atau kiri — onset akut (< 24 jam)", "tags": ["sulit menggerakkan", "kelemahan ekstremitas", "onset akut"]}, {"id": "SYM-0822", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri bertambah hebat saat sendi/ekstremitas digerakkan — onset akut (< 24 jam)", "tags": ["nyeri saat bergerak", "onset akut"]}, {"id": "SYM-0823", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh kaku pada persendian di pagi hari atau setelah tirah baring — onset akut (< 24 jam)", "tags": ["kekuatan otot menurun", "onset akut"]}, {"id": "SYM-0824", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Riwayat jatuh dalam 3 bulan terakhir — onset akut (< 24 jam)", "tags": ["riwayat jatuh", "onset akut"]}, {"id": "SYM-0825", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Penurunan kekuatan otot (skala 0 - 3 dari 5) — onset akut (< 24 jam)", "tags": ["kekuatan otot menurun", "kelemahan otot", "onset akut"]}, {"id": "SYM-0826", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Keterbatasan rentang gerak sendi (Range of Motion / ROM terbatas) — onset akut (< 24 jam)", "tags": ["rentang gerak menurun", "rom terbatas", "onset akut"]}, {"id": "SYM-0827", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak ketergantungan bantuan alat atau orang lain untuk berpindah — onset akut (< 24 jam)", "tags": ["sulit menggerakkan", "onset akut"]}, {"id": "SYM-0828", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak kram atau spasme otot betis/ekstremitas — onset akut (< 24 jam)", "tags": ["kram otot", "onset akut"]}, {"id": "SYM-0829", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri otot dan sendi menyeluruh (myalgia / arthralgia) — berlangsung progresif / memberat", "tags": ["nyeri otot sendi", "nyeri", "progresif"]}, {"id": "SYM-0830", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh sulit menggerakkan anggota gerak kanan atau kiri — berlangsung progresif / memberat", "tags": ["sulit menggerakkan", "kelemahan ekstremitas", "progresif"]}, {"id": "SYM-0831", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri bertambah hebat saat sendi/ekstremitas digerakkan — berlangsung progresif / memberat", "tags": ["nyeri saat bergerak", "progresif"]}, {"id": "SYM-0832", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh kaku pada persendian di pagi hari atau setelah tirah baring — berlangsung progresif / memberat", "tags": ["kekuatan otot menurun", "progresif"]}, {"id": "SYM-0833", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Riwayat jatuh dalam 3 bulan terakhir — berlangsung progresif / memberat", "tags": ["riwayat jatuh", "progresif"]}, {"id": "SYM-0834", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Penurunan kekuatan otot (skala 0 - 3 dari 5) — berlangsung progresif / memberat", "tags": ["kekuatan otot menurun", "kelemahan otot", "progresif"]}, {"id": "SYM-0835", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Keterbatasan rentang gerak sendi (Range of Motion / ROM terbatas) — berlangsung progresif / memberat", "tags": ["rentang gerak menurun", "rom terbatas", "progresif"]}, {"id": "SYM-0836", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak ketergantungan bantuan alat atau orang lain untuk berpindah — berlangsung progresif / memberat", "tags": ["sulit menggerakkan", "progresif"]}, {"id": "SYM-0837", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak kram atau spasme otot betis/ekstremitas — berlangsung progresif / memberat", "tags": ["kram otot", "progresif"]}, {"id": "SYM-0838", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri otot dan sendi menyeluruh (myalgia / arthralgia) — disertai kelemahan umum", "tags": ["nyeri otot sendi", "nyeri", "lemas"]}, {"id": "SYM-0839", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh sulit menggerakkan anggota gerak kanan atau kiri — disertai kelemahan umum", "tags": ["sulit menggerakkan", "kelemahan ekstremitas", "lemas"]}, {"id": "SYM-0840", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri bertambah hebat saat sendi/ekstremitas digerakkan — disertai kelemahan umum", "tags": ["nyeri saat bergerak", "lemas"]}, {"id": "SYM-0841", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh kaku pada persendian di pagi hari atau setelah tirah baring — disertai kelemahan umum", "tags": ["kekuatan otot menurun", "lemas"]}, {"id": "SYM-0842", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Riwayat jatuh dalam 3 bulan terakhir — disertai kelemahan umum", "tags": ["riwayat jatuh", "lemas"]}, {"id": "SYM-0843", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Penurunan kekuatan otot (skala 0 - 3 dari 5) — disertai kelemahan umum", "tags": ["kekuatan otot menurun", "kelemahan otot", "lemas"]}, {"id": "SYM-0844", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Keterbatasan rentang gerak sendi (Range of Motion / ROM terbatas) — disertai kelemahan umum", "tags": ["rentang gerak menurun", "rom terbatas", "lemas"]}, {"id": "SYM-0845", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak ketergantungan bantuan alat atau orang lain untuk berpindah — disertai kelemahan umum", "tags": ["sulit menggerakkan", "lemas"]}, {"id": "SYM-0846", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak kram atau spasme otot betis/ekstremitas — disertai kelemahan umum", "tags": ["kram otot", "lemas"]}, {"id": "SYM-0847", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri otot dan sendi menyeluruh (myalgia / arthralgia) — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri otot sendi", "nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0848", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh sulit menggerakkan anggota gerak kanan atau kiri — ditemukan saat pemeriksaan fisik awal", "tags": ["sulit menggerakkan", "kelemahan ekstremitas", "pemeriksaan fisik"]}, {"id": "SYM-0849", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri bertambah hebat saat sendi/ekstremitas digerakkan — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri saat bergerak", "pemeriksaan fisik"]}, {"id": "SYM-0850", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh kaku pada persendian di pagi hari atau setelah tirah baring — ditemukan saat pemeriksaan fisik awal", "tags": ["kekuatan otot menurun", "pemeriksaan fisik"]}, {"id": "SYM-0851", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Riwayat jatuh dalam 3 bulan terakhir — ditemukan saat pemeriksaan fisik awal", "tags": ["riwayat jatuh", "pemeriksaan fisik"]}, {"id": "SYM-0852", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Penurunan kekuatan otot (skala 0 - 3 dari 5) — ditemukan saat pemeriksaan fisik awal", "tags": ["kekuatan otot menurun", "kelemahan otot", "pemeriksaan fisik"]}, {"id": "SYM-0853", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Keterbatasan rentang gerak sendi (Range of Motion / ROM terbatas) — ditemukan saat pemeriksaan fisik awal", "tags": ["rentang gerak menurun", "rom terbatas", "pemeriksaan fisik"]}, {"id": "SYM-0854", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak ketergantungan bantuan alat atau orang lain untuk berpindah — ditemukan saat pemeriksaan fisik awal", "tags": ["sulit menggerakkan", "pemeriksaan fisik"]}, {"id": "SYM-0855", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak kram atau spasme otot betis/ekstremitas — ditemukan saat pemeriksaan fisik awal", "tags": ["kram otot", "pemeriksaan fisik"]}, {"id": "SYM-0856", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri otot dan sendi menyeluruh (myalgia / arthralgia) — teramati berulang selama observasi", "tags": ["nyeri otot sendi", "nyeri", "observasi"]}, {"id": "SYM-0857", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh sulit menggerakkan anggota gerak kanan atau kiri — teramati berulang selama observasi", "tags": ["sulit menggerakkan", "kelemahan ekstremitas", "observasi"]}, {"id": "SYM-0858", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh nyeri bertambah hebat saat sendi/ekstremitas digerakkan — teramati berulang selama observasi", "tags": ["nyeri saat bergerak", "observasi"]}, {"id": "SYM-0859", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Mengeluh kaku pada persendian di pagi hari atau setelah tirah baring — teramati berulang selama observasi", "tags": ["kekuatan otot menurun", "observasi"]}, {"id": "SYM-0860", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Subjektif (DS)", "text": "Riwayat jatuh dalam 3 bulan terakhir — teramati berulang selama observasi", "tags": ["riwayat jatuh", "observasi"]}, {"id": "SYM-0861", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Penurunan kekuatan otot (skala 0 - 3 dari 5) — teramati berulang selama observasi", "tags": ["kekuatan otot menurun", "kelemahan otot", "observasi"]}, {"id": "SYM-0862", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Keterbatasan rentang gerak sendi (Range of Motion / ROM terbatas) — teramati berulang selama observasi", "tags": ["rentang gerak menurun", "rom terbatas", "observasi"]}, {"id": "SYM-0863", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak ketergantungan bantuan alat atau orang lain untuk berpindah — teramati berulang selama observasi", "tags": ["sulit menggerakkan", "observasi"]}, {"id": "SYM-0864", "system": "8. Sistem Muskuloskeletal & Mobilitas", "type": "Objektif (DO)", "text": "Tampak kram atau spasme otot betis/ekstremitas — teramati berulang selama observasi", "tags": ["kram otot", "observasi"]}, {"id": "SYM-0865", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemah, lesu, dan tidak bertenaga", "tags": ["lemas", "lesu", "merasa kurang tenaga"]}, {"id": "SYM-0866", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mimisan spontan (epistaksis) atau gusi berdarah saat sikat gigi", "tags": ["epistaksis", "gusi berdarah"]}, {"id": "SYM-0867", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mudah memar tanpa benturan keras", "tags": ["perdarahan"]}, {"id": "SYM-0868", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Konjungtiva palpebra inferior tampak pucat (anemis)", "tags": ["konjungtiva anemis", "pucat"]}, {"id": "SYM-0869", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Telapak tangan dan dasar kuku tampak pucat", "tags": ["pucat", "konjungtiva anemis"]}, {"id": "SYM-0870", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Perdarahan aktif dari mukosa hidung, gusi, atau lokasi pungsi vena", "tags": ["epistaksis", "gusi berdarah", "perdarahan"]}, {"id": "SYM-0871", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Teraba pembesaran kelenjar getah bening (limfadenopati) servikal/aksila", "tags": ["limfadenopati"]}, {"id": "SYM-0872", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Tampak kelenjar limfe membengkak dan nyeri tekan", "tags": ["limfadenopati"]}, {"id": "SYM-0873", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemah, lesu, dan tidak bertenaga — onset akut (< 24 jam)", "tags": ["lemas", "lesu", "merasa kurang tenaga", "onset akut"]}, {"id": "SYM-0874", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mimisan spontan (epistaksis) atau gusi berdarah saat sikat gigi — onset akut (< 24 jam)", "tags": ["epistaksis", "gusi berdarah", "onset akut"]}, {"id": "SYM-0875", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mudah memar tanpa benturan keras — onset akut (< 24 jam)", "tags": ["perdarahan", "onset akut"]}, {"id": "SYM-0876", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Konjungtiva palpebra inferior tampak pucat (anemis) — onset akut (< 24 jam)", "tags": ["konjungtiva anemis", "pucat", "onset akut"]}, {"id": "SYM-0877", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Telapak tangan dan dasar kuku tampak pucat — onset akut (< 24 jam)", "tags": ["pucat", "konjungtiva anemis", "onset akut"]}, {"id": "SYM-0878", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Perdarahan aktif dari mukosa hidung, gusi, atau lokasi pungsi vena — onset akut (< 24 jam)", "tags": ["epistaksis", "gusi berdarah", "perdarahan", "onset akut"]}, {"id": "SYM-0879", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Teraba pembesaran kelenjar getah bening (limfadenopati) servikal/aksila — onset akut (< 24 jam)", "tags": ["limfadenopati", "onset akut"]}, {"id": "SYM-0880", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Tampak kelenjar limfe membengkak dan nyeri tekan — onset akut (< 24 jam)", "tags": ["limfadenopati", "onset akut"]}, {"id": "SYM-0881", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemah, lesu, dan tidak bertenaga — berlangsung progresif / memberat", "tags": ["lemas", "lesu", "merasa kurang tenaga", "progresif"]}, {"id": "SYM-0882", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mimisan spontan (epistaksis) atau gusi berdarah saat sikat gigi — berlangsung progresif / memberat", "tags": ["epistaksis", "gusi berdarah", "progresif"]}, {"id": "SYM-0883", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mudah memar tanpa benturan keras — berlangsung progresif / memberat", "tags": ["perdarahan", "progresif"]}, {"id": "SYM-0884", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Konjungtiva palpebra inferior tampak pucat (anemis) — berlangsung progresif / memberat", "tags": ["konjungtiva anemis", "pucat", "progresif"]}, {"id": "SYM-0885", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Telapak tangan dan dasar kuku tampak pucat — berlangsung progresif / memberat", "tags": ["pucat", "konjungtiva anemis", "progresif"]}, {"id": "SYM-0886", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Perdarahan aktif dari mukosa hidung, gusi, atau lokasi pungsi vena — berlangsung progresif / memberat", "tags": ["epistaksis", "gusi berdarah", "perdarahan", "progresif"]}, {"id": "SYM-0887", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Teraba pembesaran kelenjar getah bening (limfadenopati) servikal/aksila — berlangsung progresif / memberat", "tags": ["limfadenopati", "progresif"]}, {"id": "SYM-0888", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Tampak kelenjar limfe membengkak dan nyeri tekan — berlangsung progresif / memberat", "tags": ["limfadenopati", "progresif"]}, {"id": "SYM-0889", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemah, lesu, dan tidak bertenaga — disertai kelemahan umum", "tags": ["lemas", "lesu", "merasa kurang tenaga", "lemas"]}, {"id": "SYM-0890", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mimisan spontan (epistaksis) atau gusi berdarah saat sikat gigi — disertai kelemahan umum", "tags": ["epistaksis", "gusi berdarah", "lemas"]}, {"id": "SYM-0891", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mudah memar tanpa benturan keras — disertai kelemahan umum", "tags": ["perdarahan", "lemas"]}, {"id": "SYM-0892", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Konjungtiva palpebra inferior tampak pucat (anemis) — disertai kelemahan umum", "tags": ["konjungtiva anemis", "pucat", "lemas"]}, {"id": "SYM-0893", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Telapak tangan dan dasar kuku tampak pucat — disertai kelemahan umum", "tags": ["pucat", "konjungtiva anemis", "lemas"]}, {"id": "SYM-0894", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Perdarahan aktif dari mukosa hidung, gusi, atau lokasi pungsi vena — disertai kelemahan umum", "tags": ["epistaksis", "gusi berdarah", "perdarahan", "lemas"]}, {"id": "SYM-0895", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Teraba pembesaran kelenjar getah bening (limfadenopati) servikal/aksila — disertai kelemahan umum", "tags": ["limfadenopati", "lemas"]}, {"id": "SYM-0896", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Tampak kelenjar limfe membengkak dan nyeri tekan — disertai kelemahan umum", "tags": ["limfadenopati", "lemas"]}, {"id": "SYM-0897", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemah, lesu, dan tidak bertenaga — ditemukan saat pemeriksaan fisik awal", "tags": ["lemas", "lesu", "merasa kurang tenaga", "pemeriksaan fisik"]}, {"id": "SYM-0898", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mimisan spontan (epistaksis) atau gusi berdarah saat sikat gigi — ditemukan saat pemeriksaan fisik awal", "tags": ["epistaksis", "gusi berdarah", "pemeriksaan fisik"]}, {"id": "SYM-0899", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mudah memar tanpa benturan keras — ditemukan saat pemeriksaan fisik awal", "tags": ["perdarahan", "pemeriksaan fisik"]}, {"id": "SYM-0900", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Konjungtiva palpebra inferior tampak pucat (anemis) — ditemukan saat pemeriksaan fisik awal", "tags": ["konjungtiva anemis", "pucat", "pemeriksaan fisik"]}, {"id": "SYM-0901", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Telapak tangan dan dasar kuku tampak pucat — ditemukan saat pemeriksaan fisik awal", "tags": ["pucat", "konjungtiva anemis", "pemeriksaan fisik"]}, {"id": "SYM-0902", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Perdarahan aktif dari mukosa hidung, gusi, atau lokasi pungsi vena — ditemukan saat pemeriksaan fisik awal", "tags": ["epistaksis", "gusi berdarah", "perdarahan", "pemeriksaan fisik"]}, {"id": "SYM-0903", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Teraba pembesaran kelenjar getah bening (limfadenopati) servikal/aksila — ditemukan saat pemeriksaan fisik awal", "tags": ["limfadenopati", "pemeriksaan fisik"]}, {"id": "SYM-0904", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Tampak kelenjar limfe membengkak dan nyeri tekan — ditemukan saat pemeriksaan fisik awal", "tags": ["limfadenopati", "pemeriksaan fisik"]}, {"id": "SYM-0905", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh badan terasa sangat lemah, lesu, dan tidak bertenaga — teramati berulang selama observasi", "tags": ["lemas", "lesu", "merasa kurang tenaga", "observasi"]}, {"id": "SYM-0906", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mimisan spontan (epistaksis) atau gusi berdarah saat sikat gigi — teramati berulang selama observasi", "tags": ["epistaksis", "gusi berdarah", "observasi"]}, {"id": "SYM-0907", "system": "9. Sistem Hematologi & Imunologi", "type": "Subjektif (DS)", "text": "Mengeluh mudah memar tanpa benturan keras — teramati berulang selama observasi", "tags": ["perdarahan", "observasi"]}, {"id": "SYM-0908", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Konjungtiva palpebra inferior tampak pucat (anemis) — teramati berulang selama observasi", "tags": ["konjungtiva anemis", "pucat", "observasi"]}, {"id": "SYM-0909", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Telapak tangan dan dasar kuku tampak pucat — teramati berulang selama observasi", "tags": ["pucat", "konjungtiva anemis", "observasi"]}, {"id": "SYM-0910", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Perdarahan aktif dari mukosa hidung, gusi, atau lokasi pungsi vena — teramati berulang selama observasi", "tags": ["epistaksis", "gusi berdarah", "perdarahan", "observasi"]}, {"id": "SYM-0911", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Teraba pembesaran kelenjar getah bening (limfadenopati) servikal/aksila — teramati berulang selama observasi", "tags": ["limfadenopati", "observasi"]}, {"id": "SYM-0912", "system": "9. Sistem Hematologi & Imunologi", "type": "Objektif (DO)", "text": "Tampak kelenjar limfe membengkak dan nyeri tekan — teramati berulang selama observasi", "tags": ["limfadenopati", "observasi"]}, {"id": "SYM-0913", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala ringan (NRS 1 - 3)", "tags": ["nyeri", "skala nyeri"]}, {"id": "SYM-0914", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala sedang (NRS 4 - 6)", "tags": ["nyeri", "skala nyeri"]}, {"id": "SYM-0915", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala berat tidak tertahankan (NRS 7 - 10)", "tags": ["nyeri", "skala nyeri"]}, {"id": "SYM-0916", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri kronis berlangsung > 3 bulan", "tags": ["nyeri lebih 3 bulan", "nyeri kronis"]}, {"id": "SYM-0917", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri di belakang bola mata (nyeri retroorbital)", "tags": ["nyeri retroorbital", "nyeri"]}, {"id": "SYM-0918", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh sulit memulai tidur atau sering terbangun di malam hari", "tags": ["sulit tidur", "insomnia", "sering terjaga"]}, {"id": "SYM-0919", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh tidak puas tidur dan merasa lelah saat bangun", "tags": ["tidak puas tidur", "istirahat tidak cukup"]}, {"id": "SYM-0920", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Ekspresi wajah tampak meringis menahan nyeri", "tags": ["meringis"]}, {"id": "SYM-0921", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Bersikap protektif (memegangi area yang nyeri / menghindari posisi tertentu)", "tags": ["bersikap protektif"]}, {"id": "SYM-0922", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak gelisah, mondar-mandir, atau sulit diam", "tags": ["gelisah"]}, {"id": "SYM-0923", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Diaforesis dan dilatasi pupil akibat respons nyeri simpatis", "tags": ["diaforesis", "meringis"]}, {"id": "SYM-0924", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak lingkaran hitam di bawah mata dan sering menguap", "tags": ["lingkaran hitam mata", "mengantuk"]}, {"id": "SYM-0925", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala ringan (NRS 1 - 3) — onset akut (< 24 jam)", "tags": ["nyeri", "skala nyeri", "onset akut"]}, {"id": "SYM-0926", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala sedang (NRS 4 - 6) — onset akut (< 24 jam)", "tags": ["nyeri", "skala nyeri", "onset akut"]}, {"id": "SYM-0927", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala berat tidak tertahankan (NRS 7 - 10) — onset akut (< 24 jam)", "tags": ["nyeri", "skala nyeri", "onset akut"]}, {"id": "SYM-0928", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri kronis berlangsung > 3 bulan — onset akut (< 24 jam)", "tags": ["nyeri lebih 3 bulan", "nyeri kronis", "onset akut"]}, {"id": "SYM-0929", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri di belakang bola mata (nyeri retroorbital) — onset akut (< 24 jam)", "tags": ["nyeri retroorbital", "nyeri", "onset akut"]}, {"id": "SYM-0930", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh sulit memulai tidur atau sering terbangun di malam hari — onset akut (< 24 jam)", "tags": ["sulit tidur", "insomnia", "sering terjaga", "onset akut"]}, {"id": "SYM-0931", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh tidak puas tidur dan merasa lelah saat bangun — onset akut (< 24 jam)", "tags": ["tidak puas tidur", "istirahat tidak cukup", "onset akut"]}, {"id": "SYM-0932", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Ekspresi wajah tampak meringis menahan nyeri — onset akut (< 24 jam)", "tags": ["meringis", "onset akut"]}, {"id": "SYM-0933", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Bersikap protektif (memegangi area yang nyeri / menghindari posisi tertentu) — onset akut (< 24 jam)", "tags": ["bersikap protektif", "onset akut"]}, {"id": "SYM-0934", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak gelisah, mondar-mandir, atau sulit diam — onset akut (< 24 jam)", "tags": ["gelisah", "onset akut"]}, {"id": "SYM-0935", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Diaforesis dan dilatasi pupil akibat respons nyeri simpatis — onset akut (< 24 jam)", "tags": ["diaforesis", "meringis", "onset akut"]}, {"id": "SYM-0936", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak lingkaran hitam di bawah mata dan sering menguap — onset akut (< 24 jam)", "tags": ["lingkaran hitam mata", "mengantuk", "onset akut"]}, {"id": "SYM-0937", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala ringan (NRS 1 - 3) — berlangsung progresif / memberat", "tags": ["nyeri", "skala nyeri", "progresif"]}, {"id": "SYM-0938", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala sedang (NRS 4 - 6) — berlangsung progresif / memberat", "tags": ["nyeri", "skala nyeri", "progresif"]}, {"id": "SYM-0939", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala berat tidak tertahankan (NRS 7 - 10) — berlangsung progresif / memberat", "tags": ["nyeri", "skala nyeri", "progresif"]}, {"id": "SYM-0940", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri kronis berlangsung > 3 bulan — berlangsung progresif / memberat", "tags": ["nyeri lebih 3 bulan", "nyeri kronis", "progresif"]}, {"id": "SYM-0941", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri di belakang bola mata (nyeri retroorbital) — berlangsung progresif / memberat", "tags": ["nyeri retroorbital", "nyeri", "progresif"]}, {"id": "SYM-0942", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh sulit memulai tidur atau sering terbangun di malam hari — berlangsung progresif / memberat", "tags": ["sulit tidur", "insomnia", "sering terjaga", "progresif"]}, {"id": "SYM-0943", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh tidak puas tidur dan merasa lelah saat bangun — berlangsung progresif / memberat", "tags": ["tidak puas tidur", "istirahat tidak cukup", "progresif"]}, {"id": "SYM-0944", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Ekspresi wajah tampak meringis menahan nyeri — berlangsung progresif / memberat", "tags": ["meringis", "progresif"]}, {"id": "SYM-0945", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Bersikap protektif (memegangi area yang nyeri / menghindari posisi tertentu) — berlangsung progresif / memberat", "tags": ["bersikap protektif", "progresif"]}, {"id": "SYM-0946", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak gelisah, mondar-mandir, atau sulit diam — berlangsung progresif / memberat", "tags": ["gelisah", "progresif"]}, {"id": "SYM-0947", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Diaforesis dan dilatasi pupil akibat respons nyeri simpatis — berlangsung progresif / memberat", "tags": ["diaforesis", "meringis", "progresif"]}, {"id": "SYM-0948", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak lingkaran hitam di bawah mata dan sering menguap — berlangsung progresif / memberat", "tags": ["lingkaran hitam mata", "mengantuk", "progresif"]}, {"id": "SYM-0949", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala ringan (NRS 1 - 3) — disertai kelemahan umum", "tags": ["nyeri", "skala nyeri", "lemas"]}, {"id": "SYM-0950", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala sedang (NRS 4 - 6) — disertai kelemahan umum", "tags": ["nyeri", "skala nyeri", "lemas"]}, {"id": "SYM-0951", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala berat tidak tertahankan (NRS 7 - 10) — disertai kelemahan umum", "tags": ["nyeri", "skala nyeri", "lemas"]}, {"id": "SYM-0952", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri kronis berlangsung > 3 bulan — disertai kelemahan umum", "tags": ["nyeri lebih 3 bulan", "nyeri kronis", "lemas"]}, {"id": "SYM-0953", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri di belakang bola mata (nyeri retroorbital) — disertai kelemahan umum", "tags": ["nyeri retroorbital", "nyeri", "lemas"]}, {"id": "SYM-0954", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh sulit memulai tidur atau sering terbangun di malam hari — disertai kelemahan umum", "tags": ["sulit tidur", "insomnia", "sering terjaga", "lemas"]}, {"id": "SYM-0955", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh tidak puas tidur dan merasa lelah saat bangun — disertai kelemahan umum", "tags": ["tidak puas tidur", "istirahat tidak cukup", "lemas"]}, {"id": "SYM-0956", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Ekspresi wajah tampak meringis menahan nyeri — disertai kelemahan umum", "tags": ["meringis", "lemas"]}, {"id": "SYM-0957", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Bersikap protektif (memegangi area yang nyeri / menghindari posisi tertentu) — disertai kelemahan umum", "tags": ["bersikap protektif", "lemas"]}, {"id": "SYM-0958", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak gelisah, mondar-mandir, atau sulit diam — disertai kelemahan umum", "tags": ["gelisah", "lemas"]}, {"id": "SYM-0959", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Diaforesis dan dilatasi pupil akibat respons nyeri simpatis — disertai kelemahan umum", "tags": ["diaforesis", "meringis", "lemas"]}, {"id": "SYM-0960", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak lingkaran hitam di bawah mata dan sering menguap — disertai kelemahan umum", "tags": ["lingkaran hitam mata", "mengantuk", "lemas"]}, {"id": "SYM-0961", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala ringan (NRS 1 - 3) — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri", "skala nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0962", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala sedang (NRS 4 - 6) — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri", "skala nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0963", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala berat tidak tertahankan (NRS 7 - 10) — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri", "skala nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0964", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri kronis berlangsung > 3 bulan — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri lebih 3 bulan", "nyeri kronis", "pemeriksaan fisik"]}, {"id": "SYM-0965", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri di belakang bola mata (nyeri retroorbital) — ditemukan saat pemeriksaan fisik awal", "tags": ["nyeri retroorbital", "nyeri", "pemeriksaan fisik"]}, {"id": "SYM-0966", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh sulit memulai tidur atau sering terbangun di malam hari — ditemukan saat pemeriksaan fisik awal", "tags": ["sulit tidur", "insomnia", "sering terjaga", "pemeriksaan fisik"]}, {"id": "SYM-0967", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh tidak puas tidur dan merasa lelah saat bangun — ditemukan saat pemeriksaan fisik awal", "tags": ["tidak puas tidur", "istirahat tidak cukup", "pemeriksaan fisik"]}, {"id": "SYM-0968", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Ekspresi wajah tampak meringis menahan nyeri — ditemukan saat pemeriksaan fisik awal", "tags": ["meringis", "pemeriksaan fisik"]}, {"id": "SYM-0969", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Bersikap protektif (memegangi area yang nyeri / menghindari posisi tertentu) — ditemukan saat pemeriksaan fisik awal", "tags": ["bersikap protektif", "pemeriksaan fisik"]}, {"id": "SYM-0970", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak gelisah, mondar-mandir, atau sulit diam — ditemukan saat pemeriksaan fisik awal", "tags": ["gelisah", "pemeriksaan fisik"]}, {"id": "SYM-0971", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Diaforesis dan dilatasi pupil akibat respons nyeri simpatis — ditemukan saat pemeriksaan fisik awal", "tags": ["diaforesis", "meringis", "pemeriksaan fisik"]}, {"id": "SYM-0972", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak lingkaran hitam di bawah mata dan sering menguap — ditemukan saat pemeriksaan fisik awal", "tags": ["lingkaran hitam mata", "mengantuk", "pemeriksaan fisik"]}, {"id": "SYM-0973", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala ringan (NRS 1 - 3) — teramati berulang selama observasi", "tags": ["nyeri", "skala nyeri", "observasi"]}, {"id": "SYM-0974", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala sedang (NRS 4 - 6) — teramati berulang selama observasi", "tags": ["nyeri", "skala nyeri", "observasi"]}, {"id": "SYM-0975", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri akut skala berat tidak tertahankan (NRS 7 - 10) — teramati berulang selama observasi", "tags": ["nyeri", "skala nyeri", "observasi"]}, {"id": "SYM-0976", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri kronis berlangsung > 3 bulan — teramati berulang selama observasi", "tags": ["nyeri lebih 3 bulan", "nyeri kronis", "observasi"]}, {"id": "SYM-0977", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh nyeri di belakang bola mata (nyeri retroorbital) — teramati berulang selama observasi", "tags": ["nyeri retroorbital", "nyeri", "observasi"]}, {"id": "SYM-0978", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh sulit memulai tidur atau sering terbangun di malam hari — teramati berulang selama observasi", "tags": ["sulit tidur", "insomnia", "sering terjaga", "observasi"]}, {"id": "SYM-0979", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Subjektif (DS)", "text": "Mengeluh tidak puas tidur dan merasa lelah saat bangun — teramati berulang selama observasi", "tags": ["tidak puas tidur", "istirahat tidak cukup", "observasi"]}, {"id": "SYM-0980", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Ekspresi wajah tampak meringis menahan nyeri — teramati berulang selama observasi", "tags": ["meringis", "observasi"]}, {"id": "SYM-0981", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Bersikap protektif (memegangi area yang nyeri / menghindari posisi tertentu) — teramati berulang selama observasi", "tags": ["bersikap protektif", "observasi"]}, {"id": "SYM-0982", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak gelisah, mondar-mandir, atau sulit diam — teramati berulang selama observasi", "tags": ["gelisah", "observasi"]}, {"id": "SYM-0983", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Diaforesis dan dilatasi pupil akibat respons nyeri simpatis — teramati berulang selama observasi", "tags": ["diaforesis", "meringis", "observasi"]}, {"id": "SYM-0984", "system": "10. Nyeri, Kenyamanan & Istirahat", "type": "Objektif (DO)", "text": "Tampak lingkaran hitam di bawah mata dan sering menguap — teramati berulang selama observasi", "tags": ["lingkaran hitam mata", "mengantuk", "observasi"]}, {"id": "SYM-0985", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam tinggi mendadak sejak 1-3 hari terakhir", "tags": ["demam tinggi mendadak", "demam tinggi", "demam"]}, {"id": "SYM-0986", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam naik bertahap terutama sore dan malam hari", "tags": ["demam sore malam", "demam step ladder", "demam"]}, {"id": "SYM-0987", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam ringan terus-menerus (subfebris)", "tags": ["demam subfebris", "demam"]}, {"id": "SYM-0988", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh badan menggigil kedinginan (rigors)", "tags": ["menggigil"]}, {"id": "SYM-0989", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh berkeringat banyak pada malam hari hingga membasahi baju", "tags": ["keringat malam"]}, {"id": "SYM-0990", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Suhu tubuh aksila/timpani meningkat > 37.8°C (Demam)", "tags": ["suhu tubuh tinggi", "demam"]}, {"id": "SYM-0991", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hiperpireksia: Suhu tubuh > 39.5°C", "tags": ["demam tinggi", "suhu tubuh tinggi"]}, {"id": "SYM-0992", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hipotermia: Suhu tubuh < 36.0°C", "tags": ["suhu tubuh rendah", "hipotermia", "kulit teraba dingin"]}, {"id": "SYM-0993", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Terpasang alat invasif (kateter IV, kateter urin, NGT, ETT, drain)", "tags": ["tindakan invasif"]}, {"id": "SYM-0994", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Tanda qSOFA >= 2 (RR >= 22x/mnt, TD Sistolik <= 100 mmHg, perubahan mental)", "tags": ["hipotensi", "takipnea", "penurunan kesadaran"]}, {"id": "SYM-0995", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam tinggi mendadak sejak 1-3 hari terakhir — onset akut (< 24 jam)", "tags": ["demam tinggi mendadak", "demam tinggi", "demam", "onset akut"]}, {"id": "SYM-0996", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam naik bertahap terutama sore dan malam hari — onset akut (< 24 jam)", "tags": ["demam sore malam", "demam step ladder", "demam", "onset akut"]}, {"id": "SYM-0997", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam ringan terus-menerus (subfebris) — onset akut (< 24 jam)", "tags": ["demam subfebris", "demam", "onset akut"]}, {"id": "SYM-0998", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh badan menggigil kedinginan (rigors) — onset akut (< 24 jam)", "tags": ["menggigil", "onset akut"]}, {"id": "SYM-0999", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh berkeringat banyak pada malam hari hingga membasahi baju — onset akut (< 24 jam)", "tags": ["keringat malam", "onset akut"]}, {"id": "SYM-1000", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Suhu tubuh aksila/timpani meningkat > 37.8°C (Demam) — onset akut (< 24 jam)", "tags": ["suhu tubuh tinggi", "demam", "onset akut"]}, {"id": "SYM-1001", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hiperpireksia: Suhu tubuh > 39.5°C — onset akut (< 24 jam)", "tags": ["demam tinggi", "suhu tubuh tinggi", "onset akut"]}, {"id": "SYM-1002", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hipotermia: Suhu tubuh < 36.0°C — onset akut (< 24 jam)", "tags": ["suhu tubuh rendah", "hipotermia", "kulit teraba dingin", "onset akut"]}, {"id": "SYM-1003", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Terpasang alat invasif (kateter IV, kateter urin, NGT, ETT, drain) — onset akut (< 24 jam)", "tags": ["tindakan invasif", "onset akut"]}, {"id": "SYM-1004", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Tanda qSOFA >= 2 (RR >= 22x/mnt, TD Sistolik <= 100 mmHg, perubahan mental) — onset akut (< 24 jam)", "tags": ["hipotensi", "takipnea", "penurunan kesadaran", "onset akut"]}, {"id": "SYM-1005", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam tinggi mendadak sejak 1-3 hari terakhir — berlangsung progresif / memberat", "tags": ["demam tinggi mendadak", "demam tinggi", "demam", "progresif"]}, {"id": "SYM-1006", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam naik bertahap terutama sore dan malam hari — berlangsung progresif / memberat", "tags": ["demam sore malam", "demam step ladder", "demam", "progresif"]}, {"id": "SYM-1007", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam ringan terus-menerus (subfebris) — berlangsung progresif / memberat", "tags": ["demam subfebris", "demam", "progresif"]}, {"id": "SYM-1008", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh badan menggigil kedinginan (rigors) — berlangsung progresif / memberat", "tags": ["menggigil", "progresif"]}, {"id": "SYM-1009", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh berkeringat banyak pada malam hari hingga membasahi baju — berlangsung progresif / memberat", "tags": ["keringat malam", "progresif"]}, {"id": "SYM-1010", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Suhu tubuh aksila/timpani meningkat > 37.8°C (Demam) — berlangsung progresif / memberat", "tags": ["suhu tubuh tinggi", "demam", "progresif"]}, {"id": "SYM-1011", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hiperpireksia: Suhu tubuh > 39.5°C — berlangsung progresif / memberat", "tags": ["demam tinggi", "suhu tubuh tinggi", "progresif"]}, {"id": "SYM-1012", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hipotermia: Suhu tubuh < 36.0°C — berlangsung progresif / memberat", "tags": ["suhu tubuh rendah", "hipotermia", "kulit teraba dingin", "progresif"]}, {"id": "SYM-1013", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Terpasang alat invasif (kateter IV, kateter urin, NGT, ETT, drain) — berlangsung progresif / memberat", "tags": ["tindakan invasif", "progresif"]}, {"id": "SYM-1014", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Tanda qSOFA >= 2 (RR >= 22x/mnt, TD Sistolik <= 100 mmHg, perubahan mental) — berlangsung progresif / memberat", "tags": ["hipotensi", "takipnea", "penurunan kesadaran", "progresif"]}, {"id": "SYM-1015", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam tinggi mendadak sejak 1-3 hari terakhir — disertai kelemahan umum", "tags": ["demam tinggi mendadak", "demam tinggi", "demam", "lemas"]}, {"id": "SYM-1016", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam naik bertahap terutama sore dan malam hari — disertai kelemahan umum", "tags": ["demam sore malam", "demam step ladder", "demam", "lemas"]}, {"id": "SYM-1017", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam ringan terus-menerus (subfebris) — disertai kelemahan umum", "tags": ["demam subfebris", "demam", "lemas"]}, {"id": "SYM-1018", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh badan menggigil kedinginan (rigors) — disertai kelemahan umum", "tags": ["menggigil", "lemas"]}, {"id": "SYM-1019", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh berkeringat banyak pada malam hari hingga membasahi baju — disertai kelemahan umum", "tags": ["keringat malam", "lemas"]}, {"id": "SYM-1020", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Suhu tubuh aksila/timpani meningkat > 37.8°C (Demam) — disertai kelemahan umum", "tags": ["suhu tubuh tinggi", "demam", "lemas"]}, {"id": "SYM-1021", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hiperpireksia: Suhu tubuh > 39.5°C — disertai kelemahan umum", "tags": ["demam tinggi", "suhu tubuh tinggi", "lemas"]}, {"id": "SYM-1022", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hipotermia: Suhu tubuh < 36.0°C — disertai kelemahan umum", "tags": ["suhu tubuh rendah", "hipotermia", "kulit teraba dingin", "lemas"]}, {"id": "SYM-1023", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Terpasang alat invasif (kateter IV, kateter urin, NGT, ETT, drain) — disertai kelemahan umum", "tags": ["tindakan invasif", "lemas"]}, {"id": "SYM-1024", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Tanda qSOFA >= 2 (RR >= 22x/mnt, TD Sistolik <= 100 mmHg, perubahan mental) — disertai kelemahan umum", "tags": ["hipotensi", "takipnea", "penurunan kesadaran", "lemas"]}, {"id": "SYM-1025", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam tinggi mendadak sejak 1-3 hari terakhir — ditemukan saat pemeriksaan fisik awal", "tags": ["demam tinggi mendadak", "demam tinggi", "demam", "pemeriksaan fisik"]}, {"id": "SYM-1026", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam naik bertahap terutama sore dan malam hari — ditemukan saat pemeriksaan fisik awal", "tags": ["demam sore malam", "demam step ladder", "demam", "pemeriksaan fisik"]}, {"id": "SYM-1027", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam ringan terus-menerus (subfebris) — ditemukan saat pemeriksaan fisik awal", "tags": ["demam subfebris", "demam", "pemeriksaan fisik"]}, {"id": "SYM-1028", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh badan menggigil kedinginan (rigors) — ditemukan saat pemeriksaan fisik awal", "tags": ["menggigil", "pemeriksaan fisik"]}, {"id": "SYM-1029", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh berkeringat banyak pada malam hari hingga membasahi baju — ditemukan saat pemeriksaan fisik awal", "tags": ["keringat malam", "pemeriksaan fisik"]}, {"id": "SYM-1030", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Suhu tubuh aksila/timpani meningkat > 37.8°C (Demam) — ditemukan saat pemeriksaan fisik awal", "tags": ["suhu tubuh tinggi", "demam", "pemeriksaan fisik"]}, {"id": "SYM-1031", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hiperpireksia: Suhu tubuh > 39.5°C — ditemukan saat pemeriksaan fisik awal", "tags": ["demam tinggi", "suhu tubuh tinggi", "pemeriksaan fisik"]}, {"id": "SYM-1032", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hipotermia: Suhu tubuh < 36.0°C — ditemukan saat pemeriksaan fisik awal", "tags": ["suhu tubuh rendah", "hipotermia", "kulit teraba dingin", "pemeriksaan fisik"]}, {"id": "SYM-1033", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Terpasang alat invasif (kateter IV, kateter urin, NGT, ETT, drain) — ditemukan saat pemeriksaan fisik awal", "tags": ["tindakan invasif", "pemeriksaan fisik"]}, {"id": "SYM-1034", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Tanda qSOFA >= 2 (RR >= 22x/mnt, TD Sistolik <= 100 mmHg, perubahan mental) — ditemukan saat pemeriksaan fisik awal", "tags": ["hipotensi", "takipnea", "penurunan kesadaran", "pemeriksaan fisik"]}, {"id": "SYM-1035", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam tinggi mendadak sejak 1-3 hari terakhir — teramati berulang selama observasi", "tags": ["demam tinggi mendadak", "demam tinggi", "demam", "observasi"]}, {"id": "SYM-1036", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam naik bertahap terutama sore dan malam hari — teramati berulang selama observasi", "tags": ["demam sore malam", "demam step ladder", "demam", "observasi"]}, {"id": "SYM-1037", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh demam ringan terus-menerus (subfebris) — teramati berulang selama observasi", "tags": ["demam subfebris", "demam", "observasi"]}, {"id": "SYM-1038", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh badan menggigil kedinginan (rigors) — teramati berulang selama observasi", "tags": ["menggigil", "observasi"]}, {"id": "SYM-1039", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Subjektif (DS)", "text": "Mengeluh berkeringat banyak pada malam hari hingga membasahi baju — teramati berulang selama observasi", "tags": ["keringat malam", "observasi"]}, {"id": "SYM-1040", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Suhu tubuh aksila/timpani meningkat > 37.8°C (Demam) — teramati berulang selama observasi", "tags": ["suhu tubuh tinggi", "demam", "observasi"]}, {"id": "SYM-1041", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hiperpireksia: Suhu tubuh > 39.5°C — teramati berulang selama observasi", "tags": ["demam tinggi", "suhu tubuh tinggi", "observasi"]}, {"id": "SYM-1042", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Hipotermia: Suhu tubuh < 36.0°C — teramati berulang selama observasi", "tags": ["suhu tubuh rendah", "hipotermia", "kulit teraba dingin", "observasi"]}, {"id": "SYM-1043", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Terpasang alat invasif (kateter IV, kateter urin, NGT, ETT, drain) — teramati berulang selama observasi", "tags": ["tindakan invasif", "observasi"]}, {"id": "SYM-1044", "system": "11. Termoregulasi, Infeksi & Sepsis", "type": "Objektif (DO)", "text": "Tanda qSOFA >= 2 (RR >= 22x/mnt, TD Sistolik <= 100 mmHg, perubahan mental) — teramati berulang selama observasi", "tags": ["hipotensi", "takipnea", "penurunan kesadaran", "observasi"]}, {"id": "SYM-1045", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh rasa haus yang berlebihan terus-menerus", "tags": ["haus", "polidipsia"]}, {"id": "SYM-1046", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh mulut dan tenggorokan terasa sangat kering", "tags": ["mukosa bibir kering"]}, {"id": "SYM-1047", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Membran mukosa bibir dan lidah tampak kering pecah-pecah", "tags": ["mukosa bibir kering"]}, {"id": "SYM-1048", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Mata tampak cekung (cowong)", "tags": ["mata cekung"]}, {"id": "SYM-1049", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif negatif signifikan (> -500 mL/24 jam)", "tags": ["turgor kulit menurun", "oliguria"]}, {"id": "SYM-1050", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif positif berlebih dengan edema", "tags": ["edema", "berat badan naik cepat"]}, {"id": "SYM-1051", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Kenaikan berat badan cepat > 1-2 kg dalam 24-48 jam", "tags": ["berat badan naik cepat"]}, {"id": "SYM-1052", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh rasa haus yang berlebihan terus-menerus — onset akut (< 24 jam)", "tags": ["haus", "polidipsia", "onset akut"]}, {"id": "SYM-1053", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh mulut dan tenggorokan terasa sangat kering — onset akut (< 24 jam)", "tags": ["mukosa bibir kering", "onset akut"]}, {"id": "SYM-1054", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Membran mukosa bibir dan lidah tampak kering pecah-pecah — onset akut (< 24 jam)", "tags": ["mukosa bibir kering", "onset akut"]}, {"id": "SYM-1055", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Mata tampak cekung (cowong) — onset akut (< 24 jam)", "tags": ["mata cekung", "onset akut"]}, {"id": "SYM-1056", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif negatif signifikan (> -500 mL/24 jam) — onset akut (< 24 jam)", "tags": ["turgor kulit menurun", "oliguria", "onset akut"]}, {"id": "SYM-1057", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif positif berlebih dengan edema — onset akut (< 24 jam)", "tags": ["edema", "berat badan naik cepat", "onset akut"]}, {"id": "SYM-1058", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Kenaikan berat badan cepat > 1-2 kg dalam 24-48 jam — onset akut (< 24 jam)", "tags": ["berat badan naik cepat", "onset akut"]}, {"id": "SYM-1059", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh rasa haus yang berlebihan terus-menerus — berlangsung progresif / memberat", "tags": ["haus", "polidipsia", "progresif"]}, {"id": "SYM-1060", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh mulut dan tenggorokan terasa sangat kering — berlangsung progresif / memberat", "tags": ["mukosa bibir kering", "progresif"]}, {"id": "SYM-1061", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Membran mukosa bibir dan lidah tampak kering pecah-pecah — berlangsung progresif / memberat", "tags": ["mukosa bibir kering", "progresif"]}, {"id": "SYM-1062", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Mata tampak cekung (cowong) — berlangsung progresif / memberat", "tags": ["mata cekung", "progresif"]}, {"id": "SYM-1063", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif negatif signifikan (> -500 mL/24 jam) — berlangsung progresif / memberat", "tags": ["turgor kulit menurun", "oliguria", "progresif"]}, {"id": "SYM-1064", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif positif berlebih dengan edema — berlangsung progresif / memberat", "tags": ["edema", "berat badan naik cepat", "progresif"]}, {"id": "SYM-1065", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Kenaikan berat badan cepat > 1-2 kg dalam 24-48 jam — berlangsung progresif / memberat", "tags": ["berat badan naik cepat", "progresif"]}, {"id": "SYM-1066", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh rasa haus yang berlebihan terus-menerus — disertai kelemahan umum", "tags": ["haus", "polidipsia", "lemas"]}, {"id": "SYM-1067", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh mulut dan tenggorokan terasa sangat kering — disertai kelemahan umum", "tags": ["mukosa bibir kering", "lemas"]}, {"id": "SYM-1068", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Membran mukosa bibir dan lidah tampak kering pecah-pecah — disertai kelemahan umum", "tags": ["mukosa bibir kering", "lemas"]}, {"id": "SYM-1069", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Mata tampak cekung (cowong) — disertai kelemahan umum", "tags": ["mata cekung", "lemas"]}, {"id": "SYM-1070", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif negatif signifikan (> -500 mL/24 jam) — disertai kelemahan umum", "tags": ["turgor kulit menurun", "oliguria", "lemas"]}, {"id": "SYM-1071", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif positif berlebih dengan edema — disertai kelemahan umum", "tags": ["edema", "berat badan naik cepat", "lemas"]}, {"id": "SYM-1072", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Kenaikan berat badan cepat > 1-2 kg dalam 24-48 jam — disertai kelemahan umum", "tags": ["berat badan naik cepat", "lemas"]}, {"id": "SYM-1073", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh rasa haus yang berlebihan terus-menerus — ditemukan saat pemeriksaan fisik awal", "tags": ["haus", "polidipsia", "pemeriksaan fisik"]}, {"id": "SYM-1074", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh mulut dan tenggorokan terasa sangat kering — ditemukan saat pemeriksaan fisik awal", "tags": ["mukosa bibir kering", "pemeriksaan fisik"]}, {"id": "SYM-1075", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Membran mukosa bibir dan lidah tampak kering pecah-pecah — ditemukan saat pemeriksaan fisik awal", "tags": ["mukosa bibir kering", "pemeriksaan fisik"]}, {"id": "SYM-1076", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Mata tampak cekung (cowong) — ditemukan saat pemeriksaan fisik awal", "tags": ["mata cekung", "pemeriksaan fisik"]}, {"id": "SYM-1077", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif negatif signifikan (> -500 mL/24 jam) — ditemukan saat pemeriksaan fisik awal", "tags": ["turgor kulit menurun", "oliguria", "pemeriksaan fisik"]}, {"id": "SYM-1078", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif positif berlebih dengan edema — ditemukan saat pemeriksaan fisik awal", "tags": ["edema", "berat badan naik cepat", "pemeriksaan fisik"]}, {"id": "SYM-1079", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Kenaikan berat badan cepat > 1-2 kg dalam 24-48 jam — ditemukan saat pemeriksaan fisik awal", "tags": ["berat badan naik cepat", "pemeriksaan fisik"]}, {"id": "SYM-1080", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh rasa haus yang berlebihan terus-menerus — teramati berulang selama observasi", "tags": ["haus", "polidipsia", "observasi"]}, {"id": "SYM-1081", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Subjektif (DS)", "text": "Mengeluh mulut dan tenggorokan terasa sangat kering — teramati berulang selama observasi", "tags": ["mukosa bibir kering", "observasi"]}, {"id": "SYM-1082", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Membran mukosa bibir dan lidah tampak kering pecah-pecah — teramati berulang selama observasi", "tags": ["mukosa bibir kering", "observasi"]}, {"id": "SYM-1083", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Mata tampak cekung (cowong) — teramati berulang selama observasi", "tags": ["mata cekung", "observasi"]}, {"id": "SYM-1084", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif negatif signifikan (> -500 mL/24 jam) — teramati berulang selama observasi", "tags": ["turgor kulit menurun", "oliguria", "observasi"]}, {"id": "SYM-1085", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Balance cairan kumulatif positif berlebih dengan edema — teramati berulang selama observasi", "tags": ["edema", "berat badan naik cepat", "observasi"]}, {"id": "SYM-1086", "system": "12. Keseimbangan Cairan, Elektrolit & Asam-Basa", "type": "Objektif (DO)", "text": "Kenaikan berat badan cepat > 1-2 kg dalam 24-48 jam — teramati berulang selama observasi", "tags": ["berat badan naik cepat", "observasi"]}, {"id": "SYM-1087", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengungkapkan rasa cemas, khawatir, atau takut menghadapi penyakit/operasi", "tags": ["cemas", "khawatir", "takut operasi"]}, {"id": "SYM-1088", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menanyakan berulang-ulang mengenai kondisi penyakit dan perawatannya", "tags": ["menanyakan masalah", "kurang informasi"]}, {"id": "SYM-1089", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengaku putus minum obat atau tidak rutin kontrol ke fasilitas kesehatan", "tags": ["tidak patuh obat", "putus obat", "kambuh berulang"]}, {"id": "SYM-1090", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menunjukkan persepsi yang keliru tentang pantangan makan atau pengobatan", "tags": ["persepsi keliru", "perilaku tidak sesuai anjuran"]}, {"id": "SYM-1091", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Tampak tegang, gelisah, dan kontak mata kurang saat wawancara", "tags": ["tegang", "gelisah", "cemas"]}, {"id": "SYM-1092", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Perilaku perawatan diri/kesehatan di rumah tampak tidak sesuai anjuran medis", "tags": ["perilaku tidak sesuai anjuran", "tidak paham perawatan"]}, {"id": "SYM-1093", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengungkapkan rasa cemas, khawatir, atau takut menghadapi penyakit/operasi — onset akut (< 24 jam)", "tags": ["cemas", "khawatir", "takut operasi", "onset akut"]}, {"id": "SYM-1094", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menanyakan berulang-ulang mengenai kondisi penyakit dan perawatannya — onset akut (< 24 jam)", "tags": ["menanyakan masalah", "kurang informasi", "onset akut"]}, {"id": "SYM-1095", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengaku putus minum obat atau tidak rutin kontrol ke fasilitas kesehatan — onset akut (< 24 jam)", "tags": ["tidak patuh obat", "putus obat", "kambuh berulang", "onset akut"]}, {"id": "SYM-1096", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menunjukkan persepsi yang keliru tentang pantangan makan atau pengobatan — onset akut (< 24 jam)", "tags": ["persepsi keliru", "perilaku tidak sesuai anjuran", "onset akut"]}, {"id": "SYM-1097", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Tampak tegang, gelisah, dan kontak mata kurang saat wawancara — onset akut (< 24 jam)", "tags": ["tegang", "gelisah", "cemas", "onset akut"]}, {"id": "SYM-1098", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Perilaku perawatan diri/kesehatan di rumah tampak tidak sesuai anjuran medis — onset akut (< 24 jam)", "tags": ["perilaku tidak sesuai anjuran", "tidak paham perawatan", "onset akut"]}, {"id": "SYM-1099", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengungkapkan rasa cemas, khawatir, atau takut menghadapi penyakit/operasi — berlangsung progresif / memberat", "tags": ["cemas", "khawatir", "takut operasi", "progresif"]}, {"id": "SYM-1100", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menanyakan berulang-ulang mengenai kondisi penyakit dan perawatannya — berlangsung progresif / memberat", "tags": ["menanyakan masalah", "kurang informasi", "progresif"]}, {"id": "SYM-1101", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengaku putus minum obat atau tidak rutin kontrol ke fasilitas kesehatan — berlangsung progresif / memberat", "tags": ["tidak patuh obat", "putus obat", "kambuh berulang", "progresif"]}, {"id": "SYM-1102", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menunjukkan persepsi yang keliru tentang pantangan makan atau pengobatan — berlangsung progresif / memberat", "tags": ["persepsi keliru", "perilaku tidak sesuai anjuran", "progresif"]}, {"id": "SYM-1103", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Tampak tegang, gelisah, dan kontak mata kurang saat wawancara — berlangsung progresif / memberat", "tags": ["tegang", "gelisah", "cemas", "progresif"]}, {"id": "SYM-1104", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Perilaku perawatan diri/kesehatan di rumah tampak tidak sesuai anjuran medis — berlangsung progresif / memberat", "tags": ["perilaku tidak sesuai anjuran", "tidak paham perawatan", "progresif"]}, {"id": "SYM-1105", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengungkapkan rasa cemas, khawatir, atau takut menghadapi penyakit/operasi — disertai kelemahan umum", "tags": ["cemas", "khawatir", "takut operasi", "lemas"]}, {"id": "SYM-1106", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menanyakan berulang-ulang mengenai kondisi penyakit dan perawatannya — disertai kelemahan umum", "tags": ["menanyakan masalah", "kurang informasi", "lemas"]}, {"id": "SYM-1107", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengaku putus minum obat atau tidak rutin kontrol ke fasilitas kesehatan — disertai kelemahan umum", "tags": ["tidak patuh obat", "putus obat", "kambuh berulang", "lemas"]}, {"id": "SYM-1108", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menunjukkan persepsi yang keliru tentang pantangan makan atau pengobatan — disertai kelemahan umum", "tags": ["persepsi keliru", "perilaku tidak sesuai anjuran", "lemas"]}, {"id": "SYM-1109", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Tampak tegang, gelisah, dan kontak mata kurang saat wawancara — disertai kelemahan umum", "tags": ["tegang", "gelisah", "cemas", "lemas"]}, {"id": "SYM-1110", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Perilaku perawatan diri/kesehatan di rumah tampak tidak sesuai anjuran medis — disertai kelemahan umum", "tags": ["perilaku tidak sesuai anjuran", "tidak paham perawatan", "lemas"]}, {"id": "SYM-1111", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengungkapkan rasa cemas, khawatir, atau takut menghadapi penyakit/operasi — ditemukan saat pemeriksaan fisik awal", "tags": ["cemas", "khawatir", "takut operasi", "pemeriksaan fisik"]}, {"id": "SYM-1112", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menanyakan berulang-ulang mengenai kondisi penyakit dan perawatannya — ditemukan saat pemeriksaan fisik awal", "tags": ["menanyakan masalah", "kurang informasi", "pemeriksaan fisik"]}, {"id": "SYM-1113", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengaku putus minum obat atau tidak rutin kontrol ke fasilitas kesehatan — ditemukan saat pemeriksaan fisik awal", "tags": ["tidak patuh obat", "putus obat", "kambuh berulang", "pemeriksaan fisik"]}, {"id": "SYM-1114", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menunjukkan persepsi yang keliru tentang pantangan makan atau pengobatan — ditemukan saat pemeriksaan fisik awal", "tags": ["persepsi keliru", "perilaku tidak sesuai anjuran", "pemeriksaan fisik"]}, {"id": "SYM-1115", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Tampak tegang, gelisah, dan kontak mata kurang saat wawancara — ditemukan saat pemeriksaan fisik awal", "tags": ["tegang", "gelisah", "cemas", "pemeriksaan fisik"]}, {"id": "SYM-1116", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Perilaku perawatan diri/kesehatan di rumah tampak tidak sesuai anjuran medis — ditemukan saat pemeriksaan fisik awal", "tags": ["perilaku tidak sesuai anjuran", "tidak paham perawatan", "pemeriksaan fisik"]}, {"id": "SYM-1117", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengungkapkan rasa cemas, khawatir, atau takut menghadapi penyakit/operasi — teramati berulang selama observasi", "tags": ["cemas", "khawatir", "takut operasi", "observasi"]}, {"id": "SYM-1118", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menanyakan berulang-ulang mengenai kondisi penyakit dan perawatannya — teramati berulang selama observasi", "tags": ["menanyakan masalah", "kurang informasi", "observasi"]}, {"id": "SYM-1119", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Mengaku putus minum obat atau tidak rutin kontrol ke fasilitas kesehatan — teramati berulang selama observasi", "tags": ["tidak patuh obat", "putus obat", "kambuh berulang", "observasi"]}, {"id": "SYM-1120", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Subjektif (DS)", "text": "Menunjukkan persepsi yang keliru tentang pantangan makan atau pengobatan — teramati berulang selama observasi", "tags": ["persepsi keliru", "perilaku tidak sesuai anjuran", "observasi"]}, {"id": "SYM-1121", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Tampak tegang, gelisah, dan kontak mata kurang saat wawancara — teramati berulang selama observasi", "tags": ["tegang", "gelisah", "cemas", "observasi"]}, {"id": "SYM-1122", "system": "13. Psikososial, Koping & Perilaku Kesehatan", "type": "Objektif (DO)", "text": "Perilaku perawatan diri/kesehatan di rumah tampak tidak sesuai anjuran medis — teramati berulang selama observasi", "tags": ["perilaku tidak sesuai anjuran", "tidak paham perawatan", "observasi"]}, {"id": "SYM-1123", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukositosis (Leukosit > 11.000 /µL)", "tags": ["leukositosis", "leukosit tinggi"]}, {"id": "SYM-1124", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukopenia (Leukosit < 4.000 /µL)", "tags": ["leukosit tinggi"]}, {"id": "SYM-1125", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Trombositopenia (Trombosit < 100.000 /µL)", "tags": ["trombositopenia", "trombosit rendah"]}, {"id": "SYM-1126", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Hematokrit > 20% (Hemokonsentrasi)", "tags": ["hemokonsentrasi"]}, {"id": "SYM-1127", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Anemia (Hemoglobin < 10 g/dL atau < 7 g/dL)", "tags": ["hb rendah", "anemia"]}, {"id": "SYM-1128", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Ureum & Kreatinin serum", "tags": ["ureum tinggi", "kreatinin tinggi"]}, {"id": "SYM-1129", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Hipoalbuminemia (Albumin < 3.0 g/dL)", "tags": ["albumin rendah"]}, {"id": "SYM-1130", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Gangguan Elektrolit (Hipokalemia / Hiperkalemia / Hiponatremia)", "tags": ["kalium rendah", "kalium tinggi", "natrium rendah"]}, {"id": "SYM-1131", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan CRP / Procalcitonin", "tags": ["crp tinggi"]}, {"id": "SYM-1132", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil EKG: ST-Elevasi / ST-Depresi / Inversi Gelombang T", "tags": ["st elevasi", "nyeri dada kiri"]}, {"id": "SYM-1133", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Foto Thorax: Infiltrat / Konsolidasi / Efusi Pleura / Kardiomegali", "tags": ["kardiomegali", "ronkhi"]}, {"id": "SYM-1134", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil CT-Scan / USG / Radiologi menunjukkan kelainan organik akut", "tags": ["ct_scan", "usg_abdomen"]}, {"id": "SYM-1135", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukositosis (Leukosit > 11.000 /µL) — onset akut (< 24 jam)", "tags": ["leukositosis", "leukosit tinggi", "onset akut"]}, {"id": "SYM-1136", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukopenia (Leukosit < 4.000 /µL) — onset akut (< 24 jam)", "tags": ["leukosit tinggi", "onset akut"]}, {"id": "SYM-1137", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Trombositopenia (Trombosit < 100.000 /µL) — onset akut (< 24 jam)", "tags": ["trombositopenia", "trombosit rendah", "onset akut"]}, {"id": "SYM-1138", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Hematokrit > 20% (Hemokonsentrasi) — onset akut (< 24 jam)", "tags": ["hemokonsentrasi", "onset akut"]}, {"id": "SYM-1139", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Anemia (Hemoglobin < 10 g/dL atau < 7 g/dL) — onset akut (< 24 jam)", "tags": ["hb rendah", "anemia", "onset akut"]}, {"id": "SYM-1140", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Ureum & Kreatinin serum — onset akut (< 24 jam)", "tags": ["ureum tinggi", "kreatinin tinggi", "onset akut"]}, {"id": "SYM-1141", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Hipoalbuminemia (Albumin < 3.0 g/dL) — onset akut (< 24 jam)", "tags": ["albumin rendah", "onset akut"]}, {"id": "SYM-1142", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Gangguan Elektrolit (Hipokalemia / Hiperkalemia / Hiponatremia) — onset akut (< 24 jam)", "tags": ["kalium rendah", "kalium tinggi", "natrium rendah", "onset akut"]}, {"id": "SYM-1143", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan CRP / Procalcitonin — onset akut (< 24 jam)", "tags": ["crp tinggi", "onset akut"]}, {"id": "SYM-1144", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil EKG: ST-Elevasi / ST-Depresi / Inversi Gelombang T — onset akut (< 24 jam)", "tags": ["st elevasi", "nyeri dada kiri", "onset akut"]}, {"id": "SYM-1145", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Foto Thorax: Infiltrat / Konsolidasi / Efusi Pleura / Kardiomegali — onset akut (< 24 jam)", "tags": ["kardiomegali", "ronkhi", "onset akut"]}, {"id": "SYM-1146", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil CT-Scan / USG / Radiologi menunjukkan kelainan organik akut — onset akut (< 24 jam)", "tags": ["ct_scan", "usg_abdomen", "onset akut"]}, {"id": "SYM-1147", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukositosis (Leukosit > 11.000 /µL) — berlangsung progresif / memberat", "tags": ["leukositosis", "leukosit tinggi", "progresif"]}, {"id": "SYM-1148", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukopenia (Leukosit < 4.000 /µL) — berlangsung progresif / memberat", "tags": ["leukosit tinggi", "progresif"]}, {"id": "SYM-1149", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Trombositopenia (Trombosit < 100.000 /µL) — berlangsung progresif / memberat", "tags": ["trombositopenia", "trombosit rendah", "progresif"]}, {"id": "SYM-1150", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Hematokrit > 20% (Hemokonsentrasi) — berlangsung progresif / memberat", "tags": ["hemokonsentrasi", "progresif"]}, {"id": "SYM-1151", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Anemia (Hemoglobin < 10 g/dL atau < 7 g/dL) — berlangsung progresif / memberat", "tags": ["hb rendah", "anemia", "progresif"]}, {"id": "SYM-1152", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Ureum & Kreatinin serum — berlangsung progresif / memberat", "tags": ["ureum tinggi", "kreatinin tinggi", "progresif"]}, {"id": "SYM-1153", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Hipoalbuminemia (Albumin < 3.0 g/dL) — berlangsung progresif / memberat", "tags": ["albumin rendah", "progresif"]}, {"id": "SYM-1154", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Gangguan Elektrolit (Hipokalemia / Hiperkalemia / Hiponatremia) — berlangsung progresif / memberat", "tags": ["kalium rendah", "kalium tinggi", "natrium rendah", "progresif"]}, {"id": "SYM-1155", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan CRP / Procalcitonin — berlangsung progresif / memberat", "tags": ["crp tinggi", "progresif"]}, {"id": "SYM-1156", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil EKG: ST-Elevasi / ST-Depresi / Inversi Gelombang T — berlangsung progresif / memberat", "tags": ["st elevasi", "nyeri dada kiri", "progresif"]}, {"id": "SYM-1157", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Foto Thorax: Infiltrat / Konsolidasi / Efusi Pleura / Kardiomegali — berlangsung progresif / memberat", "tags": ["kardiomegali", "ronkhi", "progresif"]}, {"id": "SYM-1158", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil CT-Scan / USG / Radiologi menunjukkan kelainan organik akut — berlangsung progresif / memberat", "tags": ["ct_scan", "usg_abdomen", "progresif"]}, {"id": "SYM-1159", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukositosis (Leukosit > 11.000 /µL) — disertai kelemahan umum", "tags": ["leukositosis", "leukosit tinggi", "lemas"]}, {"id": "SYM-1160", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukopenia (Leukosit < 4.000 /µL) — disertai kelemahan umum", "tags": ["leukosit tinggi", "lemas"]}, {"id": "SYM-1161", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Trombositopenia (Trombosit < 100.000 /µL) — disertai kelemahan umum", "tags": ["trombositopenia", "trombosit rendah", "lemas"]}, {"id": "SYM-1162", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Hematokrit > 20% (Hemokonsentrasi) — disertai kelemahan umum", "tags": ["hemokonsentrasi", "lemas"]}, {"id": "SYM-1163", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Anemia (Hemoglobin < 10 g/dL atau < 7 g/dL) — disertai kelemahan umum", "tags": ["hb rendah", "anemia", "lemas"]}, {"id": "SYM-1164", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Ureum & Kreatinin serum — disertai kelemahan umum", "tags": ["ureum tinggi", "kreatinin tinggi", "lemas"]}, {"id": "SYM-1165", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Hipoalbuminemia (Albumin < 3.0 g/dL) — disertai kelemahan umum", "tags": ["albumin rendah", "lemas"]}, {"id": "SYM-1166", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Gangguan Elektrolit (Hipokalemia / Hiperkalemia / Hiponatremia) — disertai kelemahan umum", "tags": ["kalium rendah", "kalium tinggi", "natrium rendah", "lemas"]}, {"id": "SYM-1167", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan CRP / Procalcitonin — disertai kelemahan umum", "tags": ["crp tinggi", "lemas"]}, {"id": "SYM-1168", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil EKG: ST-Elevasi / ST-Depresi / Inversi Gelombang T — disertai kelemahan umum", "tags": ["st elevasi", "nyeri dada kiri", "lemas"]}, {"id": "SYM-1169", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Foto Thorax: Infiltrat / Konsolidasi / Efusi Pleura / Kardiomegali — disertai kelemahan umum", "tags": ["kardiomegali", "ronkhi", "lemas"]}, {"id": "SYM-1170", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil CT-Scan / USG / Radiologi menunjukkan kelainan organik akut — disertai kelemahan umum", "tags": ["ct_scan", "usg_abdomen", "lemas"]}, {"id": "SYM-1171", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukositosis (Leukosit > 11.000 /µL) — ditemukan saat pemeriksaan fisik awal", "tags": ["leukositosis", "leukosit tinggi", "pemeriksaan fisik"]}, {"id": "SYM-1172", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukopenia (Leukosit < 4.000 /µL) — ditemukan saat pemeriksaan fisik awal", "tags": ["leukosit tinggi", "pemeriksaan fisik"]}, {"id": "SYM-1173", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Trombositopenia (Trombosit < 100.000 /µL) — ditemukan saat pemeriksaan fisik awal", "tags": ["trombositopenia", "trombosit rendah", "pemeriksaan fisik"]}, {"id": "SYM-1174", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Hematokrit > 20% (Hemokonsentrasi) — ditemukan saat pemeriksaan fisik awal", "tags": ["hemokonsentrasi", "pemeriksaan fisik"]}, {"id": "SYM-1175", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Anemia (Hemoglobin < 10 g/dL atau < 7 g/dL) — ditemukan saat pemeriksaan fisik awal", "tags": ["hb rendah", "anemia", "pemeriksaan fisik"]}, {"id": "SYM-1176", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Ureum & Kreatinin serum — ditemukan saat pemeriksaan fisik awal", "tags": ["ureum tinggi", "kreatinin tinggi", "pemeriksaan fisik"]}, {"id": "SYM-1177", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Hipoalbuminemia (Albumin < 3.0 g/dL) — ditemukan saat pemeriksaan fisik awal", "tags": ["albumin rendah", "pemeriksaan fisik"]}, {"id": "SYM-1178", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Gangguan Elektrolit (Hipokalemia / Hiperkalemia / Hiponatremia) — ditemukan saat pemeriksaan fisik awal", "tags": ["kalium rendah", "kalium tinggi", "natrium rendah", "pemeriksaan fisik"]}, {"id": "SYM-1179", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan CRP / Procalcitonin — ditemukan saat pemeriksaan fisik awal", "tags": ["crp tinggi", "pemeriksaan fisik"]}, {"id": "SYM-1180", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil EKG: ST-Elevasi / ST-Depresi / Inversi Gelombang T — ditemukan saat pemeriksaan fisik awal", "tags": ["st elevasi", "nyeri dada kiri", "pemeriksaan fisik"]}, {"id": "SYM-1181", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Foto Thorax: Infiltrat / Konsolidasi / Efusi Pleura / Kardiomegali — ditemukan saat pemeriksaan fisik awal", "tags": ["kardiomegali", "ronkhi", "pemeriksaan fisik"]}, {"id": "SYM-1182", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil CT-Scan / USG / Radiologi menunjukkan kelainan organik akut — ditemukan saat pemeriksaan fisik awal", "tags": ["ct_scan", "usg_abdomen", "pemeriksaan fisik"]}, {"id": "SYM-1183", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukositosis (Leukosit > 11.000 /µL) — teramati berulang selama observasi", "tags": ["leukositosis", "leukosit tinggi", "observasi"]}, {"id": "SYM-1184", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Leukopenia (Leukosit < 4.000 /µL) — teramati berulang selama observasi", "tags": ["leukosit tinggi", "observasi"]}, {"id": "SYM-1185", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Trombositopenia (Trombosit < 100.000 /µL) — teramati berulang selama observasi", "tags": ["trombositopenia", "trombosit rendah", "observasi"]}, {"id": "SYM-1186", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Hematokrit > 20% (Hemokonsentrasi) — teramati berulang selama observasi", "tags": ["hemokonsentrasi", "observasi"]}, {"id": "SYM-1187", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Anemia (Hemoglobin < 10 g/dL atau < 7 g/dL) — teramati berulang selama observasi", "tags": ["hb rendah", "anemia", "observasi"]}, {"id": "SYM-1188", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan Ureum & Kreatinin serum — teramati berulang selama observasi", "tags": ["ureum tinggi", "kreatinin tinggi", "observasi"]}, {"id": "SYM-1189", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Hipoalbuminemia (Albumin < 3.0 g/dL) — teramati berulang selama observasi", "tags": ["albumin rendah", "observasi"]}, {"id": "SYM-1190", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Gangguan Elektrolit (Hipokalemia / Hiperkalemia / Hiponatremia) — teramati berulang selama observasi", "tags": ["kalium rendah", "kalium tinggi", "natrium rendah", "observasi"]}, {"id": "SYM-1191", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Lab: Peningkatan CRP / Procalcitonin — teramati berulang selama observasi", "tags": ["crp tinggi", "observasi"]}, {"id": "SYM-1192", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil EKG: ST-Elevasi / ST-Depresi / Inversi Gelombang T — teramati berulang selama observasi", "tags": ["st elevasi", "nyeri dada kiri", "observasi"]}, {"id": "SYM-1193", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil Foto Thorax: Infiltrat / Konsolidasi / Efusi Pleura / Kardiomegali — teramati berulang selama observasi", "tags": ["kardiomegali", "ronkhi", "observasi"]}, {"id": "SYM-1194", "system": "14. Indikator Laboratorium & Radiologi Penunjang", "type": "Objektif (DO)", "text": "Hasil CT-Scan / USG / Radiologi menunjukkan kelainan organik akut — teramati berulang selama observasi", "tags": ["ct_scan", "usg_abdomen", "observasi"]}]
};
