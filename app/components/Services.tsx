"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import type { ServiceItem } from "@/app/lib/i18n/translations";
import Reveal from "@/app/components/Reveal";

const ICONS = [
  // CGI & VFX — sparkle
  <path key="a" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />,
  // 3D — cube
  <g key="b"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" /></g>,
  // Performance — trending
  <g key="c"><path d="M23 6l-9.5 9.5-5-5L1 18" /><path d="M17 6h6v6" /></g>,
  // Social — chat
  <path key="d" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
  // Motion — play
  <g key="e"><circle cx="12" cy="12" r="10" /><path d="M10 8l6 4-6 4z" /></g>,
  // AI — cpu
  <g key="f"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" /></g>,
];

export function ServiceGrid({ services }: { services: ServiceItem[] }) {
  return (
    <div className={`svc-grid ${services.length % 3 === 0 ? "cols-3" : "cols-4"}`}>
      {services.map((s, i) => (
        <Reveal key={s.title} delay={i * 70}>
         <div className="card card-hover card-glow svc-card">
          <div className="svc-top">
            <span className="svc-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {ICONS[i % ICONS.length]}
              </svg>
            </span>
            <span className="svc-num">0{i + 1}</span>
          </div>
          <h3 className="h3">{s.title}</h3>
          <p className="muted">{s.desc}</p>
         </div>
        </Reveal>
      ))}

      <style>{`
        .svc-grid {
          display: grid;
          gap: 16px;
        }
        .svc-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
        .svc-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }
        @media (max-width: 1000px) {
          .svc-grid.cols-3, .svc-grid.cols-4 { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .svc-grid.cols-3, .svc-grid.cols-4 { grid-template-columns: 1fr; }
          .svc-card { min-height: 0; }
          .svc-top { padding-bottom: 20px; }
        }
        .svc-card {
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 240px;
          height: 100%;
        }
        .svc-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: auto;
          padding-bottom: 36px;
        }
        .svc-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          color: var(--red-hover);
          background: var(--red-soft);
          border: 1px solid rgba(229, 50, 45, 0.2);
        }
        .svc-num {
          font-size: 13px;
          color: var(--muted);
          font-variant-numeric: tabular-nums;
        }
        .svc-card p { font-size: 15px; line-height: 1.6; }
      `}</style>
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
      <style>{`
        .marquee {
          overflow: hidden;
          border-block: 1px solid var(--line);
          padding: 22px 0;
          mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
        html[dir="rtl"] .marquee-track { animation-direction: reverse; }
        .marquee:hover .marquee-track { animation-play-state: paused; }
        .marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 40px;
          padding-inline-end: 40px;
          font-size: clamp(20px, 2.4vw, 30px);
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--text-2);
          white-space: nowrap;
        }
        .marquee-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--red);
        }
      `}</style>
    </div>
  );
}

export default function Services() {
  const { tr } = useLanguage();

  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">{tr.capabilities.label}</span>
            <h2 className="h2">{tr.capabilities.title}</h2>
          </div>
          <p className="lead">{tr.hero.sub}</p>
        </Reveal>

        <ServiceGrid services={tr.shoots.services} />
      </div>
    </section>
  );
}
