"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

/*
  First-visit intro — a "render pass".
  1. The logo appears as a faint grey ghost.
  2. The Red Line (a glowing scan line) sweeps across it and renders the logo
     in full colour behind it, while a counter runs 000 → 100.
  3. The content fades and five panels lift away in a stagger to reveal the site.

  The page renders underneath the whole time (server HTML keeps real content).
  Returning visitors in the same session never see it: an inline script in
  <head> marks them before first paint and CSS hides the overlay.
*/

const SCAN_DELAY = 350; // ghost logo settles first
const SCAN = 1150; // red line sweep
const HOLD = 200; // beat on the finished frame
const EXIT_AT = SCAN_DELAY + SCAN + HOLD; // content fades, panels start lifting
const PANELS = 5;
const STAGGER = 70;
const LIFT = 750;
const DONE_AT = EXIT_AT + (PANELS - 1) * STAGGER + LIFT;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

export default function Loader() {
  const { tr } = useLanguage();
  const [gone, setGone] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;

    // Returning visitor: already hidden by CSS before paint — just unmount.
    if (root.dataset.visited === "1") {
      const t = setTimeout(() => setGone(true), 0);
      return () => clearTimeout(t);
    }

    root.style.overflow = "hidden";
    root.classList.add("is-loading"); // re-assert (React dev re-runs effects)

    // Counter runs in step with the scan line (written straight to the DOM).
    let raf = 0;
    const start = performance.now() + SCAN_DELAY;
    const tick = (now: number) => {
      const p = Math.min(Math.max((now - start) / SCAN, 0), 1);
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(easeInOutCubic(p) * 100)).padStart(3, "0");
      }
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const lift = setTimeout(() => {
      root.classList.remove("is-loading");
      root.style.overflow = "";
      try {
        sessionStorage.setItem("visited", "true");
      } catch {}
    }, EXIT_AT + 150);
    const done = setTimeout(() => setGone(true), DONE_AT);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(lift);
      clearTimeout(done);
      root.classList.remove("is-loading");
      root.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className="site-loader" role="status" aria-label="Loading">
      {/* Curtain panels (the dark backdrop that lifts away) */}
      <div className="sl-panels" aria-hidden>
        {Array.from({ length: PANELS }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${EXIT_AT + i * STAGGER}ms` }} />
        ))}
      </div>

      <div className="sl-content">
        {/* Logo render pass */}
        <div className="sl-stage" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-crop.png" alt="" className="sl-logo sl-ghost" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-crop.png" alt="" className="sl-logo sl-render" />
          <span className="sl-scan" />
        </div>

        <span className="sl-sub">{tr.loader.sub}</span>

        {/* Bottom studio bar */}
        <div className="sl-bar">
          <div className="sl-track">
            <span />
          </div>
          <div className="sl-bar-row">
            <span className="sl-label">{tr.hero.intro}</span>
            <span className="sl-count">
              <span ref={countRef}>000</span>
              <small>%</small>
            </span>
          </div>
        </div>
      </div>

      <style>{`
        html[data-visited="1"] .site-loader { display: none; }

        .site-loader {
          position: fixed;
          inset: 0;
          z-index: 10001;
          pointer-events: auto;
          animation: slRelease 1ms linear ${EXIT_AT}ms forwards;
        }

        /* ── Curtain ── */
        .sl-panels {
          position: absolute;
          inset: 0;
          display: flex;
        }
        .sl-panels span {
          flex: 1;
          height: 100%;
          background: #060607;
          box-shadow: 0 0 0 1px #060607; /* no hairline seams between panels */
          animation-name: slLift;
          animation-duration: ${LIFT}ms;
          animation-timing-function: cubic-bezier(0.76, 0, 0.24, 1);
          animation-fill-mode: forwards;
          will-change: transform;
        }

        /* ── Content ── */
        .sl-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          animation: slFadeOut 350ms ease ${EXIT_AT - 50}ms forwards;
        }
        .sl-content::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 50% 40% at 50% 50%, rgba(229, 50, 45, 0.09), transparent 70%);
          pointer-events: none;
        }

        .sl-stage {
          position: relative;
          width: clamp(200px, 26vw, 300px);
          direction: ltr;
        }
        .sl-logo {
          display: block;
          width: 100%;
          height: auto;
        }
        .sl-ghost {
          filter: grayscale(1) brightness(1.6);
          opacity: 0;
          animation: slGhost 500ms ease forwards;
        }
        .sl-render {
          position: absolute;
          inset: 0;
          clip-path: inset(0 100% 0 0);
          animation: slReveal ${SCAN}ms ${EASE} ${SCAN_DELAY}ms forwards;
        }
        .sl-scan {
          position: absolute;
          top: -22%;
          bottom: -22%;
          left: 0;
          width: 2px;
          margin-left: -1px;
          background: linear-gradient(180deg, transparent, var(--red) 18%, #ff8a84 50%, var(--red) 82%, transparent);
          box-shadow: 0 0 18px 2px rgba(229, 50, 45, 0.55);
          opacity: 0;
          animation:
            slScan ${SCAN}ms ${EASE} ${SCAN_DELAY}ms forwards,
            slScanFade 250ms ease ${SCAN_DELAY + SCAN}ms forwards;
        }
        /* soft light trailing the scan line */
        .sl-scan::before {
          content: "";
          position: absolute;
          top: 18%;
          bottom: 18%;
          right: 1px;
          width: 70px;
          background: linear-gradient(90deg, transparent, rgba(229, 50, 45, 0.18));
        }

        .sl-sub {
          position: relative;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.34em;
          text-transform: uppercase;
          color: var(--muted);
          opacity: 0;
          animation: fadeIn 600ms ease 300ms forwards;
        }
        html[lang="ar"] .sl-sub { letter-spacing: 0; font-size: 13px; }

        /* ── Bottom studio bar ── */
        .sl-bar {
          position: absolute;
          left: var(--gutter);
          right: var(--gutter);
          bottom: clamp(24px, 4vw, 44px);
          opacity: 0;
          animation: fadeIn 500ms ease 150ms forwards;
        }
        .sl-track {
          position: relative;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          overflow: hidden;
        }
        .sl-track span {
          position: absolute;
          inset: 0;
          background: var(--red);
          transform: scaleX(0);
          transform-origin: left;
          animation: slGrow ${SCAN}ms ${EASE} ${SCAN_DELAY}ms forwards;
        }
        html[dir="rtl"] .sl-track span { transform-origin: right; }
        .sl-bar-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          padding-top: 16px;
        }
        .sl-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
        }
        html[lang="ar"] .sl-label { letter-spacing: 0; font-size: 12px; }
        .sl-count {
          direction: ltr;
          display: inline-flex;
          align-items: flex-start;
          gap: 4px;
          font-size: clamp(44px, 7vw, 88px);
          font-weight: 300;
          line-height: 0.8;
          letter-spacing: -0.04em;
          color: var(--text);
          font-variant-numeric: tabular-nums;
        }
        .sl-count small {
          font-size: 0.28em;
          font-weight: 500;
          letter-spacing: 0;
          color: var(--red);
          margin-top: 0.15em;
        }

        /* ── Keyframes ── */
        @keyframes slGhost { to { opacity: 0.14; } }
        @keyframes slReveal { to { clip-path: inset(0 0 0 0); } }
        @keyframes slScan {
          0% { left: 0; opacity: 1; }
          100% { left: 100%; opacity: 1; }
        }
        @keyframes slScanFade { to { opacity: 0; } }
        @keyframes slGrow { to { transform: scaleX(1); } }
        @keyframes slFadeOut { to { opacity: 0; transform: translateY(-12px); } }
        @keyframes slLift { to { transform: translateY(-101%); } }
        @keyframes slRelease { to { pointer-events: none; } }
      `}</style>
    </div>
  );
}
