"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import Reveal from "@/app/components/Reveal";

export default function Pricing() {
  const { tr } = useLanguage();
  const tiers = tr.pricing.tiers;

  return (
    <section id="pricing" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">{tr.pricing.label}</span>
            <h2 className="h2">{tr.pricing.title}</h2>
          </div>
          <p className="lead">{tr.plansPage.vatNote}</p>
        </Reveal>

        <div className="mm-grid">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={(i % 4) * 70}>
              <div className="card card-hover card-glow mm-card">
                <div className="mm-name">{tier.name}</div>
                <div className="mm-price">{tier.price}</div>
                <div className="mm-period">{tier.period}</div>
                <ul className="check-list mm-list">
                  {tier.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mm-actions">
          <Link href="/contact" className="btn btn-primary">
            {tr.pricing.clickStart}
            <span className="arrow">→</span>
          </Link>
          <Link href="/Plans" className="btn btn-ghost">
            {tr.pricing.explorePlans}
          </Link>
        </Reveal>
      </div>

      <style>{`
        .mm-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
          gap: 16px;
        }
        .mm-card {
          height: 100%;
          padding: 28px;
          display: flex;
          flex-direction: column;
        }
        .mm-name {
          font-size: 15px;
          font-weight: 600;
          color: var(--text);
          min-height: 2.6em;
          line-height: 1.3;
        }
        .mm-price {
          margin-top: 20px;
          font-size: clamp(30px, 3vw, 38px);
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1;
        }
        html[lang="ar"] .mm-price { letter-spacing: 0; }
        .mm-period {
          margin-top: 8px;
          font-size: 13px;
          color: var(--muted);
        }
        .mm-list {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid var(--line);
        }
        .mm-list li { font-size: 14px; }
        .mm-actions {
          margin-top: 48px;
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
      `}</style>
    </section>
  );
}
