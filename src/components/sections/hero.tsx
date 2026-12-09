"use client";

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { siteConfig } from "@/config/site";
import { setHeroStart } from "@/lib/loader-bridge";

interface MaskLineHandle { start: () => void; }

const MaskLine = forwardRef<MaskLineHandle, {
  text: string;
  className?: string;
  delay?: number;
}>(function MaskLine({ text, className, delay = 0 }, ref) {
  const divRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    start() {
      const el = divRef.current;
      if (!el) return;
      // Reveal container, then animate words up from their CSS initial position
      gsap.set(el, { opacity: 1 });
      gsap.to(el.querySelectorAll("[data-w]"), {
        yPercent: 0,
        skewY: 0,
        duration: 1.0,
        ease: "power4.out",
        stagger: 0.08,
        delay,
      });
    },
  }));

  return (
    <div ref={divRef} className={className} aria-label={text} style={{ opacity: 0 }}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden leading-[0.95] mr-[0.22em] last:mr-0">
          <span data-w className="inline-block" style={{ transform: "translateY(115%) skewY(3deg)" }}>{word}</span>
        </span>
      ))}
    </div>
  );
});

export function HeroSection() {
  const sectionRef    = useRef<HTMLElement>(null);
  const contentRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef    = useRef<HTMLDivElement>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const statsRef      = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const line1Ref      = useRef<MaskLineHandle>(null);
  const line2Ref      = useRef<MaskLineHandle>(null);
  const line3Ref      = useRef<MaskLineHandle>(null);

  useEffect(() => {
    // Register hero start — called directly by loader GSAP timeline
    // Synchronous, zero React overhead
    setHeroStart(() => {
      // Curtain: power3.out, 0.6s duration
      // 50% viewport revealed at t=0.08s — text must be animating from frame 0
      // Eyebrow + lines: delay 0 — already in motion when curtain reveals them
      // Sub/CTA/stats: after curtain fully gone (0.6s)
      line1Ref.current?.start();  // delay 0
      line2Ref.current?.start();  // delay 0.14
      line3Ref.current?.start();  // delay 0.28

      gsap.to(eyebrowRef.current,    { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out", delay: 0    });
      gsap.to(subRef.current,        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.65 });
      gsap.to(ctaRef.current,        { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out", delay: 0.82 });
      gsap.to(statsRef.current,      { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out", delay: 0.96 });
      gsap.to(scrollHintRef.current, { opacity: 1, y: 0, duration: 0.4,  ease: "power3.out", delay: 1.15 });
    });

    // Parallax scrub — independent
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

  const hiddenStyle = { opacity: 0, transform: "translateY(18px)" } as const;

  return (
    <section ref={sectionRef} className="relative hero-mesh grain overflow-hidden min-h-[100svh] flex items-center">
      <div className="absolute inset-0 z-0"><SafetyNetCanvas /></div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/94 via-forest-deep/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent pointer-events-none" />

      <div ref={contentRef} className="container-site relative z-10 py-28 md:py-36">
        <div className="max-w-[760px]">

          <div ref={eyebrowRef} className="flex items-center gap-3 mb-10" style={hiddenStyle}>
            <span className="w-8 h-px bg-brass" />
            <span className="label-eyebrow text-brass/80">
              Pune · PCMC · Lonavala · Est. {siteConfig.established}
            </span>
          </div>

          <div className="mb-10">
            <MaskLine ref={line1Ref} text="Safety"     delay={0}    className="font-display text-[clamp(3.5rem,9vw,7.5rem)] text-ivory tracking-[-0.03em]" />
            <MaskLine ref={line2Ref} text="& Space"    delay={0.14} className="font-display italic text-[clamp(3.5rem,9vw,7.5rem)] text-brass tracking-[-0.03em]" />
            <MaskLine ref={line3Ref} text="Solutions." delay={0.28} className="font-display text-[clamp(3.5rem,9vw,7.5rem)] text-ivory tracking-[-0.03em]" />
          </div>

          <p ref={subRef} className="text-ivory/55 text-[15px] md:text-[17px] leading-relaxed max-w-[460px] mb-10" style={hiddenStyle}>
            Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds,
            Cloth Drying Systems and Safety Nets — manufactured in Pune, installed in your home.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 mb-16" style={hiddenStyle}>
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

          <div ref={statsRef} className="flex flex-wrap gap-10" style={hiddenStyle}>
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

      <div ref={scrollHintRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" style={hiddenStyle}>
        <span className="text-ivory/20 text-[9px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-ivory/20 to-transparent animate-float" />
      </div>
    </section>
  );
}
