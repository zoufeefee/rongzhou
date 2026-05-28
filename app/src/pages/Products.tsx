import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n';
import SpecTable from '@/components/SpecTable';
import {
  Layers,
  Cpu,
  Wifi,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
interface CategoryCardProps {
  badge: string;
  title: string;
  titleEn: string;
  desc: string;
  image: string;
  href: string;
  themeColor: string;
  subCards: {
    image: string;
    title: string;
    titleEn: string;
    specs: string;
    href: string;
  }[];
}

/* ------------------------------------------------------------------ */
/*  Category Card (full-width hero + sub-cards)                        */
/* ------------------------------------------------------------------ */
function CategoryCard({
  badge,
  title,
  titleEn,
  desc,
  image,
  href,
  themeColor,
  subCards,
}: CategoryCardProps) {
  const { lang } = useI18n();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
      if (cardsRef.current) {
            const cardEls = cardsRef.current.children;
            gsap.fromTo(
              cardEls,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: cardsRef.current,
                  start: 'top 85%',
                  toggleActions: 'play none none none',
                },
              }
            );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleNav = (url: string) => {
    if (url.startsWith('#')) {
      window.location.hash = url;
    } else {
      navigate(url);
    }
  };

  return (
    <div className="mb-24 md:mb-36">
      {/* Hero Card */}
      <div
        ref={heroRef}
        className="relative w-full rounded-2xl overflow-hidden mb-8"
        style={{ height: 400 }}
      >
        <img
          src={image}
          alt={lang === 'en' ? titleEn : title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, rgba(5,10,20,0.92) 0%, rgba(5,10,20,0.6) 50%, rgba(5,10,20,0.3) 100%)`,
          }}
        />
        <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-12 max-w-xl">
          <span
            className="inline-flex self-start items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-medium tracking-wider mb-4 border"
            style={{ borderColor: themeColor, color: themeColor }}
          >
            {badge}
          </span>
          <h3
            className="text-[28px] md:text-[36px] font-bold leading-tight mb-3"
            style={{ color: '#E8ECF2' }}
          >
            {lang === 'en' ? titleEn : title}
          </h3>
          <p
            className="text-[15px] leading-relaxed mb-6"
            style={{ color: '#8896AB' }}
          >
            {desc}
          </p>
          <button
            onClick={() => handleNav(href)}
            className="inline-flex items-center gap-2 self-start px-6 py-3 rounded-lg text-[15px] font-semibold transition-all duration-250 hover:scale-[1.03] active:scale-[0.98] group"
            style={{
              border: `1.5px solid ${themeColor}`,
              color: themeColor,
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = themeColor;
              (e.currentTarget as HTMLButtonElement).style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = themeColor;
            }}
          >
            {lang === 'en' ? 'View All' : '查看全部产品'}
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Sub Cards */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {subCards.map((card, i) => (
          <div
            key={i}
            onClick={() => handleNav(card.href)}
            className="relative rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group"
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
            <div className="flex p-4 gap-4">
              <div className="shrink-0 w-[120px] h-[80px] rounded-lg overflow-hidden">
                <img
                  src={card.image}
                  alt={lang === 'en' ? card.titleEn : card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <h4 className="text-[15px] font-semibold mb-1 truncate" style={{ color: '#E8ECF2' }}>
                  {lang === 'en' ? card.titleEn : card.title}
                </h4>
                <p className="text-[12px] leading-relaxed line-clamp-2" style={{ color: '#4A5A73', fontFamily: "'JetBrains Mono', monospace" }}>
                  {card.specs}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 px-4 pb-3 text-[12px] font-medium" style={{ color: themeColor }}>
              {lang === 'en' ? 'Learn more' : '了解更多'}
              <ArrowRight size={12} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Products Page                                                 */
/* ------------------------------------------------------------------ */
export default function Products() {
  const { lang } = useI18n();
  const headerRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
          }
        );
      }

      // Pills animation
      if (pillsRef.current) {
        const pills = pillsRef.current.children;
        gsap.fromTo(
          pills,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            delay: 0.4,
          }
        );
      }

      // Specs section
      if (specsRef.current) {
        const cards = specsRef.current.querySelectorAll('.spec-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: specsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // CTA
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const phasedArraySubCards = [
    {
      image: '/product-demo-board.jpg',
      title: 'DEMO验证板 / DEMO Boards',
      titleEn: 'DEMO Verification Boards',
      specs: 'X/Ku波段 | 4/16通道 | 快速原型验证',
      href: lang === 'en' ? '#/en/products/phased-array#demo' : '#/products/phased-array#demo',
    },
    {
      image: '/product-radar-array.jpg',
      title: '雷达阵面系列 / Radar Arrays',
      titleEn: 'Radar Array Series',
      specs: 'X波段 | 64~1024通道 | ±45°扫描',
      href: lang === 'en' ? '#/en/products/phased-array#radar' : '#/products/phased-array#radar',
    },
    {
      image: '/product-satcom-terminal.jpg',
      title: '卫通终端 / Satellite Terminals',
      titleEn: 'SatCom Terminals',
      specs: 'Ka/Ku频段 | 768~1024通道 | 0°~70°扫描',
      href: lang === 'en' ? '#/en/products/phased-array#satcom' : '#/products/phased-array#satcom',
    },
  ];

  const aiBoardSubCards = [
    {
      image: '/product-ai-board.jpg',
      title: 'RK3588S视觉AI主控板 / RK3588S Visual AI Board',
      titleEn: 'RK3588S Visual AI Board',
      specs: '6TOPS NPU | 2×MIPI CSI-2 | -40~85℃',
      href: lang === 'en' ? '#/en/products/ai-board#rk3588s' : '#/products/ai-board#rk3588s',
    },
    {
      image: '/product-edge-computing.jpg',
      title: '边缘计算方案 / Edge Computing',
      titleEn: 'Edge Computing',
      specs: '8K编解码 | 多屏异显 | 工业级可靠',
      href: lang === 'en' ? '#/en/products/ai-board#edge' : '#/products/ai-board#edge',
    },
    {
      image: '/product-ai-board.jpg',
      title: 'AI开发套件 / AI Dev Kit',
      titleEn: 'AI Development Kit',
      specs: 'Ubuntu 22.04 | RKNN Toolkit2 | OpenCV',
      href: lang === 'en' ? '#/en/products/ai-board#devkit' : '#/products/ai-board#devkit',
    },
  ];

  const iotSubCards = [
    {
      image: '/product-iot-gateway.jpg',
      title: 'WAPI/ModBus/4G网关 / Industrial Gateways',
      titleEn: 'Industrial Gateways',
      specs: 'WAPI/5G/4G | 鸿蒙/电鸿 | -40~85℃',
      href: lang === 'en' ? '#/en/products/iot#gateway' : '#/products/iot#gateway',
    },
    {
      image: '/product-sensors.jpg',
      title: '传感器系列 / Industrial Sensors',
      titleEn: 'Industrial Sensors',
      specs: '温湿度/液位/气象 | IP67/IP68 | ±0.1℃',
      href: lang === 'en' ? '#/en/products/iot#sensors' : '#/products/iot#sensors',
    },
    {
      image: '/product-thermal-camera.jpg',
      title: '热像仪与RFID / Vision & RFID',
      titleEn: 'Thermal Imaging & RFID',
      specs: '双光谱热像 | UHF RFID | 99.9%识别率',
      href: lang === 'en' ? '#/en/products/iot#vision' : '#/products/iot#vision',
    },
    {
      image: '/product-rfid-cabinet.jpg',
      title: '智能工器具柜 / Smart Tool Cabinet',
      titleEn: 'Smart Tool Cabinet',
      specs: '电鸿OS | UHF RFID | 恒温恒湿',
      href: lang === 'en' ? '#/en/products/iot#smart-cabinet' : '#/products/iot#smart-cabinet',
    },
  ];

  const phasedArraySpecs = [
    { param: '频率范围', paramEn: 'Frequency Range', value: '8~31GHz' },
    { param: '通道数', paramEn: 'Channels', value: '64~1024' },
    { param: '扫描角度', paramEn: 'Scan Angle', value: '±45°' },
    { param: 'EIRP', paramEn: 'EIRP', value: '≥67.5~91dBm' },
    { param: 'G/T', paramEn: 'G/T', value: '≥-5.5~6.5dB/K' },
    { param: '重量', paramEn: 'Weight', value: '0.4~3.5kg' },
  ];

  const aiBoardSpecs = [
    { param: 'CPU', paramEn: 'CPU', value: 'RK3588/RK3588J 八核2.4GHz' },
    { param: 'NPU', paramEn: 'NPU', value: '6TOPS' },
    { param: 'GPU', paramEn: 'GPU', value: 'Mali-G610 MP4' },
    { param: '内存', paramEn: 'Memory', value: '8/16GB LPDDR4X' },
    { param: '视觉', paramEn: 'Vision', value: '2×MIPI CSI-2 4-lane' },
    { param: '工作温度', paramEn: 'Operating Temp.', value: '-40~85℃' },
  ];

  const iotSpecs = [
    { param: '通信', paramEn: 'Communication', value: 'WAPI/5G/4G/LoRaWAN' },
    { param: '防护等级', paramEn: 'Protection', value: 'IP67/IP68' },
    { param: '工作温度', paramEn: 'Operating Temp.', value: '-40~85℃' },
    { param: '操作系统', paramEn: 'OS', value: '鸿蒙/电鸿/Linux' },
    { param: '节点容量', paramEn: 'Node Capacity', value: '3500(LoRa)' },
    { param: '供电', paramEn: 'Power Supply', value: 'PoE/DC宽压' },
  ];

  return (
    <div>
      {/* ======== PAGE HEADER ======== */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          minHeight: '45vh',
          background: `linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)`,
        }}
      >
        {/* Radar sweep decoration */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(232,106,51,0.08) 60deg, transparent 120deg)',
            animation: 'radarSweep 8s linear infinite',
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(5,10,20,0.8)' }}
        />

        <div className="relative z-10 rz-container text-center py-16">
          <div ref={headerRef}>
            {/* Breadcrumb */}
            <div
              className="text-[13px] mb-6"
              style={{ color: '#4A5A73' }}
            >
              {lang === 'en' ? 'Home' : '首页'} &rarr; {lang === 'en' ? 'Products' : '产品中心'}
            </div>

            {/* Title */}
            <h1
              className="text-[36px] md:text-[56px] font-bold mb-4"
              style={{ color: '#E8ECF2', letterSpacing: '-0.015em', lineHeight: 1.1 }}
            >
              {lang === 'en' ? 'Product Center' : '产品中心'}
            </h1>

            {/* Description */}
            <p
              className="text-[16px] md:text-[18px] mx-auto max-w-[700px] mb-8"
              style={{ color: '#8896AB', lineHeight: 1.7 }}
            >
              {lang === 'en'
                ? 'Three core product lines covering phased array communication, AI edge computing, and power IoT'
                : '三大核心产品线，覆盖相控阵通信、AI边缘计算、电力物联网'
              }
            </p>
          </div>

          {/* Category Pills */}
          <div ref={pillsRef} className="flex flex-wrap items-center justify-center gap-3">
            {[
              { id: 'phased-array', label: lang === 'en' ? 'Phased Array' : '相控阵天线', color: '#E86A33' },
              { id: 'ai-board', label: lang === 'en' ? 'AI Board' : 'AI主控板', color: '#00B4D8' },
              { id: 'iot', label: lang === 'en' ? 'Power IoT' : '电力物联网', color: '#5C6B4A' },
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => scrollToSection(pill.id)}
                className="px-6 py-2.5 rounded-full text-[14px] font-medium transition-all duration-300 border"
                style={{
                  borderColor: '#4A5A73',
                  color: '#8896AB',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = pill.color;
                  (e.currentTarget as HTMLButtonElement).style.borderColor = pill.color;
                  (e.currentTarget as HTMLButtonElement).style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.borderColor = '#4A5A73';
                  (e.currentTarget as HTMLButtonElement).style.color = '#8896AB';
                }}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ======== CATEGORY 1: PHASED ARRAY ======== */}
      <section id="phased-array" className="py-24 md:py-36" style={{ background: '#050A14' }}>
        <div className="rz-container">
          <CategoryCard
            badge="PHASED ARRAY / 相控阵天线"
            title="相控阵天线产品 / Phased Array Antenna Products"
            titleEn="Phased Array Antenna Products"
            desc={lang === 'en'
              ? 'Based on multi-layer lamination, high-frequency interconnect, fast beam control and analog-digital beamforming core technologies, providing a full range of phased array products from DEMO verification to large-scale deployment'
              : '基于多层混压、高频垂直互联、快速波束控制与数模波束成形核心技术，提供从DEMO验证到规模化部署的全系列相控阵产品'
            }
            image="/product-phased-array-hero.jpg"
            href={lang === 'en' ? '#/en/products/phased-array' : '#/products/phased-array'}
            themeColor="#E86A33"
            subCards={phasedArraySubCards}
          />
        </div>
      </section>

      {/* ======== CATEGORY 2: AI BOARD ======== */}
      <section id="ai-board" className="py-24 md:py-36" style={{ background: '#0A1628' }}>
        <div className="rz-container">
          <CategoryCard
            badge="AI CONTROL BOARD / AI主控板"
            title="AI主控板产品 / AI Control Board Products"
            titleEn="AI Control Board Products"
            desc={lang === 'en'
              ? 'Based on Rockchip RK3588/RK3588J octa-core processor with 6TOPS NPU computing power, industrial-grade visual AI control solutions for UAV visual detection, edge computing and airborne AI inference'
              : '基于瑞芯微RK3588/RK3588J八核处理器，6TOPS NPU算力，面向无人机视觉探测、边缘计算、机载AI推理的工业级AI主控解决方案'
            }
            image="/product-ai-board.jpg"
            href={lang === 'en' ? '#/en/products/ai-board' : '#/products/ai-board'}
            themeColor="#00B4D8"
            subCards={aiBoardSubCards}
          />
        </div>
      </section>

      {/* ======== CATEGORY 3: POWER IOT ======== */}
      <section id="iot" className="py-24 md:py-36" style={{ background: '#050A14' }}>
        <div className="rz-container">
          <CategoryCard
            badge="POWER IOT / 电力物联网"
            title="电力物联网产品 / Power IoT Products"
            titleEn="Power IoT Products"
            desc={lang === 'en'
              ? 'Full range of industrial gateways, sensors, RFID devices and smart cabinets based on OpenHarmony, empowering digital power and digital industry'
              : '基于WAPI/LoRaWAN/4G的全系列工业网关、传感器、RFID设备与智能机柜，基于开源鸿蒙与电鸿操作系统，赋能数字电力与数字工业'
            }
            image="/product-iot-gateway.jpg"
            href={lang === 'en' ? '#/en/products/iot' : '#/products/iot'}
            themeColor="#5C6B4A"
            subCards={iotSubCards}
          />
        </div>
      </section>

      {/* ======== QUICK SPECS COMPARISON ======== */}
      <section className="py-24 md:py-36" style={{ background: '#0A1628' }}>
        <div className="rz-container" ref={specsRef}>
          {/* Section Header */}
          <div className="text-center mb-12">
            <span
              className="text-[12px] font-medium tracking-[0.08em] uppercase"
              style={{ color: '#E86A33' }}
            >
              QUICK SPECS / {lang === 'en' ? 'Quick Specs' : '技术概览'}
            </span>
            <h2
              className="text-[28px] md:text-[40px] font-bold mt-3 mb-3"
              style={{ color: '#E8ECF2', letterSpacing: '-0.01em' }}
            >
              {lang === 'en' ? 'Key Technical Specifications' : '关键技术指标'}
            </h2>
            <div className="w-[60px] h-[3px] mx-auto" style={{ background: '#E86A33' }} />
          </div>

          {/* 3-column spec cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phased Array Specs */}
            <div
              className="spec-card rounded-xl p-6"
              style={{
                background: '#0F1D35',
                border: '1px solid rgba(232,106,51,0.1)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Layers size={20} style={{ color: '#E86A33' }} />
                <h4 className="text-[14px] font-semibold" style={{ color: '#E86A33' }}>
                  {lang === 'en' ? 'Phased Array' : '相控阵天线指标'}
                </h4>
              </div>
              <SpecTable rows={phasedArraySpecs} lang={lang} animate={false} />
            </div>

            {/* AI Board Specs */}
            <div
              className="spec-card rounded-xl p-6"
              style={{
                background: '#0F1D35',
                border: '1px solid rgba(232,106,51,0.1)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Cpu size={20} style={{ color: '#00B4D8' }} />
                <h4 className="text-[14px] font-semibold" style={{ color: '#00B4D8' }}>
                  {lang === 'en' ? 'AI Control Board' : 'AI主控板指标'}
                </h4>
              </div>
              <SpecTable rows={aiBoardSpecs} lang={lang} animate={false} />
            </div>

            {/* IoT Specs */}
            <div
              className="spec-card rounded-xl p-6"
              style={{
                background: '#0F1D35',
                border: '1px solid rgba(232,106,51,0.1)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Wifi size={20} style={{ color: '#5C6B4A' }} />
                <h4 className="text-[14px] font-semibold" style={{ color: '#5C6B4A' }}>
                  {lang === 'en' ? 'Power IoT' : '物联网终端指标'}
                </h4>
              </div>
              <SpecTable rows={iotSpecs} lang={lang} animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* ======== CTA BANNER ======== */}
      <section
        ref={ctaRef}
        className="py-20 md:py-24"
        style={{ background: 'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)' }}
      >
        <div className="rz-container text-center">
          <h2
            className="text-[24px] md:text-[32px] font-bold mb-4"
            style={{ color: '#E8ECF2' }}
          >
            {lang === 'en'
              ? "Can't find what you need? Contact us for customization"
              : '没找到合适的产品？联系我们定制'
            }
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href={lang === 'en' ? '#/en/contact' : '#/contact'}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-[16px] font-semibold text-white transition-all duration-250 hover:scale-[1.03] hover:shadow-lg active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #E86A33 0%, #F27D4A 100%)',
                boxShadow: '0 4px 24px rgba(232,106,51,0.25)',
              }}
            >
              {lang === 'en' ? 'Contact Us' : '联系我们'}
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

      <style>{`
        @keyframes radarSweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
