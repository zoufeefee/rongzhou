import { useRef, useEffect, lazy, Suspense } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Users,
  Layers,
  Shield,
  Package,
  Zap,
  Award,
  Check,
  User,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  Radio,
  Cpu,
  Wifi,
} from 'lucide-react';
import { useI18n } from '@/i18n';

gsap.registerPlugin(ScrollTrigger);

const ParticleField = lazy(() => import('@/components/ParticleField'));

/* ===================== HERO SECTION ===================== */
function HeroSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        '.hero-badge',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-headline span',
          { opacity: 0, y: 60, rotateX: -45 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: 'back.out(1.7)',
          },
          '-=0.2'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4 },
          '-=0.2'
        );
    }, contentRef);

    return () => ctx.revert();
  }, { scope: contentRef });

  useEffect(() => {
    const handleScroll = () => {
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity =
          window.scrollY > 100 ? '0' : '1';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headlineText = t('hero.headline') as string;
  const words = headlineText.split(/\s+/);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero-product-particle.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,10,20,0.3) 0%, rgba(5,10,20,0.6) 60%, rgba(5,10,20,0.95) 100%)',
        }}
      />

      {/* Particle Field Overlay */}
      <div className="absolute inset-0 z-[2] opacity-60">
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center max-w-[800px] mx-auto px-6"
        style={{ marginTop: '5vh' }}
      >
        {/* Badge */}
        <div className="hero-badge opacity-0 mb-6">
          <span className="section-badge justify-center">
            {t('hero.badge') as string}
          </span>
        </div>

        {/* Headline */}
        <h1
          className="hero-headline text-[36px] sm:text-[48px] lg:text-[72px] font-bold leading-[1.05] tracking-[-0.02em] mb-6"
          style={{ perspective: '800px' }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="inline-block opacity-0 mx-[0.25em]"
              style={{ transformOrigin: 'center bottom' }}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p className="hero-sub opacity-0 text-base sm:text-lg text-[#8896AB] max-w-[600px] mx-auto mb-10 leading-relaxed">
          {t('hero.subheadline') as string}
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={lang === 'en' ? '#/en/products' : '#/products'}
            className="btn-primary"
          >
            {t('hero.cta.primary') as string}
            <ArrowRight size={18} />
          </a>
          <a
            href={lang === 'en' ? '#/en/contact' : '#/contact'}
            className="btn-secondary"
          >
            {t('hero.cta.secondary') as string}
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-opacity duration-300"
      >
        <div className="w-[1px] h-10 bg-[#4A5A73] relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-[#E86A33] animate-pulse"
            style={{ height: '50%', animation: 'scrollPulse 2s ease-in-out infinite' }}
          />
        </div>
        <ChevronDown size={16} className="text-[#4A5A73] animate-bounce" />
        <style>{`
          @keyframes scrollPulse {
            0%, 100% { transform: translateY(-100%); }
            50% { transform: translateY(200%); }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ===================== PRODUCT CATEGORIES ===================== */
function ProductCategoriesSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pc-header > *',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
      gsap.fromTo(
        '.pc-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pc-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const products = [
    {
      titleKey: 'products.phasedArray.title',
      descKey: 'products.phasedArray.desc',
      specsKey: 'products.phasedArray.specs',
      icon: Radio,
      href: lang === 'en' ? '#/en/products/phased-array' : '#/products/phased-array',
    },
    {
      titleKey: 'products.aiBoard.title',
      descKey: 'products.aiBoard.desc',
      specsKey: 'products.aiBoard.specs',
      icon: Cpu,
      href: lang === 'en' ? '#/en/products/ai-board' : '#/products/ai-board',
    },
    {
      titleKey: 'products.iot.title',
      descKey: 'products.iot.desc',
      specsKey: 'products.iot.specs',
      icon: Wifi,
      href: lang === 'en' ? '#/en/products/iot' : '#/products/iot',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-[144px]"
      style={{ background: '#050A14' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="pc-header text-center mb-16">
          <span className="section-badge justify-center">
            {t('products.badge') as string}
          </span>
          <h2 className="text-[32px] lg:text-[56px] font-bold text-[#E8ECF2] tracking-[-0.015em] mb-4">
            {t('products.title') as string}
          </h2>
          <p className="text-base lg:text-lg text-[#8896AB] max-w-[640px] mx-auto">
            {t('products.subtitle') as string}
          </p>
          <div className="accent-underline mx-auto" />
        </div>

        {/* Cards Grid */}
        <div className="pc-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <a
                key={product.titleKey}
                href={product.href}
                className="pc-card group relative block rounded-2xl p-8 lg:p-10 transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
                  border: '1px solid rgba(232,106,51,0.1)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = 'rgba(232,106,51,0.3)';
                  el.style.boxShadow = '0 16px 48px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = 'rgba(232,106,51,0.1)';
                  el.style.boxShadow = 'none';
                }}
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 rounded-xl mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: 'rgba(232,106,51,0.1)' }}
                >
                  <Icon size={32} className="text-[#E86A33]" />
                </div>

                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-semibold text-[#E8ECF2] mb-3">
                  {t(product.titleKey) as string}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#8896AB] leading-relaxed mb-5">
                  {t(product.descKey) as string}
                </p>

                {/* Specs */}
                <p className="font-mono text-xs text-[#E86A33] mb-5 tracking-wide">
                  {t(product.specsKey) as string}
                </p>

                {/* CTA */}
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E86A33] group-hover:gap-2.5 transition-all">
                  {t('products.cta') as string}
                  <ArrowRight size={14} />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== CORE STRENGTHS ===================== */
function CoreStrengthsSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const stats = [
    { numKey: 'strengths.stat1.number', labelKey: 'strengths.stat1.label', suffix: '' },
    { numKey: 'strengths.stat2.number', labelKey: 'strengths.stat2.label', suffix: '' },
    { numKey: 'strengths.stat3.number', labelKey: 'strengths.stat3.label', suffix: '' },
    { numKey: 'strengths.stat4.number', labelKey: 'strengths.stat4.label', suffix: '' },
    { numKey: 'strengths.stat5.number', labelKey: 'strengths.stat5.label', suffix: '' },
  ];

  const features = [
    { titleKey: 'strengths.f1.title', descKey: 'strengths.f1.desc', icon: Users },
    { titleKey: 'strengths.f2.title', descKey: 'strengths.f2.desc', icon: Layers },
    { titleKey: 'strengths.f3.title', descKey: 'strengths.f3.desc', icon: Shield },
    { titleKey: 'strengths.f4.title', descKey: 'strengths.f4.desc', icon: Package },
    { titleKey: 'strengths.f5.title', descKey: 'strengths.f5.desc', icon: Zap },
    { titleKey: 'strengths.f6.title', descKey: 'strengths.f6.desc', icon: Award },
  ];

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(
        '.cs-header > *',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.cs-header', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // Stats
      gsap.fromTo(
        '.cs-stat',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // Features
      gsap.fromTo(
        '.cs-feature',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.cs-grid', start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-[144px]"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(15,29,53,0.5) 0%, #0A1628 70%)',
      }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="cs-header text-center mb-16">
          <span className="section-badge justify-center">
            {t('strengths.badge') as string}
          </span>
          <h2 className="text-[32px] lg:text-[56px] font-bold text-[#E8ECF2] tracking-[-0.015em] mb-4">
            {t('strengths.title') as string}
          </h2>
          <p className="text-base lg:text-lg text-[#8896AB] max-w-[640px] mx-auto">
            {t('strengths.subtitle') as string}
          </p>
          <div className="accent-underline mx-auto" />
        </div>

        {/* Stats Row */}
        <div
          ref={statsRef}
          className="flex flex-wrap justify-center items-center gap-6 lg:gap-0 mb-20"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.numKey}
              className="cs-stat flex flex-col items-center px-6 lg:px-10 py-4"
            >
              <span className="text-[36px] lg:text-[56px] font-bold text-[#E86A33] font-mono leading-none">
                {t(stat.numKey) as string}
              </span>
              <span className="text-xs lg:text-sm text-[#8896AB] mt-2 text-center">
                {t(stat.labelKey) as string}
              </span>
              {i < stats.length - 1 && (
                <div
                  className="hidden lg:block absolute h-12 w-px right-0 top-1/2 -translate-y-1/2"
                  style={{ background: '#4A5A73' }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="cs-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.titleKey}
                className="cs-feature group rounded-xl p-8 transition-all duration-300"
                style={{
                  border: '1px solid rgba(136,150,171,0.15)',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(136,150,171,0.3)';
                  e.currentTarget.style.background = 'rgba(232,106,51,0.03)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(136,150,171,0.15)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <Icon size={48} className="text-[#E86A33] mb-5" />
                <h4 className="text-lg font-semibold text-[#E8ECF2] mb-2">
                  {t(feat.titleKey) as string}
                </h4>
                <p className="text-sm text-[#8896AB] leading-relaxed">
                  {t(feat.descKey) as string}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== APPLICATION SCENES ===================== */
function ApplicationsSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  const scenes = [
    {
      titleKey: 'apps.defense.title',
      tagKey: 'apps.defense.tag',
      textKey: 'apps.defense.text',
      image: '/solution-defense.jpg',
    },
    {
      titleKey: 'apps.research.title',
      tagKey: 'apps.research.tag',
      textKey: 'apps.research.text',
      image: '/solution-research.jpg',
    },
    {
      titleKey: 'apps.university.title',
      tagKey: 'apps.university.tag',
      textKey: 'apps.university.text',
      image: '/about-team.jpg',
    },
    {
      titleKey: 'apps.international.title',
      tagKey: 'apps.international.tag',
      textKey: 'apps.international.text',
      image: '/hero-product-particle.jpg',
    },
  ];

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.apps-header > *',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.apps-header', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.app-card',
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.apps-grid', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-[144px]"
      style={{ background: '#050A14' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="apps-header text-center mb-16">
          <span className="section-badge justify-center">
            {t('apps.badge') as string}
          </span>
          <h2 className="text-[32px] lg:text-[56px] font-bold text-[#E8ECF2] tracking-[-0.015em] mb-4">
            {t('apps.title') as string}
          </h2>
          <p className="text-base lg:text-lg text-[#8896AB] max-w-[640px] mx-auto">
            {t('apps.subtitle') as string}
          </p>
          <div className="accent-underline mx-auto" />
        </div>

        {/* Cards Grid */}
        <div className="apps-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {scenes.map((scene) => (
            <div
              key={scene.titleKey}
              className="app-card group relative rounded-xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4/5' }}
            >
              {/* Image */}
              <img
                src={scene.image}
                alt={t(scene.titleKey) as string}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(to top, rgba(5,10,20,0.9) 0%, rgba(5,10,20,0.4) 50%, transparent 100%)',
                }}
              />

              {/* Tag */}
              <div
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white"
                style={{ background: '#E86A33' }}
              >
                {t(scene.tagKey) as string}
              </div>

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transition-transform duration-300 group-hover:-translate-y-1">
                <h3 className="text-xl font-semibold text-white mb-1.5">
                  {t(scene.titleKey) as string}
                </h3>
                <p className="text-sm text-white/70">
                  {t(scene.textKey) as string}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== QUALITY ASSURANCE ===================== */
function QualitySection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  const guarantees = [
    t('quality.g1'),
    t('quality.g2'),
    t('quality.g3'),
    t('quality.g4'),
    t('quality.g5'),
  ];

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.quality-left > *',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.quality-left', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.quality-right',
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1, scale: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: '.quality-right', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-[144px]"
      style={{ background: '#0A1628' }}
    >
      <div className="rz-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="quality-left order-2 lg:order-1">
            <span className="section-badge">
              {t('quality.badge') as string}
            </span>
            <h2 className="text-[32px] lg:text-[48px] font-bold text-[#E8ECF2] tracking-[-0.015em] mb-5 leading-tight">
              {t('quality.title') as string}
            </h2>
            <p className="text-base text-[#8896AB] leading-relaxed mb-8">
              {t('quality.desc') as string}
            </p>

            {/* Guarantee List */}
            <ul className="flex flex-col gap-3 mb-8">
              {guarantees.map((g, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center w-5 h-5 rounded-full shrink-0"
                    style={{ background: 'rgba(232,106,51,0.2)' }}
                  >
                    <Check size={12} className="text-[#E86A33]" />
                  </span>
                  <span className="text-sm text-[#E8ECF2]">{g as string}</span>
                </li>
              ))}
            </ul>

            <a
              href={lang === 'en' ? '#/en/about' : '#/about'}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E86A33] hover:gap-2.5 transition-all"
            >
              {t('quality.cta') as string}
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Right: Image */}
          <div className="quality-right order-1 lg:order-2 relative">
            <div
              className="relative rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(232,106,51,0.15)' }}
            >
              <img
                src="/about-anechoic-chamber.jpg"
                alt="Anechoic Chamber"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Corner brackets */}
            <div
              className="absolute -top-2 -left-2 w-10 h-10"
              style={{
                borderTop: '2px solid #E86A33',
                borderLeft: '2px solid #E86A33',
              }}
            />
            <div
              className="absolute -top-2 -right-2 w-10 h-10"
              style={{
                borderTop: '2px solid #E86A33',
                borderRight: '2px solid #E86A33',
              }}
            />
            <div
              className="absolute -bottom-2 -left-2 w-10 h-10"
              style={{
                borderBottom: '2px solid #E86A33',
                borderLeft: '2px solid #E86A33',
              }}
            />
            <div
              className="absolute -bottom-2 -right-2 w-10 h-10"
              style={{
                borderBottom: '2px solid #E86A33',
                borderRight: '2px solid #E86A33',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== CTA SECTION ===================== */
function CTASection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-line',
        { scaleX: 0 },
        {
          scaleX: 1, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.cta-headline',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.cta-contact',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
      gsap.fromTo(
        '.cta-btns',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.5, delay: 0.5, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-[144px] overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)',
      }}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(232,106,51,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Hexagon mesh background (CSS pattern) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23E86A33' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="rz-container relative z-10">
        <div className="max-w-[800px] mx-auto text-center">
          {/* Decorative line */}
          <div
            className="cta-line w-20 h-[2px] mx-auto mb-8 origin-center"
            style={{ background: '#E86A33' }}
          />

          {/* Headline */}
          <h2 className="cta-headline text-[32px] lg:text-[48px] font-bold text-[#E8ECF2] tracking-[-0.015em] mb-8 leading-tight">
            {t('cta.headline') as string}
          </h2>

          {/* Contact Info */}
          <div className="cta-contact flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 mb-10">
            <div className="flex items-center gap-2 px-6 text-[#8896AB]">
              <User size={20} className="text-[#E86A33]" />
              <span className="text-sm">{t('cta.contact.name') as string}</span>
            </div>
            <div
              className="hidden sm:block w-px h-5"
              style={{ background: '#4A5A73' }}
            />
            <div className="flex items-center gap-2 px-6 text-[#8896AB]">
              <Phone size={20} className="text-[#E86A33]" />
              <span className="text-sm">{t('cta.contact.phone') as string}</span>
            </div>
            <div
              className="hidden sm:block w-px h-5"
              style={{ background: '#4A5A73' }}
            />
            <div className="flex items-center gap-2 px-6 text-[#8896AB]">
              <Mail size={20} className="text-[#E86A33]" />
              <span className="text-sm break-all">{t('cta.contact.email') as string}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="cta-btns flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={lang === 'en' ? '#/en/contact' : '#/contact'}
              className="btn-primary"
            >
              {t('cta.btn.primary') as string}
            </a>
            <button className="btn-secondary">
              {t('cta.btn.secondary') as string}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== HOME PAGE ===================== */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <ProductCategoriesSection />
      <CoreStrengthsSection />
      <ApplicationsSection />
      <QualitySection />
      <CTASection />
    </div>
  );
}
