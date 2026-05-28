import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useI18n } from '@/i18n';
import {
  Cpu,
  Zap,
  Thermometer,
  Eye,
  Focus,
  CircuitBoard,
  Usb,
  EthernetPort,
  Power,
  Camera,
  Shield,
  Activity,
  Lock,
  Monitor,
  Brain,
  Code,
  HardDrive,
  ChevronRight,
  Layers,
  Crosshair,
  Radio,
  Navigation,
  Download,
  MessageSquare,
  Target,
  Microscope,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* helper to safely get string from t() */
function ts(t: (key: string) => string | Record<string, string>, key: string): string {
  const val = t(key);
  return typeof val === 'string' ? val : key;
}

/* ------------------------------------------------------------------ */
/*  HERO SECTION                                                       */
/* ------------------------------------------------------------------ */
function HeroSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!contentRef.current) return;
    const els = contentRef.current.querySelectorAll('.hero-animate');
    gsap.fromTo(
      els,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.2,
      }
    );
  }, { scope: sectionRef });

  const stats = [
    { value: '6TOPS', label: ts(t, 'aiBoard.stat1.label') },
    { value: '2.4GHz', label: ts(t, 'aiBoard.stat2.label') },
    { value: '-40~85\u2103', label: ts(t, 'aiBoard.stat3.label') },
    { value: '8K', label: ts(t, 'aiBoard.stat4.label') },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[55vh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/product-ai-board.jpg"
          alt="AI Control Board"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(5,10,20,0.78)' }}
        />
        {/* Circuit trace overlay */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="circuit" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M0 60 H40 V20 H80 V60 H120" fill="none" stroke="#00B4D8" strokeWidth="1" />
              <circle cx="40" cy="20" r="3" fill="#00B4D8" />
              <circle cx="80" cy="60" r="3" fill="#00B4D8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="rz-container relative z-10 py-20 pt-32"
      >
        {/* Breadcrumb */}
        <nav className="hero-animate flex items-center gap-2 text-sm mb-8 opacity-0">
          <a href={lang === 'en' ? '#/en' : '#/'} className="text-[#8896AB] hover:text-[#E86A33] transition-colors">
            {ts(t, 'aiBoard.breadcrumb.home')}
          </a>
          <ChevronRight size={14} className="text-[#4A5A73]" />
          <a href={lang === 'en' ? '#/en/products' : '#/products'} className="text-[#8896AB] hover:text-[#E86A33] transition-colors">
            {ts(t, 'aiBoard.breadcrumb.products')}
          </a>
          <ChevronRight size={14} className="text-[#4A5A73]" />
          <span className="text-[#00B4D8]">{ts(t, 'aiBoard.breadcrumb.current')}</span>
        </nav>

        {/* Badge */}
        <div className="hero-animate opacity-0 mb-6">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wider"
            style={{
              border: '1px solid #00B4D8',
              color: '#00B4D8',
              background: 'rgba(0,180,216,0.08)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#00B4D8] animate-pulse" />
            {lang === 'zh' ? ts(t, 'aiBoard.badge.cn') : ts(t, 'aiBoard.badge')}
          </span>
        </div>

        {/* Title */}
        <h1 className="hero-animate opacity-0 text-5xl md:text-6xl lg:text-7xl font-bold text-[#E8ECF2] mb-4 leading-tight">
          {ts(t, 'aiBoard.title')}
        </h1>

        {/* Subtitle */}
        <p className="hero-animate opacity-0 text-xl md:text-2xl text-[#00B4D8] font-medium mb-6">
          {ts(t, 'aiBoard.subtitle')}
        </p>

        {/* Description */}
        <p className="hero-animate opacity-0 text-base md:text-lg text-[#8896AB] max-w-2xl mb-10 leading-relaxed">
          {ts(t, 'aiBoard.desc')}
        </p>

        {/* Key Highlights */}
        <div className="hero-animate opacity-0 flex flex-wrap gap-6 md:gap-10">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-2xl md:text-3xl font-bold text-[#00B4D8] font-mono">
                {stat.value}
              </span>
              <span className="text-sm text-[#8896AB] mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CORE PRODUCT SECTION                                               */
/* ------------------------------------------------------------------ */
function CoreProductSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.core-image', { opacity: 0, scale: 0.92 }, {
        opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: '.core-image', start: 'top 80%' },
      });
      gsap.fromTo('.core-spec-row', { opacity: 0, x: -30 }, {
        opacity: 1, x: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: '.core-spec-table', start: 'top 80%' },
      });
      gsap.fromTo('.arch-layer', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.arch-diagram', start: 'top 80%' },
      });
      gsap.fromTo('.arch-connector', { scaleY: 0 }, {
        scaleY: 1, duration: 0.5, stagger: 0.15, ease: 'power2.out', delay: 0.3,
        scrollTrigger: { trigger: '.arch-diagram', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const specs = [
    { key: 'aiBoard.core.spec.cpu', val: 'aiBoard.core.spec.cpuVal' },
    { key: 'aiBoard.core.spec.arch', val: 'aiBoard.core.spec.archVal' },
    { key: 'aiBoard.core.spec.freq', val: 'aiBoard.core.spec.freqVal' },
    { key: 'aiBoard.core.spec.npu', val: 'aiBoard.core.spec.npuVal', highlight: true },
    { key: 'aiBoard.core.spec.gpu', val: 'aiBoard.core.spec.gpuVal' },
    { key: 'aiBoard.core.spec.ram', val: 'aiBoard.core.spec.ramVal' },
    { key: 'aiBoard.core.spec.storage', val: 'aiBoard.core.spec.storageVal' },
    { key: 'aiBoard.core.spec.size', val: 'aiBoard.core.spec.sizeVal' },
    { key: 'aiBoard.core.spec.temp', val: 'aiBoard.core.spec.tempVal', highlight: true },
    { key: 'aiBoard.core.spec.power', val: 'aiBoard.core.spec.powerVal' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36"
      style={{ background: '#050A14' }}
    >
      <div className="rz-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Product Image */}
          <div className="core-image relative">
            <div
              className="relative rounded-xl overflow-hidden"
              style={{ boxShadow: '0 0 60px rgba(0,180,216,0.1)' }}
            >
              <img
                src="/product-ai-board.jpg"
                alt="RK3588S AI Control Board"
                className="w-full h-auto object-cover"
              />
              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#00B4D8]" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#00B4D8]" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#00B4D8]" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#00B4D8]" />
            </div>
            {/* Config badges */}
            <div className="flex flex-wrap gap-3 mt-6">
              <span
                className="px-4 py-2 rounded-lg text-sm font-medium"
                style={{
                  background: 'rgba(0,180,216,0.08)',
                  color: '#00B4D8',
                  border: '1px solid rgba(0,180,216,0.2)',
                }}
              >
                {ts(t, 'aiBoard.core.config.debug')}
              </span>
              <span
                className="px-4 py-2 rounded-lg text-sm font-medium"
                style={{
                  background: 'rgba(0,180,216,0.08)',
                  color: '#00B4D8',
                  border: '1px solid rgba(0,180,216,0.2)',
                }}
              >
                {ts(t, 'aiBoard.core.config.deploy')}
              </span>
            </div>
          </div>

          {/* Right — Specs + Architecture */}
          <div>
            {/* Badge */}
            <div className="mb-4">
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(0,180,216,0.1)',
                  color: '#00B4D8',
                  border: '1px solid rgba(0,180,216,0.2)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8] animate-pulse" />
                {lang === 'zh' ? ts(t, 'aiBoard.core.badge.cn') : ts(t, 'aiBoard.core.badge')}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2] mb-2">
              {ts(t, 'aiBoard.core.title')}
            </h2>
            <p className="text-base text-[#8896AB] mb-4 leading-relaxed">
              {ts(t, 'aiBoard.core.subtitle')}
            </p>
            <p className="text-sm text-[#4A5A73] mb-8 leading-relaxed">
              {ts(t, 'aiBoard.core.arch.desc')}
            </p>

            {/* Spec Table */}
            <div className="core-spec-table rounded-xl overflow-hidden border border-[rgba(136,150,171,0.1)] mb-10">
              {specs.map((spec, i) => (
                <div
                  key={i}
                  className="core-spec-row flex items-center justify-between py-3 px-4 border-b border-[rgba(136,150,171,0.08)] last:border-b-0"
                  style={{
                    background: spec.highlight ? 'rgba(0,180,216,0.05)' : 'transparent',
                  }}
                >
                  <span className="text-sm text-[#8896AB]">{ts(t, spec.key)}</span>
                  <span className="text-sm font-mono text-[#E8ECF2] font-medium text-right">{ts(t, spec.val)}</span>
                </div>
              ))}
            </div>

            {/* Architecture Diagram */}
            <div className="arch-diagram">
              <h3 className="text-lg font-semibold text-[#E8ECF2] mb-4 flex items-center gap-2">
                <Layers size={20} className="text-[#00B4D8]" />
                {ts(t, 'aiBoard.arch.title')}
              </h3>
              <div className="flex flex-col items-center gap-0">
                {/* Layer 3 - Extension */}
                <div className="arch-layer w-full rounded-lg p-4 border border-[rgba(0,180,216,0.2)] text-center" style={{ background: 'rgba(0,180,216,0.05)' }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <CircuitBoard size={18} className="text-[#00B4D8]" />
                    <span className="text-sm font-semibold text-[#E8ECF2]">{ts(t, 'aiBoard.arch.layer3')}</span>
                    <span className="text-xs text-[#4A5A73]">{ts(t, 'aiBoard.arch.layer3.en')}</span>
                  </div>
                  <span className="text-xs text-[#8896AB]">{ts(t, 'aiBoard.arch.layer3.desc')}</span>
                </div>
                {/* Connector */}
                <div className="arch-connector w-0.5 h-4 bg-[#00B4D8] origin-top" />
                {/* Layer 2 - Interface */}
                <div className="arch-layer w-full rounded-lg p-4 border border-[rgba(0,180,216,0.25)] text-center" style={{ background: 'rgba(0,180,216,0.08)' }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Cpu size={18} className="text-[#00B4D8]" />
                    <span className="text-sm font-semibold text-[#E8ECF2]">{ts(t, 'aiBoard.arch.layer2')}</span>
                    <span className="text-xs text-[#4A5A73]">{ts(t, 'aiBoard.arch.layer2.en')}</span>
                  </div>
                  <span className="text-xs text-[#8896AB]">{ts(t, 'aiBoard.arch.layer2.desc')}</span>
                </div>
                {/* Connector */}
                <div className="arch-connector w-0.5 h-4 bg-[#00B4D8] origin-top" />
                {/* Layer 1 - Core */}
                <div className="arch-layer w-full rounded-lg p-4 border border-[rgba(0,180,216,0.3)] text-center" style={{ background: 'rgba(0,180,216,0.12)' }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Zap size={18} className="text-[#00B4D8]" />
                    <span className="text-sm font-semibold text-[#E8ECF2]">{ts(t, 'aiBoard.arch.layer1')}</span>
                    <span className="text-xs text-[#4A5A73]">{ts(t, 'aiBoard.arch.layer1.en')}</span>
                  </div>
                  <span className="text-xs text-[#8896AB]">{ts(t, 'aiBoard.arch.layer1.desc')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/*  VISION CAPABILITIES SECTION                                        */
/* ------------------------------------------------------------------ */
function VisionSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.vision-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.vision-header', start: 'top 80%' },
      });
      gsap.fromTo('.vision-card-left', { opacity: 0, x: -50 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.vision-cards', start: 'top 80%' },
      });
      gsap.fromTo('.vision-card-right', { opacity: 0, x: 50 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: '.vision-cards', start: 'top 80%' },
      });
      gsap.fromTo('.vision-ai-box', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.vision-ai-box', start: 'top 85%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36"
      style={{ background: '#0A1628' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="vision-header text-center mb-16">
          <span className="section-badge justify-center mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.vision.badge.cn') : ts(t, 'aiBoard.vision.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2] mb-4">
            {ts(t, 'aiBoard.vision.title')}
          </h2>
          <p className="text-base text-[#8896AB] max-w-3xl mx-auto leading-relaxed">
            {ts(t, 'aiBoard.vision.subtitle')}
          </p>
        </div>

        {/* Camera Cards */}
        <div className="vision-cards grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Camera 1 - Long Range */}
          <div
            className="vision-card-left rounded-xl p-6 md:p-8"
            style={{
              background: '#0F1D35',
              border: '1px solid rgba(0,180,216,0.12)',
              borderLeft: '3px solid #00B4D8',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(0,180,216,0.1)' }}
              >
                <Eye size={24} className="text-[#00B4D8]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam1.title')}</h3>
                <p className="text-xs text-[#4A5A73]">{ts(t, 'aiBoard.vision.cam1.subtitle')}</p>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam1.distance')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam1.target')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam1.interface')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam1.fps')}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-[rgba(136,150,171,0.1)]">
              <span className="text-xs text-[#8896AB]">{ts(t, 'aiBoard.vision.cam1.app')}</span>
            </div>
          </div>

          {/* Camera 2 - Close Range */}
          <div
            className="vision-card-right rounded-xl p-6 md:p-8"
            style={{
              background: '#0F1D35',
              border: '1px solid rgba(0,180,216,0.12)',
              borderLeft: '3px solid #00B4D8',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(0,180,216,0.1)' }}
              >
                <Focus size={24} className="text-[#00B4D8]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam2.title')}</h3>
                <p className="text-xs text-[#4A5A73]">{ts(t, 'aiBoard.vision.cam2.subtitle')}</p>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam2.distance')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam2.target')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam2.interface')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={14} className="text-[#00B4D8] shrink-0" />
                <span className="text-sm font-mono text-[#E8ECF2]">{ts(t, 'aiBoard.vision.cam2.fps')}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-[rgba(136,150,171,0.1)]">
              <span className="text-xs text-[#8896AB]">{ts(t, 'aiBoard.vision.cam2.app')}</span>
            </div>
          </div>
        </div>

        {/* AI Framework Box */}
        <div
          className="vision-ai-box rounded-xl p-6 flex flex-col md:flex-row items-center gap-4"
          style={{
            background: 'rgba(0,180,216,0.05)',
            border: '1px solid rgba(0,180,216,0.15)',
          }}
        >
          <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(0,180,216,0.1)' }}>
            <Brain size={24} className="text-[#00B4D8]" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold text-[#E8ECF2] mb-1">{ts(t, 'aiBoard.vision.ai.title')}</h4>
            <p className="text-sm text-[#8896AB]">{ts(t, 'aiBoard.vision.ai.desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  INDUSTRIAL INTERFACES SECTION                                      */
/* ------------------------------------------------------------------ */
function InterfacesSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.iface-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.iface-header', start: 'top 80%' },
      });
      gsap.fromTo('.iface-item', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: '.iface-grid', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const interfaces = [
    { icon: CircuitBoard, name: 'aiBoard.iface.uart.name', desc: 'aiBoard.iface.uart.desc' },
    { icon: Radio, name: 'aiBoard.iface.can.name', desc: 'aiBoard.iface.can.desc' },
    { icon: EthernetPort, name: 'aiBoard.iface.eth.name', desc: 'aiBoard.iface.eth.desc' },
    { icon: Usb, name: 'aiBoard.iface.usb.name', desc: 'aiBoard.iface.usb.desc' },
    { icon: Power, name: 'aiBoard.iface.power.name', desc: 'aiBoard.iface.power.desc' },
    { icon: Camera, name: 'aiBoard.iface.mipi.name', desc: 'aiBoard.iface.mipi.desc' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36"
      style={{ background: '#050A14' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="iface-header text-center mb-16">
          <span className="section-badge justify-center mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.iface.badge.cn') : ts(t, 'aiBoard.iface.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2] mb-4">
            {ts(t, 'aiBoard.iface.title')}
          </h2>
          <p className="text-base text-[#8896AB] max-w-3xl mx-auto leading-relaxed">
            {ts(t, 'aiBoard.iface.subtitle')}
          </p>
        </div>

        {/* Interface Grid */}
        <div className="iface-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
          {interfaces.map((iface, i) => (
            <div
              key={i}
              className="iface-item flex items-start gap-4 p-6 border-b border-[rgba(136,150,171,0.1)] sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 transition-colors duration-300 hover:bg-[rgba(0,180,216,0.03)]"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(0,180,216,0.08)' }}>
                <iface.icon size={20} className="text-[#00B4D8]" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-[#E8ECF2] mb-1">{ts(t, iface.name)}</h4>
                <p className="text-sm text-[#8896AB]">{ts(t, iface.desc)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SOFTWARE SUPPORT SECTION                                           */
/* ------------------------------------------------------------------ */
function SoftwareSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.sw-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.sw-header', start: 'top 80%' },
      });
      gsap.fromTo('.sw-card', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.sw-cards', start: 'top 80%' },
      });
      gsap.fromTo('.sw-flash', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.sw-flash', start: 'top 85%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const cards = [
    {
      icon: Monitor,
      title: 'aiBoard.sw.card1.title',
      desc: 'aiBoard.sw.card1.desc',
      tags: ['aiBoard.sw.card1.tag1', 'aiBoard.sw.card1.tag2', 'aiBoard.sw.card1.tag3'],
    },
    {
      icon: Brain,
      title: 'aiBoard.sw.card2.title',
      desc: 'aiBoard.sw.card2.desc',
      tags: ['aiBoard.sw.card2.tag1', 'aiBoard.sw.card2.tag2', 'aiBoard.sw.card2.tag3', 'aiBoard.sw.card2.tag4'],
    },
    {
      icon: Code,
      title: 'aiBoard.sw.card3.title',
      desc: 'aiBoard.sw.card3.desc',
      tags: ['aiBoard.sw.card3.tag1', 'aiBoard.sw.card3.tag2', 'aiBoard.sw.card3.tag3'],
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28"
      style={{ background: '#0A1628' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="sw-header text-center mb-14">
          <span className="section-badge justify-center mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.sw.badge.cn') : ts(t, 'aiBoard.sw.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2]">
            {ts(t, 'aiBoard.sw.title')}
          </h2>
        </div>

        {/* Software Cards */}
        <div className="sw-cards grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {cards.map((card, i) => (
            <div
              key={i}
              className="sw-card rounded-xl p-6 md:p-8 transition-all duration-300 hover:border-[rgba(0,180,216,0.25)] hover:bg-[rgba(0,180,216,0.03)]"
              style={{
                background: 'rgba(15,29,53,0.5)',
                border: '1px solid rgba(136,150,171,0.12)',
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                style={{ background: 'rgba(0,180,216,0.08)' }}
              >
                <card.icon size={24} className="text-[#00B4D8]" />
              </div>
              <h3 className="text-lg font-semibold text-[#E8ECF2] mb-3">{ts(t, card.title)}</h3>
              <p className="text-sm text-[#8896AB] mb-5 leading-relaxed">{ts(t, card.desc)}</p>
              <div className="flex flex-wrap gap-2">
                {card.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                    style={{
                      background: '#162544',
                      color: '#00B4D8',
                    }}
                  >
                    {ts(t, tag)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Flash Methods */}
        <div
          className="sw-flash rounded-xl p-6 flex flex-col md:flex-row items-center justify-center gap-6"
          style={{
            background: 'rgba(15,29,53,0.5)',
            border: '1px solid rgba(136,150,171,0.12)',
          }}
        >
          <h4 className="text-base font-semibold text-[#E8ECF2]">{ts(t, 'aiBoard.sw.flash.title')}:</h4>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: 'rgba(0,180,216,0.08)' }}>
              <HardDrive size={18} className="text-[#00B4D8]" />
              <span className="text-sm text-[#E8ECF2]">{ts(t, 'aiBoard.sw.flash.usb')}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: 'rgba(0,180,216,0.08)' }}>
              <Monitor size={18} className="text-[#00B4D8]" />
              <span className="text-sm text-[#E8ECF2]">{ts(t, 'aiBoard.sw.flash.online')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/*  RELIABILITY SECTION                                                */
/* ------------------------------------------------------------------ */
function ReliabilitySection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.rel-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.rel-header', start: 'top 80%' },
      });
      gsap.fromTo('.rel-card', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.rel-grid', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const cards = [
    {
      icon: Thermometer,
      title: 'aiBoard.rel.card1.title',
      subtitle: 'aiBoard.rel.card1.subtitle',
      desc: 'aiBoard.rel.card1.desc',
    },
    {
      icon: Shield,
      title: 'aiBoard.rel.card2.title',
      subtitle: 'aiBoard.rel.card2.subtitle',
      desc: 'aiBoard.rel.card2.desc',
      list: 'aiBoard.rel.card2.list',
    },
    {
      icon: Activity,
      title: 'aiBoard.rel.card3.title',
      subtitle: 'aiBoard.rel.card3.subtitle',
      desc: 'aiBoard.rel.card3.desc',
    },
    {
      icon: Lock,
      title: 'aiBoard.rel.card4.title',
      subtitle: 'aiBoard.rel.card4.subtitle',
      desc: 'aiBoard.rel.card4.desc',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28"
      style={{ background: '#050A14' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="rel-header text-center mb-14">
          <span className="section-badge justify-center mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.rel.badge.cn') : ts(t, 'aiBoard.rel.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2]">
            {ts(t, 'aiBoard.rel.title')}
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="rel-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="rel-card rounded-xl p-6 transition-all duration-300 hover:border-[rgba(0,180,216,0.2)] hover:bg-[rgba(0,180,216,0.03)]"
              style={{
                background: 'transparent',
                border: '1px solid rgba(136,150,171,0.12)',
              }}
            >
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                style={{ background: 'rgba(0,180,216,0.08)' }}
              >
                <card.icon size={22} className="text-[#00B4D8]" />
              </div>
              <h3 className="text-lg font-semibold text-[#E8ECF2] mb-1">{ts(t, card.title)}</h3>
              <p className="text-xs text-[#00B4D8] mb-3 font-medium">{ts(t, card.subtitle)}</p>
              <p className="text-sm text-[#8896AB] leading-relaxed">{ts(t, card.desc)}</p>
              {card.list && (
                <p className="text-xs text-[#4A5A73] mt-3 pt-3 border-t border-[rgba(136,150,171,0.1)]">
                  {ts(t, card.list)}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  COMPARISON SECTION                                                 */
/* ------------------------------------------------------------------ */
function ComparisonSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.comp-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.comp-header', start: 'top 80%' },
      });
      gsap.fromTo('.comp-row', { opacity: 0, x: -15 }, {
        opacity: 1, x: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: '.comp-table', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const rows = [
    { key: 'aiBoard.compare.row1', us: 'aiBoard.compare.row1.us', them: 'aiBoard.compare.row1.them', note: 'aiBoard.compare.row1.note', highlight: false },
    { key: 'aiBoard.compare.row2', us: 'aiBoard.compare.row2.us', them: 'aiBoard.compare.row2.them', note: 'aiBoard.compare.row2.note', highlight: false },
    { key: 'aiBoard.compare.row3', us: 'aiBoard.compare.row3.us', them: 'aiBoard.compare.row3.them', note: 'aiBoard.compare.row3.note', highlight: true },
    { key: 'aiBoard.compare.row4', us: 'aiBoard.compare.row4.us', them: 'aiBoard.compare.row4.them', note: 'aiBoard.compare.row4.note', highlight: true },
    { key: 'aiBoard.compare.row5', us: 'aiBoard.compare.row5.us', them: 'aiBoard.compare.row5.them', note: 'aiBoard.compare.row5.note', highlight: true },
    { key: 'aiBoard.compare.row6', us: 'aiBoard.compare.row6.us', them: 'aiBoard.compare.row6.them', note: 'aiBoard.compare.row6.note', highlight: true },
    { key: 'aiBoard.compare.row7', us: 'aiBoard.compare.row7.us', them: 'aiBoard.compare.row7.them', note: 'aiBoard.compare.row7.note', highlight: true },
    { key: 'aiBoard.compare.row8', us: 'aiBoard.compare.row8.us', them: 'aiBoard.compare.row8.them', note: 'aiBoard.compare.row8.note', highlight: true },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28"
      style={{ background: '#0A1628' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="comp-header text-center mb-14">
          <span className="section-badge justify-center mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.compare.badge.cn') : ts(t, 'aiBoard.compare.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2] mb-4">
            {ts(t, 'aiBoard.compare.title')}
          </h2>
          <p className="text-base text-[#8896AB] max-w-2xl mx-auto">
            {ts(t, 'aiBoard.compare.subtitle')}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="comp-table overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-[rgba(0,180,216,0.2)]">
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#8896AB]">{lang === 'zh' ? '特性' : 'Feature'}</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#00B4D8]">{ts(t, 'aiBoard.compare.colUs')}</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#8896AB]">{ts(t, 'aiBoard.compare.colThem')}</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#4A5A73]">{ts(t, 'aiBoard.compare.colNote')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="comp-row border-b border-[rgba(136,150,171,0.08)] transition-colors duration-200 hover:bg-[rgba(0,180,216,0.02)]"
                  style={{
                    background: row.highlight ? 'rgba(0,180,216,0.04)' : 'transparent',
                  }}
                >
                  <td className="py-3.5 px-4 text-sm font-medium text-[#E8ECF2]">{ts(t, row.key)}</td>
                  <td className="py-3.5 px-4 text-sm font-mono" style={{ color: row.highlight ? '#00B4D8' : '#E8ECF2' }}>
                    {ts(t, row.us)}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-[#8896AB]">{ts(t, row.them)}</td>
                  <td className="py-3.5 px-4 text-sm font-medium" style={{ color: row.highlight ? '#00B4D8' : '#4A5A73' }}>
                    {ts(t, row.note)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-[#4A5A73] mt-6">
          {ts(t, 'aiBoard.compare.disclaimer')}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  APPLICATIONS SECTION                                               */
/* ------------------------------------------------------------------ */
function ApplicationsSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.app-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.app-header', start: 'top 80%' },
      });
      gsap.fromTo('.app-pill', { opacity: 0, scale: 0.9 }, {
        opacity: 1, scale: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.app-pills', start: 'top 85%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  const apps = [
    { key: 'aiBoard.app.1', icon: Target },
    { key: 'aiBoard.app.2', icon: Brain },
    { key: 'aiBoard.app.3', icon: Shield },
    { key: 'aiBoard.app.4', icon: Microscope },
    { key: 'aiBoard.app.5', icon: Navigation },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28"
      style={{ background: '#050A14' }}
    >
      <div className="rz-container">
        {/* Header */}
        <div className="app-header text-center mb-14">
          <span className="section-badge justify-center mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.app.badge.cn') : ts(t, 'aiBoard.app.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2]">
            {ts(t, 'aiBoard.app.title')}
          </h2>
        </div>

        {/* Application Pills */}
        <div className="app-pills flex flex-wrap justify-center gap-4">
          {apps.map((app, i) => (
            <div
              key={i}
              className="app-pill flex items-center gap-3 px-6 py-3.5 rounded-xl transition-all duration-300 hover:scale-105 hover:border-[rgba(0,180,216,0.3)]"
              style={{
                background: 'rgba(15,29,53,0.6)',
                border: '1px solid rgba(0,180,216,0.15)',
              }}
            >
              <app.icon size={20} className="text-[#00B4D8]" />
              <span className="text-sm font-medium text-[#E8ECF2]">{ts(t, app.key)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA SECTION                                                        */
/* ------------------------------------------------------------------ */
function CTASection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-content', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-content', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)',
      }}
    >
      {/* Cyan radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.06) 0%, transparent 70%)' }}
      />

      <div className="rz-container relative z-10">
        <div className="cta-content text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF2] mb-4">
            {lang === 'zh' ? ts(t, 'aiBoard.cta.badge') : ts(t, 'aiBoard.cta.badge.en')}
          </h2>
          <p className="text-base text-[#8896AB] mb-10 leading-relaxed">
            {lang === 'zh' ? ts(t, 'aiBoard.cta.desc') : ts(t, 'aiBoard.cta.desc.en')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate(lang === 'en' ? '/en/contact' : '/contact')}
              className="btn-primary"
            >
              <MessageSquare size={18} />
              {lang === 'zh' ? ts(t, 'aiBoard.cta.primary') : ts(t, 'aiBoard.cta.primary.en')}
            </button>
            <button className="btn-secondary">
              <Download size={18} />
              {lang === 'zh' ? ts(t, 'aiBoard.cta.secondary') : ts(t, 'aiBoard.cta.secondary.en')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN PAGE COMPONENT                                                */
/* ------------------------------------------------------------------ */
export default function AIBoard() {
  return (
    <div className="relative">
      <HeroSection />
      <CoreProductSection />
      <VisionSection />
      <InterfacesSection />
      <SoftwareSection />
      <ReliabilitySection />
      <ComparisonSection />
      <ApplicationsSection />
      <CTASection />
    </div>
  );
}
