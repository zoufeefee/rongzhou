import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Wifi, Thermometer,
  Check, Cloud, ArrowRight, Zap, Factory,
  Sprout, Package, Server, Router, Radio,
  Cpu, Waves, HardDrive
} from 'lucide-react';
import { useI18n } from '@/i18n';

gsap.registerPlugin(ScrollTrigger);

const oliveColor = '#5C6B4A';
const oliveGlow = 'rgba(92,107,74,0.25)';
const oliveBorder = 'rgba(92,107,74,0.3)';
const oliveBg = 'rgba(92,107,74,0.08)';

/* ─────────────── reusable card styles ─────────────── */
const cardBase = {
  background: 'linear-gradient(180deg, rgba(15,29,53,0.8) 0%, rgba(10,22,40,0.95) 100%)',
  border: '1px solid rgba(92,107,74,0.15)',
  borderRadius: 12,
} as const;

export default function IoT() {
  const { lang, t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    /* Hero content stagger */
    gsap.from('.iot-hero-el', {
      y: 60, opacity: 0, duration: 1, stagger: 0.15, ease: 'power4.out',
    });

    /* Section headers */
    gsap.utils.toArray<HTMLElement>('.iot-section-header').forEach((el) => {
      gsap.from(el.children, {
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      });
    });

    /* Gateway cards */
    gsap.from('.iot-gateway-card', {
      scrollTrigger: { trigger: '#gateway-section', start: 'top 70%', toggleActions: 'play none none none' },
      y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
    });

    /* DTU */
    gsap.from('.iot-dtu-card', {
      scrollTrigger: { trigger: '#dtu-section', start: 'top 80%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
    });

    /* Sensor cards */
    gsap.from('.iot-sensor-card', {
      scrollTrigger: { trigger: '#sensors-section', start: 'top 70%', toggleActions: 'play none none none' },
      y: 50, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    });

    /* RFID cards */
    gsap.from('.iot-rfid-card', {
      scrollTrigger: { trigger: '#rfid-section', start: 'top 70%', toggleActions: 'play none none none' },
      y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
    });

    /* Solution domain cards */
    gsap.from('.iot-domain-card', {
      scrollTrigger: { trigger: '#solutions-section', start: 'top 70%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
    });

    /* CTA */
    gsap.from('.iot-cta-el', {
      scrollTrigger: { trigger: '#iot-cta', start: 'top 80%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
    });
  }, { scope: containerRef });

  const gatewayProducts = [
    {
      title: lang === 'zh' ? 'WAPI数据接入网关' : 'WAPI Data Gateway',
      subtitle: lang === 'zh' ? 'WAPI Data Gateway' : 'WAPI数据接入网关',
      specs: [
        `${lang === 'zh' ? '通信' : 'Comm'}: WAPI/5G/4G`,
        `${lang === 'zh' ? '接口' : 'Interface'}: ${lang === 'zh' ? '光口/WAN口/LAN口 + RS485/RS232/CAN/USB' : 'Fiber/WAN/LAN + RS485/RS232/CAN/USB'}`,
        `${lang === 'zh' ? '处理器' : 'Processor'}: ${lang === 'zh' ? '国产处理器' : 'Domestic CPU'}`,
        `${lang === 'zh' ? '系统' : 'OS'}: ${lang === 'zh' ? '开源鸿蒙/电鸿/Linux' : 'OpenHarmony/DianHong/Linux'}`,
        `${lang === 'zh' ? '温度' : 'Temp'}: -40~+85℃`,
      ],
      tags: ['WAPI', '5G', lang === 'zh' ? '鸿蒙' : 'Harmony'],
    },
    {
      title: lang === 'zh' ? 'ModBus网关（串口服务器）' : 'ModBus Gateway',
      subtitle: lang === 'zh' ? 'ModBus Gateway' : 'ModBus网关（串口服务器）',
      specs: [
        `${lang === 'zh' ? '接口' : 'Interface'}: 8${lang === 'zh' ? '路隔离RS485' : ' isolated RS485'}`,
        `${lang === 'zh' ? '协议' : 'Protocol'}: MQTT/HTTP/SOCKET`,
        `${lang === 'zh' ? '支持' : 'Support'}: ModBus-RTU/TCP, DL645, CJ/T-188`,
        `${lang === 'zh' ? '云平台' : 'Cloud'}: ${lang === 'zh' ? '阿里云/天翼云/OneNET' : 'Alibaba/OneNET'}`,
        `${lang === 'zh' ? '温度' : 'Temp'}: -40~+85℃`,
      ],
      tags: ['ModBus', '8×RS485', lang === 'zh' ? '多协议' : 'Multi-Protocol'],
    },
    {
      title: lang === 'zh' ? 'GW450型LoRaWAN网关' : 'GW450 LoRaWAN Gateway',
      subtitle: lang === 'zh' ? 'LoRaWAN Gateway' : 'GW450型LoRaWAN网关',
      specs: [
        `${lang === 'zh' ? '标准' : 'Standard'}: LoRaWAN V1.1 CLASS A/B/C`,
        `${lang === 'zh' ? '容量' : 'Capacity'}: 3500 ${lang === 'zh' ? '个节点' : 'nodes'}`,
        `${lang === 'zh' ? '供电' : 'Power'}: PoE`,
        `${lang === 'zh' ? '防护' : 'Protection'}: IP67`,
        `${lang === 'zh' ? '温度' : 'Temp'}: -40~+75℃`,
      ],
      tags: ['LoRaWAN', '3500' + (lang === 'zh' ? '节点' : ' nodes'), 'IP67'],
    },
  ];

  const sensorProducts = [
    {
      title: t('iot.sensor.thermal.title') as string,
      subtitle: t('iot.sensor.thermal.subtitle') as string,
      specs: t('iot.sensor.thermal.specs') as string,
      highlight: t('iot.sensor.thermal.highlight') as string,
    },
    {
      title: t('iot.sensor.temp.title') as string,
      subtitle: t('iot.sensor.temp.subtitle') as string,
      specs: t('iot.sensor.temp.specs') as string,
      highlight: t('iot.sensor.temp.highlight') as string,
    },
    {
      title: t('iot.sensor.level.title') as string,
      subtitle: t('iot.sensor.level.subtitle') as string,
      specs: t('iot.sensor.level.specs') as string,
      highlight: t('iot.sensor.level.highlight') as string,
    },
    {
      title: t('iot.sensor.weather.title') as string,
      subtitle: t('iot.sensor.weather.subtitle') as string,
      specs: t('iot.sensor.weather.specs') as string,
      highlight: t('iot.sensor.weather.highlight') as string,
    },
    {
      title: t('iot.sensor.transmitter.title') as string,
      subtitle: t('iot.sensor.transmitter.subtitle') as string,
      specs: t('iot.sensor.transmitter.specs') as string,
      highlight: t('iot.sensor.transmitter.highlight') as string,
    },
    {
      title: t('iot.sensor.panel.title') as string,
      subtitle: t('iot.sensor.panel.subtitle') as string,
      specs: t('iot.sensor.panel.specs') as string,
      highlight: t('iot.sensor.panel.highlight') as string,
    },
  ];

  const domainCards = [
    {
      icon: <Zap size={28} color={oliveColor} />,
      title: t('iot.solution.power.title') as string,
      subtitle: t('iot.solution.power.subtitle') as string,
      desc: t('iot.solution.power.desc') as string,
      products: t('iot.solution.power.products') as string,
    },
    {
      icon: <Factory size={28} color={oliveColor} />,
      title: t('iot.solution.industry.title') as string,
      subtitle: t('iot.solution.industry.subtitle') as string,
      desc: t('iot.solution.industry.desc') as string,
      products: t('iot.solution.industry.products') as string,
    },
    {
      icon: <Sprout size={28} color={oliveColor} />,
      title: t('iot.solution.agri.title') as string,
      subtitle: t('iot.solution.agri.subtitle') as string,
      desc: t('iot.solution.agri.desc') as string,
      products: t('iot.solution.agri.products') as string,
    },
    {
      icon: <Package size={28} color={oliveColor} />,
      title: t('iot.solution.asset.title') as string,
      subtitle: t('iot.solution.asset.subtitle') as string,
      desc: t('iot.solution.asset.desc') as string,
      products: t('iot.solution.asset.products') as string,
    },
  ];

  return (
    <div ref={containerRef}>
      {/* ═══════════════ Section 1: Hero ═══════════════ */}
      <section
        className="relative flex items-center overflow-hidden"
        style={{ minHeight: '55vh', background: '#050A14' }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/product-iot-gateway.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.25,
          }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(5,10,20,0.75)' }} />

        {/* Mesh pattern overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="iot-mesh" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="#5C6B4A" />
              <line x1="30" y1="30" x2="90" y2="30" stroke="#5C6B4A" strokeWidth="0.5" />
              <line x1="30" y1="30" x2="30" y2="90" stroke="#5C6B4A" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#iot-mesh)" />
        </svg>

        <div className="rz-container relative z-10 py-24 md:py-32" style={{ maxWidth: '55%' }}>
          {/* Badge */}
          <div className="iot-hero-el inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6" style={{ border: `1.5px solid ${oliveColor}`, background: oliveBg }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: oliveColor }} />
            <span className="text-xs font-medium tracking-wider" style={{ color: oliveColor }}>
              {t('iot.hero.badge') as string}
            </span>
          </div>

          {/* Title */}
          <h1 className="iot-hero-el text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: '#E8ECF2', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            {t('iot.hero.title') as string}
          </h1>
          <p className="iot-hero-el text-lg md:text-xl font-medium mb-6" style={{ color: '#8896AB' }}>
            {t('iot.hero.subtitle') as string}
          </p>

          {/* Description */}
          <p className="iot-hero-el text-base md:text-lg mb-8 max-w-xl" style={{ color: '#8896AB', lineHeight: 1.7 }}>
            {t('iot.hero.desc') as string}
          </p>

          {/* Tagline */}
          <p className="iot-hero-el text-sm mb-10" style={{ color: '#4A5A73' }}>
            {t('iot.hero.tagline') as string}
          </p>

          {/* Stats */}
          <div className="iot-hero-el flex flex-wrap gap-8">
            {[
              { value: t('iot.hero.stat1.value') as string, label: t('iot.hero.stat1.label') as string },
              { value: t('iot.hero.stat2.value') as string, label: t('iot.hero.stat2.label') as string },
              { value: t('iot.hero.stat3.value') as string, label: t('iot.hero.stat3.label') as string },
              { value: t('iot.hero.stat4.value') as string, label: t('iot.hero.stat4.label') as string },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-lg font-bold" style={{ color: oliveColor, fontFamily: 'JetBrains Mono, monospace' }}>
                  {stat.value as string}
                </span>
                <span className="text-xs mt-1" style={{ color: '#8896AB' }}>
                  {stat.label as string}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 2: Platform Overview ═══════════════ */}
      <section style={{ background: '#050A14', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Description */}
            <div className="iot-section-header">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ border: `1px solid ${oliveColor}`, background: oliveBg }}>
                <span className="text-xs font-medium tracking-wider" style={{ color: oliveColor }}>
                  {t('iot.platform.badge') as string}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#E8ECF2' }}>
                {t('iot.platform.title') as string}
              </h2>
              <p className="text-lg mb-2" style={{ color: '#4A5A73' }}>
                {t('iot.platform.subtitle') as string}
              </p>
              <p className="text-base mb-8" style={{ color: '#8896AB', lineHeight: 1.7 }}>
                {t('iot.platform.desc') as string}
              </p>

              <ul className="flex flex-col gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={18} color={oliveColor} className="mt-0.5 shrink-0" />
                    <span className="text-sm" style={{ color: '#8896AB' }}>
                      {t(`iot.platform.f${i}`) as string}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Architecture Diagram */}
            <div className="flex items-center justify-center" style={{ minHeight: 400 }}>
              <div className="w-full max-w-sm">
                {/* Cloud platform */}
                <div className="flex justify-center mb-4">
                  <div className="px-6 py-3 rounded-lg text-center" style={{ background: oliveBg, border: `1.5px solid ${oliveColor}` }}>
                    <Cloud size={20} color={oliveColor} className="mx-auto mb-1" />
                    <div className="text-sm font-semibold" style={{ color: '#E8ECF2' }}>{lang === 'zh' ? '融舟云平台' : 'Rongzhou Cloud'}</div>
                    <div className="text-xs" style={{ color: '#4A5A73' }}>{lang === 'zh' ? 'Rongzhou Cloud' : '融舟云平台'}</div>
                  </div>
                </div>
                {/* Connector */}
                <div className="flex justify-center mb-4">
                  <div className="w-px h-6" style={{ background: oliveColor }} />
                </div>
                {/* Gateways row */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: lang === 'zh' ? 'WAPI\n网关' : 'WAPI\nGateway', icon: <Wifi size={16} /> },
                    { label: lang === 'zh' ? 'LoRa\n网关' : 'LoRa\nGateway', icon: <Radio size={16} /> },
                    { label: lang === 'zh' ? '4G/5G\nDTU' : '4G/5G\nDTU', icon: <Server size={16} /> },
                  ].map((gw, i) => (
                    <div key={i} className="px-2 py-3 rounded-lg text-center" style={{ background: 'rgba(92,107,74,0.12)', border: `1px solid ${oliveBorder}` }}>
                      <div className="mx-auto mb-1" style={{ color: oliveColor }}>{gw.icon}</div>
                      <div className="text-xs font-medium whitespace-pre-line" style={{ color: '#E8ECF2' }}>{gw.label}</div>
                    </div>
                  ))}
                </div>
                {/* Connector */}
                <div className="flex justify-center mb-4">
                  <div className="w-px h-6" style={{ background: oliveColor }} />
                </div>
                {/* Sensors row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    lang === 'zh' ? '传感器' : 'Sensors',
                    lang === 'zh' ? '传感器' : 'Sensors',
                    lang === 'zh' ? '传感器' : 'Sensors',
                  ].map((label, i) => (
                    <div key={i} className="px-2 py-2 rounded-lg text-center" style={{ background: 'rgba(92,107,74,0.06)', border: `1px solid rgba(92,107,74,0.15)` }}>
                      <div className="text-xs" style={{ color: '#8896AB' }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 3: Gateways ═══════════════ */}
      <section id="gateway-section" style={{ background: '#0A1628', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="iot-section-header text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ border: `1px solid ${oliveColor}`, background: oliveBg }}>
              <span className="text-xs font-medium tracking-wider" style={{ color: oliveColor }}>
                {t('iot.gateway.badge') as string}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#E8ECF2' }}>
              {t('iot.gateway.title') as string}
            </h2>
            <p className="text-lg mb-2" style={{ color: '#4A5A73' }}>
              {t('iot.gateway.subtitle') as string}
            </p>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8896AB', lineHeight: 1.7 }}>
              {t('iot.gateway.desc') as string}
            </p>
            <div className="w-16 h-1 mx-auto mt-6 rounded-full" style={{ background: oliveColor }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gatewayProducts.map((product, i) => (
              <div
                key={i}
                className="iot-gateway-card group p-6 transition-all duration-300"
                style={{ ...cardBase }}
                onMouseEnter={(e) => { const s = e.currentTarget.style; s.borderColor = oliveBorder; s.transform = 'translateY(-4px)'; s.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'; }}
                onMouseLeave={(e) => { const s = e.currentTarget.style; s.borderColor = 'rgba(92,107,74,0.15)'; s.transform = 'translateY(0)'; s.boxShadow = 'none'; }}
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-lg mb-5" style={{ aspectRatio: '4/3' }}>
                  <img
                    src="/product-iot-gateway.jpg"
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.tags.map((tag, j) => (
                    <span key={j} className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: oliveBg, color: oliveColor }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-1" style={{ color: '#E8ECF2' }}>{product.title}</h3>
                <p className="text-sm mb-4" style={{ color: '#4A5A73' }}>{product.subtitle}</p>

                {/* Specs */}
                <ul className="flex flex-col gap-1.5">
                  {product.specs.map((spec, j) => (
                    <li key={j} className="text-xs flex items-start gap-2" style={{ color: '#8896AB' }}>
                      <span className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: oliveColor }} />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 4: 4G DTU ═══════════════ */}
      <section id="dtu-section" style={{ background: '#050A14', padding: '64px 0' }}>
        <div className="rz-container">
          <div
            className="iot-dtu-card max-w-2xl mx-auto p-8 rounded-xl transition-all duration-300"
            style={{ background: '#0F1D35', border: '1px solid rgba(92,107,74,0.15)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = oliveBorder; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(92,107,74,0.15)'; }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Router size={24} color={oliveColor} />
              <div>
                <h3 className="text-xl font-semibold" style={{ color: '#E8ECF2' }}>{t('iot.dtu.title') as string}</h3>
                <p className="text-sm" style={{ color: '#4A5A73' }}>{t('iot.dtu.subtitle') as string}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'rgba(92,107,74,0.08)' }}>
                  <HardDrive size={14} color={oliveColor} />
                  <span className="text-sm" style={{ color: '#8896AB' }}>{t(`iot.dtu.spec${i}`) as string}</span>
                </div>
              ))}
            </div>

            <button className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300" style={{ color: oliveColor }}>
              {t('iot.dtu.cta') as string}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 5: Sensors ═══════════════ */}
      <section id="sensors-section" style={{ background: '#0A1628', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="iot-section-header text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ border: `1px solid ${oliveColor}`, background: oliveBg }}>
              <span className="text-xs font-medium tracking-wider" style={{ color: oliveColor }}>
                {t('iot.sensors.badge') as string}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#E8ECF2' }}>
              {t('iot.sensors.title') as string}
            </h2>
            <p className="text-lg mb-2" style={{ color: '#4A5A73' }}>
              {t('iot.sensors.subtitle') as string}
            </p>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8896AB', lineHeight: 1.7 }}>
              {t('iot.sensors.desc') as string}
            </p>
            <div className="w-16 h-1 mx-auto mt-6 rounded-full" style={{ background: oliveColor }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sensorProducts.map((sensor, i) => (
              <div
                key={i}
                className="iot-sensor-card p-5 rounded-xl transition-all duration-300"
                style={{ background: 'rgba(15,29,53,0.6)', border: '1px solid rgba(92,107,74,0.12)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = oliveBorder; e.currentTarget.style.background = 'rgba(92,107,74,0.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(92,107,74,0.12)'; e.currentTarget.style.background = 'rgba(15,29,53,0.6)'; }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: oliveBg }}>
                    <Thermometer size={20} color={oliveColor} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold" style={{ color: '#E8ECF2' }}>{sensor.title}</h4>
                    <p className="text-xs" style={{ color: '#4A5A73' }}>{sensor.subtitle}</p>
                  </div>
                </div>
                <p className="text-xs mb-3" style={{ color: '#8896AB', lineHeight: 1.6 }}>
                  {sensor.specs}
                </p>
                <span className="inline-block px-2 py-0.5 rounded text-xs font-medium" style={{ background: oliveBg, color: oliveColor }}>
                  {sensor.highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 6: RFID & Smart Management ═══════════════ */}
      <section id="rfid-section" style={{ background: '#050A14', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="iot-section-header text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ border: `1px solid ${oliveColor}`, background: oliveBg }}>
              <span className="text-xs font-medium tracking-wider" style={{ color: oliveColor }}>
                {t('iot.rfid.badge') as string}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#E8ECF2' }}>
              {t('iot.rfid.title') as string}
            </h2>
            <p className="text-lg mt-2" style={{ color: '#4A5A73' }}>
              {t('iot.rfid.subtitle') as string}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* RFID Reader Card */}
            <div
              className="iot-rfid-card rounded-xl overflow-hidden transition-all duration-300"
              style={{ ...cardBase }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = oliveBorder; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(92,107,74,0.15)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div className="relative overflow-hidden" style={{ height: 220 }}>
                <img
                  src="/product-iot-gateway.jpg"
                  alt={t('iot.rfid.reader.title') as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1" style={{ color: '#E8ECF2' }}>
                  {t('iot.rfid.reader.title') as string}
                </h3>
                <p className="text-sm mb-4" style={{ color: '#4A5A73' }}>
                  {t('iot.rfid.reader.subtitle') as string}
                </p>

                <div className="grid grid-cols-2 gap-2 mb-5">
                  {[
                    t('iot.rfid.reader.chip') as string,
                    t('iot.rfid.reader.antenna') as string,
                    t('iot.rfid.reader.comm') as string,
                    t('iot.rfid.reader.accuracy') as string,
                    t('iot.rfid.reader.speed') as string,
                  ].map((spec, j) => (
                    <div key={j} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: oliveBg }}>
                      <Cpu size={14} color={oliveColor} />
                      <span className="text-xs" style={{ color: '#8896AB' }}>{spec as string}</span>
                    </div>
                  ))}
                </div>

                <button className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300" style={{ color: oliveColor }}>
                  {t('iot.rfid.reader.cta') as string}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Smart Tool Cabinet Card */}
            <div
              className="iot-rfid-card rounded-xl overflow-hidden transition-all duration-300"
              style={{ ...cardBase }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = oliveBorder; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(92,107,74,0.15)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div className="relative overflow-hidden" style={{ height: 220 }}>
                <img
                  src="/product-iot-gateway.jpg"
                  alt={t('iot.rfid.cabinet.title') as string}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1" style={{ color: '#E8ECF2' }}>
                  {t('iot.rfid.cabinet.title') as string}
                </h3>
                <p className="text-sm mb-4" style={{ color: '#4A5A73' }}>
                  {t('iot.rfid.cabinet.subtitle') as string}
                </p>

                <ul className="flex flex-col gap-2 mb-5">
                  {[
                    t('iot.rfid.cabinet.os') as string,
                    t('iot.rfid.cabinet.tech') as string,
                    t('iot.rfid.cabinet.auth') as string,
                    t('iot.rfid.cabinet.auto') as string,
                    t('iot.rfid.cabinet.env') as string,
                  ].map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <Check size={16} color={oliveColor} className="mt-0.5 shrink-0" />
                      <span className="text-sm" style={{ color: '#8896AB' }}>{item as string}</span>
                    </li>
                  ))}
                </ul>

                {/* Cases */}
                <div className="mb-4 p-3 rounded-lg" style={{ background: 'rgba(92,107,74,0.06)' }}>
                  <div className="text-xs font-medium mb-1" style={{ color: oliveColor }}>
                    {lang === 'zh' ? '成功案例' : 'Success Cases'}
                  </div>
                  <div className="text-xs" style={{ color: '#8896AB' }}>
                    {t('iot.rfid.cabinet.case1') as string}
                  </div>
                  <div className="text-xs" style={{ color: '#8896AB' }}>
                    {t('iot.rfid.cabinet.case2') as string}
                  </div>
                </div>

                <button className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300" style={{ color: oliveColor }}>
                  {t('iot.rfid.cabinet.cta') as string}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* WAPI Industrial Controller */}
          <div className="mt-8 p-6 rounded-xl" style={{ background: '#0F1D35', border: '1px solid rgba(92,107,74,0.12)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: oliveBg }}>
                <Waves size={20} color={oliveColor} />
              </div>
              <div>
                <h4 className="text-lg font-semibold" style={{ color: '#E8ECF2' }}>{t('iot.controller.title') as string}</h4>
                <p className="text-xs" style={{ color: '#4A5A73' }}>{t('iot.controller.subtitle') as string}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: oliveBg }}>
                  <Check size={14} color={oliveColor} />
                  <span className="text-sm" style={{ color: '#8896AB' }}>{t(`iot.controller.spec${i}`) as string}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 7: Solution Summary ═══════════════ */}
      <section id="solutions-section" style={{ background: '#0A1628', padding: '96px 0' }}>
        <div className="rz-container">
          <div className="iot-section-header text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ border: `1px solid ${oliveColor}`, background: oliveBg }}>
              <span className="text-xs font-medium tracking-wider" style={{ color: oliveColor }}>
                {t('iot.solutions.badge') as string}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#E8ECF2' }}>
              {t('iot.solutions.title') as string}
            </h2>
            <p className="text-lg" style={{ color: '#4A5A73' }}>
              {t('iot.solutions.subtitle') as string}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {domainCards.map((card, i) => (
              <div
                key={i}
                className="iot-domain-card p-6 rounded-xl transition-all duration-300"
                style={{ border: '1px solid rgba(136,150,171,0.15)', background: 'transparent' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = oliveBorder; e.currentTarget.style.background = oliveBg; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(136,150,171,0.15)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <div className="mb-4">{card.icon}</div>
                <h4 className="text-lg font-semibold mb-1" style={{ color: '#E8ECF2' }}>{card.title}</h4>
                <p className="text-xs mb-3" style={{ color: '#4A5A73' }}>{card.subtitle}</p>
                <p className="text-sm mb-4" style={{ color: '#8896AB', lineHeight: 1.6 }}>{card.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {card.products.split(' | ').map((p, j) => (
                    <span key={j} className="px-2 py-0.5 rounded text-xs" style={{ background: '#162544', color: '#8896AB' }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 8: CTA ═══════════════ */}
      <section id="iot-cta" style={{ padding: '96px 0', background: 'linear-gradient(135deg, #050A14 0%, #0A1628 40%, #0F1D35 100%)' }}>
        <div className="absolute inset-0 opacity-[0.08]" style={{ background: `radial-gradient(circle at 50% 50%, ${oliveGlow}, transparent 70%)` }} />
        <div className="rz-container text-center relative z-10">
          <h2 className="iot-cta-el text-3xl md:text-4xl font-bold mb-4" style={{ color: '#E8ECF2' }}>
            {lang === 'zh' ? t('iot.cta.headline') as string : t('iot.cta.headlineEn') as string}
          </h2>
          <p className="iot-cta-el text-base max-w-2xl mx-auto mb-10" style={{ color: '#8896AB', lineHeight: 1.7 }}>
            {t('iot.cta.desc') as string}
          </p>
          <div className="iot-cta-el flex flex-wrap justify-center gap-4">
            <a
              href={lang === 'en' ? '#/en/contact' : '#/contact'}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg, #E86A33 0%, #F27D4A 100%)', boxShadow: '0 8px 32px rgba(232,106,51,0.35)' }}
            >
              {lang === 'zh' ? t('iot.cta.btn1') as string : t('iot.cta.btn1En') as string}
            </a>
            <button
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-medium transition-all duration-300 hover:bg-[#E86A33] hover:text-white"
              style={{ border: '1.5px solid #E86A33', color: '#E86A33', background: 'transparent' }}
            >
              {lang === 'zh' ? t('iot.cta.btn2') as string : t('iot.cta.btn2En') as string}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
