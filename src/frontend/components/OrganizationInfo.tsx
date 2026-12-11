import React from 'react';
import { 
  Users, 
  Calendar, 
  Award, 
  MapPin, 
  Search, 
  HeartHandshake,
  Target,
  MessageSquare,
  Star,
  Send,
  Upload,
  Camera,
  Image as ImageIcon,
  Sparkles,
  PenTool,
  Inbox,
  Rocket,
  ChevronRight,
  Edit3,
  Save,
  Plus,
  X,
  ChevronLeft
} from 'lucide-react';
import { 
  ORGANIZATION_PROFILE, 
  LIKM_PROGRAMS, 
  LIKM_MITRA_TYPES, 
  DEFAULT_STARTUPS
} from '../data';
import { PastEvent, Feedback, TeamMember, OrganizationProfile, StartupShowcase, LikmProgram } from '../types';
import { Logo } from './Logo';
import { openWhatsAppGeneralConsultation } from '../whatsapp';

interface OrganizationInfoProps {
  events: PastEvent[];
  setEvents?: React.Dispatch<React.SetStateAction<PastEvent[]>>;
  feedbacks: Feedback[];
  setFeedbacks: React.Dispatch<React.SetStateAction<Feedback[]>>;
  teamMembers: TeamMember[];
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  orgProfile?: OrganizationProfile;
  setOrgProfile?: React.Dispatch<React.SetStateAction<OrganizationProfile>>;
  startups?: StartupShowcase[];
  setStartups?: React.Dispatch<React.SetStateAction<StartupShowcase[]>>;
  programs?: LikmProgram[];
  setPrograms?: React.Dispatch<React.SetStateAction<LikmProgram[]>>;
  showToast: (msg: string) => void;
  isAdmin?: boolean;
  onOpenAdminLogin?: () => void;
  onOpenAdminTab?: (tab: string) => void;
}

export function OrganizationInfo({ 
  events, 
  setEvents, 
  feedbacks, 
  setFeedbacks, 
  teamMembers, 
  setTeamMembers, 
  orgProfile,
  setOrgProfile,
  startups,
  setStartups,
  programs,
  setPrograms,
  showToast,
  isAdmin,
  onOpenAdminLogin,
  onOpenAdminTab
}: OrganizationInfoProps) {
  const profile = orgProfile || ORGANIZATION_PROFILE;
  const startupList = startups || DEFAULT_STARTUPS;
  const programList = programs || LIKM_PROGRAMS;
  const [selectedLocation, setSelectedLocation] = React.useState<string>('all');
  const [eventSearchQuery, setEventSearchQuery] = React.useState('');
  const [editingEvent, setEditingEvent] = React.useState<PastEvent | null>(null);
  const [lightbox, setLightbox] = React.useState<{ photos: string[]; title: string; index: number } | null>(null);

  const handleEventPhotoUpload = (eventId: number, file: File) => {
    if (!isAdmin) {
      showToast("Hanya pengurus LIKM yang memiliki hak akses untuk mengunggah foto event.");
      return;
    }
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
      if (e.target?.result && setEvents) {
        const imageUrl = e.target.result as string;
        setEvents((prevEvents) => {
          const updated = prevEvents.map((ev) =>
            ev.id === eventId ? { ...ev, imageUrl } : ev
          );
          localStorage.setItem('yayasan_events', JSON.stringify(updated));
          return updated;
        });
        showToast("Foto event berhasil diunggah & diperbarui!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGalleryPhoto = (eventId: number, file: File) => {
    if (!isAdmin) {
      showToast("Hanya pengurus LIKM yang dapat mengunggah foto galeri.");
      return;
    }
    if (!file.type.startsWith('image/')) {
      showToast("File yang diunggah harus berupa gambar.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Ukuran foto terlalu besar. Batas maksimal 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && setEvents) {
        const url = e.target.result as string;
        setEvents((prev) => {
          const updated = prev.map((ev) => {
            if (ev.id === eventId) {
              const currentGallery = ev.galleryUrls || [];
              return { ...ev, galleryUrls: [...currentGallery, url] };
            }
            return ev;
          });
          localStorage.setItem('yayasan_events', JSON.stringify(updated));
          return updated;
        });
        showToast("Foto galeri berhasil ditambahkan & langsung tayang!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveLiveEventEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent || !setEvents) return;
    setEvents((prev) => {
      const updated = prev.map((ev) => (ev.id === editingEvent.id ? editingEvent : ev));
      localStorage.setItem('yayasan_events', JSON.stringify(updated));
      return updated;
    });
    showToast(`Data & daftar foto event "${editingEvent.title}" berhasil diperbarui!`);
    setEditingEvent(null);
  };

  const locations = [
    'all', 
    ...Array.from(new Set(events.map(ev => ev.location.split(',').pop()?.trim() || ''))).filter(Boolean)
  ];

  const filteredEvents = events.filter(ev => {
    const locMatch = selectedLocation === 'all' || ev.location.toLowerCase().includes(selectedLocation.toLowerCase());
    const valMatch = ev.title.toLowerCase().includes(eventSearchQuery.toLowerCase()) || 
                     ev.description.toLowerCase().includes(eventSearchQuery.toLowerCase()) || 
                     ev.location.toLowerCase().includes(eventSearchQuery.toLowerCase()) || 
                     ev.impactGoal.toLowerCase().includes(eventSearchQuery.toLowerCase());
    return locMatch && valMatch;
  });

  const [fbName, setFbName] = React.useState('');
  const [fbCategory, setFbCategory] = React.useState<'saran' | 'program' | 'produk' | 'lainnya'>('saran');
  const [fbMessage, setFbMessage] = React.useState('');
  const [fbRating, setFbRating] = React.useState(5);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbName.trim() || !fbMessage.trim()) {
      showToast("Harap isi nama dan pesan saran Anda.");
      return;
    }
    const newFeedback: Feedback = {
      id: "fb-" + Date.now(),
      name: fbName.trim(),
      category: fbCategory,
      message: fbMessage.trim(),
      rating: fbRating,
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newFeedback, ...feedbacks];
    setFeedbacks(updated);
    localStorage.setItem('yayasan_feedbacks', JSON.stringify(updated));
    showToast("Aspirasi & masukan Anda berhasil dikirim dan terhubung ke sistem LIKM!");
    
    setFbName('');
    setFbMessage('');
    setFbRating(5);
    setFbCategory('saran');
  };

  return (
    <div className="w-full space-y-20">
      {/* SECTION 1: PROFIL ORGANISASI YAYASAN */}
      <section id="profile-yayasan" className="py-20 px-4 sm:px-6 md:px-8 bg-white border-b border-slate-200/60 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 flex flex-col items-center">
            <Logo className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-sm select-none hover:rotate-6 transition-transform duration-300" />
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-widest mt-2">
              <HeartHandshake className="w-3.5 h-3.5" /> Profil Lembaga Resmi
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              {profile.name}
            </h2>
            <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
            <p className="text-base sm:text-lg font-semibold text-slate-600 italic tracking-wide">
              &ldquo;{profile.tagline}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <h3 className="font-display font-extrabold text-xl text-slate-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" /> Profil &amp; Sejarah UKM LIKM
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {profile.description}
              </p>

              <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-5 space-y-2">
                <h4 className="text-xs font-black uppercase text-blue-800 tracking-wider flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-blue-600" /> Tujuan Utama LIKM
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {profile.mainGoal}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4 shadow-xs">
                <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Identitas Organisasi:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-100 space-y-1">
                    <p className="text-slate-400 font-medium">Tanggal Berdiri</p>
                    <p className="font-extrabold text-slate-800 text-xs sm:text-sm">{profile.foundedDate || '2 Mei 1996'}</p>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-slate-100 space-y-1">
                    <p className="text-slate-400 font-medium">Sifat Organisasi</p>
                    <p className="font-extrabold text-emerald-600 text-xs sm:text-sm">{profile.sifat || 'Lembaga Kemahasiswaan Otonom'}</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 space-y-2 text-xs">
                  <div>
                    <p className="text-slate-400 font-semibold uppercase text-[9px] tracking-widest">Inisiator &amp; Pendiri:</p>
                    <p className="font-extrabold text-slate-800 text-xs mt-0.5">{profile.founders ? profile.founders.join(', ') : 'Bapak Eman dan Tim Pendiri LIKM'}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-slate-400 font-semibold uppercase text-[9px] tracking-widest">Di Bawah Naungan:</p>
                    <p className="font-extrabold text-blue-700 text-xs mt-0.5">{profile.naungan || 'UIN Sunan Gunung Djati Bandung'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-radial from-blue-50/70 to-indigo-50/50 border border-blue-100/55 rounded-3xl p-6 sm:p-8 space-y-3.5 relative overflow-hidden group">
                <span className="inline-flex items-center gap-1 bg-blue-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
                  <Target className="w-3 h-3" /> Visi Agung
                </span>
                <p className="text-xs sm:text-sm text-slate-800 font-bold leading-relaxed">
                  &ldquo;{profile.vision}&rdquo;
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-display font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" /> Misi Utama UKM LIKM:
                </h4>
                <div className="space-y-3">
                  {profile.missions.map((mission, index) => (
                    <div 
                      key={index} 
                      className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-xs transition-all duration-200"
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed">
                        {mission}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-100">
            {(profile.keyCounters || ORGANIZATION_PROFILE.keyCounters).map((cnt, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 sm:p-5 text-center space-y-1 hover:scale-[1.02] transition-transform duration-250">
                <span className="text-2xl sm:text-3xl block select-none mb-1">{cnt.icon}</span>
                <p className="font-display font-black text-xl sm:text-2xl text-blue-600 leading-none">{cnt.value}</p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider">{cnt.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl relative overflow-hidden">
            <div className="absolute right-[-10px] top-[-10px] text-[120px] opacity-10 select-none pointer-events-none">
              💡
            </div>
            <div className="relative z-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Kenapa Harus LIKM?
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight leading-tight text-white">
                Ruang Tumbuh Bagi Kamu yang Mau Jadi Practical Entrepreneur Sejati
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl font-normal">
                {profile.whyLikm}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 1B: 9 PROGRAM KERJA SERU UKM LIKM */}
      <section id="proker-likm" className="py-16 px-4 sm:px-6 md:px-8 bg-slate-50 border-b border-slate-200/60 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
              <Rocket className="w-3.5 h-3.5" /> Agenda Program Kerja Utama
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Program – Program Seru UKM LIKM
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Di LIKM, kamu gak cuma dapet ilmu, tapi juga bisa ikut banyak kegiatan seru yang ngebantu kamu berkembang bareng orang-orang yang satu vibe!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programList.map((proker) => (
              <div 
                key={proker.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl select-none shrink-0 group-hover:scale-110 transition-transform">
                      {proker.icon}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {proker.badge}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                      {proker.category}
                    </span>
                    <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                      {proker.id}. {proker.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed">
                    {proker.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: SHOWCASE FOTO STARTUP BINAAN LIKM */}
      <section id="startup-likm" className="py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-slate-900 to-slate-950 text-white border-b border-slate-800 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full uppercase tracking-widest">
              <Camera className="w-3.5 h-3.5 text-amber-400" /> Galeri Startup &amp; Rintisan Usaha
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              Foto Showcase Startup Binaan UKM LIKM
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
              Dokumentasi dan galeri foto produk rintisan mahasiswa kreatif serta produk inovatif binaan LIKM UIN Sunan Gunung Djati Bandung.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {startupList.map((st) => (
              <div 
                key={st.id}
                className="bg-slate-800 border border-slate-700/80 rounded-3xl overflow-hidden hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-900">
                    <img 
                      src={st.imageUrl} 
                      alt={st.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-amber-400 text-[10px] font-black uppercase px-3 py-1 rounded-full border border-amber-500/30">
                      {st.badge}
                    </div>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block">
                      {st.category}
                    </span>
                    <h3 className="font-display font-black text-lg text-white group-hover:text-amber-400 transition-colors">
                      {st.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {st.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-800/80 mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-medium text-[11px]">Inisiator: <strong className="text-slate-200">{st.owner}</strong></span>
                  <button 
                    onClick={() => openWhatsAppGeneralConsultation(`Halo Admin LIKM, saya tertarik ingin bermitra/bertanya tentang Startup Binaan "${st.name}".`)}
                    className="text-amber-400 hover:text-amber-300 font-bold text-[11px] flex items-center gap-1 border-0 bg-transparent cursor-pointer"
                  >
                    Tanya Admin &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1C: KELUARGA BESAR UKM LIKM (5 JENIS MITRA) */}
      <section id="mitra-likm" className="py-16 px-4 sm:px-6 md:px-8 bg-white border-b border-slate-200/60 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
              <Users className="w-3.5 h-3.5" /> Struktur Keanggotaan
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Mengenal Keluarga Besar UKM LIKM
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Di UKM LIKM UIN Sunan Gunung Djati Bandung, setiap anggotanya punya peran penting yang saling melengkapi. Berikut 5 jenis Mitra LIKM:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIKM_MITRA_TYPES.map((mitra, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 space-y-3 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-xs">
                    {mitra.icon}
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-sm text-slate-900">{mitra.title}</h3>
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{mitra.role}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 font-normal leading-relaxed pt-2 border-t border-slate-200/50">
                  {mitra.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: EVENT YANG TELAH DILAKSANAKAN */}
      <section id="event-yayasan" className="py-20 px-4 sm:px-6 md:px-8 bg-slate-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-2 max-w-2xl text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 bg-blue-50 px-4 py-1 rounded-full uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5" /> Rekam Kegiatan &amp; Program Kerja Bisnis
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Event yang Telah Dilaksanakan
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Berikut adalah laporan pertanggungjawaban publik mengenai pameran, workshop, sertifikasi halal, dan bantuan langsung modal yang sukses bergulir nyata.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={eventSearchQuery}
                  onChange={(e) => setEventSearchQuery(e.target.value)}
                  placeholder="Cari kata kunci kegiatan..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl outline-none text-xs focus:border-blue-500 bg-white shadow-xs"
                />
                {eventSearchQuery && (
                  <button 
                    onClick={() => setEventSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold border-0 bg-transparent cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full sm:w-48 px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-700 font-bold outline-none cursor-pointer focus:border-blue-500 shadow-xs"
                >
                  <option value="all">Semua Lokasi</option>
                  {locations.map((loc, idx) => {
                    if (loc === 'all') return null;
                    return <option key={idx} value={loc}>{loc}</option>;
                  })}
                </select>
              </div>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Calendar className="w-7 h-7" />
              </div>
              <p className="font-bold text-slate-800 text-sm">Tidak Ada Rekam Event Ditemukan</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                Silahkan hapus kata kunci pencarian atau ganti filter lokasi wilayah untuk memunculkan riwayat program kegiatan yayasan.
              </p>
              <button
                onClick={() => {
                  setEventSearchQuery('');
                  setSelectedLocation('all');
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-transform cursor-pointer border-0 shadow-sm"
              >
                Tampilkan Semua Event &rarr;
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredEvents.map((ev) => {
                const allPhotos = [ev.imageUrl, ...(ev.galleryUrls || [])].filter(Boolean) as string[];

                return (
                  <div 
                    key={ev.id} 
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-blue-200 transition-all duration-300 relative group"
                  >
                    {ev.imageUrl ? (
                      <div className="w-full h-52 overflow-hidden bg-slate-900 relative border-b border-slate-100 group/img">
                        <img 
                          src={ev.imageUrl} 
                          alt={ev.title} 
                          className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 cursor-pointer"
                          referrerPolicy="no-referrer"
                          onClick={() => {
                            if (allPhotos.length > 0) {
                              setLightbox({ photos: allPhotos, title: ev.title, index: 0 });
                            }
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                        
                        {allPhotos.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setLightbox({ photos: allPhotos, title: ev.title, index: 0 })}
                            className="absolute bottom-3 left-3 bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md text-white text-[10px] font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md cursor-pointer border border-white/20"
                          >
                            <Camera className="w-3.5 h-3.5 text-blue-400" />
                            <span>Lihat {allPhotos.length} Foto Galeri</span>
                          </button>
                        )}

                        {isAdmin && setEvents && (
                          <div className="absolute top-3 right-3 flex items-center gap-1.5 flex-wrap justify-end">
                            <button
                              type="button"
                              onClick={() => setEditingEvent({ ...ev })}
                              className="bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-extrabold px-2.5 py-1.5 rounded-xl flex items-center gap-1 shadow-md cursor-pointer transition-all border-0"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit Data &amp; Foto</span>
                            </button>

                            <label className="bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1.5 rounded-xl flex items-center gap-1 shadow-md cursor-pointer transition-all border border-white/20">
                              <Camera className="w-3.5 h-3.5 text-blue-400" />
                              <span>Ganti Sampul</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleEventPhotoUpload(ev.id, e.target.files[0]);
                                  }
                                }}
                              />
                            </label>

                            <label className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold px-2.5 py-1.5 rounded-xl flex items-center gap-1 shadow-md cursor-pointer transition-all border-0">
                              <Plus className="w-3.5 h-3.5" />
                              <span>+ Galeri</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleAddGalleryPhoto(ev.id, e.target.files[0]);
                                  }
                                }}
                              />
                            </label>
                          </div>
                        )}
                      </div>
                    ) : (
                      isAdmin && setEvents && (
                        <div className="w-full bg-slate-50 p-3.5 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-[11px] text-slate-500 font-bold flex items-center gap-1">
                            <ImageIcon className="w-4 h-4 text-slate-400" /> Belum ada foto event
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingEvent({ ...ev })}
                              className="bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-xs cursor-pointer border-0"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit Event
                            </button>
                            <label className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-extrabold px-3 py-1 rounded-xl flex items-center gap-1 cursor-pointer shadow-xs transition-all border-0">
                              <Upload className="w-3.5 h-3.5" />
                              <span>+ Upload Foto Event</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleEventPhotoUpload(ev.id, e.target.files[0]);
                                  }
                                }}
                              />
                            </label>
                          </div>
                        </div>
                      )
                    )}

                    <div className="p-6 sm:p-8 space-y-4 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold text-slate-500 text-[11px]">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full text-[10px]">
                          <MapPin className="w-3.5 h-3.5 text-red-500" />
                          {ev.location}
                        </span>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 select-none shrink-0 shadow-xs">
                          <Calendar className="w-6 h-6" />
                        </div>
                        <h3 className="font-display font-black text-base sm:text-lg text-slate-900 leading-snug">
                          {ev.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                        {ev.description}
                      </p>

                      <div className="bg-emerald-50/75 border border-emerald-100/70 rounded-xl p-4 space-y-1">
                        <p className="text-[10px] font-extrabold uppercase text-emerald-800 tracking-wider flex items-center gap-1">
                          <Award className="w-3.5 h-3.5" /> Dampak &amp; Keberhasilan Nyata:
                        </p>
                        <p className="text-[11px] text-slate-700 leading-relaxed font-semibold">
                          {ev.impactGoal}
                        </p>
                      </div>

                      {allPhotos.length > 0 && (
                        <div className="space-y-2 border-t border-slate-100 pt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                              <Camera className="w-3 h-3 text-blue-600" /> Dokumentasi Foto ({allPhotos.length})
                            </span>
                            <button
                              type="button"
                              onClick={() => setLightbox({ photos: allPhotos, title: ev.title, index: 0 })}
                              className="text-[10px] font-extrabold text-blue-600 hover:text-blue-700 hover:underline border-0 bg-transparent cursor-pointer p-0"
                            >
                              Lihat Semua Galeri &rarr;
                            </button>
                          </div>

                          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
                            {allPhotos.map((photoUrl, pIdx) => (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() => setLightbox({ photos: allPhotos, title: ev.title, index: pIdx })}
                                className="w-14 h-14 rounded-xl border border-slate-200 overflow-hidden shrink-0 bg-slate-100 hover:border-blue-500 hover:scale-105 transition-all p-0 cursor-pointer shadow-2xs"
                              >
                                <img 
                                  src={photoUrl} 
                                  alt={`Thumb ${pIdx + 1}`} 
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {(ev.galleryEmojis || []).map((gem, idx) => (
                            <div 
                              key={idx} 
                              className="w-8 h-8 rounded-full bg-white border-2 border-white shadow-xs flex items-center justify-center text-sm select-none"
                              title="Hasil Program"
                            >
                              {gem}
                            </div>
                          ))}
                        </div>
                        <span className="text-[10px] sm:text-xs text-slate-400 font-bold">Galeri Hasil</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => setEditingEvent({ ...ev })}
                            className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white font-extrabold rounded-full text-[11px] flex items-center gap-1 shadow-xs border-0 cursor-pointer transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit Data &amp; Foto
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-blue-700 bg-blue-50/80 border border-blue-100 px-3 py-1 rounded-full">
                          <Award className="w-3.5 h-3.5 text-blue-600" />
                          <span>Dokumentasi Resmi</span>
                        </span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl text-center sm:text-left">
            <div className="absolute right-[-20px] bottom-[-20px] text-[150px] opacity-10 select-none pointer-events-none">
              🎯
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="space-y-1.5 font-sans">
                <span className="inline-block bg-white/20 text-white text-[9px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full">
                  Program Inkubasi LIKM
                </span>
                <h4 className="font-display font-bold text-xl sm:text-2xl leading-tight">
                  Ingin Lapak Usaha Anda Masuk Program Inkubasi Kampus?
                </h4>
                <p className="text-xs text-blue-100 max-w-xl font-normal leading-relaxed">
                  Kami membuka pendaftaran kurasi gratis untuk program pembinaan start-up mahasiswa dan pendampingan legalitas/halal. Hubungi tim sekretariat melalui WhatsApp atau kunjungi Linktree resmi.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 self-center sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => openWhatsAppGeneralConsultation()}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-full text-xs shadow-md transition-all cursor-pointer border-0 inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Konsultasi WhatsApp &rarr;</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.open("https://linktr.ee/ukmlikm", "_blank");
                  }}
                  className="px-6 py-3 bg-white hover:bg-slate-50 text-blue-700 font-extrabold rounded-full text-xs shadow-md transition-all cursor-pointer border-0"
                >
                  Linktree LIKM &rarr;
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: ASPIRASI, FEEDBACK & KOTAK SARAN */}
      <section id="feedback-section" className="py-20 px-4 sm:px-6 md:px-8 bg-slate-50 border-b border-slate-200/60 scroll-mt-24">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
              <MessageSquare className="w-4 h-4" /> Hubungi Kami &amp; Kotak Saran
            </span>
            <h2 className="font-display font-black text-3xl text-slate-900 tracking-tight">
              Aspirasi &amp; Feedback Warga
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Suara Anda adalah kompas peningkatan kualitas kami. Salurkan ulasan, saran program, kritik membangun, atau apresiasi Anda di bawah ini secara langsung.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-blue-600" /> Tulis Aspirasi Anda
                </h3>
                <p className="text-xs text-slate-500">Formulir aspirasi ini akan langsung tampil secara real-time di sistem dan dashboard kontrol pengelola LIKM.</p>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="space-y-4 font-sans relative">
                <div className="p-3 bg-blue-50/80 border border-blue-100 rounded-2xl text-xs flex items-center justify-between gap-2 shadow-xs">
                  <div className="flex items-center gap-2 text-blue-900 font-medium">
                    <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Terbuka untuk seluruh mahasiswa, mitra UMKM, dan masyarakat umum.</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Nama Lengkap / Instansi Usaha *</label>
                  <input
                    type="text"
                    value={fbName}
                    onChange={(e) => setFbName(e.target.value)}
                    placeholder="Contoh: Budi Santoso (Kopi Mahasiswa)"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs bg-slate-50/50 focus:border-blue-500 text-slate-800 font-medium"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Kategori Masukan *</label>
                    <select
                      value={fbCategory}
                      onChange={(e) => setFbCategory(e.target.value as any)}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none text-xs bg-slate-50/50 focus:border-blue-500 cursor-pointer text-slate-700 font-medium"
                    >
                      <option value="saran">Saran Pengembangan</option>
                      <option value="program">Kualitas Program</option>
                      <option value="produk">Kualitas Produk</option>
                      <option value="lainnya">Lain-lain</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Penilaian Anda *</label>
                    <div className="flex items-center gap-1.5 h-[38px]">
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => {
                            setFbRating(starValue);
                          }}
                          className="p-0 border-0 bg-transparent cursor-pointer hover:scale-110 transition-transform"
                          title={`Beri bintang ${starValue}`}
                        >
                          <Star 
                            className={`w-5 h-5 ${
                              starValue <= fbRating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Isi Pesan Aspirasi &amp; Kritik *</label>
                  <textarea
                    value={fbMessage}
                    onChange={(e) => setFbMessage(e.target.value)}
                    placeholder="Tuliskan ulasan jujur atau saran konkrit Anda untuk LIKM UIN SGD..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-xs h-24 bg-slate-50/50 resize-y focus:border-blue-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider cursor-pointer shadow-md shadow-blue-500/15 flex items-center justify-center gap-2 transition-all border-0"
                >
                  <Send className="w-3.5 h-3.5" /> Kirim Aspirasi &rarr;
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="font-display font-black text-slate-800 text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" /> Dukungan &amp; Saran Terbaru
                </h3>
                <span className="text-xs text-slate-600 font-extrabold uppercase bg-slate-100 px-3 py-1 rounded-full">
                  Total: {feedbacks.length}
                </span>
              </div>

              {feedbacks.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-xs">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                    <Inbox className="w-7 h-7" />
                  </div>
                  <p className="font-bold text-slate-800 text-sm">Belum Ada Aspirasi Masuk</p>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                    Jadilah pelopor pertama untuk menuliskan saran atau review pengalaman berbelanja Anda di portal LIKM UIN SGD.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                  {feedbacks.map((fb) => (
                    <div 
                      key={fb.id} 
                      className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-4.5 transition-all shadow-2xs space-y-3 relative group"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-50 pb-2.5">
                        <div className="space-y-0.5">
                          <p className="font-extrabold text-slate-800 text-xs sm:text-[13px]">{fb.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium">Tanggal: {fb.date}</p>
                        </div>

                        <span 
                          className={`text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            fb.category === 'program' 
                              ? 'bg-blue-50 text-blue-700 border-blue-100' 
                              : fb.category === 'produk' 
                              ? 'bg-amber-50 text-amber-700 border-amber-100' 
                              : fb.category === 'saran'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          {fb.category === 'program' 
                            ? 'Kualitas Program' 
                            : fb.category === 'produk' 
                            ? 'Kualitas Produk' 
                            : fb.category === 'saran'
                            ? 'Masukan / Saran'
                            : 'Lainnya'}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {fb.rating && (
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, is) => (
                              <Star 
                                key={is} 
                                className={`w-3.5 h-3.5 ${
                                  is < (fb.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                                }`} 
                              />
                            ))}
                          </div>
                        )}
                        
                        <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed italic pr-4">
                          &ldquo;{fb.message}&rdquo;
                        </p>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* PHOTO LIGHTBOX GALLERY MODAL */}
      {lightbox && (
        <div className="fixed inset-0 z-[120] bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 font-sans animate-in fade-in duration-200">
          <div className="flex items-center justify-between text-white border-b border-white/10 pb-4">
            <div className="space-y-0.5 max-w-xl">
              <span className="text-[10px] uppercase font-extrabold text-blue-400 tracking-wider">
                Dokumentasi Galeri ({lightbox.index + 1} / {lightbox.photos.length})
              </span>
              <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">{lightbox.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors border-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            {lightbox.photos.length > 1 && (
              <button
                type="button"
                onClick={() => setLightbox({ ...lightbox, index: (lightbox.index - 1 + lightbox.photos.length) % lightbox.photos.length })}
                className="absolute left-2 sm:left-4 z-10 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center shadow-lg cursor-pointer border border-white/20 transition-transform active:scale-95"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img 
              src={lightbox.photos[lightbox.index]} 
              alt={`Dokumentasi ${lightbox.index + 1}`} 
              className="max-h-[72vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />

            {lightbox.photos.length > 1 && (
              <button
                type="button"
                onClick={() => setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.photos.length })}
                className="absolute right-2 sm:right-4 z-10 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center shadow-lg cursor-pointer border border-white/20 transition-transform active:scale-95"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {lightbox.photos.length > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto pt-2 pb-1">
              {lightbox.photos.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightbox({ ...lightbox, index: idx })}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all p-0 cursor-pointer shrink-0 ${
                    idx === lightbox.index ? 'border-blue-500 scale-110 shadow-lg' : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`Thumb ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* LIVE EDIT EVENT & PHOTOS MODAL (ADMIN) */}
      {editingEvent && (
        <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl my-8 font-sans animate-in fade-in zoom-in-95 duration-200">
            
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Edit Data Event &amp; Foto Langsung</h3>
                  <p className="text-[11px] text-slate-300">Perubahan akan langsung ter-update di tampilan website &amp; dashboard pengurus.</p>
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

            <form onSubmit={handleSaveLiveEventEdits} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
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

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">Deskripsi Kegiatan *</label>
                <textarea
                  value={editingEvent.description}
                  onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50 resize-y"
                  required
                />
              </div>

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

              <div className="border-t border-slate-200 pt-4 space-y-4">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-blue-600" /> Kelola Foto Sampul &amp; Galeri Event
                </h4>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <label className="text-[11px] font-extrabold text-slate-700 block">Foto Utama (Sampul)</label>
                  {editingEvent.imageUrl ? (
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 max-h-48 bg-slate-900 group">
                      <img src={editingEvent.imageUrl} alt="Primary" className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
                      <button
                        type="button"
                        onClick={() => setEditingEvent({ ...editingEvent, imageUrl: undefined })}
                        className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md cursor-pointer border-0"
                      >
                        <X className="w-3.5 h-3.5" /> Hapus Foto Utama
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 font-medium italic">Belum ada foto utama.</p>
                  )}

                  <label className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer border-0 shadow-xs">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{editingEvent.imageUrl ? 'Ganti Foto Utama' : '+ Unggah Foto Utama'}</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          const file = e.target.files[0];
                          const reader = new FileReader();
                          reader.onload = (re) => {
                            if (re.target?.result) {
                              setEditingEvent({ ...editingEvent, imageUrl: re.target.result as string });
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-extrabold text-slate-700">
                      Foto Galeri Tambahan ({editingEvent.galleryUrls?.length || 0})
                    </label>
                    <label className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-[11px] flex items-center gap-1 cursor-pointer border-0 shadow-xs">
                      <Plus className="w-3.5 h-3.5" />
                      <span>+ Tambah Foto Galeri</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const file = e.target.files[0];
                            const reader = new FileReader();
                            reader.onload = (re) => {
                              if (re.target?.result) {
                                const current = editingEvent.galleryUrls || [];
                                setEditingEvent({ ...editingEvent, galleryUrls: [...current, re.target.result as string] });
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>

                  {editingEvent.galleryUrls && editingEvent.galleryUrls.length > 0 ? (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-1">
                      {editingEvent.galleryUrls.map((url, gIdx) => (
                        <div key={gIdx} className="relative rounded-xl overflow-hidden border border-slate-200 h-20 bg-slate-100 group">
                          <img src={url} alt={`Gallery ${gIdx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = (editingEvent.galleryUrls || []).filter((_, i) => i !== gIdx);
                              setEditingEvent({ ...editingEvent, galleryUrls: updated });
                            }}
                            className="absolute top-1 right-1 bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center cursor-pointer border-0 shadow-md"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400 italic">Belum ada foto galeri tambahan.</p>
                  )}
                </div>
              </div>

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
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs cursor-pointer shadow-md border-0 flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Simpan &amp; Tampilkan
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default OrganizationInfo;
