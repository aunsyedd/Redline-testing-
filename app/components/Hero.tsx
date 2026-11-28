"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

const VIDEO_1 =
  "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/web_video_002_n9casa.mp4";
const VIDEO_2 =
  "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/Highlightes2_zm3wam.mp4";

export default function Hero() {
  const { tr } = useLanguage();
  const [activeVideo, setActiveVideo] = useState(0);

  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Alternate between the two clips with a crossfade
  useEffect(() => {
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (!v1 || !v2) return;

    v1.muted = true;
    v2.muted = true;
    v1.currentTime = 0;
    v1.play().catch(() => {});

    const onEnd1 = () => {
      setActiveVideo(1);
      v2.currentTime = 0;
      v2.play().catch(() => {});
    };
    const onEnd2 = () => {
      setActiveVideo(0);
      v1.currentTime = 0;
      v1.play().catch(() => {});
    };

    v1.addEventListener("ended", onEnd1);
    v2.addEventListener("ended", onEnd2);
    return () => {
      v1.removeEventListener("ended", onEnd1);
      v2.removeEventListener("ended", onEnd2);
    };
  }, []);

  // Pause playback when the hero is off-screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const active = activeVideo === 0 ? video1Ref.current : video2Ref.current;
        if (entry.isIntersecting) active?.play().catch(() => {});
        else {
          video1Ref.current?.pause();
          video2Ref.current?.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [activeVideo]);

  return (
    <section ref={sectionRef} className="hero">
      {/* VIDEO LAYER */}
      <div className="hero-media" aria-hidden>
        <video
          ref={video1Ref}
          autoPlay
          muted
          playsInline
          preload="metadata"
          className={activeVideo === 0 ? "on" : ""}
        >
          <source src={VIDEO_1} type="video/mp4" />
        </video>
        <video
          ref={video2Ref}
          muted
          playsInline
          preload="metadata"
          className={activeVideo === 1 ? "on" : ""}
        >
          <source src={VIDEO_2} type="video/mp4" />
        </video>
        <div className="hero-shade" />
      </div>

      {/* CONTENT */}
      <div className="container hero-content">
        <span className="pill eyebrow fade-up">{tr.hero.intro}</span>

        <h1 className="h1 hero-title fade-up delay-1">
          {tr.hero.headline}
          <span className="serif accent">{tr.hero.headlineHighlight}</span>
        </h1>

        <div className="hero-row fade-up delay-2">
          <p className="lead hero-sub">{tr.hero.sub}</p>

          <div className="hero-actions">
            <Link href="/shoots" className="btn btn-primary">
              {tr.hero.btnShoots}
              <span className="arrow">→</span>
            </Link>
            <Link href="/Plans" className="btn btn-ghost">
              {tr.hero.btnPlans}
            </Link>
          </div>
        </div>
      </div>

      {/* BOTTOM STRIP */}
      <div className="container fade-up delay-3">
       <div className="hero-strip">
        <div className="hero-strip-text">
          <strong>{tr.hero.eyebrow}</strong>
          <span>{tr.hero.teamLine}</span>
        </div>
        <a href="#services" className="hero-scroll">
          <span>{tr.hero.scroll}</span>
          <span className="hero-scroll-line" />
        </a>
       </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          overflow: hidden;
          background: #050505;
          isolation: isolate;
        }
        .hero-media {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
        }
        .hero-media video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transform: scale(1.04);
          filter: contrast(1.06) saturate(1.05) brightness(0.7);
          transition: opacity 1.2s ease-in-out, transform 8s ease-out;
          will-change: opacity, transform;
        }
        .hero-media video.on { opacity: 1; transform: scale(1); }
        .hero-shade {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(6,6,7,0.65) 0%, rgba(6,6,7,0.15) 30%, rgba(6,6,7,0.4) 60%, #060607 100%),
            radial-gradient(ellipse at 20% 80%, rgba(229,50,45,0.18), transparent 55%);
        }
        html[dir="rtl"] .hero-shade {
          background:
            linear-gradient(180deg, rgba(6,6,7,0.65) 0%, rgba(6,6,7,0.15) 30%, rgba(6,6,7,0.4) 60%, #060607 100%),
            radial-gradient(ellipse at 80% 80%, rgba(229,50,45,0.18), transparent 55%);
        }
        .hero-content {
          padding-top: calc(var(--nav-h) + 80px);
          padding-bottom: clamp(40px, 6vw, 72px);
        }
        .hero-title {
          max-width: 15ch;
          margin: 28px 0 clamp(28px, 4vw, 44px);
          text-wrap: balance;
          text-shadow: 0 4px 40px rgba(0,0,0,0.45);
        }
        html[lang="ar"] .hero-title { max-width: 18ch; }
        .hero-title .serif { display: inline; }
        .hero-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 28px 48px;
        }
        .hero-sub { max-width: 520px; color: #d4d4d8; }
        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .hero-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-block: 22px 28px;
          border-top: 1px solid var(--line);
        }
        .hero-strip-text {
          display: flex;
          flex-wrap: wrap;
          gap: 6px 14px;
          font-size: 14px;
          color: var(--muted);
        }
        .hero-strip-text strong { color: var(--text); font-weight: 600; }
        .hero-scroll {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-2);
          flex-shrink: 0;
        }
        .hero-scroll-line {
          position: relative;
          width: 48px;
          height: 1px;
          background: var(--line-strong);
          overflow: hidden;
        }
        .hero-scroll-line::after {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--red);
          animation: scrollLine 2.2s var(--ease) infinite;
        }
        @keyframes scrollLine {
          0% { transform: translateX(-100%); }
          60%, 100% { transform: translateX(100%); }
        }
        @media (max-width: 640px) {
          .hero-actions { width: 100%; }
          .hero-actions .btn { flex: 1 1 auto; }
          .hero-scroll { display: none; }
        }
      `}</style>
    </section>
  );
}
