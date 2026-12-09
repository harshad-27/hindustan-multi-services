"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/gsap/custom-cursor";
import { SiteLoader } from "@/components/loader/site-loader";
import { LoaderProvider, useLoader } from "@/context/loader-context";

function WebsiteShell({ children }: { children: React.ReactNode }) {
  const { markLoaderDone } = useLoader();
  const [loaderUnmounted, setLoaderUnmounted] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    document.body.style.overflow = "";
    markLoaderDone();          // signal hero to start animations
    setLoaderUnmounted(true);  // unmount loader DOM
  }, [markLoaderDone]);

  // Lock scroll while loader is active
  if (typeof document !== "undefined" && !loaderUnmounted) {
    document.body.style.overflow = "hidden";
  }

  return (
    <>
      {!loaderUnmounted && <SiteLoader onComplete={handleLoaderComplete} />}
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
