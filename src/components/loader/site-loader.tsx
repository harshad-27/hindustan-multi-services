"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { callHeroStart, setPlayFn } from "@/lib/loader-bridge";

const COLS = 12, ROWS = 8, VW = 1200, VH = 800;
const CW = VW / COLS, CH = VH / ROWS;

const H_LINES: [number,number,number,number][] = [];
const V_LINES: [number,number,number,number][] = [];
const NODES:   [number,number][] = [];

for (let r = 0; r <= ROWS; r++) H_LINES.push([0, r*CH, VW, r*CH]);
for (let c = 0; c <= COLS; c++) V_LINES.push([c*CW, 0, c*CW, VH]);
for (let r = 0; r <= ROWS; r++)
  for (let c = 0; c <= COLS; c++)
    NODES.push([c*CW, r*CH]);

const BRAND_WORDS = ["Hindustan", "Multi", "Services"];

export function SiteLoader({ onDismiss }: { onDismiss: () => void }) {
  const overlayRef      = useRef<HTMLDivElement>(null);
  const hGroupRef       = useRef<SVGGElement>(null);
  const vGroupRef       = useRef<SVGGElement>(null);
  const nodesGroupRef   = useRef<SVGGElement>(null);
  const brandRef        = useRef<HTMLDivElement>(null);
  const taglineRef      = useRef<HTMLParagraphElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const wordRefs        = useRef<(HTMLSpanElement|null)[]>([]);

  useEffect(() => {
    const overlay      = overlayRef.current;
    const hGroup       = hGroupRef.current;
    const vGroup       = vGroupRef.current;
    const nodesGroup   = nodesGroupRef.current;
    const brand        = brandRef.current;
    const tagline      = taglineRef.current;
    const progressFill = progressFillRef.current;
    const words        = wordRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!overlay || !hGroup || !vGroup || !nodesGroup || !words.length) return;

    const hLines = Array.from(hGroup.querySelectorAll<SVGLineElement>("line"));
    const vLines = Array.from(vGroup.querySelectorAll<SVGLineElement>("line"));
    const nodes  = Array.from(nodesGroup.querySelectorAll<SVGCircleElement>("circle"));
    const allLines = [...hLines, ...vLines];

    // ── Initial states ────────────────────────────────────────────────────
    gsap.set(allLines,              { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(nodes,                 { scale: 0, transformOrigin: "center center", opacity: 0 });
    gsap.set(words,                 { yPercent: 105 });
    gsap.set([brand, tagline],      { opacity: 0 });
    gsap.set(progressFill,          { scaleX: 0, transformOrigin: "left center" });

    // ── Timeline (paused — layout plays it) ───────────────────────────────
    const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });

    // 0.0s — horizontal lines sweep across (fast)
    tl.to(hLines, { strokeDashoffset: 0, duration: 0.55, stagger: { each: 0.04, from: "start" } }, 0);
    // 0.1s — vertical lines drop down
    tl.to(vLines, { strokeDashoffset: 0, duration: 0.55, stagger: { each: 0.035, from: "start" } }, 0.1);
    // 0.35s — nodes pulse in
    tl.to(nodes,  { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)", stagger: { each: 0.008, from: "center" } }, 0.35);

    // 0.5s — brand + tagline fade in
    tl.to([brand, tagline], { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.5);
    // 0.52s — brand words unmask
    tl.to(words, { yPercent: 0, duration: 0.55, ease: "power4.out", stagger: { each: 0.08 } }, 0.52);
    // 0.5s — progress bar fills over 1.0s
    tl.to(progressFill, { scaleX: 1, duration: 1.0, ease: "power1.inOut" }, 0.5);

    // 1.6s — brief hold
    tl.to({}, { duration: 0.1 });

    // 1.7s — exit: net fades, brand drops
    tl.to(allLines, { opacity: 0, duration: 0.3, ease: "power2.in", stagger: { each: 0.005, from: "center" } });
    tl.to(nodes,    { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in", stagger: { each: 0.005, from: "center" } }, "<");
    tl.to(words,    { yPercent: -105, duration: 0.25, ease: "power3.in", stagger: { each: 0.05, from: "end" } }, "<");
    tl.to([brand, tagline, progressFill], { opacity: 0, duration: 0.2, ease: "power2.in" }, "<");

    // Fire hero start and begin curtain simultaneously
    // No gap — hero animates exactly as curtain lifts
    tl.call(callHeroStart);
    tl.to(overlay, {
      yPercent: -100,
      duration: 0.65,
      ease: "power2.inOut",   // moves immediately from frame 1, no slow start
      onComplete: onDismiss,
    }, "<");                   // "<" = same position as tl.call, zero gap

    // Register so layout can call tl.play()
    setPlayFn(() => tl.play());

    return () => { tl.kill(); };
  }, [onDismiss]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-forest-deep overflow-hidden select-none"
      aria-label="Loading"
    >
      {/* Full-viewport net */}
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <g ref={hGroupRef}>
          {H_LINES.map(([x1,y1,x2,y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              pathLength="1" stroke="rgba(245,158,11,0.18)" strokeWidth="1" strokeLinecap="round" />
          ))}
        </g>
        <g ref={vGroupRef}>
          {V_LINES.map(([x1,y1,x2,y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              pathLength="1" stroke="rgba(245,158,11,0.18)" strokeWidth="1" strokeLinecap="round" />
          ))}
        </g>
        <g ref={nodesGroupRef}>
          {NODES.map(([cx,cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3" fill="rgba(245,158,11,0.45)" />
          ))}
        </g>
      </svg>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, rgba(7,31,24,0.85) 100%)",
      }} />

      {/* Brand — bottom left */}
      <div className="absolute bottom-10 left-10 md:left-14 z-10">
        <div ref={brandRef} className="mb-2" style={{ opacity: 0 }}>
          <div className="flex gap-x-[0.25em] overflow-hidden">
            {BRAND_WORDS.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden leading-none">
                <span
                  ref={(el) => { wordRefs.current[i] = el; }}
                  className="inline-block font-display font-bold text-ivory text-[clamp(2rem,4vw,3.2rem)] tracking-[-0.025em] leading-none"
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
        </div>
        <p ref={taglineRef} className="text-ivory/30 text-[10px] tracking-[0.25em] uppercase font-medium" style={{ opacity: 0 }}>
          Quality · Safety · Service · Since 2016
        </p>
      </div>

      {/* Progress — full-width bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-ivory/8 z-10">
        <div ref={progressFillRef} className="h-full bg-brass" />
      </div>
    </div>
  );
}
