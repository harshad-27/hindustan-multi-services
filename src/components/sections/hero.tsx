"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { siteConfig } from "@/config/site";
import { setHeroStart, isLoaderDone } from "@/lib/loader-bridge";

export function HeroSection() {
  const sectionRef    = useRef<HTMLElement>(null);
  const contentRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef    = useRef<HTMLDivElement>(null);
  const line1Ref      = useRef<HTMLDivElement>(null);
  const line2Ref      = useRef<HTMLDivElement>(null);
  const line3Ref      = useRef<HTMLDivElement>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const statsRef      = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [
      eyebrowRef.current,
      line1Ref.current,
      line2Ref.current,
      line3Ref.current,
      subRef.current,
      ctaRef.current,
      statsRef.current,
      scrollHintRef.current,
    ];
    gsap.set(els, { opacity: 0, y: 22 });

    const startHero = () => {
      gsap.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out", delay: 0    });
      gsap.to(line1Ref.current,   { opacity: 1, y: 0, duration: 0.7,  ease: "power3.out", delay: 0.1  });
      gsap.to(line2Ref.current,   { opacity: 1, y: 0, duration: 0.7,  ease: "power3.out", delay: 0.2  });
      gsap.to(line3Ref.current,   { opacity: 1, y: 0, duration: 0.7,  ease: "power3.out", delay: 0.3  });
      gsap.to(subRef.current,     { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.55 });
      gsap.to(ctaRef.current,     { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out", delay: 0.7  });
      gsap.to(statsRef.current,   { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out", delay: 0.85 });
      gsap.to(scrollHintRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", delay: 1.0 });
    };

    if (isLoaderDone()) {
      const t = gsap.delayedCall(0.15, startHero);
      return () => { t.kill(); };
    }

    setHeroStart(startHero);

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => { ctx.revert(); };
  }, []);

  return (
    <section ref={sectionRef} className="relative hero-mesh grain overflow-hidden min-h-[100svh] flex items-center">
      <div className="absolute inset-0 z-0"><SafetyNetCanvas /></div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/94 via-forest-deep/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent pointer-events-none" />

      <div ref={contentRef} className="container-site relative z-10 py-20 md:py-28">
        <div className="max-w-[760px]">

          <div ref={eyebrowRef} className="flex items-center gap-3 mb-7">
            <span className="w-8 h-px bg-brass" />
            <span className="label-eyebrow text-brass/80">
              Pune · PCMC · Lonavala · Est. {siteConfig.established}
            </span>
          </div>

          <div className="mb-7">
            <div ref={line1Ref} className="font-display text-[clamp(3rem,7.5vw,6.5rem)] text-ivory tracking-[-0.03em] leading-[1.0]">
              Safety
            </div>
            <div ref={line2Ref} className="font-display italic text-[clamp(3rem,7.5vw,6.5rem)] text-brass tracking-[-0.03em] leading-[1.0]">
              &amp; Space
            </div>
            <div ref={line3Ref} className="font-display text-[clamp(3rem,7.5vw,6.5rem)] text-ivory tracking-[-0.03em] leading-[1.0]">
              Solutions.
            </div>
          </div>

          <p ref={subRef} className="text-ivory/55 text-[14px] md:text-[16px] leading-relaxed max-w-[460px] mb-8">
            Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds,
            Cloth Drying Systems and Safety Nets — manufactured in Pune, installed in your home.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 mb-12">
            <TransitionLink href="/book-site-visit"
              className="group inline-flex items-center gap-4 bg-brass text-charcoal text-[13px] font-bold px-7 py-4 uppercase tracking-[0.1em] hover:bg-brass-hover transition-colors duration-200">
              Book Free Site Visit
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </TransitionLink>
            <TransitionLink href="/products"
              className="inline-flex items-center gap-2 border border-ivory/20 text-ivory/65 text-[13px] font-medium px-7 py-4 uppercase tracking-[0.1em] hover:border-ivory/40 hover:text-ivory transition-all duration-200">
              Explore Products
            </TransitionLink>
          </div>

          <div ref={statsRef} className="flex flex-wrap gap-10">
            {[
              { value: "8+",   label: "Years in Pune"  },
              { value: "500+", label: "Homes Secured"  },
              { value: "12+",  label: "Product Types"  },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <span className="font-display font-bold text-[2.4rem] text-brass leading-none">{s.value}</span>
                <span className="text-ivory/35 text-[10px] font-bold tracking-[0.2em] uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div ref={scrollHintRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-ivory/20 text-[9px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-ivory/20 to-transparent animate-float" />
      </div>
    </section>
  );
}
