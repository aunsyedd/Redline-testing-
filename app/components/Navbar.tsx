"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/app/context/LanguageContext";

/** Width at/below which the burger menu replaces the inline links. */
const MOBILE_BP = 960;

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { tr, toggleLocale } = useLanguage();
  const pathname = usePathname();

  const links = useMemo(
    () => [
      { label: tr.nav.shoots, href: "/shoots" },
      { label: tr.nav.plans, href: "/Plans" },
      { label: tr.nav.pricingDeck, href: "/Pkg2" },
    ],
    [tr]
  );

  // Solid bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when growing past the mobile breakpoint, or on Escape
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MOBILE_BP + 1}px)`);
    const onChange = () => mq.matches && setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock page scroll behind the open menu (html + body so iOS Safari obeys)
  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const prevHtml = html.style.overflow;
    const prevBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href;
  const allLinks = [...links, { label: tr.nav.contact, href: "/contact" }];

  return (
    <>
      <header className={`nav ${scrolled || menuOpen ? "is-solid" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="nav-inner">
          <Link
            href="/"
            className="nav-logo"
            aria-label="REDLINE VFX — Home"
            onClick={() => setMenuOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-crop.png" alt="REDLINE VFX" width={523} height={321} />
          </Link>

          <nav className="nav-links" aria-label="Main">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive(link.href) ? "active" : ""}`}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              onClick={toggleLocale}
              className="lang-btn"
              aria-label={tr.nav.langToggle}
            >
              <GlobeIcon />
              <span>{tr.nav.langToggle}</span>
            </button>

            <Link href="/contact" className="btn btn-primary btn-sm nav-cta">
              {tr.nav.contact}
              <span className="arrow">→</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label={menuOpen ? tr.nav.closeMenu : tr.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`burger ${menuOpen ? "open" : ""}`}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE / TABLET MENU */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="m-nav" aria-label="Mobile">
          {allLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`m-link ${isActive(link.href) ? "active" : ""}`}
              aria-current={isActive(link.href) ? "page" : undefined}
              style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms" }}
            >
              <span className="m-num">0{i + 1}</span>
              <span className="m-label">{link.label}</span>
              <span className="m-arrow" aria-hidden>→</span>
            </Link>
          ))}
        </nav>

        <div className="m-foot">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              toggleLocale();
              setMenuOpen(false);
            }}
          >
            <GlobeIcon />
            {tr.nav.langToggle}
          </button>
          <a href="mailto:info@redlinevfx.com" className="m-mail">
            info@redlinevfx.com
          </a>
        </div>
      </div>

      <style>{`
        /* ── Bar ── */
        .nav {
          position: fixed;
          top: 0;
          inset-inline: 0;
          z-index: 100;
          padding: max(14px, env(safe-area-inset-top)) max(var(--gutter), env(safe-area-inset-right)) 0 max(var(--gutter), env(safe-area-inset-left));
        }
        .nav-inner {
          max-width: var(--container);
          margin: 0 auto;
          height: 62px;
          /* 3 columns: logo | centred links | actions — the side columns can
             never be squeezed under their content, so nothing overlaps */
          display: grid;
          grid-template-columns: minmax(max-content, 1fr) auto minmax(max-content, 1fr);
          align-items: center;
          gap: 16px;
          padding-inline: 20px 10px;
          border-radius: 999px;
          border: 1px solid transparent;
          transition: background 0.4s var(--ease), border-color 0.4s var(--ease),
            box-shadow 0.4s var(--ease);
        }
        html[dir="rtl"] .nav-inner { padding-inline: 20px 10px; }
        .nav.is-solid .nav-inner {
          background: rgba(12, 12, 14, 0.75);
          border-color: var(--line);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8);
        }
        .nav-logo { display: flex; align-items: center; justify-self: start; }
        .nav-logo img { height: 34px; width: auto; }

        .nav-links { display: flex; align-items: center; gap: 2px; }
        .nav-link {
          padding: 9px 16px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-2);
          white-space: nowrap;
          transition: color 0.25s, background 0.25s;
        }
        .nav-link:hover { color: var(--text); background: rgba(255,255,255,0.05); }
        .nav-link.active { color: var(--text); background: rgba(255,255,255,0.08); }

        .nav-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          justify-self: end;
        }
        .lang-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 42px;
          padding: 0 14px;
          border-radius: 999px;
          background: transparent;
          border: 1px solid var(--line);
          color: var(--text-2);
          font-size: 13px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: color 0.25s, border-color 0.25s, background 0.25s;
        }
        .lang-btn:hover { color: var(--text); border-color: var(--line-strong); background: rgba(255,255,255,0.04); }

        .burger {
          display: none;
          position: relative;
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: 50%;
          border: 1px solid var(--line-strong);
          background: rgba(255,255,255,0.04);
          cursor: pointer;
          transition: background 0.25s, border-color 0.25s;
        }
        .burger:hover { background: rgba(255,255,255,0.08); }
        .burger span {
          position: absolute;
          left: 50%;
          width: 16px;
          height: 1.5px;
          background: #fff;
          border-radius: 2px;
          transform: translateX(-50%);
          transition: transform 0.35s var(--ease), top 0.35s var(--ease);
        }
        .burger span:nth-child(1) { top: 18px; }
        .burger span:nth-child(2) { top: 24px; }
        .burger.open span:nth-child(1) { top: 21px; transform: translateX(-50%) rotate(45deg); }
        .burger.open span:nth-child(2) { top: 21px; transform: translateX(-50%) rotate(-45deg); }

        /* Laptops: tighten the links a little */
        @media (max-width: 1180px) {
          .nav-link { padding: 9px 12px; }
        }

        /* Tablet & phone: burger menu */
        @media (max-width: ${MOBILE_BP}px) {
          .nav-links, .nav-cta { display: none !important; }
          .burger { display: block; }
          .nav-inner {
            grid-template-columns: 1fr auto;
            height: 58px;
            padding-inline: 16px 7px;
          }
          html[dir="rtl"] .nav-inner { padding-inline: 16px 7px; }
        }
        @media (max-width: 560px) {
          .nav { padding: max(10px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) 0 max(12px, env(safe-area-inset-left)); }
          .nav-logo img { height: 28px; }
          .lang-btn { height: 40px; padding: 0 12px; }
        }
        @media (max-width: 360px) {
          .lang-btn { padding: 0 10px; }
          .lang-btn svg { display: none; }
        }

        /* ── Mobile menu ── */
        .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 90;
          height: 100dvh;
          overflow-y: auto;
          overscroll-behavior: contain;
          background:
            radial-gradient(ellipse 80% 50% at 50% 0%, rgba(229, 50, 45, 0.08), transparent 70%),
            #060607;
          display: flex;
          flex-direction: column;
          gap: 32px;
          padding:
            calc(max(14px, env(safe-area-inset-top)) + 96px)
            max(var(--gutter), env(safe-area-inset-right))
            max(32px, env(safe-area-inset-bottom))
            max(var(--gutter), env(safe-area-inset-left));
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.4s var(--ease), visibility 0.4s;
        }
        .mobile-menu.open { opacity: 1; visibility: visible; }
        .m-nav {
          display: flex;
          flex-direction: column;
          width: 100%;
          max-width: 720px;
          margin-inline: auto;
        }
        .m-link {
          display: flex;
          align-items: baseline;
          gap: 16px;
          padding: clamp(14px, 2.6vh, 22px) 0;
          border-bottom: 1px solid var(--line);
          font-size: clamp(26px, 7vw, 44px);
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.15;
          color: var(--text);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.5s var(--ease), transform 0.5s var(--ease), color 0.2s;
        }
        html[lang="ar"] .m-link { letter-spacing: 0; }
        .mobile-menu.open .m-link { opacity: 1; transform: none; }
        .m-link.active, .m-link:hover { color: var(--red); }
        .m-num {
          flex-shrink: 0;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: var(--muted);
          font-variant-numeric: tabular-nums;
        }
        .m-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
        .m-arrow {
          align-self: center;
          font-size: 20px;
          color: var(--muted);
          transition: transform 0.3s var(--ease), color 0.2s;
        }
        html[dir="rtl"] .m-arrow { transform: scaleX(-1); }
        .m-link:hover .m-arrow { color: var(--red); transform: translateX(4px); }
        html[dir="rtl"] .m-link:hover .m-arrow { transform: scaleX(-1) translateX(4px); }
        .m-foot {
          margin-top: auto;
          width: 100%;
          max-width: 720px;
          margin-inline: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }
        .m-mail { color: var(--text-2); font-size: 15px; }
        .m-mail:hover { color: var(--text); }

        /* Landscape phones: short screens */
        @media (max-height: 500px) and (orientation: landscape) {
          .mobile-menu { padding-top: calc(max(10px, env(safe-area-inset-top)) + 80px); gap: 20px; }
          .m-link { font-size: 22px; padding: 10px 0; }
        }
      `}</style>
    </>
  );
}
