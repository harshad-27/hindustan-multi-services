"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { siteConfig } from "@/config/site";

// No registerPlugin here — done once in SmoothScrollProvider

function MaskLine({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLSpanElement>("[data-w]");
    if (!words.length) return;

    // gsap.set — no inline style, no SSR flash
    gsap.set(words, { yPercent: 115, skewY: 4, opacity: 0 });

    const tween = gsap.to(words, {
      yPercent: 0,
      skewY: 0,
      opacity: 1,
      duration: 1,
      ease: "power4.out",
      stagger: 0.07,
      delay,
    });

    return () => { tween.kill(); };
  }, [delay]);

  return (
    <div ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden leading-[0.95] mr-[0.22em] last:mr-0">
          <span data-w className="inline-block">{word}</span>
        </span>
      ))}
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states first — prevents any flash
      gsap.set([eyebrowRef.current, subRef.current, ctaRef.current, statsRef.current], {
        opacity: 0,
        y: 18,
      });

      // Sequential timeline — starts after mask lines begin
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.45)
        .to(subRef.current,    { opacity: 1, y: 0, duration: 0.7 }, 1.55)
        .to(ctaRef.current,    { opacity: 1, y: 0, duration: 0.6 }, 1.8)
        .to(statsRef.current,  { opacity: 1, y: 0, duration: 0.6 }, 1.95);

      // Parallax — content drifts up as hero scrolls out
      gsap.to(contentRef.current, {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative hero-mesh grain overflow-hidden min-h-[100svh] flex items-center">
      <div className="absolute inset-0 z-0">
        <SafetyNetCanvas />
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/94 via-forest-deep/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent pointer-events-none" />

      <div ref={contentRef} className="container-site relative z-10 py-28 md:py-36">
        <div className="max-w-[760px]">

          <div ref={eyebrowRef} className="flex items-center gap-3 mb-10">
            <span className="w-8 h-px bg-brass" />
            <span className="label-eyebrow text-brass/80">
              Pune · PCMC · Lonavala · Est. {siteConfig.established}
            </span>
          </div>

          <div className="mb-10">
            <MaskLine
              text="Safety"
              delay={0.5}
              className="font-display text-[clamp(3.5rem,9vw,7.5rem)] text-ivory tracking-[-0.03em]"
            />
            <MaskLine
              text="& Space"
              delay={0.65}
              className="font-display italic text-[clamp(3.5rem,9vw,7.5rem)] text-brass tracking-[-0.03em]"
            />
            <MaskLine
              text="Solutions."
              delay={0.8}
              className="font-display text-[clamp(3.5rem,9vw,7.5rem)] text-ivory tracking-[-0.03em]"
            />
          </div>

          <p ref={subRef} className="text-ivory/55 text-[15px] md:text-[17px] leading-relaxed max-w-[460px] mb-10">
            Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds,
            Cloth Drying Systems and Safety Nets — manufactured in Pune,
            installed in your home.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 mb-16">
            <Link
              href="/book-site-visit"
              className="group inline-flex items-center gap-4 bg-brass text-charcoal text-[13px] font-bold px-7 py-4 uppercase tracking-[0.1em] hover:bg-brass-hover transition-colors duration-200"
            >
              Book Free Site Visit
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-ivory/20 text-ivory/65 text-[13px] font-medium px-7 py-4 uppercase tracking-[0.1em] hover:border-ivory/40 hover:text-ivory transition-all duration-200"
            >
              Explore Products
            </Link>
          </div>

          <div ref={statsRef} className="flex flex-wrap gap-10">
            {[
              { value: "8+", label: "Years in Pune" },
              { value: "500+", label: "Homes Secured" },
              { value: "12+", label: "Product Types" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <span className="font-display font-bold text-[2.4rem] text-brass leading-none">{s.value}</span>
                <span className="text-ivory/35 text-[10px] font-bold tracking-[0.2em] uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-ivory/20 text-[9px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-ivory/20 to-transparent animate-float" />
      </div>
    </section>
  );
}
