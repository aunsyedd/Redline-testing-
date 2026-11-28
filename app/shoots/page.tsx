"use client";

import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { FinalCTA, Footer } from "@/app/components/Bottom";
import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import { ServiceGrid } from "@/app/components/Services";
import { useLanguage } from "@/app/context/LanguageContext";

const REELS = [
  {
    src: "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/v1779856646/1_ollc97.mp4",
    desc: "showreelDesc1",
  },
  {
    src: "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/v1779856633/2_hvt0on.mp4",
    desc: "showreelDesc2",
  },
  {
    src: "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/v1779856642/3_feh0yu.mp4",
    desc: "showreelDesc2",
  },
  {
    src: "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/v1779856659/4_cuqhiq.mp4",
    desc: "showreelDesc3",
  },
  {
    src: "https://res.cloudinary.com/dvjvat0na/video/upload/f_auto,q_auto,c_scale,w_1280,vc_auto/v1779856642/5_pmes0a.mp4",
    desc: "showreelDesc3",
  },
] as const;

export default function ShootsPage() {
  const { tr } = useLanguage();

  return (
    <>
      <Navbar />

      <main style={{ minHeight: "100vh" }}>
        <PageHeader
          eyebrow={tr.shoots.showreel}
          title={tr.shoots.title}
          highlight={tr.shoots.titleHighlight}
          sub={tr.shoots.sub}
          aside={
            <Link href="/contact" className="btn btn-primary" style={{ width: "fit-content" }}>
              {tr.shoots.ctaBtn}
              <span className="arrow">→</span>
            </Link>
          }
        />

        {/* SHOWREELS */}
        <section className="container reels">
          {REELS.map((reel, i) => (
            <Reveal key={reel.src} className={`reel ${i === 0 ? "reel-feature" : ""}`}>
              <div className="reel-frame">
                <video controls playsInline preload="metadata">
                  <source src={reel.src} type="video/mp4" />
                </video>
              </div>
              <div className="reel-meta">
                <span className="reel-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="reel-title">{tr.shoots.showreel}</span>
                <span className="reel-desc muted">{tr.shoots[reel.desc]}</span>
              </div>
            </Reveal>
          ))}
        </section>

        {/* SERVICES */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <span className="eyebrow">{tr.capabilities.label}</span>
                <h2 className="h2">{tr.capabilities.title}</h2>
              </div>
            </Reveal>
            <ServiceGrid services={tr.shoots.services} />
          </div>
        </section>

        <FinalCTA />
      </main>

      <Footer />

      <style>{`
        .reels {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px 20px;
        }
        .reel-feature { grid-column: 1 / -1; }
        .reel-frame {
          position: relative;
          aspect-ratio: 16 / 9;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: #000;
          border: 1px solid var(--line);
          box-shadow: 0 40px 80px -40px rgba(0,0,0,0.9);
        }
        .reel-frame video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          background: #000;
        }
        .reel-meta {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 6px 14px;
          padding: 18px 4px 0;
        }
        .reel-num { font-size: 13px; color: var(--red); font-variant-numeric: tabular-nums; }
        .reel-title { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; }
        .reel-desc { font-size: 15px; }
        @media (max-width: 760px) {
          .reels { grid-template-columns: 1fr; gap: 32px; }
        }
      `}</style>
    </>
  );
}
