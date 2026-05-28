import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Shield, FlaskConical, GraduationCap, Globe,
  AlertTriangle, CheckCircle2,
  Phone, Mail, User, FileDown
} from 'lucide-react';
import { useI18n } from '@/i18n';

gsap.registerPlugin(ScrollTrigger);

const accentColor = '#E86A33';
const warningColor = '#D4A017';

interface SolutionSectionProps {
  id: string;
  bgImage: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  painTitle: string;
  solutionTitle: string;
  pains: string[];
  solutions: string[];
  productTitle: string;
  products: { name: string; subtitle: string; spec: string }[];
  stats: { value: string; label: string }[];
  bgClass: string;
}

function SolutionSection({
  id, bgImage, badge, title, subtitle, summary,
  painTitle, solutionTitle, pains, solutions,
  productTitle, products, stats, bgClass,
}: SolutionSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    /* Hero band */
    gsap.from(`#${id} .sol-hero-content`, {
      scrollTrigger: { trigger: `#${id} .sol-hero-band`, start: 'top 75%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
    });

    /* Pain & solution items */
    gsap.from(`#${id} .sol-pain-item`, {
      scrollTrigger: { trigger: `#${id} .sol-pain-col`, start: 'top 80%', toggleActions: 'play none none none' },
      x: -30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    });
    gsap.from(`#${id} .sol-sol-item`, {
      scrollTrigger: { trigger: `#${id} .sol-sol-col`, start: 'top 80%', toggleActions: 'play none none none' },
      x: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    });

    /* Product cards */
    gsap.from(`#${id} .sol-prod-card`, {
      scrollTrigger: { trigger: `#${id} .sol-products`, start: 'top 80%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
    });

    /* Stats */
    gsap.from(`#${id} .sol-stat`, {
      scrollTrigger: { trigger: `#${id} .sol-stats`, start: 'top 85%', toggleActions: 'play none none none' },
      y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    });
  }, { scope: sectionRef });

  return (
    <div id={id} ref={sectionRef} className={bgClass} style={{ padding: '96px 0' }}>
      <div className="rz-container">
        {/* Hero Band */}
        <div
          className="sol-hero-band relative rounded-xl overflow-hidden mb-12"
          style={{ height: 320 }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(5,10,20,0.92) 0%, rgba(5,10,20,0.5) 60%, transparent 100%)' }}
          />
          <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-12 max-w-xl">
            <div className="sol-hero-content inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 self-start" style={{ background: 'rgba(232,106,51,0.15)', border: '1px solid rgba(232,106,51,0.3)' }}>
              <span className="text-xs font-medium tracking-wider" style={{ color: accentColor }}>{badge}</span>
            </div>
            <h3 className="sol-hero-content text-2xl md:text-3xl font-bold mb-2" style={{ color: '#E8ECF2' }}>{title}</h3>
            <p className="sol-hero-content text-sm mb-1" style={{ color: '#4A5A73' }}>{subtitle}</p>
            <p className="sol-hero-content text-sm md:text-base" style={{ color: '#8896AB' }}>{summary}</p>
          </div>
        </div>

        {/* Pain Points & Solutions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Pain Points */}
          <div className="sol-pain-col">
            <div className="flex items-center gap-2 mb-5">
              <AlertTriangle size={18} color={warningColor} />
              <h4 className="text-base font-semibold" style={{ color: '#E8ECF2' }}>{painTitle}</h4>
            </div>
            <div className="flex flex-col gap-3">
              {pains.map((pain, i) => (
                <div
                  key={i}
                  className="sol-pain-item flex items-start gap-3 p-4 rounded-lg"
                  style={{ borderLeft: `2px solid ${warningColor}`, background: 'rgba(212,160,23,0.05)' }}
                >
                  <span className="text-xs font-bold shrink-0 mt-0.5" style={{ color: warningColor }}>0{i + 1}</span>
                  <span className="text-sm" style={{ color: '#8896AB', lineHeight: 1.6 }}>{pain}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div className="sol-sol-col">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 size={18} color={accentColor} />
              <h4 className="text-base font-semibold" style={{ color: '#E8ECF2' }}>{solutionTitle}</h4>
            </div>
            <div className="flex flex-col gap-3">
              {solutions.map((sol, i) => (
                <div
                  key={i}
                  className="sol-sol-item flex items-start gap-3 p-4 rounded-lg"
                  style={{ borderLeft: `2px solid ${accentColor}`, background: 'rgba(232,106,51,0.05)' }}
                >
                  <span className="text-xs font-bold shrink-0 mt-0.5" style={{ color: accentColor }}>0{i + 1}</span>
                  <span className="text-sm" style={{ color: '#8896AB', lineHeight: 1.6 }}>{sol}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        <div className="sol-products mb-10">
          <h4 className="text-base font-semibold mb-5" style={{ color: '#E8ECF2' }}>{productTitle}</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((prod, i) => (
              <div
                key={i}
                className="sol-prod-card flex items-center gap-4 p-4 rounded-lg transition-all duration-300"
                style={{ border: '1px solid rgba(232,106,51,0.1)', background: 'rgba(15,29,53,0.6)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(232,106,51,0.3)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(232,106,51,0.1)'; }}
              >
                <div className="w-12 h-12 rounded-lg shrink-0 flex items-center justify-center" style={{ background: 'rgba(232,106,51,0.1)' }}>
                  <Shield size={20} color={accentColor} />
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#E8ECF2' }}>{prod.name}</div>
                  <div className="text-xs" style={{ color: '#4A5A73' }}>{prod.subtitle}</div>
                  <div className="text-xs mt-1" style={{ color: '#8896AB' }}>{prod.spec}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="sol-stats flex flex-wrap gap-8 justify-center">
          {stats.map((stat, i) => (
            <div key={i} className="sol-stat text-center px-6 py-4 rounded-lg" style={{ background: 'rgba(15,29,53,0.6)' }}>
              <div className="text-2xl font-bold" style={{ color: accentColor, fontFamily: 'JetBrains Mono, monospace' }}>
                {stat.value}
              </div>
              <div className="text-xs mt-1" style={{ color: '#8896AB' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Solutions() {
  const { lang, t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    /* Hero animations */
    gsap.from('.sol-hero-el', {
      y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: 'power4.out',
    });

    /* CTA animations */
    gsap.from('.sol-cta-el', {
      scrollTrigger: { trigger: '#solutions-cta', start: 'top 80%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
    });
  }, { scope: containerRef });

  const pills = [
    { icon: <Shield size={16} />, label: lang === 'zh' ? (t('solutions.hero.pill1') as string) : (t('solutions.hero.pill1En') as string) },
    { icon: <FlaskConical size={16} />, label: lang === 'zh' ? (t('solutions.hero.pill2') as string) : (t('solutions.hero.pill2En') as string) },
    { icon: <GraduationCap size={16} />, label: lang === 'zh' ? (t('solutions.hero.pill3') as string) : (t('solutions.hero.pill3En') as string) },
    { icon: <Globe size={16} />, label: lang === 'zh' ? (t('solutions.hero.pill4') as string) : (t('solutions.hero.pill4En') as string) },
  ];

  const sectionData: SolutionSectionProps[] = [
    {
      id: 'sol-defense',
      bgImage: '/solution-defense.jpg',
      badge: t('solutions.defense.badge') as string,
      title: lang === 'zh' ? (t('solutions.defense.title') as string) : (t('solutions.defense.subtitle') as string),
      subtitle: lang === 'zh' ? (t('solutions.defense.subtitle') as string) : (t('solutions.defense.title') as string),
      summary: lang === 'zh' ? (t('solutions.defense.summary') as string) : (t('solutions.defense.summaryEn') as string),
      painTitle: lang === 'zh' ? (t('solutions.defense.painTitle') as string) : (t('solutions.defense.painTitleEn') as string),
      solutionTitle: lang === 'zh' ? (t('solutions.defense.solutionTitle') as string) : (t('solutions.defense.solutionTitleEn') as string),
      pains: [
        t('solutions.defense.pain1') as string,
        t('solutions.defense.pain2') as string,
        t('solutions.defense.pain3') as string,
        t('solutions.defense.pain4') as string,
      ],
      solutions: [
        t('solutions.defense.sol1') as string,
        t('solutions.defense.sol2') as string,
        t('solutions.defense.sol3') as string,
        t('solutions.defense.sol4') as string,
      ],
      productTitle: lang === 'zh' ? (t('solutions.defense.productTitle') as string) : (t('solutions.defense.productTitleEn') as string),
      products: [
        {
          name: lang === 'zh' ? (t('solutions.defense.prod1') as string) : (t('solutions.defense.prod1En') as string),
          subtitle: lang === 'en' ? (t('solutions.defense.prod1') as string) : (t('solutions.defense.prod1En') as string),
          spec: t('solutions.defense.prod1.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.defense.prod2') as string) : (t('solutions.defense.prod2En') as string),
          subtitle: lang === 'en' ? (t('solutions.defense.prod2') as string) : (t('solutions.defense.prod2En') as string),
          spec: t('solutions.defense.prod2.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.defense.prod3') as string) : (t('solutions.defense.prod3En') as string),
          subtitle: lang === 'en' ? (t('solutions.defense.prod3') as string) : (t('solutions.defense.prod3En') as string),
          spec: t('solutions.defense.prod3.spec') as string,
        },
      ],
      stats: [
        { value: t('solutions.defense.stat1.value') as string, label: lang === 'zh' ? (t('solutions.defense.stat1.label') as string) : (t('solutions.defense.stat1.labelEn') as string) },
        { value: t('solutions.defense.stat2.value') as string, label: lang === 'zh' ? (t('solutions.defense.stat2.label') as string) : (t('solutions.defense.stat2.labelEn') as string) },
        { value: t('solutions.defense.stat3.value') as string, label: lang === 'zh' ? (t('solutions.defense.stat3.label') as string) : (t('solutions.defense.stat3.labelEn') as string) },
      ],
      bgClass: 'bg-primary',
    },
    {
      id: 'sol-research',
      bgImage: '/solution-research.jpg',
      badge: t('solutions.research.badge') as string,
      title: lang === 'zh' ? (t('solutions.research.title') as string) : (t('solutions.research.subtitle') as string),
      subtitle: lang === 'zh' ? (t('solutions.research.subtitle') as string) : (t('solutions.research.title') as string),
      summary: lang === 'zh' ? (t('solutions.research.summary') as string) : (t('solutions.research.summaryEn') as string),
      painTitle: lang === 'zh' ? (t('solutions.research.painTitle') as string) : (t('solutions.research.painTitleEn') as string),
      solutionTitle: lang === 'zh' ? (t('solutions.research.solutionTitle') as string) : (t('solutions.research.solutionTitleEn') as string),
      pains: [
        t('solutions.research.pain1') as string,
        t('solutions.research.pain2') as string,
        t('solutions.research.pain3') as string,
        t('solutions.research.pain4') as string,
      ],
      solutions: [
        t('solutions.research.sol1') as string,
        t('solutions.research.sol2') as string,
        t('solutions.research.sol3') as string,
        t('solutions.research.sol4') as string,
      ],
      productTitle: lang === 'zh' ? (t('solutions.research.productTitle') as string) : (t('solutions.research.productTitleEn') as string),
      products: [
        {
          name: lang === 'zh' ? (t('solutions.research.prod1') as string) : (t('solutions.research.prod1En') as string),
          subtitle: lang === 'en' ? (t('solutions.research.prod1') as string) : (t('solutions.research.prod1En') as string),
          spec: t('solutions.research.prod1.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.research.prod2') as string) : (t('solutions.research.prod2En') as string),
          subtitle: lang === 'en' ? (t('solutions.research.prod2') as string) : (t('solutions.research.prod2En') as string),
          spec: t('solutions.research.prod2.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.research.prod3') as string) : (t('solutions.research.prod3En') as string),
          subtitle: lang === 'en' ? (t('solutions.research.prod3') as string) : (t('solutions.research.prod3En') as string),
          spec: t('solutions.research.prod3.spec') as string,
        },
      ],
      stats: [
        { value: t('solutions.research.stat1.value') as string, label: lang === 'zh' ? (t('solutions.research.stat1.label') as string) : (t('solutions.research.stat1.labelEn') as string) },
        { value: t('solutions.research.stat2.value') as string, label: lang === 'zh' ? (t('solutions.research.stat2.label') as string) : (t('solutions.research.stat2.labelEn') as string) },
        { value: t('solutions.research.stat3.value') as string, label: lang === 'zh' ? (t('solutions.research.stat3.label') as string) : (t('solutions.research.stat3.labelEn') as string) },
      ],
      bgClass: 'bg-secondary',
    },
    {
      id: 'sol-university',
      bgImage: '/hero-bg.jpg',
      badge: t('solutions.university.badge') as string,
      title: lang === 'zh' ? (t('solutions.university.title') as string) : (t('solutions.university.subtitle') as string),
      subtitle: lang === 'zh' ? (t('solutions.university.subtitle') as string) : (t('solutions.university.title') as string),
      summary: lang === 'zh' ? (t('solutions.university.summary') as string) : (t('solutions.university.summaryEn') as string),
      painTitle: lang === 'zh' ? (t('solutions.university.painTitle') as string) : (t('solutions.university.painTitleEn') as string),
      solutionTitle: lang === 'zh' ? (t('solutions.university.solutionTitle') as string) : (t('solutions.university.solutionTitleEn') as string),
      pains: [
        t('solutions.university.pain1') as string,
        t('solutions.university.pain2') as string,
        t('solutions.university.pain3') as string,
        t('solutions.university.pain4') as string,
      ],
      solutions: [
        t('solutions.university.sol1') as string,
        t('solutions.university.sol2') as string,
        t('solutions.university.sol3') as string,
        t('solutions.university.sol4') as string,
      ],
      productTitle: lang === 'zh' ? (t('solutions.university.productTitle') as string) : (t('solutions.university.productTitleEn') as string),
      products: [
        {
          name: lang === 'zh' ? (t('solutions.university.prod1') as string) : (t('solutions.university.prod1En') as string),
          subtitle: lang === 'en' ? (t('solutions.university.prod1') as string) : (t('solutions.university.prod1En') as string),
          spec: t('solutions.university.prod1.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.university.prod2') as string) : (t('solutions.university.prod2En') as string),
          subtitle: lang === 'en' ? (t('solutions.university.prod2') as string) : (t('solutions.university.prod2En') as string),
          spec: t('solutions.university.prod2.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.university.prod3') as string) : (t('solutions.university.prod3En') as string),
          subtitle: lang === 'en' ? (t('solutions.university.prod3') as string) : (t('solutions.university.prod3En') as string),
          spec: t('solutions.university.prod3.spec') as string,
        },
      ],
      stats: [
        { value: t('solutions.university.stat1.value') as string, label: lang === 'zh' ? (t('solutions.university.stat1.label') as string) : (t('solutions.university.stat1.labelEn') as string) },
        { value: t('solutions.university.stat2.value') as string, label: lang === 'zh' ? (t('solutions.university.stat2.label') as string) : (t('solutions.university.stat2.labelEn') as string) },
        { value: t('solutions.university.stat3.value') as string, label: lang === 'zh' ? (t('solutions.university.stat3.label') as string) : (t('solutions.university.stat3.labelEn') as string) },
      ],
      bgClass: 'bg-primary',
    },
    {
      id: 'sol-international',
      bgImage: '/hero-product-particle.jpg',
      badge: t('solutions.international.badge') as string,
      title: lang === 'zh' ? (t('solutions.international.title') as string) : (t('solutions.international.subtitle') as string),
      subtitle: lang === 'zh' ? (t('solutions.international.subtitle') as string) : (t('solutions.international.title') as string),
      summary: lang === 'zh' ? (t('solutions.international.summary') as string) : (t('solutions.international.summaryEn') as string),
      painTitle: lang === 'zh' ? (t('solutions.international.painTitle') as string) : (t('solutions.international.painTitleEn') as string),
      solutionTitle: lang === 'zh' ? (t('solutions.international.solutionTitle') as string) : (t('solutions.international.solutionTitleEn') as string),
      pains: [
        t('solutions.international.pain1') as string,
        t('solutions.international.pain2') as string,
        t('solutions.international.pain3') as string,
        t('solutions.international.pain4') as string,
      ],
      solutions: [
        t('solutions.international.sol1') as string,
        t('solutions.international.sol2') as string,
        t('solutions.international.sol3') as string,
        t('solutions.international.sol4') as string,
      ],
      productTitle: lang === 'zh' ? (t('solutions.international.productTitle') as string) : (t('solutions.international.productTitleEn') as string),
      products: [
        {
          name: lang === 'zh' ? (t('solutions.international.prod1') as string) : (t('solutions.international.prod1En') as string),
          subtitle: lang === 'en' ? (t('solutions.international.prod1') as string) : (t('solutions.international.prod1En') as string),
          spec: t('solutions.international.prod1.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.international.prod2') as string) : (t('solutions.international.prod2En') as string),
          subtitle: lang === 'en' ? (t('solutions.international.prod2') as string) : (t('solutions.international.prod2En') as string),
          spec: t('solutions.international.prod2.spec') as string,
        },
        {
          name: lang === 'zh' ? (t('solutions.international.prod3') as string) : (t('solutions.international.prod3En') as string),
          subtitle: lang === 'en' ? (t('solutions.international.prod3') as string) : (t('solutions.international.prod3En') as string),
          spec: t('solutions.international.prod3.spec') as string,
        },
      ],
      stats: [
        { value: t('solutions.international.stat1.value') as string, label: lang === 'zh' ? (t('solutions.international.stat1.label') as string) : (t('solutions.international.stat1.labelEn') as string) },
        { value: t('solutions.international.stat2.value') as string, label: lang === 'zh' ? (t('solutions.international.stat2.label') as string) : (t('solutions.international.stat2.labelEn') as string) },
        { value: t('solutions.international.stat3.value') as string, label: lang === 'zh' ? (t('solutions.international.stat3.label') as string) : (t('solutions.international.stat3.labelEn') as string) },
      ],
      bgClass: 'bg-secondary',
    },
  ];

  return (
    <div ref={containerRef}>
      {/* ═══════════════ Section 1: Hero ═══════════════ */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '45vh', background: '#050A14' }}
      >
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/hero-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.2,
          }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(5,10,20,0.8)' }} />

        {/* Radar pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
          <div className="rounded-full" style={{ width: 500, height: 500, border: '1px solid #4A5A73' }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <div className="rounded-full" style={{ width: 350, height: 350, border: '1px solid #4A5A73' }} />
        </div>

        <div className="rz-container relative z-10 text-center py-24 md:py-32">
          {/* Breadcrumb */}
          <p className="sol-hero-el text-xs mb-6" style={{ color: '#4A5A73' }}>
            {lang === 'zh' ? '首页 → 解决方案' : 'Home → Solutions'}
          </p>

          <h1 className="sol-hero-el text-4xl md:text-5xl font-bold mb-4" style={{ color: '#E8ECF2', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            {lang === 'zh' ? (t('solutions.hero.title') as string) : (t('solutions.hero.subtitle') as string)}
          </h1>
          <p className="sol-hero-el text-lg max-w-2xl mx-auto mb-10" style={{ color: '#8896AB', lineHeight: 1.7 }}>
            {lang === 'zh' ? (t('solutions.hero.desc') as string) : (t('solutions.hero.descEn') as string)}
          </p>

          {/* Pills */}
          <div className="sol-hero-el flex flex-wrap justify-center gap-3">
            {pills.map((pill, i) => (
              <a
                key={i}
                href={`#${sectionData[i].id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
                style={{
                  border: '1px solid rgba(232,106,51,0.3)',
                  color: '#8896AB',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(232,106,51,0.15)';
                  e.currentTarget.style.color = '#E8ECF2';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#8896AB';
                }}
              >
                <span style={{ color: accentColor }}>{pill.icon}</span>
                {pill.label as string}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Sections 2-5: Solution Sections ═══════════════ */}
      {sectionData.map((section, i) => (
        <SolutionSection
          key={section.id}
          {...section}
          bgClass={i % 2 === 0 ? '' : ''}
          bgImage={section.bgImage}
        />
      ))}

      {/* ═══════════════ Section 6: CTA ═══════════════ */}
      <section
        id="solutions-cta"
        className="relative"
        style={{
          padding: '96px 0',
          background: 'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)',
        }}
      >
        {/* Orange glow */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(232,106,51,0.3), transparent 70%)' }} />

        <div className="rz-container text-center relative z-10">
          <h2 className="sol-cta-el text-3xl md:text-4xl font-bold mb-4" style={{ color: '#E8ECF2' }}>
            {lang === 'zh' ? (t('solutions.cta.headline') as string) : (t('solutions.cta.headlineEn') as string)}
          </h2>
          <p className="sol-cta-el text-base max-w-2xl mx-auto mb-8" style={{ color: '#8896AB', lineHeight: 1.7 }}>
            {lang === 'zh' ? (t('solutions.cta.desc') as string) : (t('solutions.cta.descEn') as string)}
          </p>

          {/* Contact info */}
          <div className="sol-cta-el flex flex-wrap items-center justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-sm" style={{ color: '#8896AB' }}>
              <User size={16} color={accentColor} />
              <span>{lang === 'zh' ? (t('solutions.cta.contactName') as string) : (t('solutions.cta.contactNameEn') as string)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm" style={{ color: '#8896AB' }}>
              <Phone size={16} color={accentColor} />
              <span>{t('solutions.cta.phone') as string}</span>
            </div>
            <div className="flex items-center gap-2 text-sm" style={{ color: '#8896AB' }}>
              <Mail size={16} color={accentColor} />
              <span>{t('solutions.cta.email') as string}</span>
            </div>
          </div>

          <div className="sol-cta-el flex flex-wrap justify-center gap-4">
            <a
              href={lang === 'en' ? '#/en/contact' : '#/contact'}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg, #E86A33 0%, #F27D4A 100%)', boxShadow: '0 8px 32px rgba(232,106,51,0.35)' }}
            >
              {lang === 'zh' ? (t('solutions.cta.btn1') as string) : (t('solutions.cta.btn1En') as string)}
            </a>
            <button
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-medium transition-all duration-300 hover:bg-[#E86A33] hover:text-white"
              style={{ border: '1.5px solid #E86A33', color: '#E86A33', background: 'transparent' }}
            >
              <FileDown size={16} />
              {lang === 'zh' ? (t('solutions.cta.btn2') as string) : (t('solutions.cta.btn2En') as string)}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
