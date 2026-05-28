import { Phone, Mail, MapPin, ChevronUp } from 'lucide-react';
import { useI18n } from '@/i18n';

export default function Footer() {
  const { t, lang } = useI18n();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const productLinks = [
    { label: t('footer.link.phasedArray'), href: lang === 'en' ? '#/en/products/phased-array' : '#/products/phased-array' },
    { label: t('footer.link.aiBoard'), href: lang === 'en' ? '#/en/products/ai-board' : '#/products/ai-board' },
    { label: t('footer.link.iot'), href: lang === 'en' ? '#/en/products/iot' : '#/products/iot' },
  ];

  const quickLinks = [
    { label: t('footer.link.about'), href: lang === 'en' ? '#/en/about' : '#/about' },
    { label: t('footer.link.solutions'), href: lang === 'en' ? '#/en/solutions' : '#/solutions' },
    { label: t('footer.link.contact'), href: lang === 'en' ? '#/en/contact' : '#/contact' },
  ];

  return (
    <footer
      className="relative"
      style={{
        background: '#0A1628',
        borderTop: '1px solid rgba(232,106,51,0.2)',
      }}
    >
      <div className="rz-container py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Logo + Slogan */}
          <div className="flex flex-col">
            <img
              src="/LOGO-竖.png"
              alt="Rongzhou Technology"
              className="h-[80px] w-auto object-contain self-start mb-4"
            />
            <p className="text-sm text-[#8896AB] leading-relaxed max-w-[260px]">
              {t('footer.slogan') as string}
            </p>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className="text-[15px] font-semibold text-[#E8ECF2] mb-5">
              {t('footer.products') as string}
            </h4>
            <ul className="flex flex-col gap-3">
              {productLinks.map((link) => (
                <li key={link.label as string}>
                  <a
                    href={link.href}
                    className="text-sm text-[#8896AB] hover:text-[#E86A33] transition-colors duration-300"
                  >
                    {link.label as string}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-[15px] font-semibold text-[#E8ECF2] mb-5">
              {t('footer.quickLinks') as string}
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label as string}>
                  <a
                    href={link.href}
                    className="text-sm text-[#8896AB] hover:text-[#E86A33] transition-colors duration-300"
                  >
                    {link.label as string}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-[15px] font-semibold text-[#E8ECF2] mb-5">
              {t('footer.contact') as string}
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 text-sm text-[#8896AB]">
                <span className="w-5 flex justify-center">
                  <span className="w-4 h-4 rounded-full bg-[#E86A33]/20 flex items-center justify-center text-[10px] text-[#E86A33] font-bold">邹</span>
                </span>
                <span>{t('footer.contact.name') as string}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-[#8896AB]">
                <Phone size={14} className="text-[#E86A33] shrink-0" />
                <span>{t('footer.contact.phone') as string}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-[#8896AB]">
                <Mail size={14} className="text-[#E86A33] shrink-0" />
                <span className="break-all">{t('footer.contact.email') as string}</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#8896AB]">
                <MapPin size={14} className="text-[#E86A33] shrink-0 mt-0.5" />
                <span>{t('footer.contact.address') as string}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t py-6"
        style={{ borderColor: 'rgba(232,106,51,0.1)' }}
      >
        <div className="rz-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#4A5A73] text-center sm:text-left">
            {t('footer.copyright') as string}
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#4A5A73] hover:text-[#E86A33] transition-colors duration-300"
          >
            {t('footer.backToTop') as string}
            <ChevronUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
