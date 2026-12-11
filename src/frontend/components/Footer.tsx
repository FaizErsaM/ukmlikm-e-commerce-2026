import React from 'react';
import { Facebook, Instagram, Twitter, Heart, MapPin, Settings } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onShowToast: (msg: string) => void;
  onAdminLoginClick?: () => void;
}

export function Footer({ onShowToast, onAdminLoginClick }: FooterProps) {
  return (
    <footer className="bg-[#0a0f1d] text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-5">
          <div className="flex items-center gap-2 sm:gap-3">
            <Logo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
            <span className="font-display font-black text-xl tracking-tight text-white">
              UKM<span className="text-blue-500">LIKM</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
            Lembaga Inkubasi Kewirausahaan Mahasiswa (UKM LIKM) UIN Sunan Gunung Djati Bandung adalah inkubator resmi program bisnis &amp; kemandirian kreatif mahasiswa.
          </p>
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-3">
              <a href="https://facebook.com/ukmlikm_uinsgd" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-slate-400 hover:text-white transition-colors" title="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/ukmlikm_uinsgd" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center text-slate-400 hover:text-white transition-colors" title="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://twitter.com/ukmlikm_uinsgd" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center text-slate-400 hover:text-white transition-colors" title="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <a 
              href="https://linktr.ee/ukmlikm" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3.5 py-1.5 rounded-full hover:bg-emerald-900/60 hover:text-white transition-all w-fit"
            >
              Linktree Resmi LIKM
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Mitra Bisnis LIKM</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0 m-0">
            <li><a href="#about" className="hover:text-blue-400 transition-colors">Tentang Inkubasi Bisnis LIKM</a></li>
            <li><a href="#features" className="hover:text-blue-400 transition-colors">Pendampingan dan Mentoring Usaha</a></li>
            <li><a href="#features" className="hover:text-blue-400 transition-colors">Kurasi Produk dan Merek</a></li>
            <li><a href="#features" className="hover:text-blue-400 transition-colors">Legalitas dan Pengembangan Bisnis</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition-colors">Ajukan Diri sebagai Mitra</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Bantuan Pembeli &amp; Mitra</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0 m-0">
            <li><a href="#about" className="hover:text-blue-400 transition-colors">Konsultasi Bisnis dengan LIKM</a></li>
            <li><a href="#products" className="hover:text-blue-400 transition-colors">Cara Memesan Produk Mitra</a></li>
            <li><a href="#features" className="hover:text-blue-400 transition-colors">Informasi Pembayaran dan Pengiriman</a></li>
            <li><a href="#products" className="hover:text-blue-400 transition-colors">Bantuan Produk dan Pesanan</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition-colors">Hubungi Pengurus LIKM</a></li>
          </ul>
        </div>
      </div>

      <div className="bg-[#050811] py-6 text-xs text-slate-500 text-center border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" /> supporting Indonesian local products and cooperatives.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-red-500" />
              Indonesia
            </span>
            <span>
              &copy; {new Date().getFullYear()} UKMLIKM. Hak cipta dilindungi undang-undang.
              {onAdminLoginClick && (
                <button 
                  onClick={onAdminLoginClick} 
                  className="ml-3 text-[10px] font-bold text-slate-400 hover:text-blue-400 bg-slate-900 border border-slate-800 hover:border-blue-500/50 px-2.5 py-1 rounded-md transition-all cursor-pointer inline-flex items-center gap-1.5"
                  title="Akses Konsol Pengelola Administrator"
                >
                  <Settings className="w-3 h-3 text-slate-400" />
                  <span>Portal Admin</span>
                </button>
              )}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
