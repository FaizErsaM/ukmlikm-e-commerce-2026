import React from 'react';
import { 
  X, Send, Upload, Package, DollarSign, Store, MapPin, 
  Phone, Tag, Camera, Info, Image as ImageIcon
} from 'lucide-react';
import { Product } from '../types';

interface ProductSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newProduct: Partial<Product>) => void;
  showToast: (msg: string) => void;
  currentUser?: any;
}

const PHOTO_SUGGESTIONS = [
  { name: 'Kopi Preanger', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop' },
  { name: 'Apparel / Kaos', url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop' },
  { name: 'Kuliner / Snack', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop' },
  { name: 'Kriya Anyaman', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop' },
  { name: 'Totebag LIKM', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop' },
  { name: 'Madu Alami', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=600&auto=format&fit=crop' }
];

export function ProductSubmissionModal({
  isOpen,
  onClose,
  onSubmit,
  showToast,
  currentUser
}: ProductSubmissionModalProps) {
  const [name, setName] = React.useState('');
  const [category, setCategory] = React.useState('agribisnis');
  const [price, setPrice] = React.useState<number | ''>('');
  const [originalPrice, setOriginalPrice] = React.useState<number | ''>('');
  const [sellerName, setSellerName] = React.useState(currentUser?.name || '');
  const [contactPhone, setContactPhone] = React.useState(currentUser?.phone || '');
  const [location, setLocation] = React.useState(currentUser?.address || 'Bandung');
  const [description, setDescription] = React.useState('');
  const [imageUrl, setImageUrl] = React.useState('');

  React.useEffect(() => {
    if (isOpen) {
      if (currentUser?.name && !sellerName) setSellerName(currentUser.name);
      if (currentUser?.phone && !contactPhone) setContactPhone(currentUser.phone);
      if (currentUser?.address && (!location || location === 'Bandung')) setLocation(currentUser.address);
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      showToast('Ukuran foto terlalu besar. Maksimal 2.5MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setImageUrl(e.target.result as string);
        showToast('Foto produk berhasil diunggah!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Nama produk wirausaha wajib diisi.');
      return;
    }
    if (!price || Number(price) <= 0) {
      showToast('Harga produk harus diisi dengan benar.');
      return;
    }
    if (!sellerName.trim()) {
      showToast('Nama pemilik usaha / mahasiswa binaan wajib diisi.');
      return;
    }

    onSubmit({
      name: name.trim(),
      category,
      price: Number(price),
      originalPrice: originalPrice !== '' && Number(originalPrice) > Number(price) ? Number(originalPrice) : null,
      sellerName: sellerName.trim(),
      contactPhone: contactPhone.trim() || '6285163657003',
      location: location.trim() || 'Bandung',
      description: description.trim() || 'Produk wirausaha mahasiswa binaan LIKM UIN SGD Bandung.',
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
      rating: 5.0,
      reviewsCount: 1,
      badge: 'new',
      isPublished: false,
      status: 'pending',
      submissionDate: new Date().toISOString()
    });

    setName('');
    setPrice('');
    setOriginalPrice('');
    setDescription('');
    setImageUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl my-8 font-sans animate-in fade-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 bg-gradient-to-r from-blue-700 to-indigo-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-black text-base text-white">
                Ajukan Produk Mitra Mahasiswa ke Website
              </h3>
              <p className="text-[11px] text-blue-100">
                Lembaga Inkubasi Kewirausahaan Mahasiswa (LIKM) UIN SGD Bandung
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors border-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-blue-50/80 border-b border-blue-100 px-6 py-3 flex items-start gap-2.5 text-xs text-blue-900">
          <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Proses Kurasi Admin: </span>
            <span>Produk yang Anda ajukan akan diverifikasi harga dan fotonya oleh Pengurus Admin LIKM sebelum ditayangkan secara publik di etalase website.</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                <Package className="w-3.5 h-3.5 text-blue-600" /> Nama Produk Usaha *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Keripik Tempe Aneka Rasa"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-blue-600" /> Kategori Sektor Usaha *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50 cursor-pointer"
              >
                <option value="agribisnis">Agribisnis &amp; Olahan Makanan</option>
                <option value="kuliner">Kuliner Nusantara</option>
                <option value="kerajinan">Kriya &amp; Kerajinan Anyaman</option>
                <option value="fashion">Fashion &amp; Tekstil Muslim</option>
                <option value="kecantikan">Kecantikan &amp; Herbal</option>
                <option value="edukasi">Jasa, Digital &amp; Edukasi</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-700 tracking-wider flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-blue-600" /> Harga Jual Produk (Rp) *
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="Contoh: 25000"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-black text-slate-900 outline-none focus:border-blue-500 bg-slate-50/50"
                required
              />
              {price !== '' && (
                <span className="text-[10px] font-bold text-emerald-600 block">
                  Harga Bayar: Rp {Number(price).toLocaleString('id-ID')}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-amber-500" /> Harga Sebelum Diskon (Rp)
                </label>
                <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                  Opsional
                </span>
              </div>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="Kosongkan jika harga biasa tanpa diskon"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 outline-none focus:border-blue-500 bg-slate-50/50"
              />
              <p className="text-[10px] text-slate-400 font-medium">
                {originalPrice !== '' && Number(originalPrice) > Number(price || 0) ? (
                  <span className="text-rose-600 font-bold">
                    Diskon aktif: {Math.round(((Number(originalPrice) - Number(price || 0)) / Number(originalPrice)) * 100)}% (Hemat Rp {(Number(originalPrice) - Number(price || 0)).toLocaleString('id-ID')})
                  </span>
                ) : (
                  'Isi kolom ini hanya jika ada harga coret promo.'
                )}
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 space-y-3">
            <label className="text-[11px] font-black text-slate-700 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-blue-600" />
              Foto Produk Usaha (Wajib / Dianjurkan)
            </label>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-28 h-28 rounded-xl bg-slate-200 border border-slate-300 overflow-hidden shrink-0 flex items-center justify-center">
                {imageUrl ? (
                  <img 
                    src={imageUrl} 
                    alt="Preview" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer" 
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-400" />
                )}
              </div>

              <div className="flex-1 space-y-2 w-full">
                <label className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer transition-all border-0 shadow-xs">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{imageUrl ? 'Ganti Foto' : '+ Upload Foto dari Galeri'}</span>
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
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 block">Atau pilih template visual:</span>
                  <div className="flex flex-wrap gap-1">
                    {PHOTO_SUGGESTIONS.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImageUrl(s.url)}
                        className="px-2 py-1 rounded-md bg-white border border-slate-200 text-[10px] font-bold text-slate-700 hover:border-blue-500 cursor-pointer"
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                <Store className="w-3.5 h-3.5 text-blue-600" /> Nama Usaha / Pemilik *
              </label>
              <input
                type="text"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="Nama Anda / Brand Usaha"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-blue-600" /> WhatsApp Pemesanan *
              </label>
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="081234567890"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-600" /> Lokasi / Fakultas *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Fakultas Sains / Bandung"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-extrabold text-slate-500 tracking-wider">
              Deskripsi Produk, Rasa, Bahan &amp; Keunggulan *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Ceritakan detail produk Anda, bahan yang digunakan, sertifikasi halal/PIRT jika ada..."
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-normal text-slate-800 outline-none focus:border-blue-500 bg-slate-50/50 resize-y"
              required
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs transition-all cursor-pointer shadow-md shadow-blue-500/20 border-0 flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Ajukan Produk untuk Dikurasi Admin
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default ProductSubmissionModal;
