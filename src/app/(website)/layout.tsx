"use client";

import { useState, useCallback, useEffect } from "react";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/gsap/custom-cursor";
import { SiteLoader } from "@/components/loader/site-loader";
import { LoaderProvider, useLoader } from "@/context/loader-context";

function WebsiteShell({ children }: { children: React.ReactNode }) {
  const { markLoaderDone } = useLoader();
  const [loaderUnmounted, setLoaderUnmounted] = useState(false);

  // Lock scroll on mount, unlock when loader exits
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    document.body.style.overflow = "";
    markLoaderDone();
    setLoaderUnmounted(true);
  }, [markLoaderDone]);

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
