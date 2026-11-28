"use client";

import Navbar from "@/app/components/Navbar";
import { Footer } from "@/app/components/Bottom";
import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import type { PackageItem } from "@/app/lib/i18n/translations";

/* ─────────────────────────────────────────
   SINGLE PACKAGE
───────────────────────────────────────── */
function PackageSection({
  pkg,
  featured,
  chooseLabel,
  includesLabel,
  popularLabel,
}: {
  pkg: PackageItem;
  featured: boolean;
  chooseLabel: string;
  includesLabel: string;
  popularLabel: string;
}) {
  const router = useRouter();

  const handleSelect = () => {
    router.push(`/contact?plan=${encodeURIComponent(pkg.slug)}`);
  };

  return (
    <Reveal as="article" className="pkg-wrap">
      <section id={pkg.id} className={`card pkg ${featured ? "featured" : ""}`}>
        <div className="pkg-left">
          <span className="pkg-num" aria-hidden>
            {pkg.id}
          </span>
          <div>
            <div className="pkg-label">
              {pkg.label}
              {featured && <span className="pkg-badge">{popularLabel}</span>}
            </div>
            <h2 className="pkg-title">{pkg.title}</h2>
            <div className="pkg-price">
              <strong>{pkg.price}</strong>
              <span>{pkg.period}</span>
            </div>
          </div>
        </div>

        <div className="pkg-right">
          <p className="lead" style={{ fontSize: 16 }}>
            {pkg.description}
          </p>

          <div className="pkg-inc">{includesLabel}</div>
          <ul className="check-list">
            {pkg.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleSelect}
            className={`btn ${featured ? "btn-primary" : "btn-light"}`}
            style={{ marginTop: 32, width: "fit-content" }}
          >
            {chooseLabel}
          </button>
        </div>
      </section>
    </Reveal>
  );
}

/* ─────────────────────────────────────────
   FULL PAGE
───────────────────────────────────────── */
export default function PlansPage() {
  const { tr } = useLanguage();
  const packages = tr.pkg2.packages;
  const featuredIds = new Set(
    tr.plansPage.items.filter((p) => p.featured).map((p) => p.id)
  );

  useEffect(() => {
    const targetId = sessionStorage.getItem("scrollToPlan");
    if (!targetId) return;
    // Wait until Next.js has finished its own post-navigation scroll reset,
    // then glide to the requested package (retry once if it got cancelled).
    const go = () =>
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    const t1 = setTimeout(() => {
      sessionStorage.removeItem("scrollToPlan");
      go();
    }, 350);
    const t2 = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el && Math.abs(el.getBoundingClientRect().top) > 200 && window.scrollY < 50) go();
    }, 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <>
      <Navbar />

      <main style={{ minHeight: "100vh" }}>
        <PageHeader
          eyebrow={tr.nav.pricingDeck}
          title={tr.plansPage.title}
          highlight={tr.plansPage.titleSub}
          sub={tr.plansPage.vatNote}
          aside={
            <nav className="pkg-jump" aria-label={tr.nav.pricingDeck}>
              {packages.map((p) => (
                <a key={p.id} href={`#${p.id}`}>
                  {p.id} · {p.title}
                </a>
              ))}
            </nav>
          }
        />

        <div className="container pkg-list">
          {packages.map((pkg) => (
            <PackageSection
              key={pkg.id}
              pkg={pkg}
              featured={featuredIds.has(pkg.id)}
              chooseLabel={tr.pkg2.choosePlan}
              includesLabel={tr.pkg2.includes}
              popularLabel={tr.plansPage.popular}
            />
          ))}
        </div>
      </main>

      <Footer />

      <style>{`
        .pkg-jump { display: flex; flex-wrap: wrap; gap: 8px; }
        .pkg-jump a {
          font-size: 13px;
          font-weight: 500;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid var(--line);
          color: var(--text-2);
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .pkg-jump a:hover { color: var(--text); border-color: var(--line-strong); background: rgba(255,255,255,0.04); }

        .pkg-list {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
          padding-bottom: clamp(80px, 11vw, 140px);
        }
        .pkg {
          scroll-margin-top: calc(var(--nav-h) + 56px);
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(32px, 6vw, 96px);
          padding: clamp(28px, 5vw, 64px);
          border-radius: 28px;
          overflow: hidden;
        }
        .pkg.featured {
          border-color: rgba(229, 50, 45, 0.45);
          background:
            radial-gradient(ellipse at 0% 0%, rgba(229,50,45,0.16), transparent 55%),
            linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01));
        }
        .pkg-left {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 40px;
        }
        .pkg-num {
          font-size: clamp(96px, 14vw, 200px);
          font-weight: 600;
          line-height: 0.8;
          letter-spacing: -0.06em;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.18);
        }
        .pkg.featured .pkg-num { -webkit-text-stroke-color: rgba(229, 50, 45, 0.7); }
        .pkg-label {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
        }
        html[lang="ar"] .pkg-label { letter-spacing: 0; font-size: 13px; }
        .pkg-badge {
          font-size: 11px;
          letter-spacing: 0.04em;
          color: #fff;
          background: var(--red);
          padding: 3px 10px;
          border-radius: 999px;
          text-transform: none;
        }
        .pkg-title {
          margin-top: 12px;
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1;
        }
        .pkg-price {
          margin-top: 20px;
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 6px 12px;
        }
        .pkg-price strong { font-size: clamp(26px, 2.6vw, 34px); font-weight: 600; letter-spacing: -0.03em; }
        .pkg-price span { color: var(--muted); font-size: 15px; }
        .pkg-right { align-self: center; }
        .pkg-inc {
          margin: 32px 0 16px;
          padding-top: 24px;
          border-top: 1px solid var(--line);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
        }
        html[lang="ar"] .pkg-inc { letter-spacing: 0; font-size: 13px; }
        .pkg-title { overflow-wrap: anywhere; }
        @media (max-width: 860px) {
          .pkg { grid-template-columns: minmax(0, 1fr); gap: 28px; }
          .pkg-left { flex-direction: row-reverse; justify-content: space-between; align-items: flex-start; gap: 16px; }
          .pkg-left > div { min-width: 0; }
          .pkg-num { font-size: 72px; }
          .pkg-inc { margin-top: 24px; }
        }
        @media (max-width: 480px) {
          .pkg { padding: 24px 20px; border-radius: 22px; }
          .pkg-left { flex-direction: column-reverse; }
          .pkg-num { font-size: 56px; }
          .pkg .btn { width: 100% !important; }
          .pkg-jump { gap: 6px; }
          .pkg-jump a { font-size: 12px; padding: 7px 12px; }
        }
      `}</style>
    </>
  );
}
