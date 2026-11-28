"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import Reveal from "@/app/components/Reveal";

export default function SelectedWork() {
  const { tr } = useLanguage();
  const projects = tr.work.projects;

  return (
    <section id="selected-work" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">{tr.work.label}</span>
            <h2 className="h2">{tr.work.title}</h2>
          </div>
          <Link href="/shoots" className="btn btn-ghost">
            {tr.hero.btnShoots}
            <span className="arrow">→</span>
          </Link>
        </Reveal>

        <ul className="work-list">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60}>
              <Link href="/shoots" className="work-row">
                <span className="work-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="work-title">{p.title}</span>
                <span className="work-cat">{p.category}</span>
                <span className="work-arrow" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>

      <style>{`
        .work-list { list-style: none; border-top: 1px solid var(--line); }
        .work-row {
          position: relative;
          display: grid;
          grid-template-columns: 56px 1fr auto 48px;
          align-items: center;
          gap: 24px;
          padding: clamp(22px, 3vw, 34px) 8px;
          border-bottom: 1px solid var(--line);
          overflow: hidden;
          isolation: isolate;
        }
        .work-row::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(90deg, var(--red-soft), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s var(--ease);
        }
        html[dir="rtl"] .work-row::before {
          background: linear-gradient(270deg, var(--red-soft), transparent 70%);
        }
        .work-row:hover::before { opacity: 1; }
        .work-num {
          font-size: 13px;
          color: var(--muted);
          font-variant-numeric: tabular-nums;
        }
        .work-title {
          font-size: clamp(24px, 3.6vw, 48px);
          font-weight: 500;
          letter-spacing: -0.035em;
          line-height: 1.1;
          transition: transform 0.5s var(--ease), color 0.3s;
        }
        html[lang="ar"] .work-title { letter-spacing: 0; }
        .work-row:hover .work-title { transform: translateX(10px); }
        html[dir="rtl"] .work-row:hover .work-title { transform: translateX(-10px); }
        .work-cat {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
          transition: color 0.3s;
        }
        .work-row:hover .work-cat { color: var(--text-2); }
        .work-arrow {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          border: 1px solid var(--line-strong);
          color: var(--text-2);
          transition: background 0.35s var(--ease), border-color 0.35s, color 0.35s, transform 0.35s var(--ease);
        }
        html[dir="rtl"] .work-arrow svg { transform: scaleX(-1); }
        .work-row:hover .work-arrow {
          background: var(--red);
          border-color: var(--red);
          color: #fff;
          transform: rotate(45deg);
        }
        html[dir="rtl"] .work-row:hover .work-arrow { transform: rotate(-45deg); }
        @media (max-width: 680px) {
          .work-row {
            grid-template-columns: 36px 1fr 40px;
            grid-template-areas: "num title arrow" ". cat arrow";
            row-gap: 6px;
            gap: 6px 14px;
          }
          .work-num { grid-area: num; }
          .work-title { grid-area: title; }
          .work-cat { grid-area: cat; font-size: 11px; }
          .work-arrow { grid-area: arrow; width: 40px; height: 40px; }
        }
      `}</style>
    </section>
  );
}
