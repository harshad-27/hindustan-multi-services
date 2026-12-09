"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// DO NOT register here — registered once in SmoothScrollProvider

interface SplitTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span"; // kept for API compat, renders as div with aria-label
  className?: string;
  delay?: number;
  onScroll?: boolean;
  stagger?: number;
}

/**
 * Word-mask reveal — each word clips up from below.
 * Initial state set via gsap.set (not inline style) to avoid SSR flash.
 * Selectors scoped to containerRef — no cross-component pollution.
 */
export function SplitTextReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  onScroll = true,
  stagger = 0.08,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scope query to this container only — no global pollution
    const wordEls = container.querySelectorAll<HTMLSpanElement>("[data-word]");
    if (!wordEls.length) return;

    // Set initial state via GSAP (not inline style) — avoids SSR/hydration flash
    gsap.set(wordEls, { yPercent: 110, opacity: 0, skewY: 3 });

    const animProps: gsap.TweenVars = {
      yPercent: 0,
      opacity: 1,
      skewY: 0,
      duration: 0.9,
      ease: "power4.out",
      stagger,
      delay,
    };

    if (onScroll) {
      animProps.scrollTrigger = {
        trigger: container,
        start: "top 85%",
        once: true,
      };
    }

    const tween = gsap.to(wordEls, animProps);

    return () => {
      tween.kill();
      if (animProps.scrollTrigger) {
        ScrollTrigger.getAll()
          .filter((st) => st.vars.trigger === container)
          .forEach((st) => st.kill());
      }
    };
  }, [delay, onScroll, stagger]);

  // Use a div wrapper — the semantic heading is provided by aria-label
  // The actual heading level is set by the parent context
  return (
    <div ref={containerRef} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden leading-[1.1] mr-[0.24em] last:mr-0"
          aria-hidden="true"
        >
          <span data-word className="inline-block">
            {word}
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Single-line fade+slide reveal for eyebrows and subtitles.
 * Uses gsap.set for initial state — no inline opacity flash.
 */
export function LineReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, y: 20 });

    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 87%",
        once: true,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll()
        .filter((st) => st.vars.trigger === el)
        .forEach((st) => st.kill());
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
