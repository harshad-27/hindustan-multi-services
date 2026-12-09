"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const BIRD_PATH =
  "M 160 80 " +
  "C 140 72, 100 58, 60 72 " +
  "C 40 78, 20 90, 8 82 " +
  "C 20 74, 44 62, 60 58 " +
  "C 80 52, 110 56, 130 64 " +
  "C 138 68, 148 70, 160 68 " +
  "C 172 66, 182 62, 192 58 " +
  "C 210 52, 240 48, 260 56 " +
  "C 276 62, 296 74, 310 68 " +
  "C 298 76, 278 86, 260 80 " +
  "C 240 74, 210 68, 192 72 " +
  "C 178 76, 168 80, 160 80 " +
  "M 160 80 C 155 90, 148 100, 138 108 " +
  "M 160 80 C 165 90, 172 100, 182 108";

interface SiteLoaderProps {
  onComplete: () => void;
}

export function SiteLoader({ onComplete }: SiteLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const birdRef = useRef<SVGPathElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [pathLength, setPathLength] = useState(0);

  // Measure path length after mount
  useEffect(() => {
    const bird = birdRef.current;
    if (!bird) return;
    const len = bird.getTotalLength();
    setPathLength(len);
  }, []);

  // Build and run the animation once we have the path length
  useEffect(() => {
    if (!pathLength) return;

    const bird = birdRef.current;
    const overlay = overlayRef.current;
    const fill = progressFillRef.current;
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!bird || !overlay || !fill || !letters.length) return;

    // Initial states — all via gsap.set, no inline styles
    gsap.set(bird, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
      opacity: 1,
    });
    gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });
    gsap.set(letters, { opacity: 0, y: 14 });

    const tl = gsap.timeline();
    tlRef.current = tl;

    // Phase 1 — draw bird + fill progress bar (1.8s)
    tl.to(bird, {
      strokeDashoffset: 0,
      duration: 1.8,
      ease: "power2.inOut",
    }, 0);

    tl.to(fill, {
      scaleX: 1,
      duration: 1.8,
      ease: "power2.inOut",
    }, 0);

    // Phase 2 — brand letters stagger in (starts at 1.1s)
    tl.to(letters, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
      stagger: 0.035,
    }, 1.1);

    // Phase 3 — hold (0.5s)
    tl.to({}, { duration: 0.5 });

    // Phase 4 — exit: bird fades, letters drop, progress fades
    tl.to(bird, {
      opacity: 0,
      scale: 1.08,
      transformOrigin: "center center",
      duration: 0.45,
      ease: "power2.in",
    });
    tl.to(fill, { opacity: 0, duration: 0.3, ease: "power2.in" }, "<");
    tl.to(letters, {
      opacity: 0,
      y: -8,
      duration: 0.3,
      ease: "power2.in",
      stagger: 0.02,
    }, "<");

    // Phase 5 — overlay slides up
    tl.to(overlay, {
      yPercent: -100,
      duration: 0.85,
      ease: "power4.inOut",
      onComplete,
    }, "+=0.05");

    return () => { tl.kill(); };
  }, [pathLength, onComplete]);

  const brandText = "Hindustan Multi Services";

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-forest-deep flex flex-col items-center justify-center select-none"
      aria-label="Loading site"
    >
      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Bird SVG */}
      <svg
        viewBox="0 0 320 160"
        className="w-[200px] md:w-[260px] mb-10 relative z-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={birdRef}
          d={BIRD_PATH}
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {/* Brand name */}
      <div
        className="flex flex-wrap justify-center mb-10 relative z-10"
        aria-label={brandText}
        aria-hidden="true"
      >
        {brandText.split("").map((char, i) => (
          <span
            key={i}
            ref={(el) => { lettersRef.current[i] = el; }}
            className="font-heading font-bold text-ivory text-[11px] md:text-[13px] tracking-[0.22em] uppercase"
          >
            {char === " " ? "\u00A0\u00A0" : char}
          </span>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-[160px] md:w-[200px] h-px bg-ivory/10 relative overflow-hidden z-10">
        <div ref={progressFillRef} className="absolute inset-0 bg-brass" />
      </div>
    </div>
  );
}
