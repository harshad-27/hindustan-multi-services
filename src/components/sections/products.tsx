"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";

gsap.registerPlugin(ScrollTrigger);

const productAccents: Record<string, string> = {
  "invisible-grill": "bg-gradient-to-br from-forest/8 to-forest/16",
  "pleated-mosquito-mesh": "bg-gradient-to-br from-brass/6 to-brass/12",
  "crystal-folding-door": "bg-gradient-to-br from-forest/6 to-forest-mist",
  "honeycomb-blinds": "bg-gradient-to-br from-brass/8 to-ivory-sand",
  "motorized-screen": "bg-gradient-to-br from-forest/8 to-forest/14",
  "cloth-drying-system-manual": "bg-gradient-to-br from-brass/6 to-brass/10",
};

export function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = PRODUCTS.slice(0, 6);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".prod-header", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.fromTo(".prod-card", { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".prod-grid", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-site">
        <div className="prod-header flex items-end justify-between mb-14 opacity-0">
          <div>
            <p className="label-eyebrow mb-4">Our Products</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.05] tracking-[-0.025em]">
              Built to last,<br />
              <em className="text-forest not-italic">made in Pune</em>
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 text-[13px] font-semibold text-forest border border-forest/25 px-5 py-2.5 rounded-xl hover:bg-forest hover:text-ivory transition-all duration-300"
          >
            All Products
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="prod-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((product) => {
            const catLabel = PRODUCT_CATEGORIES.find((c) => c.slug === product.category)?.label;
            const accent = productAccents[product.slug] ?? "bg-gradient-to-br from-forest/6 to-forest/12";
            return (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="prod-card group block rounded-2xl overflow-hidden border border-border hover:border-forest/20 hover:shadow-xl hover:shadow-forest/8 transition-all duration-400 hover:-translate-y-1 opacity-0"
              >
                {/* Image area */}
                <div className={`aspect-[16/10] ${accent} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-forest/5" />
                  <div className="w-16 h-16 rounded-2xl bg-white/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <svg className="w-8 h-8 text-forest/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  {/* Category badge */}
                  <span className="absolute top-3 left-3 text-[10px] font-semibold text-forest/70 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {catLabel}
                  </span>
                </div>

                <div className="p-5 bg-ivory">
                  <h3 className="font-heading font-semibold text-charcoal text-[15px] group-hover:text-forest transition-colors duration-200 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-muted text-[13px] leading-relaxed mb-4">{product.shortDesc}</p>
                  <span className="text-forest text-[13px] font-semibold flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
                    View details
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/products" className="inline-flex items-center gap-2 text-[14px] font-semibold text-forest border border-forest/25 px-6 py-3 rounded-xl hover:bg-forest hover:text-ivory transition-all duration-300">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
