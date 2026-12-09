"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";
import { SplitTextReveal, LineReveal } from "@/components/gsap/split-text";

export function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const featured = PRODUCTS.slice(0, 6);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll<HTMLAnchorElement>("[data-item]");
      if (!items?.length) return;

      gsap.set(headerRef.current, { opacity: 0, y: 28 });
      gsap.set(items, { opacity: 0, y: 36 });

      gsap.to(headerRef.current, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.to(items, {
        opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: gridRef.current, start: "top 84%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-site">
        <div ref={headerRef} className="flex items-end justify-between mb-14">
          <div>
            <LineReveal className="mb-4">
              <p className="label-eyebrow">Our Products</p>
            </LineReveal>
            <SplitTextReveal
              text="Built to last, made in Pune"
              as="h2"
              className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.05] tracking-[-0.025em]"
              stagger={0.07}
            />
          </div>
          <TransitionLink
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 text-[12px] font-bold text-forest uppercase tracking-[0.12em] hover:opacity-60 transition-opacity duration-200"
          >
            All Products
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </TransitionLink>
        </div>

        {/* 2-col grid — left: large feature, right: stacked list */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
          {featured.map((product, i) => {
            const catLabel = PRODUCT_CATEGORIES.find((c) => c.slug === product.category)?.label;
            const isLarge = i === 0;
            return (
              <TransitionLink
                key={product.slug}
                data-item
                href={`/products/${product.slug}`}
                className={`group bg-ivory hover:bg-white transition-colors duration-300 ${isLarge ? "lg:row-span-2" : ""}`}
              >
                {isLarge ? (
                  /* Large feature card — image top, content bottom */
                  <div className="flex flex-col h-full">
                    <div className="aspect-[4/3] bg-forest/6 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-forest/8 to-forest/20" />
                      <svg className="w-16 h-16 text-forest/20 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-bold text-brass uppercase tracking-[0.15em]">{catLabel}</span>
                        <span className="text-[11px] font-bold text-subtle tracking-widest">01</span>
                      </div>
                      <h3 className="font-heading font-bold text-charcoal text-[20px] group-hover:text-forest transition-colors duration-200 mb-3 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-muted text-[13px] leading-relaxed flex-1">{product.shortDesc}</p>
                      <div className="mt-6 flex items-center gap-2 text-forest text-[12px] font-bold uppercase tracking-[0.12em] group-hover:gap-3 transition-all duration-200">
                        View details
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Compact row */
                  <div className="flex items-center gap-5 p-6 h-full">
                    <span className="text-[11px] font-bold text-subtle tracking-widest shrink-0 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-brass uppercase tracking-[0.12em] block mb-1">{catLabel}</span>
                      <h3 className="font-heading font-semibold text-charcoal text-[14px] group-hover:text-forest transition-colors duration-200 leading-snug truncate">
                        {product.name}
                      </h3>
                    </div>
                    <svg
                      className="w-4 h-4 text-subtle group-hover:text-forest group-hover:translate-x-1 transition-all duration-200 shrink-0"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </TransitionLink>
            );
          })}
        </div>

        <div className="mt-6 sm:hidden">
          <TransitionLink href="/products" className="text-[12px] font-bold text-forest uppercase tracking-[0.12em] inline-flex items-center gap-2 hover:opacity-60 transition-opacity">
            View All Products
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
