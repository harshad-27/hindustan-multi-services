"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * usePageEnter — attach to any page's hero section ref.
 * Animates children with [data-enter] attribute on mount.
 * Delay accounts for the transition overlay exit (0.5s).
 */
export function usePageEnter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll("[data-enter]");
    if (!targets.length) return;

    // Set hidden — before paint
    gsap.set(targets, { opacity: 0, y: 32 });

    // Stagger reveal — starts after overlay has exited (0.5s)
    const tween = gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.1,
      delay: 0.15, // overlay exits in 0.5s, content starts at 0.15s into that
    });

    return () => { tween.kill(); };
  }, []);

  return ref;
}
