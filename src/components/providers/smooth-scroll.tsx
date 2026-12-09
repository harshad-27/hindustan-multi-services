"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ONCE globally — never in individual components
gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  // Stable ref so cleanup removes the exact same function
  const tickRef = useRef<((time: number) => void) | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,           // was 1.2 — too sluggish
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    // Sync Lenis scroll position → ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Stable function reference stored in ref
    tickRef.current = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickRef.current);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (tickRef.current) {
        gsap.ticker.remove(tickRef.current);
        tickRef.current = null;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
