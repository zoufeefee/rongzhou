import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageSquare,
  Headphones,
  Clock,
  FileText,
  Shield,
  Settings,
  Send,
} from 'lucide-react';
import { useI18n } from '@/i18n';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const { t, lang } = useI18n();
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    products: [] as string[],
    message: '',
  });

  const handleProductToggle = (product: string) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.includes(product)
        ? prev.products.filter((p) => p !== product)
        : [...prev.products, product],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Form submission placeholder - would connect to backend
    alert(lang === 'zh' ? '感谢您的咨询，我们将尽快与您联系！' : 'Thank you for your inquiry. We will contact you soon!');
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      const heroTl = gsap.timeline({ delay: 0.2 });
      heroTl
        .fromTo('.contact-hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        .fromTo('.contact-hero-title', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, '-=0.3')
        .fromTo('.contact-hero-underline', { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3')
        .fromTo('.contact-hero-desc', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
        .fromTo('.contact-bar-item', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power3.out' }, '-=0.3');

      // Form card animation
      gsap.fromTo(
        '.form-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.form-field',
        { opacity: 0, y: 15 },
        {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out', delay: 0.3,
          scrollTrigger: { trigger: formRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // Right info items
      gsap.fromTo(
        '.info-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.3,
          scrollTrigger: { trigger: '.info-items', start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // Location map
      gsap.fromTo(
        '.map-container',
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1, scale: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: locationRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      gsap.fromTo(
        '.map-pin',
        { opacity: 0, y: -30 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)', delay: 0.4,
          scrollTrigger: { trigger: locationRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // Service cards
      gsap.fromTo(
        '.service-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: serviceRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      // CTA section
      gsap.fromTo(
        '.contact-cta-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const isEn = lang === 'en';
  const breadcrumbHome = isEn ? '#/en' : '#/';

  const productOptions = [
    { key: 'phased-array', label: t('contact.form.products.option1') as string },
    { key: 'ai-board', label: t('contact.form.products.option2') as string },
    { key: 'iot', label: t('contact.form.products.option3') as string },
    { key: 'custom', label: t('contact.form.products.option4') as string },
  ];

  const infoItems = [
    {
      icon: <User className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.person') as string,
      value: t('contact.info.person.value') as string,
    },
    {
      icon: <Phone className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.phone') as string,
      value: t('contact.info.phone.value') as string,
      sub: t('contact.info.phone.hours') as string,
    },
    {
      icon: <Mail className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.email') as string,
      value: t('contact.info.email.value') as string,
      sub: t('contact.info.email.note') as string,
    },
    {
      icon: <Headphones className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.support') as string,
      value: t('contact.info.support.value') as string,
      sub: t('contact.info.support.note') as string,
    },
    {
      icon: <MapPin className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.address') as string,
      value: t('contact.info.address.value') as string,
    },
    {
      icon: <Globe className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.website') as string,
      value: t('contact.info.website.value') as string,
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-[#E86A33]" />,
      label: t('contact.info.wechat') as string,
      value: t('contact.info.wechat.value') as string,
    },
  ];

  const serviceCards = [
    {
      icon: <Clock className="w-10 h-10 text-[#E86A33]" />,
      title: t('contact.service.card1.title') as string,
      desc: t('contact.service.card1.desc') as string,
    },
    {
      icon: <FileText className="w-10 h-10 text-[#E86A33]" />,
      title: t('contact.service.card2.title') as string,
      desc: t('contact.service.card2.desc') as string,
    },
    {
      icon: <Shield className="w-10 h-10 text-[#E86A33]" />,
      title: t('contact.service.card3.title') as string,
      desc: t('contact.service.card3.desc') as string,
    },
    {
      icon: <Settings className="w-10 h-10 text-[#E86A33]" />,
      title: t('contact.service.card4.title') as string,
      desc: t('contact.service.card4.desc') as string,
    },
  ];

  const inputStyle: React.CSSProperties = {
    background: '#162544',
    border: '1px solid rgba(136,150,171,0.2)',
    borderRadius: '8px',
    padding: '12px 16px',
    color: '#E8ECF2',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s ease',
    width: '100%',
  };

  return (
    <div className="min-h-[100dvh]">
      {/* ===== Section 1: Hero ===== */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '40vh' }}
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/hero-bg.jpg)', transform: 'scale(1.1)' }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(5,10,20,0.82)' }} />

        {/* Signal wave pattern */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute rounded-full border border-[#E86A33]"
              style={{
                width: `${i * 120}px`,
                height: `${i * 120}px`,
                opacity: 0.04,
                animation: `signalPulse 4s ease-in-out ${i * 0.5}s infinite`,
              }}
            />
          ))}
        </div>

        <style>{`
          @keyframes signalPulse {
            0%, 100% { transform: scale(1); opacity: 0.04; }
            50% { transform: scale(1.02); opacity: 0.06; }
          }
        `}</style>

        <div className="relative z-10 rz-container text-center py-28">
          {/* Breadcrumb */}
          <div className="contact-hero-badge flex items-center justify-center gap-2 text-sm mb-6">
            <a href={breadcrumbHome} className="text-[#4A5A73] hover:text-[#E8ECF2] transition-colors duration-300">
              {t('contact.hero.breadcrumb.home') as string}
            </a>
            <span className="text-[#E86A33]">→</span>
            <span className="text-[#4A5A73]">{t('contact.hero.breadcrumb.current') as string}</span>
          </div>

          {/* Title */}
          <h1 className="contact-hero-title text-[36px] md:text-[56px] font-bold text-[#E8ECF2] leading-tight tracking-tight mb-4">
            {t('contact.hero.title') as string}
          </h1>

          {/* Accent underline */}
          <div className="contact-hero-underline w-[60px] h-[3px] bg-[#E86A33] mx-auto mb-6 origin-left" />

          {/* Description */}
          <p className="contact-hero-desc text-base md:text-lg text-[#8896AB] max-w-[600px] mx-auto leading-relaxed mb-10">
            {t('contact.hero.desc') as string}
          </p>

          {/* Direct Contact Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0">
            <div className="contact-bar-item flex items-center gap-2 text-[#E8ECF2] font-medium text-base md:text-lg">
              <User className="w-5 h-5 text-[#E86A33]" />
              <span>{t('contact.hero.person') as string}</span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-[#4A5A73] mx-6" />
            <div className="contact-bar-item flex items-center gap-2 text-[#E8ECF2] font-medium text-base md:text-lg">
              <Phone className="w-5 h-5 text-[#E86A33]" />
              <a href="tel:13600029690" className="hover:text-[#E86A33] transition-colors duration-300">{t('contact.hero.phone') as string}</a>
            </div>
            <div className="hidden sm:block w-px h-5 bg-[#4A5A73] mx-6" />
            <div className="contact-bar-item flex items-center gap-2 text-[#E8ECF2] font-medium text-base md:text-lg">
              <Mail className="w-5 h-5 text-[#E86A33]" />
              <a href="mailto:geqiumei@rong-zhou.com" className="hover:text-[#E86A33] transition-colors duration-300">{t('contact.hero.email') as string}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 2: Contact Form + Info ===== */}
      <section ref={formRef} style={{ background: '#050A14', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left — Form */}
            <div className="lg:col-span-7">
              <div
                className="form-card p-6 md:p-10 rounded-2xl"
                style={{
                  background: '#0F1D35',
                  border: '1px solid rgba(232,106,51,0.1)',
                }}
              >
                <h3 className="text-xl md:text-2xl font-bold text-[#E8ECF2] mb-8">
                  {t('contact.form.title') as string}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div className="form-field">
                    <label className="block text-sm text-[#8896AB] mb-2">
                      {t('contact.form.name') as string} <span className="text-[#E86A33]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t('contact.form.name.placeholder') as string}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="focus:border-[#E86A33] focus:ring-2 focus:ring-[rgba(232,106,51,0.15)] placeholder:text-[#4A5A73]"
                      style={inputStyle}
                    />
                  </div>

                  {/* Company + Phone row */}
                  <div className="form-field grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-[#8896AB] mb-2">
                        {t('contact.form.company') as string}
                      </label>
                      <input
                        type="text"
                        placeholder={t('contact.form.company.placeholder') as string}
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="focus:border-[#E86A33] focus:ring-2 focus:ring-[rgba(232,106,51,0.15)] placeholder:text-[#4A5A73]"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#8896AB] mb-2">
                        {t('contact.form.phone') as string} <span className="text-[#E86A33]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder={t('contact.form.phone.placeholder') as string}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="focus:border-[#E86A33] focus:ring-2 focus:ring-[rgba(232,106,51,0.15)] placeholder:text-[#4A5A73]"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="form-field">
                    <label className="block text-sm text-[#8896AB] mb-2">
                      {t('contact.form.email') as string}
                    </label>
                    <input
                      type="email"
                      placeholder={t('contact.form.email.placeholder') as string}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="focus:border-[#E86A33] focus:ring-2 focus:ring-[rgba(232,106,51,0.15)] placeholder:text-[#4A5A73]"
                      style={inputStyle}
                    />
                  </div>

                  {/* Products of Interest */}
                  <div className="form-field">
                    <label className="block text-sm text-[#8896AB] mb-3">
                      {t('contact.form.products') as string}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {productOptions.map((opt) => {
                        const isSelected = formData.products.includes(opt.key);
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => handleProductToggle(opt.key)}
                            className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer"
                            style={{
                              background: isSelected ? '#E86A33' : '#162544',
                              color: isSelected ? '#fff' : '#8896AB',
                              border: isSelected ? '1px solid #E86A33' : '1px solid rgba(136,150,171,0.2)',
                            }}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="form-field">
                    <label className="block text-sm text-[#8896AB] mb-2">
                      {t('contact.form.message') as string} <span className="text-[#E86A33]">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder={t('contact.form.message.placeholder') as string}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="focus:border-[#E86A33] focus:ring-2 focus:ring-[rgba(232,106,51,0.15)] placeholder:text-[#4A5A73] resize-none"
                      style={inputStyle}
                    />
                  </div>

                  {/* Submit */}
                  <div className="form-field pt-2">
                    <button type="submit" className="btn-primary w-full">
                      <Send className="w-5 h-5" />
                      {t('contact.form.submit') as string}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right — Contact Info */}
            <div className="lg:col-span-5">
              <div className="info-items space-y-0">
                {infoItems.map((item, i) => (
                  <div
                    key={i}
                    className="info-item flex items-start gap-4 py-5"
                    style={{
                      borderBottom: i < infoItems.length - 1 ? '1px solid rgba(136,150,171,0.1)' : 'none',
                    }}
                  >
                    <div className="shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <p className="text-sm text-[#4A5A73] mb-1">{item.label}</p>
                      <p className="text-[15px] text-[#E8ECF2] font-medium">{item.value}</p>
                      {item.sub && (
                        <p className="text-sm text-[#8896AB] mt-0.5">{item.sub}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 3: Location Map ===== */}
      <section ref={locationRef} style={{ background: '#0A1628', padding: '72px 0' }}>
        <div className="rz-container">
          {/* Section Header */}
          <div className="text-center mb-10">
            <div className="section-badge justify-center">{t('contact.location.badge') as string}</div>
            <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight">
              {t('contact.location.title') as string}
            </h2>
            <div className="accent-underline mx-auto mt-4" />
          </div>

          {/* Map Container */}
          <div
            className="map-container relative rounded-xl overflow-hidden"
            style={{
              border: '1px solid rgba(232,106,51,0.15)',
              height: '400px',
            }}
          >
            {/* Stylized dark map placeholder */}
            <div
              className="absolute inset-0"
              style={{
                background: '#0D1B30',
              }}
            >
              {/* Grid lines */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(232,106,51,0.15) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(232,106,51,0.15) 1px, transparent 1px)
                  `,
                  backgroundSize: '60px 60px',
                }}
              />
              {/* Radial gradient center */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(232,106,51,0.08) 0%, transparent 50%)',
                }}
              />
              {/* District label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="map-pin relative">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                      style={{
                        background: '#E86A33',
                        boxShadow: '0 0 20px rgba(232,106,51,0.4), 0 0 40px rgba(232,106,51,0.2)',
                        animation: 'pinPulse 2s ease-in-out infinite',
                      }}
                    >
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <style>{`
                      @keyframes pinPulse {
                        0%, 100% { box-shadow: 0 0 20px rgba(232,106,51,0.4), 0 0 40px rgba(232,106,51,0.2); }
                        50% { box-shadow: 0 0 30px rgba(232,106,51,0.6), 0 0 60px rgba(232,106,51,0.3); }
                      }
                    `}</style>
                  </div>
                  <p className="text-xl font-semibold text-[#E8ECF2] mt-4">
                    {t('contact.location.address') as string}
                  </p>
                  <p className="text-sm text-[#8896AB] mt-2">
                    GuiGu Science Park, Huangpu District, Guangzhou, China
                  </p>
                  {/* Decorative route lines */}
                  <div className="mt-6 flex items-center justify-center gap-2">
                    <div className="w-16 h-[2px] bg-[#E86A33] opacity-40" />
                    <div className="w-2 h-2 rounded-full bg-[#E86A33]" />
                    <div className="w-16 h-[2px] bg-[#E86A33] opacity-40" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 4: Service Commitment ===== */}
      <section ref={serviceRef} style={{ background: '#050A14', padding: '72px 0' }}>
        <div className="rz-container">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="section-badge justify-center">{t('contact.service.badge') as string}</div>
            <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight">
              {t('contact.service.title') as string}
            </h2>
            <div className="accent-underline mx-auto mt-4" />
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCards.map((card, i) => (
              <div
                key={i}
                className="service-card group p-8 rounded-xl border transition-all duration-300"
                style={{
                  borderColor: 'rgba(136,150,171,0.15)',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(232,106,51,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(136,150,171,0.3)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(136,150,171,0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="mb-5">{card.icon}</div>
                <h4 className="text-lg font-semibold text-[#E8ECF2] mb-2">{card.title}</h4>
                <p className="text-sm text-[#8896AB] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 5: CTA ===== */}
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
          <div className="contact-cta-content max-w-[700px] mx-auto text-center">
            <h2 className="text-[28px] md:text-[40px] font-bold text-[#E8ECF2] leading-tight mb-4">
              {t('contact.cta.title') as string}
            </h2>
            <p className="text-base md:text-lg text-[#8896AB] leading-relaxed mb-8">
              {t('contact.cta.desc') as string}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:13600029690" className="btn-primary">
                <Phone className="w-5 h-5" />
                {t('contact.cta.btn.call') as string}
              </a>
              <a href="mailto:geqiumei@rong-zhou.com" className="btn-secondary">
                <Mail className="w-5 h-5" />
                {t('contact.cta.btn.email') as string}
              </a>
            </div>
            {/*<button className="btn-ghost mt-4 text-sm text-[#4A5A73] hover:text-[#8896AB] transition-colors duration-300 flex items-center gap-2 mx-auto">
              <ArrowRight className="w-4 h-4" />
              {t('contact.cta.btn.download') as string}
            </button>*/}
          </div>
        </div>
      </section>
    </div>
  );
}
