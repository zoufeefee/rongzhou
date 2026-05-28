import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SpecRow {
  param: string;
  paramEn: string;
  value: string;
  highlight?: boolean;
}

interface SpecTableProps {
  rows: SpecRow[];
  lang: string;
  animate?: boolean;
}

export default function SpecTable({ rows, lang, animate = true }: SpecTableProps) {
  const tableRef = useRef<HTMLTableElement>(null);

  useEffect(() => {
    if (!animate || !tableRef.current) return;
    const rowEls = tableRef.current.querySelectorAll('tbody tr');
    gsap.fromTo(
      rowEls,
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: tableRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === tableRef.current) st.kill();
      });
    };
  }, [animate, rows]);

  return (
    <table ref={tableRef} className="w-full text-left border-collapse">
      <tbody>
        {rows.map((row, i) => (
          <tr
            key={i}
            className="border-b last:border-b-0"
            style={{
              borderColor: 'rgba(136,150,171,0.1)',
              background: row.highlight
                ? 'rgba(232,106,51,0.06)'
                : i % 2 === 1
                  ? 'rgba(255,255,255,0.02)'
                  : 'transparent',
            }}
          >
            <td
              className="py-2.5 px-3 text-[13px] font-medium whitespace-nowrap"
              style={{ color: '#8896AB', minWidth: 80 }}
            >
              {lang === 'en' ? row.paramEn : row.param}
            </td>
            <td
              className="py-2.5 px-3 text-[13px]"
              style={{
                color: row.highlight ? '#E86A33' : '#E8ECF2',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
