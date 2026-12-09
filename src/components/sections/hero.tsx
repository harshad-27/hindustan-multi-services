"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { siteConfig } from "@/config/site";
import { setHeroStart, isLoaderDone } from "@/lib/loader-bridge";

export function HeroSection() {
  const sectionRef    = useRef<HTMLElement>(null);
  const eyebrowRef    = useRef<HTMLDivElement>(null);
  const line1Ref      = useRef<HTMLDivElement>(null);
  const line2Ref      = useRef<HTMLDivElement>(null);
  const line3Ref      = useRef<HTMLDivElement>(null);
  const bottomRef     = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const lineRef       = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.set(
      [eyebrowRef.current, line1Ref.current, line2Ref.current, line3Ref.current,
       bottomRef.current, scrollHintRef.current, lineRef.current],
      { opacity: 0, y: 20 }
    );

    const startHero = () => {
      gsap.to(lineRef.current,    { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0    });
      gsap.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", delay: 0.05 });
      gsap.to(line1Ref.current,   { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.15 });
      gsap.to(line2Ref.current,   { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.25 });
      gsap.to(line3Ref.current,   { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.35 });
      gsap.to(bottomRef.current,  { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.6  });
      gsap.to(scrollHintRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", delay: 0.9 });
    };

    if (isLoaderDone()) {
      const t = gsap.delayedCall(0.15, startHero);
      return () => { t.kill(); };
    }

    setHeroStart(startHero);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative hero-mesh grain overflow-hidden"
      style={{ height: "100svh" }}
    >
      {/* Three.js canvas */}
      <div className="absolute inset-0 z-0"><SafetyNetCanvas /></div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/95 via-forest-deep/55 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent pointer-events-none" />

      {/* ── Content grid — pinned to viewport height ── */}
      <div className="relative z-10 h-full container-site flex flex-col justify-between py-8">

        {/* Top row — eyebrow */}
        <div ref={eyebrowRef} className="flex items-center gap-3 pt-[108px]">
          <div ref={lineRef} className="w-8 h-px bg-brass shrink-0" />
          <span className="label-eyebrow text-brass/70">
            Pune · PCMC · Lonavala · Est. {siteConfig.established}
          </span>
        </div>

        {/* Middle — headline, full-width, left-anchored */}
        <div className="flex-1 flex items-end pb-6">
          <div>
            <div ref={line1Ref} className="font-display text-[clamp(3.2rem,8vw,7rem)] text-ivory tracking-[-0.03em] leading-[0.95]">
              Safety
            </div>
            <div ref={line2Ref} className="font-display italic text-[clamp(3.2rem,8vw,7rem)] text-brass tracking-[-0.03em] leading-[0.95]">
              &amp; Space
            </div>
            <div ref={line3Ref} className="font-display text-[clamp(3.2rem,8vw,7rem)] text-ivory tracking-[-0.03em] leading-[0.95]">
              Solutions.
            </div>
          </div>
        </div>

        {/* Bottom row — sub + CTA left, stats right */}
        <div ref={bottomRef} className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end pb-2">

          {/* Left — sub + CTA */}
          <div>
            <p className="text-ivory/50 text-[13px] md:text-[14px] leading-relaxed max-w-[380px] mb-5">
              Invisible Grills · Mosquito Mesh · Crystal Folding Doors
              · Blinds · Cloth Drying · Safety Nets
            </p>
            <div className="flex flex-wrap gap-3">
              <TransitionLink
                href="/book-site-visit"
                className="group inline-flex items-center gap-3 bg-brass text-charcoal text-[11px] font-bold px-6 py-3.5 uppercase tracking-[0.12em] hover:bg-brass-hover transition-colors duration-200"
              >
                Book Free Site Visit
                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </TransitionLink>
              <TransitionLink
                href="/products"
                className="inline-flex items-center gap-2 border border-ivory/20 text-ivory/55 text-[11px] font-medium px-6 py-3.5 uppercase tracking-[0.12em] hover:border-ivory/40 hover:text-ivory transition-all duration-200"
              >
                Explore Products
              </TransitionLink>
            </div>
          </div>

          {/* Right — stats, hidden on mobile */}
          <div className="hidden md:flex gap-8 items-end">
            {[
              { value: "8+",   label: "Years" },
              { value: "500+", label: "Homes" },
              { value: "12+",  label: "Products" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1 text-right">
                <span className="font-display font-bold text-[2rem] text-brass leading-none">{s.value}</span>
                <span className="text-ivory/30 text-[9px] font-bold tracking-[0.2em] uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint — bottom right, editorial position */}
      <div ref={scrollHintRef} className="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-2 z-10">
        <div className="w-px h-10 bg-gradient-to-b from-ivory/25 to-transparent animate-float" />
        <span className="text-ivory/20 text-[9px] font-bold tracking-[0.3em] uppercase" style={{ writingMode: "vertical-rl" }}>Scroll</span>
      </div>
    </section>
  );
}
