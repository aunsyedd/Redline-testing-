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

<<<<<<< HEAD
          {/* Table header — desktop only */}
          <div
            className="pricing-table-header"
            style={{
              display: "grid",
              gridTemplateColumns: "52px 1fr 1fr 180px 44px",
              gap: "clamp(12px, 2vw, 24px)",
              padding: "0 0 12px",
              borderBottom: "1px solid #1a1a1a",
              marginBottom: 0,
              alignItems: "center",
            }}
          >
            {tr.plansPage.tableHeaders.map((h) => (
              <span
                key={h}
                style={{
                  fontSize: 9,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#c2c2c2",
                  fontWeight: 600,
                }}
              >
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          <div>
            {items.map((item, index) => {
              return (
                <div
                  key={index}
                  style={{
                    position: "relative",
                    borderTop: "1px solid #141414",
                    transition: "background 0.25s ease",
                  }}
                  className={`pricing-row${
                    item.featured ? " pricing-row-featured" : ""
                  }`}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(229,50,50,0.025)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                  }}
                >
                  {/* Featured tag */}
                  {item.featured && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 1,
                        background:
                          "linear-gradient(90deg, #e53232 0%, transparent 60%)",
                        opacity: 0.6,
                      }}
                    />
                  )}

                  {/* DESKTOP ROW */}
                  <div
                    className="pricing-row-desktop"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "52px 1fr 1fr 180px 44px",
                      gap: "clamp(12px, 2vw, 24px)",
                      padding: "clamp(20px, 3vw, 28px) 0",
                      alignItems: "center",
                    }}
                  >
                    {/* ID */}
                    <span
                      style={{
                        color: "#e53232",
                        fontSize: "clamp(13px, 2vw, 16px)",
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        opacity: 0.7,
                      }}
                    >
                      {item.id}
                    </span>

                    {/* Title + Type */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "clamp(14px, 2vw, 18px)",
                            fontWeight: 700,
                            color: "#f5f5f5",
                            letterSpacing: "-0.01em",
                          }}
                        >
                          {item.title}
                        </span>

                        {item.featured && (
                          <span
                            style={{
                              fontSize: 8,
                              letterSpacing: "0.16em",
                              textTransform: "uppercase",
                              color: "#e53232",
                              background: "rgba(229,50,50,0.1)",
                              border: "1px solid rgba(229,50,50,0.2)",
                              padding: "3px 8px",
                              fontWeight: 700,
                            }}
                          >
                            {tr.plansPage.popular}
                          </span>
                        )}
                      </div>

                      <div
                        style={{
                          fontSize: 10,
                          color: "#dfdfdf",
                          marginTop: 4,
                          fontWeight: 600,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.type}
                      </div>
                    </div>

                    {/* Desc */}
                    <div
                      style={{
                        fontSize: "clamp(11px, 1.5vw, 13px)",
                        color: "#dfdfdf",
                        lineHeight: 1.7,
                      }}
                    >
                      {item.desc}
                    </div>

                    {/* Price */}
                    <div>
                      <div
                        style={{
                          fontSize: "clamp(14px, 2vw, 20px)",
                          fontWeight: 700,
                          color: "#dfdfdf",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {item.price}
                      </div>

                      <div
                        style={{
                          fontSize: 10,
                          color: "#dfdfdf",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginTop: 2,
                        }}
                      >
                        {item.sub}
                      </div>
                    </div>

                    {/* Arrow */}
                    <div style={{ position: "relative", display: "inline-block" }}>
                      <button
                        onClick={() => handlePlanClick(item.id)}
                        style={{
                          background: "transparent",
                          border: "1px solid #1e1e1e",
                          color: "#e53232",
                          width: 44,
                          height: 44,
                          borderRadius: "50%",
                          fontSize: 16,
                          transition: "all 0.25s ease",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          flexShrink: 0,
                          position: "relative",
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget;

                          el.style.background = "#e53232";
                          el.style.color = "#fff";
                          el.style.borderColor = "#e53232";
                          el.style.transform = isRtl
                            ? "translateX(-3px)"
                            : "translateX(3px)";

                          const tooltip =
                            el.nextElementSibling as HTMLElement;

                          if (tooltip) {
                            tooltip.style.opacity = "1";
                            tooltip.style.visibility = "visible";
                            tooltip.style.transform = isRtl
                              ? "translateX(50%) translateY(0)"
                              : "translateX(-50%) translateY(0)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget;

                          el.style.background = "transparent";
                          el.style.color = "#e53232";
                          el.style.borderColor = "#1e1e1e";
                          el.style.transform = "translateX(0)";

                          const tooltip =
                            el.nextElementSibling as HTMLElement;

                          if (tooltip) {
                            tooltip.style.opacity = "0";
                            tooltip.style.visibility = "hidden";
                            tooltip.style.transform = isRtl
                              ? "translateX(50%) translateY(5px)"
                              : "translateX(-50%) translateY(5px)";
                          }
                        }}
                      >
                        {arrow}
                      </button>

                      <span
                        style={{
                          position: "absolute",
                          bottom: "55px",
                          left: isRtl ? "auto" : "50%",
                          right: isRtl ? "50%" : "auto",
                          transform: isRtl
                            ? "translateX(50%) translateY(5px)"
                            : "translateX(-50%) translateY(5px)",
                          background: "#111",
                          color: "#fff",
                          padding: "6px 10px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          whiteSpace: "nowrap",
                          opacity: 0,
                          visibility: "hidden",
                          transition: "all 0.25s ease",
                          pointerEvents: "none",
                          zIndex: 10,
                        }}
                      >
                        {tr.plansPage.tooltip}
                      </span>
                    </div>
                  </div>

                  {/* MOBILE ROW */}
                  <div
                    className="pricing-row-mobile"
                    style={{
                      display: "none",
                      padding: "clamp(20px, 4vw, 28px) 0",
                      gap: 14,
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: 12,
                          alignItems: "flex-start",
                        }}
                      >
                        <span
                          style={{
                            color: "#e53232",
                            fontSize: 13,
                            fontWeight: 800,
                            opacity: 0.7,
                            lineHeight: 1.4,
                          }}
                        >
                          {item.id}
                        </span>

                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              flexWrap: "wrap",
                            }}
                          >
                            <span
                              style={{
                                fontSize: 15,
                                fontWeight: 700,
                                color: "#f5f5f5",
                                letterSpacing: "-0.01em",
                              }}
                            >
                              {item.title}
                            </span>

                            {item.featured && (
                              <span
                                style={{
                                  fontSize: 8,
                                  letterSpacing: "0.16em",
                                  textTransform: "uppercase",
                                  color: "#e53232",
                                  background: "rgba(229,50,50,0.1)",
                                  border:
                                    "1px solid rgba(229,50,50,0.2)",
                                  padding: "2px 6px",
                                  fontWeight: 700,
                                }}
                              >
                                {tr.plansPage.popular}
                              </span>
                            )}
                          </div>

                          <div
                            style={{
                              fontSize: 9,
                              color: "#dfdfdf",
                              marginTop: 3,
                              fontWeight: 600,
                              letterSpacing: "0.18em",
                              textTransform: "uppercase",
                            }}
                          >
                            {item.type}
                          </div>
                        </div>
                      </div>

                      {/* Price + arrow inline on mobile */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          flexShrink: 0,
                        }}
                      >
                        <div
                          style={{
                            textAlign: isRtl ? "left" : "right",
                          }}
                        >
                          <div
                            style={{
                              fontSize: 15,
                              fontWeight: 700,
                              color: "#dfdfdf",
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {item.price}
                          </div>

                          <div
                            style={{
                              fontSize: 9,
                              color: "#dfdfdf",
                              letterSpacing: "0.1em",
                              textTransform: "uppercase",
                            }}
                          >
                            {item.sub}
                          </div>
                        </div>

                        {/* Mobile arrow */}
                        <button
                          onClick={() => handlePlanClick(item.id)}
                          style={{
                            background: "transparent",
                            border: "1px solid #1e1e1e",
                            color: "#e53232",
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            fontSize: 14,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            flexShrink: 0,
                            transition: "all 0.25s ease",
                          }}
                          onMouseEnter={(e) => {
                            const el = e.currentTarget;

                            el.style.background = "#e53232";
                            el.style.color = "#fff";
                            el.style.borderColor = "#e53232";
                          }}
                          onMouseLeave={(e) => {
                            const el = e.currentTarget;

                            el.style.background = "transparent";
                            el.style.color = "#e53232";
                            el.style.borderColor = "#1e1e1e";
                          }}
                        >
                          {arrow}
                        </button>
                      </div>
                    </div>

                    <p
                      style={{
                        fontSize: 12,
                        color: "#dfdfdf",
                        lineHeight: 1.7,
                        margin: 0,
                        paddingLeft: isRtl ? 0 : 25,
                        paddingRight: isRtl ? 25 : 0,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Final border */}
            <div style={{ borderTop: "1px solid #141414" }} />
          </div>

          {/* Footer note */}
          <div
            style={{
              marginTop: "clamp(20px, 3vw, 32px)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <span
              style={{
                fontSize: "clamp(9px, 1.5vw, 11px)",
                color: "#6b6b6b",
                letterSpacing: "0.1em",
              }}
            >
              {tr.plansPage.vatNote}
            </span>

            <Link
              href="/contact"
              style={{
                fontSize: "clamp(9px, 1.5vw, 11px)",
                color: "#6b6b6b",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "#e53232")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "#6b6b6b")
              }
            >
=======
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
>>>>>>> 6000164 (Updated project)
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
          color: var(--muted);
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
          color: var(--muted);
        }
        html[lang="ar"] .plan-type { letter-spacing: 0; }
        .plan-desc { font-size: 15px; color: var(--text-2); line-height: 1.6; }
        .plan-price { display: grid; gap: 2px; }
        .plan-price strong { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
        .plan-price span { font-size: 13px; color: var(--muted); }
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
