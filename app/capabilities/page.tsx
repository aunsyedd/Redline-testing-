//redline

"use client";

import Navbar from "@/app/components/Navbar";
import { FinalCTA, Footer } from "@/app/components/Bottom";
import PageHeader from "@/app/components/PageHeader";
import { ServiceGrid } from "@/app/components/Services";
import { useLanguage } from "@/app/context/LanguageContext";

export default function CapabilitiesPage() {
  const { tr } = useLanguage();

  return (
    <>
      <Navbar />

      <main style={{ minHeight: "100vh" }}>
        <PageHeader
          eyebrow={tr.capabilities.label}
          title={tr.capabilities.title}
          sub={tr.hero.sub}
        />

        <section id="capabilities" className="container" style={{ paddingBottom: "clamp(80px, 11vw, 140px)" }}>
          <ServiceGrid services={tr.capabilities.services} />
        </section>

        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
