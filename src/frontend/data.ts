import { Product, PastEvent } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'Mitra yang Bekerjasama', icon: '🤝' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Totebag Kanvas & Merchandise Resmi LIKM UIN Bandung",
    category: "fashion",
    emoji: "🎨",
    price: 65000,
    originalPrice: 85000,
    rating: 4.9,
    reviewsCount: 234,
    badge: "sale",
    sellerName: "Divisi Kriya Kreatif LIKM",
    location: "Kampus 1 UIN Bandung",
    description: "Totebag kanvas tebal ramah lingkungan dengan sablon eksklusif logo dan identitas kewirausahaan Lembaga Inkubasi Kewirausahaan Mahasiswa (LIKM) UIN SGD Bandung."
  },
  {
    id: 2,
    name: "Kopi Arabika Mahasiswa Preanger Grade 1 (250g)",
    category: "kuliner",
    emoji: "☕",
    price: 85000,
    originalPrice: 110000,
    rating: 5.0,
    reviewsCount: 189,
    badge: "hot",
    sellerName: "Student Coffee Roasters LIKM",
    location: "Bandung Timur",
    description: "Kopi arabika pegunungan Preanger murni diolah langsung oleh inkubasi bisnis tani kopi mahasiswa UIN Bandung. Roast profile medium yang kaya wangi dan nikmat."
  },
  {
    id: 3,
    name: "Tas Anyaman Bambu Kreatif Binaan LIKM",
    category: "kerajinan",
    emoji: "👜",
    price: 75000,
    originalPrice: 95000,
    rating: 4.8,
    reviewsCount: 156,
    badge: "sale",
    sellerName: "Bambu Mandiri Inkubator",
    location: "Cibiru, Bandung",
    description: "Tas anyaman bambu multifungsi yang ramah lingkungan dengan aksen tali kulit imitasi tebal. Desain modern sangat cook untuk harian garapan mahasiswa kreatif."
  },
  {
    id: 4,
    name: "Sambal Pejuang LIKM - Paket Combo 3 Rasa",
    category: "kuliner",
    emoji: "🌶️",
    price: 38000,
    originalPrice: 48000,
    rating: 4.7,
    reviewsCount: 412,
    badge: "new",
    sellerName: "Kuliner Mandiri Mahasiswa",
    location: "Cipadung, Bandung",
    description: "Paket combo sambal premium buatan anak kos (teri pedas, cumi asin, bawang) olahan higienis tanpa pewarna buatan berlisensi izin dinkes."
  },
  {
    id: 5,
    name: "Totebag Kanvas Lukis Seni Rupa Kreatif",
    category: "fashion",
    emoji: "🧣",
    price: 45000,
    originalPrice: 60000,
    rating: 4.9,
    reviewsCount: 98,
    badge: "new",
    sellerName: "Artisanal Team LIKM",
    location: "Ciru, Bandung",
    description: "Totebag kanvas tebal dengan lukisan tangan unik bertema kearifan budaya daerah. Diproduksi secara mandiri untuk mendukung beasiswa kewirausahaan."
  },
  {
    id: 6,
    name: "Lilin Aromaterapi Kedelai Camellia (Soy Wax)",
    category: "homeliving",
    emoji: "🕯️",
    price: 39000,
    originalPrice: 55000,
    rating: 4.6,
    reviewsCount: 267,
    badge: "sale",
    sellerName: "Aroma Therapy Divisi Kriya",
    location: "Bandung",
    description: "Lilin ramah lingkungan berbahan 100% kedelai dengan minyak esensial bunga chamomille dan lavender yang menenangkan pikiran saat belajar."
  },
  {
    id: 7,
    name: "Madu Odeng Sukabumi Alami (250ml) - Binaan Syariah",
    category: "kecantikan",
    emoji: "🍯",
    price: 75000,
    originalPrice: 95000,
    rating: 5.0,
    reviewsCount: 345,
    badge: "hot",
    sellerName: "Madu Mahasiswa Berdaya",
    location: "Sukabumi",
    description: "Madu liar murni yang dipanen langsung dari hutan Sukabumi dikoordinasi oleh mahasiswa inkubasi pemberdayaan ekonomi pedesaan UIN SGD."
  },
  {
    id: 8,
    name: "Keripik Tempe Saji Krispi Nusantara (3 Bungkus)",
    category: "kuliner",
    emoji: "🍟",
    price: 25000,
    originalPrice: null,
    rating: 4.8,
    reviewsCount: 523,
    badge: "new",
    sellerName: "UKM Tempe Cibiru",
    location: "Cibiru, Bandung",
    description: "Camilan keripik tempe tipis renyah berbumbu ketumbar racikan rumahan mahasiswa wirausaha. Bebas pengawet serta sehat bergizi."
  },
  {
    id: 9,
    name: "Minyak Kemiri Bakar Organik Sunda Alami",
    category: "kecantikan",
    emoji: "🌱",
    price: 35000,
    originalPrice: 45000,
    rating: 4.7,
    reviewsCount: 189,
    badge: "hot",
    sellerName: "Herbal Alami LIKM",
    location: "Cianjur",
    description: "Minyak kemiri hitam asli hasil sangrai pembakaran alami yang efektif merawat kekuatan rambut dari akar, mencegah rontok, dan melebatkan secara organik."
  },
  {
    id: 10,
    name: "Gantungan Kunci Resin Estetik Kreator LIKM",
    category: "homeliving",
    emoji: "🍳",
    price: 15000,
    originalPrice: 25000,
    rating: 4.9,
    reviewsCount: 304,
    badge: "hot",
    sellerName: "Resin Art Binaan LIKM",
    location: "Bandung",
    description: "Gantungan kunci kayu dengan resin bening yang mengabadikan bunga bunga kering keindahan flora Indonesia. Karya orisinal inkubasi kerajinan mahasiswa."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Muhammad Fitra",
    role: "Mahasiswa Tarbiyah UIN SGD",
    stars: 5,
    avatarName: "MF",
    text: "Membeli Kopi Preanger di platform LIKM rasanya sangat membanggakan karena langsung mendukung teman-teman sesama wirausahawan mahasiswa di kampus!"
  },
  {
    id: 2,
    name: "Dina Rustanti",
    role: "Anggota Inkubator Kriya LIKM",
    stars: 5,
    avatarName: "DR",
    text: "Semenjak bergabung di program inkubasi UKM LIKM, produk kerajinan bambu kami dibantu dipasarkan secara digital. Ada pendampingan izin halal dan NIB gratis pula."
  },
  {
    id: 3,
    name: "Jonathan Wijaya",
    role: "Pelanggan dari Jakarta",
    stars: 5,
    avatarName: "JW",
    text: "Checkout sangat lancar, barang sampai dalam kondisi prima dan packaging anyaman sangat estetik. Sukses selalu untuk inkubasi bisnis wirausaha handal UKM LIKM!"
  }
];

export const ORGANIZATION_PROFILE = {
  name: "UKM LIKM UIN Sunan Gunung Djati Bandung",
  tagline: "Satu-Satunya UKM yang Fokus Mencetak Praktisi Bisnis di Lingkungan Kampus UIN Bandung",
  description: "UKM LIKM (Lembaga Inkubasi Kewirausahaan Mahasiswa) adalah salah satu Unit Kegiatan Mahasiswa yang aktif di UIN Sunan Gunung Djati Bandung. Berdiri sejak 30 November 1996, LIKM hadir sebagai wadah bagi mahasiswa yang ingin belajar dan mengembangkan jiwa kewirausahaan. Didirikan oleh Bapak Eman dan timnya, LIKM bergerak secara independen dan non-politik di bawah naungan Wakil Rektor III UIN Bandung.",
  mainGoal: "Tujuan utama dari LIKM ini sendiri adalah mencetak mahasiswa yang tidak hanya cerdas secara akademik, tapi juga punya mental pengusaha yang tangguh, kreatif, dan berdaya saing. Makanya, LIKM ini dikenal sebagai satu-satunya UKM yang fokus mencetak praktisi bisnis di lingkungan kampus UIN Bandung.",
  whyLikm: "Di LIKM, kamu gak cuma duduk diam dengerin teori aja lohh! Kita belajar langsung dari praktik, diskusi seru, seminar inspiratif, pelatihan, sampai kunjungan ke industri nyata. Semua kegiatan ini dirancang untuk bikin kamu makin siap jadi entrepreneur sejati yang gak cuma paham bisnis saja, tapi juga peka terhadap masalah sosial dan punya semangat berbagi.",
  foundedDate: "30 November 1996",
  foundedYear: 1996,
  founders: ["Bapak Eman dan Tim Pendiri LIKM"],
  naungan: "Wakil Rektor III UIN Sunan Gunung Djati Bandung",
  sifat: "Independen & Non-Politik",
  address: "Jl. A.H. Nasution No. 105, Cipadung, Cibiru, Kota Bandung, Jawa Barat",
  email: "ukmlikmofficial@gmail.com",
  website: "https://likm.netlify.app",
  socials: "@ukmlikm_official",
  vision: "Mewujudkan wirausahawan muslim yang mandiri, handal, kompeten, dan berkualitas dalam suasana kesejahteraan lahir batin, damai, maju, dinamis, dan berdampak.",
  missions: [
    "Membudayakan pemikiran dan sikap islami, ilmiah, kreatif, dan inovatif.",
    "Memperjuangkan aspirasi dan kepentingan mitra.",
    "Menumbuh kembangkan jiwa wirausahawan muslim.",
    "Mengembangkan jaringan internal dan eksternal.",
    "Meningkatkan kepedulian kepada masyarakat.",
    "Mengedepankan Praktik daripada Teori."
  ],
  keyCounters: [
    { label: "Tahun Berdiri", value: "1996", icon: "🏛️" },
    { label: "Mahasiswa Binaan", value: "850+", icon: "👥" },
    { label: "Rintisan Bisnis LIKM", value: "75+", icon: "🚀" },
    { label: "Omzet Mahasiswa", value: "Rp 150 Jt+", icon: "💸" }
  ],
  team: [
    {
      name: "Fauzan Kamil",
      role: "Wakil Ketua Umum LIKM",
      avatar: "👨‍💼",
      description: "Fokus pada manajemen inkubasi bisnis, penguatan hubungan eksternal, dan pengembangan teknologi informasi organisasi."
    },
    {
      name: "Syafik Al-Fariz",
      role: "Ketua Umum UKM LIKM",
      avatar: "👨‍💼",
      description: "Penggiat bisnis agribisnis madu, memimpin operasional harian dalam koordinasi pemberdayaan program kerja kampus."
    },
    {
      name: "Alya Nabila S.E.",
      role: "Sekretaris Jenderal LIKM",
      avatar: "👩‍💻",
      description: "Fokus pada struktur administrasi, kemitraan sponsorship pihak ketiga, dan manajer arsip legalitas NIB binaan."
    },
    {
      name: "Rizky Ramadhan",
      role: "Kepala Divisi Inkubasi & Produk",
      avatar: "👨‍💻",
      description: "Bertanggung jawab menyusun kurikulum monitoring, mengkurasi e-commerce kriya, dan memvalidasi mutu pangan olahan mahasiswa."
    }
  ]
};

export const LIKM_PROGRAMS = [
  {
    id: 1,
    title: "Coaching dan Kelas Bisnis",
    category: "Edukasi & Pelatihan",
    badge: "Utama",
    icon: "🎓",
    description: "Program Coaching fokus penyampaian materi teoritis melalui seminar/webinar sesuai kurikulum Mitra. Sedangkan Kelas Bisnis dikemas dalam bentuk workshop praktik lapangan agar ilmu dan skill wirausaha Mitra makin terasah."
  },
  {
    id: 2,
    title: "Studi Banding",
    category: "Studi Industri",
    badge: "Relasi",
    icon: "🚌",
    description: "Mitra diajak belajar langsung ke organisasi atau inkubator lain yang terbukti unggul. Menjalin relasi strategis, memahami konsep proker pihak lain, serta menemukan peluang inovasi bisnis."
  },
  {
    id: 3,
    title: "MOMB (Masa Orientasi Mitra Baru)",
    category: "Kaderisasi",
    badge: "Wajib",
    icon: "🌟",
    description: "Tahapan penting sebelum resmi menjadi bagian keluarga besar LIKM. Calon Mitra dikenalkan dengan organisasi dan dibekali ilmu & keterampilan dasar bisnis dalam komunitas yang kolaboratif."
  },
  {
    id: 4,
    title: "LIKM FEST",
    category: "Selebrasi & Fest",
    badge: "Tahunan",
    icon: "🎉",
    description: "Ajang selebrasi hari jadi UKM LIKM yang mengumpulkan Pengurus, Mitra Aktif, Demisioner, hingga Mitra Kehormatan (Alumni). Ajang silaturahmi sekaligus memperkenalkan LIKM ke publik luar kampus."
  },
  {
    id: 5,
    title: "PUR (Pelantikan, Upgrading & Rapat Kerja)",
    category: "Internal Kabinet",
    badge: "Manajemen",
    icon: "📊",
    description: "Rangkaian kegiatan awal kepengurusan dimulai dari pelantikan pengurus baru, sesi upgrading wawasan & kapasitas, serta Rapat Kerja (Raker) penyusunan program kerja satu periode ke depan."
  },
  {
    id: 6,
    title: "LIKM GROW WITH DIGITAL",
    category: "Digital & Kreatif",
    badge: "Lomba",
    icon: "💻",
    description: "Ruang bagi Mitra yang berminat di bidang desain grafis dan konten kreatif melalui lomba desain poster & video kreatif kewirausahaan digital untuk menyalurkan ide bisnis masa kini."
  },
  {
    id: 7,
    title: "Company Visit",
    category: "Kunjungan Industri",
    badge: "Karir",
    icon: "🏢",
    description: "Membawa Mitra mengunjungi perusahaan/pabrik industri secara langsung untuk mempelajari struktur organisasi, budaya kerja, proses bisnis harian, hingga membuka peluang karir."
  },
  {
    id: 8,
    title: "LIKM Mengabdi",
    category: "Pengabdian Sosial",
    badge: "Sosial",
    icon: "🤝",
    description: "Wujud nyata pengabdian mahasiswa menjawab permasalahan sosial lewat pelatihan, penyuluhan masyarakat, dan aksi sosial kolaboratif bersama relawan/volunteer eksternal."
  },
  {
    id: 9,
    title: "LIKM Peduli",
    category: "Aksi Berbagi",
    badge: "Kebaikan",
    icon: "❤️",
    description: "Penghubung kebaikan dan aksi nyata berbagi kepada saudara-saudara yang membutuhkan, khususnya di wilayah Bandung dan sekitarnya. Kepedulian bukan sekadar niat tapi aksi nyata."
  }
];

export const LIKM_MITRA_TYPES = [
  {
    title: "1. Mitra Aktif",
    role: "Pondasi Keluarga Besar",
    icon: "🌱",
    color: "blue",
    description: "Teman-teman mahasiswa yang resmi bergabung setelah mengikuti MOMB (Masa Orientasi Mitra Baru). Mitra Aktif berhak mengikuti seluruh pelatihan bisnis, event besar, dan kegiatan kekeluargaan LIKM."
  },
  {
    title: "2. Mitra Khusus (Pengurus)",
    role: "Dapur Pergerakan Organisasi",
    icon: "🍳",
    color: "indigo",
    description: "Anggota yang terlibat langsung dalam operasional organisasi, menyusun program kerja, mengatur timeline, hingga mengeksekusi event dari nol. Dipilih dari Mitra Aktif yang siap mengemban tanggung jawab."
  },
  {
    title: "3. Mitra Penasihat Umum (Demisioner)",
    role: "Kompas & Penasihat Organisasi",
    icon: "🧭",
    color: "emerald",
    description: "Senior mantan pengurus yang telah mengabdi minimal 1 periode dan masih aktif berkuliah di UIN Bandung. Bertugas memberi arahan, kritik membangun, serta panduan bagi pengurus aktif."
  },
  {
    title: "4. Mitra Kehormatan (Alumni)",
    role: "Support System & Investor Pertama",
    icon: "🎓",
    color: "amber",
    description: "Alumni UIN Sunan Gunung Djati Bandung yang pernah aktif di LIKM. Menjadi motivasi, mitra kolaborasi bisnis, mentor, hingga investor pertama bagi rintisan usaha Mitra baru."
  },
  {
    title: "5. Partner Bisnis Non-LIKM",
    role: "Jembatan Sinergi Eksternal",
    icon: "🌐",
    color: "violet",
    description: "Individu maupun lembaga eksternal yang bermitra dengan LIKM di bidang bisnis dan kewirausahaan (sponsor, instansi pemerintah, penyedia pelatihan, hingga penyerap pasar produk Mitra)."
  }
];

export const EBOOK_SAKU_DATA = {
  title: "Berani Mulai, Berani Berbisnis",
  subtitle: "Buku Saku Kewirausahaan untuk kamu yang siap mengubah ide jadi aksi nyata bersama UKM LIKM",
  author: "Intan Nurhadiyatis Sholihah (Staff Ahli Departemen DIKLAT)",
  editor: "Disunting sendiri oleh penulis",
  layoutDesign: "Delicita, dkk (Tim Design Medkominfo)",
  proofreader: "Nabila Zumar Fahira (Kadep DIKLAT)",
  publisher: "UKM LIKM UIN Sunan Gunung Djati Bandung",
  publishDate: "Juli 2025 (Cetakan Pertama)",
  contactInfo: {
    address: "Jl. A.H. Nasution No. 105, Bandung",
    email: "ukmlikmofficial@gmail.com",
    website: "https://likm.netlify.app",
    social: "@ukmlikm_official"
  },
  chapters: [
    {
      bab: "BAB 1",
      title: "Pendahuluan",
      desc: "Latar belakang pentingnya kewirausahaan mahasiswa di tengah tantangan dunia kerja modern. Buku ini disusun sebagai sahabat awal yang ringan, praktis, dan menyemangati para calon wirausahawan muda."
    },
    {
      bab: "BAB 2",
      title: "Profil & Sejarah UKM LIKM",
      desc: "Mengenal LIKM yang berdiri 30 November 1996 di bawah naungan Wakil Rektor III UIN Bandung. Memuat Visi, Misi, 9 Program Kerja Utama, dan 5 jenis Mitra LIKM."
    },
    {
      bab: "BAB 3",
      title: "Mengenal Kewirausahaan (5W + 1H)",
      desc: "Membedah kewirausahaan dari sudut pandang aksi nyata: Apa itu wirausaha, Mengapa perlu berwirausaha, Siapa yang bisa mulai (siapa saja!), Di mana (mulai dari mana saja), Kapan (SEKARANG!), dan Bagaimana langkah mulainya."
    },
    {
      bab: "BAB 4",
      title: "Business Model Canvas (BMC) 9 Kotak",
      desc: "Peta bisnis 1 halaman dengan 9 Kotak Ajaib: Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, dan Cost Structure (Dilengkapi Studi Kasus Inkubasi Bisnis LIKM UIN Bandung)."
    },
    {
      bab: "BAB 5",
      title: "Analisis SWOT Usaha",
      desc: "Memetakan Strengths (Kekuatan), Weaknesses (Kelemahan), Opportunities (Peluang), dan Threats (Ancaman) serta menyusun strategi gabungan SO, WO, ST, dan WT (Dilengkapi Studi Kasus Usaha Mahasiswa Binaan LIKM)."
    },
    {
      bab: "BAB 6",
      title: "Pitching Bisnis & Rumah BUMN",
      desc: "Panduan presentasi ide usaha 1-3 menit dengan 6 alur cerita terstruktur (Masalah -> Solusi -> Keunggulan -> Target Pasar -> Strategi -> Tujuan & Harapan). Ditunjang fakta Pelatihan Rumah BUMN Bandung di mana 98,1% peserta lebih percaya diri!"
    }
  ],
  bmcBoxes: [
    { name: "1. Customer Segments", desc: "Target utama pelanggan produk/jasa (contoh: civitas akademika kampus, mahasiswa, masyarakat umum)." },
    { name: "2. Value Propositions", desc: "Keunggulan & nilai unik yang ditawarkan (contoh: produk inovatif mahasiswa berkualitas harga terjangkau)." },
    { name: "3. Channels", desc: "Saluran distribusi & komunikasi (contoh: platform e-commerce LIKM, media sosial, expo kampus, bazar)." },
    { name: "4. Customer Relationships", desc: "Cara membangun hubungan jangka panjang (contoh: program loyalitas, pelayanan ramah, komunitas wirausaha)." },
    { name: "5. Revenue Streams", desc: "Sumber-sumber pendapatan usaha (contoh: penjualan langsung, paket merchandise, pemesanan kustom)." },
    { name: "6. Key Resources", desc: "Sumber daya vital usaha (contoh: tim mahasiswa terampil, ruang inkubator LIKM, bahan baku lokal)." },
    { name: "7. Key Activities", desc: "Aktivitas kunci operasional (contoh: riset & produksi kreatif, pengujian mutu, pemasaran digital)." },
    { name: "8. Key Partnerships", desc: "Mitra kerja sama eksternal (contoh: pembina LIKM, supplier lokal, universitas, UMKM binaan)." },
    { name: "9. Cost Structure", desc: "Rincian biaya operasional (contoh: bahan baku, biaya operasional produksi, promosi digital)." }
  ],
  swotTypes: [
    { type: "Strengths (Kekuatan)", desc: "Keunggulan internal usaha (contoh: kualitas produk bagus & cadangan barang)." },
    { type: "Weaknesses (Kelemahan)", desc: "Kekurangan internal usaha (contoh: keterbatasan manajemen & kurang promosi)." },
    { type: "Opportunities (Peluang)", desc: "Peluang positif luar (contoh: permintaan pasar meningkat & relasi toko material)." },
    { type: "Threats (Ancaman)", desc: "Ancaman eksternal (contoh: munculnya alternatif bahan pengganti & pesaing baru)." }
  ]
};

export const DEFAULT_STARTUPS = [
  {
    id: 'st-1',
    name: 'Kopi Preanger Mahasiswa',
    owner: 'Muhammad Fitra & Tim',
    category: 'Kuliner & Agribisnis',
    description: 'Rintisan olahan kopi biji pilihan asli Priangan Jawa Barat, diproses dengan metode roast bean khas mahasiswa LIKM.',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    badge: 'Binaan LIKM'
  },
  {
    id: 'st-2',
    name: 'Inkubator Kriya Bambu & Rotan',
    owner: 'Dina Rustanti',
    category: 'Kerajinan & Seni',
    description: 'Inkubasi produk kerajinan bambu ramah lingkungan bernilai seni tinggi, dikemas estetik dan bersertifikat Halal & NIB.',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop',
    badge: 'Inkubator Kriya'
  },
  {
    id: 'st-3',
    name: 'Madu Murni Agribisnis LIKM',
    owner: 'Syafik Al-Fariz',
    category: 'Herbal & Agribisnis',
    description: 'Peternakan madu murni hutan Priangan yang diproduksi secara higienis dan teruji laboratorium.',
    imageUrl: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?q=80&w=600&auto=format&fit=crop',
    badge: 'Agribisnis'
  },
  {
    id: 'st-4',
    name: 'Apparel & Merchandise Kampus LIKM',
    owner: 'Intan & Tim Medkom',
    category: 'Fashion & Apparel',
    description: 'Busana dan merchandise kreatif karya mahasiswa dengan desain modern yang memadukan nilai keislaman dan identitas kampus UIN Bandung.',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop',
    badge: 'Eksklusif LIKM'
  }
];

export const PAST_EVENTS: PastEvent[] = [
  {
    id: 1,
    title: "LIKM Business Boot Camp & Pitching Day 2026",
    date: "12 April 2026",
    location: "Kampus 1, UIN SGD Bandung",
    description: "Pendampingan inkubasi ide bisnis intensif selama 3 hari berturut-turut. Hasilnya melahirkan 15 proposal start-up mahasiswa berpotensi yang dipresentasikan langsung di depan angel investor dari ekosistem bisnis Jawa Barat.",
    emoji: "📜",
    attendeesCount: 120,
    impactGoal: "Mahasiswa mendapatkan keterampilan merancang Pitch Deck profesional serta kucuran dana hibah rintisan modal awal.",
    galleryEmojis: ["🚀", "📄", "🤝"]
  },
  {
    id: 2,
    title: "Expo Produk Kreatif & Kewirausahaan Mahasiswa",
    date: "3 Mei 2026",
    location: "Aula Anwar Musaddad, Bandung",
    description: "Pameran karya kriya kearifan lokal, kuliner mahasiswa kos-kosan, serta solusi teknologi karya mahasiswa UIN Bandung. Disaksikan oleh jajaran rektorat dan dihadiri ribuan mahasiswa pendaftar.",
    emoji: "🎁",
    attendeesCount: 850,
    impactGoal: "Memperkenalkan produk kreasi mahasiswa ke audiens luas di lingkungan kampus dan mencatatkan total omzet harian jutaan rupiah.",
    galleryEmojis: ["🛍️", "🎭", "🏺"]
  },
  {
    id: 3,
    title: "Fasilitasi Sertifikasi Halal & NIB Massal Merchant LIKM",
    date: "18 Mei 2026",
    location: "Ciparan, Jatinangor",
    description: "Bekerjasama dengan Halal Center Kampus membantu 45 usaha merchant kuliner mahasiswa mendaftarkan legalitas NIB (Nomor Induk Berusaha) serta setifikat Halal self-declare secara tuntas dan gratis tanpa pungutan biaya.",
    emoji: "☕",
    attendeesCount: 45,
    impactGoal: "Merchant mahasiswa siap naik kelas dengan kedaulatan jaminan produk aman dan tersertifikasi resmi sesuai standar dinkes.",
    galleryEmojis: ["🌿", "☕", "📱"]
  },
  {
    id: 4,
    title: "Studi Banding & Kemitraan Inkubator Kreatif Nasional",
    date: "1 Juni 2026",
    location: "Sleman & Jogja Creative Hub",
    description: "Perjalanan edukasi pengurus LIKM mengunjungi inkubator kewirausahaan nasional dan sentra kriya handal untuk memelajari tata letak program akselerasi usaha mikro dan digitalisasi sirkular secara mutakhir.",
    emoji: "🏺",
    attendeesCount: 30,
    impactGoal: "Penyusunan modul inkubasi bisnis sirkular baru di UIN SGD guna meningkatkan daya jangkau pembinaan wirausaha mahasiswa.",
    galleryEmojis: ["🏫", "💡", "🎎"]
  }
];
