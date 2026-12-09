"use client";

import { useState, useCallback, useEffect } from "react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/gsap/custom-cursor";
import { SiteLoader } from "@/components/loader/site-loader";
import { LoaderProvider, useLoader } from "@/context/loader-context";
import { playIntro, resetBridge } from "@/lib/loader-bridge";

function WebsiteShell({ children }: { children: React.ReactNode }) {
  const { markLoaderDone } = useLoader();
  const [loaderUnmounted, setLoaderUnmounted] = useState(false);

  // Lock scroll immediately
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // After first paint — both loader and hero useEffects have run,
  // refs are populated, setHeroStart and setPlayFn are registered.
  // Use rAF to ensure we're past the paint, then play.
  useEffect(() => {
    // Two rAFs: first ensures paint, second ensures all useEffects ran
    let raf1: number, raf2: number;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        playIntro();
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      resetBridge();
    };
  }, []);

  const handleDismiss = useCallback(() => {
    document.body.style.overflow = "";
    markLoaderDone();
    setLoaderUnmounted(true);
  }, [markLoaderDone]);

  return (
    <>
      {!loaderUnmounted && <SiteLoader onDismiss={handleDismiss} />}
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
