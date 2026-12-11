import React from 'react';
import { Star, MapPin, Tag, MessageCircle, Package, Palette, Utensils, Sparkles, Shirt, Edit3, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { openWhatsAppProductOrder } from '../whatsapp';

interface ProductCardProps {
  key?: any;
  product: Product;
  onViewDetails: (p: Product) => void;
  isAdmin?: boolean;
  onEditProduct?: (p: Product) => void;
  onDeleteProduct?: (id: number) => void;
}

export function ProductCard({
  product,
  onViewDetails,
  isAdmin,
  onEditProduct,
  onDeleteProduct
}: ProductCardProps): any {
  const rupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'kuliner':
        return <Utensils className="w-10 h-10 text-blue-600" />;
      case 'fashion':
        return <Shirt className="w-10 h-10 text-blue-600" />;
      case 'kerajinan':
        return <Palette className="w-10 h-10 text-blue-600" />;
      case 'kecantikan':
        return <Sparkles className="w-10 h-10 text-blue-600" />;
      default:
        return <Package className="w-10 h-10 text-blue-600" />;
    }
  };

  const isDiscounted = Boolean(product.originalPrice && product.originalPrice > product.price);
  const discountPercent = isDiscounted && product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;
  const amountSaved = isDiscounted && product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <motion.div 
      layoutId={`product-card-${product.id}`}
      whileHover={{ y: -6, scale: 1.015, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.985 }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
    >
      {/* Visual Image Banner / Vector Card */}
      <div 
        onClick={() => onViewDetails(product)}
        className="w-full h-48 bg-slate-100 flex items-center justify-center select-none relative overflow-hidden cursor-pointer group"
      >
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50/60 flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              {getCategoryIcon(product.category)}
            </div>
            <span className="text-[10px] font-extrabold uppercase text-blue-600 tracking-wider bg-blue-50/80 px-2.5 py-0.5 rounded-full border border-blue-100/50">
              {product.sellerName}
            </span>
          </div>
        )}

        {/* Pengurus Direct Controls overlay */}
        {isAdmin && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onEditProduct) onEditProduct(product);
              }}
              className="p-2 rounded-xl bg-slate-900/90 hover:bg-blue-600 text-white shadow-md transition-colors cursor-pointer border border-white/20"
              title="Edit produk ini (Pengurus)"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Hapus produk "${product.name}" dari store?`)) {
                  if (onDeleteProduct) onDeleteProduct(product.id);
                }
              }}
              className="p-2 rounded-xl bg-slate-900/90 hover:bg-rose-600 text-white shadow-md transition-colors cursor-pointer border border-white/20"
              title="Hapus produk ini (Pengurus)"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Badge labels & Discount percentage tag on Image */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start z-10">
          {isDiscounted && (
            <span className="bg-rose-600 text-white font-black text-[10px] px-2.5 py-1 rounded-lg shadow-md border border-rose-400/40 flex items-center gap-1 uppercase tracking-wider animate-pulse">
              <Tag className="w-3 h-3 fill-current" /> DISKON {discountPercent}%
            </span>
          )}
          {product.badge && !isDiscounted && (
            <span className={`px-3 py-1 rounded-md text-[10px] font-extrabold tracking-wide uppercase shadow-sm ${
              product.badge === 'new' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
              product.badge === 'sale' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
              'bg-rose-100 text-rose-700 border border-rose-200'
            }`}>
              {product.badge === 'new' ? 'Baru' : product.badge === 'sale' ? 'Diskon' : 'Populer'}
            </span>
          )}
        </div>

        {/* Home of local artisan label */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 text-[10px] font-medium text-slate-700 max-w-max shadow-2xs border border-slate-200/50">
          <MapPin className="w-3 h-3 text-red-500 flex-shrink-0" />
          <span className="truncate">{product.location}</span>
        </div>
      </div>

      {/* Info context area */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category flag */}
          <div className="flex items-center gap-1 mb-1">
            <Tag className="w-3 h-3 text-blue-500" />
            <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
              {product.category === 'kuliner' ? 'Kuliner Nusantara' :
               product.category === 'fashion' ? 'Fashion & Merchandise' :
               product.category === 'kerajinan' ? 'Kerajinan Tangan' :
               product.category === 'kecantikan' ? 'Kecantikan & Herbal' : 'Dekorasi & Living'}
            </span>
          </div>

          {/* Title click */}
          <h3 
            onClick={() => onViewDetails(product)}
            className="font-sans font-bold text-slate-900 text-[15px] group-hover:text-blue-600 transition-colors line-clamp-2 cursor-pointer leading-tight mb-2 font-display tracking-tight"
          >
            {product.name}
          </h3>

          {/* Tiny seller description */}
          <p className="text-[11px] text-slate-500 font-medium mb-3">
            Oleh: <span className="text-slate-700 font-semibold">{product.sellerName}</span>
          </p>

          {/* Star review ratings */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200'
                  }`} 
                />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-800">{product.rating}</span>
            <span className="text-[10px] text-slate-400 font-medium">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Pricing tag footer & WhatsApp order button */}
        <div className="border-t border-slate-100 pt-3 flex flex-col gap-2.5">
          {/* Distinct Discount Price Box vs Normal Price Box */}
          {isDiscounted ? (
            <div className="bg-gradient-to-br from-rose-50/90 to-amber-50/60 border border-rose-200/80 rounded-xl p-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-rose-700 bg-rose-100/90 border border-rose-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Tag className="w-2.5 h-2.5 fill-current" /> Diskon {discountPercent}%
                </span>
                <span className="text-[10px] font-bold text-rose-600 bg-white/80 px-1.5 py-0.5 rounded border border-rose-100">
                  Hemat {rupiah(amountSaved)}
                </span>
              </div>
              
              <div className="flex items-end justify-between pt-0.5">
                <div>
                  <span className="block text-[9px] uppercase font-bold text-slate-400 tracking-wider">Sebelum:</span>
                  <span className="text-xs text-slate-400 font-semibold line-through">
                    {rupiah(product.originalPrice!)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[9px] uppercase font-black text-rose-600 tracking-wider">Sesudah (Diskon):</span>
                  <span className="font-display font-black text-rose-600 text-lg">
                    {rupiah(product.price)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between pb-1">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-medium">Harga Resmi:</span>
                <span className="font-display font-extrabold text-slate-900 text-base md:text-lg">
                  {rupiah(product.price)}
                </span>
              </div>
            </div>
          )}

          {/* Direct WhatsApp Order Action */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              openWhatsAppProductOrder(product.name, product.price, product.sellerName, undefined, product.contactPhone);
            }}
            className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-600/15 transition-all border-0"
            title="Pesan langsung via WhatsApp Admin LIKM"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Pesan Langsung via WhatsApp</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;
