"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCT_CATEGORIES } from "@/constants/products";

gsap.registerPlugin(ScrollTrigger);

const trustItems = [
  "In-House Manufacturing",
  "Dhayari, Pune",
  "Since 2016",
  "Invisible Grills",
  "Safety Nets",
  "Mosquito Mesh",
  "Crystal Folding Doors",
  "Cloth Drying Systems",
  "Pune · PCMC · Lonavala",
];

export function TrustMarquee() {
  return (
    <div className="bg-forest border-y border-forest-mid overflow-hidden py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...trustItems, ...trustItems].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 text-[11px] font-semibold text-ivory/40 uppercase tracking-[0.18em]">
            {item}
            <span className="w-1 h-1 bg-brass/60 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProductCategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".cat-header", { opacity: 0, y: 32 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.fromTo(".cat-row", { opacity: 0, x: -20 }, {
        opacity: 1, x: 0, duration: 0.5, ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: ".cat-list", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-ivory">
      <div className="container-site">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          {/* Left — heading */}
          <div className="cat-header opacity-0 lg:sticky lg:top-32">
            <p className="label-eyebrow mb-5">What We Offer</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-6">
              Solutions for<br />
              <em className="text-forest not-italic">every space</em>
            </h2>
            <p className="text-muted text-[14px] leading-relaxed max-w-[300px]">
              From balcony safety to insect protection — premium solutions manufactured in Pune.
            </p>
          </div>

          {/* Right — list, not cards */}
          <div className="cat-list border-t border-border">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="cat-row group flex items-center justify-between py-5 border-b border-border hover:pl-3 transition-all duration-300 opacity-0"
              >
                <div className="flex items-center gap-5">
                  <span className="text-[11px] font-bold text-subtle tracking-widest w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading font-semibold text-charcoal text-[15px] group-hover:text-forest transition-colors duration-200">
                    {cat.label}
                  </span>
                </div>
                <svg
                  className="w-4 h-4 text-subtle group-hover:text-forest group-hover:translate-x-1 transition-all duration-200 shrink-0"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
