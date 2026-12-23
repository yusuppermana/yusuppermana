/* ==========================================================================
   MUHAMAD YUSUP PERMANA - PORTFOLIO INTERACTIVITY & PRINT ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const PROJECTS_DATA = {
    simakda: {
      code: 'SIMAKDA',
      title: 'SIMAKDA',
      subtitle: {
        id: 'Sistem Informasi Manajemen Anggaran & Akuntansi Keuangan Daerah',
        en: 'Regional Budget & Financial Accounting Management Information System'
      },
      desc: {
        id: 'Aplikasi inti pengelolaan anggaran, penatausahaan keuangan daerah, integrasi proses akuntansi, dan penyusunan laporan keuangan pemerintah daerah tingkat kabupaten.',
        en: 'Core local government application managing regional budgeting, treasury administration, accounting workflow integration, and statutory financial reporting.'
      },
      highlights: {
        id: [
          'Menyelaraskan logika akuntansi sektor publik agar terintegrasi efektif ke dalam perangkat lunak aplikasi.',
          'Optimasi query MySQL untuk konsolidasi pelaporan anggaran dan realisasi lintas SKPD.',
          'Pemeliharaan catatan keuangan serta penyiapan data pemeriksaan untuk Badan Pemeriksa Keuangan (BPK).'
        ],
        en: [
          'Aligned public sector accounting logic for seamless integration into application modules.',
          'Optimized MySQL reporting queries for cross-department budget and realization consolidation.',
          'Maintained financial ledgers and prepared structured audit datasets for BPK (Audit Board) review.'
        ]
      },
      regions: ['Kabupaten Jeneponto', 'Kabupaten Sinjai', 'Kabupaten Enrekang'],
      stack: ['MySQL', 'Query Optimization', 'PHP', 'Reporting System', 'Akuntansi Publik']
    },
    simbakda: {
      code: 'SIMBAKDA',
      title: 'SIMBAKDA',
      subtitle: {
        id: 'Sistem Informasi Manajemen Barang, Aset dan Kekayaan Daerah',
        en: 'Regional Goods, Assets & Wealth Management Information System'
      },
      desc: {
        id: 'Sistem pencatatan inventarisasi barang milik daerah, pemeliharaan daftar aset & kekayaan daerah, serta rekonsiliasi data aset antara aplikasi dan laporan keuangan.',
        en: 'Regional fixed-asset and inventory management system handling asset registration, valuation tracking, and asset-to-ledger reconciliation.'
      },
      highlights: {
        id: [
          'Menyusun alur pencatatan aset yang efisien dan sesuai peraturan pengelolaan barang milik daerah.',
          'Mengkoordinasikan perbaikan bug dan penyesuaian modul laporan bersama tim programmer.',
          'Mengorganisir data inventaris aset untuk kebutuhan rekonsiliasi dan audit BPK.'
        ],
        en: [
          'Designed compliant asset-tracking workflows aligned with regional asset regulations.',
          'Coordinated with developers to resolve application issues and enhance asset reporting.',
          'Organized asset inventory datasets to support BPK audit verification and reconciliation.'
        ]
      },
      regions: ['Kabupaten Sinjai', 'Kabupaten Enrekang'],
      stack: ['MySQL', 'Data Processing', 'Microsoft Excel', 'Audit Support', 'PHP']
    },
    'simblud-rsud': {
      code: 'SIMBLUD · RSUD',
      title: 'SIMBLUD RSUD',
      subtitle: {
        id: 'Sistem Informasi Manajemen BLUD berbasis Web',
        en: 'Web-Based BLUD Management System for Regional Hospitals'
      },
      desc: {
        id: 'Sistem pengelolaan anggaran, akuntansi, dan keuangan Badan Layanan Umum Daerah (RSUD) berbasis web yang terintegrasi dengan Sistem Informasi Pemerintah Daerah.',
        en: 'Web-based financial and accounting system for Regional Public Service Hospitals (BLUD RSUD) integrated with the Regional Government Information System.'
      },
      highlights: {
        id: [
          'Menyusun alur integrasi data transaksi BLUD RSUD agar sinkron dengan Sistem Informasi Pemerintah Daerah.',
          'Melakukan analisis dan optimasi query database untuk pelaporan pendapatan dan belanja RSUD.',
          'Koordinasi intensif dengan tim programmer dalam troubleshooting isu aplikasi di lingkungan rumah sakit.'
        ],
        en: [
          'Structured BLUD hospital data flows to synchronize seamlessly with the Regional Government Information System.',
          'Analyzed and tuned MySQL queries for hospital revenue and expenditure reporting.',
          'Coordinated closely with developers to troubleshoot production application issues.'
        ]
      },
      regions: ['Kabupaten Sinjai', 'Kabupaten Jeneponto'],
      stack: ['MySQL', 'PHP', 'HTML/CSS', 'Sistem Pemda', 'Akuntansi BLUD']
    },
    'simblud-puskesmas': {
      code: 'SIMBLUD · PUSKESMAS',
      title: 'SIMBLUD PUSKESMAS',
      subtitle: {
        id: 'Sistem Informasi Manajemen BLUD berbasis Web',
        en: 'Web-Based BLUD Management System for Primary Health Centers'
      },
      desc: {
        id: 'Aplikasi manajemen keuangan BLUD berbasis web untuk unit Puskesmas yang terintegrasi dengan Sistem Informasi Pemerintah Daerah guna mendukung transparansi pengelolaan anggaran kesehatan.',
        en: 'Web-based BLUD financial system tailored for Community Health Centers (Puskesmas) integrated with the Regional Government Information System.'
      },
      highlights: {
        id: [
          'Merancang alur aplikasi yang praktis untuk pengguna tingkat Puskesmas namun tetap patuh regulasi Pemda.',
          'Pengolahan dan validasi data pelaporan keuangan lintas unit Puskesmas.',
          'Penyiapan struktur data terorganisir guna mendukung proses pemeriksaan audit.'
        ],
        en: [
          'Designed practical application workflows for Puskesmas operators while maintaining Pemda compliance.',
          'Processed and validated consolidated financial reports across health center units.',
          'Structured clean datasets to streamline financial review and audit readiness.'
        ]
      },
      regions: ['Kabupaten Sinjai'],
      stack: ['MySQL', 'PHP', 'HTML/CSS', 'Reporting System', 'Sistem Pemda']
    },
    siapbos: {
      code: 'SIAPBOS',
      title: 'SIAPBOS',
      subtitle: {
        id: 'Sistem Informasi Administrasi Pengelolaan Dana BOS',
        en: 'School Operational Assistance (BOS) Fund Administration System'
      },
      desc: {
        id: 'Sistem informasi yang menangani perencanaan, penatausahaan administrasi, serta laporan pertanggungjawaban pengelolaan Dana Bantuan Operasional Sekolah (BOS) daerah.',
        en: 'Information system managing planning, administrative bookkeeping, and accountability reporting for regional School Operational Assistance (BOS) funds.'
      },
      highlights: {
        id: [
          'Menyusun alur administrasi dan pelaporan dana BOS sesuai ketentuan peraturan pendidikan & keuangan daerah.',
          'Koordinasi teknis bersama tim programmer untuk pemecahan masalah dan peningkatan fitur laporan.',
          'Validasi konsistensi data realisasi dana BOS menggunakan query MySQL dan Microsoft Excel.'
        ],
        en: [
          'Aligned BOS fund administration flows with education and regional financial regulations.',
          'Collaborated with programmers on bug resolution and reporting enhancements.',
          'Validated BOS disbursement data consistency via MySQL queries and Microsoft Excel.'
        ]
      },
      regions: ['Kabupaten Sinjai'],
      stack: ['MySQL', 'Query Optimization', 'Microsoft Excel', 'PHP', 'Reporting System']
    }
  };

  const I18N = {
    id: {
      brandRole: 'IT & Public Sector System Analyst',
      navAbout: 'Tentang',
      navWorkbench: 'Sistem & SQL',
      navProjects: 'Projek Pemda',
      navSkills: 'Keahlian',
      navExp: 'Pengalaman',
      navContact: 'Kontak',
      btnPrintMode: 'Mode Cetak CV',
      heroBadge: 'Spesialis Aplikasi Pemerintah Daerah (Kabupaten/Kota)',
      heroSubtitle:
        'Profesional Teknologi Informasi dengan pengalaman lebih dari <strong>10 tahun</strong> dalam pengolahan data & <strong>optimasi query MySQL</strong>, analisis alur aplikasi sektor publik, serta pendampingan <strong>pemeriksaan data audit BPK</strong>.',
      ctaProjects: 'Eksplorasi 5 Projek Pemda',
      ctaPrintCv: 'Pratinjau & Cetak CV',
      cardRole: 'Supervisor 2 & System Analyst',
      specFocusLabel: 'Spesialisasi',
      specFocusVal: 'Aplikasi Pemda & MySQL',
      specExpLabel: 'Pengalaman',
      specExpVal: '2014 – 2026 (10+ Thn)',
      specSysLabel: 'Sistem',
      specEduLabel: 'Pendidikan',
      specAuditLabel: 'Kepatuhan',
      specAuditVal: 'Sistem Pemda & Audit BPK',
      btnQuickPrint: 'Cetak CV',
      metricYears: 'Tahun Pengalaman IT & Keuangan Pemda',
      metricSystems: 'Sistem Daerah (SIMAKDA, SIMBAKDA, SIMBLUD, SIAPBOS)',
      metricRegions: 'Wilayah Kabupaten (Sinjai, Jeneponto, Enrekang)',
      metricAudit: 'Pengorganisasian & Pendampingan Data Audit',
      aboutEyebrow: 'Profil Profesional',
      aboutTitle: 'Menjembatani Kebutuhan Teknis Software & Akuntansi Sektor Publik',
      aboutDesc:
        'Kombinasi penguasaan teknis basis data MySQL dan pemahaman regulasi keuangan daerah memungkinkan penyusunan sistem aplikasi yang akurat, cepat, dan siap diperiksa auditor.',
      pillar1Title: 'Pengolahan Data & Optimasi MySQL',
      pillar1Desc:
        'Penyusunan query kompleks, indexing, dan optimasi performa database MySQL untuk kebutuhan analisis transaksi besar dan sistem pelaporan (Reporting System) yang responsif.',
      pillar2Title: 'Alur Sistem & Koordinasi Developer',
      pillar2Desc:
        'Menerjemahkan aturan akuntansi pemerintah daerah menjadi alur perangkat lunak yang efisien bersama tim programmer, termasuk identifikasi serta penyelesaian masalah aplikasi.',
      pillar3Title: 'Akuntansi Publik & Audit Support BPK',
      pillar3Desc:
        'Berpengalaman berinteraksi langsung dengan auditor dalam pemeriksaan data, memelihara keakuratan catatan keuangan, dan mengorganisir data untuk audit Badan Pemeriksa Keuangan (BPK).',
      wbEyebrow: 'Simulasi Teknis',
      wbTitle: 'Bagaimana Sistem & Data Dikelola di Lapangan',
      wbDesc:
        'Pilih skenario di bawah untuk melihat pendekatan teknis pada optimasi query MySQL, alur BLUD dengan Sistem Informasi Pemerintah Daerah, dan kesiapan data audit BPK.',
      tabPemda: '02. Alur BLUD & Sistem Pemda',
      tabBpk: '03. Kesiapan Audit BPK',
      sqlSimTitle: 'Simulasi Dampak Indexing & Penyusunan Query',
      sqlSimDesc:
        'Menghindari full-table scan dan subquery berulang saat menarik laporan keuangan konsolidasi lintas SKPD.',
      sqlBeforeLabel: 'Sebelum Optimasi (Full Scan + Subquery)',
      sqlAfterLabel: 'Sesudah Optimasi (Composite Index + JOIN)',
      btnRunSim: 'Jalankan Simulasi',
      pipe1Title: 'Operasional Unit BLUD',
      pipe1Desc: 'Pencatatan pendapatan & belanja harian pada RSUD serta Puskesmas melalui aplikasi web SIMBLUD.',
      pipe2Title: 'Pemetaan Kode Rekening',
      pipe2Desc: 'Penyelarasan kode rekening akuntansi BLUD dengan klasifikasi belanja & pendapatan daerah terbaru.',
      pipe3Title: 'Validasi & Rekonsiliasi',
      pipe3Desc: 'Pengecekan kesesuaian saldo melalui query MySQL dan rekonsiliasi Excel sebelum pelaporan konsolidasi.',
      pipe4Title: 'Sinkronisasi Sistem Pemda',
      pipe4Desc: 'Alur pelaporan terstruktur dan terintegrasi dengan Sistem Informasi Pemerintah Daerah (Kab. Sinjai & Jeneponto).',
      audit1Title: 'Pengorganisasian Data Pemeriksaan BPK',
      audit1Desc: 'Menyiapkan data transaksi anggaran, realisasi, serta daftar aset daerah agar mudah ditelusuri auditor.',
      audit2Title: 'Verifikasi Selisih & Rekonsiliasi',
      audit2Desc: 'Menelusuri ketidaksesuaian catatan antar modul aplikasi menggunakan analisis query MySQL dan Excel.',
      audit3Title: 'Kepatuhan Alur Aplikasi & Regulasi',
      audit3Desc: 'Memastikan alur kerja aplikasi dan output laporan mengikuti standar akuntansi sektor publik yang berlaku.',
      audit4Title: 'Komunikasi Langsung dengan Auditor & Developer',
      audit4Desc: 'Menjelaskan alur data kepada auditor sekaligus mengkoordinasikan perbaikan teknis dengan tim programmer.',
      projEyebrow: 'Portofolio Sistem Daerah',
      projTitle: 'Projek Aplikasi Pemerintah Daerah yang Ditangani',
      projDesc: 'Filter berdasarkan wilayah kabupaten atau bidang sistem, lalu klik kartu projek untuk melihat detail teknis & perannya.',
      filterAll: 'Semua (5)',
      filterBlud: 'BLUD & Kesehatan',
      projSimakdaDesc: 'Sistem pengelolaan anggaran, penatausahaan keuangan, integrasi proses akuntansi, dan penyusunan laporan keuangan pemerintah daerah.',
      projSimbakdaDesc: 'Pengelolaan inventarisasi barang milik daerah, pencatatan aset & kekayaan daerah, serta rekonsiliasi data aset untuk audit BPK.',
      projBludRsudDesc: 'Aplikasi manajemen keuangan & akuntansi Badan Layanan Umum Daerah (RSUD) berbasis web yang terintegrasi dengan Sistem Informasi Pemerintah Daerah.',
      projBludPkmDesc: 'Sistem pengelolaan anggaran, akuntansi, dan pelaporan BLUD tingkat Puskesmas berbasis web yang terintegrasi dengan Sistem Informasi Pemerintah Daerah.',
      projSiapbosDesc: 'Sistem administrasi perencanaan, penatausahaan, dan pertanggungjawaban pengelolaan Dana Bantuan Operasional Sekolah (BOS) tingkat daerah.',
      btnProjectDetail: 'Lihat Detail Projek',
      skillsEyebrow: 'Kompetensi & Pendidikan',
      skillsTitle: 'Keahlian Inti, Perangkat Teknis & Latar Akademik',
      skillLevelCore: 'Keahlian Inti',
      skillNote1: 'Penyusunan query, indexing, SQLyog, MS SQL Server, troubleshooting selisih data, dan optimasi laporan.',
      skillNote2: 'Analisis transaksi APBD/BLUD/BOS, ekstraksi & migrasi data, serta format pelaporan pemerintah.',
      skillPublicAcct: 'Akuntansi Publik & Audit Support (BPK)',
      skillNote3: 'Kepatuhan standar akuntansi sektor publik, bimbingan teknis operator, serta pendampingan audit BPK.',
      toolsTitle: 'Tools & Teknologi',
      eduTitle: 'Pendidikan & Bahasa',
      eduGpa: 'IPK: 3.19 (Sangat Memuaskan)',
      langId: 'Bahasa Indonesia: Fasih',
      langEn: 'Bahasa Inggris: Dasar',
      expEyebrow: 'Rekam Jejak Karir',
      expTitle: 'Pengalaman Kerja Profesional',
      exp1Period: '04 September 2021 – 11 Juni 2026',
      exp1B1: 'Mengkoordinasikan dengan tim programmer untuk mengidentifikasi dan menyelesaikan masalah yang muncul dalam aplikasi.',
      exp1B2: 'Menyusun alur aplikasi yang efisien dan sesuai dengan peraturan yang berlaku.',
      exp1B3: 'Menyiapkan dan mengorganisir data yang diperlukan untuk audit oleh Badan Pemeriksa Keuangan (BPK).',
      exp2Role: 'Akuntan Keuangan',
      exp2Period: 'Juni 2014 – September 2020',
      exp2B1: 'Berkolaborasi dengan tim pengembang untuk memastikan pemahaman mendalam mengenai proses akuntansi, sehingga dapat diintegrasikan ke dalam perangkat lunak aplikasi secara efektif.',
      exp2B2: 'Bertanggung jawab atas pemeliharaan dan analisis catatan keuangan untuk memastikan akurasi dan kepatuhan terhadap standar akuntansi yang berlaku.',
      contactEyebrow: 'Kontak & Kolaborasi',
      contactTitle: 'Hubungi Saya',
      contactDesc: 'Terbuka untuk kolaborasi sistem informasi pemerintah daerah, optimasi database MySQL, analisis alur akuntansi aplikasi, dan dukungan data audit.',
      btnCopy: 'Salin',
      btnSendEmail: 'Kirim Email',
      contactLocTitle: 'Domisili',
      btnOpenClassic: 'Mode Cetak CV — Versi 1 (Sidebar 1 Hal)',
      btnOpenAts: 'Mode Cetak CV — Versi 2 (Eksekutif ATS 2 Hal)',
      previewHeading: 'Mode Cetak CV (A4)',
      cvVerClassicBtn: 'Versi 1: Klasik Sidebar (1 Hal)',
      cvVerAtsBtn: 'Versi 2: Eksekutif ATS (2 Hal)',
      btnPrintNow: 'Cetak / Simpan PDF',
      btnClosePreview: 'Tutup',
      cvContact: 'Kontak',
      cvSkills: 'Kemampuan',
      cvSkillPub: 'Akuntansi Publik',
      cvTools: 'Tools',
      cvLanguages: 'Bahasa',
      cvTagline: 'Spesialis IT · Optimasi Query MySQL · Analis Sistem Sektor Publik',
      cvProfile: 'Profil',
      cvProfileText:
        'Profesional di bidang Teknologi Informasi dengan spesialisasi dalam pengembangan aplikasi untuk pemerintah daerah (kabupaten/kota). Berpengalaman dalam pengolahan data menggunakan MySQL, termasuk penyusunan dan optimasi query untuk kebutuhan analisis dan pelaporan. Didukung dengan pemahaman akuntansi sektor publik serta pengalaman berinteraksi langsung dengan auditor dalam proses pemeriksaan data, menjadikan saya mampu menjembatani kebutuhan teknis dan administratif secara efektif.',
      cvExperience: 'Pengalaman Kerja',
      cvExp2Title: 'Akuntan Keuangan — Pemda PT. Murfa Surya Mahardhika',
      cvProjects: 'Projek Sistem Pemerintah Daerah',
      cvTblSys: 'Sistem',
      cvTblDesc: 'Deskripsi',
      cvTblRegion: 'Daerah',
      cvProj1: 'Sistem Informasi Manajemen Anggaran & Akuntansi Keuangan Daerah',
      cvProj2: 'Sistem Informasi Manajemen Barang, Aset dan Kekayaan Daerah',
      cvProj3: 'Sistem Informasi Manajemen BLUD berbasis web terintegrasi Sistem Informasi Pemerintah Daerah',
      cvProj4: 'Sistem Informasi Manajemen BLUD berbasis web terintegrasi Sistem Informasi Pemerintah Daerah',
      cvProj5: 'Sistem Informasi Administrasi Pengelolaan Dana BOS',
      cvEducation: 'Pendidikan',
      atsDomicile: 'Domisili Kab. Bogor, Jawa Barat',
      atsSummaryTitle: 'DESKRIPSI DIRI',
      atsSummaryBody:
        'Spesialis Data Keuangan & Ekosistem Sistem Informasi Manajemen Keuangan Daerah dengan pengalaman lebih dari 10 tahun dalam pengembangan, pengujian logika akuntansi, dan pengelolaan basis data relasional (MySQL) untuk sektor publik. Memiliki rekam jejak teruji dalam menangani dan mengimplementasikan suite aplikasi keuangan serta penatausahaan daerah, termasuk <strong>SIMAKDA, SIMBAKDA, SIAPBOS, dan SIMBLUD</strong>. Terampil dalam menjembatani tim pengembang perangkat lunak dengan regulasi keuangan daerah, mengoptimalkan query database, menyelesaikan selisih data antar-sistem, serta memimpin pendampingan teknis audit BPK.',
      atsSkillsTitle: 'KEAHLIAN SPESIFIK',
      atsSkill1: '<strong>Pengelolaan Database & SQL:</strong> MySQL Query Optimization, SQLyog, MS SQL Server, Troubleshooting Selisih Data, Data Extraction, Migration & Reporting.',
      atsSkill2: '<strong>Ekosistem Aplikasi Daerah & BLUD:</strong> SIMAKDA (Akuntansi Keuangan Daerah), SIMBAKDA (Barang/Aset Daerah), SIAPBOS (Penatausahaan BOS), SIMBLUD (Manajemen Keuangan BLUD).',
      atsSkill3: '<strong>Sistem & Logika Akuntansi:</strong> Akuntansi Keuangan Daerah (APBD), Akuntansi BLUD, Penatausahaan BOS, Rekonsiliasi Aset & Laporan Keuangan, Verifikasi Jurnal & Saldo.',
      atsSkill4: '<strong>Teknologi Web & Pemrograman:</strong> PHP, HTML, CSS, Pemahaman Arsitektur & Alur Sistem Web/CodeIgniter.',
      atsSkill5: '<strong>Audit & Manajemen Kepatuhan:</strong> Pendampingan Audit BPK, Verifikasi & Validasi Input Data, Compliance Check Regulasi Keuangan Daerah & BLUD.',
      atsSkill6: '<strong>Manajemen Tim & Alat:</strong> Supervisi Tim Software Developer, Bimbingan Teknis & Pelatihan Operator/Bendahara/Pengurus Barang, MS Excel (Pencocokan Data), MS Office.',
      atsExpTitle: 'PENGALAMAN KERJA',
      atsJob1Role: 'Supervisor 2 / Implementation & System Supervisor',
      atsJob1Date: '04 September 2021 – Juni 2026',
      atsJob1B1: 'Memimpin supervisi implementasi dan operasional suite aplikasi daerah mencakup <strong>SIMAKDA, SIMBAKDA, SIAPBOS, dan SIMBLUD</strong> agar berjalan optimal dan sesuai regulasi terbaru.',
      atsJob1B2: 'Mengkoordinasikan tim programmer dalam mengidentifikasi kendala teknis, memperbaiki bug logika sistem akuntansi, aset, dan BLUD, serta mengoptimalkan query database MySQL.',
      atsJob1B3: 'Memberikan bimbingan teknis dan pendampingan bagi operator Pemda, pengurus barang, pengelola BLUD, serta bendahara sekolah.',
      atsJob1B4: 'Mengorganisir, mengekstrak, dan menyajikan data keuangan serta aset dari seluruh aplikasi untuk mendukung kelancaran dan transparansi proses pemeriksaan audit BPK.',
      atsJob2Role: 'Akuntan Keuangan & Spesialis Logika Sistem SIMAKDA',
      atsJob2Date: 'Juni 2014 – September 2020',
      atsJob2B1: 'Fokus menangani dan mengelola pengimplementasian aplikasi <strong>SIMAKDA</strong> (Sistem Informasi Manajemen Akuntansi Keuangan Daerah).',
      atsJob2B2: 'Berkolaborasi langsung dengan tim software developer dalam memetakan alur akuntansi APBD dan aturan keuangan daerah ke dalam struktur database serta logika sistem SIMAKDA.',
      atsJob2B3: 'Menganalisis dan menginvestigasi query database MySQL/SQLyog untuk melacak serta mengoreksi selisih data anggaran, jurnal transaksi, maupun laporan keuangan daerah.',
      atsJob2B4: 'Menyusun modul panduan dan memberikan bimbingan teknis serta pelatihan kepada operator Pemda dalam mengoperasikan aplikasi SIMAKDA.',
      atsJob2B5: 'Melakukan pemeliharaan dan validasi data secara berkala guna menjamin integritas data keuangan pada sistem SIMAKDA.',
      atsPage1: 'Halaman 1 dari 2',
      atsPortfolioTitle: 'PORTFOLIO & EKOSISTEM APLIKASI',
      atsApp1Title: 'SIMAKDA (Sistem Informasi Manajemen Akuntansi Keuangan Daerah) — Kab. Jeneponto, Sinjai & Enrekang:',
      atsApp1Body: 'Pengembangan, pengujian logika transaksi akuntansi APBD, pemetaan database, konsolidasi laporan keuangan daerah, dan penanganan kendala sistem (PT. Murfa Surya Mahardhika & CV. Tirta Mahardika Utama).',
      atsApp2Title: 'SIMBAKDA (Sistem Informasi Manajemen Barang, Aset & Kekayaan Daerah) — Kab. Sinjai & Enrekang:',
      atsApp2Body: 'Pengelolaan sistem penatausahaan aset/barang milik daerah, pelacakan inventarisasi, penyusutan aset, serta rekonsiliasi data barang dengan laporan keuangan daerah (CV. Tirta Mahardika Utama).',
      atsApp3Title: 'SIAPBOS (Sistem Informasi Administrasi Pengelolaan Dana BOS) — Kab. Sinjai:',
      atsApp3Body: 'Pengelolaan dan pengawasan sistem akuntansi khusus entitas pendidikan/sekolah, pencatatan transaksi penerimaan/pengeluaran dana BOS, serta rekapitulasi laporan pertanggungjawaban (CV. Tirta Mahardika Utama).',
      atsApp4Title: 'SIMBLUD RSUD & PUSKESMAS (Sistem Informasi Manajemen BLUD Terintegrasi Sistem Informasi Pemerintah Daerah) — Kab. Sinjai & Jeneponto:',
      atsApp4Body: 'Penerapan dan pengujian sistem akuntansi fleksibilitas keuangan BLUD berbasis web untuk Puskesmas (Kab. Sinjai) dan RSUD (Kab. Sinjai & Jeneponto), mencakup tata kelola anggaran pendapatan, belanja, dan pelaporan khusus BLUD (CV. Tirta Mahardika Utama).',
      atsEduTitle: 'PENDIDIKAN',
      atsGpa: 'IPK: 3.19 (Sangat Memuaskan)',
      atsExtraTitle: 'INFORMASI TAMBAHAN',
      atsExtra1: '<strong>Pencapaian Utama:</strong> Sukses mendampingi dan menyiapkan data sistem untuk seluruh aplikasi keuangan dan aset daerah (SIMAKDA, SIMBAKDA, SIAPBOS, SIMBLUD) dalam beberapa periode pemeriksaan audit BPK dengan akurasi tinggi.',
      atsExtra2: '<strong>Penguasaan Tools & Aplikasi:</strong> SQLyog, MySQL, MS SQL Server, MS Excel, PHP/CodeIgniter, HTML, CSS, Suite SIMAKDA, SIMBAKDA, SIAPBOS, SIMBLUD.',
      atsExtra3: '<strong>Kemampuan Bahasa:</strong> Bahasa Indonesia (Fasih/Native), Bahasa Inggris (Dasar Pasif).',
      atsPage2: 'Halaman 2 dari 2',
      modalOverview: 'Ringkasan Sistem',
      modalScope: 'Kontribusi & Cakupan Teknis',
      modalRegions: 'Wilayah Implementasi'
    },
    en: {
      brandRole: 'IT & Public Sector System Analyst',
      navAbout: 'About',
      navWorkbench: 'Systems & SQL',
      navProjects: 'GovTech Projects',
      navSkills: 'Skills',
      navExp: 'Experience',
      navContact: 'Contact',
      btnPrintMode: 'CV Print Mode',
      heroBadge: 'Local Government Application Specialist (Regency/City)',
      heroSubtitle:
        'IT Professional with over <strong>10 years</strong> of experience in <strong>MySQL data processing & query optimization</strong>, public sector application workflow analysis, and <strong>BPK audit data support</strong>.',
      ctaProjects: 'Explore 5 GovTech Projects',
      ctaPrintCv: 'Preview & Print CV',
      cardRole: 'Supervisor 2 & System Analyst',
      specFocusLabel: 'Specialization',
      specFocusVal: 'Pemda Apps & MySQL',
      specExpLabel: 'Experience',
      specExpVal: '2014 – 2026 (10+ Yrs)',
      specSysLabel: 'Systems',
      specEduLabel: 'Education',
      specAuditLabel: 'Compliance',
      specAuditVal: 'Pemda Systems & BPK Audit',
      btnQuickPrint: 'Print CV',
      metricYears: 'Years in GovTech IT & Public Accounting',
      metricSystems: 'Regional Systems (SIMAKDA, SIMBAKDA, SIMBLUD, SIAPBOS)',
      metricRegions: 'Regencies Covered (Sinjai, Jeneponto, Enrekang)',
      metricAudit: 'Audit Data Structuring & Compliance Support',
      aboutEyebrow: 'Professional Profile',
      aboutTitle: 'Bridging Software Engineering & Public Sector Accounting',
      aboutDesc:
        'Combining hands-on MySQL database engineering with public sector financial regulation expertise to build accurate, fast, and audit-ready government systems.',
      pillar1Title: 'MySQL Data Processing & Optimization',
      pillar1Desc:
        'Designing complex SQL queries, indexing strategies, and tuning MySQL performance for large-scale transaction analytics and responsive reporting systems.',
      pillar2Title: 'System Workflows & Developer Coordination',
      pillar2Desc:
        'Translating regional government accounting regulations into efficient application workflows alongside programmers, including issue diagnosis and resolution.',
      pillar3Title: 'Public Accounting & BPK Audit Support',
      pillar3Desc:
        'Experienced interacting directly with auditors during data inspections, maintaining financial ledger accuracy, and organizing datasets for BPK audits.',
      wbEyebrow: 'Technical Workbench',
      wbTitle: 'How Systems & Data Are Engineered in Production',
      wbDesc:
        'Select a scenario below to inspect the technical approach for MySQL query tuning, BLUD-to-Regional System flow, and BPK audit readiness.',
      tabPemda: '02. BLUD & Regional System Flow',
      tabBpk: '03. BPK Audit Readiness',
      sqlSimTitle: 'Indexing & Query Structure Impact Simulation',
      sqlSimDesc:
        'Eliminating full-table scans and nested subqueries when aggregating consolidated financial reports across regional departments.',
      sqlBeforeLabel: 'Before Tuning (Full Scan + Subquery)',
      sqlAfterLabel: 'After Tuning (Composite Index + JOIN)',
      btnRunSim: 'Run Simulation',
      pipe1Title: 'BLUD Unit Operations',
      pipe1Desc: 'Daily revenue and expenditure recording at regional hospitals (RSUD) and clinics (Puskesmas) via SIMBLUD.',
      pipe2Title: 'Chart of Accounts Mapping',
      pipe2Desc: 'Aligning BLUD accounting codes with the latest regional government revenue and expenditure classifications.',
      pipe3Title: 'Validation & Reconciliation',
      pipe3Desc: 'Verifying ledger balances via MySQL queries and Excel reconciliation prior to consolidated reporting.',
      pipe4Title: 'Regional System Sync',
      pipe4Desc: 'Structured reporting pipeline synchronized with the Regional Government Information System (Sinjai & Jeneponto).',
      audit1Title: 'BPK Audit Dataset Organization',
      audit1Desc: 'Structuring budget transactions, realizations, and regional asset registers for effortless auditor traceability.',
      audit2Title: 'Variance Check & Reconciliation',
      audit2Desc: 'Tracing cross-module record discrepancies using targeted MySQL queries and Excel analysis.',
      audit3Title: 'Workflow & Regulatory Compliance',
      audit3Desc: 'Ensuring application flows and report outputs strictly adhere to public sector accounting standards.',
      audit4Title: 'Direct Auditor & Developer Liaison',
      audit4Desc: 'Explaining data lineage to auditors while coordinating technical fixes with the programming team.',
      projEyebrow: 'Regional Government Portfolio',
      projTitle: 'Government Systems Delivered & Maintained',
      projDesc: 'Filter by regency or system domain, then select any project card to inspect its technical scope and role.',
      filterAll: 'All (5)',
      filterBlud: 'BLUD & Healthcare',
      projSimakdaDesc: 'Core regional budget management, treasury administration, accounting workflow integration, and statutory financial reporting system.',
      projSimbakdaDesc: 'Regional fixed-asset inventory, wealth registration, and asset-to-ledger reconciliation system supporting BPK audits.',
      projBludRsudDesc: 'Web-based financial and accounting system for Regional Public Service Hospitals (RSUD) integrated with the Regional Government Information System.',
      projBludPkmDesc: 'Web-based BLUD budgeting, accounting, and reporting application for Community Health Centers integrated with the Regional Government Information System.',
      projSiapbosDesc: 'Administrative system for planning, bookkeeping, and accountability reporting of regional School Operational Assistance (BOS) funds.',
      btnProjectDetail: 'View Project Details',
      skillsEyebrow: 'Competencies & Education',
      skillsTitle: 'Core Capabilities, Technical Stack & Academic Background',
      skillLevelCore: 'Core Expertise',
      skillNote1: 'Query authoring, indexing, SQLyog, MS SQL Server, data discrepancy troubleshooting, and reporting optimization.',
      skillNote2: 'APBD/BLUD/BOS transaction analysis, data extraction & migration, and government reporting architecture.',
      skillPublicAcct: 'Public Accounting & Audit Support (BPK)',
      skillNote3: 'Public sector accounting compliance, operator technical coaching, and BPK audit support.',
      toolsTitle: 'Tools & Technologies',
      eduTitle: 'Education & Languages',
      eduGpa: 'GPA: 3.19 (Cum Laude / Very Satisfactory)',
      langId: 'Indonesian: Fluent',
      langEn: 'English: Basic',
      expEyebrow: 'Career History',
      expTitle: 'Professional Experience',
      exp1Period: 'September 4, 2021 – June 11, 2026',
      exp1B1: 'Coordinated with the programming team to identify and resolve issues occurring within applications.',
      exp1B2: 'Designed efficient application workflows compliant with applicable government regulations.',
      exp1B3: 'Prepared and organized datasets required for audits by the Audit Board of Indonesia (BPK).',
      exp2Role: 'Financial Accountant',
      exp2Period: 'June 2014 – September 2020',
      exp2B1: 'Collaborated with the development team to ensure deep understanding of accounting processes for effective integration into software applications.',
      exp2B2: 'Responsible for maintaining and analyzing financial records to guarantee accuracy and compliance with accounting standards.',
      contactEyebrow: 'Contact & Collaboration',
      contactTitle: 'Get in Touch',
      contactDesc: 'Open for regional government information system projects, MySQL optimization, accounting workflow analysis, and audit data support.',
      btnCopy: 'Copy',
      btnSendEmail: 'Send Email',
      contactLocTitle: 'Location',
      btnOpenClassic: 'CV Print Mode — Version 1 (Sidebar 1 Page)',
      btnOpenAts: 'CV Print Mode — Version 2 (Executive ATS 2 Pages)',
      previewHeading: 'CV Print Mode (A4)',
      cvVerClassicBtn: 'Version 1: Classic Sidebar (1 Pg)',
      cvVerAtsBtn: 'Version 2: Executive ATS (2 Pgs)',
      btnPrintNow: 'Print / Save PDF',
      btnClosePreview: 'Close',
      cvContact: 'Contact',
      cvSkills: 'Skills',
      cvSkillPub: 'Public Accounting',
      cvTools: 'Tools',
      cvLanguages: 'Languages',
      cvTagline: 'IT Specialist · MySQL Query Optimization · Public Sector System Analyst',
      cvProfile: 'Profile',
      cvProfileText:
        'Information Technology professional specializing in local government (regency/city) application development. Experienced in MySQL data processing, including query authoring and optimization for analytics and reporting. Supported by a strong background in public sector accounting and direct auditor interaction during data inspections, effectively bridging technical and administrative requirements.',
      cvExperience: 'Experience',
      cvExp2Title: 'Financial Accountant — Pemda PT. Murfa Surya Mahardhika',
      cvProjects: 'Regional Government Systems',
      cvTblSys: 'System',
      cvTblDesc: 'Description',
      cvTblRegion: 'Regions',
      cvProj1: 'Regional Budget & Financial Accounting Management Information System',
      cvProj2: 'Regional Goods, Assets & Wealth Management Information System',
      cvProj3: 'Web-based BLUD Management System integrated with Regional Government Information System',
      cvProj4: 'Web-based BLUD Management System integrated with Regional Government Information System',
      cvProj5: 'School Operational Assistance (BOS) Fund Administration System',
      cvEducation: 'Education',
      atsDomicile: 'Bogor Regency, West Java',
      atsSummaryTitle: 'PROFESSIONAL SUMMARY',
      atsSummaryBody:
        'Financial Data & Regional Financial Management Information Systems Specialist with over 10 years of experience in development, accounting logic testing, and relational database management (MySQL) for the public sector. Proven track record in delivering and operating regional financial & administration suites including <strong>SIMAKDA, SIMBAKDA, SIAPBOS, and SIMBLUD</strong>. Skilled at bridging software engineering teams with regional financial regulations, optimizing database queries, resolving cross-system data discrepancies, and leading BPK audit technical support.',
      atsSkillsTitle: 'SPECIFIC SKILLS',
      atsSkill1: '<strong>Database & SQL Management:</strong> MySQL Query Optimization, SQLyog, MS SQL Server, Data Discrepancy Troubleshooting, Data Extraction, Migration & Reporting.',
      atsSkill2: '<strong>Regional & BLUD App Ecosystem:</strong> SIMAKDA (Regional Financial Accounting), SIMBAKDA (Regional Goods/Assets), SIAPBOS (BOS Administration), SIMBLUD (BLUD Financial Management).',
      atsSkill3: '<strong>Accounting Systems & Logic:</strong> Regional Government Accounting (APBD), BLUD Accounting, BOS Administration, Asset & Financial Reconciliation, Journal & Balance Verification.',
      atsSkill4: '<strong>Web Technology & Development:</strong> PHP, HTML, CSS, Understanding of Web/CodeIgniter System Architecture & Workflows.',
      atsSkill5: '<strong>Audit & Compliance Management:</strong> BPK Audit Support, Data Input Verification & Validation, Regional & BLUD Regulatory Compliance Checks.',
      atsSkill6: '<strong>Team & Tools Management:</strong> Software Developer Supervision, Technical Guidance & Training for Operators/Treasurers/Asset Officers, MS Excel (Data Matching), MS Office.',
      atsExpTitle: 'WORK EXPERIENCE',
      atsJob1Role: 'Supervisor 2 / Implementation & System Supervisor',
      atsJob1Date: 'September 4, 2021 – June 2026',
      atsJob1B1: 'Led implementation and operational supervision for regional application suites covering <strong>SIMAKDA, SIMBAKDA, SIAPBOS, and SIMBLUD</strong> to ensure optimal performance and regulatory compliance.',
      atsJob1B2: 'Coordinated programming teams in diagnosing technical issues, fixing accounting/asset/BLUD logic bugs, and optimizing MySQL database queries.',
      atsJob1B3: 'Delivered technical guidance and hands-on training for local government operators, asset officers, BLUD managers, and school treasurers.',
      atsJob1B4: 'Organized, extracted, and presented financial and asset datasets from all applications to support smooth and transparent BPK audit inspections.',
      atsJob2Role: 'Financial Accountant & SIMAKDA System Logic Specialist',
      atsJob2Date: 'June 2014 – September 2020',
      atsJob2B1: 'Focused on managing and operating the implementation of <strong>SIMAKDA</strong> (Regional Financial Accounting Management Information System).',
      atsJob2B2: 'Collaborated directly with software developers to map APBD accounting workflows and regional financial rules into SIMAKDA database schemas and logic.',
      atsJob2B3: 'Analyzed and investigated MySQL/SQLyog queries to trace and correct discrepancies in budget data, transaction journals, and regional financial statements.',
      atsJob2B4: 'Authored user guide modules and provided technical training to regional government operators on using SIMAKDA.',
      atsJob2B5: 'Performed periodic data maintenance and validation to ensure financial data integrity across SIMAKDA.',
      atsPage1: 'Page 1 of 2',
      atsPortfolioTitle: 'PORTFOLIO & APPLICATION ECOSYSTEM',
      atsApp1Title: 'SIMAKDA (Regional Financial Accounting Management System) — Jeneponto, Sinjai & Enrekang:',
      atsApp1Body: 'Development, APBD accounting transaction logic testing, database mapping, regional financial statement consolidation, and system issue resolution (PT. Murfa Surya Mahardhika & CV. Tirta Mahardika Utama).',
      atsApp2Title: 'SIMBAKDA (Regional Goods, Assets & Wealth Management System) — Sinjai & Enrekang:',
      atsApp2Body: 'Management of regional fixed-asset administration, inventory tracking, asset depreciation, and reconciliation of asset data with regional financial reports (CV. Tirta Mahardika Utama).',
      atsApp3Title: 'SIAPBOS (School Operational Assistance / BOS Fund Administration System) — Sinjai:',
      atsApp3Body: 'Administration and supervision of school entity accounting systems, BOS fund receipt/disbursement recording, and accountability reporting recapitulation (CV. Tirta Mahardika Utama).',
      atsApp4Title: 'SIMBLUD RSUD & PUSKESMAS (Web-Based BLUD Management System Integrated with Regional Government System) — Sinjai & Jeneponto:',
      atsApp4Body: 'Deployment and testing of web-based BLUD financial flexibility accounting systems for Puskesmas (Sinjai) and RSUD Hospitals (Sinjai & Jeneponto), covering BLUD revenue, expenditure, and specialized reporting (CV. Tirta Mahardika Utama).',
      atsEduTitle: 'EDUCATION',
      atsGpa: 'GPA: 3.19 (Very Satisfactory)',
      atsExtraTitle: 'ADDITIONAL INFORMATION',
      atsExtra1: '<strong>Key Achievement:</strong> Successfully supported and prepared system datasets for all regional financial and asset applications (SIMAKDA, SIMBAKDA, SIAPBOS, SIMBLUD) across multiple BPK audit periods with high accuracy.',
      atsExtra2: '<strong>Tools & Applications:</strong> SQLyog, MySQL, MS SQL Server, MS Excel, PHP/CodeIgniter, HTML, CSS, Suite SIMAKDA, SIMBAKDA, SIAPBOS, SIMBLUD.',
      atsExtra3: '<strong>Languages:</strong> Indonesian (Fluent/Native), English (Basic Passive).',
      atsPage2: 'Page 2 of 2',
      modalOverview: 'System Overview',
      modalScope: 'Technical Contributions & Scope',
      modalRegions: 'Implementation Regions'
    }
  };

  let currentLang = localStorage.getItem('myp_lang') || 'id';
  let currentTheme = localStorage.getItem('myp_theme') ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  let activeProjectKey = null;

  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');
  const langToggle = document.getElementById('lang-toggle');
  const previewLangBtn = document.getElementById('preview-lang-btn');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const scrollProgress = document.getElementById('scroll-progress');
  const toastEl = document.getElementById('toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  // Theme Management
  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('myp_theme', theme);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'light' ? 'block' : 'none';
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#070b12' : '#f4f7f9');
    }
  }

  applyTheme(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  // Language Management
  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    localStorage.setItem('myp_lang', lang);
    if (langToggle) {
      langToggle.textContent = lang.toUpperCase();
    }
    if (previewLangBtn) {
      previewLangBtn.textContent = lang === 'id' ? 'Bahasa: ID' : 'Language: EN';
    }

    const dict = I18N[lang] || I18N.id;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    updateProjectCount();
    if (activeProjectKey) {
      renderProjectModal(activeProjectKey);
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const next = currentLang === 'id' ? 'en' : 'id';
      applyLanguage(next);
      showToast(next === 'id' ? 'Bahasa diubah ke Indonesia' : 'Language switched to English');
    });
  }

  if (previewLangBtn) {
    previewLangBtn.addEventListener('click', () => {
      const next = currentLang === 'id' ? 'en' : 'id';
      applyLanguage(next);
    });
  }

  // Mobile Menu Drawer
  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      setDrawer(!isOpen);
    });

    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setDrawer(false));
    });
  }

  // Scroll Progress + Active Nav Highlight
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });

    observedSections.forEach((sec) => navObserver.observe(sec));

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  // Workbench Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `panel-${target}`);
      });
    });
  });

  // SQL Simulation Interaction
  const runSqlSimBtn = document.getElementById('run-sql-sim');
  const sqlBeforeBar = document.getElementById('sql-before-bar');
  const sqlAfterBar = document.getElementById('sql-after-bar');
  const sqlBeforeTime = document.getElementById('sql-before-time');
  const sqlAfterTime = document.getElementById('sql-after-time');
  const sqlSimStatus = document.getElementById('sql-sim-status');

  if (runSqlSimBtn && sqlBeforeBar && sqlAfterBar) {
    runSqlSimBtn.addEventListener('click', () => {
      sqlBeforeBar.style.width = '6%';
      sqlAfterBar.style.width = '6%';
      sqlSimStatus.textContent = currentLang === 'id'
        ? 'Status: Menjalankan EXPLAIN ANALYZE...'
        : 'Status: Running EXPLAIN ANALYZE...';

      window.setTimeout(() => {
        const beforeVal = (4.5 + Math.random() * 0.7).toFixed(2);
        const afterVal = (0.11 + Math.random() * 0.06).toFixed(2);
        const speedup = Math.round(Number(beforeVal) / Number(afterVal));

        sqlBeforeTime.textContent = `${beforeVal} s`;
        sqlAfterTime.textContent = `${afterVal} s`;
        sqlBeforeBar.style.width = '92%';
        sqlAfterBar.style.width = '11%';
        sqlSimStatus.textContent = currentLang === 'id'
          ? `Status: ${speedup}x lebih cepat dengan Composite Index`
          : `Status: ${speedup}x faster via Composite Index`;
      }, 220);
    });
  }

  // Project Filter Pills
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const projectCountEl = document.getElementById('project-count');
  let activeFilter = 'all';

  function updateProjectCount() {
    if (!projectCountEl) return;
    const visible = Array.from(projectCards).filter((c) => !c.classList.contains('hidden-card')).length;
    const total = projectCards.length;
    projectCountEl.textContent = currentLang === 'id'
      ? `Menampilkan ${visible} dari ${total} projek`
      : `Showing ${visible} of ${total} projects`;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const tags = (card.getAttribute('data-tags') || '').split(/\s+/);
        const match = activeFilter === 'all' || tags.includes(activeFilter);
        card.classList.toggle('hidden-card', !match);
        if (match) {
          card.classList.add('visible');
        }
      });

      updateProjectCount();
    });
  });

  // Project Detail Modal
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCode = document.getElementById('modal-code');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalRegions = document.getElementById('modal-regions');
  const modalStack = document.getElementById('modal-stack');

  function renderProjectModal(key) {
    const data = PROJECTS_DATA[key];
    if (!data || !modalBackdrop) return;
    activeProjectKey = key;

    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle[currentLang] || data.subtitle.id;
    modalDesc.textContent = data.desc[currentLang] || data.desc.id;

    modalHighlights.innerHTML = '';
    (data.highlights[currentLang] || data.highlights.id).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalRegions.innerHTML = '';
    data.regions.forEach((reg) => {
      const span = document.createElement('span');
      span.className = 'region-tag';
      span.textContent = reg;
      modalRegions.appendChild(span);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'region-tag';
      span.textContent = tech;
      modalStack.appendChild(span);
    });
  }

  function openProjectModal(key) {
    renderProjectModal(key);
    if (modalBackdrop) {
      modalBackdrop.classList.add('open');
      bodyEl.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
    }
  }

  function closeProjectModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('open');
      bodyEl.style.overflow = '';
      activeProjectKey = null;
    }
  }

  document.querySelectorAll('.detail-link[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }

  // Copy to Clipboard
  document.querySelectorAll('.copy-trigger[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(currentLang === 'id' ? `Disalin: ${text}` : `Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // Dedicated CV Print Mode & Preview (2 Versions: classic | ats)
  let currentCvVersion = localStorage.getItem('myp_cv_version') || 'classic';
  const cvVersionBtns = document.querySelectorAll('.cv-ver-btn[data-cv-pick]');

  function applyCvVersion(ver) {
    currentCvVersion = ver === 'ats' ? 'ats' : 'classic';
    bodyEl.setAttribute('data-cv-version', currentCvVersion);
    localStorage.setItem('myp_cv_version', currentCvVersion);
    cvVersionBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cv-pick') === currentCvVersion);
    });
  }

  applyCvVersion(currentCvVersion);

  cvVersionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = btn.getAttribute('data-cv-pick');
      applyCvVersion(picked);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  function openCvPreview(optionalVersion) {
    if (optionalVersion) applyCvVersion(optionalVersion);
    bodyEl.classList.add('cv-preview-mode');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeCvPreview() {
    bodyEl.classList.remove('cv-preview-mode');
  }

  ['open-cv-preview', 'hero-cv-preview', 'mobile-cv-preview'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => openCvPreview());
  });

  const footerClassicBtn = document.getElementById('footer-cv-classic');
  if (footerClassicBtn) footerClassicBtn.addEventListener('click', () => openCvPreview('classic'));

  const footerAtsBtn = document.getElementById('footer-cv-ats');
  if (footerAtsBtn) footerAtsBtn.addEventListener('click', () => openCvPreview('ats'));

  const closePreviewBtn = document.getElementById('close-cv-preview');
  if (closePreviewBtn) {
    closePreviewBtn.addEventListener('click', closeCvPreview);
  }

  const previewPrintTrigger = document.getElementById('preview-print-trigger');
  if (previewPrintTrigger) {
    previewPrintTrigger.addEventListener('click', () => window.print());
  }

  const directPrintBtn = document.getElementById('direct-print-btn');
  if (directPrintBtn) {
    directPrintBtn.addEventListener('click', () => openCvPreview());
  }

  // Escape key closes modal, CV preview, or cover letter preview
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalBackdrop && modalBackdrop.classList.contains('open')) {
        closeProjectModal();
      } else if (hubModal && hubModal.classList.contains('open')) {
        closeHubModal();
      } else if (bodyEl.classList.contains('letter-preview-mode')) {
        closeLetterPreview();
      } else if (bodyEl.classList.contains('cv-preview-mode')) {
        closeCvPreview();
      }
    }
  });

  // =========================================================================
  // PRIVATE CAREER HUB (USER-DEFINED PIN + GOOGLE DRIVE + COVER LETTER)
  // =========================================================================
  const HUB_STORAGE_KEY = 'myp_private_hub_v1';
  const DEFAULT_DOCS = [
    {
      id: 'ijazah-d3',
      title: 'Ijazah & Transkrip Nilai D3 (UIKA Bogor)',
      category: 'Ijazah & Transkrip',
      url: ''
    },
    {
      id: 'paklaring-tirta',
      title: 'Paklaring — CV. Tirta Mahardika Utama (04 Sep 2021 – Jun 2026)',
      category: 'Paklaring',
      url: ''
    },
    {
      id: 'paklaring-murfa',
      title: 'Paklaring — PT. Murfa Surya Mahardhika (Jun 2014 – Sep 2020)',
      category: 'Paklaring',
      url: ''
    },
    {
      id: 'ktp-pendukung',
      title: 'Berkas Identitas & Pendukung Lainnya (Google Drive Folder)',
      category: 'Lainnya',
      url: ''
    }
  ];

  async function hashPin(pinText) {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(`myp-hub::${pinText}`);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return `plain::${pinText}`;
  }

  function loadHubState() {
    try {
      const raw = localStorage.getItem(HUB_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          pinHash: typeof parsed.pinHash === 'string' && parsed.pinHash.length > 0 ? parsed.pinHash : null,
          docs: Array.isArray(parsed.docs) && parsed.docs.length ? parsed.docs : [...DEFAULT_DOCS]
        };
      }
    } catch {
      // fallback to empty PIN setup
    }
    return { pinHash: null, docs: [...DEFAULT_DOCS] };
  }

  let hubState = loadHubState();
  let hubUnlocked = false;

  function saveHubState() {
    localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(hubState));
  }

  const hubModal = document.getElementById('private-hub-modal');
  const hubCloseBtn = document.getElementById('hub-close-btn');
  const hubLockBtn = document.getElementById('hub-lock-btn');
  const hubPinView = document.getElementById('hub-pin-view');
  const hubUnlockedView = document.getElementById('hub-unlocked-view');
  const hubPinForm = document.getElementById('hub-pin-form');
  const hubPinInput = document.getElementById('hub-pin-input');
  const hubPinHeading = document.getElementById('hub-pin-heading');
  const hubPinDesc = document.getElementById('hub-pin-desc');
  const hubPinSubmit = document.getElementById('hub-pin-submit');
  const hubPinHint = document.getElementById('hub-pin-hint');
  const hubPinError = document.getElementById('hub-pin-error');
  const hubDocList = document.getElementById('hub-doc-list');
  const hubAddDocForm = document.getElementById('hub-add-doc-form');
  const docTitleInput = document.getElementById('doc-title-input');
  const docCategoryInput = document.getElementById('doc-category-input');
  const docUrlInput = document.getElementById('doc-url-input');
  const hubChangePinForm = document.getElementById('hub-change-pin-form');
  const newPinInput = document.getElementById('new-pin-input');
  const confirmPinInput = document.getElementById('confirm-pin-input');

  function renderHubDocs() {
    if (!hubDocList) return;
    hubDocList.innerHTML = '';

    hubState.docs.forEach((doc) => {
      const row = document.createElement('div');
      row.className = 'hub-doc-item';

      const meta = document.createElement('div');
      meta.className = 'hub-doc-meta';

      const cat = document.createElement('span');
      cat.className = 'hub-doc-cat';
      cat.textContent = doc.category;

      const title = document.createElement('strong');
      title.textContent = doc.title;

      const urlText = document.createElement('span');
      urlText.className = 'hub-doc-url';
      urlText.textContent = doc.url ? doc.url : 'Belum diisi — tempel link Google Drive Anda di bawah atau klik Atur';

      meta.appendChild(cat);
      meta.appendChild(title);
      meta.appendChild(urlText);

      const actions = document.createElement('div');
      actions.className = 'hub-doc-actions';

      if (doc.url) {
        const openLink = document.createElement('a');
        openLink.href = doc.url;
        openLink.target = '_blank';
        openLink.rel = 'noopener noreferrer';
        openLink.className = 'btn btn-primary';
        openLink.style.padding = '0.45rem 0.85rem';
        openLink.style.fontSize = '0.78rem';
        openLink.textContent = 'Buka / Unduh';
        actions.appendChild(openLink);
      } else {
        const setBtn = document.createElement('button');
        setBtn.type = 'button';
        setBtn.className = 'btn btn-cv';
        setBtn.style.padding = '0.45rem 0.85rem';
        setBtn.style.fontSize = '0.78rem';
        setBtn.textContent = 'Atur Link';
        setBtn.addEventListener('click', () => {
          docTitleInput.value = doc.title;
          docCategoryInput.value = doc.category;
          docUrlInput.focus();
          showToast('Tempel URL Google Drive untuk berkas ini lalu klik Simpan Tautan');
        });
        actions.appendChild(setBtn);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-secondary';
      delBtn.style.padding = '0.45rem 0.7rem';
      delBtn.style.fontSize = '0.78rem';
      delBtn.textContent = 'Hapus';
      delBtn.addEventListener('click', () => {
        hubState.docs = hubState.docs.filter((d) => d.id !== doc.id);
        saveHubState();
        renderHubDocs();
        showToast('Tautan berkas dihapus');
      });
      actions.appendChild(delBtn);

      row.appendChild(meta);
      row.appendChild(actions);
      hubDocList.appendChild(row);
    });
  }

  function syncHubAuthView() {
    if (!hubPinView || !hubUnlockedView) return;
    hubPinView.style.display = hubUnlocked ? 'none' : 'block';
    hubUnlockedView.style.display = hubUnlocked ? 'block' : 'none';
    if (hubLockBtn) hubLockBtn.style.display = hubUnlocked ? 'inline-flex' : 'none';
    if (hubUnlocked) {
      renderHubDocs();
    } else if (hubPinInput) {
      const hasPin = Boolean(hubState.pinHash);
      if (hubPinHeading) {
        hubPinHeading.textContent = hasPin ? 'Masukkan PIN Ruang Pribadi' : 'Buat PIN Baru Ruang Pribadi';
      }
      if (hubPinDesc) {
        hubPinDesc.textContent = hasPin
          ? 'Folder berkas asli Anda tetap aman di Google Drive pribadi (Restricted). Masukkan PIN Anda untuk membuka panel tautan berkas & pembuat surat lamaran.'
          : 'Belum ada PIN pada perangkat ini. Silakan buat PIN pribadi Anda (minimal 4 digit/karakter) untuk mengunci ruang berkas di browser ini.';
      }
      if (hubPinSubmit) {
        hubPinSubmit.textContent = hasPin ? 'Buka' : 'Buat PIN & Masuk';
      }
      if (hubPinHint) {
        hubPinHint.textContent = hasPin
          ? 'Akses khusus pemilik portofolio. Data tautan tersimpan lokal di browser perangkat ini.'
          : 'Tidak ada PIN bawaan — PIN yang Anda buat hanya disimpan dalam bentuk hash di browser perangkat ini.';
      }
      hubPinInput.placeholder = hasPin ? 'Masukkan PIN Anda' : 'Buat PIN baru (min. 4 digit)';
      hubPinInput.value = '';
      if (hubPinError) hubPinError.style.display = 'none';
      window.setTimeout(() => hubPinInput.focus(), 60);
    }
  }

  function openHubModal() {
    if (!hubModal) return;
    hubModal.classList.add('open');
    bodyEl.style.overflow = 'hidden';
    syncHubAuthView();
  }

  function closeHubModal() {
    if (!hubModal) return;
    hubModal.classList.remove('open');
    bodyEl.style.overflow = '';
  }

  ['open-private-hub', 'mobile-private-hub', 'footer-private-hub', 'site-footer-hub'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openHubModal);
  });

  if (hubCloseBtn) hubCloseBtn.addEventListener('click', closeHubModal);
  if (hubModal) {
    hubModal.addEventListener('click', (e) => {
      if (e.target === hubModal) closeHubModal();
    });
  }

  if (hubLockBtn) {
    hubLockBtn.addEventListener('click', () => {
      hubUnlocked = false;
      syncHubAuthView();
      showToast('Ruang Pribadi dikunci kembali');
    });
  }

  if (hubPinForm) {
    hubPinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = (hubPinInput.value || '').trim();
      if (entered.length < 4) {
        if (hubPinError) {
          hubPinError.textContent = 'PIN minimal 4 digit atau karakter.';
          hubPinError.style.display = 'block';
        }
        hubPinInput.focus();
        return;
      }

      const enteredHash = await hashPin(entered);
      if (!hubState.pinHash) {
        hubState.pinHash = enteredHash;
        saveHubState();
        hubUnlocked = true;
        if (hubPinError) hubPinError.style.display = 'none';
        syncHubAuthView();
        showToast('PIN pribadi berhasil dibuat & ruang berkas terbuka');
        return;
      }

      if (enteredHash === hubState.pinHash) {
        hubUnlocked = true;
        if (hubPinError) hubPinError.style.display = 'none';
        syncHubAuthView();
        showToast('Ruang Berkas Pribadi terbuka');
      } else {
        if (hubPinError) {
          hubPinError.textContent = 'PIN tidak sesuai. Silakan coba lagi.';
          hubPinError.style.display = 'block';
        }
        hubPinInput.select();
      }
    });
  }

  // Hub Tabs
  const hubTabBtns = document.querySelectorAll('[data-hub-tab]');
  const hubPanels = document.querySelectorAll('.hub-panel');
  hubTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-hub-tab');
      hubTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      hubPanels.forEach((p) => p.classList.toggle('active', p.id === `hub-panel-${target}`));
    });
  });

  // Add or update Google Drive link
  if (hubAddDocForm) {
    hubAddDocForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = docTitleInput.value.trim();
      const category = docCategoryInput.value;
      const url = docUrlInput.value.trim();
      if (!title || !url) return;

      const existing = hubState.docs.find((d) => d.title.toLowerCase() === title.toLowerCase());
      if (existing) {
        existing.category = category;
        existing.url = url;
      } else {
        hubState.docs.unshift({
          id: `doc-${Date.now()}`,
          title,
          category,
          url
        });
      }

      saveHubState();
      renderHubDocs();
      hubAddDocForm.reset();
      showToast('Tautan Google Drive tersimpan');
    });
  }

  // Change PIN
  if (hubChangePinForm) {
    hubChangePinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = newPinInput.value.trim();
      const p2 = confirmPinInput.value.trim();
      if (p1.length < 4) {
        showToast('PIN minimal 4 karakter');
        return;
      }
      if (p1 !== p2) {
        showToast('Konfirmasi PIN tidak cocok');
        return;
      }
      hubState.pinHash = await hashPin(p1);
      saveHubState();
      hubChangePinForm.reset();
      showToast('PIN Ruang Pribadi berhasil diperbarui');
    });
  }

  // Export & Import Hub Backup JSON
  const exportHubBtn = document.getElementById('export-hub-btn');
  const importHubInput = document.getElementById('import-hub-input');

  if (exportHubBtn) {
    exportHubBtn.addEventListener('click', () => {
      const payload = JSON.stringify({ docs: hubState.docs, pinHash: hubState.pinHash }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ruang-berkas-yusup-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON berhasil diunduh');
    });
  }

  if (importHubInput) {
    importHubInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed.docs)) {
          hubState.docs = parsed.docs;
          if (typeof parsed.pinHash === 'string' && parsed.pinHash.length > 0) {
            hubState.pinHash = parsed.pinHash;
          }
          saveHubState();
          renderHubDocs();
          showToast('Data berkas berhasil dipulihkan');
        }
      } catch {
        showToast('File JSON tidak valid');
      }
      importHubInput.value = '';
    });
  }

  // Cover Letter Generator (Surat Lamaran Kerja A4)
  const ltrCompany = document.getElementById('ltr-company');
  const ltrPosition = document.getElementById('ltr-position');
  const ltrRecipient = document.getElementById('ltr-recipient');
  const ltrCityDate = document.getElementById('ltr-city-date');
  const ltrSource = document.getElementById('ltr-source');
  const ltrAttachListUi = document.getElementById('ltr-attach-list-ui');
  const ltrAttachCount = document.getElementById('ltr-attach-count');
  const newAttachInput = document.getElementById('new-attach-input');
  const addAttachBtn = document.getElementById('add-attach-btn');
  const presetAttachBtns = document.querySelectorAll('.ltr-chip-btn[data-preset-attach]');
  const ltrForm = document.getElementById('letter-form');
  const ltrPaperSize = document.getElementById('ltr-paper-size');
  const ltrExtra = document.getElementById('ltr-extra');
  const letterA4Doc = document.getElementById('letter-a4-doc');
  const letterPreviewTitle = document.getElementById('letter-preview-title');
  const paperPickBtns = document.querySelectorAll('.cv-ver-btn[data-paper-pick]');
  const openLetterPreviewBtn = document.getElementById('open-letter-preview-btn');
  const copyLetterTextBtn = document.getElementById('copy-letter-text-btn');
  const letterPrintNowBtn = document.getElementById('letter-print-now');
  const closeLetterPreviewBtn = document.getElementById('close-letter-preview');

  const ATTACH_STORAGE_KEY = 'myp_letter_attachments_v1';
  const DEFAULT_ATTACHMENTS = [
    { text: 'Daftar Riwayat Hidup (CV)', checked: true },
    { text: 'Fotokopi Ijazah D3 & Transkrip Nilai', checked: true },
    { text: 'Surat Keterangan Kerja (Paklaring)', checked: true },
    { text: 'KTP & Pasfoto Terbaru', checked: true }
  ];

  function loadAttachments() {
    try {
      const raw = localStorage.getItem(ATTACH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed
            .filter((item) => item && typeof item.text === 'string')
            .map((item) => ({ text: item.text, checked: Boolean(item.checked) }));
        }
      }
    } catch {
      // fallback
    }
    return DEFAULT_ATTACHMENTS.map((item) => ({ ...item }));
  }

  let attachmentsState = loadAttachments();

  function saveAttachments() {
    localStorage.setItem(ATTACH_STORAGE_KEY, JSON.stringify(attachmentsState));
  }

  function updateAttachCount() {
    if (!ltrAttachCount) return;
    const count = attachmentsState.filter((a) => a.checked && a.text.trim()).length;
    ltrAttachCount.textContent = `${count} terpilih`;
  }

  function renderAttachmentBuilder() {
    if (!ltrAttachListUi) return;
    ltrAttachListUi.innerHTML = '';

    let activeNumber = 0;
    attachmentsState.forEach((item, idx) => {
      if (item.checked && item.text.trim()) activeNumber += 1;

      const row = document.createElement('div');
      row.className = `ltr-attach-row${item.checked ? '' : ' unchecked'}`;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'ltr-attach-check';
      checkbox.checked = item.checked;
      checkbox.title = 'Sertakan lampiran ini';
      checkbox.addEventListener('change', () => {
        attachmentsState[idx].checked = checkbox.checked;
        saveAttachments();
        renderAttachmentBuilder();
      });

      const numSpan = document.createElement('span');
      numSpan.className = 'ltr-attach-num';
      numSpan.textContent = item.checked ? `${activeNumber}.` : '–';

      const textInput = document.createElement('input');
      textInput.type = 'text';
      textInput.className = 'ltr-attach-text';
      textInput.value = item.text;
      textInput.addEventListener('input', () => {
        attachmentsState[idx].text = textInput.value;
        saveAttachments();
        updateAttachCount();
      });

      const controls = document.createElement('div');
      controls.className = 'ltr-attach-controls';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'ltr-mini-btn';
      upBtn.textContent = '↑';
      upBtn.title = 'Naikkan urutan';
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', () => {
        if (idx === 0) return;
        const tmp = attachmentsState[idx - 1];
        attachmentsState[idx - 1] = attachmentsState[idx];
        attachmentsState[idx] = tmp;
        saveAttachments();
        renderAttachmentBuilder();
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'ltr-mini-btn';
      downBtn.textContent = '↓';
      downBtn.title = 'Turunkan urutan';
      downBtn.disabled = idx === attachmentsState.length - 1;
      downBtn.addEventListener('click', () => {
        if (idx >= attachmentsState.length - 1) return;
        const tmp = attachmentsState[idx + 1];
        attachmentsState[idx + 1] = attachmentsState[idx];
        attachmentsState[idx] = tmp;
        saveAttachments();
        renderAttachmentBuilder();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'ltr-mini-btn danger';
      delBtn.textContent = '✕';
      delBtn.title = 'Hapus lampiran';
      delBtn.addEventListener('click', () => {
        attachmentsState.splice(idx, 1);
        saveAttachments();
        renderAttachmentBuilder();
      });

      controls.appendChild(upBtn);
      controls.appendChild(downBtn);
      controls.appendChild(delBtn);

      row.appendChild(checkbox);
      row.appendChild(numSpan);
      row.appendChild(textInput);
      row.appendChild(controls);
      ltrAttachListUi.appendChild(row);
    });

    updateAttachCount();
  }

  function addAttachmentItem(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return;
    const existing = attachmentsState.find((a) => a.text.trim().toLowerCase() === clean.toLowerCase());
    if (existing) {
      existing.checked = true;
      showToast(`"${clean}" diaktifkan`);
    } else {
      attachmentsState.push({ text: clean, checked: true });
      showToast(`Lampiran ditambahkan: ${clean}`);
    }
    saveAttachments();
    renderAttachmentBuilder();
  }

  if (ltrForm) {
    ltrForm.addEventListener('submit', (e) => e.preventDefault());
  }

  if (addAttachBtn && newAttachInput) {
    addAttachBtn.addEventListener('click', () => {
      addAttachmentItem(newAttachInput.value);
      newAttachInput.value = '';
      newAttachInput.focus();
    });
    newAttachInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addAttachmentItem(newAttachInput.value);
        newAttachInput.value = '';
      }
    });
  }

  presetAttachBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      addAttachmentItem(btn.getAttribute('data-preset-attach'));
    });
  });

  renderAttachmentBuilder();

  const PAPER_SPECS = {
    a4: { label: 'A4 (210 × 297 mm)', cssSize: 'A4 portrait' },
    f4: { label: 'F4 / Folio (215 × 330 mm)', cssSize: '215mm 330mm' },
    letter: { label: 'Letter / Kuarto (216 × 279 mm)', cssSize: 'letter portrait' }
  };

  let currentPaperSize = localStorage.getItem('myp_letter_paper') || 'a4';
  let dynamicPageStyle = document.getElementById('dynamic-print-page-style');
  if (!dynamicPageStyle) {
    dynamicPageStyle = document.createElement('style');
    dynamicPageStyle.id = 'dynamic-print-page-style';
    document.head.appendChild(dynamicPageStyle);
  }

  function applyPaperSize(paperKey) {
    const key = PAPER_SPECS[paperKey] ? paperKey : 'a4';
    currentPaperSize = key;
    localStorage.setItem('myp_letter_paper', key);
    bodyEl.setAttribute('data-letter-paper', key);
    if (ltrPaperSize) ltrPaperSize.value = key;
    if (letterPreviewTitle) {
      letterPreviewTitle.textContent = `Pratinjau Surat Lamaran (${PAPER_SPECS[key].label})`;
    }
    paperPickBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-paper-pick') === key);
    });
    dynamicPageStyle.textContent = bodyEl.classList.contains('letter-preview-mode')
      ? `@media print { @page { size: ${PAPER_SPECS[key].cssSize}; margin: 0; } }`
      : '';
  }

  applyPaperSize(currentPaperSize);

  if (ltrPaperSize) {
    ltrPaperSize.addEventListener('change', () => applyPaperSize(ltrPaperSize.value));
  }

  paperPickBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyPaperSize(btn.getAttribute('data-paper-pick')));
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLetterData() {
    const attachments = attachmentsState
      .filter((item) => item.checked && item.text.trim())
      .map((item) => item.text.trim());

    return {
      company: (ltrCompany ? ltrCompany.value : '').trim() || 'Perusahaan / Instansi Tujuan',
      position: (ltrPosition ? ltrPosition.value : '').trim() || 'IT Specialist & System Analyst',
      recipient: (ltrRecipient ? ltrRecipient.value : '').trim() || 'HRD / Kepala Bagian Kepegawaian',
      cityDate: (ltrCityDate ? ltrCityDate.value : '').trim() || 'Bogor, 23 Desember 2026',
      source: (ltrSource ? ltrSource.value : '').trim() || 'informasi lowongan kerja resmi perusahaan',
      attachments,
      extra: (ltrExtra ? ltrExtra.value : '').trim()
    };
  }

  function renderLetterDocument() {
    if (!letterA4Doc) return;
    const d = getLetterData();
    const attachSection = d.attachments.length
      ? `<div>Sebagai bahan pertimbangan, bersama surat ini saya lampirkan:</div>
         <ol class="ltr-attach-list">${d.attachments.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`
      : '';
    const extraPara = d.extra ? `<p>${escapeHtml(d.extra)}</p>` : '';

    letterA4Doc.innerHTML = `
      <div class="ltr-date">${escapeHtml(d.cityDate)}</div>

      <div class="ltr-subject">
        <div><strong>Perihal:</strong> Lamaran Pekerjaan — Posisi ${escapeHtml(d.position)}</div>
        <div><strong>Lampiran:</strong> ${d.attachments.length ? `${d.attachments.length} berkas` : '-'}</div>
      </div>

      <div class="ltr-to">
        <div>Kepada Yth.</div>
        <div><strong>${escapeHtml(d.recipient)}</strong></div>
        <div><strong>${escapeHtml(d.company)}</strong></div>
        <div>Di Tempat</div>
      </div>

      <p>Dengan hormat,</p>

      <p>
        Berdasarkan ${escapeHtml(d.source)}, saya bermaksud mengajukan lamaran pekerjaan untuk bergabung di
        <strong>${escapeHtml(d.company)}</strong> pada posisi <strong>${escapeHtml(d.position)}</strong>.
        Berikut adalah data diri singkat saya:
      </p>

      <table class="ltr-bio-table">
        <tr><td>Nama Lengkap</td><td>:</td><td>Muhamad Yusup Permana</td></tr>
        <tr><td>Pendidikan Terakhir</td><td>:</td><td>D3 Keuangan dan Perbankan — Universitas Ibn Khaldun Bogor (IPK 3.19)</td></tr>
        <tr><td>Alamat</td><td>:</td><td>Kp. Bojongsari, RT 004 RW 001, Desa Neglasari, Kec. Dramaga, Kab. Bogor (16680), Jawa Barat</td></tr>
        <tr><td>No. Telepon / WhatsApp</td><td>:</td><td>+62 812-7148-8583</td></tr>
        <tr><td>Email</td><td>:</td><td>yusuppermana52@gmail.com</td></tr>
        <tr><td>Portofolio Online</td><td>:</td><td>https://yusuppermana.github.io/yusuppermana/</td></tr>
      </table>

      <p>
        Saya memiliki pengalaman lebih dari 10 tahun di bidang Teknologi Informasi dan sistem keuangan sektor publik, di antaranya sebagai
        <strong>Supervisor 2</strong> di <strong>CV. Tirta Mahardika Utama</strong> (04 September 2021 – 11 Juni 2026) serta
        <strong>Akuntan Keuangan</strong> di <strong>PT. Murfa Surya Mahardhika</strong> (Juni 2014 – September 2020).
        Saya terbiasa menangani implementasi aplikasi daerah (SIMAKDA, SIMBAKDA, SIMBLUD, SIAPBOS), pengolahan dan optimasi query MySQL,
        rekonsiliasi data keuangan/aset, koordinasi tim programmer, serta pendampingan teknis pemeriksaan audit BPK.
      </p>

      ${extraPara}

      ${attachSection}

      <p>
        Besar harapan saya untuk dapat diberikan kesempatan mengikuti tahap wawancara agar dapat menjelaskan kompetensi dan pengalaman saya secara lebih rinci. Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih.
      </p>

      <div class="ltr-sign">
        <div>Hormat saya,</div>
        <div class="ltr-sign-name">Muhamad Yusup Permana</div>
      </div>
    `;
  }

  function openLetterPreview() {
    renderLetterDocument();
    closeHubModal();
    bodyEl.classList.remove('cv-preview-mode');
    bodyEl.classList.add('letter-preview-mode');
    applyPaperSize(ltrPaperSize ? ltrPaperSize.value : currentPaperSize);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeLetterPreview() {
    bodyEl.classList.remove('letter-preview-mode');
    dynamicPageStyle.textContent = '';
  }

  if (openLetterPreviewBtn) openLetterPreviewBtn.addEventListener('click', openLetterPreview);
  if (closeLetterPreviewBtn) closeLetterPreviewBtn.addEventListener('click', closeLetterPreview);
  if (letterPrintNowBtn) letterPrintNowBtn.addEventListener('click', () => window.print());

  if (copyLetterTextBtn) {
    copyLetterTextBtn.addEventListener('click', async () => {
      renderLetterDocument();
      const plainText = letterA4Doc ? letterA4Doc.innerText : '';
      try {
        await navigator.clipboard.writeText(plainText);
        showToast('Teks surat lamaran disalin ke clipboard');
      } catch {
        showToast('Gunakan Pratinjau & Cetak untuk menyalin atau simpan PDF');
      }
    });
  }

  // Initialize language & year
  const yearNow = document.getElementById('year-now');
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());
  applyLanguage(currentLang);
})();
