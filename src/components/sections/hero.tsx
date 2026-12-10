"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { SafetyNetCanvas } from "@/components/three/safety-net-canvas";
import { setHeroStart, isLoaderDone } from "@/lib/loader-bridge";

const STATS = [
  { value: 8,   suffix: "+", label: "Years of\nexpertise"   },
  { value: 500, suffix: "+", label: "Homes\nprotected"      },
  { value: 12,  suffix: "+", label: "Product\nsolutions"    },
];

// Split a string into individual letter spans for GSAP targeting
function LetterSplit({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          data-letter
          className="inline-block"
          style={{ whiteSpace: ch === " " ? "pre" : undefined }}
        >
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref   = useRef<HTMLDivElement>(null);
  const line2Ref   = useRef<HTMLDivElement>(null);
  const subRef     = useRef<HTMLParagraphElement>(null);
  const btnsRef    = useRef<HTMLDivElement>(null);
  const statsRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line1Letters = line1Ref.current?.querySelectorAll<HTMLSpanElement>("[data-letter]");
    const line2Letters = line2Ref.current?.querySelectorAll<HTMLSpanElement>("[data-letter]");

    // Hide everything initially
    if (line1Letters) gsap.set(line1Letters, { yPercent: 110, opacity: 0 });
    if (line2Letters) gsap.set(line2Letters, { yPercent: 110, opacity: 0 });
    gsap.set([subRef.current, btnsRef.current, statsRef.current], { opacity: 0, y: 20 });

    const startHero = () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Line 1 — letters stagger up from below (clip reveal feel)
      if (line1Letters) {
        tl.to(line1Letters, {
          yPercent: 0, opacity: 1,
          duration: 0.9,
          stagger: { each: 0.028, from: "start" },
        });
      }

      // Line 2 — italic brass, slightly faster stagger
      if (line2Letters) {
        tl.to(line2Letters, {
          yPercent: 0, opacity: 1,
          duration: 0.85,
          stagger: { each: 0.022, from: "start" },
        }, "-=0.55");
      }

      // Sub, buttons, stats cascade
      tl.to(subRef.current,   { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .to(btnsRef.current,  { opacity: 1, y: 0, duration: 0.55 }, "-=0.35")
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.5  }, "-=0.25");

      // Count up stats
      STATS.forEach((s, i) => {
        const numEl = statsRef.current?.querySelector<HTMLSpanElement>(`[data-count="${i}"]`);
        if (!numEl) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: s.value,
          duration: 1.8,
          ease: "power2.out",
          delay: 1.1 + i * 0.12,
          onUpdate: () => { numEl.textContent = Math.round(obj.val) + s.suffix; },
        });
      });
    };

    if (isLoaderDone()) {
      const t = gsap.delayedCall(0.15, startHero);
      return () => { t.kill(); };
    }
    setHeroStart(startHero);
  }, []);

  // Magnetic hover on CTA buttons
  useEffect(() => {
    const container = btnsRef.current;
    if (!container) return;
    const buttons = Array.from(container.querySelectorAll<HTMLElement>("a"));
    const handlers: Array<{ el: HTMLElement; move: (e: MouseEvent) => void; leave: () => void }> = [];

    buttons.forEach((el) => {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width  / 2)) * 0.2;
        const dy = (e.clientY - (r.top  + r.height / 2)) * 0.2;
        gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: "power2.out" });
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      handlers.push({ el, move, leave });
    });

    return () => handlers.forEach(({ el, move, leave }) => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative hero-mesh grain overflow-hidden w-full flex flex-col"
      style={{ height: "calc(100svh - var(--header-h, 68px))" }}
    >
      <div className="absolute inset-0 z-0"><SafetyNetCanvas /></div>
      <div className="absolute inset-0 z-[1] bg-forest-deep/55 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/85 via-transparent to-forest-deep/20 pointer-events-none" />

      {/* Center content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 pb-4">

        {/* Headline — line 1 roman, line 2 italic brass */}
        <div className="mb-7 overflow-hidden">
          {/* Line 1 */}
          <div ref={line1Ref} className="overflow-hidden">
            <LetterSplit
              text="Your Home,"
              className="block font-display font-300 text-[clamp(3.2rem,8.5vw,7.5rem)] text-ivory tracking-[-0.03em] leading-[1.0]"
            />
          </div>
          {/* Line 2 */}
          <div ref={line2Ref} className="overflow-hidden">
            <LetterSplit
              text="Protected & Perfected."
              className="block font-display italic font-600 text-[clamp(3.2rem,8.5vw,7.5rem)] text-brass tracking-[-0.03em] leading-[1.0]"
            />
          </div>
        </div>

        {/* Sub */}
        <p ref={subRef} className="text-ivory/50 text-[14px] md:text-[16px] leading-relaxed max-w-[460px] mb-10">
          Premium safety and space-saving solutions — invisible grills, mosquito mesh,
          folding doors, blinds &amp; nets. Designed, manufactured and installed in Pune.
        </p>

        {/* CTAs */}
        <div ref={btnsRef} className="flex flex-wrap items-center justify-center gap-4">
          <TransitionLink
            href="/book-site-visit"
            className="group inline-flex items-center gap-3 bg-brass text-charcoal text-[11px] font-bold px-8 py-4 uppercase tracking-[0.14em] hover:bg-brass-hover transition-colors duration-200"
          >
            Book Free Site Visit
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </TransitionLink>
          <TransitionLink
            href="/products"
            className="inline-flex items-center gap-2 border border-ivory/25 text-ivory/60 text-[11px] font-medium px-8 py-4 uppercase tracking-[0.14em] hover:border-ivory/50 hover:text-ivory transition-all duration-200"
          >
            Explore Products
          </TransitionLink>
        </div>
      </div>

      {/* Stats strip */}
      <div ref={statsRef} className="relative z-10 border-t border-ivory/10">
        <div className="container-site">
          <div className="grid grid-cols-3 divide-x divide-ivory/10">
            {STATS.map((s, i) => (
              <div key={i} className="flex items-center gap-4 py-5 px-5 sm:px-8">
                <span
                  data-count={i}
                  className="font-display font-600 text-[2.2rem] sm:text-[2.6rem] text-brass leading-none tabular-nums shrink-0"
                >
                  0{s.suffix}
                </span>
                <span className="text-ivory/45 text-[12px] sm:text-[13px] font-medium leading-snug whitespace-pre-line">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
