import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Shield,
  Zap,
  Clock,
  MapPin,
  Radio,
  Wifi,
  Code2,
  Layers,
  Award,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useI18n } from '@/i18n';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { t, lang } = useI18n();
  const heroRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const facilitiesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      const heroTl = gsap.timeline({ delay: 0.2 });
      heroTl
        .fromTo('.about-hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        .fromTo('.about-hero-title', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, '-=0.3')
        .fromTo('.about-hero-underline', { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3')
        .fromTo('.about-hero-desc', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2');

      // Profile section
      gsap.fromTo(
        '.profile-image',
        { opacity: 0, scale: 0.93 },
        {
          opacity: 1, scale: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: profileRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.profile-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: profileRef.current, start: 'top 75%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.diff-card',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: '.diff-cards', start: 'top 85%', toggleActions: 'play none none none' },
        }
      );

      // Timeline line draw
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1, duration: 1.5, ease: 'power2.inOut',
          scrollTrigger: { trigger: timelineRef.current, start: 'top 75%', toggleActions: 'play none none none' },
        }
      );

      // Timeline items
      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, x: (i: number) => (i % 2 === 0 ? -20 : 20) },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.timeline-items', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.timeline-dot',
        { scale: 0 },
        {
          scale: 1, duration: 0.4, stagger: 0.2, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.timeline-items', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // Team cards
      gsap.fromTo(
        '.team-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: teamRef.current, start: 'top 75%', toggleActions: 'play none none none' },
        }
      );

      // Facilities section
      gsap.fromTo(
        '.facilities-image',
        { opacity: 0, scale: 0.93 },
        {
          opacity: 1, scale: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: facilitiesRef.current, start: 'top 75%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.facilities-content > *',
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.facilities-content', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.partner-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.partner-cards', start: 'top 85%', toggleActions: 'play none none none' },
        }
      );

      // CTA section
      gsap.fromTo(
        '.about-cta-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const teamCards = [
    {
      icon: <Radio className="w-10 h-10 text-[#E86A33]" />,
      title: t('about.team.card1.title') as string,
      desc: t('about.team.card1.desc') as string,
      skills: t('about.team.card1.skills') as string,
    },
    {
      icon: <Wifi className="w-10 h-10 text-[#E86A33]" />,
      title: t('about.team.card2.title') as string,
      desc: t('about.team.card2.desc') as string,
      skills: t('about.team.card2.skills') as string,
    },
    {
      icon: <Code2 className="w-10 h-10 text-[#E86A33]" />,
      title: t('about.team.card3.title') as string,
      desc: t('about.team.card3.desc') as string,
      skills: t('about.team.card3.skills') as string,
    },
    {
      icon: <Layers className="w-10 h-10 text-[#E86A33]" />,
      title: t('about.team.card4.title') as string,
      desc: t('about.team.card4.desc') as string,
      skills: t('about.team.card4.skills') as string,
    },
  ];

  const timelineItems = [
    {
      date: t('about.timeline.item1.date') as string,
      title: t('about.timeline.item1.title') as string,
      desc: t('about.timeline.item1.desc') as string,
    },
    {
      date: t('about.timeline.item2.date') as string,
      title: t('about.timeline.item2.title') as string,
      desc: t('about.timeline.item2.desc') as string,
    },
    {
      date: t('about.timeline.item3.date') as string,
      title: t('about.timeline.item3.title') as string,
      desc: t('about.timeline.item3.desc') as string,
    },
    {
      date: t('about.timeline.item4.date') as string,
      title: t('about.timeline.item4.title') as string,
      desc: t('about.timeline.item4.desc') as string,
    },
    {
      date: t('about.timeline.item5.date') as string,
      title: t('about.timeline.item5.title') as string,
      desc: t('about.timeline.item5.desc') as string,
    },
    {
      date: t('about.timeline.item6.date') as string,
      title: t('about.timeline.item6.title') as string,
      desc: t('about.timeline.item6.desc') as string,
    },
    {
      date: t('about.timeline.item7.date') as string,
      title: t('about.timeline.item7.title') as string,
      desc: t('about.timeline.item7.desc') as string,
    },
  ];

  const diffItems = [
    { icon: <Shield className="w-5 h-5" />, text: t('about.profile.diff1') as string },
    { icon: <Zap className="w-5 h-5" />, text: t('about.profile.diff2') as string },
    { icon: <Clock className="w-5 h-5" />, text: t('about.profile.diff3') as string },
    { icon: <MapPin className="w-5 h-5" />, text: t('about.profile.diff4') as string },
  ];

  const specItems = [
    t('about.facilities.spec1') as string,
    t('about.facilities.spec2') as string,
    t('about.facilities.spec3') as string,
    t('about.facilities.spec4') as string,
  ];

  const breadcrumbHome = lang === 'zh' ? '#/' : '#/en';
  const isEn = lang === 'en';

  return (
    <div className="min-h-[100dvh]">
      {/* ===== Section 1: Hero ===== */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '50vh' }}
      >
        {/* Background image with parallax */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/hero-bg.jpg)',
            transform: 'scale(1.1)',
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: 'rgba(5,10,20,0.75)' }} />
        {/* Radar scan effect */}
        <div className="absolute inset-0 radar-scan opacity-5" />

        <div className="relative z-10 rz-container text-center py-32">
          {/* Breadcrumb */}
          <div className="about-hero-badge flex items-center justify-center gap-2 text-sm mb-6">
            <a href={breadcrumbHome} className="text-[#4A5A73] hover:text-[#E8ECF2] transition-colors duration-300">
              {t('about.hero.breadcrumb.home') as string}
            </a>
            <span className="text-[#E86A33]">→</span>
            <span className="text-[#4A5A73]">{t('about.hero.breadcrumb.current') as string}</span>
          </div>

          {/* Title */}
          <h1 className="about-hero-title text-[36px] md:text-[56px] font-bold text-[#E8ECF2] leading-tight tracking-tight mb-4">
            {t('about.hero.title') as string}
          </h1>

          {/* Accent underline */}
          <div className="about-hero-underline w-[60px] h-[3px] bg-[#E86A33] mx-auto mb-6 origin-left" />

          {/* Description */}
          <p className="about-hero-desc text-base md:text-lg text-[#8896AB] max-w-[600px] mx-auto leading-relaxed">
            {t('about.hero.desc') as string}
          </p>
        </div>
      </section>

      {/* ===== Section 2: Company Profile ===== */}
      <section ref={profileRef} className="relative" style={{ background: '#050A14', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left — Image */}
            <div className="lg:col-span-5 relative">
              <div className="profile-image relative rounded-xl overflow-hidden group">
                <img
                  src="/about-team.jpg"
                  alt={isEn ? 'Rongzhou Technology Team' : '融舟科技团队'}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ borderRadius: '12px' }}
                />
                {/* Corner bracket accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#E86A33] opacity-60" />
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#E86A33] opacity-60" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#E86A33] opacity-60" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#E86A33] opacity-60" />
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 40px rgba(232,106,51,0.15)' }}
                />
              </div>
            </div>

            {/* Right — Company Info */}
            <div className="lg:col-span-7 profile-content">
              <div className="section-badge">{t('about.profile.badge') as string}</div>
              <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight mb-6">
                {t('about.profile.title') as string}
              </h2>

              <p className="text-[15px] md:text-base text-[#8896AB] leading-relaxed mb-4">
                {t('about.profile.p1') as string}
              </p>
              <p className="text-[15px] md:text-base text-[#8896AB] leading-relaxed mb-6">
                {t('about.profile.p2') as string}
              </p>

              {/* Vision statement */}
              <div
                className="mb-8 p-5 rounded-lg"
                style={{ background: 'rgba(232,106,51,0.08)', borderLeft: '3px solid #E86A33' }}
              >
                <p className="text-[#E8ECF2] text-base md:text-lg font-medium italic leading-relaxed">
                  "{t('about.profile.vision') as string}"
                </p>
              </div>

              {/* Differentiators */}
              <div className="diff-cards grid grid-cols-2 sm:grid-cols-4 gap-4">
                {diffItems.map((item, i) => (
                  <div
                    key={i}
                    className="diff-card flex items-center gap-2 text-sm text-[#E8ECF2] font-medium"
                  >
                    <span className="text-[#E86A33]">{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 3: Development Timeline ===== */}
      <section ref={timelineRef} style={{ background: '#0A1628', padding: '96px 0' }}>
        <div className="rz-container">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="section-badge justify-center">{t('about.timeline.badge') as string}</div>
            <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight">
              {t('about.timeline.title') as string}
            </h2>
            <div className="accent-underline mx-auto mt-4" />
          </div>

          {/* Timeline */}
          <div className="timeline-items relative max-w-[900px] mx-auto">
            {/* Center line — desktop */}
            <div
              className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] origin-top hidden md:block"
              style={{ background: 'rgba(74,90,115,0.3)', transform: 'translateX(-50%)' }}
            />
            {/* Left line — mobile */}
            <div
              className="timeline-line absolute left-4 top-0 bottom-0 w-[2px] origin-top md:hidden"
              style={{ background: 'rgba(74,90,115,0.3)' }}
            />

            {timelineItems.map((item, i) => (
              <div
                key={i}
                className={`timeline-item relative flex items-start mb-10 last:mb-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className={`pl-12 md:pl-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div
                    className="p-5 rounded-lg"
                    style={{ background: '#0F1D35', borderRadius: '8px' }}
                  >
                    <span
                      className="text-xs font-mono font-medium text-[#E86A33] tracking-wider"
                      style={{ fontFamily: '"JetBrains Mono", monospace' }}
                    >
                      {item.date}
                    </span>
                    <h4 className="text-lg font-semibold text-[#E8ECF2] mt-2 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#8896AB] leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div
                  className="timeline-dot absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#E86A33] z-10"
                  style={{
                    transform: 'translateX(-50%)',
                    boxShadow: '0 0 0 4px rgba(232,106,51,0.2), 0 0 0 8px rgba(232,106,51,0.1)',
                    marginTop: '24px',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 4: Team & Expertise ===== */}
      <section ref={teamRef} style={{ background: '#050A14', padding: '96px 0' }}>
        <div className="rz-container">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="section-badge justify-center">{t('about.team.badge') as string}</div>
            <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight mb-4">
              {t('about.team.title') as string}
            </h2>
            <p className="text-base text-[#8896AB] max-w-[640px] mx-auto">
              {t('about.team.subtitle') as string}
            </p>
            <div className="accent-underline mx-auto mt-4" />
          </div>

          {/* Expertise Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamCards.map((card, i) => (
              <div
                key={i}
                className="team-card group p-8 rounded-xl border transition-all duration-300 hover:border-[rgba(232,106,51,0.3)]"
                style={{
                  borderColor: 'rgba(136,150,171,0.15)',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(232,106,51,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(136,150,171,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(136,150,171,0.15)';
                }}
              >
                <div className="mb-5">{card.icon}</div>
                <h4 className="text-xl font-semibold text-[#E8ECF2] mb-3">{card.title}</h4>
                <p className="text-sm text-[#8896AB] leading-relaxed mb-4">{card.desc}</p>
                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {card.skills.split(' | ').map((skill, j) => (
                    <span
                      key={j}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                      style={{ background: '#162544', color: '#8896AB' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 5: Facilities & Certifications ===== */}
      <section ref={facilitiesRef} style={{ background: '#0A1628', padding: '96px 0' }}>
        <div className="rz-container">
          {/* Row 1: Anechoic Chamber */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Image */}
            <div className="facilities-image">
              <img
                src="/about-anechoic-chamber.jpg"
                alt={isEn ? 'Professional microwave anechoic chamber' : '专业微波暗室'}
                className="w-full h-auto rounded-xl"
                style={{ border: '1px solid rgba(232,106,51,0.1)' }}
              />
            </div>

            {/* Text content */}
            <div className="facilities-content">
              <div className="section-badge">{t('about.facilities.badge') as string}</div>
              <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight mb-4">
                {t('about.facilities.title') as string}
              </h2>
              <p className="text-base text-[#8896AB] leading-relaxed mb-6">
                {t('about.facilities.desc') as string}
              </p>

              {/* Spec list */}
              <div className="space-y-3">
                {specItems.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-sm"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86A33] shrink-0" />
                    <span className="text-[#E8ECF2]">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Partnership Cards */}
          <div className="partner-cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: SAIPEI Lab */}
            <div
              className="partner-card p-6 rounded-xl"
              style={{
                background: 'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
                border: '1px solid rgba(232,106,51,0.1)',
              }}
            >
              <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4" style={{ background: 'rgba(232,106,51,0.1)' }}>
                <Award className="w-7 h-7 text-[#E86A33]" />
              </div>
              <span
                className="text-[11px] font-medium px-2.5 py-1 rounded-full mb-3 inline-block"
                style={{ background: '#162544', color: '#E86A33' }}
              >
                {t('about.partners.card1.tag') as string}
              </span>
              <h4 className="text-lg font-semibold text-[#E8ECF2] mb-2">
                {t('about.partners.card1.title') as string}
              </h4>
              <p className="text-sm text-[#8896AB] leading-relaxed">
                {t('about.partners.card1.desc') as string}
              </p>
            </div>

            {/* Card 2: Domestic Supply Chain */}
            <div
              className="partner-card p-6 rounded-xl"
              style={{
                background: 'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
                border: '1px solid rgba(232,106,51,0.1)',
              }}
            >
              <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4" style={{ background: 'rgba(232,106,51,0.1)' }}>
                <Shield className="w-7 h-7 text-[#E86A33]" />
              </div>
              <span
                className="text-[11px] font-medium px-2.5 py-1 rounded-full mb-3 inline-block"
                style={{ background: '#162544', color: '#E86A33' }}
              >
                {t('about.partners.card2.tag') as string}
              </span>
              <h4 className="text-lg font-semibold text-[#E8ECF2] mb-2">
                {t('about.partners.card2.title') as string}
              </h4>
              <p className="text-sm text-[#8896AB] leading-relaxed">
                {t('about.partners.card2.desc') as string}
              </p>
            </div>

            {/* Card 3: Quality Management */}
            <div
              className="partner-card p-6 rounded-xl"
              style={{
                background: 'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
                border: '1px solid rgba(232,106,51,0.1)',
              }}
            >
              <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4" style={{ background: 'rgba(232,106,51,0.1)' }}>
                <CheckCircle2 className="w-7 h-7 text-[#E86A33]" />
              </div>
              <span
                className="text-[11px] font-medium px-2.5 py-1 rounded-full mb-3 inline-block"
                style={{ background: '#162544', color: '#E86A33' }}
              >
                {t('about.partners.card3.tag') as string}
              </span>
              <h4 className="text-lg font-semibold text-[#E8ECF2] mb-2">
                {t('about.partners.card3.title') as string}
              </h4>
              <p className="text-sm text-[#8896AB] leading-relaxed">
                {t('about.partners.card3.desc') as string}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 6: CTA Banner ===== */}
      <section
        ref={ctaRef}
        style={{
          background: 'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)',
          padding: '96px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Orange radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(232,106,51,0.08) 0%, transparent 60%)',
          }}
        />

        <div className="rz-container relative z-10">
          <div className="about-cta-content max-w-[700px] mx-auto text-center">
            <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight mb-4">
              {t('about.cta.title') as string}
            </h2>
            <p className="text-base md:text-lg text-[#8896AB] leading-relaxed mb-8">
              {t('about.cta.desc') as string}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={isEn ? '#/en/contact' : '#/contact'} className="btn-primary">
                {t('about.cta.btn.contact') as string}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href={isEn ? '#/en/products' : '#/products'} className="btn-secondary">
                {t('about.cta.btn.products') as string}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
