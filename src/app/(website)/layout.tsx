"use client";

import { useState, useCallback, useEffect } from "react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/gsap/custom-cursor";
import { SiteLoader } from "@/components/loader/site-loader";
import { LoaderProvider, useLoader } from "@/context/loader-context";
import { playIntro, resetBridge, markBridgeDone } from "@/lib/loader-bridge";
import { PageTransitionOverlay } from "@/components/transitions/page-transition";

function WebsiteShell({ children }: { children: React.ReactNode }) {
  const { markLoaderDone } = useLoader();
  const [loaderUnmounted, setLoaderUnmounted] = useState(false);

  useEffect(() => {
    // Lock scroll during loader
    document.body.style.overflow = "hidden";

    // Single rAF — all child useEffects (loader + hero) run synchronously
    // before the browser's next paint, so by the time rAF fires they're done
    const raf = requestAnimationFrame(() => {
      playIntro();
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      resetBridge();
    };
  }, []);

  const handleDismiss = useCallback(() => {
    document.body.style.overflow = "";
    markLoaderDone();         // starts Lenis
    markBridgeDone();         // flag: loader has run
    setLoaderUnmounted(true); // removes loader DOM
  }, [markLoaderDone]);

  return (
    <>
      {!loaderUnmounted && <SiteLoader onDismiss={handleDismiss} />}
      <PageTransitionOverlay />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <Footer />
      </div>
    </>
  );
}

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <LoaderProvider>
      <SmoothScrollProvider>
        <CustomCursor />
        <WebsiteShell>{children}</WebsiteShell>
      </SmoothScrollProvider>
    </LoaderProvider>
  );
}
