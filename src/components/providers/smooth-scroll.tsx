"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoader } from "@/context/loader-context";

// Register ONCE globally
gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const tickRef  = useRef<((time: number) => void) | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const { loaderDone } = useLoader();

  // Create Lenis once on mount — but don't start ticking yet
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    // Don't add to ticker yet — wait for loaderDone
    return () => {
      if (tickRef.current) {
        gsap.ticker.remove(tickRef.current);
        tickRef.current = null;
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Start ticking only after loader exits
  useEffect(() => {
    if (!loaderDone) return;
    const lenis = lenisRef.current;
    if (!lenis) return;

    tickRef.current = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickRef.current);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (tickRef.current) {
        gsap.ticker.remove(tickRef.current);
        tickRef.current = null;
      }
    };
  }, [loaderDone]);

  return <>{children}</>;
}
