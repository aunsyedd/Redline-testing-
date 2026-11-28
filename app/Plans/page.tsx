"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { Footer } from "@/app/components/Bottom";
import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import { useLanguage } from "@/app/context/LanguageContext";

export default function PricingPage() {
  const router = useRouter();
  const { tr } = useLanguage();
  const items = tr.plansPage.items;
  const headers = tr.plansPage.tableHeaders;

  // Store the target id, then open the detailed packages page at that plan
  const handlePlanClick = (id: string) => {
    sessionStorage.setItem("scrollToPlan", id);
    router.push("/Pkg2");
  };

  return (
    <>
      <Navbar />

      <main style={{ minHeight: "100vh" }}>
        <PageHeader
          eyebrow={tr.plansPage.label}
          title={tr.plansPage.title}
          highlight={tr.plansPage.titleSub}
          sub={tr.plansPage.vatNote}
        />

        <section className="container" style={{ paddingBottom: "clamp(80px, 11vw, 140px)" }}>
          <div className="plans-head" aria-hidden>
            <span>{headers[0]}</span>
            <span>{headers[1]}</span>
            <span>{headers[2]}</span>
            <span>{headers[3]}</span>
            <span />
          </div>

          <div className="plans-list">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={i * 60}>
                <button
                  type="button"
                  onClick={() => handlePlanClick(item.id)}
                  className={`card card-glow plan-row ${item.featured ? "is-active featured" : ""}`}
                  title={tr.plansPage.tooltip}
                >
                  <span className="plan-id">{item.id}</span>

                  <span className="plan-name">
                    <span className="plan-title">
                      {item.title}
                      {item.featured && <span className="plan-badge">{tr.plansPage.popular}</span>}
                    </span>
                    <span className="plan-type">{item.type}</span>
                  </span>

                  <span className="plan-desc">{item.desc}</span>

                  <span className="plan-price">
                    <strong>{item.price}</strong>
                    <span>{item.sub}</span>
                  </span>

                  <span className="plan-go" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="plans-foot">
            <span className="muted">{tr.plansPage.tooltip}</span>
            <Link href="/contact" className="btn btn-ghost btn-sm">
              {tr.plansPage.customScope}
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .plans-head, .plan-row {
          display: grid;
          grid-template-columns: 56px 1.1fr 1.4fr 170px 48px;
          gap: 24px;
          align-items: center;
        }
        .plans-head {
          padding: 0 28px 14px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-2);
        }
        html[lang="ar"] .plans-head { letter-spacing: 0; font-size: 13px; }
        .plans-list { display: grid; gap: 12px; }
        .plan-row {
          width: 100%;
          padding: 26px 28px;
          border-radius: 20px;
          text-align: start;
          cursor: pointer;
          color: var(--text);
        }
        .plan-row:hover {
          border-color: var(--line-strong);
          background: linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.015));
        }
        .plan-row.featured {
          background:
            radial-gradient(ellipse at 0% 0%, rgba(229,50,45,0.12), transparent 50%),
            linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01));
        }
        .plan-id {
          font-size: 14px;
          font-weight: 600;
          color: var(--red);
          font-variant-numeric: tabular-nums;
        }
        .plan-name { display: grid; gap: 6px; }
        .plan-title {
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
        }
        .plan-badge {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #fff;
          background: var(--red);
          padding: 3px 10px;
          border-radius: 999px;
        }
        .plan-type {
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-2);
        }
        html[lang="ar"] .plan-type { letter-spacing: 0; }
        .plan-desc { font-size: 15px; color: #d4d4d8; line-height: 1.6; }
        .plan-price { display: grid; gap: 2px; }
        .plan-price strong { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
        .plan-price span { font-size: 13px; color: var(--text-2); }
        .plan-go {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          border: 1px solid var(--line-strong);
          color: var(--text-2);
          transition: background 0.3s var(--ease), border-color 0.3s, color 0.3s, transform 0.3s var(--ease);
        }
        html[dir="rtl"] .plan-go svg { transform: scaleX(-1); }
        .plan-row:hover .plan-go, .plan-row.featured .plan-go {
          background: var(--red);
          border-color: var(--red);
          color: #fff;
        }
        .plan-row:hover .plan-go { transform: translateX(4px); }
        html[dir="rtl"] .plan-row:hover .plan-go { transform: translateX(-4px); }
        .plans-foot {
          margin-top: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 14px;
        }
        @media (max-width: 900px) {
          .plans-head { display: none; }
          .plan-row {
            grid-template-columns: 1fr auto;
            grid-template-areas:
              "name go"
              "desc desc"
              "price price";
            gap: 14px;
            padding: 22px;
          }
          .plan-id { display: none; }
          .plan-name { grid-area: name; }
          .plan-desc { grid-area: desc; }
          .plan-price { grid-area: price; display: flex; align-items: baseline; gap: 8px; padding-top: 14px; border-top: 1px solid var(--line); }
          .plan-go { grid-area: go; width: 42px; height: 42px; }
        }
      `}</style>
    </>
  );
}
