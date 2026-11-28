"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Loader from "@/app/components/Loader";
import { LanguageProvider } from "@/app/context/LanguageContext";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [routeLoading, setRouteLoading] = useState(false);
  const firstPath = useRef(pathname);

  // Thin top progress bar on client-side route changes (not on first load)
  useEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = "";
    setRouteLoading(true);
    const t = setTimeout(() => setRouteLoading(false), 500);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <LanguageProvider>
      <Loader />

      {routeLoading && (
        <div
          aria-hidden
          style={{
            position: "fixed",
            top: 0,
            insetInline: 0,
            height: 2,
            zIndex: 10000,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "40%",
              background:
                "linear-gradient(90deg, transparent, var(--red), transparent)",
              animation: "routeBar 0.5s var(--ease) forwards",
            }}
          />
          <style>{`
            @keyframes routeBar {
              from { transform: translateX(-100%); }
              to   { transform: translateX(260%); }
            }
          `}</style>
        </div>
      )}

      {children}
    </LanguageProvider>
  );
}
