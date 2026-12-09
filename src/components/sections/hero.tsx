"use client";

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import Link from "next/link";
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
      // Make container visible first, then animate words
      gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        el.querySelectorAll("[data-w]"),
        { yPercent: 115, skewY: 3, opacity: 0 },
        { yPercent: 0, skewY: 0, opacity: 1, duration: 1.0, ease: "power4.out", stagger: 0.08, delay }
      );
    },
  }));

  return (
    // opacity:0 via inline style — hidden before first paint, no GSAP flash
    <div ref={divRef} className={className} aria-label={text} style={{ opacity: 0 }}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden leading-[0.95] mr-[0.22em] last:mr-0">
          <span data-w className="inline-block">{word}</span>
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
    const eyebrow    = eyebrowRef.current;
    const sub        = subRef.current;
    const cta        = ctaRef.current;
    const stats      = statsRef.current;
    const scrollHint = scrollHintRef.current;

    // Register the hero start function — loader calls this directly
    // This runs synchronously inside the loader's GSAP timeline via tl.call()
    // No React re-render, no useEffect delay, no setState
    setHeroStart(() => {
      // Mask lines
      line1Ref.current?.start();
      line2Ref.current?.start();
      line3Ref.current?.start();

      // Eyebrow immediately
      gsap.to(eyebrow, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });

      // Cascade
      gsap.to(sub,        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out", delay: 0.9  });
      gsap.to(cta,        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 1.1  });
      gsap.to(stats,      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 1.25 });
      gsap.to(scrollHint, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", delay: 1.5  });
    });

    // Parallax — independent of loader timing
    const ctx = gsap.context(() => {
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

    return () => { ctx.revert(); };
  }, []);

  return (
    <section ref={sectionRef} className="relative hero-mesh grain overflow-hidden min-h-[100svh] flex items-center">
      <div className="absolute inset-0 z-0"><SafetyNetCanvas /></div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-forest-deep/94 via-forest-deep/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent pointer-events-none" />

      <div ref={contentRef} className="container-site relative z-10 py-28 md:py-36">
        <div className="max-w-[760px]">

          {/* opacity:0 inline — hidden before paint */}
          <div ref={eyebrowRef} className="flex items-center gap-3 mb-10" style={{ opacity: 0, transform: "translateY(18px)" }}>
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

          <p ref={subRef} className="text-ivory/55 text-[15px] md:text-[17px] leading-relaxed max-w-[460px] mb-10"
            style={{ opacity: 0, transform: "translateY(18px)" }}>
            Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds,
            Cloth Drying Systems and Safety Nets — manufactured in Pune,
            installed in your home.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 mb-16"
            style={{ opacity: 0, transform: "translateY(18px)" }}>
            <Link href="/book-site-visit"
              className="group inline-flex items-center gap-4 bg-brass text-charcoal text-[13px] font-bold px-7 py-4 uppercase tracking-[0.1em] hover:bg-brass-hover transition-colors duration-200">
              Book Free Site Visit
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/products"
              className="inline-flex items-center gap-2 border border-ivory/20 text-ivory/65 text-[13px] font-medium px-7 py-4 uppercase tracking-[0.1em] hover:border-ivory/40 hover:text-ivory transition-all duration-200">
              Explore Products
            </Link>
          </div>

          <div ref={statsRef} className="flex flex-wrap gap-10" style={{ opacity: 0, transform: "translateY(18px)" }}>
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

      <div ref={scrollHintRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ opacity: 0, transform: "translateY(18px)" }}>
        <span className="text-ivory/20 text-[9px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-ivory/20 to-transparent animate-float" />
      </div>
    </section>
  );
}
