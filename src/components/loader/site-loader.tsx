"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface SiteLoaderProps {
  onComplete: () => void;
}

// Grid config — matches the Three.js canvas proportions
const COLS = 10;
const ROWS = 7;
const CW = 52;   // cell width px
const CH = 48;   // cell height px
const OX = 24;   // origin x
const OY = 20;   // origin y
const VW = OX * 2 + (COLS) * CW;   // 564
const VH = OY * 2 + (ROWS) * CH;   // 376

// Build grid lines: horizontal + vertical + diagonal
function buildLines() {
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];

  // Horizontal
  for (let r = 0; r <= ROWS; r++) {
    lines.push({ x1: OX, y1: OY + r * CH, x2: OX + COLS * CW, y2: OY + r * CH });
  }
  // Vertical
  for (let c = 0; c <= COLS; c++) {
    lines.push({ x1: OX + c * CW, y1: OY, x2: OX + c * CW, y2: OY + ROWS * CH });
  }
  // Diagonals (every other cell — gives net texture)
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if ((r + c) % 2 === 0) {
        lines.push({
          x1: OX + c * CW,
          y1: OY + r * CH,
          x2: OX + (c + 1) * CW,
          y2: OY + (r + 1) * CH,
        });
      }
    }
  }
  return lines;
}

// Node positions — every grid intersection
function buildNodes() {
  const nodes: { cx: number; cy: number }[] = [];
  for (let r = 0; r <= ROWS; r++) {
    for (let c = 0; c <= COLS; c++) {
      nodes.push({ cx: OX + c * CW, cy: OY + r * CH });
    }
  }
  return nodes;
}

const LINES = buildLines();
const NODES = buildNodes();
const BRAND = "Hindustan Multi Services";

export function SiteLoader({ onComplete }: SiteLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGLineElement[]>([]);
  const nodesRef = useRef<SVGCircleElement[]>([]);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const taglineRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const lines = linesRef.current.filter(Boolean) as SVGLineElement[];
    const nodes = nodesRef.current.filter(Boolean) as SVGCircleElement[];
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const tagline = taglineRef.current;
    const fill = progressFillRef.current;

    if (!overlay || !lines.length || !nodes.length || !letters.length || !fill) return;

    // Measure each line length for stroke-dashoffset
    lines.forEach((line) => {
      const len = line.getTotalLength();
      gsap.set(line, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: 1,
      });
    });

    // Initial states
    gsap.set(nodes, { scale: 0, transformOrigin: "center center", opacity: 0 });
    gsap.set(letters, { opacity: 0, yPercent: 110 });
    gsap.set(tagline, { opacity: 0 });
    gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });

    const tl = gsap.timeline();

    // ── Phase 1: Net draws itself (1.6s) ──────────────────────────────────
    // Horizontal lines first — left to right
    const hLines = lines.slice(0, ROWS + 1);
    const vLines = lines.slice(ROWS + 1, ROWS + 1 + COLS + 1);
    const dLines = lines.slice(ROWS + 1 + COLS + 1);

    tl.to(hLines, {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: "power2.inOut",
      stagger: { each: 0.08, from: "start" },
    }, 0);

    // Vertical lines — top to bottom, slightly delayed
    tl.to(vLines, {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: "power2.inOut",
      stagger: { each: 0.07, from: "start" },
    }, 0.15);

    // Diagonal lines — after grid is formed
    tl.to(dLines, {
      strokeDashoffset: 0,
      duration: 0.5,
      ease: "power2.out",
      stagger: { each: 0.02, from: "random" },
    }, 0.6);

    // ── Phase 2: Nodes pulse in as net completes ──────────────────────────
    tl.to(nodes, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: "back.out(2)",
      stagger: { each: 0.015, from: "center" },
    }, 0.7);

    // ── Phase 3: Progress bar fills ───────────────────────────────────────
    tl.to(fill, {
      scaleX: 1,
      duration: 1.4,
      ease: "power2.inOut",
    }, 0);

    // ── Phase 4: Brand name mask-reveals ─────────────────────────────────
    tl.to(letters, {
      opacity: 1,
      yPercent: 0,
      duration: 0.6,
      ease: "power4.out",
      stagger: { each: 0.03, from: "start" },
    }, 1.0);

    tl.to(tagline, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.out",
    }, 1.5);

    // ── Phase 5: Hold ─────────────────────────────────────────────────────
    tl.to({}, { duration: 0.55 });

    // ── Phase 6: Net dissolves outward from center ────────────────────────
    tl.to(nodes, {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      stagger: { each: 0.01, from: "center" },
    });

    tl.to(lines, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      stagger: { each: 0.01, from: "random" },
    }, "<+0.05");

    tl.to(letters, {
      opacity: 0,
      yPercent: -80,
      duration: 0.35,
      ease: "power3.in",
      stagger: { each: 0.02, from: "end" },
    }, "<");

    tl.to(tagline, { opacity: 0, duration: 0.25 }, "<");
    tl.to(fill, { opacity: 0, duration: 0.25 }, "<");

    // ── Phase 7: Curtain slides up — reveals hero ─────────────────────────
    tl.to(overlay, {
      yPercent: -100,
      duration: 1.0,
      ease: "power4.inOut",
      onComplete,
    }, "+=0.05");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-forest-deep flex flex-col items-center justify-center overflow-hidden select-none"
      aria-label="Loading"
    >
      {/* Net SVG — centered */}
      <div className="relative mb-8">
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          className="w-[280px] sm:w-[360px] md:w-[440px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Grid lines */}
          {LINES.map((l, i) => (
            <line
              key={`l-${i}`}
              ref={(el) => { if (el) linesRef.current[i] = el; }}
              x1={l.x1} y1={l.y1}
              x2={l.x2} y2={l.y2}
              stroke="#F59E0B"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0"
            />
          ))}

          {/* Intersection nodes */}
          {NODES.map((n, i) => (
            <circle
              key={`n-${i}`}
              ref={(el) => { if (el) nodesRef.current[i] = el; }}
              cx={n.cx} cy={n.cy}
              r="2.5"
              fill="#F59E0B"
              opacity="0"
            />
          ))}
        </svg>

        {/* Subtle glow behind net */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-24 bg-brass/8 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Brand name — word mask reveal */}
      <div className="mb-3 overflow-hidden" aria-label={BRAND}>
        <div className="flex flex-wrap justify-center gap-x-[0.2em]" aria-hidden="true">
          {BRAND.split("").map((char, i) => (
            <span
              key={i}
              ref={(el) => { lettersRef.current[i] = el; }}
              className="inline-block font-heading font-bold text-ivory text-[12px] sm:text-[14px] tracking-[0.2em] uppercase"
            >
              {char === " " ? "\u00A0\u00A0" : char}
            </span>
          ))}
        </div>
      </div>

      {/* Tagline */}
      <div ref={taglineRef} className="mb-8">
        <p className="text-ivory/35 text-[10px] tracking-[0.3em] uppercase font-medium">
          Quality · Safety · Service
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-[140px] sm:w-[180px] h-px bg-ivory/10 relative overflow-hidden">
        <div ref={progressFillRef} className="absolute inset-0 bg-brass" />
      </div>
    </div>
  );
}
