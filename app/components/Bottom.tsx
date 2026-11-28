"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import Reveal from "@/app/components/Reveal";

// ─────────────────────────────────────────────
// CASE STUDY (not currently mounted on any page)
// ─────────────────────────────────────────────
export function CaseStudy() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow" style={{ marginBottom: 32 }}>Case Study</span>
        <div
          className="card"
          style={{
            marginTop: 28,
            padding: "clamp(28px, 5vw, 56px)",
            display: "grid",
            gap: 32,
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            alignItems: "center",
          }}
        >
          <div style={{ display: "grid", gap: 18 }}>
            <span className="pill" style={{ width: "fit-content", fontSize: 12, color: "var(--text-2)" }}>
              F&B · Social Media
            </span>
            <h3 className="h2" style={{ fontSize: "clamp(26px, 3.4vw, 40px)" }}>
              Chef Station —{" "}
              <span className="serif muted">F&B social built from zero.</span>
            </h3>
            <p className="lead" style={{ fontSize: 15 }}>
              Built and run by our founder. The exact same playbook — strategy,
              shoot, post — is now available to F&B brands across Jeddah and
              Makkah.
            </p>
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap", marginTop: 8 }}>
              {[
                { label: "Followers", value: "0 → 12K" },
                { label: "Avg. reach", value: "40K/mo" },
                { label: "Timeline", value: "6 months" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.03em" }}>{s.value}</div>
                  <div className="muted" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ justifySelf: "end" }}>
            <Link href="/contact" className="btn btn-primary">
              Get this playbook <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// FINAL CTA
// ─────────────────────────────────────────────
export function FinalCTA() {
  const { tr } = useLanguage();

  return (
    <section id="contact" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="cta-card">
          <div className="cta-glow" aria-hidden />
          <div className="cta-grid" aria-hidden />

          <span className="eyebrow pill">{tr.cta.eyebrow}</span>

          <h2 className="h2" style={{ maxWidth: 900, margin: "28px auto 20px", position: "relative" }}>
            {tr.cta.headline}
            <br />
            <span className="serif accent">{tr.cta.headlineHighlight}</span>
          </h2>

          <p className="lead" style={{ position: "relative", marginBottom: 40 }}>
            {tr.cta.sub}
          </p>

          <div className="cta-actions">
            <button type="button" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.556 4.121 1.523 5.851L0 24l6.29-1.497A11.932 11.932 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.838 0-3.568-.467-5.079-1.285l-.362-.215-3.736.889.924-3.64-.236-.374A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              {tr.cta.whatsapp}
            </button>

            <Link href="/contact" className="btn btn-ghost">
              {tr.cta.brief}
            </Link>
          </div>

          <p className="muted" style={{ marginTop: 40, fontSize: 13, position: "relative" }}>
            {tr.cta.trust}
          </p>
        </Reveal>
      </div>

      <style>{`
        .cta-card {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: clamp(56px, 9vw, 120px) clamp(24px, 6vw, 80px);
          border-radius: 32px;
          border: 1px solid var(--line);
          background: linear-gradient(180deg, #0e0e11, #08080a);
        }
        .cta-glow {
          position: absolute;
          left: 50%;
          bottom: -60%;
          width: 120%;
          aspect-ratio: 2 / 1;
          transform: translateX(-50%);
          background: radial-gradient(ellipse at center, rgba(229,50,45,0.35), transparent 60%);
          pointer-events: none;
        }
        .cta-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at 50% 40%, #000 20%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at 50% 40%, #000 20%, transparent 70%);
          pointer-events: none;
        }
        .cta-actions {
          position: relative;
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/redlinevfx.studio?igsh=MnF2ZXd3YXhseTEx",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61589104636306",
  },
];

export function Footer() {
  const { tr } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    { label: tr.nav.shoots, href: "/shoots" },
    { label: tr.nav.plans, href: "/Plans" },
    { label: tr.nav.pricingDeck, href: "/Pkg2" },
    { label: tr.nav.contact, href: "/contact" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="REDLINE VFX — Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo-crop.png" alt="REDLINE VFX" style={{ height: 44, width: "auto" }} />
            </Link>
            <p className="muted" style={{ maxWidth: 340, fontSize: 15, marginTop: 20 }}>
              {tr.hero.studioLine}
            </p>
            <a href="mailto:info@redlinevfx.com" className="footer-mail">
              info@redlinevfx.com
            </a>
          </div>

          <div className="footer-col">
            <h4>{tr.footer.explore}</h4>
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>{tr.footer.follow}</h4>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} Redline VFX Studio · {tr.footer.location}
          </span>
          <span>
            {tr.footer.engineered}{" "}
            <a href="https://www.nexoratech.info/" target="_blank" rel="noopener noreferrer">
              Nexora Tech ↗
            </a>
          </span>
        </div>
      </div>

      <style>{`
        .footer {
          position: relative;
          border-top: 1px solid var(--line);
          background: #050506;
          padding-top: clamp(56px, 8vw, 96px);
        }
        .footer::before {
          content: "";
          position: absolute;
          top: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: min(480px, 60%);
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--red), transparent);
        }
        .footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 48px;
          padding-bottom: clamp(48px, 6vw, 72px);
        }
        .footer-mail {
          display: inline-block;
          margin-top: 20px;
          font-size: 15px;
          color: var(--text);
          border-bottom: 1px solid var(--line-strong);
          padding-bottom: 2px;
          transition: border-color 0.25s, color 0.25s;
        }
        .footer-mail:hover { color: var(--red); border-color: var(--red); }
        .footer-col { display: flex; flex-direction: column; gap: 12px; }
        .footer-col h4 {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 6px;
        }
        html[lang="ar"] .footer-col h4 { letter-spacing: 0; font-size: 13px; }
        .footer-col a {
          color: var(--text-2);
          font-size: 15px;
          width: fit-content;
          transition: color 0.2s;
        }
        .footer-col a:hover { color: var(--text); }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 24px 0 32px;
          border-top: 1px solid var(--line);
          font-size: 13px;
          color: var(--muted);
        }
        .footer-bottom a { color: var(--text-2); transition: color 0.2s; }
        .footer-bottom a:hover { color: var(--red); }
        @media (max-width: 720px) {
          .footer-top { grid-template-columns: 1fr 1fr; }
          .footer-brand { grid-column: 1 / -1; }
        }
      `}</style>
    </footer>
  );
}
