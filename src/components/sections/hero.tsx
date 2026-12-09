"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { siteConfig } from "@/config/site";
import { setHeroStart, isLoaderDone } from "@/lib/loader-bridge";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref   = useRef<HTMLDivElement>(null);
  const line2Ref   = useRef<HTMLDivElement>(null);
  const line3Ref   = useRef<HTMLDivElement>(null);
  const bottomRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.set(
      [eyebrowRef.current, line1Ref.current, line2Ref.current, line3Ref.current, bottomRef.current],
      { opacity: 0, y: 20 }
    );

    const startHero = () => {
      gsap.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", delay: 0    });
      gsap.to(line1Ref.current,   { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.12 });
      gsap.to(line2Ref.current,   { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.22 });
      gsap.to(line3Ref.current,   { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.32 });
      gsap.to(bottomRef.current,  { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.55 });
    };

    if (isLoaderDone()) {
      const t = gsap.delayedCall(0.15, startHero);
      return () => { t.kill(); };
    }

    setHeroStart(startHero);
  }, []);

  return (
    // h-[calc(100svh-var(--header-h))] keeps it exactly one viewport minus the sticky header
    // overflow-hidden ensures nothing bleeds out
    <section
      ref={sectionRef}
      className="relative hero-mesh grain overflow-hidden"
      style={{ height: "calc(100svh - var(--header-h, 104px))" }}
    >
      <div className="absolute inset-0 z-0"><SafetyNetCanvas /></div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/94 via-forest-deep/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent pointer-events-none" />

      {/* Content — flex column, top eyebrow, headline middle-bottom, sub+cta+stats at bottom */}
      <div className="relative z-10 h-full container-site flex flex-col justify-between py-10">

        {/* Eyebrow */}
        <div ref={eyebrowRef} className="flex items-center gap-3">
          <span className="w-8 h-px bg-brass shrink-0" />
          <span className="label-eyebrow text-brass/70">
            Pune · PCMC · Lonavala · Est. {siteConfig.established}
          </span>
        </div>

        {/* Headline — anchored to bottom of middle space */}
        <div className="flex-1 flex items-end pb-8">
          <div>
            <div ref={line1Ref} className="font-display text-[clamp(3rem,7.5vw,6.5rem)] text-ivory tracking-[-0.03em] leading-[0.95]">
              Safety
            </div>
            <div ref={line2Ref} className="font-display italic text-[clamp(3rem,7.5vw,6.5rem)] text-brass tracking-[-0.03em] leading-[0.95]">
              &amp; Space
            </div>
            <div ref={line3Ref} className="font-display text-[clamp(3rem,7.5vw,6.5rem)] text-ivory tracking-[-0.03em] leading-[0.95]">
              Solutions.
            </div>
          </div>
        </div>

        {/* Bottom — sub + CTA left, stats right */}
        <div ref={bottomRef} className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-5 items-end">
          <div>
            <p className="text-ivory/45 text-[13px] leading-relaxed max-w-[360px] mb-5">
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

          <div className="hidden md:flex gap-8 items-end">
            {[
              { value: "8+",   label: "Years"    },
              { value: "500+", label: "Homes"    },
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
    </section>
  );
}
