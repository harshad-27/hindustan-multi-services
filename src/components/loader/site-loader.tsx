"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface SiteLoaderProps {
  onComplete: () => void;
}

// Grid fills the full viewport — we use percentage-based coords
// so it works at any screen size. We'll use a large viewBox and
// let the SVG scale via preserveAspectRatio="none"
const COLS = 14;
const ROWS = 9;

// Build lines in a 1400×900 viewBox (matches typical viewport ratio)
const VW = 1400;
const VH = 900;
const CW = VW / COLS;
const CH = VH / ROWS;

function buildLines() {
  const h: { x1: number; y1: number; x2: number; y2: number; type: "h" }[] = [];
  const v: { x1: number; y1: number; x2: number; y2: number; type: "v" }[] = [];
  const d: { x1: number; y1: number; x2: number; y2: number; type: "d" }[] = [];

  for (let r = 0; r <= ROWS; r++) {
    h.push({ x1: 0, y1: r * CH, x2: VW, y2: r * CH, type: "h" });
  }
  for (let c = 0; c <= COLS; c++) {
    v.push({ x1: c * CW, y1: 0, x2: c * CW, y2: VH, type: "v" });
  }
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if ((r + c) % 2 === 0) {
        d.push({ x1: c * CW, y1: r * CH, x2: (c + 1) * CW, y2: (r + 1) * CH, type: "d" });
      }
    }
  }
  return { h, v, d };
}

function buildNodes() {
  const nodes: { cx: number; cy: number }[] = [];
  for (let r = 0; r <= ROWS; r++) {
    for (let c = 0; c <= COLS; c++) {
      nodes.push({ cx: c * CW, cy: r * CH });
    }
  }
  return nodes;
}

const { h: H_LINES, v: V_LINES, d: D_LINES } = buildLines();
const ALL_LINES = [...H_LINES, ...V_LINES, ...D_LINES];
const NODES = buildNodes();
const BRAND = "Hindustan Multi Services";

export function SiteLoader({ onComplete }: SiteLoaderProps) {
  const overlayRef    = useRef<HTMLDivElement>(null);
  const svgRef        = useRef<SVGSVGElement>(null);
  const linesRef      = useRef<SVGLineElement[]>([]);
  const nodesRef      = useRef<SVGCircleElement[]>([]);
  const brandRef      = useRef<HTMLDivElement>(null);
  const taglineRef    = useRef<HTMLParagraphElement>(null);
  const counterRef    = useRef<HTMLSpanElement>(null);
  const progressRef      = useRef<HTMLDivElement>(null);
  const progressFillRef  = useRef<HTMLDivElement>(null);
  const lettersRef    = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const overlay  = overlayRef.current;
    const lines    = linesRef.current.filter(Boolean) as SVGLineElement[];
    const nodes    = nodesRef.current.filter(Boolean) as SVGCircleElement[];
    const letters  = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const brand    = brandRef.current;
    const tagline  = taglineRef.current;
    const counter  = counterRef.current;
    const progress = progressRef.current;

    if (!overlay || !lines.length || !nodes.length || !letters.length) return;

    const progressFill = progressFillRef.current;

    // ── Set initial states ────────────────────────────────────────────────
    lines.forEach((line) => {
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
    });
    gsap.set(nodes,   { scale: 0, transformOrigin: "center center", opacity: 0 });
    gsap.set(letters, { yPercent: 105, opacity: 1 });
    gsap.set([brand, tagline, counter, progress], { opacity: 0 });
    gsap.set(progressFill, { scaleX: 0, transformOrigin: "left center" });

    const tl = gsap.timeline();

    // ── Phase 1: Horizontal lines sweep across (0→1.0s) ──────────────────
    tl.to(lines.slice(0, H_LINES.length), {
      strokeDashoffset: 0,
      duration: 1.0,
      ease: "power2.inOut",
      stagger: { each: 0.07, from: "start" },
    }, 0);

    // ── Phase 2: Vertical lines drop down (0.2→1.1s) ─────────────────────
    tl.to(lines.slice(H_LINES.length, H_LINES.length + V_LINES.length), {
      strokeDashoffset: 0,
      duration: 1.0,
      ease: "power2.inOut",
      stagger: { each: 0.06, from: "start" },
    }, 0.2);

    // ── Phase 3: Diagonal threads fill in (0.7→1.2s) ─────────────────────
    tl.to(lines.slice(H_LINES.length + V_LINES.length), {
      strokeDashoffset: 0,
      duration: 0.45,
      ease: "power1.out",
      stagger: { each: 0.015, from: "random" },
    }, 0.7);

    // ── Phase 4: Nodes pulse in from edges inward (0.8→1.3s) ─────────────
    tl.to(nodes, {
      scale: 1,
      opacity: 1,
      duration: 0.35,
      ease: "back.out(2.5)",
      stagger: { each: 0.012, from: "edges" },
    }, 0.8);

    // ── Phase 5: UI elements fade in ─────────────────────────────────────
    tl.to(brand,    { opacity: 1, duration: 0.5, ease: "power2.out" }, 1.0);
    tl.to(tagline,  { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.2);
    tl.to(counter,  { opacity: 1, duration: 0.3, ease: "power2.out" }, 1.1);
    tl.to(progress, { opacity: 1, duration: 0.3, ease: "power2.out" }, 1.1);
    tl.to(progressFill, { scaleX: 1, duration: 2.2, ease: "power2.inOut" }, 1.0);

    // ── Phase 6: Brand letters unmask ────────────────────────────────────
    tl.to(letters, {
      yPercent: 0,
      duration: 0.75,
      ease: "power4.out",
      stagger: { each: 0.028, from: "start" },
    }, 1.05);

    // ── Phase 7: Counter counts 0→100 ────────────────────────────────────
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.6,
      ease: "power1.inOut",
      onUpdate: () => {
        if (counter) counter.textContent = `${Math.round(obj.val)}`;
      },
    }, 1.0);

    // ── Phase 8: Hold ─────────────────────────────────────────────────────
    tl.to({}, { duration: 0.3 });

    // ── Phase 9: Exit — net dissolves, UI fades, curtain lifts ───────────
    // Nodes implode to center
    tl.to(nodes, {
      scale: 0,
      opacity: 0,
      duration: 0.5,
      ease: "power3.in",
      stagger: { each: 0.008, from: "center" },
    });

    // Lines fade out in waves
    tl.to(lines, {
      opacity: 0,
      strokeDashoffset: (i, el) => -(el as SVGLineElement).getTotalLength(),
      duration: 0.5,
      ease: "power2.in",
      stagger: { each: 0.01, from: "center" },
    }, "<+0.1");

    // Brand letters drop out
    tl.to(letters, {
      yPercent: -105,
      duration: 0.4,
      ease: "power3.in",
      stagger: { each: 0.02, from: "end" },
    }, "<");

    tl.to([tagline, counter, progress], {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    }, "<");

    // ── Phase 10: Full-page curtain slides up ─────────────────────────────
    tl.to(overlay, {
      yPercent: -100,
      duration: 1.1,
      ease: "power4.inOut",
      onComplete,
    }, "+=0.05");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-forest-deep overflow-hidden select-none"
      aria-label="Loading"
    >
      {/* ── Full-viewport net SVG ─────────────────────────────────────── */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        {ALL_LINES.map((l, i) => (
          <line
            key={`l-${i}`}
            ref={(el) => { if (el) linesRef.current[i] = el; }}
            x1={l.x1} y1={l.y1}
            x2={l.x2} y2={l.y2}
            stroke="rgba(245,158,11,0.22)"
            strokeWidth={l.type === "d" ? "0.6" : "0.8"}
            strokeLinecap="round"
          />
        ))}

        {NODES.map((n, i) => (
          <circle
            key={`n-${i}`}
            ref={(el) => { if (el) nodesRef.current[i] = el; }}
            cx={n.cx} cy={n.cy}
            r="3"
            fill="rgba(245,158,11,0.55)"
          />
        ))}
      </svg>

      {/* ── Radial vignette so edges are darker ──────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, rgba(7,31,24,0.75) 100%)",
        }}
      />

      {/* ── Brand — bottom left, editorial ───────────────────────────── */}
      <div className="absolute bottom-12 left-10 md:left-16 z-10">
        {/* Brand name with overflow-hidden mask per word */}
        <div ref={brandRef} className="mb-2" aria-label={BRAND}>
          <div className="flex flex-wrap gap-x-[0.3em]" aria-hidden="true">
            {BRAND.split(" ").map((word, wi) => (
              <span key={wi} className="inline-block overflow-hidden">
                <span
                  ref={(el) => { lettersRef.current[wi] = el; }}
                  className="inline-block font-display font-bold text-ivory text-[clamp(1.6rem,3.5vw,2.8rem)] tracking-[-0.02em] leading-none"
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
        </div>

        <p ref={taglineRef} className="text-ivory/35 text-[11px] tracking-[0.25em] uppercase font-medium">
          Quality · Safety · Service · Since 2016
        </p>
      </div>

      {/* ── Counter — bottom right ────────────────────────────────────── */}
      <div className="absolute bottom-12 right-10 md:right-16 z-10 text-right">
        <span
          ref={counterRef}
          className="font-display font-bold text-[clamp(3rem,6vw,5rem)] text-ivory/10 leading-none tabular-nums"
        >
          0
        </span>
        <span className="font-display font-bold text-[clamp(1rem,2vw,1.6rem)] text-ivory/10 leading-none">%</span>
      </div>

      {/* ── Progress — full-width bottom line ────────────────────────── */}
      <div ref={progressRef} className="absolute bottom-0 left-0 right-0 h-[2px] bg-ivory/6 z-10 overflow-hidden">
        <div
          ref={progressFillRef}
          className="h-full bg-brass origin-left"
        />
      </div>
    </div>
  );
}
