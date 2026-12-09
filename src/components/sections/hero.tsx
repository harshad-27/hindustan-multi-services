"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5, defaults: { ease: "power4.out" } });
    tl.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .fromTo(line1Ref.current, { opacity: 0, y: 64, skewY: 2 }, { opacity: 1, y: 0, skewY: 0, duration: 1 }, "-=0.3")
      .fromTo(line2Ref.current, { opacity: 0, y: 64, skewY: 2 }, { opacity: 1, y: 0, skewY: 0, duration: 1 }, "-=0.75")
      .fromTo(line3Ref.current, { opacity: 0, y: 64, skewY: 2 }, { opacity: 1, y: 0, skewY: 0, duration: 1 }, "-=0.75")
      .fromTo(subRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
      .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .fromTo(statsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3");
  }, []);

  return (
    <section className="relative hero-mesh grain overflow-hidden min-h-[100svh] flex items-center">
      <div className="absolute inset-0 z-0">
        <SafetyNetCanvas />
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/92 via-forest-deep/55 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent pointer-events-none" />

      <div className="container-site relative z-10 py-28 md:py-36">
        <div className="max-w-[740px]">
          <div ref={eyebrowRef} className="flex items-center gap-3 mb-8 opacity-0">
            <span className="w-8 h-px bg-brass" />
            <span className="label-eyebrow text-brass/90">Pune · PCMC · Lonavala · Est. {siteConfig.established}</span>
          </div>

          <div className="overflow-hidden mb-1">
            <div ref={line1Ref} className="opacity-0">
              <h1 className="font-display text-[clamp(3.2rem,8.5vw,7rem)] text-ivory leading-[0.93] tracking-[-0.03em]">
                Safety
              </h1>
            </div>
          </div>
          <div className="overflow-hidden mb-1">
            <div ref={line2Ref} className="opacity-0">
              <h1 className="font-display italic text-[clamp(3.2rem,8.5vw,7rem)] text-brass leading-[0.93] tracking-[-0.03em]">
                &amp; Space
              </h1>
            </div>
          </div>
          <div className="overflow-hidden mb-10">
            <div ref={line3Ref} className="opacity-0">
              <h1 className="font-display text-[clamp(3.2rem,8.5vw,7rem)] text-ivory leading-[0.93] tracking-[-0.03em]">
                Solutions.
              </h1>
            </div>
          </div>

          <p ref={subRef} className="text-ivory/58 text-[15px] md:text-[17px] leading-relaxed max-w-[480px] mb-10 opacity-0">
            Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds,
            Cloth Drying Systems and Safety Nets — manufactured in Pune,
            installed in your home.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mb-16 opacity-0">
            <Link
              href="/book-site-visit"
              className="group inline-flex items-center gap-3 bg-brass text-charcoal text-[14px] font-bold px-7 py-4 rounded-2xl hover:bg-brass-hover transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brass/25"
            >
              Book Free Site Visit
              <span className="w-5 h-5 bg-charcoal/10 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform duration-200">
                <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-ivory/20 text-ivory/75 text-[14px] font-medium px-7 py-4 rounded-2xl hover:border-ivory/40 hover:text-ivory hover:bg-ivory/5 transition-all duration-300"
            >
              Explore Products
            </Link>
          </div>

          <div ref={statsRef} className="flex flex-wrap gap-10 opacity-0">
            {[
              { value: "8+", label: "Years in Pune" },
              { value: "500+", label: "Homes Secured" },
              { value: "12+", label: "Product Types" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="font-display font-bold text-[2.2rem] text-brass leading-none">{s.value}</span>
                <span className="text-ivory/40 text-[10px] font-semibold tracking-[0.18em] uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-ivory/25 text-[9px] font-semibold tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-ivory/25 to-transparent animate-float" />
      </div>
    </section>
  );
}
