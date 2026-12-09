"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".cta-content", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-forest-deep relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brass/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-forest-mid/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container-site relative z-10">
        <div className="cta-content max-w-[640px] mx-auto text-center opacity-0">
          <p className="label-eyebrow text-brass/80 mb-6">Get Started Today</p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] text-ivory leading-[1.0] tracking-[-0.03em] mb-6 text-balance">
            Ready to transform<br />
            <em className="text-brass not-italic">your home?</em>
          </h2>
          <p className="text-ivory/50 text-[15px] leading-relaxed mb-10 max-w-[440px] mx-auto">
            Book a site visit for just ₹500 — adjusted in your final bill. Our expert visits, measures and recommends the perfect solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-site-visit"
              className="group inline-flex items-center justify-center gap-3 bg-brass text-charcoal text-[14px] font-bold px-8 py-4 rounded-2xl hover:bg-brass-hover transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brass/20"
            >
              Book Site Visit — ₹500
              <span className="w-5 h-5 bg-charcoal/10 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform duration-200">
                <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 border border-ivory/15 text-ivory/70 text-[14px] font-medium px-8 py-4 rounded-2xl hover:border-ivory/30 hover:text-ivory hover:bg-ivory/5 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0 5.318 2.368 10.088 6.135 13.355l.007.006a18.75 18.75 0 0013.355 6.135c.338 0 .67-.014.998-.04a.75.75 0 00.69-.75v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 00-.75.75v.75a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75v-.75a.75.75 0 00-.75-.75H9a.75.75 0 00-.75.75v.75a.75.75 0 01-.75.75H6a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75H.75a.75.75 0 00-.75.75v4.5c0 .414.336.75.75.75h.75" />
              </svg>
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
