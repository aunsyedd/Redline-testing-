"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services, { Marquee } from "./components/Services";
import Work from "./components/Work";
import Pricing from "./components/Pricing";
import { FinalCTA, Footer } from "./components/Bottom";
import { useLanguage } from "./context/LanguageContext";

export default function Home() {
  const { tr } = useLanguage();

  return (
    <main style={{ minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Marquee items={tr.shoots.services.map((s) => s.title)} />
      <Services />
      <Work />
      <div className="container">
        <div className="divider" />
      </div>
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
