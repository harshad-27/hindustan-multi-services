"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface SiteLoaderProps {
  onComplete: () => void;
}

const COLS = 14;
const ROWS = 9;
const VW = 1400;
const VH = 900;
const CW = VW / COLS;
const CH = VH / ROWS;

// Pre-compute at module level — zero runtime cost
const H_LINES: [number, number, number, number][] = [];
const V_LINES: [number, number, number, number][] = [];
const D_LINES: [number, number, number, number][] = [];

for (let r = 0; r <= ROWS; r++) {
  H_LINES.push([0, r * CH, VW, r * CH]);
}
for (let c = 0; c <= COLS; c++) {
  V_LINES.push([c * CW, 0, c * CW, VH]);
}
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    if ((r + c) % 2 === 0) {
      D_LINES.push([c * CW, r * CH, (c + 1) * CW, (r + 1) * CH]);
    }
  }
}

const NODES: [number, number][] = [];
for (let r = 0; r <= ROWS; r++) {
  for (let c = 0; c <= COLS; c++) {
    NODES.push([c * CW, r * CH]);
  }
}

const BRAND_WORDS = ["Hindustan", "Multi", "Services"];
const H_COUNT = H_LINES.length;
const V_COUNT = V_LINES.length;

export function SiteLoader({ onComplete }: SiteLoaderProps) {
  const overlayRef       = useRef<HTMLDivElement>(null);
  const hGroupRef        = useRef<SVGGElement>(null);
  const vGroupRef        = useRef<SVGGElement>(null);
  const dGroupRef        = useRef<SVGGElement>(null);
  const nodesGroupRef    = useRef<SVGGElement>(null);
  const brandRef         = useRef<HTMLDivElement>(null);
  const taglineRef       = useRef<HTMLParagraphElement>(null);
  const counterRef       = useRef<HTMLSpanElement>(null);
  const progressBarRef   = useRef<HTMLDivElement>(null);
  const progressFillRef  = useRef<HTMLDivElement>(null);
  const wordRefs         = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const overlay      = overlayRef.current;
    const hGroup       = hGroupRef.current;
    const vGroup       = vGroupRef.current;
    const dGroup       = dGroupRef.current;
    const nodesGroup   = nodesGroupRef.current;
    const brand        = brandRef.current;
    const tagline      = taglineRef.current;
    const counter      = counterRef.current;
    const progressBar  = progressBarRef.current;
    const progressFill = progressFillRef.current;
    const words        = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!overlay || !hGroup || !vGroup || !dGroup || !nodesGroup || !words.length) return;

    // ── Query all line/node elements via group refs (one DOM query each) ──
    const hLines = Array.from(hGroup.querySelectorAll<SVGLineElement>("line"));
    const vLines = Array.from(vGroup.querySelectorAll<SVGLineElement>("line"));
    const dLines = Array.from(dGroup.querySelectorAll<SVGLineElement>("line"));
    const nodes  = Array.from(nodesGroup.querySelectorAll<SVGCircleElement>("circle"));
    const allLines = [...hLines, ...vLines, ...dLines];

    // ── KEY FIX: pathLength="1" on every line means strokeDasharray/offset
    //    values are in [0,1] range — NO getTotalLength() calls needed at all ──
    // Batch set all lines in ONE gsap.set call — no per-element loop
    gsap.set(allLines, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 1 });
    gsap.set(nodes,    { scale: 0, transformOrigin: "center center", opacity: 0 });
    gsap.set(words,    { yPercent: 110, opacity: 1 });
    gsap.set([brand, tagline, counter, progressBar], { opacity: 0 });
    gsap.set(progressFill, { scaleX: 0, transformOrigin: "left center" });

    // ── Build timeline ────────────────────────────────────────────────────
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

    // Phase 1 — horizontal lines sweep (0s)
    tl.to(hLines, {
      strokeDashoffset: 0,
      duration: 0.9,
      stagger: { each: 0.065, from: "start" },
    }, 0);

    // Phase 2 — vertical lines drop (0.18s)
    tl.to(vLines, {
      strokeDashoffset: 0,
      duration: 0.9,
      stagger: { each: 0.055, from: "start" },
    }, 0.18);

    // Phase 3 — diagonal threads (0.65s)
    tl.to(dLines, {
      strokeDashoffset: 0,
      duration: 0.4,
      ease: "power1.out",
      stagger: { each: 0.012, from: "random" },
    }, 0.65);

    // Phase 4 — nodes pulse in from edges (0.75s)
    tl.to(nodes, {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: "back.out(2)",
      stagger: { each: 0.01, from: "edges" },
    }, 0.75);

    // Phase 5 — UI fades in (0.95s)
    tl.to([brand, tagline, counter, progressBar], {
      opacity: 1,
      duration: 0.45,
      ease: "power2.out",
    }, 0.95);

    // Phase 6 — brand words unmask (1.0s)
    tl.to(words, {
      yPercent: 0,
      duration: 0.7,
      ease: "power4.out",
      stagger: { each: 0.1, from: "start" },
    }, 1.0);

    // Phase 7 — progress bar fills (0.95s → 3.15s)
    tl.to(progressFill, {
      scaleX: 1,
      duration: 2.2,
      ease: "power1.inOut",
    }, 0.95);

    // Phase 8 — counter 0→100 (0.95s → 2.55s)
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.6,
      ease: "power1.inOut",
      onUpdate() {
        if (counter) counter.textContent = String(Math.round(obj.val));
      },
    }, 0.95);

    // Phase 9 — hold (brief)
    tl.to({}, { duration: 0.25 });

    // Phase 10 — exit: everything out simultaneously
    tl.to(nodes, {
      scale: 0,
      opacity: 0,
      duration: 0.45,
      ease: "power3.in",
      stagger: { each: 0.007, from: "center" },
    });

    // Lines retract — use opacity only (no getTotalLength in exit)
    tl.to(allLines, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      stagger: { each: 0.008, from: "center" },
    }, "<+0.08");

    tl.to(words, {
      yPercent: -110,
      duration: 0.35,
      ease: "power3.in",
      stagger: { each: 0.06, from: "end" },
    }, "<");

    tl.to([tagline, counter, progressBar], {
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
    }, "<");

    // Phase 11 — curtain slides up
    tl.to(overlay, {
      yPercent: -100,
      duration: 1.0,
      ease: "power4.inOut",
      onComplete,
    }, "+=0.02");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-forest-deep overflow-hidden select-none"
      aria-label="Loading"
    >
      {/* Full-viewport net SVG */}
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <g ref={hGroupRef}>
          {H_LINES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              pathLength="1"
              stroke="rgba(245,158,11,0.2)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          ))}
        </g>
        <g ref={vGroupRef}>
          {V_LINES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              pathLength="1"
              stroke="rgba(245,158,11,0.2)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          ))}
        </g>
        <g ref={dGroupRef}>
          {D_LINES.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              pathLength="1"
              stroke="rgba(245,158,11,0.12)"
              strokeWidth="0.6"
              strokeLinecap="round"
            />
          ))}
        </g>
        <g ref={nodesGroupRef}>
          {NODES.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5"
              fill="rgba(245,158,11,0.5)"
            />
          ))}
        </g>
      </svg>

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 65% 65% at 50% 50%, transparent 25%, rgba(7,31,24,0.8) 100%)",
        }}
      />

      {/* Brand — bottom left */}
      <div className="absolute bottom-12 left-10 md:left-16 z-10">
        <div ref={brandRef} className="mb-2.5" aria-label="Hindustan Multi Services">
          <div className="flex gap-x-[0.28em]" aria-hidden="true">
            {BRAND_WORDS.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden leading-none">
                <span
                  ref={(el) => { wordRefs.current[i] = el; }}
                  className="inline-block font-display font-bold text-ivory text-[clamp(1.8rem,3.8vw,3rem)] tracking-[-0.025em] leading-none"
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
        </div>
        <p ref={taglineRef} className="text-ivory/30 text-[10px] tracking-[0.28em] uppercase font-medium">
          Quality · Safety · Service · Since 2016
        </p>
      </div>

      {/* Counter — bottom right */}
      <div className="absolute bottom-10 right-10 md:right-16 z-10 flex items-end gap-1 leading-none">
        <span
          ref={counterRef}
          className="font-display font-bold text-[clamp(4rem,7vw,6rem)] text-ivory/8 leading-none tabular-nums"
        >
          0
        </span>
        <span className="font-display font-bold text-[clamp(1.2rem,2.5vw,2rem)] text-ivory/8 leading-none mb-1">%</span>
      </div>

      {/* Progress — full-width bottom */}
      <div ref={progressBarRef} className="absolute bottom-0 left-0 right-0 h-[2px] bg-ivory/5 z-10">
        <div ref={progressFillRef} className="h-full bg-brass" />
      </div>
    </div>
  );
}
