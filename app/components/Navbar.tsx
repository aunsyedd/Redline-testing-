"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/app/context/LanguageContext";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className={`nav ${scrolled || menuOpen ? "is-solid" : ""}`}>
        <div className="nav-inner">
          <Link
            href="/"
            className="nav-logo"
            aria-label="REDLINE VFX — Home"
            onClick={() => setMenuOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-crop.png" alt="REDLINE VFX" />
          </Link>

          <nav className="nav-links" aria-label="Main">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive(link.href) ? "active" : ""}`}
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
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              {tr.nav.langToggle}
            </button>

            <Link href="/contact" className="btn btn-primary btn-sm nav-cta">
              {tr.nav.contact}
              <span className="arrow">→</span>
            </Link>

            <button
              onClick={() => setMenuOpen((p) => !p)}
              aria-label={menuOpen ? tr.nav.closeMenu : tr.nav.openMenu}
              aria-expanded={menuOpen}
              className={`burger ${menuOpen ? "open" : ""}`}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <nav>
          {[...links, { label: tr.nav.contact, href: "/contact" }].map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`m-link ${isActive(link.href) ? "active" : ""}`}
              style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms" }}
            >
              <span className="m-num">0{i + 1}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            toggleLocale();
            setMenuOpen(false);
          }}
        >
          {tr.nav.langToggle}
        </button>
      </div>

      <style>{`
        .nav {
          position: fixed;
          top: 0;
          inset-inline: 0;
          z-index: 100;
          padding: 14px var(--gutter);
          transition: padding 0.4s var(--ease);
        }
        .nav-inner {
          max-width: var(--container);
          margin: 0 auto;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 0 10px 0 20px;
          border-radius: 999px;
          border: 1px solid transparent;
          transition: background 0.4s var(--ease), border-color 0.4s var(--ease),
            box-shadow 0.4s var(--ease);
        }
        html[dir="rtl"] .nav-inner { padding: 0 20px 0 10px; }
        .nav.is-solid .nav-inner {
          background: rgba(12, 12, 14, 0.72);
          border-color: var(--line);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8);
        }
        .nav-logo { display: flex; align-items: center; flex-shrink: 0; }
        .nav-logo img { height: 34px; width: auto; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .nav-link {
          position: relative;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-2);
          transition: color 0.25s, background 0.25s;
          white-space: nowrap;
        }
        .nav-link:hover { color: var(--text); background: rgba(255,255,255,0.05); }
        .nav-link.active { color: var(--text); background: rgba(255,255,255,0.07); }

        .nav-actions { display: flex; align-items: center; gap: 8px; }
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
          cursor: pointer;
          transition: color 0.25s, border-color 0.25s, background 0.25s;
        }
        .lang-btn:hover { color: var(--text); border-color: var(--line-strong); background: rgba(255,255,255,0.04); }

        .burger {
          display: none;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid var(--line-strong);
          background: rgba(255,255,255,0.04);
          cursor: pointer;
          position: relative;
        }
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
        .burger span:nth-child(1) { top: 17px; }
        .burger span:nth-child(2) { top: 23px; }
        .burger.open span:nth-child(1) { top: 20px; transform: translateX(-50%) rotate(45deg); }
        .burger.open span:nth-child(2) { top: 20px; transform: translateX(-50%) rotate(-45deg); }

        .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 90;
          background: rgba(6, 6, 7, 0.96);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 120px var(--gutter) 40px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s var(--ease);
        }
        .mobile-menu.open { opacity: 1; pointer-events: auto; }
        .mobile-menu nav { display: flex; flex-direction: column; }
        .m-link {
          display: flex;
          align-items: baseline;
          gap: 16px;
          padding: 18px 0;
          border-bottom: 1px solid var(--line);
          font-size: clamp(28px, 8vw, 40px);
          font-weight: 600;
          letter-spacing: -0.03em;
          color: var(--text);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.5s var(--ease), transform 0.5s var(--ease), color 0.2s;
        }
        .mobile-menu.open .m-link { opacity: 1; transform: none; }
        .m-link.active, .m-link:hover { color: var(--red); }
        .m-num { font-size: 12px; color: var(--muted); letter-spacing: 0.1em; font-weight: 500; }

        @media (max-width: 860px) {
          .nav-links, .lang-btn, .nav-cta { display: none !important; }
          .burger { display: block; }
          .nav { padding: 10px 14px; }
          .nav-logo img { height: 30px; }
        }
      `}</style>
    </>
  );
}
