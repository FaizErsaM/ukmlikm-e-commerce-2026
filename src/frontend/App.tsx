import React from 'react';
import { 
  Star, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  Heart, 
  MessageSquare, 
  Clock, 
  ArrowRight, 
  Search, 
  Filter, 
  X, 
  Lightbulb, 
  Lock,
  Headphones,
  CreditCard,
  ChevronRight,
  ChevronLeft,
  Users,
  Award,
  User,
  MessageCircle,
  Gift,
  ShoppingBag,
  Palette,
  Briefcase,
  Handshake,
  PackageSearch,
  Package,
  Plus,
  Edit3,
  Trash2,
  Tag
} from 'lucide-react';
import { Product, PastEvent, Feedback, TeamMember, OrganizationProfile, StartupShowcase, LikmProgram } from './types';
import { PRODUCTS, CATEGORIES, TESTIMONIALS, PAST_EVENTS, ORGANIZATION_PROFILE, DEFAULT_STARTUPS, LIKM_PROGRAMS } from './data';
import { fetchPublicProducts, fetchAdminProducts, createProductApi, updateProductApi, deleteProductApi, uploadProductImage } from './api';
import { openWhatsAppProductOrder } from './whatsapp';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductEditModal from './components/ProductEditModal';
import ProductSubmissionModal from './components/ProductSubmissionModal';
import Footer from './components/Footer';
import OrganizationInfo from './components/OrganizationInfo';
import AdminDashboard from './components/AdminDashboard';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './components/Logo';
import IntroSplash from './components/IntroSplash';

export default function App() {
  // Admin Login States
  const [adminToken, setAdminToken] = React.useState(() => sessionStorage.getItem('adminSessionToken'));
  const [isAdmin, setIsAdmin] = React.useState(() => {
    return Boolean(sessionStorage.getItem('adminSessionToken'));
  });
  const [adminLoginOpen, setAdminLoginOpen] = React.useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = React.useState(() => {
    return Boolean(sessionStorage.getItem('adminSessionToken'));
  });
  const [adminUsername, setAdminUsername] = React.useState('');
  const [adminPassword, setAdminPassword] = React.useState('');
  const [adminError, setAdminError] = React.useState('');

  const [showIntro, setShowIntro] = React.useState(() => {
    return sessionStorage.getItem('hasSeenYayasanIntro') !== 'true';
  });

  // Lifted Org Profile State
  const [orgProfile, setOrgProfile] = React.useState<OrganizationProfile>(() => {
    const stored = localStorage.getItem('yayasan_org_profile');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return ORGANIZATION_PROFILE;
  });

  // Lifted Startups Showcase State
  const [startups, setStartups] = React.useState<StartupShowcase[]>(() => {
    const stored = localStorage.getItem('yayasan_startups');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return DEFAULT_STARTUPS;
  });

  // Lifted Programs State
  const [programs, setPrograms] = React.useState<LikmProgram[]>(() => {
    const stored = localStorage.getItem('yayasan_programs');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return LIKM_PROGRAMS;
  });

  // Lifted Products State — sekarang sumber datanya Supabase (via backend API),
  // BUKAN localStorage lagi. Ini juga menghilangkan bug "data terulang/duplikat"
  // yang terjadi karena dulu ada 2 form berbeda (App.tsx & AdminDashboard.tsx)
  // yang sama-sama menulis ke localStorage pakai closure array yang bisa basi.
  const [products, setProducts] = React.useState<Product[]>(PRODUCTS);
  const [productsLoading, setProductsLoading] = React.useState(true);

  const reloadProducts = React.useCallback(async () => {
    try {
      setProductsLoading(true);
      const data = isAdmin ? await fetchAdminProducts() : await fetchPublicProducts();
      setProducts(data);
    } catch (error: any) {
      console.error('Gagal memuat produk dari server:', error.message);
      // Fallback ke data statis bawaan supaya halaman tidak kosong total kalau API/DB belum siap
    } finally {
      setProductsLoading(false);
    }
  }, [isAdmin]);

  React.useEffect(() => {
    reloadProducts();
  }, [reloadProducts]);

  // Product Edit Modal State (Pengurus)
  const [productModalOpen, setProductModalOpen] = React.useState(false);
  const [productToEdit, setProductToEdit] = React.useState<Product | null>(null);
  const [productSubmissionOpen, setProductSubmissionOpen] = React.useState(false);

  const handleOpenAddProduct = () => {
    setProductToEdit(null);
    setProductModalOpen(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setProductToEdit(p);
    setProductModalOpen(true);
  };

  // Satu-satunya fungsi simpan produk (dipakai oleh ProductEditModal DAN AdminDashboard)
  // supaya tidak ada dua tempat berbeda yang menulis data produk secara bersamaan.
  const handleSaveProduct = async (data: Partial<Product> & { id?: number }) => {
    try {
      if (data.id) {
        const updatedProduct = await updateProductApi(data.id, data);
        setProducts(prev => prev.map(p => (p.id === data.id ? updatedProduct : p)));
        showToast(`Produk "${data.name}" berhasil diperbarui! (${data.isPublished !== false ? 'Tayang di Depan' : 'Disembunyikan'})`);
      } else {
        const isPub = data.isPublished !== undefined ? data.isPublished : true;
        const newProduct = await createProductApi({
          ...data,
          name: data.name || 'Produk Baru',
          category: data.category || 'agribisnis',
          price: data.price || 10000,
          sellerName: data.sellerName || 'UKM LIKM Binaan',
          contactPhone: data.contactPhone || '6285163657003',
          location: data.location || 'Bandung',
          imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
          rating: data.rating || 4.8,
          isPublished: isPub,
          status: isPub ? 'published' : 'draft'
        });
        setProducts(prev => [newProduct, ...prev]);
        showToast(`Produk baru "${newProduct.name}" berhasil ditambahkan! (${isPub ? 'Langsung Tayang di Depan' : 'Disimpan sebagai Draft'})`);
      }
    } catch (error: any) {
      showToast(`Gagal menyimpan produk: ${error.message}`);
    }
  };

  const handleProductSubmit = async (data: Partial<Product>) => {
    try {
      const newSubmission = await createProductApi({
        ...data,
        name: data.name || 'Produk Ajuan Baru',
        category: data.category || 'agribisnis',
        price: data.price || 15000,
        sellerName: data.sellerName || 'Mitra Mahasiswa',
        contactPhone: data.contactPhone || '6285163657003',
        location: data.location || 'Bandung',
        imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
        rating: 5.0,
        isPublished: false,
        status: 'pending'
      });
      setProducts(prev => [newSubmission, ...prev]);
      showToast('Ajuan produk berhasil dikirim, menunggu persetujuan pengurus.');
    } catch (error: any) {
      showToast(`Gagal mengirim ajuan produk: ${error.message}`);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    const target = products.find(p => p.id === id);
    try {
      await deleteProductApi(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      showToast(`Produk "${target?.name || ''}" telah dihapus dari store.`);
    } catch (error: any) {
      showToast(`Gagal menghapus produk: ${error.message}`);
    }
  };

  // Dipakai form upload foto di AdminDashboard & ProductEditModal —
  // kirim file asli ke backend/Supabase Storage, balikin URL publiknya.
  const handleUploadProductImage = async (file: File): Promise<string> => {
    return uploadProductImage(file);
  };

  // Lifted Events State
  const [events, setEvents] = React.useState<PastEvent[]>(() => {
    const stored = localStorage.getItem('yayasan_events');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return PAST_EVENTS;
      }
    }
    return PAST_EVENTS;
  });

  // Lifted Feedback State
  const [feedbacks, setFeedbacks] = React.useState<Feedback[]>(() => {
    const stored = localStorage.getItem('yayasan_feedbacks');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    const defaultFeedbacks: Feedback[] = [
      {
        id: 'fb-1',
        name: 'Andi Saputra (Wirausaha Mahasiswa)',
        category: 'program',
        message: 'Sangat terbantu dengan program pendampingan kurasi kemasan produk dari UKM LIKM. Desain produk kriya kemitraan kami sekarang jadi jauh lebih modern dan bernilai jual tinggi!',
        rating: 5,
        date: '2026-06-01'
      },
      {
        id: 'fb-2',
        name: 'Siti Rahmawati',
        category: 'produk',
        message: 'Beli kopi preanger di UKM LIKM enak sekali dan pengirimannya COD lancar langsung sampai ke rumah warga. Kemasan rapi dan harum kopinya awet.',
        rating: 5,
        date: '2026-06-03'
      },
      {
        id: 'fb-3',
        name: 'Rian Hidayat',
        category: 'saran',
        message: 'Mohon agar program kurasi sertifikat halal berikutnya infonya disebarluaskan lebih cepat agar teman-teman mahasiswa yang punya kuliner rumahan bisa ikut serta.',
        rating: 4,
        date: '2026-06-04'
      }
    ];
    localStorage.setItem('yayasan_feedbacks', JSON.stringify(defaultFeedbacks));
    return defaultFeedbacks;
  });

  // Lifted Team State
  const [teamMembers, setTeamMembers] = React.useState<TeamMember[]>(() => {
    const stored = localStorage.getItem('yayasan_team');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        // Fallback
      }
    }
    const defaultTeam: TeamMember[] = [
      {
        id: 'tm-1',
        name: "Fauzan Kamil",
        role: "Wakil Ketua Umum LIKM",
        avatar: "",
        description: "Fokus pada manajemen inkubasi bisnis, penguatan hubungan eksternal, dan pengembangan teknologi informasi organisasi."
      },
      {
        id: 'tm-2',
        name: "Syafik Al-Fariz",
        role: "Ketua Umum UKM LIKM",
        avatar: "",
        description: "Penggiat bisnis agribisnis madu, memimpin operasional harian dalam koordinasi pemberdayaan program kerja kampus."
      },
      {
        id: 'tm-3',
        name: "Alya Nabila S.E.",
        role: "Sekretaris Jenderal LIKM",
        avatar: "",
        description: "Fokus pada struktur administrasi, kemitraan sponsorship pihak ketiga, dan manajer arsip legalitas NIB binaan."
      },
      {
        id: 'tm-4',
        name: "Rizky Ramadhan",
        role: "Kepala Divisi Inkubasi & Produk",
        avatar: "",
        description: "Bertanggung jawab menyusun kurikulum monitoring, mengkurasi e-commerce kriya, dan memvalidasi mutu pangan olahan mahasiswa."
      }
    ];
    localStorage.setItem('yayasan_team', JSON.stringify(defaultTeam));
    return defaultTeam;
  });

  // Active index for Team Member slide highlight in Hero section
  const [activeTeamHeroIndex, setActiveTeamHeroIndex] = React.useState(0);

  // Auto rotate team members in hero section
  React.useEffect(() => {
    if (!teamMembers || teamMembers.length === 0) return;
    const interval = setInterval(() => {
      setActiveTeamHeroIndex((prev) => (prev + 1) % teamMembers.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [teamMembers]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUsername, password: adminPassword })
      });
      const result = await response.json();

      if (!response.ok || !result.token) {
        setAdminError(result.message || 'Login gagal. Silakan periksa kembali data Anda.');
        return;
      }

      setIsAdmin(true);
      setAdminToken(result.token);
      sessionStorage.setItem('adminSessionToken', result.token);
      setAdminLoginOpen(false);
      setAdminUsername('');
      setAdminPassword('');
      setAdminDashboardOpen(true);
      showToast("Selamat datang kembali, Pengurus LIKM!");
    } catch {
      setAdminError('Server login tidak dapat dihubungi. Coba lagi sesaat lagi.');
    }
  };

  const handleAdminLogout = () => {
    if (adminToken) {
      void fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
    }
    setIsAdmin(false);
    setAdminToken(null);
    setAdminDashboardOpen(false);
    sessionStorage.removeItem('adminSessionToken');
    showToast("Anda telah keluar dari mode pengurus LIKM.");
  };

  // Search & Filters states
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [activeFilterTab, setActiveFilterTab] = React.useState('all'); // 'all', 'bestseller', 'new', 'discount'

  // Modals Detail states
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);

  // Toast System
  const [toastMessage, setToastMessage] = React.useState('');
  const [toastActive, setToastActive] = React.useState(false);
  const toastTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastActive(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastActive(false);
      toastTimerRef.current = null;
    }, 3000);
  };

  // Process & Filter Products
  const filteredProducts = products.filter(p => {
    // Only show published products to general visitors; admin can see drafts/pending as well
    if (!isAdmin && p.isPublished === false) {
      return false;
    }

    // Category match
    const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory;

    // Search query match
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.location.toLowerCase().includes(searchQuery.toLowerCase());

    // Filter tags match
    let tabMatch = true;
    if (activeFilterTab === 'bestseller') {
      tabMatch = p.rating >= 4.9;
    } else if (activeFilterTab === 'new') {
      tabMatch = p.badge === 'new';
    } else if (activeFilterTab === 'discount') {
      tabMatch = p.badge === 'sale';
    }

    return categoryMatch && searchMatch && tabMatch;
  });

  const rupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* ── ADMIN MODE INDICATOR BANNER ── */}
      {isAdmin && (
        <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 z-[60] sticky top-0 shadow-md">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-extrabold text-white text-[11px] uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Mode Pengurus LIKM Aktif
            </span>
            <span className="text-[11px] text-slate-400 hidden md:inline">
              — Hak Akses Penuh Kelola Data LIKM, Pesanan &amp; Pengurus
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setAdminDashboardOpen(true)}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-lg text-[10px] cursor-pointer transition-all border-0 shadow-xs"
            >
              Control Center Pengurus
            </button>
            <button
              onClick={handleAdminLogout}
              className="px-2.5 py-1 bg-slate-800 hover:bg-red-950 hover:text-red-300 text-slate-300 font-bold rounded-lg text-[10px] cursor-pointer transition-all border border-slate-700"
            >
              Keluar Pengurus
            </button>
          </div>
        </div>
      )}

      {/* ── INTRO SPLASH OVERLAY ── */}
      <AnimatePresence>
        {showIntro && (
          <IntroSplash 
            onEnter={() => {
              sessionStorage.setItem('hasSeenYayasanIntro', 'true');
              setShowIntro(false);
              showToast("Selamat datang! Silakan eksplorasi katalog produk mitra kami.");
            }} 
          />
        )}
      </AnimatePresence>

      {/* ── NAVBAR ── */}
      <Navbar 
        isAdmin={isAdmin}
        onLoginClick={() => setAdminLoginOpen(true)}
        onLogout={handleAdminLogout}
        onOpenDashboard={() => setAdminDashboardOpen(true)}
        onCloseDashboard={() => setAdminDashboardOpen(false)}
      />

      {/* ── HERO BANNER ── */}
      <section id="home" className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-slate-100 to-indigo-100 overflow-hidden">
        {/* Decorative backdrop shapes */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-radial from-blue-300/15 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-radial from-indigo-300/10 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Detail */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-xs border border-blue-100/50">
              <span className="text-amber-500 text-sm">★</span>
              <span className="text-xs font-extrabold text-blue-700 tracking-wide uppercase">
                Inkubator Bisnis Mahasiswa UIN Bandung
              </span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight tracking-tight">
              Utamakan Aksi Praktis,<br />
              <span className="text-blue-600 bg-linear-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">Cetak Wirausaha Mandiri.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 font-medium max-w-xl leading-relaxed">
              Platform resmi <strong className="text-slate-900">UKM LIKM UIN Sunan Gunung Djati Bandung</strong>—menempa wirausahawan muda yang inovatif, islami, dan mandiri lewat karya nyata serta produk lokal unggulan.
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 items-center">
              <a 
                href="#products" 
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('products');
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }
                }}
                className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-500/15 text-xs tracking-wide transition-all hover:scale-[1.02] decoration-transparent text-center cursor-pointer"
              >
                Mulai Belanja Produk
              </a>
              <a 
                href="https://linktr.ee/ukmlikm" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-full text-xs tracking-wide transition-all flex items-center gap-1.5 hover:scale-[1.02] decoration-transparent text-center"
              >
                <span>Linktree Resmi LIKM</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200 max-w-lg">
              <div className="space-y-0.5">
                <p className="font-display font-extrabold text-2xl text-blue-600">12K+</p>
                <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">Produk Asli</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-display font-extrabold text-2xl text-blue-600">3K+</p>
                <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">UMKM Binaan</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-display font-extrabold text-2xl text-blue-600">4.9</p>
                <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">Rating Kepuasan</p>
              </div>
            </div>
          </div>

          {/* Right Visual Representation */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Corner Decorative Bracket */}
            <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-blue-600/35 rounded-br-lg pointer-events-none hidden sm:block" />

            {/* Top Verified Badge */}
            <div className="absolute top-4 left-[-10px] sm:left-4 z-20 bg-blue-600 text-white rounded-2xl px-4 py-3 shadow-xl shadow-blue-600/15 flex items-center gap-3">
              <Award className="w-5 h-5 text-amber-300" />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide leading-none">UKM UIN Bandung</p>
                <p className="text-[10px] text-blue-100 font-medium">Lembaga Inkubasi Mahasiswa</p>
              </div>
            </div>

            {/* Central Circle & Visual Frame */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl bg-white border border-slate-100 shadow-2xl overflow-hidden flex items-center justify-center p-6">
              {/* Back ambient radial color */}
              <div className="absolute w-[80%] h-[80%] rounded-full bg-linear-to-br from-blue-300 to-indigo-400 opacity-20 filter blur-xl" />

              {/* Central vector illustration - Official UKM LIKM Logo */}
              <Logo className="w-48 h-48 sm:w-64 sm:h-64 z-15 filter drop-shadow-md hover:scale-105 transition-transform duration-300" />

              {/* Floating feature badges */}
              <div className="absolute top-[18%] right-[10%] bg-white/90 backdrop-blur-xs p-2 rounded-xl shadow-lg border border-slate-100">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
              </div>
              <div className="absolute bottom-[20%] left-[8%] bg-white/90 backdrop-blur-xs p-2 rounded-xl shadow-lg border border-slate-100">
                <Gift className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="absolute bottom-[10%] right-[15%] bg-white/90 backdrop-blur-xs p-2 rounded-xl shadow-lg border border-slate-100">
                <ShoppingBag className="w-6 h-6 text-amber-600" />
              </div>
            </div>

            {/* Bottom rating score widget */}
            <div className="absolute bottom-4 right-[-10px] sm:right-4 z-20 bg-white rounded-2xl p-3 shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-white">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-800 leading-none">4.9/5 Rating</p>
                <p className="text-[10px] text-slate-400 font-medium">1.5K+ Diulas Penikmat</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ABOUT LIKM ── */}
      <div className="bg-white border-y border-slate-200/80 py-4 overflow-hidden relative">
        <div className="flex gap-16 items-center whitespace-nowrap animate-marquee w-max">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="flex gap-16 items-center">
              <span className="text-[11px] font-extrabold tracking-widest text-slate-400 uppercase flex items-center gap-2">LIKM, mitra terpercaya untuk bisnis mahasiswa <span className="text-blue-500">✦</span></span>
              <span className="text-[11px] font-extrabold tracking-widest text-slate-400 uppercase flex items-center gap-2">Membina usaha, mengkurasi produk, dan membuka akses pasar <span className="text-blue-500">✦</span></span>
              <span className="text-[11px] font-extrabold tracking-widest text-slate-400 uppercase flex items-center gap-2">Produk mitra bisnis terpercaya dari wirausaha binaan LIKM <span className="text-blue-500">✦</span></span>
              <span className="text-[11px] font-extrabold tracking-widest text-slate-400 uppercase flex items-center gap-2">Bersama LIKM, tumbuhkan bisnis yang mandiri dan berdaya saing <span className="text-blue-500">✦</span></span>
              <span className="text-[11px] font-extrabold tracking-widest text-slate-400 uppercase flex items-center gap-2">Inkubasi bisnis mahasiswa dengan pendampingan yang berkelanjutan <span className="text-blue-500">✦</span></span>
            </div>
          ))}
        </div>
      </div>

      {/* ── ABOUT CONTEXT US ── */}
      <section id="about" className="py-16 px-6 bg-white border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full uppercase tracking-widest">
              Tentang LIKM UIN Bandung
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-800 tracking-tight">
              Pusat Inkubasi &amp; Komersialisasi Bisnis Mahasiswa
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed md:px-6">
              Lembaga Inkubasi Kewirausahaan Mahasiswa (LIKM) UIN Sunan Gunung Djati Bandung hadir membina, menginkubasi, dan memasarkan karya wirausaha kreatif civitas akademika ke pasar digital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Item 1 */}
            <div className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all space-y-4 bg-slate-50/50">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-extrabold mx-auto">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-slate-800 text-base">Inkubasi &amp; Kurasi Produk</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Setiap produk kuliner, kriya kreatif, dan merchandise inovasi mahasiswa melalui tahap mentoring dan pengujian standar mutu sebelum dipasarkan.
              </p>
            </div>

            {/* Item 2 */}
            <div className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all space-y-4 bg-slate-50/50">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-extrabold mx-auto">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-slate-800 text-base">Pelatihan &amp; Legalitas</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                LIKM mendampingi mahasiswa dalam pengurusan NIB, sertifikasi Halal, P-IRT, manajemen keuangan usaha mandiri, dan strategi pemasaran digital modern.
              </p>
            </div>

            {/* Item 3 */}
            <div className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all space-y-4 bg-slate-50/50">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-extrabold mx-auto">
                <Handshake className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-slate-800 text-base">Dukungan Ekonomi Mandiri</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Setiap transaksi langsung mendukung kemandirian finansial mahasiswa wirausaha, menggerakkan ekosistem inkubator bisnis kampus yang berdaya saing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ORGANIZATION PROFILE & EVENT REPORTS ── */}
      <OrganizationInfo 
        events={events}
        setEvents={setEvents}
        feedbacks={feedbacks}
        setFeedbacks={setFeedbacks}
        teamMembers={teamMembers}
        setTeamMembers={setTeamMembers}
        orgProfile={orgProfile}
        setOrgProfile={setOrgProfile}
        startups={startups}
        setStartups={setStartups}
        programs={programs}
        setPrograms={setPrograms}
        showToast={showToast}
        isAdmin={isAdmin}
        onOpenAdminLogin={() => setAdminLoginOpen(true)}
      />

      {/* ── PRODUCTS SECTION ── */}
      <section id="products" className="py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-2">
              <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">
                Mitra yang Bekerjasama
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 tracking-tight">
                Produk Unggulan Mitra Terbaik
              </h2>
              <p className="text-xs md:text-sm text-slate-500 font-medium">
                Dukung wirausaha binaan UKM LIKM dengan membeli produk lokal berkualitas premium langsung dari para mitra yang bekerjasama.
              </p>
            </div>

            {/* Search Input block */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari produk, pelapak, kota..."
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold border-0 bg-transparent cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Unified Partner Banner instead of specific categories */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 select-none shrink-0 shadow-sm border border-blue-200/50">
                <Handshake className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-black tracking-widest text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/60">Mitra yang Bekerjasama</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-[9px] text-emerald-600 font-extrabold tracking-wide uppercase">Terverifikasi Resmi</span>
                </div>
                <h3 className="font-sans font-extrabold text-slate-800 text-base leading-snug">
                  100% Hasil Karya Wirausaha Mahasiswa Binaan UKM LIKM
                </h3>
                <p className="text-xs text-slate-500 leading-snug">
                  Seluruh transaksi diproses terpusat dengan jaminan COD aman langsung ke alamat warga tanpa perantara.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end shrink-0">
              <button
                type="button"
                onClick={() => setProductSubmissionOpen(true)}
                className="px-4 py-2 bg-white hover:bg-slate-50 text-blue-700 font-extrabold text-xs rounded-2xl border border-blue-200/80 shadow-xs flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Ajukan Produk Mitra
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-emerald-500/15 flex items-center gap-2 cursor-pointer transition-all border-0"
                >
                  <Plus className="w-4 h-4" /> Tambah Produk (Pengurus)
                </button>
              )}
              <span className="px-4 py-2 bg-blue-600 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-blue-500/15 flex items-center gap-2 select-none border-0">
                <ShoppingBag className="w-4 h-4" /> Semua Produk Mitra
              </span>
            </div>
          </div>

          {/* Secondary filter tabs (Bestseller, New, Diskon) */}
          <div className="flex flex-wrap gap-2 items-center border-b border-slate-200 pb-3">
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mr-2 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-400" /> Saring:
            </span>
            <button
              onClick={() => setActiveFilterTab('all')}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                activeFilterTab === 'all' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Semua Produk
            </button>
            <button
              onClick={() => setActiveFilterTab('bestseller')}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                activeFilterTab === 'bestseller' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Ulasan Terbaik (&ge; 4.9)
            </button>
            <button
              onClick={() => setActiveFilterTab('new')}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                activeFilterTab === 'new' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Produk Baru
            </button>
            <button
              onClick={() => setActiveFilterTab('discount')}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                activeFilterTab === 'discount' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Potongan Harga Diskon
            </button>
          </div>

          {/* Products Grid display */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <PackageSearch className="w-6 h-6" />
              </div>
              <p className="font-bold text-slate-800 text-sm">Produk Tidak Ditemukan</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Silakan ketik kata kunci pencarian alternatif atau bersihkan saringan penyortiran untuk melihat produk kembali.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setActiveFilterTab('all');
                }}
                className="mt-3 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                Atur Ulang Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard 
                  key={prod.id} 
                  product={prod} 
                  onViewDetails={(p) => setSelectedProduct(p)}
                  isAdmin={isAdmin}
                  onEditProduct={handleOpenEditProduct}
                  onDeleteProduct={handleDeleteProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>



      {/* ── WHY CHOOSE US (PLATFORM MATRIX) ── */}
      <section id="features" className="py-16 px-6 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full uppercase tracking-widest">
              Layanan Kami
            </span>
            <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
              Kenapa Memilih UKMLIKM?
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Sebuah ekosistem digital terpadu yang didesain secara khusus untuk melindungi pembeli dan melatih serta mendampingi penjual.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Box 1 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600">
                <Lock className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-sans font-bold text-slate-800 text-sm">Escrow Escaping Transaksi</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Sistem rekening penampung bersama terjamin. Dana penjual hanya dirilis setelah Anda benar menerima produk kriya pesanan sesuai foto aslinya.
              </p>
            </div>

            {/* Box 2 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-sans font-bold text-slate-800 text-sm">Kemitraan Logistik Cepat</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Kami bekerjasama erat dengan Pos Indonesia, J&amp;T, JNE, dan layanan logistik terpercaya guna menjamin biaya termurah bahkan dari pedalaman nusantara.
              </p>
            </div>

            {/* Box 3 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-sans font-bold text-slate-800 text-sm">Produk Terkurasi Resmi</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tidak ada produk replika bajakan. Seluruh pengrajin memiliki sertifikat tanda pendaftaran IKM resmi yang divalidasi oleh fasilitator platform.
              </p>
            </div>

            {/* Box 4 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600">
                <Heart className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-sans font-bold text-slate-800 text-sm">Dukung Komunitas Lokal</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                100% dari biaya jasa transaksi diinvestasikan ulang berbentuk pembinaan UMKM, pelatihan sanitasi makanan P-IRT, dan subsidi sertifikat Halal Gratis.
              </p>
            </div>

            {/* Box 5 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600">
                <Headphones className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-sans font-bold text-slate-800 text-sm">Layanan CS 24 Jam Pas</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tim dukungan operasional pembeli dan pelapak kami senantiasa siap menyelesaikan masalah logistik maupun pembayaran via obrolan langsung 24/7.
              </p>
            </div>

            {/* Box 6 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-sans font-bold text-slate-800 text-sm">Metode Pembayaran Banyak</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Bayar di tempat (COD) didukung penuh, transfer bank BCA/Mandiri/BNI langsung, QRIS instan otomatis, serta dompet digital GoPay, OVO, Dana.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS SECTION ── */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">
              Suara Komunitas
            </span>
            <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
              Testimoni Pengguna &amp; Pelapak
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              Cerita nyata dari pembeli setia dan wirausahawan daerah yang bertumbuh bersama platform UKMLIKM
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testi) => (
              <div key={testi.id} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex text-amber-500">
                    {Array.from({ length: testi.stars }).map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{testi.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-slate-100 mt-6 md:mt-8">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-700 to-indigo-500 flex items-center justify-center font-bold text-white text-xs">
                    {testi.avatarName}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-snug">{testi.name}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER CORE ── */}
      <Footer onShowToast={showToast} onAdminLoginClick={() => setAdminLoginOpen(true)} />

      {/* ── DUAL MODAL SYSTEMS: DETAILS & SUCCESS BILL ── */}

      {/* 1. PRODUCT DETAIL POPUP MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[300] flex items-center justify-center p-4"
          >
            <motion.div
              layoutId={`product-card-${selectedProduct.id}`}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col relative max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 hover:bg-white backdrop-blur-xs shadow-md shadow-slate-200/50 cursor-pointer flex items-center justify-center text-slate-500 hover:text-slate-800 border border-slate-100 z-50 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="overflow-y-auto flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Product Visual Container */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center h-60 md:h-auto min-h-[240px] select-none relative p-6">
                    {selectedProduct.imageUrl ? (
                      <img 
                        src={selectedProduct.imageUrl} 
                        alt={selectedProduct.name} 
                        className="w-full h-full object-cover rounded-xl shadow-md"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-3xl bg-white shadow-lg border border-blue-100 flex items-center justify-center text-blue-600">
                        <Package className="w-12 h-12" />
                      </div>
                    )}
                    {/* Location indicator */}
                    <div className="absolute bottom-3 left-3 bg-white/95 px-3 py-1 rounded-full text-[10px] font-bold text-slate-700 flex items-center gap-1 shadow-sm">
                      <MapPin className="w-3.5 h-3.5 text-red-500" />
                      {selectedProduct.location}
                    </div>
                  </div>

                  {/* Product descriptive text */}
                  <div className="p-6 space-y-4">
                    <div>
                      <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest">
                        Pilihan Artisan UKMLIKM
                      </span>
                      <h3 className="font-display font-semibold text-lg text-slate-900 leading-tight mt-1">
                        {selectedProduct.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        Pelapak: <span className="text-slate-800 font-bold">{selectedProduct.sellerName}</span>
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tentang Produk ini:</p>
                      <p className="text-xs text-slate-600 leading-relaxed max-h-36 overflow-y-auto">
                        {selectedProduct.description}
                      </p>
                    </div>

                    {/* Rating blocks */}
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-500 text-xs">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(selectedProduct.rating) ? 'fill-current' : 'text-slate-200'}`} />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        {selectedProduct.rating} ({selectedProduct.reviewsCount} Ulasan)
                      </span>
                    </div>

                    {/* Pricing comparison with clear Discount details */}
                    {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price ? (
                      <div className="bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-200 rounded-2xl p-3.5 space-y-2.5 my-2">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-white bg-rose-600 px-2.5 py-1 rounded-lg shadow-xs">
                            <Tag className="w-3 h-3 fill-current" /> Diskon {Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)}%
                          </span>
                          <span className="text-[11px] font-extrabold text-rose-700 bg-white/90 px-2.5 py-1 rounded-lg border border-rose-200 shadow-2xs">
                            Total Hemat: {rupiah(selectedProduct.originalPrice - selectedProduct.price)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-rose-200/60">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Harga Sebelum (Normal):</span>
                            <span className="text-sm text-slate-400 font-bold line-through">
                              {rupiah(selectedProduct.originalPrice)}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] uppercase font-black text-rose-600 tracking-wider block">Harga Sesudah (Diskon):</span>
                            <span className="font-display font-black text-xl text-rose-600">
                              {rupiah(selectedProduct.price)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-2 border-t border-slate-100 pt-3">
                        <span className="text-xs text-slate-500 font-medium mr-1">Harga Resmi:</span>
                        <span className="font-display font-extrabold text-xl text-blue-600">
                          {rupiah(selectedProduct.price)}
                        </span>
                      </div>
                    )}

                    {/* Actions banner */}
                    <div className="pt-2 space-y-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          openWhatsAppProductOrder(selectedProduct.name, selectedProduct.price, selectedProduct.sellerName, undefined, selectedProduct.contactPhone);
                        }}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs cursor-pointer text-center select-none border-0 flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Pesan Otomatis via WhatsApp</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. ADMINISTRATOR SECURE ACCESS PORTAL */}
      {adminLoginOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[400] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full border border-slate-100 shadow-2xl overflow-hidden flex flex-col animate-slide-in relative">
            <button
              onClick={() => {
                setAdminLoginOpen(false);
                setAdminError('');
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer border-0"
              title="Tutup Modal"
            >
              ✕
            </button>

            <div className="p-6 sm:p-8 text-center space-y-6">
              {/* Shield lock mascot */}
              <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-inner">
                <Lock className="w-8 h-8 text-blue-600 animate-pulse" />
              </div>

              <div className="space-y-1">
                <h3 className="font-display font-black text-slate-900 text-xl tracking-tight leading-tight">
                  Login Portal Pengurus LIKM
                </h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Masukkan username dan password pengurus LIKM untuk mengakses sistem.
                </p>
              </div>

              {/* Form inputs */}
              <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
                {adminError && (
                  <p className="text-[11px] font-bold text-red-500 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
                    {adminError}
                  </p>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block p-0">Username</label>
                  <input
                    type="text"
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    placeholder="Masukkan username..."
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-slate-50"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block p-0">Password</label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Masukkan password..."
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-slate-50"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs cursor-pointer shadow-md shadow-blue-500/10 transition-all text-center border-0"
                >
                  Masuk Sistem &rarr;
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 4. PRODUCT EDIT MODAL (PENGURUS) */}
      <ProductEditModal
        isOpen={productModalOpen}
        productToEdit={productToEdit}
        onClose={() => setProductModalOpen(false)}
        onSave={handleSaveProduct}
        onDelete={handleDeleteProduct}
        onUploadImage={handleUploadProductImage}
        showToast={showToast}
      />

      {/* 4B. PRODUCT SUBMISSION MODAL (PENGAJUAN MITRA & MAHASISWA) */}
      <ProductSubmissionModal
        isOpen={productSubmissionOpen}
        onClose={() => setProductSubmissionOpen(false)}
        onSubmit={handleProductSubmit}
        showToast={showToast}
      />

      {/* 5. ADMIN DASHBOARD CONTROL PANEL OVERLAY */}
      <AdminDashboard
        isOpen={adminDashboardOpen}
        isAdmin={isAdmin}
        adminToken={adminToken}
        onOpenLogin={() => setAdminLoginOpen(true)}
        onClose={() => setAdminDashboardOpen(false)}
        onLogout={handleAdminLogout}
        events={events}
        setEvents={setEvents}
        feedbacks={feedbacks}
        setFeedbacks={setFeedbacks}
        teamMembers={teamMembers}
        setTeamMembers={setTeamMembers}
        products={products}
        setProducts={setProducts}
        onSaveProduct={handleSaveProduct}
        onDeleteProductRemote={handleDeleteProduct}
        onUploadProductImage={handleUploadProductImage}
        orgProfile={orgProfile}
        setOrgProfile={setOrgProfile}
        startups={startups}
        setStartups={setStartups}
        programs={programs}
        setPrograms={setPrograms}
        showToast={showToast}
      />

      {/* ── DYNAMIC TOASTS PANEL ── */}
      <div 
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[500] px-6 py-3 rounded-full text-xs font-bold text-white bg-slate-900 border border-slate-800 shadow-xl transition-all duration-350 flex items-center justify-center gap-2 ${
          toastActive ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-[0.8] pointer-events-none'
        }`}
      >
        <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
        {toastMessage}
      </div>
    </div>
  );
}
