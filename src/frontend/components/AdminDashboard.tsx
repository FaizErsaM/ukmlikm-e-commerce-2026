import React from 'react';
import { 
  Users, 
  Calendar, 
  Award, 
  MapPin, 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Flame, 
  X, 
  LayoutDashboard, 
  LogOut, 
  Eye, 
  Sparkles,
  CheckCircle,
  HelpCircle,
  Activity,
  ChevronRight,
  TrendingUp,
  FileSpreadsheet,
  ShoppingBag,
  MessageSquare,
  Star,
  Camera,
  Upload,
  Inbox,
  Save,
  Clock,
  Package,
  UserPlus,
  Key,
  Edit3,
  Lock,
  UserCheck,
  DollarSign,
  Tag,
  ArrowUp,
  Rocket,
  Info,
  Phone,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter
} from 'lucide-react';
import { PastEvent, Feedback, TeamMember, Product } from '../types';
import { PAST_EVENTS, CATEGORIES } from '../data';

import { OrganizationProfile, StartupShowcase, LikmProgram } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  isAdmin?: boolean;
  adminToken?: string | null;
  onOpenLogin?: () => void;
  onClose: () => void;
  onLogout: () => void;
  events: PastEvent[];
  setEvents: React.Dispatch<React.SetStateAction<PastEvent[]>>;
  feedbacks: Feedback[];
  setFeedbacks: React.Dispatch<React.SetStateAction<Feedback[]>>;
  teamMembers: TeamMember[];
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  products?: Product[];
  setProducts?: React.Dispatch<React.SetStateAction<Product[]>>;
  onSaveProduct?: (data: Partial<Product> & { id?: number }) => Promise<void> | void;
  onDeleteProductRemote?: (id: number) => Promise<void> | void;
  onUploadProductImage?: (file: File) => Promise<string>;
  orgProfile?: OrganizationProfile;
  setOrgProfile?: React.Dispatch<React.SetStateAction<OrganizationProfile>>;
  startups?: StartupShowcase[];
  setStartups?: React.Dispatch<React.SetStateAction<StartupShowcase[]>>;
  programs?: LikmProgram[];
  setPrograms?: React.Dispatch<React.SetStateAction<LikmProgram[]>>;
  showToast: (msg: string) => void;
}

export default function AdminDashboard({ 
  isOpen, 
  isAdmin,
  adminToken,
  onOpenLogin,
  onClose, 
  onLogout, 
  events, 
  setEvents, 
  feedbacks,
  setFeedbacks,
  teamMembers,
  setTeamMembers,
  products = [],
  setProducts,
  onSaveProduct,
  onDeleteProductRemote,
  onUploadProductImage,
  orgProfile,
  setOrgProfile,
  startups = [],
  setStartups,
  programs = [],
  setPrograms,
  showToast 
}: AdminDashboardProps) {

  // Form State Event
  const [title, setTitle] = React.useState('');
  const [date, setDate] = React.useState('');
  const [locationName, setLocationName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [emoji, setEmoji] = React.useState('📢');
  const [attendeesCount, setAttendeesCount] = React.useState(120);
  const [impactGoal, setImpactGoal] = React.useState('');
  const [galleryInput, setGalleryInput] = React.useState('🎉, 📄, 🤝');
  const [imageUrl, setImageUrl] = React.useState('');
  const [uploadMode, setUploadMode] = React.useState<'file' | 'url'>('file');
  const [dragActive, setDragActive] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Form State Products (E-Commerce & Product Lifecycle)
  const [editingProductId, setEditingProductId] = React.useState<number | null>(null);
  const [pName, setPName] = React.useState('');
  const [pCategory, setPCategory] = React.useState('agribisnis');
  const [pPrice, setPPrice] = React.useState<number>(25000);
  const [pOriginalPrice, setPOriginalPrice] = React.useState<number | ''>('');
  const [pSeller, setPSeller] = React.useState('');
  const [pContactPhone, setPContactPhone] = React.useState('6285163657003');
  const [pLocation, setPLocation] = React.useState('Bandung');
  const [pDescription, setPDescription] = React.useState('');
  const [pImage, setPImage] = React.useState('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop');
  const [pRating, setPRating] = React.useState<number>(4.8);
  const [pBadge, setPBadge] = React.useState<'bestseller' | 'new' | 'sale' | 'none'>('bestseller');
  const [pIsPublished, setPIsPublished] = React.useState<boolean>(true);
  const [productFilter, setProductFilter] = React.useState<'all' | 'published' | 'hidden' | 'discount'>('all');
  const [productSearch, setProductSearch] = React.useState<string>('');

  const [pImageUploading, setPImageUploading] = React.useState(false);

  // Foto produk sekarang diunggah ke Supabase Storage lewat backend,
  // bukan diubah jadi base64 dan ditumpuk ke localStorage lagi.
  const handleProductImageUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast("File yang diunggah harus berupa gambar (JPG, PNG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("Ukuran foto maksimal 5MB.");
      return;
    }
    if (!onUploadProductImage) {
      showToast("Fitur upload foto belum terhubung ke server.");
      return;
    }
    try {
      setPImageUploading(true);
      const url = await onUploadProductImage(file);
      setPImage(url);
      showToast("Foto produk berhasil diunggah!");
    } catch (error: any) {
      showToast(`Gagal mengunggah foto: ${error.message}`);
    } finally {
      setPImageUploading(false);
    }
  };

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast("File yang diunggah harus berupa gambar (JPEG, PNG, WEBP, dll).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Ukuran gambar terlalu besar. Batas maksimal adalah 2MB agar muat di penyimpanan sistem.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setImageUrl(e.target.result as string);
        showToast("Foto berhasil diunggah dan dikompresi!");
      }
    };
    reader.onerror = () => {
      showToast("Gagal membaca file gambar.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleChangeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleImageFile(e.target.files[0]);
    }
  };

  // Active form section
  type TabType = 'create' | 'list' | 'products' | 'org_profile' | 'startups' | 'programs' | 'team' | 'feedbacks';
  const [activeTab, setActiveTab] = React.useState<TabType>('create');

  // Org Profile Form State
  const [orgName, setOrgName] = React.useState(orgProfile?.name || 'UKM LIKM UIN Sunan Gunung Djati Bandung');
  const [orgTagline, setOrgTagline] = React.useState(orgProfile?.tagline || 'Wadah Inovasi & Kewirausahaan Mahasiswa');
  const [orgPhone, setOrgPhone] = React.useState(orgProfile?.phone || '6285163657003');
  const [orgEmail, setOrgEmail] = React.useState(orgProfile?.email || 'likm@uinsgd.ac.id');
  const [orgAddress, setOrgAddress] = React.useState(orgProfile?.address || 'Gedung Student Center Lt. 2, Kampus 1 UIN SGD Bandung, Jl. A.H. Nasution No. 105, Cipadung, Cibiru, Kota Bandung, Jawa Barat 40614');
  const [orgWebsite, setOrgWebsite] = React.useState(orgProfile?.website || 'https://likm-uinsgd.ac.id');
  const [orgSocials, setOrgSocials] = React.useState(orgProfile?.socials || '@likm_uinsgd');
  const [orgVision, setOrgVision] = React.useState(orgProfile?.vision || 'Menjadi pusat inkubasi wirausaha muda terdepan yang berdaya saing global');
  const [orgMissionsText, setOrgMissionsText] = React.useState((orgProfile?.missions || []).join('\n'));
  const [orgDescription, setOrgDescription] = React.useState(orgProfile?.description || '');
  const [orgMainGoal, setOrgMainGoal] = React.useState(orgProfile?.mainGoal || '');
  const [orgWhyLikm, setOrgWhyLikm] = React.useState(orgProfile?.whyLikm || '');

  React.useEffect(() => {
    if (orgProfile) {
      setOrgName(orgProfile.name || '');
      setOrgTagline(orgProfile.tagline || '');
      setOrgPhone(orgProfile.phone || '6285163657003');
      setOrgEmail(orgProfile.email || 'likm@uinsgd.ac.id');
      setOrgAddress(orgProfile.address || '');
      setOrgWebsite(orgProfile.website || '');
      setOrgSocials(orgProfile.socials || '');
      setOrgVision(orgProfile.vision || '');
      setOrgMissionsText((orgProfile.missions || []).join('\n'));
      setOrgDescription(orgProfile.description || '');
      setOrgMainGoal(orgProfile.mainGoal || '');
      setOrgWhyLikm(orgProfile.whyLikm || '');
    }
  }, [orgProfile]);

  // Startup Showcase Form State
  const [stEditingId, setStEditingId] = React.useState<string | null>(null);
  const [stName, setStName] = React.useState('');
  const [stOwner, setStOwner] = React.useState('');
  const [stCategory, setStCategory] = React.useState('Kuliner & Agribisnis');
  const [stDescription, setStDescription] = React.useState('');
  const [stImageUrl, setStImageUrl] = React.useState('');
  const [stBadge, setStBadge] = React.useState('Binaan LIKM');

  // Program Kerja Form State
  const [prEditingId, setPrEditingId] = React.useState<number | null>(null);
  const [prTitle, setPrTitle] = React.useState('');
  const [prCategory, setPrCategory] = React.useState('Edukasi & Pelatihan');
  const [prBadge, setPrBadge] = React.useState('Utama');
  const [prIcon, setPrIcon] = React.useState('🎓');
  const [prDescription, setPrDescription] = React.useState('');

  const handleSaveOrgProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setOrgProfile) return;
    const updated: OrganizationProfile = {
      ...orgProfile,
      name: orgName.trim(),
      tagline: orgTagline.trim(),
      phone: orgPhone.trim(),
      email: orgEmail.trim(),
      address: orgAddress.trim(),
      website: orgWebsite.trim(),
      socials: orgSocials.trim(),
      vision: orgVision.trim(),
      missions: orgMissionsText.split('\n').filter(m => m.trim().length > 0),
      description: orgDescription.trim(),
      mainGoal: orgMainGoal.trim(),
      whyLikm: orgWhyLikm.trim(),
      foundedDate: orgProfile?.foundedDate || '2 Mei 1996',
      sifat: orgProfile?.sifat || 'Lembaga Kemahasiswaan Otonom',
      founders: orgProfile?.founders || ["Bapak Eman dan Tim Pendiri LIKM"],
      naungan: orgProfile?.naungan || "UIN Sunan Gunung Djati Bandung",
      keyCounters: orgProfile?.keyCounters || []
    };
    setOrgProfile(updated);
    localStorage.setItem('yayasan_org_profile', JSON.stringify(updated));
    showToast("Profil, Alamat, & Kontak WhatsApp Admin LIKM berhasil diperbarui!");
  };

  const handleSaveStartup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setStartups) return;
    if (!stName.trim()) {
      showToast("Nama startup wajib diisi.");
      return;
    }
    let updatedList: StartupShowcase[] = [];
    if (stEditingId) {
      updatedList = startups.map(s => s.id === stEditingId ? {
        ...s,
        name: stName.trim(),
        owner: stOwner.trim() || 'Mahasiswa LIKM',
        category: stCategory,
        description: stDescription.trim(),
        imageUrl: stImageUrl.trim() || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
        badge: stBadge.trim() || 'Binaan LIKM'
      } : s);
      showToast(`Foto & Data Startup "${stName}" berhasil diperbarui!`);
    } else {
      const newItem: StartupShowcase = {
        id: 'st-' + Date.now(),
        name: stName.trim(),
        owner: stOwner.trim() || 'Mahasiswa LIKM',
        category: stCategory,
        description: stDescription.trim(),
        imageUrl: stImageUrl.trim() || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
        badge: stBadge.trim() || 'Binaan LIKM'
      };
      updatedList = [newItem, ...startups];
      showToast(`Foto & Data Startup baru "${newItem.name}" berhasil ditambahkan!`);
    }
    setStartups(updatedList);
    localStorage.setItem('yayasan_startups', JSON.stringify(updatedList));
    setStEditingId(null);
    setStName('');
    setStOwner('');
    setStCategory('Kuliner & Agribisnis');
    setStDescription('');
    setStImageUrl('');
    setStBadge('Binaan LIKM');
  };

  const handleDeleteStartup = (id: string) => {
    if (!setStartups) return;
    const target = startups.find(s => s.id === id);
    const updatedList = startups.filter(s => s.id !== id);
    setStartups(updatedList);
    localStorage.setItem('yayasan_startups', JSON.stringify(updatedList));
    showToast(`Foto Startup "${target?.name || ''}" telah dihapus.`);
  };

  const handleSaveProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setPrograms) return;
    if (!prTitle.trim()) {
      showToast("Nama Program Kerja wajib diisi.");
      return;
    }
    let updatedList: LikmProgram[] = [];
    if (prEditingId !== null) {
      updatedList = programs.map(p => p.id === prEditingId ? {
        ...p,
        title: prTitle.trim(),
        category: prCategory.trim() || 'Edukasi & Pelatihan',
        badge: prBadge.trim() || 'Utama',
        icon: prIcon.trim() || '🎓',
        description: prDescription.trim()
      } : p);
      showToast(`Program Kerja "${prTitle}" berhasil diperbarui!`);
    } else {
      const newItem: LikmProgram = {
        id: Date.now(),
        title: prTitle.trim(),
        category: prCategory.trim() || 'Edukasi & Pelatihan',
        badge: prBadge.trim() || 'Utama',
        icon: prIcon.trim() || '🎓',
        description: prDescription.trim()
      };
      updatedList = [...programs, newItem];
      showToast(`Program Kerja Baru "${newItem.title}" berhasil ditambahkan!`);
    }
    setPrograms(updatedList);
    localStorage.setItem('yayasan_programs', JSON.stringify(updatedList));
    setPrEditingId(null);
    setPrTitle('');
    setPrCategory('Edukasi & Pelatihan');
    setPrBadge('Utama');
    setPrIcon('🎓');
    setPrDescription('');
  };

  const handleDeleteProgram = (id: number) => {
    if (!setPrograms) return;
    const target = programs.find(p => p.id === id);
    const updatedList = programs.filter(p => p.id !== id);
    setPrograms(updatedList);
    localStorage.setItem('yayasan_programs', JSON.stringify(updatedList));
    showToast(`Program Kerja "${target?.title || ''}" telah dihapus.`);
  };

  // Event editing state
  const [editingEvent, setEditingEvent] = React.useState<PastEvent | null>(null);

  // Workspace scroll control
  const mainContentRef = React.useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  const handleWorkspaceScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop > 160) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  const scrollToWorkspaceTop = () => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTab = (tab: TabType) => {
    setActiveTab(tab);
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Server Orders monitoring & status management state
  const [orders, setOrders] = React.useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = React.useState(false);
  const [orderFilter, setOrderFilter] = React.useState<'all' | 'PENDING' | 'DIPROSES' | 'SELESAI' | 'DIBATALKAN'>('all');

  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      let serverOrders: any[] = [];
      try {
        const res = await fetch('/api/admin/orders', {
          headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : {}
        });
        if (res.ok) {
          serverOrders = await res.json();
        }
      } catch (e) {
        console.log("Fetch server orders error:", e);
      }

      const storedLocal = localStorage.getItem('likm_orders');
      let localOrders: any[] = [];
      if (storedLocal) {
        try {
          localOrders = JSON.parse(storedLocal);
        } catch (e) {
          localOrders = [];
        }
      }

      // Merge and deduplicate orders by ID
      const mergedMap = new Map();
      [...serverOrders, ...localOrders].forEach(ord => {
        if (ord && ord.id) {
          // ensure order has a default status if missing
          const cleanOrd = {
            ...ord,
            status: ord.status || 'DIPROSES'
          };
          mergedMap.set(ord.id, cleanOrd);
        }
      });

      const allOrders = Array.from(mergedMap.values()).sort((a, b) => 
        new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
      );

      setOrders(allOrders);
      localStorage.setItem('likm_orders', JSON.stringify(allOrders));
    } catch (err) {
      console.error("Gagal mengambil data pesanan:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    const updated = orders.map(ord => ord.id === orderId ? { ...ord, status: newStatus } : ord);
    setOrders(updated);
    localStorage.setItem('likm_orders', JSON.stringify(updated));
    showToast(`Status pesanan ID ${orderId} berhasil diubah ke: ${newStatus}`);
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus/mengarsip catatan pesanan ID: ${orderId}?`)) {
      const updated = orders.filter(ord => ord.id !== orderId);
      setOrders(updated);
      localStorage.setItem('likm_orders', JSON.stringify(updated));
      showToast(`Pesanan ID ${orderId} telah dihapus.`);
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      fetchOrders();
    }
  }, [isOpen, activeTab, adminToken]);

  // Team Member Form State
  const [editingMemberId, setEditingMemberId] = React.useState<string | null>(null);
  const [tmName, setTmName] = React.useState('');
  const [tmRole, setTmRole] = React.useState('');
  const [tmAvatar, setTmAvatar] = React.useState('👨‍💼');
  const [tmDescription, setTmDescription] = React.useState('');
  const [avatarType, setAvatarType] = React.useState<'emoji' | 'upload'>('emoji');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024 * 1.5) { // 1.5 MB limit to avoid localStorage overflow
      showToast("Foto terlalu besar! Gunakan foto berukuran di bawah 1.5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setTmAvatar(reader.result);
        showToast("Foto berhasil diunggah!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tmName.trim() || !tmRole.trim() || !tmDescription.trim()) {
      showToast("Harap lengkapi nama, jabatan, dan deskripsi pengurus!");
      return;
    }
    if (avatarType === 'upload' && (!tmAvatar || !tmAvatar.startsWith('data:'))) {
      showToast("Harap unggah foto profil terlebih dahulu!");
      return;
    }

    if (editingMemberId) {
      // Edit mode
      const updated = teamMembers.map(tm => {
        if (tm.id === editingMemberId) {
          return {
            ...tm,
            name: tmName.trim(),
            role: tmRole.trim(),
            avatar: tmAvatar,
            description: tmDescription.trim()
          };
        }
        return tm;
      });
      setTeamMembers(updated);
      localStorage.setItem('yayasan_team', JSON.stringify(updated));
      showToast("Data dewan pengurus berhasil diperbarui!");
      setEditingMemberId(null);
    } else {
      // Add mode
      const newMember: TeamMember = {
        id: 'tm-' + Date.now(),
        name: tmName.trim(),
        role: tmRole.trim(),
        avatar: tmAvatar,
        description: tmDescription.trim()
      };
      const updated = [...teamMembers, newMember];
      setTeamMembers(updated);
      localStorage.setItem('yayasan_team', JSON.stringify(updated));
      showToast("Anggota pengurus baru berhasil bergabung!");
    }

    // Reset Form
    setTmName('');
    setTmRole('');
    setTmAvatar('👨‍💼');
    setTmDescription('');
    setAvatarType('emoji');
  };

  const handleEditTeamMemberClick = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setTmName(member.name);
    setTmRole(member.role);
    setTmAvatar(member.avatar);
    setTmDescription(member.description);
    if (member.avatar && (member.avatar.startsWith('data:') || member.avatar.startsWith('http://') || member.avatar.startsWith('https://'))) {
      setAvatarType('upload');
    } else {
      setAvatarType('emoji');
    }
    showToast(`Mengedit data: ${member.name}`);
  };

  const handleDeleteTeamMember = (id: string) => {
    if (confirm("Apakah Anda yakin ingin mengeluarkan anggota dewan pengurus ini dari daftar?")) {
      const updated = teamMembers.filter(tm => tm.id !== id);
      setTeamMembers(updated);
      localStorage.setItem('yayasan_team', JSON.stringify(updated));
      showToast("Anggota pengurus berhasil dikeluarkan.");
      if (editingMemberId === id) {
        setEditingMemberId(null);
        setTmName('');
        setTmRole('');
        setTmAvatar('👨‍💼');
        setTmDescription('');
      }
    }
  };

  // Product Handlers
  // PENTING: form ini TIDAK LAGI menulis langsung ke `products` state / localStorage.
  // Semua simpan produk dipusatkan lewat prop onSaveProduct (dari App.tsx -> Supabase),
  // supaya tidak ada dua tempat berbeda yang menulis data produk secara bersamaan
  // (itu penyebab data produk sebelumnya bisa terduplikat/tertimpa).
  const [savingProduct, setSavingProduct] = React.useState(false);

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) {
      showToast("Nama produk tidak boleh kosong.");
      return;
    }
    if (!onSaveProduct) {
      showToast("Fitur simpan produk belum terhubung ke server.");
      return;
    }

    const payload: Partial<Product> & { id?: number } = {
      id: editingProductId ?? undefined,
      name: pName.trim(),
      category: pCategory,
      emoji: '📦',
      price: Number(pPrice) || 0,
      originalPrice: pOriginalPrice !== '' ? Number(pOriginalPrice) : null,
      sellerName: pSeller.trim() || 'UKM LIKM Binaan',
      contactPhone: pContactPhone.trim() || '6285163657003',
      location: pLocation.trim() || 'Bandung',
      description: pDescription.trim() || 'Produk unggulan wirausaha mahasiswa LIKM.',
      imageUrl: pImage || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
      rating: Number(pRating) || 4.8,
      badge: pBadge === 'none' ? undefined : (pBadge as any),
      isPublished: pIsPublished,
      status: pIsPublished ? 'published' : 'draft'
    };

    try {
      setSavingProduct(true);
      await onSaveProduct(payload);
      setEditingProductId(null);
      // Reset Form
      setPName('');
      setPCategory('agribisnis');
      setPPrice(25000);
      setPOriginalPrice('');
      setPSeller('');
      setPContactPhone('6285163657003');
      setPLocation('Bandung');
      setPDescription('');
      setPImage('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop');
      setPRating(4.8);
      setPBadge('bestseller');
      setPIsPublished(true);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleEditProductClick = (prod: Product) => {
    setEditingProductId(prod.id);
    setPName(prod.name);
    setPCategory(prod.category);
    setPPrice(prod.price);
    setPOriginalPrice(prod.originalPrice ?? '');
    setPSeller(prod.sellerName);
    setPContactPhone(prod.contactPhone || '6285163657003');
    setPLocation(prod.location);
    setPDescription(prod.description);
    setPImage(prod.imageUrl || '');
    setPRating(prod.rating);
    setPBadge(prod.badge ? (prod.badge as any) : 'none');
    setPIsPublished(prod.isPublished !== false);
    setActiveTab('products');
    showToast(`Mengedit produk: ${prod.name}`);
  };

  const handleTogglePublishProduct = (id: number) => {
    if (!setProducts) return;
    const target = products.find(p => p.id === id);
    if (!target) return;
    const nextState = target.isPublished === false;
    const updated = products.map(p => p.id === id ? {
      ...p,
      isPublished: nextState,
      status: nextState ? 'published' as const : 'draft' as const
    } : p);
    setProducts(updated);
    localStorage.setItem('yayasan_products', JSON.stringify(updated));
    showToast(nextState 
      ? `🟢 Produk "${target.name}" sekarang TAYANG di depan website.`
      : `⚪ Produk "${target.name}" sekarang DISEMBUNYIKAN dari depan.`);
  };

  const handleQuickApproveProduct = (id: number) => {
    if (!setProducts) return;
    const target = products.find(p => p.id === id);
    if (!target) return;
    const updated = products.map(p => p.id === id ? {
      ...p,
      isPublished: true,
      status: 'published' as const
    } : p);
    setProducts(updated);
    localStorage.setItem('yayasan_products', JSON.stringify(updated));
    showToast(`🎉 Produk "${target.name}" berhasil DISETUJUI & TAYANG di website!`);
  };

  const handleDeleteProduct = async (id: number) => {
    if (!onDeleteProductRemote) return;
    if (confirm("Apakah Anda yakin ingin menghapus produk ini dari katalog store?")) {
      await onDeleteProductRemote(id);
      if (editingProductId === id) {
        setEditingProductId(null);
        setPName('');
      }
    }
  };

  if (!isOpen) return null;

  // Helper for Rupiah formatting
  const rupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  // Handle Event Upload
  const handleUploadEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !locationName.trim() || !description.trim() || !impactGoal.trim()) {
      showToast("Harap isi seluruh isian wajib bertanda bintang (*).");
      return;
    }

    const newEvent: PastEvent = {
      id: Date.now(),
      title: title.trim(),
      date: date.trim(),
      location: locationName.trim(),
      description: description.trim(),
      emoji,
      attendeesCount: Number(attendeesCount) || 120,
      impactGoal: impactGoal.trim(),
      galleryEmojis: galleryInput.split(',').map(s => s.trim()).filter(Boolean),
      imageUrl: imageUrl.trim() || undefined
    };

    const newEventsList = [newEvent, ...events];
    setEvents(newEventsList);
    localStorage.setItem('yayasan_events', JSON.stringify(newEventsList));
    showToast(`Sukses mempublikasikan laporan kegiatan: "${title}"!`);

    // Reset Form fields
    setTitle('');
    setDate('');
    setLocationName('');
    setDescription('');
    setEmoji('📢');
    setAttendeesCount(120);
    setImpactGoal('');
    setGalleryInput('🎉, 📄, 🤝');
    setImageUrl('');
    
    // Switch to list tab to see it
    setActiveTab('list');
  };

  // Handle Direct Event Photo Upload
  const handleDirectEventPhotoUpload = (eventId: number, file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast("File yang diunggah harus berupa gambar (JPEG, PNG, WEBP, dll).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Ukuran foto terlalu besar. Batas maksimal 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const newUrl = e.target.result as string;
        const updated = events.map(ev => ev.id === eventId ? { ...ev, imageUrl: newUrl } : ev);
        setEvents(updated);
        localStorage.setItem('yayasan_events', JSON.stringify(updated));
        showToast("Foto kegiatan berhasil diunggah dan diperbarui!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveEventPhoto = (eventId: number) => {
    const updated = events.map(ev => ev.id === eventId ? { ...ev, imageUrl: undefined } : ev);
    setEvents(updated);
    localStorage.setItem('yayasan_events', JSON.stringify(updated));
    showToast("Foto kegiatan berhasil dihapus.");
  };

  // Handle Event Deletion
  const handleDeleteEvent = (id: number, eventTitle: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus laporan "${eventTitle}"?`)) {
      const newEventsList = events.filter(ev => ev.id !== id);
      setEvents(newEventsList);
      localStorage.setItem('yayasan_events', JSON.stringify(newEventsList));
      showToast("Laporan kegiatan berhasil dihapus dari sistem.");
    }
  };

  // Helper functions for editing event modal
  const handlePrimaryPhotoUploadForEditingEvent = (file: File) => {
    if (!editingEvent) return;
    if (!file.type.startsWith('image/')) {
      showToast("File harus berupa gambar (JPEG, PNG, WEBP, dll).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Ukuran foto maksimal 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setEditingEvent({
          ...editingEvent,
          imageUrl: e.target.result as string
        });
        showToast("Foto utama diperbarui pada draf edit.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGalleryPhotoToEditingEvent = (file: File) => {
    if (!editingEvent) return;
    if (!file.type.startsWith('image/')) {
      showToast("File harus berupa gambar.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Ukuran foto maksimal 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const url = e.target.result as string;
        const currentGallery = editingEvent.galleryUrls || [];
        setEditingEvent({
          ...editingEvent,
          galleryUrls: [...currentGallery, url]
        });
        showToast("Foto galeri berhasil ditambahkan!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveGalleryPhotoFromEditingEvent = (index: number) => {
    if (!editingEvent) return;
    const currentGallery = editingEvent.galleryUrls || [];
    const updated = currentGallery.filter((_, idx) => idx !== index);
    setEditingEvent({
      ...editingEvent,
      galleryUrls: updated
    });
    showToast("Foto galeri dihapus.");
  };

  const handleSaveEventEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;
    if (!editingEvent.title.trim() || !editingEvent.date.trim() || !editingEvent.location.trim()) {
      showToast("Judul, tanggal, dan lokasi kegiatan tidak boleh kosong.");
      return;
    }
    const updatedList = events.map(ev => ev.id === editingEvent.id ? editingEvent : ev);
    setEvents(updatedList);
    localStorage.setItem('yayasan_events', JSON.stringify(updatedList));
    showToast(`Laporan kegiatan "${editingEvent.title}" dan daftar foto berhasil diperbarui!`);
    setEditingEvent(null);
  };

  // Handle Feedback Deletion
  const handleDeleteFeedback = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus aspirasi/saran dari warga ini?")) {
      const updated = feedbacks.filter(fb => fb.id !== id);
      setFeedbacks(updated);
      localStorage.setItem('yayasan_feedbacks', JSON.stringify(updated));
      showToast("Aspirasi/saran berhasil dihapus.");
    }
  };

  // Compute stats for dashboard
  const totalEvents = events.length;
  const totalImpactAudience = events.reduce((sum, e) => sum + (e.attendeesCount || 0), 0);
  const uniqueLocations = new Set(events.map(e => e.location.split(',').pop()?.trim())).size;

  if (!isOpen) return null;

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[550] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full border border-slate-100 shadow-2xl p-6 sm:p-8 text-center space-y-6 animate-slide-in">
          <div className="w-16 h-16 rounded-full bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-8 h-8 text-red-600 animate-pulse" />
          </div>
          
          <div className="space-y-2">
            <span className="inline-block bg-red-100 text-red-700 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border border-red-200">
              Akses Ditolak
            </span>
            <h3 className="font-display font-black text-slate-900 text-xl">
              Hak Akses Khusus Pengurus LIKM
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Anda tidak memiliki izin untuk membuka Control Center Pengurus. Silakan login terlebih dahulu menggunakan akun Pengurus LIKM.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              onClick={() => {
                onClose();
                if (onOpenLogin) onOpenLogin();
              }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs cursor-pointer shadow-md shadow-blue-500/10 transition-all border-0"
            >
              Login Portal Pengurus
            </button>
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer transition-all border-0"
            >
              Kembali Sebagai Pengunjung / Warga
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[550] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-[32px] w-full max-w-5xl h-[90vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden animate-slide-in">
        
        {/* DASHBOARD HEADER */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-black text-base sm:text-lg tracking-tight flex items-center gap-2">
                E-Control Center <span className="text-[10px] bg-blue-500/20 text-blue-400 font-extrabold uppercase px-2 py-0.5 rounded-full border border-blue-500/30">Pengurus Utama</span>
              </h1>
              <p className="text-[11px] text-slate-400">Pengelolaan Rilis Laporan Kegiatan &amp; Publikasi Program LIKM</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Lihat langsung perubahan di halaman depan website"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Tinjau Tampilan Utama</span>
            </button>
            <button
              onClick={onLogout}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950 hover:text-red-300 border border-slate-700 text-slate-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              title="Keluar dari mode pengurus"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors border-0 cursor-pointer"
              title="Tutup Dashboard"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* DASHBOARD BODY */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-50">
          
          {/* SIDEBAR NAVIGATION (INDEPENDENTLY SCROLLABLE) */}
          <div className="w-full md:w-64 bg-white border-r border-slate-200/60 p-5 flex flex-col justify-between overflow-y-auto custom-scrollbar shrink-0 max-h-[280px] md:max-h-full">
            <div className="space-y-6">
              {/* Quick stats microcard */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Performa Publikasi:</p>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                    <p className="text-lg font-black text-blue-600 leading-none">{totalEvents}</p>
                    <p className="text-[9px] text-slate-400 font-semibold p-0">Total Post</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                    <p className="text-lg font-black text-emerald-600 leading-none">{totalImpactAudience}+</p>
                    <p className="text-[9px] text-slate-400 font-semibold p-0">Dampak Warga</p>
                  </div>
                </div>
              </div>

              {/* Navigation Menu */}
              <div className="space-y-4">
                {/* Task Group 1: Events */}
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-2">
                    1. Event &amp; Galeri Foto
                  </p>
                  <button
                    onClick={() => handleSelectTab('create')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'create' 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Plus className="w-4 h-4" /> + Buat Event Baru
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  <button
                    onClick={() => handleSelectTab('list')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'list' 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4" /> List &amp; Foto Event ({totalEvents})
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>

                {/* Task Group 2: E-Commerce Products */}
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-2">
                    2. Produk Usaha Store
                  </p>
                  <button
                    onClick={() => handleSelectTab('products')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'products' 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Package className="w-4 h-4" /> Kontrol Produk ({products.length})
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>

                {/* Task Group 3: Foto Startup Binaan */}
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-2">
                    3. Startup &amp; Program LIKM
                  </p>
                  <button
                    onClick={() => handleSelectTab('startups')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'startups' 
                        ? 'bg-amber-600 text-white shadow-md shadow-amber-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Camera className="w-4 h-4" /> Foto Startup ({startups.length})
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  <button
                    onClick={() => handleSelectTab('programs')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'programs' 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Rocket className="w-4 h-4" /> Program Kerja ({programs.length})
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>

                {/* Task Group 4: Profil, Alamat & Kontak Admin */}
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-2">
                    4. Profil &amp; Kontak Admin
                  </p>
                  <button
                    onClick={() => handleSelectTab('org_profile')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'org_profile' 
                        ? 'bg-purple-600 text-white shadow-md shadow-purple-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Info className="w-4 h-4" /> Profil &amp; Kontak Web
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>

                {/* Task Group 5: Community Feedback */}
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-2">
                    5. Aspirasi &amp; Ulasan
                  </p>
                  <button
                    onClick={() => handleSelectTab('feedbacks')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border-0 cursor-pointer ${
                      activeTab === 'feedbacks' 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" /> Aspirasi Masuk ({feedbacks.length})
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>
              </div>
            </div>

            {/* Instruction tooltip */}
            <div className="bg-blue-50/70 border border-blue-100/70 rounded-2xl p-4 text-[11px] text-blue-800 space-y-1.5 hidden md:block mt-6">
              <p className="font-extrabold uppercase text-[9px] text-blue-600 tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Sinkronisasi Instan
              </p>
              <p className="leading-relaxed text-slate-600">
                Setiap data yang Anda unggah atau hapus di sini akan <strong>otomatis langsung ter-update</strong> di halaman publik bagian Event dan Laporan tanpa memerlukan reload halaman.
              </p>
            </div>
          </div>

          {/* MAIN ACTIONS AREA (SCROLLABLE WORKSPACE) */}
          <div ref={mainContentRef} onScroll={handleWorkspaceScroll} className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar relative scroll-smooth">
            
            {/* Scroll to Top Floating Button */}
            {showScrollTop && (
              <button
                type="button"
                onClick={scrollToWorkspaceTop}
                className="sticky top-4 float-right z-30 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl shadow-lg hover:scale-105 transition-all flex items-center gap-1.5 text-xs font-extrabold cursor-pointer border-0"
                title="Scroll Kembali Ke Atas"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Ke Atas</span>
              </button>
            )}
            
            {/* TAB 1: FORM TO CREATE REPORT */}
            {activeTab === 'create' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-500 animate-pulse" /> Posting &amp; Tulis Caption Laporan Baru
                  </h2>
                  <p className="text-xs text-slate-500">Tampilan ini khusus pengurus LIKM. Isian di bawah akan otomatis terpasang dengan visual kartu modern.</p>
                </div>

                <form onSubmit={handleUploadEvent} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Title */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Nama / Judul Kegiatan *</label>
                      <input 
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Contoh: Pendampingan Kurasi & Kemasan Kreatif UMKM Sikka"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                        required
                      />
                    </div>

                    {/* Date */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Tanggal Pelaksanaan *</label>
                      <input 
                        type="text"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        placeholder="Contoh: 28 Juni 2026 atau Hari Ini"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                        required
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Lokasi / Wilayah Kegiatan *</label>
                      <input 
                        type="text"
                        value={locationName}
                        onChange={(e) => setLocationName(e.target.value)}
                        placeholder="Contoh: Sikka, NTT"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                        required
                      />
                    </div>

                    {/* Banner Image / File Uploader */}
                    <div className="space-y-2 md:col-span-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-700 flex items-center gap-1">
                          <ImageIcon className="w-3.5 h-3.5 text-blue-500" /> Foto Utama Laporan Kegiatan (Seret &amp; Lepas atau Pilih File)
                        </label>
                        {/* Tab Toggle between Upload & URL */}
                        <div className="flex gap-1 bg-slate-200/60 p-0.5 rounded-lg">
                          <button
                            type="button"
                            onClick={() => setUploadMode('file')}
                            className={`px-2.5 py-1 rounded-md text-[9px] font-extrabold uppercase border-0 cursor-pointer transition-all ${
                              uploadMode === 'file' 
                                ? 'bg-white text-blue-600 shadow-2xs' 
                                : 'bg-transparent text-slate-500 hover:text-slate-850'
                            }`}
                          >
                            Unggah File Foto
                          </button>
                          <button
                            type="button"
                            onClick={() => setUploadMode('url')}
                            className={`px-2.5 py-1 rounded-md text-[9px] font-extrabold uppercase border-0 cursor-pointer transition-all ${
                              uploadMode === 'url' 
                                ? 'bg-white text-blue-600 shadow-2xs' 
                                : 'bg-transparent text-slate-500 hover:text-slate-850'
                            }`}
                          >
                            Pakai URL Web
                          </button>
                        </div>
                      </div>

                      {uploadMode === 'file' ? (
                        <div 
                          onDragEnter={handleDrag}
                          onDragOver={handleDrag}
                          onDragLeave={handleDrag}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all min-h-[140px] bg-white ${
                            dragActive ? 'border-blue-500 bg-blue-50/20 scale-[0.99]' : 'border-slate-200 hover:border-slate-350'
                          }`}
                        >
                          <input 
                            ref={fileInputRef}
                            type="file" 
                            accept="image/*" 
                            onChange={handleChangeFile}
                            className="hidden" 
                          />
                          
                          {imageUrl && imageUrl.startsWith('data:image/') ? (
                            <div className="w-full flex flex-col sm:flex-row items-center gap-4">
                              <img 
                                src={imageUrl} 
                                alt="Pratinjau Unggahan" 
                                className="w-20 h-20 rounded-lg object-cover border border-slate-200 shadow-sm shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <div className="text-left flex-1 min-w-0">
                                <p className="text-[11px] font-extrabold text-emerald-600 uppercase tracking-wider flex items-center gap-1 leading-none">
                                  <span>✓ Foto Siap Diposting</span>
                                </p>
                                <p className="text-[10px] text-slate-400 mt-1.5 leading-relaxed">Berhasil dikompresi untuk penyimpanan awet real-time di portal LIKM.</p>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setImageUrl('');
                                  }}
                                  className="mt-2.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-650 hover:bg-red-100 text-[10px] font-bold border border-red-100 cursor-pointer transition-colors"
                                >
                                  Ganti / Hapus Foto
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="text-center space-y-1">
                              <div className="mx-auto w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <ImageIcon className="w-5 h-5" />
                              </div>
                              <p className="text-xs font-bold text-slate-700 leading-none">Seret foto ke sini, atau klik untuk pilih file gambar</p>
                              <p className="text-[9px] text-slate-400">Format: JPEG, PNG, WEBP (Maksimal 2MB untuk efisiensi sistem)</p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <input 
                            type="url"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500"
                            className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                          />
                          <p className="text-[9px] text-slate-400 leading-none">Gunakan URL gambar publik (misal Unsplash/Imgur/dsb).</p>
                        </div>
                      )}

                      {/* Global image preview for URL links */}
                      {imageUrl && !imageUrl.startsWith('data:image/') && (
                        <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-150">
                          <img 
                            src={imageUrl} 
                            alt="Pratinjau URL" 
                            className="w-12 h-12 rounded-lg object-cover border border-slate-100"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100";
                            }}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-extrabold text-slate-700 leading-none">Pratinjau URL Gambar:</p>
                            <p className="text-[9px] text-slate-400 truncate mt-1">{imageUrl}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setImageUrl('')}
                            className="text-[9.5px] font-bold text-red-650 hover:text-red-700 bg-transparent border-0 cursor-pointer px-2 py-1"
                          >
                            Reset
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Emojis Selector & Attendees */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Ikon Emoji Representasi *</label>
                        <select
                          value={emoji}
                          onChange={(e) => setEmoji(e.target.value)}
                          className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none text-xs bg-white focus:border-blue-500 cursor-pointer"
                        >
                          <option value="Publikasi Umum">Publikasi Umum</option>
                          <option value="Legalitas & Halal">Legalitas &amp; Halal</option>
                          <option value="Kemasan & Kreatif">Kemasan &amp; Kreatif</option>
                          <option value="Kuliner / Olahan Makanan">Kuliner / Olahan Makanan</option>
                          <option value="Anyaman & Kriya">Anyaman &amp; Kriya</option>
                          <option value="Pelatihan / Workshop">Pelatihan / Workshop</option>
                          <option value="Kolaborasi / Mitra">Kolaborasi / Mitra</option>
                          <option value="Pameran Dagang">Pameran Dagang</option>
                          <option value="Bantuan Modal Usaha">Bantuan Modal Usaha</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Jumlah Orang Terlibat *</label>
                        <input 
                          type="number"
                          value={attendeesCount}
                          onChange={(e) => setAttendeesCount(Number(e.target.value))}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                          min="1"
                          required
                        />
                      </div>
                    </div>

                    {/* Gallery Emojis */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Galeri Produk (3 Emoji dipisah koma)</label>
                      <input 
                        type="text"
                        value={galleryInput}
                        onChange={(e) => setGalleryInput(e.target.value)}
                        placeholder="☕, 🏺, 📦"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                      />
                      <p className="text-[9px] text-slate-400">Contoh emoji: 📦, 🤝, 📢 (akan muncul di lingkaran kecil galeri).</p>
                    </div>
                  </div>

                  {/* Caption / Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Deskripsi Detail &amp; Caption Laporan *</label>
                    <textarea 
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tuliskan jalannya program secara detail, apa saja bantuan yang diberikan, materi pelatihan, serta respon positif dari koperasi/pelaku usaha..."
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 h-28 bg-white resize-y"
                      required
                    />
                  </div>

                  {/* Impact Statement */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Dampak &amp; Keberhasilan Nyata (Target Tercapai) *</label>
                    <input 
                      type="text"
                      value={impactGoal}
                      onChange={(e) => setImpactGoal(e.target.value)}
                      placeholder="Contoh: Sukses membagikan 50 sertifikat halal gratis dan kurasi logo kemasan 25 produk kriya kearifan lokal."
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                      required
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                    <button 
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-all cursor-pointer border-0 shadow-md shadow-blue-500/20"
                    >
                      Tayangkan Laporan Resmi &rarr;
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 2: MANAGE AND DELETE LIST */}
            {activeTab === 'list' && (
              <div className="space-y-6">
                <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-blue-600" /> Pengarsipan Rilis Laporan Kegiatan
                    </h2>
                    <p className="text-xs text-slate-500">Berikut daftar lengkap seluruh laporan kegiatan yang sedang ditayangkan di halaman utama.</p>
                  </div>
                </div>

                {events.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
                    <span className="text-4xl">📭</span>
                    <p className="font-bold text-slate-800 text-sm">Tidak Ada Rekam Kegiatan</p>
                    <p className="text-xs text-slate-400">Silakan gunakan form upload untuk menambahkan publikasi kegiatan yayasan pertama Anda.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {events.map((ev, idx) => (
                      <div 
                        key={ev.id} 
                        className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-350 transition-colors"
                      >
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                          {/* Event Thumbnail / Emoji */}
                          {ev.imageUrl ? (
                            <img 
                              src={ev.imageUrl} 
                              alt={ev.title} 
                              className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl shrink-0 shadow-inner">
                              {ev.emoji}
                            </div>
                          )}

                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wide bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                                {ev.date}
                              </span>
                              {ev.imageUrl && (
                                <span className="text-[9px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1">
                                  ✓ Memiliki Foto
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-slate-800 text-sm leading-tight truncate">{ev.title}</h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                              <span className="flex items-center gap-1 text-slate-600">
                                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" /> {ev.location}
                              </span>
                              <span className="text-slate-300">•</span>
                              <span className="flex items-center gap-1 text-slate-600">
                                <Users className="w-3.5 h-3.5 text-blue-500 shrink-0" /> {ev.attendeesCount}+ Terlibat
                              </span>
                            </p>
                          </div>
                        </div>

                        {/* Admin Event Actions */}
                        <div className="flex items-center gap-2 border-t md:border-0 pt-3 md:pt-0 justify-end flex-wrap">
                          {/* Edit Data & Foto Modal trigger */}
                          <button
                            type="button"
                            onClick={() => setEditingEvent({ ...ev })}
                            className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-amber-200/80 shadow-xs"
                            title="Edit Data & Galeri Foto Event"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-amber-600" />
                            <span>Edit Data &amp; Foto</span>
                          </button>

                          {/* File Upload Button */}
                          <label className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 hover:text-blue-800 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-blue-100 shadow-xs">
                            <Camera className="w-3.5 h-3.5 text-blue-600" />
                            <span>{ev.imageUrl ? 'Ganti Foto' : '+ Unggah Foto'}</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  handleDirectEventPhotoUpload(ev.id, e.target.files[0]);
                                }
                              }}
                            />
                          </label>

                          {/* Delete Photo Button if photo exists */}
                          {ev.imageUrl && (
                            <button
                              type="button"
                              onClick={() => handleRemoveEventPhoto(ev.id)}
                              className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border border-slate-200"
                              title="Hapus foto event saja"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Hapus Foto</span>
                            </button>
                          )}

                          {/* Delete Event Button */}
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev.id, ev.title)}
                            className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border border-red-100"
                            title="Hapus Laporan Rilis Ini"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: MANAGE PRODUCTS (E-COMMERCE & CURATION CONTROL) */}
            {activeTab === 'products' && (
              <div className="space-y-6 animate-fade-in pb-12">
                {/* Header & KPI Summary */}
                <div className="border-b border-slate-200 pb-4 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h2 className="font-display font-black text-slate-900 text-xl flex items-center gap-2">
                        <Package className="w-6 h-6 text-blue-600" /> Kontrol &amp; Kurasi Produk Website Store
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Pusat kendali admin untuk memastikan keakuratan foto, validasi harga, hapus produk, serta mengatur produk yang tampil di halaman depan website.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingProductId(null);
                        setPName('');
                        setPCategory('agribisnis');
                        setPPrice(25000);
                        setPOriginalPrice('');
                        setPSeller('');
                        setPContactPhone('6285163657003');
                        setPLocation('Bandung');
                        setPDescription('');
                        setPImage('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop');
                        setPRating(4.8);
                        setPBadge('bestseller');
                        setPIsPublished(true);
                        // Scroll to form
                        const el = document.getElementById('product-form-card');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-all cursor-pointer shadow-md shadow-blue-500/20 border-0 flex items-center gap-2 self-start sm:self-auto"
                    >
                      <Plus className="w-4 h-4" /> + Tambah Produk Baru
                    </button>
                  </div>

                  {/* 4 Summary Stat Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">Total Produk</p>
                        <p className="text-lg font-black text-slate-900">{products.length}</p>
                      </div>
                    </div>

                    <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-3.5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <Eye className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase text-emerald-700 tracking-wider">Tayang di Depan</p>
                        <p className="text-lg font-black text-emerald-800">
                          {products.filter(p => p.isPublished !== false).length}
                        </p>
                      </div>
                    </div>

                    <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-3.5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                        <EyeOff className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase text-amber-700 tracking-wider">Draft / Menunggu</p>
                        <p className="text-lg font-black text-amber-800">
                          {products.filter(p => p.isPublished === false).length}
                        </p>
                      </div>
                    </div>

                    <div className="bg-rose-50/60 border border-rose-200/80 rounded-2xl p-3.5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                        <Tag className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase text-rose-700 tracking-wider">Promo Diskon</p>
                        <p className="text-lg font-black text-rose-800">
                          {products.filter(p => p.originalPrice && p.originalPrice > p.price).length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Add / Edit Product with Live Verification */}
                <div id="product-form-card" className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
                        {editingProductId ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-800">
                          {editingProductId ? "Edit & Verifikasi Detail Produk" : "Tambah Produk Usaha Baru ke Website"}
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Pastikan foto jernih, harga sesuai, dan tentukan apakah langsung tayang di depan atau disimpan sebagai draft.
                        </p>
                      </div>
                    </div>

                    {editingProductId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProductId(null);
                          setPName('');
                          setPPrice(25000);
                          setPOriginalPrice('');
                          setPSeller('');
                          setPDescription('');
                          showToast("Pengeditan produk dibatalkan.");
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors border-0 cursor-pointer"
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-5">
                    
                    {/* Switch: Status Tampil di Depan */}
                    <div className="bg-gradient-to-r from-blue-50/70 to-indigo-50/40 border border-blue-200/70 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-black uppercase text-blue-900 tracking-wide flex items-center gap-1.5">
                          {pIsPublished ? <Eye className="w-4 h-4 text-blue-600" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                          Status Penayangan Produk di Halaman Depan
                        </span>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {pIsPublished 
                            ? '🟢 Produk ini akan LANGSUNG TAYANG di etalase depan dan dapat dilihat seluruh pengunjung.'
                            : '⚪ Produk ini akan DISEMBUNYIKAN (Draft/Pending) dan tidak tampil di depan publik.'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shrink-0 self-start sm:self-auto">
                        <button
                          type="button"
                          onClick={() => setPIsPublished(true)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all border-0 cursor-pointer ${
                            pIsPublished 
                              ? 'bg-emerald-600 text-white shadow-xs' 
                              : 'bg-transparent text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Tampilkan di Depan
                        </button>
                        <button
                          type="button"
                          onClick={() => setPIsPublished(false)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border-0 cursor-pointer ${
                            !pIsPublished 
                              ? 'bg-amber-600 text-white shadow-xs' 
                              : 'bg-transparent text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <EyeOff className="w-3.5 h-3.5" /> Sembunyikan (Draft)
                        </button>
                      </div>
                    </div>

                    {/* Section: Verifikasi & Kontrol Foto */}
                    <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs uppercase font-black text-slate-800 tracking-wider flex items-center gap-1.5">
                          <Camera className="w-4 h-4 text-blue-600" />
                          Pastikan Foto Produk *
                        </label>
                        <span className="text-[11px] font-bold text-slate-500">
                          Upload file dari HP/Laptop atau masukkan link gambar
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                        {/* Preview Box */}
                        <div className="md:col-span-4 space-y-2">
                          <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-900 aspect-4/3 flex items-center justify-center shadow-inner group">
                            {pImage ? (
                              <>
                                <img 
                                  src={pImage} 
                                  alt="Preview Foto Produk" 
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                  onError={() => {
                                    showToast("Gagal memuat URL foto produk.");
                                  }}
                                />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-3 text-center">
                                  <span className="text-white text-xs font-bold">Pratinjau Foto Toko</span>
                                  <button
                                    type="button"
                                    onClick={() => setPImage('')}
                                    className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 cursor-pointer border-0"
                                  >
                                    <Trash2 className="w-3 h-3" /> Kosongkan
                                  </button>
                                </div>
                              </>
                            ) : (
                              <div className="p-3 text-center space-y-1 text-slate-400">
                                <ImageIcon className="w-8 h-8 mx-auto text-slate-500" />
                                <p className="text-xs font-bold text-slate-300">Belum ada foto</p>
                              </div>
                            )}
                          </div>

                          <label className="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all border-0 shadow-xs text-center">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{pImage ? 'Ganti Foto dari Perangkat' : '+ Upload Foto dari Perangkat'}</span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  handleProductImageUpload(e.target.files[0]);
                                }
                              }}
                            />
                          </label>
                        </div>

                        {/* URL & Quick Presets */}
                        <div className="md:col-span-8 space-y-3">
                          <div className="space-y-1">
                            <label className="text-[11px] font-extrabold text-slate-600 block">
                              URL Link Gambar Foto (Opsional)
                            </label>
                            <input
                              type="url"
                              value={pImage}
                              onChange={(e) => setPImage(e.target.value)}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-blue-500 bg-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-amber-500" /> Template Foto Standar Wirausaha Mahasiswa:
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white border border-slate-200 rounded-xl p-1.5">
                              {[
                                { name: '☕ Kopi Preanger', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop' },
                                { name: '👕 Kaos & Apparel', url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop' },
                                { name: '🌶️ Sambal & Pangan', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop' },
                                { name: '👜 Tas Anyaman', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop' },
                                { name: '🧣 Totebag Kanvas', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop' },
                                { name: '🕯️ Lilin Aromaterapi', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop' },
                                { name: '🍯 Madu Organik', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=600&auto=format&fit=crop' },
                                { name: '🧴 Herbal & Skincare', url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop' }
                              ].map((preset, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setPImage(preset.url);
                                    showToast(`Template foto "${preset.name}" diterapkan.`);
                                  }}
                                  className="px-2 py-1.5 rounded-lg text-left text-[10px] font-bold bg-slate-50 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 transition-colors cursor-pointer truncate"
                                >
                                  {preset.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section: Verifikasi & Kontrol Harga */}
                    <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3">
                      <label className="text-xs uppercase font-black text-slate-800 tracking-wider flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        Pastikan &amp; Kontrol Harga (Rp) *
                      </label>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-600 block">
                            Harga Jual / Harga Bayar Pembeli (Rp) *
                          </label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">
                              Rp
                            </span>
                            <input
                              type="number"
                              value={pPrice}
                              onChange={(e) => setPPrice(Number(e.target.value))}
                              placeholder="25000"
                              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs font-black text-slate-900 focus:border-blue-500 bg-white"
                              required
                            />
                          </div>
                          <span className="text-[10px] font-bold text-slate-500">
                            Terbaca: Rp {Number(pPrice || 0).toLocaleString('id-ID')}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-600 block">
                              Harga Sebelum Diskon (Rp)
                            </label>
                            <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                              Opsional
                            </span>
                          </div>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">
                              Rp
                            </span>
                            <input
                              type="number"
                              value={pOriginalPrice}
                              onChange={(e) => setPOriginalPrice(e.target.value === '' ? '' : Number(e.target.value))}
                              placeholder="Kosongkan jika harga biasa tanpa diskon"
                              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs font-bold text-slate-700 focus:border-blue-500 bg-white"
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-medium text-slate-400">
                              {pOriginalPrice !== '' ? `Coret: Rp ${Number(pOriginalPrice).toLocaleString('id-ID')}` : 'Tidak ada diskon (harga biasa)'}
                            </span>
                            {pOriginalPrice !== '' && (
                              <button
                                type="button"
                                onClick={() => setPOriginalPrice('')}
                                className="text-[10px] text-rose-600 hover:underline font-bold cursor-pointer border-0 bg-transparent"
                              >
                                ✕ Hapus Diskon
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Live Discount Calculator Banner */}
                      {pOriginalPrice !== '' && Number(pOriginalPrice) > Number(pPrice) && (
                        <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-center justify-between text-xs font-black text-rose-700">
                          <span className="flex items-center gap-1.5">
                            <Tag className="w-3.5 h-3.5 fill-current" />
                            Diskon Promo: {Math.round(((Number(pOriginalPrice) - Number(pPrice)) / Number(pOriginalPrice)) * 100)}%
                          </span>
                          <span>
                            Hemat Pembeli: Rp {(Number(pOriginalPrice) - Number(pPrice)).toLocaleString('id-ID')}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Section: Informasi Produk & Seller */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Product Name */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Nama Produk Usaha *
                        </label>
                        <input
                          type="text"
                          value={pName}
                          onChange={(e) => setPName(e.target.value)}
                          placeholder="Contoh: Kopi Arabika Malabar Grade 1"
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs font-bold text-slate-800 focus:border-blue-500 bg-white"
                          required
                        />
                      </div>

                      {/* Category */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Kategori Sektor Usaha *
                        </label>
                        <select
                          value={pCategory}
                          onChange={(e) => setPCategory(e.target.value)}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs font-bold text-slate-800 focus:border-blue-500 bg-white cursor-pointer"
                        >
                          <option value="agribisnis">Agribisnis &amp; Olahan Makanan</option>
                          <option value="kuliner">Kuliner Nusantara</option>
                          <option value="kerajinan">Kriya &amp; Kerajinan Anyaman</option>
                          <option value="fashion">Fashion &amp; Tekstil Muslim</option>
                          <option value="kecantikan">Kecantikan &amp; Herbal</option>
                          <option value="edukasi">Jasa, Digital &amp; Edukasi</option>
                        </select>
                      </div>

                      {/* Seller / Brand */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Nama Usaha / Mahasiswa Binaan *
                        </label>
                        <input
                          type="text"
                          value={pSeller}
                          onChange={(e) => setPSeller(e.target.value)}
                          placeholder="Contoh: Student Coffee Roasters LIKM"
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                          required
                        />
                      </div>

                      {/* Phone / WA */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Nomor WhatsApp Mitra
                        </label>
                        <input
                          type="tel"
                          value={pContactPhone}
                          onChange={(e) => setPContactPhone(e.target.value)}
                          placeholder="+62 851-6365-7003"
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                        />
                      </div>

                      {/* Location */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Lokasi Usaha *
                        </label>
                        <input
                          type="text"
                          value={pLocation}
                          onChange={(e) => setPLocation(e.target.value)}
                          placeholder="Bandung / Kampus UIN"
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Badge */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Label / Badge Produk
                        </label>
                        <select
                          value={pBadge}
                          onChange={(e) => setPBadge(e.target.value as any)}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs font-bold text-slate-800 focus:border-blue-500 bg-white cursor-pointer"
                        >
                          <option value="bestseller">Best Seller ⭐</option>
                          <option value="new">Produk Baru 🔥</option>
                          <option value="sale">Promo Diskon 🏷️</option>
                          <option value="none">Standard / Tanpa Label</option>
                        </select>
                      </div>

                      {/* Rating */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                          Rating (1.0 - 5.0)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="1.0"
                          max="5.0"
                          value={pRating}
                          onChange={(e) => setPRating(Number(e.target.value))}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs font-bold text-slate-800 focus:border-blue-500 bg-white"
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">
                        Deskripsi Lengkap Produk Usaha *
                      </label>
                      <textarea
                        value={pDescription}
                        onChange={(e) => setPDescription(e.target.value)}
                        placeholder="Jelaskan keunggulan, bahan baku, sertifikasi halal/PIRT, dan manfaat produk..."
                        rows={3}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white resize-y"
                        required
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-all border-0 cursor-pointer flex items-center gap-2 shadow-md shadow-blue-500/15"
                      >
                        <Save className="w-4 h-4" />
                        <span>{editingProductId ? "Simpan Perubahan & Terapkan" : (pIsPublished ? "+ Tambahkan & Tayangkan di Depan" : "+ Tambahkan sebagai Draft")}</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Product List with Filter, Search & Full Control Buttons */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <span>Daftar Produk di Sistem ({products.length})</span>
                      </h3>
                      <p className="text-xs text-slate-500">
                        Gunakan tombol switch untuk menampilkan atau menyembunyikan produk di halaman depan secara instan.
                      </p>
                    </div>

                    {/* Filter & Search Bar */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={productSearch}
                          onChange={(e) => setProductSearch(e.target.value)}
                          placeholder="Cari nama produk / penjual..."
                          className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:border-blue-500 bg-white w-48 sm:w-60"
                        />
                      </div>

                      <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
                        <button
                          type="button"
                          onClick={() => setProductFilter('all')}
                          className={`px-2.5 py-1 rounded-lg font-bold border-0 cursor-pointer transition-colors ${
                            productFilter === 'all' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Semua ({products.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setProductFilter('published')}
                          className={`px-2.5 py-1 rounded-lg font-bold border-0 cursor-pointer transition-colors ${
                            productFilter === 'published' ? 'bg-white text-emerald-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Tayang ({products.filter(p => p.isPublished !== false).length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setProductFilter('hidden')}
                          className={`px-2.5 py-1 rounded-lg font-bold border-0 cursor-pointer transition-colors ${
                            productFilter === 'hidden' ? 'bg-white text-amber-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Disembunyikan ({products.filter(p => p.isPublished === false).length})
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Render Product Cards */}
                  {(() => {
                    const filtered = products.filter(p => {
                      if (productFilter === 'published' && p.isPublished === false) return false;
                      if (productFilter === 'hidden' && p.isPublished !== false) return false;
                      if (productFilter === 'discount' && !(p.originalPrice && p.originalPrice > p.price)) return false;
                      if (productSearch.trim()) {
                        const q = productSearch.toLowerCase();
                        return p.name.toLowerCase().includes(q) || p.sellerName.toLowerCase().includes(q);
                      }
                      return true;
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
                          <Package className="w-8 h-8 mx-auto text-slate-400" />
                          <p className="text-sm font-bold text-slate-700">Tidak ada produk yang cocok dengan filter</p>
                          <p className="text-xs text-slate-400">Silakan ubah kata kunci pencarian atau pilih tab filter lain.</p>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filtered.map((p) => {
                          const isDiscount = Boolean(p.originalPrice && p.originalPrice > p.price);
                          const discPercent = isDiscount && p.originalPrice 
                            ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                            : 0;
                          const isShowing = p.isPublished !== false;

                          return (
                            <div
                              key={p.id}
                              className={`bg-white border rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all ${
                                isShowing 
                                  ? 'border-slate-200 hover:border-blue-300 shadow-xs' 
                                  : 'border-amber-200 bg-amber-50/20'
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                {/* Thumbnail */}
                                <div className="relative shrink-0">
                                  <img
                                    src={p.imageUrl || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100"}
                                    alt={p.name}
                                    className="w-20 h-20 rounded-xl object-cover border border-slate-100 shrink-0"
                                    referrerPolicy="no-referrer"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100";
                                    }}
                                  />
                                  {isDiscount && (
                                    <span className="absolute -top-1.5 -left-1.5 bg-rose-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                                      -{discPercent}%
                                    </span>
                                  )}
                                </div>

                                {/* Info */}
                                <div className="min-w-0 space-y-1 flex-1">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {isShowing ? (
                                      <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <Eye className="w-3 h-3" /> Tayang di Depan
                                      </span>
                                    ) : p.status === 'pending' ? (
                                      <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                                        <Clock className="w-3 h-3" /> Menunggu Kurasi
                                      </span>
                                    ) : (
                                      <span className="text-[10px] font-extrabold bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <EyeOff className="w-3 h-3" /> Disembunyikan
                                      </span>
                                    )}
                                    <span className="text-[10px] font-semibold text-slate-500 uppercase">
                                      {p.category}
                                    </span>
                                  </div>

                                  <h4 className="font-extrabold text-slate-900 text-xs line-clamp-2">{p.name}</h4>

                                  {/* Pricing */}
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs font-black text-blue-600">
                                      {rupiah(p.price)}
                                    </span>
                                    {isDiscount && (
                                      <span className="text-[10px] text-slate-400 line-through font-semibold">
                                        {rupiah(p.originalPrice!)}
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold truncate">
                                    <span>{p.sellerName}</span>
                                    <span>•</span>
                                    <span>{p.location}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Controls Bar */}
                              <div className="border-t border-slate-100 pt-2.5 flex items-center justify-between gap-2 flex-wrap">
                                {/* Toggle visibility button */}
                                <button
                                  type="button"
                                  onClick={() => handleTogglePublishProduct(p.id)}
                                  className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition-all border cursor-pointer flex items-center gap-1.5 ${
                                    isShowing
                                      ? 'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200'
                                      : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow-xs'
                                  }`}
                                  title={isShowing ? "Sembunyikan dari halaman depan" : "Tampilkan di halaman depan website"}
                                >
                                  {isShowing ? (
                                    <>
                                      <EyeOff className="w-3.5 h-3.5" /> Sembunyikan
                                    </>
                                  ) : (
                                    <>
                                      <Eye className="w-3.5 h-3.5" /> Tampilkan di Depan
                                    </>
                                  )}
                                </button>

                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleEditProductClick(p)}
                                    className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 text-[11px] font-bold border border-blue-100 cursor-pointer transition-colors flex items-center gap-1"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" /> Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteProduct(p.id)}
                                    className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-[11px] font-bold border border-red-100 cursor-pointer transition-colors flex items-center gap-1"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* TAB 3: MONITOR & MANAGE CUSTOMER ORDERS */}
            {(activeTab as string) === 'orders' && false && (
              <div className="space-y-6 animate-fade-in">
                {/* Header */}
                <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-emerald-600 animate-bounce" /> Sistem Pengelolaan Pesanan Produk Mitra
                    </h2>
                    <p className="text-xs text-slate-500">
                      Verifikasi data pemesan, perbarui status pengiriman (Diproses/Selesai/Batal), dan hubungi via WhatsApp.
                    </p>
                  </div>
                  <button 
                    onClick={fetchOrders}
                    className="self-start sm:self-auto px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer border-0 transition-all active:scale-95 flex items-center gap-1.5 shadow-xs"
                  >
                    Refresh Data 🔄
                  </button>
                </div>

                {/* Quick Order Stats Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                    <p className="text-[10px] font-extrabold uppercase text-slate-400">Total Transaksi</p>
                    <p className="text-xl font-black text-slate-900 mt-1">{orders.length}</p>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                    <p className="text-[10px] font-extrabold uppercase text-slate-400">Total Omset</p>
                    <p className="text-sm font-black text-emerald-600 mt-1 truncate">
                      {rupiah(orders.reduce((sum, o) => sum + (o.finalPrice || 0), 0))}
                    </p>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                    <p className="text-[10px] font-extrabold uppercase text-slate-400">Diproses</p>
                    <p className="text-xl font-black text-blue-600 mt-1">
                      {orders.filter(o => o.status === 'DIPROSES' || o.status === 'SUCCESS').length}
                    </p>
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
                    <p className="text-[10px] font-extrabold uppercase text-slate-400">Selesai</p>
                    <p className="text-xl font-black text-emerald-600 mt-1">
                      {orders.filter(o => o.status === 'SELESAI').length}
                    </p>
                  </div>
                </div>

                {/* Filter Tabs by Status */}
                <div className="flex gap-1.5 flex-wrap bg-slate-200/60 p-1 rounded-xl">
                  {(['all', 'PENDING', 'DIPROSES', 'SELESAI', 'DIBATALKAN'] as const).map(st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer border-0 transition-all ${
                        orderFilter === st
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'bg-transparent text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {st === 'all' && 'Semua Pesanan'}
                      {st === 'PENDING' && 'Pending'}
                      {st === 'DIPROSES' && 'Diproses'}
                      {st === 'SELESAI' && 'Selesai'}
                      {st === 'DIBATALKAN' && 'Dibatalkan'}
                    </button>
                  ))}
                </div>

                {ordersLoading ? (
                  <div className="py-12 text-center text-xs text-slate-400 font-bold">
                    Memuat data pesanan masuk...
                  </div>
                ) : orders.filter(o => orderFilter === 'all' || (o.status || 'DIPROSES') === orderFilter).length === 0 ? (
                  <div className="bg-white rounded-3xl border border-slate-150/80 p-12 text-center space-y-3 shadow-inner">
                    <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <p className="font-bold text-slate-850 text-sm">Tidak Ada Pesanan dengan Status Ini</p>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                      Pesanan produk mitra yang masuk melalui keranjang belanja akan tampil otomatis di sini.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders
                      .filter(o => orderFilter === 'all' || (o.status || 'DIPROSES') === orderFilter)
                      .map((order: any, idx) => {
                        const currentStatus = order.status || 'DIPROSES';
                        const isPending = currentStatus === 'PENDING';
                        const isDiproses = currentStatus === 'DIPROSES' || currentStatus === 'SUCCESS';
                        const isSelesai = currentStatus === 'SELESAI';
                        const isBatal = currentStatus === 'DIBATALKAN';

                        const phoneClean = order.customerPhone.replace(/[^0-9]/g, '');
                        const waMessage = encodeURIComponent(
                          `Halo ${order.customerName}, kami dari Pengurus UKM LIKM mengonfirmasi pesanan Anda (ID: ${order.id}). Total: ${rupiah(order.finalPrice)}. Mohon konfirmasi kelengkapan alamat pengiriman.`
                        );
                        const waLink = `https://wa.me/${phoneClean.startsWith('0') ? '62' + phoneClean.slice(1) : phoneClean}?text=${waMessage}`;

                        return (
                          <div 
                            key={order.id || idx} 
                            className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-350 transition-all space-y-4 shadow-xs"
                          >
                            {/* Order Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 font-mono">
                                    ID: {order.id}
                                  </span>
                                  {/* Dynamic Status Badge */}
                                  <span className={`text-[10px] font-black uppercase px-3 py-0.5 rounded-full border ${
                                    isSelesai ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                    isDiproses ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                    isPending ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                    'bg-red-50 text-red-700 border-red-200'
                                  }`}>
                                    {isSelesai ? 'SELESAI' : isDiproses ? 'DIPROSES' : isPending ? 'PENDING' : 'DIBATALKAN'}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium">
                                  Waktu Pesan: {new Date(order.createdAt || Date.now()).toLocaleString('id-ID')}
                                </p>
                              </div>
                              
                              <div className="text-left sm:text-right">
                                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Total Tagihan COD</p>
                                <p className="text-base font-black text-blue-600 leading-none mt-0.5">
                                  {rupiah(order.finalPrice || 0)}
                                </p>
                              </div>
                            </div>

                            {/* Customer Info & Direct WA Link */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-slate-50/80 rounded-xl p-4 border border-slate-150">
                              <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-slate-200 pb-3 md:pb-0 md:pr-4">
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Data Pembeli</p>
                                <p className="font-black text-slate-800 text-sm">{order.customerName}</p>
                                <p className="text-slate-500 font-semibold">{order.customerPhone}</p>
                                <a 
                                  href={waLink} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] mt-1 shadow-xs transition-colors"
                                >
                                  Chat WhatsApp Pembeli
                                </a>
                              </div>
                              <div className="space-y-1 mt-1 md:mt-0">
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Alamat Lengkap Pengiriman</p>
                                <p className="text-slate-700 font-semibold leading-relaxed">
                                  {order.deliveryAddress}
                                </p>
                              </div>
                            </div>

                            {/* Items List */}
                            <div className="space-y-2">
                              <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Item Dipesan:</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {order.items?.map((item: any, i: number) => (
                                  <div 
                                    key={i} 
                                    className="flex items-center gap-3 text-xs border border-slate-200 rounded-xl bg-white p-2.5 shadow-2xs"
                                  >
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                      <ShoppingBag className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                      <p className="font-extrabold text-slate-800 truncate">
                                        {item.product?.name || 'Produk'}
                                      </p>
                                      <p className="text-[11px] text-slate-500 font-semibold">
                                        {item.quantity} pcs × <span className="text-blue-600 font-bold">{rupiah(item.product?.price || 0)}</span>
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Admin Status Changer Controls */}
                            <div className="border-t border-slate-100 pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] font-black uppercase text-slate-400 mr-1">Ubah Status:</span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateOrderStatus(order.id, 'PENDING')}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all border ${
                                    isPending ? 'bg-amber-600 text-white border-amber-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  Pending
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateOrderStatus(order.id, 'DIPROSES')}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all border ${
                                    isDiproses ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  Diproses
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateOrderStatus(order.id, 'SELESAI')}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all border ${
                                    isSelesai ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  Selesai
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateOrderStatus(order.id, 'DIBATALKAN')}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all border ${
                                    isBatal ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  Batal
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleDeleteOrder(order.id)}
                                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 text-[11px] font-bold border border-slate-200 transition-colors cursor-pointer self-end sm:self-auto flex items-center gap-1"
                                title="Hapus / Arsip Catatan Pesanan Ini"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Hapus Pesanan</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            )}

            {/* TAB: FOTO & SHOWCASE STARTUP BINAAN LIKM */}
            {activeTab === 'startups' && (
              <div className="space-y-6 animate-fade-in pb-12">
                <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                  <div>
                    <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                      <Camera className="w-5 h-5 text-amber-500" /> Galeri Foto &amp; Showcase Startup Binaan LIKM
                    </h2>
                    <p className="text-xs text-slate-500">
                      Kelola foto produk rintisan usaha, deskripsi, dan pemilik startup yang tampil di halaman galeri utama.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                    {startups.length} Startup Tampil
                  </span>
                </div>

                {/* Form Tambah/Edit Startup */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-700 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Plus className="w-4 h-4 text-amber-500" />
                    <span>{stEditingId ? 'Edit Foto & Data Startup' : 'Tambah Foto & Data Startup Baru'}</span>
                  </h3>

                  <form onSubmit={handleSaveStartup} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Nama Startup / Usaha *</label>
                        <input 
                          type="text" 
                          value={stName}
                          onChange={(e) => setStName(e.target.value)}
                          placeholder="Contoh: Kopi Kampus UIN / Snack Mahasiswa"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-amber-500"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Inisiator / Pemilik *</label>
                        <input 
                          type="text" 
                          value={stOwner}
                          onChange={(e) => setStOwner(e.target.value)}
                          placeholder="Nama Mahasiswa / Tim LIKM"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Kategori Usaha</label>
                        <select 
                          value={stCategory}
                          onChange={(e) => setStCategory(e.target.value)}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-amber-500 bg-white"
                        >
                          <option value="Kuliner & Agribisnis">Kuliner &amp; Agribisnis</option>
                          <option value="Fashion & Kriya">Fashion &amp; Kriya</option>
                          <option value="Teknologi & Digital">Teknologi &amp; Digital</option>
                          <option value="Jasa Kreatif">Jasa Kreatif</option>
                          <option value="Edukasi & Sosial">Edukasi &amp; Sosial</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Badge Status</label>
                        <input 
                          type="text" 
                          value={stBadge}
                          onChange={(e) => setStBadge(e.target.value)}
                          placeholder="Binaan LIKM / Unggulan 2026"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">URL Foto Startup (Foto Produk/Tim)</label>
                      <input 
                        type="url" 
                        value={stImageUrl}
                        onChange={(e) => setStImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/... atau URL foto relatif"
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-amber-500"
                      />
                      {stImageUrl && (
                        <div className="mt-2 w-32 h-20 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                          <img src={stImageUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Deskripsi Singkat Startup</label>
                      <textarea 
                        value={stDescription}
                        onChange={(e) => setStDescription(e.target.value)}
                        rows={3}
                        placeholder="Jelaskan produk, keunggulan, atau pencapaian startup binaan ini..."
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-amber-500 resize-y"
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      {stEditingId && (
                        <button
                          type="button"
                          onClick={() => {
                            setStEditingId(null);
                            setStName('');
                            setStOwner('');
                            setStCategory('Kuliner & Agribisnis');
                            setStDescription('');
                            setStImageUrl('');
                            setStBadge('Binaan LIKM');
                          }}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer border-0"
                        >
                          Batal Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold rounded-xl shadow-md shadow-amber-500/15 cursor-pointer border-0 flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{stEditingId ? 'Simpan Perubahan' : 'Tambah Startup'}</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* List Startup Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {startups.map((st) => (
                    <div key={st.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex gap-4 items-start hover:border-amber-300 transition-all shadow-xs">
                      <img src={st.imageUrl} alt={st.name} className="w-24 h-24 rounded-xl object-cover border border-slate-100 shrink-0" />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold text-amber-600 uppercase bg-amber-50 px-2 py-0.5 rounded-full">{st.badge}</span>
                          <span className="text-[10px] text-slate-400 font-medium">{st.category}</span>
                        </div>
                        <h4 className="font-bold text-slate-800 text-sm truncate">{st.name}</h4>
                        <p className="text-[11px] text-slate-500 font-medium">Pemilik: <strong>{st.owner}</strong></p>
                        <p className="text-[11px] text-slate-600 line-clamp-2">{st.description}</p>
                        <div className="flex gap-2 pt-2 border-t border-slate-100 mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setStEditingId(st.id);
                              setStName(st.name);
                              setStOwner(st.owner);
                              setStCategory(st.category);
                              setStDescription(st.description);
                              setStImageUrl(st.imageUrl);
                              setStBadge(st.badge);
                              scrollToWorkspaceTop();
                            }}
                            className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-[11px] rounded-lg cursor-pointer border border-amber-200/60"
                          >
                            Edit Foto &amp; Data
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStartup(st.id)}
                            className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] rounded-lg cursor-pointer border border-red-200/60"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: PROGRAM KERJA LIKM */}
            {activeTab === 'programs' && (
              <div className="space-y-6 animate-fade-in pb-12">
                <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                  <div>
                    <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-blue-600" /> Agenda Program Kerja Utama LIKM
                    </h2>
                    <p className="text-xs text-slate-500">
                      Kelola daftar program kerja, pelatihan, inkubasi, dan expo yang ditampilkan di halaman profil web.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                    {programs.length} Program
                  </span>
                </div>

                {/* Form Tambah/Edit Program */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-700 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Plus className="w-4 h-4 text-blue-600" />
                    <span>{prEditingId !== null ? 'Edit Program Kerja' : 'Tambah Program Kerja Baru'}</span>
                  </h3>

                  <form onSubmit={handleSaveProgram} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Judul Program Kerja *</label>
                        <input 
                          type="text" 
                          value={prTitle}
                          onChange={(e) => setPrTitle(e.target.value)}
                          placeholder="Contoh: LIKM Youth Entrepreneur Expo"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Kategori Program</label>
                        <input 
                          type="text" 
                          value={prCategory}
                          onChange={(e) => setPrCategory(e.target.value)}
                          placeholder="Edukasi & Pelatihan / Business Plan"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Emoji Icon</label>
                        <input 
                          type="text" 
                          value={prIcon}
                          onChange={(e) => setPrIcon(e.target.value)}
                          placeholder="🎓 / 🚀 / 💡 / 🏆"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Badge Label</label>
                        <input 
                          type="text" 
                          value={prBadge}
                          onChange={(e) => setPrBadge(e.target.value)}
                          placeholder="Utama / Tahunan / Unggulan"
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Deskripsi Program Kerja</label>
                      <textarea 
                        value={prDescription}
                        onChange={(e) => setPrDescription(e.target.value)}
                        rows={3}
                        placeholder="Jelaskan sasaran, aktivitas, dan manfaat program ini untuk mahasiswa..."
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-blue-500 resize-y"
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      {prEditingId !== null && (
                        <button
                          type="button"
                          onClick={() => {
                            setPrEditingId(null);
                            setPrTitle('');
                            setPrCategory('Edukasi & Pelatihan');
                            setPrBadge('Utama');
                            setPrIcon('🎓');
                            setPrDescription('');
                          }}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer border-0"
                        >
                          Batal Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl shadow-md shadow-blue-500/15 cursor-pointer border-0 flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{prEditingId !== null ? 'Simpan Perubahan' : 'Tambah Program'}</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* List Programs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {programs.map((p) => (
                    <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 hover:border-blue-300 transition-all shadow-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xl">{p.icon}</span>
                        <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">{p.badge}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm">{p.id}. {p.title}</h4>
                      <p className="text-[11px] text-blue-600 font-medium uppercase tracking-wider">{p.category}</p>
                      <p className="text-[11px] text-slate-600">{p.description}</p>
                      <div className="flex gap-2 pt-2 border-t border-slate-100 mt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPrEditingId(p.id);
                            setPrTitle(p.title);
                            setPrCategory(p.category);
                            setPrBadge(p.badge);
                            setPrIcon(p.icon);
                            setPrDescription(p.description);
                            scrollToWorkspaceTop();
                          }}
                          className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] rounded-lg cursor-pointer border border-blue-200/60"
                        >
                          Edit Program
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProgram(p.id)}
                          className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] rounded-lg cursor-pointer border border-red-200/60"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: EDIT PROFIL, ALAMAT & KONTAK WHATSAPP ADMIN */}
            {activeTab === 'org_profile' && (
              <div className="space-y-6 animate-fade-in pb-12">
                <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                  <div>
                    <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                      <Info className="w-5 h-5 text-purple-600" /> Profil Lembaga, Alamat &amp; Nomor Kontak WhatsApp Admin
                    </h2>
                    <p className="text-xs text-slate-500">
                      Ubah seluruh informasi publik yang tampil di website, termasuk nomor WhatsApp Admin yang digunakan saat pengunjung klik tombol Hubungi Admin / Beli Produk.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveOrgProfile} className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
                  {/* Banner Info */}
                  <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 text-xs text-purple-900 flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                    <p>
                      <strong>Satu Tempat untuk Semua Pengaturan Web:</strong> Mengubah nomor HP / WhatsApp di sini akan otomatis memperbarui tujuan chat pemesanan toko dan layanan konsultasi event di seluruh bagian website.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Nama Organisasi / Lembaga *</label>
                      <input 
                        type="text" 
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Tagline / Slogan *</label>
                      <input 
                        type="text" 
                        value={orgTagline}
                        onChange={(e) => setOrgTagline(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500"
                        required
                      />
                    </div>

                    <div className="space-y-1 bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100">
                      <label className="text-[10px] uppercase font-extrabold text-emerald-800 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-emerald-600" /> Nomor WhatsApp Admin (Sistem Pemesanan) *
                      </label>
                      <input 
                        type="text" 
                        value={orgPhone}
                        onChange={(e) => setOrgPhone(e.target.value)}
                        placeholder="Contoh: +62 851-6365-7003"
                        className="w-full px-3.5 py-2.5 border border-emerald-300 rounded-xl text-xs font-bold text-emerald-900 outline-none focus:border-emerald-600 bg-white"
                        required
                      />
                      <p className="text-[10px] text-emerald-700">Format nomor telepon lokal Indonesia (08...) atau internasional (628...)</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Email Resmi *</label>
                      <input 
                        type="email" 
                        value={orgEmail}
                        onChange={(e) => setOrgEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500"
                        required
                      />
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Alamat Lengkap Kantor / Sekretariat *</label>
                      <textarea 
                        value={orgAddress}
                        onChange={(e) => setOrgAddress(e.target.value)}
                        rows={2}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500 resize-y"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Website Resmi</label>
                      <input 
                        type="text" 
                        value={orgWebsite}
                        onChange={(e) => setOrgWebsite(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-extrabold text-slate-500">Media Sosial / Instagram</label>
                      <input 
                        type="text" 
                        value={orgSocials}
                        onChange={(e) => setOrgSocials(e.target.value)}
                        placeholder="@likm_uinsgd"
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-extrabold uppercase text-purple-800 tracking-wider">Visi &amp; Misi LIKM:</h4>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Visi Utama</label>
                        <textarea 
                          value={orgVision}
                          onChange={(e) => setOrgVision(e.target.value)}
                          rows={2}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500 resize-y"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Daftar Misi (Tulis 1 misi per baris baru)</label>
                        <textarea 
                          value={orgMissionsText}
                          onChange={(e) => setOrgMissionsText(e.target.value)}
                          rows={4}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500 resize-y"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-extrabold uppercase text-purple-800 tracking-wider">Sejarah &amp; Teks Pengenalan:</h4>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Deskripsi &amp; Profil Singkat</label>
                        <textarea 
                          value={orgDescription}
                          onChange={(e) => setOrgDescription(e.target.value)}
                          rows={3}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500 resize-y"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Tujuan Utama LIKM</label>
                        <textarea 
                          value={orgMainGoal}
                          onChange={(e) => setOrgMainGoal(e.target.value)}
                          rows={2}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500 resize-y"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-slate-500">Teks "Kenapa Harus LIKM?"</label>
                        <textarea 
                          value={orgWhyLikm}
                          onChange={(e) => setOrgWhyLikm(e.target.value)}
                          rows={3}
                          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-purple-500 resize-y"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-slate-100">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold rounded-2xl shadow-lg shadow-purple-500/15 cursor-pointer border-0 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Perubahan Profil Web &amp; Nomor Admin</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
            {activeTab === 'feedbacks' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="font-display font-black text-slate-900 text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-600" /> Moderasi Masukan, Kritik &amp; Saran Warga
                  </h2>
                  <p className="text-xs text-slate-500">
                    Berikut daftar seluruh aspirasi dan feedback yang dikirim warga secara real-time dari portal utama. Anda dapat menghapus pesan jika mengandung spam.
                  </p>
                </div>

                {feedbacks.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-slate-150/80 p-12 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Inbox className="w-6 h-6" />
                    </div>
                    <p className="font-bold text-slate-800 text-sm">Belum Ada Aspirasi Masuk</p>
                    <p className="text-xs text-slate-400">Hubungi atau minta umpan balik dari para wirausaha dan pembeli agar datanya terisi.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {feedbacks.map((fb) => (
                      <div 
                        key={fb.id} 
                        className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 transition-all duration-150 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center"
                      >
                        <div className="space-y-2 flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-extrabold text-slate-800 text-sm">
                              {fb.name}
                            </span>
                            <span 
                              className={`text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                                fb.category === 'program' 
                                  ? 'bg-blue-50 text-blue-700 border-blue-100' 
                                  : fb.category === 'produk' 
                                  ? 'bg-amber-50 text-amber-700 border-amber-100' 
                                  : fb.category === 'saran'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                  : 'bg-slate-50 text-slate-600 border-slate-150'
                              }`}
                            >
                              {fb.category === 'program' 
                                ? 'Program' 
                                : fb.category === 'produk' 
                                ? 'Produk' 
                                : fb.category === 'saran'
                                ? 'Masukan'
                                : 'Lainnya'}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium font-mono">
                              {fb.date}
                            </span>
                          </div>

                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, is) => (
                              <Star 
                                key={is} 
                                className={`w-3.5 h-3.5 ${
                                  is < (fb.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-slate-150'
                                }`} 
                              />
                            ))}
                          </div>

                          <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed italic">
                            &ldquo;{fb.message}&rdquo;
                          </p>
                        </div>

                        <div className="shrink-0">
                          <button
                            onClick={() => handleDeleteFeedback(fb.id)}
                            className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-105 text-red-650 hover:text-red-700 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border border-red-100"
                            title="Hapus Aspirasi Ini"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

        {/* ── EDIT EVENT & PHOTOS MODAL OVERLAY ── */}
        {editingEvent && (
          <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl my-8 font-sans animate-in fade-in zoom-in-95 duration-200">
              
              {/* Modal Header */}
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <Edit3 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">Edit Data Laporan &amp; Galeri Foto Event</h3>
                    <p className="text-[11px] text-slate-300">Perubahan data dan daftar foto akan langsung tampil di halaman utama LIKM.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingEvent(null)}
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors border-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleSaveEventEdits} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Judul Event / Kegiatan *</label>
                  <input
                    type="text"
                    value={editingEvent.title}
                    onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                    required
                  />
                </div>

                {/* Date & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Tanggal Pelaksanaan *</label>
                    <input
                      type="text"
                      value={editingEvent.date}
                      onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Lokasi Kegiatan *</label>
                    <input
                      type="text"
                      value={editingEvent.location}
                      onChange={(e) => setEditingEvent({ ...editingEvent, location: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Deskripsi &amp; Rangkuman Laporan *</label>
                  <textarea
                    value={editingEvent.description}
                    onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-normal text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50 resize-y"
                    required
                  />
                </div>

                {/* Impact Goal */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Dampak &amp; Output Nyata *</label>
                  <input
                    type="text"
                    value={editingEvent.impactGoal}
                    onChange={(e) => setEditingEvent({ ...editingEvent, impactGoal: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                    required
                  />
                </div>

                {/* Attendees Count & Emoji */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Jumlah Peserta / Audiens</label>
                    <input
                      type="number"
                      value={editingEvent.attendeesCount || 0}
                      onChange={(e) => setEditingEvent({ ...editingEvent, attendeesCount: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Emoji Ikon</label>
                    <input
                      type="text"
                      value={editingEvent.emoji}
                      onChange={(e) => setEditingEvent({ ...editingEvent, emoji: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* ── PHOTO MANAGEMENT SECTION ── */}
                <div className="border-t border-slate-200 pt-4 space-y-4">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-blue-600" />
                    Kelola Foto Event &amp; Galeri Dokumentasi
                  </h4>

                  {/* 1. Primary Cover Photo */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                    <label className="text-[11px] font-extrabold text-slate-700 block">Foto Utama (Sampul Event)</label>
                    
                    {editingEvent.imageUrl ? (
                      <div className="relative rounded-xl overflow-hidden border border-slate-200 max-h-48 bg-slate-900 group">
                        <img 
                          src={editingEvent.imageUrl} 
                          alt="Primary cover" 
                          className="w-full h-44 object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <button
                          type="button"
                          onClick={() => setEditingEvent({ ...editingEvent, imageUrl: undefined })}
                          className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md cursor-pointer border-0"
                        >
                          <X className="w-3.5 h-3.5" /> Hapus Foto Utama
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 border-2 border-dashed border-slate-200 rounded-xl text-center space-y-2 bg-white">
                        <p className="text-xs text-slate-400 font-medium">Belum ada foto utama untuk event ini.</p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-1">
                      <label className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all border-0 shadow-xs">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{editingEvent.imageUrl ? 'Ganti Foto Utama' : '+ Unggah Foto Utama'}</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handlePrimaryPhotoUploadForEditingEvent(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* 2. Additional Gallery Photos */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-extrabold text-slate-700">
                        Galeri Dokumentasi Foto Tambahan ({editingEvent.galleryUrls?.length || 0})
                      </label>
                      <label className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-[11px] flex items-center gap-1 cursor-pointer transition-all border-0 shadow-xs">
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ Tambah Foto Galeri</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleAddGalleryPhotoToEditingEvent(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>

                    {editingEvent.galleryUrls && editingEvent.galleryUrls.length > 0 ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 pt-1">
                        {editingEvent.galleryUrls.map((url, idx) => (
                          <div key={idx} className="relative rounded-xl overflow-hidden border border-slate-200 h-20 bg-slate-100 group">
                            <img 
                              src={url} 
                              alt={`Gallery ${idx + 1}`} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveGalleryPhotoFromEditingEvent(idx)}
                              className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md cursor-pointer border-0"
                              title="Hapus foto galeri ini"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-400 font-medium italic">
                        Belum ada foto galeri tambahan. Klik "+ Tambah Foto Galeri" untuk mengunggah foto dokumentasi lainnya.
                      </p>
                    )}
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingEvent(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs transition-all cursor-pointer shadow-md shadow-blue-500/20 border-0 flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" /> Simpan Perubahan &amp; Tayangkan
                  </button>
                </div>
              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
