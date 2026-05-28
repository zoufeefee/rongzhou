import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n';
import SpecTable from '@/components/SpecTable';
import {
  Layers,
  ArrowUpDown,
  Radar,
  Waves,
  ChevronRight,
  Flame,
  Satellite,
  Plane,
  Car,
  Ship,
  Shield,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const radarModels = [
  { model: 'RZA-X64', array: '8×8', scan: '±30°', eirp: '≥67.5', gt: '≥-5.5', power: '80W', highlight: false },
  { model: 'RZA-X128', array: '16×8', scan: '±45°/±30°', eirp: '≥73.5', gt: '≥-2.5', power: '150W', highlight: false },
  { model: 'RZA-X256', array: '16×16', scan: '±45°', eirp: '≥79', gt: '≥0', power: '350W', highlight: true },
  { model: 'RZA-X384', array: '24×16/16×24', scan: '±45°', eirp: '≥82.5', gt: '≥2.3', power: '—', highlight: false },
  { model: 'RZA-X512', array: '32×16', scan: '±45°', eirp: '≥85', gt: '≥3.5', power: '—', highlight: false },
  { model: 'RZA-X576', array: '24×24', scan: '±45°', eirp: '≥86', gt: '≥4', power: '—', highlight: false },
  { model: 'RZA-X1024', array: '32×32', scan: '±45°', eirp: '≥91', gt: '≥6.5', power: '—', highlight: false },
];

const demoBoards = [
  {
    title: 'X波段4通道验证板',
    titleEn: 'X-Band 4-Channel',
    specs: [
      { param: '频率范围', paramEn: 'Frequency', value: '8~12GHz' },
      { param: '通道数', paramEn: 'Channels', value: '4' },
      { param: '尺寸', paramEn: 'Dimensions', value: '100×55×26mm' },
      { param: '供电', paramEn: 'Power Supply', value: '+12V DC' },
      { param: '应用场景', paramEn: 'Applications', value: '算法验证、教学实验、原型开发' },
    ],
  },
  {
    title: 'Ku波段4通道验证板',
    titleEn: 'Ku-Band 4-Channel',
    specs: [
      { param: '频率范围', paramEn: 'Frequency', value: '12~18GHz' },
      { param: '通道数', paramEn: 'Channels', value: '4' },
      { param: '尺寸', paramEn: 'Dimensions', value: '100×55×26mm' },
      { param: '供电', paramEn: 'Power Supply', value: '+12V DC' },
      { param: '应用场景', paramEn: 'Applications', value: '算法验证、教学实验、原型开发' },
    ],
  },
  {
    title: 'X波段16通道验证板',
    titleEn: 'X-Band 16-Channel',
    specs: [
      { param: '频率范围', paramEn: 'Frequency', value: '8~12GHz' },
      { param: '通道数', paramEn: 'Channels', value: '16' },
      { param: '尺寸', paramEn: 'Dimensions', value: '160×160×26mm' },
      { param: '供电', paramEn: 'Power Supply', value: '+15V DC' },
      { param: '应用场景', paramEn: 'Applications', value: '中等规模验证、阵列算法验证' },
    ],
  },
];

const satcomProducts = [
  {
    title: 'Ka1024发射 / Ka-Band TX Terminal',
    titleEn: 'Ka1024 Transmit Terminal',
    image: '/product-satcom-terminal.jpg',
    specs: [
      { param: '频率', paramEn: 'Frequency', value: '27.5~31GHz' },
      { param: '通道数', paramEn: 'Channels', value: '1024' },
      { param: 'EIRP', paramEn: 'EIRP', value: '≥41dBW@0°', highlight: true },
      { param: '扫描范围', paramEn: 'Scan Range', value: '0°~70°' },
      { param: '重量', paramEn: 'Weight', value: '≤0.4kg', highlight: true },
      { param: '功耗', paramEn: 'Power', value: '≤110W' },
      { param: '应用', paramEn: 'Applications', value: '低轨卫星、机载卫通' },
    ],
  },
  {
    title: 'Ka1024接收 / Ka-Band RX Terminal',
    titleEn: 'Ka1024 Receive Terminal',
    image: '/product-satcom-terminal.jpg',
    specs: [
      { param: '频率', paramEn: 'Frequency', value: '17.7~21.2GHz' },
      { param: '通道数', paramEn: 'Channels', value: '1024' },
      { param: 'G/T', paramEn: 'G/T', value: '≤28dB/K@0°', highlight: true },
      { param: '重量', paramEn: 'Weight', value: '≤0.8kg', highlight: true },
      { param: '功耗', paramEn: 'Power', value: '≤55W' },
      { param: '应用', paramEn: 'Applications', value: '低轨星座地面站' },
    ],
  },
  {
    title: 'Ku768接收 / Ku-Band RX Terminal',
    titleEn: 'Ku768 Receive Terminal',
    image: '/product-satcom-terminal.jpg',
    specs: [
      { param: '频率', paramEn: 'Frequency', value: '10.7~12.7GHz' },
      { param: '通道数', paramEn: 'Channels', value: '768' },
      { param: 'G/T', paramEn: 'G/T', value: '9dB/K@0°', highlight: true },
      { param: '重量', paramEn: 'Weight', value: '1.5kg', highlight: true },
      { param: '功耗', paramEn: 'Power', value: '≤70W' },
      { param: '应用', paramEn: 'Applications', value: '车载动中通、船载卫通' },
    ],
  },
];

const applications = [
  { icon: Satellite, label: '低轨星座地面终端', labelEn: 'LEO Ground Terminal' },
  { icon: Radar, label: '无人系统雷达', labelEn: 'UAV Radar Systems' },
  { icon: Car, label: '车载动中通', labelEn: 'Vehicle Mobile SATCOM' },
  { icon: Ship, label: '船载卫通', labelEn: 'Maritime SATCOM' },
  { icon: Plane, label: '机载通信', labelEn: 'Airborne Comms' },
  { icon: Shield, label: '要地安防', labelEn: 'Key Area Security' },
];

/* ------------------------------------------------------------------ */
/*  Section Header helper                                              */
/* ------------------------------------------------------------------ */
function SectionHeader({
  badge,
  title,
  titleEn,
  desc,
  descEn,
}: {
  badge: string;
  title: string;
  titleEn: string;
  desc?: string;
  descEn?: string;
}) {
  const { lang } = useI18n();
  return (
    <div className="text-center mb-12 md:mb-16">
      <span
        className="inline-block text-[12px] font-medium tracking-[0.08em] uppercase mb-3"
        style={{ color: '#E86A33' }}
      >
        {badge}
      </span>
      <h2
        className="text-[28px] md:text-[40px] font-bold mb-3"
        style={{ color: '#E8ECF2', letterSpacing: '-0.01em', lineHeight: 1.15 }}
      >
        {lang === 'en' ? titleEn : title}
      </h2>
      {desc && (
        <p className="text-[15px] md:text-[16px] max-w-[640px] mx-auto" style={{ color: '#8896AB', lineHeight: 1.7 }}>
          {lang === 'en' ? descEn : desc}
        </p>
      )}
      <div className="w-[60px] h-[3px] mx-auto mt-4" style={{ background: '#E86A33' }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tech Card                                                          */
/* ------------------------------------------------------------------ */
function TechCard({
  icon: Icon,
  title,
  titleEn,
  desc,
  descEn,
  spec,
  specEn,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  spec: string;
  specEn: string;
}) {
  const { lang } = useI18n();
  return (
    <div
      className="rounded-xl p-8 transition-all duration-300"
      style={{
        background: 'transparent',
        border: '1px solid rgba(136,150,171,0.15)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(136,150,171,0.3)';
        (e.currentTarget as HTMLDivElement).style.background = 'rgba(232,106,51,0.03)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(136,150,171,0.15)';
        (e.currentTarget as HTMLDivElement).style.background = 'transparent';
      }}
    >
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
        style={{ background: 'rgba(232,106,51,0.1)' }}
      >
        <Icon size={24} style={{ color: '#E86A33' }} />
      </div>
      <h4 className="text-[18px] font-semibold mb-3" style={{ color: '#E8ECF2' }}>
        {lang === 'en' ? titleEn : title}
      </h4>
      <p className="text-[14px] leading-relaxed mb-4" style={{ color: '#8896AB' }}>
        {lang === 'en' ? descEn : desc}
      </p>
      <div
        className="text-[12px] font-medium"
        style={{ color: '#E86A33', fontFamily: "'JetBrains Mono', monospace" }}
      >
        {lang === 'en' ? specEn : spec}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main PhasedArray Page                                              */
/* ------------------------------------------------------------------ */
export default function PhasedArray() {
  const { lang } = useI18n();

  const heroRef = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const satcomRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Hero */
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll('.hero-animate');
        gsap.fromTo(
          els,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power4.out' }
        );
      }

      /* Tech cards */
      if (techRef.current) {
        const cards = techRef.current.querySelectorAll('.tech-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: techRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      }

      /* Demo cards */
      if (demoRef.current) {
        const cards = demoRef.current.querySelectorAll('.demo-card');
        gsap.fromTo(
          cards,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: demoRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      }

      /* Featured X256 */
      if (radarRef.current) {
        const featured = radarRef.current.querySelector('.featured-card');
        if (featured) {
          gsap.fromTo(
            featured,
            { opacity: 0, scale: 0.96 },
            {
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: { trigger: featured, start: 'top 80%', toggleActions: 'play none none none' },
            }
          );
        }

        /* Table rows */
        const rows = radarRef.current.querySelectorAll('.spec-row');
        gsap.fromTo(
          rows,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: radarRef.current.querySelector('table'), start: 'top 85%', toggleActions: 'play none none none' },
          }
        );

        /* 1D cards */
        const d1cards = radarRef.current.querySelectorAll('.d1-card');
        gsap.fromTo(
          d1cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: d1cards[0]?.parentElement, start: 'top 90%', toggleActions: 'play none none none' },
          }
        );
      }

      /* Satcom */
      if (satcomRef.current) {
        const cards = satcomRef.current.querySelectorAll('.satcom-card');
        gsap.fromTo(
          cards,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: satcomRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      }

      /* Apps */
      if (appsRef.current) {
        const tags = appsRef.current.querySelectorAll('.app-tag');
        gsap.fromTo(
          tags,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: appsRef.current, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      }

      /* CTA */
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  /* Breadcrumb helper */
  const breadcrumb = lang === 'en'
    ? 'Home → Products → Phased Array'
    : '首页 → 产品中心 → 相控阵天线';

  return (
    <div>
      {/* ================================================================ */}
      {/* SECTION 1: HERO                                                  */}
      {/* ================================================================ */}
      <section
        className="relative flex items-center overflow-hidden"
        style={{ minHeight: '60vh', background: '#050A14' }}
      >
        <img
          src="/product-phased-array-hero.jpg"
          alt="Phased Array Antenna"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(5,10,20,0.85) 0%, rgba(5,10,20,0.5) 60%, transparent 100%)' }}
        />

        <div ref={heroRef} className="relative z-10 rz-container py-20 md:py-28 max-w-[55%]">
          <p className="hero-animate text-[13px] mb-4" style={{ color: '#4A5A73' }}>
            {breadcrumb}
          </p>
          <span
            className="hero-animate inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-medium tracking-wider mb-5 border"
            style={{ borderColor: '#E86A33', color: '#E86A33', background: 'rgba(232,106,51,0.15)' }}
          >
            CORE PRODUCT / {lang === 'en' ? 'Core Product' : '核心产品'}
          </span>

          <h1
            className="hero-animate text-[36px] md:text-[64px] font-bold mb-5"
            style={{ color: '#E8ECF2', letterSpacing: '-0.02em', lineHeight: 1.05 }}
          >
            {lang === 'en' ? 'Phased Array Antenna' : '相控阵天线'}
          </h1>

          <p
            className="hero-animate text-[15px] md:text-[18px] mb-8 max-w-[600px]"
            style={{ color: '#8896AB', lineHeight: 1.7 }}
          >
            {lang === 'en'
              ? 'Based on multi-layer lamination, high-frequency interconnect, fast beam control and analog-digital beamforming, providing a full range of phased array products from DEMO verification to satellite terminals, covering X-band to Ka-band'
              : '基于多层混压、高频垂直互联、快速波束控制与数模波束成形核心技术，提供从DEMO验证到卫通终端的全系列相控阵产品，覆盖X波段至Ka频段'
            }
          </p>

          {/* Key Highlights Row */}
          <div className="hero-animate flex flex-wrap items-center gap-4 md:gap-0">
            {[
              { num: '8~31GHz', label: lang === 'en' ? 'Frequency' : '频率覆盖' },
              { num: '64~1024', label: lang === 'en' ? 'Channels' : '规模弹性' },
              { num: '±45°', label: lang === 'en' ? 'Scan Range' : '扫描范围' },
              { num: '0.4kg~', label: lang === 'en' ? 'Lightweight' : '轻量化' },
            ].map((item, i, arr) => (
              <div key={i} className="flex items-center">
                <div className="px-4">
                  <div
                    className="text-[16px] md:text-[18px] font-bold"
                    style={{ color: '#E86A33', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {item.num}
                  </div>
                  <div className="text-[12px] md:text-[13px]" style={{ color: '#8896AB' }}>
                    {item.label}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:block w-px h-8" style={{ background: 'rgba(74,90,115,0.3)' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 2: CORE TECHNOLOGIES                                     */}
      {/* ================================================================ */}
      <section className="py-24 md:py-36" style={{ background: '#050A14' }}>
        <div className="rz-container">
          <SectionHeader
            badge="CORE TECHNOLOGY / 核心技术"
            title="四大核心技术"
            titleEn="Four Core Technologies"
          />
          <div ref={techRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="tech-card">
              <TechCard
                icon={Layers}
                title="多层混压技术"
                titleEn="Multi-layer Lamination"
                desc="采用高频板材多层混压工艺，实现射频走线与控制信号的高效集成，保证高频信号完整性与一致性"
                descEn="High-frequency PCB multi-layer lamination process, achieving efficient integration of RF traces and control signals, ensuring signal integrity and consistency"
                spec="支持10层以上混压"
                specEn="10+ layer lamination"
              />
            </div>
            <div className="tech-card">
              <TechCard
                icon={ArrowUpDown}
                title="高频垂直互联"
                titleEn="High-frequency Interconnect"
                desc="微孔电镀与盲埋孔技术，实现层间高频信号低损耗垂直互联，驻波系数≤1.5"
                descEn="Microvia plating and blind/buried via technology for low-loss high-frequency vertical interconnect between layers, VSWR ≤1.5"
                spec="频段覆盖X/Ku/Ka"
                specEn="X/Ku/Ka bands"
              />
            </div>
            <div className="tech-card">
              <TechCard
                icon={Radar}
                title="快速波束控制"
                titleEn="Fast Beam Control"
                desc="基于FPGA的高速波束控制算法，支持μs级波束切换，支持跳频抗干扰与波束自适应"
                descEn="FPGA-based high-speed beam control algorithm, supporting μs-level beam switching, frequency hopping anti-jamming and adaptive beamforming"
                spec="μs级切换速度"
                specEn="μs-level switching"
              />
            </div>
            <div className="tech-card">
              <TechCard
                icon={Waves}
                title="数模波束成形"
                titleEn="Analog-Digital BF"
                desc="支持模拟与数字波束成形混合架构，灵活权衡系统复杂度与性能指标，适配不同应用场景"
                descEn="Hybrid analog-digital beamforming architecture, flexibly balancing system complexity and performance for different application scenarios"
                spec="混合BF架构"
                specEn="Hybrid BF architecture"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 3: DEMO VERIFICATION BOARDS                              */}
      {/* ================================================================ */}
      <section id="demo" className="py-24 md:py-36" style={{ background: '#0A1628' }}>
        <div className="rz-container">
          <SectionHeader
            badge="SERIES 1 / 系列一"
            title="DEMO验证板系列"
            titleEn="DEMO Verification Boards"
            desc="面向研发验证与快速原型设计的紧凑型相控阵开发板，加速从概念到验证的迭代周期"
            descEn="Compact phased array development boards for R&D verification and rapid prototyping, accelerating the iteration cycle from concept to validation"
          />
          <div ref={demoRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoBoards.map((board, i) => (
              <div
                key={i}
                className="demo-card rounded-xl overflow-hidden transition-all duration-300"
                style={{
                  background: 'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
                  border: '1px solid rgba(232,106,51,0.1)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(232,106,51,0.3)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(232,106,51,0.1)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/product-demo-board.jpg"
                    alt={lang === 'en' ? board.titleEn : board.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-[16px] font-semibold mb-3" style={{ color: '#E8ECF2' }}>
                    {lang === 'en' ? board.titleEn : board.title}
                  </h4>
                  <SpecTable rows={board.specs} lang={lang} animate={false} />
                  <button
                    className="inline-flex items-center gap-1 mt-4 text-[13px] font-medium transition-colors hover:opacity-80"
                    style={{ color: '#E86A33' }}
                  >
                    {lang === 'en' ? 'Get Specs' : '获取详细规格'}
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 4: RADAR ARRAY SERIES                                    */}
      {/* ================================================================ */}
      <section id="radar" className="py-24 md:py-36" style={{ background: '#050A14' }}>
        <div className="rz-container" ref={radarRef}>
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <span
              className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] uppercase mb-3 px-4 py-1.5 rounded-full border"
              style={{ borderColor: '#E86A33', color: '#E86A33' }}
            >
              SERIES 2 / 系列二 — {lang === 'en' ? 'FLAGSHIP' : '旗舰产品'}
            </span>
            <h2
              className="text-[28px] md:text-[40px] font-bold mb-3"
              style={{ color: '#E8ECF2', letterSpacing: '-0.01em', lineHeight: 1.15 }}
            >
              {lang === 'en' ? 'Phased Array Radar Arrays' : '相控阵雷达阵面系列'}
            </h2>
            <p className="text-[15px] md:text-[16px] max-w-[700px] mx-auto" style={{ color: '#8896AB', lineHeight: 1.7 }}>
              {lang === 'en'
                ? 'X-band series radar arrays, covering 64 to 1024 channels, four generations of iterative optimization, meeting multi-scenario requirements from low-altitude detection to long-range surveillance'
                : 'X波段系列化雷达阵面，覆盖64通道至1024通道，四代迭代优化，满足从低空探测到远距离监视的多场景需求'
              }
            </p>
            <div className="w-[60px] h-[3px] mx-auto mt-4" style={{ background: '#E86A33' }} />
          </div>

          {/* Featured X256 Product */}
          <div
            className="featured-card relative w-full rounded-2xl overflow-hidden mb-10"
            style={{ minHeight: 320 }}
          >
            <img
              src="/product-radar-array.jpg"
              alt="RZA-X256"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, rgba(5,10,20,0.92) 0%, rgba(5,10,20,0.5) 50%, rgba(5,10,20,0.2) 100%)' }}
            />
            <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-12">
              <span
                className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full text-[12px] font-medium tracking-wider mb-4 border"
                style={{ borderColor: '#E86A33', color: '#E86A33', background: 'rgba(232,106,51,0.15)' }}
              >
                <Flame size={14} />
                STAR PRODUCT / {lang === 'en' ? 'Bestseller' : '爆款产品'}
              </span>
              <h3
                className="text-[24px] md:text-[32px] font-bold mb-3"
                style={{ color: '#E8ECF2' }}
              >
                X256 — 16×16{lang === 'en' ? ' Phased Array Radar' : '阵元相控阵雷达阵面'}
              </h3>
              <div
                className="flex flex-wrap items-center gap-3 md:gap-6 mb-4 text-[14px]"
                style={{ color: '#E86A33', fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span>EIRP≥79dBm</span>
                <span className="hidden md:inline" style={{ color: '#4A5A73' }}>|</span>
                <span>G/T≥0dB/K</span>
                <span className="hidden md:inline" style={{ color: '#4A5A73' }}>|</span>
                <span>350W</span>
                <span className="hidden md:inline" style={{ color: '#4A5A73' }}>|</span>
                <span>±45°</span>
              </div>
              <p className="text-[14px] max-w-[480px]" style={{ color: '#8896AB', lineHeight: 1.7 }}>
                {lang === 'en'
                  ? 'Flagship product refined through four generations of iterative optimization, delivering the optimal balance of performance and cost'
                  : '经过四代迭代优化的旗舰产品，综合性能与成本的最优平衡点'
                }
              </p>
              {/* Generation badge */}
              <div
                className="inline-flex items-center gap-2 mt-4 self-start px-3 py-1 rounded-full text-[11px] font-medium"
                style={{ background: 'rgba(232,106,51,0.1)', color: '#E86A33' }}
              >
                <Layers size={12} />
                {lang === 'en' ? '4th Generation' : '四代进化'}
              </div>
            </div>
          </div>

          {/* Radar Spec Table */}
          <div
            className="rounded-xl overflow-hidden mb-10"
            style={{
              background: '#0F1D35',
              border: '1px solid rgba(232,106,51,0.1)',
            }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr style={{ background: '#162544' }}>
                    {[
                      lang === 'en' ? 'Model' : '型号',
                      lang === 'en' ? 'Array' : '阵元',
                      lang === 'en' ? 'Scan Angle' : '扫描角度',
                      'EIRP(dBm)',
                      'G/T(dB/K)',
                      lang === 'en' ? 'Power' : '功耗',
                    ].map((h, i) => (
                      <th
                        key={i}
                        className="px-4 py-3 text-[12px] font-medium tracking-wider uppercase"
                        style={{ color: '#E86A33' }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {radarModels.map((m, i) => (
                    <tr
                      key={i}
                      className="spec-row border-b last:border-b-0 transition-colors"
                      style={{
                        borderColor: 'rgba(136,150,171,0.08)',
                        background: m.highlight ? 'rgba(232,106,51,0.08)' : 'transparent',
                      }}
                    >
                      <td
                        className="px-4 py-3 text-[13px] font-semibold"
                        style={{ color: m.highlight ? '#E86A33' : '#E8ECF2' }}
                      >
                        {m.model}
                      </td>
                      <td
                        className="px-4 py-3 text-[13px]"
                        style={{ color: '#E8ECF2', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {m.array}
                      </td>
                      <td className="px-4 py-3 text-[13px]" style={{ color: '#8896AB' }}>
                        {m.scan}
                      </td>
                      <td
                        className="px-4 py-3 text-[13px]"
                        style={{ color: '#E8ECF2', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {m.eirp}
                      </td>
                      <td
                        className="px-4 py-3 text-[13px]"
                        style={{ color: '#E8ECF2', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {m.gt}
                      </td>
                      <td
                        className="px-4 py-3 text-[13px]"
                        style={{ color: '#8896AB', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {m.power}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 1D Scanning Series */}
          <div className="mt-12">
            <h3 className="text-[20px] font-semibold mb-2" style={{ color: '#E8ECF2' }}>
              {lang === 'en' ? '1D Scanning Series' : '一维扫描系列'}
            </h3>
            <p className="text-[14px] mb-6" style={{ color: '#8896AB' }}>
              {lang === 'en'
                ? '32/48/64-channel 1D scanning arrays, 25% transmit duty cycle, suitable for azimuth scanning with fixed elevation'
                : '32/48/64通道一维扫描阵面，发射占空比25%，适用于方位扫描固定俯仰场景'
              }
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { ch: '32ch', duty: '25%', note: lang === 'en' ? 'Compact' : '紧凑型' },
                { ch: '48ch', duty: '25%', note: lang === 'en' ? 'Balanced' : '均衡型' },
                { ch: '64ch', duty: '25%', note: lang === 'en' ? 'Extended' : '扩展型' },
              ].map((d, i) => (
                <div
                  key={i}
                  className="d1-card rounded-lg p-5"
                  style={{
                    background: '#0A1628',
                    border: '1px solid rgba(136,150,171,0.15)',
                  }}
                >
                  <div
                    className="text-[18px] font-bold mb-1"
                    style={{ color: '#E86A33', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {d.ch}
                  </div>
                  <div className="text-[13px] mb-2" style={{ color: '#E8ECF2' }}>
                    {lang === 'en' ? '1D Scanning Array' : '一维扫描阵面'}
                  </div>
                  <div className="flex items-center gap-2 text-[12px]" style={{ color: '#4A5A73' }}>
                    <span>{d.duty} {lang === 'en' ? 'Duty Cycle' : '占空比'}</span>
                    <span>·</span>
                    <span>{d.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 5: SATELLITE COMMUNICATION                               */}
      {/* ================================================================ */}
      <section id="satcom" className="py-24 md:py-36" style={{ background: '#0A1628' }}>
        <div className="rz-container">
          <SectionHeader
            badge="SERIES 3 / 系列三"
            title="卫通相控阵天线"
            titleEn="Satellite Communication Arrays"
            desc="Ka/Ku频段低剖面卫通终端，面向低轨星座地面终端、车载动中通、船载/机载卫通与固定地面站"
            descEn="Ka/Ku-band low-profile satellite terminals for LEO constellation ground stations, vehicle mobile SATCOM, maritime/airborne communications and fixed ground stations"
          />
          <div ref={satcomRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {satcomProducts.map((prod, i) => (
              <div
                key={i}
                className="satcom-card rounded-xl overflow-hidden transition-all duration-300"
                style={{
                  background: 'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
                  border: '1px solid rgba(232,106,51,0.1)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(232,106,51,0.3)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(232,106,51,0.1)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={prod.image}
                    alt={lang === 'en' ? prod.titleEn : prod.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-[16px] font-semibold mb-3" style={{ color: '#E8ECF2' }}>
                    {lang === 'en' ? prod.titleEn : prod.title}
                  </h4>
                  <SpecTable rows={prod.specs} lang={lang} animate={false} />
                  <button
                    className="inline-flex items-center gap-1 mt-4 text-[13px] font-medium transition-colors hover:opacity-80"
                    style={{ color: '#E86A33' }}
                  >
                    {lang === 'en' ? 'Get Specs' : '获取详细规格'}
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 6: APPLICATIONS                                          */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28" style={{ background: '#050A14' }}>
        <div className="rz-container">
          <SectionHeader
            badge="APPLICATIONS / 应用场景"
            title="相控阵天线应用"
            titleEn="Phased Array Applications"
          />
          <div
            ref={appsRef}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {applications.map((app, i) => (
              <div
                key={i}
                className="app-tag inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium transition-all duration-300 cursor-default border"
                style={{
                  borderColor: '#4A5A73',
                  color: '#8896AB',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = '#E86A33';
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(232,106,51,0.15)';
                  (e.currentTarget as HTMLDivElement).style.color = '#E86A33';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = '#4A5A73';
                  (e.currentTarget as HTMLDivElement).style.background = 'transparent';
                  (e.currentTarget as HTMLDivElement).style.color = '#8896AB';
                }}
              >
                <app.icon size={16} />
                {lang === 'en' ? app.labelEn : app.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 7: CTA                                                   */}
      {/* ================================================================ */}
      <section
        ref={ctaRef}
        className="py-20 md:py-24"
        style={{ background: 'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)' }}
      >
        <div className="rz-container text-center">
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(232,106,51,0.15) 0%, transparent 70%)',
            }}
          />
          <h2
            className="text-[24px] md:text-[32px] font-bold mb-4"
            style={{ color: '#E8ECF2' }}
          >
            {lang === 'en'
              ? 'Get Custom Phased Array Solutions'
              : '获取定制化相控阵技术方案'
          }
          </h2>
          <p className="text-[15px] max-w-[500px] mx-auto mb-8" style={{ color: '#8896AB' }}>
            {lang === 'en'
              ? 'Our engineering team provides full technical support from requirement analysis to solution design'
              : '我们的工程师团队可为您提供从需求分析到方案设计的全程技术支持'
            }
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={lang === 'en' ? '#/en/contact' : '#/contact'}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-[16px] font-semibold text-white transition-all duration-250 hover:scale-[1.03] hover:shadow-lg active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #E86A33 0%, #F27D4A 100%)',
                boxShadow: '0 4px 24px rgba(232,106,51,0.25)',
              }}
            >
              {lang === 'en' ? 'Technical Consultation' : '技术咨询'}
            </a>
            <button
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-[16px] font-medium transition-all duration-250 hover:scale-[1.03] active:scale-[0.98]"
              style={{
                border: '1.5px solid #E86A33',
                color: '#E86A33',
                background: 'transparent',
              }}
            >
              {lang === 'en' ? 'Download Catalog' : '下载产品手册'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
