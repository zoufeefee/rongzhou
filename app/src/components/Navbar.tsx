import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n } from '@/i18n';

const navLinks = [
  { key: 'nav.home', href: '#/' },
  { key: 'nav.products', href: '#/products' },
  { key: 'nav.solutions', href: '#/solutions' },
  { key: 'nav.about', href: '#/about' },
  { key: 'nav.contact', href: '#/contact' },
];

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLangToggle = () => {
    const newLang = lang === 'zh' ? 'en' : 'zh';
    setLang(newLang);
    const currentPath = window.location.hash;
    if (newLang === 'en') {
      if (!currentPath.startsWith('#/en')) {
        window.location.hash = currentPath.replace('#/', '#/en/');
      }
    } else {
      if (currentPath.startsWith('#/en')) {
        window.location.hash = currentPath.replace('#/en/', '#/');
      }
    }
  };

  const getLocalizedHref = (href: string) => {
    if (lang === 'en') {
      if (href === '#/') return '#/en';
      return href.replace('#/', '#/en/');
    }
    return href;
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center"
        style={{
          background: 'rgba(5,10,20,0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(232,106,51,0.15)',
          boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <div className="rz-container w-full flex items-center justify-between">
          {/* Logo */}
          <a href={lang === 'en' ? '#/en' : '#/'} className="flex items-center shrink-0">
            <img
              src="/LOGO-横.png"
              alt="Rongzhou Technology"
              className="h-[40px] w-auto"
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={getLocalizedHref(link.href)}
                className="relative text-[15px] font-medium text-[#8896AB] hover:text-[#E86A33] transition-colors duration-300 group"
              >
                {t(link.key) as string}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#E86A33] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right: Language Toggle + Hamburger */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={handleLangToggle}
              className="flex items-center rounded-[20px] overflow-hidden"
              style={{
                background: '#162544',
                width: 80,
                height: 36,
              }}
              aria-label="Toggle language"
            >
              <span
                className="flex-1 h-full flex items-center justify-center text-[13px] font-medium transition-all duration-250 cursor-pointer"
                style={{
                  background: lang === 'zh' ? '#E86A33' : 'transparent',
                  color: lang === 'zh' ? '#fff' : '#8896AB',
                  borderRadius: 20,
                }}
                onClick={(e) => { e.stopPropagation(); if (lang !== 'zh') handleLangToggle(); }}
              >
                CN
              </span>
              <span
                className="flex-1 h-full flex items-center justify-center text-[13px] font-medium transition-all duration-250 cursor-pointer"
                style={{
                  background: lang === 'en' ? '#E86A33' : 'transparent',
                  color: lang === 'en' ? '#fff' : '#8896AB',
                  borderRadius: 20,
                }}
                onClick={(e) => { e.stopPropagation(); if (lang !== 'en') handleLangToggle(); }}
              >
                EN
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden text-[#E8ECF2] p-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col"
          style={{ background: '#050A14' }}
        >
          <div className="flex items-center justify-between h-[72px] px-6">
            <img
              src="/LOGO-横.png"
              alt="Rongzhou Technology"
              className="h-[36px] w-auto"
            />
            <button
              className="text-[#E8ECF2] p-2"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.key}
                href={getLocalizedHref(link.href)}
                onClick={() => setMobileOpen(false)}
                className="text-[28px] font-semibold text-[#E8ECF2] hover:text-[#E86A33] transition-colors duration-300"
                style={{
                  animation: `fadeInUp 0.4s ease ${i * 0.08}s both`,
                }}
              >
                {t(link.key) as string}
              </a>
            ))}

            {/* Mobile Language Toggle */}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => { setLang('zh'); setMobileOpen(false); }}
                className="px-6 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  background: lang === 'zh' ? '#E86A33' : '#162544',
                  color: lang === 'zh' ? '#fff' : '#8896AB',
                }}
              >
                中文
              </button>
              <button
                onClick={() => { setLang('en'); setMobileOpen(false); }}
                className="px-6 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  background: lang === 'en' ? '#E86A33' : '#162544',
                  color: lang === 'en' ? '#fff' : '#8896AB',
                }}
              >
                English
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
