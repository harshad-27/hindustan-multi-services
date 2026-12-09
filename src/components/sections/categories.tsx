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

const categoryIcons: Record<string, string> = {
  "safety": "◈",
  "insect-protection": "◎",
  "doors-partitions": "▣",
  "blinds": "▤",
  "drying-systems": "◉",
  "protection-nets": "⬡",
  "sports-nets": "◆",
  "construction-nets": "▲",
};

export function TrustMarquee() {
  return (
    <div className="bg-forest border-y border-forest-mid overflow-hidden py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...trustItems, ...trustItems].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 text-[12px] font-semibold text-ivory/50 uppercase tracking-[0.15em]">
            {item}
            <span className="text-brass text-[8px]">✦</span>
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
      gsap.fromTo(".cat-eyebrow", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.fromTo(".cat-heading", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.fromTo(".cat-card", { opacity: 0, y: 50, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: ".cat-grid", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-ivory">
      <div className="container-site">
        <div className="mb-14">
          <p className="cat-eyebrow label-eyebrow mb-4 opacity-0">What We Offer</p>
          <div className="flex items-end justify-between gap-6">
            <h2 className="cat-heading font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.05] tracking-[-0.025em] max-w-[480px] opacity-0">
              Solutions for<br />
              <em className="text-forest not-italic">every space</em>
            </h2>
            <p className="hidden md:block text-muted text-[14px] leading-relaxed max-w-[280px] text-right">
              From balcony safety to insect protection — premium solutions tailored to your home.
            </p>
          </div>
        </div>

        <div className="cat-grid grid grid-cols-2 md:grid-cols-4 gap-3">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="cat-card group relative bg-white rounded-2xl p-6 border border-border hover:border-forest/20 transition-all duration-400 hover:shadow-lg hover:shadow-forest/6 hover:-translate-y-1 opacity-0 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-forest/3 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
              <span className="text-[1.6rem] mb-4 block text-forest/40 group-hover:text-forest/70 transition-colors duration-300">
                {categoryIcons[cat.slug] ?? "◈"}
              </span>
              <h3 className="font-heading font-semibold text-charcoal text-[13px] leading-snug group-hover:text-forest transition-colors duration-200 mb-2">
                {cat.label}
              </h3>
              <span className="text-muted text-[11px] font-medium flex items-center gap-1 group-hover:text-forest/70 transition-colors duration-200">
                View
                <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
