"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { siteConfig } from "@/config/site";
import { SplitTextReveal, LineReveal } from "@/components/gsap/split-text";

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([leftRef.current, rightRef.current], { opacity: 0, y: 32 });
      gsap.to(leftRef.current, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
      gsap.to(rightRef.current, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });

      // Button fill-sweep on hover
      const btns = rightRef.current?.querySelectorAll<HTMLElement>("a");
      btns?.forEach((btn) => {
        const fill = btn.querySelector<HTMLElement>("[data-fill]");
        if (!fill) return;
        gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });
        btn.addEventListener("mouseenter", () =>
          gsap.to(fill, { scaleX: 1, duration: 0.35, ease: "power3.out" })
        );
        btn.addEventListener("mouseleave", () =>
          gsap.to(fill, { scaleX: 0, duration: 0.28, ease: "power2.in" })
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-forest-deep relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-2 gap-0 border-t border-ivory/8">

          {/* Left — text */}
          <div ref={leftRef} className="py-14 lg:py-20 lg:pr-16 border-b lg:border-b-0 lg:border-r border-ivory/8">
            <LineReveal className="mb-6">
              <p className="label-eyebrow text-brass/70">Get Started Today</p>
            </LineReveal>
            <SplitTextReveal
              text="Ready to transform your home?"
              as="h2"
              className="font-display text-[clamp(2.2rem,5vw,4rem)] text-ivory leading-[1.0] tracking-[-0.03em] mb-5"
              stagger={0.07}
            />
            <p className="text-ivory/45 text-[14px] leading-relaxed max-w-[380px]">
              Book a site visit for just ₹500 — adjusted in your final bill. Our expert visits, measures and recommends the perfect solution.
            </p>
          </div>

          {/* Right — actions */}
          <div ref={rightRef} className="py-14 lg:py-20 lg:pl-16 flex flex-col justify-center gap-5">
            <TransitionLink
              href="/book-site-visit"
              className="group relative flex items-center justify-between bg-brass text-charcoal px-7 py-5 hover:bg-brass-hover transition-colors duration-200 overflow-hidden"
            >
              <div data-fill className="absolute inset-0 bg-brass-hover pointer-events-none" />
              <span className="relative font-heading font-bold text-[15px]">Book Site Visit — ₹500</span>
              <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </TransitionLink>
            <a
              href={`tel:${siteConfig.phone}`}
              className="group relative flex items-center justify-between border border-ivory/15 text-ivory/60 px-7 py-5 hover:border-ivory/30 hover:text-ivory transition-all duration-200 overflow-hidden"
            >
              <div data-fill className="absolute inset-0 bg-ivory/5 pointer-events-none" />
              <span className="relative font-heading font-medium text-[15px]">{siteConfig.phoneDisplay}</span>
              <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="group relative flex items-center justify-between border border-ivory/15 text-ivory/60 px-7 py-5 hover:border-ivory/30 hover:text-ivory transition-all duration-200 overflow-hidden"
            >
              <div data-fill className="absolute inset-0 bg-ivory/5 pointer-events-none" />
              <span className="relative font-heading font-medium text-[15px]">WhatsApp Us</span>
              <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
