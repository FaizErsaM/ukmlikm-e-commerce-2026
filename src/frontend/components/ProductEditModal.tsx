import React from 'react';
import { 
  X, Save, Upload, Sparkles, Edit3, Plus, Package, Trash2, Camera, 
  Tag, DollarSign, Store, MapPin, Star, Eye, EyeOff, CheckCircle2, 
  AlertTriangle, Phone, Image as ImageIcon
} from 'lucide-react';
import { Product } from '../types';

interface ProductEditModalProps {
  isOpen: boolean;
  productToEdit: Product | null;
  onClose: () => void;
  onSave: (updatedProduct: Partial<Product> & { id?: number }) => void;
  onDelete?: (id: number) => void;
  onUploadImage?: (file: File) => Promise<string>;
  showToast: (msg: string) => void;
}

const PHOTO_PRESETS = [
  { name: 'Kopi Arabika', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop' },
  { name: 'Kaos & Apparel', url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop' },
  { name: 'Kuliner & Sambal', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop' },
  { name: 'Tas Anyaman', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop' },
  { name: 'Totebag Kanvas', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop' },
  { name: 'Lilin Aromaterapi', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop' },
  { name: 'Madu Organik', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=600&auto=format&fit=crop' },
  { name: 'Herbal & Skincare', url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop' }
];

export function ProductEditModal({
  isOpen,
  productToEdit,
  onClose,
  onSave,
  onDelete,
  onUploadImage,
  showToast
}: ProductEditModalProps) {
  const [name, setName] = React.useState('');
  const [category, setCategory] = React.useState('agribisnis');
  const [price, setPrice] = React.useState<number>(25000);
  const [originalPrice, setOriginalPrice] = React.useState<number | ''>('');
  const [sellerName, setSellerName] = React.useState('');
  const [contactPhone, setContactPhone] = React.useState('');
  const [location, setLocation] = React.useState('Bandung');
  const [description, setDescription] = React.useState('');
  const [imageUrl, setImageUrl] = React.useState('');
  const [rating, setRating] = React.useState<number>(4.8);
  const [reviewsCount, setReviewsCount] = React.useState<number>(12);
  const [badge, setBadge] = React.useState<'new' | 'sale' | 'bestseller' | 'none'>('bestseller');
  const [isPublished, setIsPublished] = React.useState<boolean>(true);
  const [status, setStatus] = React.useState<'published' | 'draft' | 'pending'>('published');

  React.useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name || '');
      setCategory(productToEdit.category || 'agribisnis');
      setPrice(productToEdit.price || 0);
      setOriginalPrice(productToEdit.originalPrice ?? '');
      setSellerName(productToEdit.sellerName || 'UKM LIKM Binaan');
      setContactPhone(productToEdit.contactPhone || '6285163657003');
      setLocation(productToEdit.location || 'Bandung');
      setDescription(productToEdit.description || '');
      setImageUrl(productToEdit.imageUrl || '');
      setRating(productToEdit.rating || 4.8);
      setReviewsCount(productToEdit.reviewsCount || 12);
      setBadge(productToEdit.badge ? (productToEdit.badge as any) : 'none');
      setIsPublished(productToEdit.isPublished !== false);
      setStatus(productToEdit.status || (productToEdit.isPublished !== false ? 'published' : 'draft'));
    } else {
      setName('');
      setCategory('agribisnis');
      setPrice(25000);
      setOriginalPrice('');
      setSellerName('UKM LIKM Binaan');
      setContactPhone('6285163657003');
      setLocation('Bandung');
      setDescription('');
      setImageUrl('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop');
      setRating(4.8);
      setReviewsCount(1);
      setBadge('bestseller');
      setIsPublished(true);
      setStatus('published');
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const [imageUploading, setImageUploading] = React.useState(false);

  // Foto diunggah ke Supabase Storage lewat backend, URL-nya yang disimpan
  // (bukan base64 yang ditumpuk ke localStorage seperti sebelumnya).
  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('File yang diunggah harus berupa gambar (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran foto terlalu besar. Batas maksimal 5MB.');
      return;
    }
    if (!onUploadImage) {
      showToast('Fitur upload foto belum terhubung ke server.');
      return;
    }
    try {
      setImageUploading(true);
      const url = await onUploadImage(file);
      setImageUrl(url);
      showToast('Foto produk berhasil diunggah!');
    } catch (error: any) {
      showToast(`Gagal mengunggah foto: ${error.message}`);
    } finally {
      setImageUploading(false);
    }
  };

  const isDiscountValid = originalPrice !== '' && Number(originalPrice) > Number(price);
  const discountPercent = isDiscountValid ? Math.round(((Number(originalPrice) - Number(price)) / Number(originalPrice)) * 100) : 0;
  const amountSaved = isDiscountValid ? Number(originalPrice) - Number(price) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Nama produk usaha tidak boleh kosong.');
      return;
    }
    if (price <= 0) {
      showToast('Harga produk harus lebih besar dari Rp 0.');
      return;
    }
    if (originalPrice !== '' && Number(originalPrice) <= Number(price)) {
      showToast('Harga sebelum diskon (asli coret) harus lebih besar dari harga jual diskon.');
      return;
    }

    onSave({
      id: productToEdit ? productToEdit.id : undefined,
      name: name.trim(),
      category,
      price: Number(price),
      originalPrice: originalPrice !== '' ? Number(originalPrice) : null,
      sellerName: sellerName.trim() || 'UKM LIKM Binaan',
      contactPhone: contactPhone.trim() || '6285163657003',
      location: location.trim() || 'Bandung',
      description: description.trim() || 'Produk unggulan wirausaha mahasiswa binaan LIKM UIN Sunan Gunung Djati Bandung.',
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
      rating: Number(rating) || 4.8,
      reviewsCount: Number(reviewsCount) || 12,
      badge: badge === 'none' ? undefined : (badge as 'new' | 'sale'),
      emoji: '📦',
      isPublished: isPublished,
      status: isPublished ? 'published' : 'draft'
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl my-8 font-sans animate-in fade-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
              {productToEdit ? <Edit3 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-base text-white">
                  {productToEdit ? `Kontrol Produk: ${productToEdit.name}` : 'Tambah Produk Baru ke Website'}
                </h3>
                {isPublished ? (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1">
                    <Eye className="w-3 h-3" /> Tayang di Depan
                  </span>
                ) : (
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1">
                    <EyeOff className="w-3 h-3" /> Disembunyikan / Draft
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300">
                Panel Kontrol Admin — Kelola visibilitas, verifikasi harga, dan kepastian foto produk.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors border-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
          
          <div className="bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-slate-50 border border-blue-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-blue-900 tracking-wide flex items-center gap-1.5">
                {isPublished ? <Eye className="w-4 h-4 text-blue-600" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                Kontrol Status Penayangan di Depan (Website Store)
              </span>
              <p className="text-xs text-slate-600">
                {isPublished 
                  ? '🟢 Produk saat ini AKTIF & TAYANG di etalase depan dan dapat dilihat seluruh pengunjung.'
                  : '⚪ Produk saat ini DISEMBUNYIKAN (Draft/Pending) dan tidak akan muncul di etalase depan pengunjung.'}
              </p>
            </div>

            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shrink-0 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setIsPublished(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all border-0 cursor-pointer ${
                  isPublished 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'bg-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Tampilkan di Depan
              </button>
              <button
                type="button"
                onClick={() => setIsPublished(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all border-0 cursor-pointer ${
                  !isPublished 
                    ? 'bg-amber-600 text-white shadow-xs' 
                    : 'bg-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <EyeOff className="w-3.5 h-3.5" /> Sembunyikan
              </button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3.5">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase font-black text-slate-800 tracking-wider flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-blue-600" />
                Pastikan &amp; Kontrol Foto Produk *
              </label>
              <span className="text-[11px] font-bold text-slate-500">
                Format: JPG, PNG, WebP (Rasio 4:3 atau 1:1)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-5 space-y-2">
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-900 aspect-4/3 flex items-center justify-center shadow-inner group">
                  {imageUrl ? (
                    <>
                      <img 
                        src={imageUrl} 
                        alt="Preview Foto Produk" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={() => {
                          showToast("Gagal memuat URL foto. Silakan periksa kembali tautan gambar.");
                        }}
                      />
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-3 text-center">
                        <span className="text-white text-xs font-bold">Pratinjau Tampilan Depan</span>
                        <button
                          type="button"
                          onClick={() => setImageUrl('')}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold rounded-lg flex items-center gap-1 cursor-pointer border-0 shadow-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Hapus Foto
                        </button>
                      </div>
                      <div className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-xs">
                        ✓ Foto Terpasang
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center space-y-2 text-slate-400">
                      <ImageIcon className="w-10 h-10 mx-auto text-slate-500" />
                      <p className="text-xs font-bold text-slate-300">Belum ada foto produk</p>
                      <p className="text-[10px] text-slate-400">Unggah foto dari galeri atau pilih template di samping.</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <label className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all border-0 shadow-xs text-center">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{imageUrl ? 'Ganti Foto dari Perangkat' : '+ Upload Foto dari Perangkat'}</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFileUpload(e.target.files[0]);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="md:col-span-7 space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold text-slate-600 block">
                    Tautkan URL Foto Gambar Langsung (Opsional)
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 outline-none focus:border-blue-500 bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" /> Pilih dari Template Foto Standar Wirausaha LIKM:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 max-h-28 overflow-y-auto p-1 bg-white border border-slate-200 rounded-xl">
                    {PHOTO_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setImageUrl(preset.url);
                          showToast(`Foto template "${preset.name}" dipilih.`);
                        }}
                        className={`p-1.5 rounded-lg text-left text-[10px] font-bold border transition-all cursor-pointer flex flex-col gap-1 items-start ${
                          imageUrl === preset.url
                            ? 'bg-blue-50 border-blue-500 text-blue-700'
                            : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        <span className="truncate w-full">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3.5">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase font-black text-slate-800 tracking-wider flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                Kontrol Harga Jual &amp; Diskon Promo
              </label>
              {originalPrice !== '' && (
                <button
                  type="button"
                  onClick={() => {
                    setOriginalPrice('');
                    showToast('Diskon promo dihapus. Produk dijual dengan harga normal.');
                  }}
                  className="text-[10px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-2 py-0.5 rounded-lg cursor-pointer transition-colors"
                >
                  ✕ Hapus Diskon (Jual Harga Normal)
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-slate-700">
                    Harga Jual / Bayar Konsumen (Rp) *
                  </label>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Harga Final
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">
                    Rp
                  </span>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    placeholder="25000"
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm font-black text-slate-900 outline-none focus:border-blue-500 bg-white"
                    required
                  />
                </div>
                <p className="text-[11px] font-semibold text-slate-500">
                  Format: Rp {Number(price || 0).toLocaleString('id-ID')}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-slate-700">
                    Harga Sebelum Diskon (Rp)
                  </label>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    Opsional
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">
                    Rp
                  </span>
                  <input
                    type="number"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="Kosongkan jika harga biasa tanpa diskon"
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 outline-none focus:border-blue-500 bg-white"
                  />
                </div>
                <p className="text-[11px] font-medium text-slate-400">
                  {originalPrice !== '' ? `Harga coret: Rp ${Number(originalPrice).toLocaleString('id-ID')}` : 'Tidak ada diskon (dijual harga normal)'}
                </p>
              </div>
            </div>

            {isDiscountValid ? (
              <div className="bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="bg-rose-600 text-white font-black text-[10px] px-2 py-0.5 rounded uppercase">
                    Diskon {discountPercent}% Aktif
                  </span>
                  <span className="text-rose-800 font-bold">
                    Pembeli menghemat Rp {amountSaved.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="text-slate-600 text-[11px] font-medium">
                  Tampil di depan: <span className="line-through text-slate-400">Rp {Number(originalPrice).toLocaleString('id-ID')}</span> → <strong className="text-rose-600">Rp {Number(price).toLocaleString('id-ID')}</strong>
                </div>
              </div>
            ) : originalPrice !== '' && Number(originalPrice) <= Number(price) ? (
              <div className="bg-red-50 border border-red-200 rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs text-red-700 font-bold">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Harga sebelum diskon harus lebih besar dari harga jual! Atau kosongkan jika tanpa diskon.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setOriginalPrice('')}
                  className="px-2 py-1 bg-red-100 hover:bg-red-200 text-red-800 rounded text-[10px] font-extrabold cursor-pointer border-0 shrink-0"
                >
                  Hapus Diskon
                </button>
              </div>
            ) : null}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Package className="w-3.5 h-3.5 text-blue-600" /> Nama Produk Usaha *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kopi Arabika Preanger Grade 1"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-blue-600" /> Kategori Usaha *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-white cursor-pointer"
                >
                  <option value="agribisnis">Agribisnis &amp; Olahan Pangan</option>
                  <option value="kuliner">Kuliner Nusantara</option>
                  <option value="kerajinan">Kriya &amp; Kerajinan Anyaman</option>
                  <option value="fashion">Fashion &amp; Tekstil Muslim</option>
                  <option value="kecantikan">Kecantikan &amp; Herbal</option>
                  <option value="edukasi">Jasa, Digital &amp; Edukasi</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-blue-600" /> Nama Penjual / Binaan *
                </label>
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="Contoh: Student Coffee Roasters LIKM"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-blue-600" /> No. WhatsApp Mitra
                </label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+62 851-6365-7003"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> Lokasi Usaha *
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Bandung / Jatinangor"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Badge Label
                </label>
                <select
                  value={badge}
                  onChange={(e) => setBadge(e.target.value as any)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-white cursor-pointer"
                >
                  <option value="bestseller">Best Seller ⭐</option>
                  <option value="new">Produk Baru 🔥</option>
                  <option value="sale">Promo Diskon 🏷️</option>
                  <option value="none">Standard / Tanpa Badge</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Rating (1.0 - 5.0)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1.0"
                  max="5.0"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  Ulasan Pembeli (Jumlah)
                </label>
                <input
                  type="number"
                  min="0"
                  value={reviewsCount}
                  onChange={(e) => setReviewsCount(Number(e.target.value))}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">
                Deskripsi &amp; Keunggulan Produk *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Jelaskan bahan baku, izin edar P-IRT / Halal, sertifikasi, keunggulan produk..."
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-normal text-slate-800 outline-none focus:border-blue-500 bg-white resize-y"
                required
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            {productToEdit && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Apakah Anda yakin ingin menghapus produk "${productToEdit.name}" dari katalog website secara permanen?`)) {
                    onDelete(productToEdit.id);
                    onClose();
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-extrabold text-xs transition-colors cursor-pointer border border-red-200/60 flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4 text-red-600" /> Hapus Produk Ini
              </button>
            ) : <div />}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs transition-all cursor-pointer shadow-md shadow-blue-500/20 border-0 flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" /> 
                <span>{isPublished ? 'Simpan & Tayangkan di Depan' : 'Simpan sebagai Draft (Sembunyi)'}</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
}

export default ProductEditModal;
