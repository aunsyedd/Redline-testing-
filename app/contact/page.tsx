"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import Navbar from "@/app/components/Navbar";
import { Footer } from "@/app/components/Bottom";
import { useLanguage } from "@/app/context/LanguageContext";

/* MAIN COUNTRIES (EXPANDED) */
/* MAIN COUNTRIES (EXPANDED) */
const countryOptions = [
  { label: "Pakistan", value: "+92" },
  { label: "India", value: "+91" },
  { label: "United States", value: "+1" },
  { label: "Canada", value: "+1" },
  { label: "United Kingdom", value: "+44" },
  { label: "Australia", value: "+61" },
  { label: "UAE", value: "+971" },
  { label: "Saudi Arabia", value: "+966" },
  { label: "Qatar", value: "+974" },
  { label: "Kuwait", value: "+965" },
  { label: "Bahrain", value: "+973" },
  { label: "Oman", value: "+968" },
  { label: "Jordan", value: "+962" },
  { label: "Lebanon", value: "+961" },
  { label: "Iraq", value: "+964" },
  { label: "Syria", value: "+963" },
  { label: "Yemen", value: "+967" },
  { label: "Egypt", value: "+20" },
  { label: "Libya", value: "+218" },
  { label: "Tunisia", value: "+216" },
  { label: "Algeria", value: "+213" },
  { label: "Morocco", value: "+212" },
  { label: "Sudan", value: "+249" },
  { label: "Somalia", value: "+252" },
  { label: "Ethiopia", value: "+251" },
  { label: "Kenya", value: "+254" },
  { label: "Tanzania", value: "+255" },
  { label: "Uganda", value: "+256" },
  { label: "Rwanda", value: "+250" },
  { label: "Ghana", value: "+233" },
  { label: "Nigeria", value: "+234" },
  { label: "South Africa", value: "+27" },
  { label: "Zimbabwe", value: "+263" },
  { label: "Zambia", value: "+260" },
  { label: "Mozambique", value: "+258" },
  { label: "Angola", value: "+244" },
  { label: "Cameroon", value: "+237" },
  { label: "Ivory Coast", value: "+225" },
  { label: "Senegal", value: "+221" },
  { label: "Mali", value: "+223" },
  { label: "Burkina Faso", value: "+226" },
  { label: "Niger", value: "+227" },
  { label: "Chad", value: "+235" },
  { label: "Mauritius", value: "+230" },
  { label: "Madagascar", value: "+261" },
  { label: "Germany", value: "+49" },
  { label: "France", value: "+33" },
  { label: "Italy", value: "+39" },
  { label: "Spain", value: "+34" },
  { label: "Portugal", value: "+351" },
  { label: "Netherlands", value: "+31" },
  { label: "Belgium", value: "+32" },
  { label: "Switzerland", value: "+41" },
  { label: "Austria", value: "+43" },
  { label: "Sweden", value: "+46" },
  { label: "Norway", value: "+47" },
  { label: "Denmark", value: "+45" },
  { label: "Finland", value: "+358" },
  { label: "Poland", value: "+48" },
  { label: "Czech Republic", value: "+420" },
  { label: "Slovakia", value: "+421" },
  { label: "Hungary", value: "+36" },
  { label: "Romania", value: "+40" },
  { label: "Bulgaria", value: "+359" },
  { label: "Greece", value: "+30" },
  { label: "Croatia", value: "+385" },
  { label: "Serbia", value: "+381" },
  { label: "Bosnia & Herzegovina", value: "+387" },
  { label: "Slovenia", value: "+386" },
  { label: "Albania", value: "+355" },
  { label: "North Macedonia", value: "+389" },
  { label: "Montenegro", value: "+382" },
  { label: "Kosovo", value: "+383" },
  { label: "Ukraine", value: "+380" },
  { label: "Belarus", value: "+375" },
  { label: "Moldova", value: "+373" },
  { label: "Lithuania", value: "+370" },
  { label: "Latvia", value: "+371" },
  { label: "Estonia", value: "+372" },
  { label: "Ireland", value: "+353" },
  { label: "Iceland", value: "+354" },
  { label: "Luxembourg", value: "+352" },
  { label: "Malta", value: "+356" },
  { label: "Cyprus", value: "+357" },
  { label: "Russia", value: "+7" },
  { label: "Turkey", value: "+90" },
  { label: "China", value: "+86" },
  { label: "Japan", value: "+81" },
  { label: "South Korea", value: "+82" },
  { label: "North Korea", value: "+850" },
  { label: "Taiwan", value: "+886" },
  { label: "Hong Kong", value: "+852" },
  { label: "Macau", value: "+853" },
  { label: "Mongolia", value: "+976" },
  { label: "Indonesia", value: "+62" },
  { label: "Malaysia", value: "+60" },
  { label: "Singapore", value: "+65" },
  { label: "Thailand", value: "+66" },
  { label: "Vietnam", value: "+84" },
  { label: "Philippines", value: "+63" },
  { label: "Myanmar", value: "+95" },
  { label: "Cambodia", value: "+855" },
  { label: "Laos", value: "+856" },
  { label: "Brunei", value: "+673" },
  { label: "Timor-Leste", value: "+670" },
  { label: "Bangladesh", value: "+880" },
  { label: "Sri Lanka", value: "+94" },
  { label: "Nepal", value: "+977" },
  { label: "Bhutan", value: "+975" },
  { label: "Maldives", value: "+960" },
  { label: "Afghanistan", value: "+93" },
  { label: "Iran", value: "+98" },
  { label: "Israel", value: "+972" },
  { label: "Palestine", value: "+970" },
  { label: "Armenia", value: "+374" },
  { label: "Azerbaijan", value: "+994" },
  { label: "Georgia", value: "+995" },
  { label: "Kazakhstan", value: "+7" },
  { label: "Uzbekistan", value: "+998" },
  { label: "Turkmenistan", value: "+993" },
  { label: "Tajikistan", value: "+992" },
  { label: "Kyrgyzstan", value: "+996" },
  { label: "Brazil", value: "+55" },
  { label: "Mexico", value: "+52" },
  { label: "Argentina", value: "+54" },
  { label: "Colombia", value: "+57" },
  { label: "Chile", value: "+56" },
  { label: "Peru", value: "+51" },
  { label: "Venezuela", value: "+58" },
  { label: "Ecuador", value: "+593" },
  { label: "Bolivia", value: "+591" },
  { label: "Paraguay", value: "+595" },
  { label: "Uruguay", value: "+598" },
  { label: "Guyana", value: "+592" },
  { label: "Suriname", value: "+597" },
  { label: "Panama", value: "+507" },
  { label: "Costa Rica", value: "+506" },
  { label: "Guatemala", value: "+502" },
  { label: "Honduras", value: "+504" },
  { label: "El Salvador", value: "+503" },
  { label: "Nicaragua", value: "+505" },
  { label: "Belize", value: "+501" },
  { label: "Cuba", value: "+53" },
  { label: "Dominican Republic", value: "+1-809" },
  { label: "Haiti", value: "+509" },
  { label: "Jamaica", value: "+1-876" },
  { label: "Trinidad & Tobago", value: "+1-868" },
  { label: "Barbados", value: "+1-246" },
  { label: "Bahamas", value: "+1-242" },
  { label: "New Zealand", value: "+64" },
  { label: "Papua New Guinea", value: "+675" },
  { label: "Fiji", value: "+679" },
  { label: "Solomon Islands", value: "+677" },
  { label: "Vanuatu", value: "+678" },
  { label: "Samoa", value: "+685" },
  { label: "Tonga", value: "+676" },
  { label: "Kiribati", value: "+686" },
  { label: "Micronesia", value: "+691" },
  { label: "Palau", value: "+680" },
  { label: "Marshall Islands", value: "+692" },
  { label: "Nauru", value: "+674" },
  { label: "Tuvalu", value: "+688" },
];

function ContactLoading() {
  const { tr } = useLanguage();
  return <div className="container muted" style={{ padding: 40 }}>{tr.contact.loading}</div>;
}

/* ─── SUCCESS OVERLAY ─────────────────────────────────────── */
function SuccessOverlay({ onDismiss }: { onDismiss: () => void }) {
  const { tr } = useLanguage();
  const [phase, setPhase] = useState<"enter" | "idle" | "exit">("enter");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("idle"), 50);
    const t2 = setTimeout(() => setPhase("exit"), 4500);
    const t3 = setTimeout(onDismiss, 5100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDismiss]);

  return (
    <>
      <style>{`
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes glitch-h {
          0%,100% { clip-path: inset(0 0 98% 0); transform: translate(-4px,0); }
          20%      { clip-path: inset(30% 0 50% 0); transform: translate(4px,0); }
          40%      { clip-path: inset(70% 0 10% 0); transform: translate(-2px,0); }
          60%      { clip-path: inset(10% 0 80% 0); transform: translate(3px,0); }
          80%      { clip-path: inset(55% 0 35% 0); transform: translate(-4px,0); }
        }
        @keyframes draw-circle {
          from { stroke-dashoffset: 283; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes draw-check {
          from { stroke-dashoffset: 80; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes check-pop {
          0%   { transform: scale(0.6); opacity: 0; }
          60%  { transform: scale(1.12); opacity: 1; }
          80%  { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        @keyframes flare-burst {
          0%   { opacity: 0; transform: scale(0.5); }
          30%  { opacity: 1; transform: scale(1.4); }
          60%  { opacity: 0.4; transform: scale(1.8); }
          100% { opacity: 0; transform: scale(2.4); }
        }
        @keyframes particle-fly {
          0%   { opacity: 1; transform: translate(0,0) scale(1); }
          100% { opacity: 0; transform: var(--tx) scale(0); }
        }
        @keyframes text-reveal {
          from { opacity: 0; transform: translateY(16px) skewX(-4deg); }
          to   { opacity: 1; transform: translateY(0) skewX(0deg); }
        }
        @keyframes sub-reveal {
          from { opacity: 0; letter-spacing: 0.5em; }
          to   { opacity: 0.55; letter-spacing: 0.25em; }
        }
        @keyframes line-wipe {
          from { scaleX: 0; }
          to   { scaleX: 1; }
        }
        @keyframes overlay-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes overlay-out {
          from { opacity: 1; }
          to   { opacity: 0; }
        }
        @keyframes frame-in {
          from { opacity: 0; transform: scale(1.06); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes frame-out {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(0.94); }
        }
        @keyframes dismiss-btn-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .success-overlay {
          animation: ${phase === "exit" ? "overlay-out 0.6s ease forwards" : "overlay-in 0.4s ease forwards"};
        }
        .success-frame {
          animation: ${phase === "exit" ? "frame-out 0.5s ease forwards" : "frame-in 0.5s ease forwards"};
        }
      `}</style>

      <div
        className="success-overlay"
        style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.92)",
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(6px)",
        }}
        onClick={onDismiss}
      >
        <div style={{
          position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none",
        }}>
          <div style={{
            position: "absolute", left: 0, right: 0, height: 2,
            background: "linear-gradient(90deg, transparent, rgba(229,50,50,0.6), transparent)",
            animation: "scanline 1.4s ease-in-out 0.1s 1 forwards",
          }} />
        </div>

        <div
          className="success-frame"
          style={{
            position: "absolute",
            width: "min(380px, calc(100vw - 32px))", padding: "52px 32px", borderRadius: 24,
            border: "1px solid rgba(229,50,50,0.15)",
            background: "rgba(229,50,50,0.04)",
            animation: "glitch-h 0.18s linear 0.3s 3",
            pointerEvents: "none",
            opacity: 0.4,
          }}
        />

        <div
          className="success-frame"
          style={{
            position: "relative",
            width: "min(380px, calc(100vw - 32px))", padding: "52px 32px", borderRadius: 24,
            background: "#070707",
            border: "1px solid #1e1e1e",
            boxShadow: "0 0 0 1px rgba(229,50,50,0.08), 0 40px 120px rgba(0,0,0,0.9)",
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 0,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {[
            { top: 0, left: 0, borderTop: "2px solid #e53232", borderLeft: "2px solid #e53232" },
            { top: 0, right: 0, borderTop: "2px solid #e53232", borderRight: "2px solid #e53232" },
            { bottom: 0, left: 0, borderBottom: "2px solid #e53232", borderLeft: "2px solid #e53232" },
            { bottom: 0, right: 0, borderBottom: "2px solid #e53232", borderRight: "2px solid #e53232" },
          ].map((s, i) => (
            <div key={i} style={{ position: "absolute", width: 18, height: 18, ...s }} />
          ))}

          <div style={{ position: "relative", marginBottom: 32 }}>
            <div style={{
              position: "absolute", inset: -20,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(229,50,50,0.35) 0%, transparent 70%)",
              animation: "flare-burst 0.8s ease-out 0.5s 1 both",
            }} />

            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i / 10) * 360;
              const dist = 55 + Math.random() * 20;
              const tx = `translate(${Math.cos((angle * Math.PI) / 180) * dist}px, ${Math.sin((angle * Math.PI) / 180) * dist}px)`;
              return (
                <div key={i} style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  width: i % 3 === 0 ? 4 : 2,
                  height: i % 3 === 0 ? 4 : 2,
                  borderRadius: "50%",
                  background: i % 2 === 0 ? "#e53232" : "#fff",
                  marginTop: -1, marginLeft: -1,
                  "--tx": tx,
                  animation: `particle-fly 0.7s cubic-bezier(.2,.8,.3,1) ${0.55 + i * 0.03}s 1 both`,
                } as any} />
              );
            })}

            <svg
              width="82" height="82" viewBox="0 0 100 100"
              style={{ animation: "check-pop 0.55s cubic-bezier(.2,.8,.3,1) 0.4s both" }}
            >
              <circle cx="50" cy="50" r="45" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
              <circle
                cx="50" cy="50" r="45"
                fill="none"
                stroke="#e53232"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="283"
                strokeDashoffset="283"
                transform="rotate(-90 50 50)"
                style={{ animation: "draw-circle 0.6s cubic-bezier(.4,0,.2,1) 0.45s forwards" }}
              />
              <polyline
                points="28,52 43,67 72,35"
                fill="none"
                stroke="#e53232"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="80"
                strokeDashoffset="80"
                style={{ animation: "draw-check 0.4s cubic-bezier(.4,0,.2,1) 1s forwards" }}
              />
            </svg>
          </div>

          <div style={{
            fontSize: 22, fontWeight: 800, color: "#fff",
            letterSpacing: "0.04em", textTransform: "uppercase",
            animation: "text-reveal 0.5s ease 1.1s both",
            textAlign: "center",
          }}>
            {tr.contact.successTitle}
          </div>

          <div style={{
            width: 40, height: 1,
            background: "#e53232",
            margin: "14px auto",
            transformOrigin: "left",
            animation: "line-wipe 0.4s ease 1.3s both",
          }} />

          <div style={{
            fontSize: 11, color: "#777",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            animation: "sub-reveal 0.5s ease 1.4s both",
            textAlign: "center",
          }}>
            {tr.contact.successSub}
          </div>

          <button
            onClick={onDismiss}
            style={{
              marginTop: 36,
              background: "transparent",
              border: "1px solid #2a2a2a",
              color: "#555",
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              padding: "10px 28px",
              borderRadius: 999,
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
              animation: "dismiss-btn-in 0.4s ease 1.6s both",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#e53232";
              (e.currentTarget as HTMLButtonElement).style.color = "#e53232";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#2a2a2a";
              (e.currentTarget as HTMLButtonElement).style.color = "#555";
            }}
          >
            {tr.contact.close}
          </button>
        </div>
      </div>
    </>
  );
}

/* ─── CONTACT FORM ────────────────────────────────────────── */
function ContactForm() {
  const { tr } = useLanguage();
  const searchParams = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // ← NEW

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "",
    message: "",
    plan: "",
    mixMatch: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true); // ← START loader

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          country_code: form.countryCode,
          phone: form.phone,
          plan: form.plan,
          mix_match: form.mixMatch,
          message: form.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || tr.contact.failed);
        return;
      }

      setShowSuccess(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        countryCode: "",
        message: "",
        plan: "",
        mixMatch: "",
      });
    } catch (error) {
      console.error(error);
      alert(tr.contact.error);
    } finally {
      setIsLoading(false); // ← STOP loader always
    }
  };

  useEffect(() => {
    const plan = searchParams.get("plan");
    if (!plan) return;
    const decoded = decodeURIComponent(plan).trim();
    setForm((prev) => ({ ...prev, plan: decoded }));
  }, [searchParams]);

  return (
    <>
      {showSuccess && <SuccessOverlay onDismiss={() => setShowSuccess(false)} />}

      <section className="container contact-section">
        {/* Left: info */}
        <div className="contact-info fade-up">
          <span className="pill eyebrow">{tr.contact.responseTime}</span>

          <h1 className="h1 contact-title">
            {tr.contact.headline}
            <span className="serif accent">{tr.contact.headlineHighlight}</span>
          </h1>

          <p className="lead">{tr.contact.sub}</p>

          <div className="contact-cards">
            <a href="mailto:info@redlinevfx.com" className="card card-hover contact-card">
              <span className="contact-icon" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 6L2 7" /></svg>
              </span>
              <span>
                <span className="contact-card-label">Email</span>
                <span className="contact-card-value">info@redlinevfx.com</span>
              </span>
            </a>
            <div className="card contact-card">
              <span className="contact-icon" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </span>
              <span>
                <span className="contact-card-label">Studio</span>
                <span className="contact-card-value">{tr.footer.location}</span>
              </span>
            </div>
          </div>

          <p className="muted" style={{ marginTop: 32, fontSize: 15, maxWidth: 440 }}>
            {tr.contact.vision}
          </p>
        </div>

        {/* Right: form */}
        <div className="fade-up delay-1">
          <form onSubmit={handleSubmit} className="card contact-form">
            <div className="form-row">
              <div className="field">
                <label htmlFor="c-name">{tr.contact.name}</label>
                <input id="c-name" type="text" name="name" value={form.name} onChange={handleChange} required className="input" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="c-email">{tr.contact.email}</label>
                <input id="c-email" type="email" name="email" value={form.email} onChange={handleChange} required className="input" autoComplete="email" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="c-phone">{tr.contact.phone}</label>
              <div className="phone-row">
                <select
                  name="countryCode"
                  value={form.countryCode}
                  onChange={handleChange}
                  required
                  className="input country-select"
                  aria-label={tr.contact.countryCode}
                >
                  <option value="">{tr.contact.countryCode}</option>
                  {countryOptions.map((c, index) => (
                    <option key={`${c.value}-${index}`} value={c.value}>
                      {c.label} ({c.value})
                    </option>
                  ))}
                </select>
                <input id="c-phone" type="tel" name="phone" value={form.phone} onChange={handleChange} required className="input" autoComplete="tel-national" dir="ltr" />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="c-plan">{tr.contact.selectPlan}</label>
                <select id="c-plan" name="plan" value={form.plan} onChange={handleChange} className="input">
                  <option value="">—</option>
                  {tr.contact.planOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-mix">{tr.contact.mixMatch}</label>
                <select id="c-mix" name="mixMatch" value={form.mixMatch} onChange={handleChange} className="input">
                  <option value="">—</option>
                  {tr.contact.mixMatchItems.map((item) => (
                    <option key={item.name} value={`${item.name} - ${item.price}`}>
                      {item.name} - {item.price}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="c-msg">{tr.contact.message.replace(/\.{3}$/, "")}</label>
              <textarea id="c-msg" name="message" placeholder={tr.contact.message} value={form.message} onChange={handleChange} rows={6} required className="input" />
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="btn-spinner" />
                  <span>{(tr.contact as any).sending ?? "Sending..."}</span>
                </>
              ) : (
                <>
                  {tr.contact.send}
                  <span className="arrow">→</span>
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      <style jsx global>{`
        .contact-section {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: clamp(40px, 6vw, 96px);
          align-items: start;
          padding-bottom: clamp(80px, 11vw, 140px);
        }
        .contact-title {
          margin: 24px 0 24px;
          font-size: clamp(40px, 5.6vw, 80px);
        }
        .contact-cards {
          margin-top: 40px;
          display: grid;
          gap: 12px;
          max-width: 440px;
        }
        .contact-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 20px;
          border-radius: 16px;
        }
        .contact-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: var(--red-hover);
          background: var(--red-soft);
        }
        .contact-card-label {
          display: block;
          font-size: 12px;
          color: var(--muted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .contact-card-value { display: block; font-size: 16px; font-weight: 500; }
        .contact-form {
          display: grid;
          gap: 20px;
          padding: clamp(24px, 4vw, 40px);
          border-radius: 28px;
          background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.012));
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .phone-row {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: 10px;
        }
        .submit-btn { width: 100%; margin-top: 4px; }
        .btn-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }
        @media (max-width: 900px) {
          .contact-section { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          .form-row, .phone-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="page-top" style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "-20%",
            left: "50%",
            width: "min(1100px, 120%)",
            aspectRatio: "2 / 1",
            transform: "translateX(-50%)",
            background: "radial-gradient(ellipse at center, rgba(229,50,45,0.14), transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <Suspense fallback={<ContactLoading />}>
          <ContactForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
