"use client";

import type { ReactNode } from "react";

/** Consistent top-of-page header used by inner pages. */
export default function PageHeader({
  eyebrow,
  title,
  highlight,
  sub,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  highlight?: ReactNode;
  sub?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="page-header-glow" aria-hidden />
      <div className="container page-header-inner">
        <div className="fade-up">
          <span className="pill eyebrow">{eyebrow}</span>
          <h1 className="h1 page-header-title">
            {title}
            {highlight && (
              <>
                {" "}
                <span className="serif accent">{highlight}</span>
              </>
            )}
          </h1>
        </div>
        {(sub || aside) && (
          <div className="page-header-side fade-up delay-1">
            {sub && <p className="lead">{sub}</p>}
            {aside}
          </div>
        )}
      </div>

      <style>{`
        .page-header {
          position: relative;
          padding-top: calc(var(--nav-h) + clamp(56px, 9vw, 120px));
          padding-bottom: clamp(48px, 7vw, 88px);
          overflow: hidden;
        }
        .page-header-glow {
          position: absolute;
          top: -30%;
          left: 50%;
          width: min(1100px, 120%);
          aspect-ratio: 2 / 1;
          transform: translateX(-50%);
          background: radial-gradient(ellipse at center, rgba(229,50,45,0.16), transparent 60%);
          pointer-events: none;
        }
        .page-header-inner {
          position: relative;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px 64px;
        }
        .page-header-title {
          margin-top: 24px;
          font-size: clamp(44px, 7vw, 96px);
          max-width: 14ch;
        }
        html[lang="ar"] .page-header-title { max-width: 18ch; }
        .page-header-side {
          max-width: 440px;
          display: grid;
          gap: 24px;
        }
      `}</style>
    </header>
  );
}
