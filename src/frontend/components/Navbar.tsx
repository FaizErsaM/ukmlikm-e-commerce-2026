import React from 'react';
import { LogOut, User, Menu, X, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  isAdmin: boolean;
  onLoginClick: () => void;
  onLogout: () => void;
  onOpenDashboard?: () => void;
  onCloseDashboard?: () => void;
}

export function Navbar({ 
  isAdmin, 
  onLoginClick, 
  onLogout, 
  onOpenDashboard,
  onCloseDashboard
}: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'profile-yayasan', 'proker-likm', 'products', 'event-yayasan', 'feedback-section'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Beranda' },
    { id: 'profile-yayasan', label: 'Profil LIKM' },
    { id: 'proker-likm', label: 'Proker' },
    { id: 'products', label: 'Store Produk' },
    { id: 'event-yayasan', label: 'Event' },
    { id: 'feedback-section', label: 'Aspirasi' }
  ];

  const handleNavigate = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (onCloseDashboard) {
      onCloseDashboard();
    }

    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', `#${targetId}`);
      setActiveSection(targetId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-2 sm:top-[18px] left-1/2 -translate-x-1/2 w-[calc(100%-16px)] sm:w-[calc(100%-32px)] max-w-7xl z-50">
      <nav
        id="navbar"
        className={`bg-white/95 backdrop-blur-md rounded-[60px] px-4 sm:px-6 md:px-8 h-[58px] sm:h-[64px] flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'shadow-xl border border-slate-200/80 bg-white/98' : 'shadow-lg border border-slate-100'
        }`}
      >
        <a 
          href="#home" 
          onClick={(e) => handleNavigate(e, 'home')}
          className="flex items-center gap-2 sm:gap-3 decoration-transparent group shrink-0"
        >
          <Logo className="w-9 h-9 sm:w-10 sm:h-10 group-hover:scale-105 transition-transform shrink-0" />
          <span className="font-display font-black text-xl tracking-tight text-slate-900">
            UKM<span className="text-blue-600">LIKM</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavigate(e, link.id)}
                aria-current={activeSection === link.id ? 'page' : undefined}
                className={`relative px-3 py-1.5 rounded-full border text-xs xl:text-sm font-bold transition-all duration-200 cursor-pointer decoration-transparent focus-visible:outline-none ${
                  activeSection === link.id
                    ? 'text-blue-700 font-extrabold bg-blue-50 border-blue-100 shadow-sm shadow-blue-100/70'
                    : 'text-slate-600 border-transparent hover:text-blue-600 hover:bg-slate-50 hover:border-slate-100 active:scale-95'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {isAdmin ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={onOpenDashboard}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 border-0 text-white text-xs font-bold shadow-md shadow-emerald-500/20 rounded-full px-3 sm:px-4 py-1.5 cursor-pointer transition-all active:scale-95 duration-200 shrink-0"
                title="Buka Control Center Dashboard"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="text-[10px] sm:text-xs font-bold tracking-tight hidden sm:inline">Dashboard Pengurus</span>
                <span className="text-[10px] font-bold tracking-tight sm:hidden">Pengurus</span>
              </button>

              <button
                onClick={onLogout}
                className="p-1.5 text-slate-400 hover:text-red-500 rounded-full hover:bg-slate-100 cursor-pointer border-0 flex items-center justify-center transition-colors"
                title="Logout Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] sm:text-xs font-black rounded-full px-3 sm:px-3.5 py-1.5 cursor-pointer transition-all active:scale-95 duration-200 shrink-0 border border-slate-200/80"
              title="Login khusus Admin / Pengurus UKM LIKM"
            >
              <User className="w-3.5 h-3.5 text-slate-600" />
              <span>Login Admin</span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-full transition-colors border-0 cursor-pointer shrink-0"
            title="Toggle Menu Navigasi"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 bg-white/98 backdrop-blur-xl rounded-3xl p-5 border border-slate-200 shadow-2xl animate-fade-in space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavigate(e, link.id)}
                aria-current={activeSection === link.id ? 'page' : undefined}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all duration-200 text-center border cursor-pointer focus-visible:outline-none ${
                  activeSection === link.id
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25'
                    : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:border-blue-200 active:scale-95'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span className="flex items-center gap-1 text-blue-600 font-extrabold">
              <Sparkles className="w-3.5 h-3.5" /> Navigation Ready
            </span>
            <span>UKM LIKM UIN Bandung</span>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
