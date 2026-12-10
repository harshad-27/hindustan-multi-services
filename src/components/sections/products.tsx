"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";
import { LineReveal } from "@/components/gsap/split-text";

const featured = PRODUCTS.slice(0, 6);

export function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = listRef.current?.querySelectorAll<HTMLElement>("[data-row]");
      if (!rows?.length) return;

      // Header fade up
      gsap.from(headRef.current, {
        opacity: 0, y: 32, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      // Rows — clip-path wipe from left, staggered
      gsap.set(rows, { clipPath: "inset(0 100% 0 0)", opacity: 1 });
      gsap.to(rows, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: listRef.current, start: "top 82%", once: true },
      });

      // Init bg sweep state
      const bgs = listRef.current?.querySelectorAll<HTMLElement>("[data-bg]");
      if (bgs?.length) gsap.set(bgs, { scaleX: 0, transformOrigin: "left center" });

      // Hover — expand number + slide name + bg sweep
      rows.forEach((row) => {
        const num   = row.querySelector<HTMLElement>("[data-num]");
        const name  = row.querySelector<HTMLElement>("[data-name]");
        const arrow = row.querySelector<HTMLElement>("[data-arrow]");
        const line  = row.querySelector<HTMLElement>("[data-line]");
        const bg    = row.querySelector<HTMLElement>("[data-bg]");

        const enter = () => {
          gsap.to(bg,    { scaleX: 1, duration: 0.45, ease: "power3.out" });
          gsap.to(num,   { x: 8, color: "#f59e0b", duration: 0.3, ease: "power2.out" });
          gsap.to(name,  { x: 12, duration: 0.35, ease: "power2.out" });
          gsap.to(arrow, { x: 6, opacity: 1, duration: 0.3, ease: "power2.out" });
          gsap.to(line,  { scaleX: 1, duration: 0.4, ease: "power3.out" });
        };
        const leave = () => {
          gsap.to(bg,    { scaleX: 0, duration: 0.35, ease: "power2.in" });
          gsap.to(num,   { x: 0, color: "", duration: 0.3, ease: "power2.out" });
          gsap.to(name,  { x: 0, duration: 0.35, ease: "power2.out" });
          gsap.to(arrow, { x: 0, opacity: 0.4, duration: 0.3, ease: "power2.out" });
          gsap.to(line,  { scaleX: 0, duration: 0.3, ease: "power2.in" });
        };

        row.addEventListener("mouseenter", enter);
        row.addEventListener("mouseleave", leave);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-ivory">

      {/* Header */}
      <div ref={headRef} className="container-site pt-16 pb-10 flex items-end justify-between border-b border-border">
        <div>
          <LineReveal className="mb-3">
            <p className="label-eyebrow">Our Products</p>
          </LineReveal>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.0] tracking-[-0.03em]">
            Built to last,<br />
            <span className="italic text-forest">made in Pune</span>
          </h2>
        </div>
        <TransitionLink
          href="/products"
          className="hidden sm:inline-flex items-center gap-2 text-[11px] font-bold text-forest uppercase tracking-[0.14em] hover:opacity-50 transition-opacity duration-200 mb-1"
        >
          All Products
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </TransitionLink>
      </div>

      {/* Product list */}
      <div ref={listRef} className="container-site">
        {featured.map((product, i) => {
          const catLabel = PRODUCT_CATEGORIES.find(c => c.slug === product.category)?.label ?? "";
          return (
            <TransitionLink
              key={product.slug}
              href={`/products/${product.slug}`}
              data-row
              className="group relative flex items-center gap-6 py-6 border-b border-border overflow-hidden cursor-pointer"
            >
              {/* Bg sweep on hover */}
              <div
                data-bg
                className="absolute inset-0 bg-forest-mist pointer-events-none"
              />

              {/* Hover underline */}
              <div
                data-line
                className="absolute bottom-0 left-0 h-px bg-forest origin-left"
                style={{ width: "100%", transform: "scaleX(0)" }}
              />

              {/* Number */}
              <span
                data-num
                className="text-[11px] font-bold text-subtle tracking-[0.2em] shrink-0 w-8 tabular-nums"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Category tag */}
              <span className="hidden sm:block text-[10px] font-bold text-brass/70 uppercase tracking-[0.16em] shrink-0 w-40">
                {catLabel}
              </span>

              {/* Name */}
              <h3
                data-name
                className="flex-1 font-heading font-bold text-charcoal text-[17px] md:text-[20px] leading-snug group-hover:text-forest transition-colors duration-300"
              >
                {product.name}
              </h3>

              {/* Short desc — hidden on mobile */}
              <p className="hidden lg:block text-muted text-[13px] leading-relaxed max-w-[280px] shrink-0">
                {product.shortDesc}
              </p>

              {/* Arrow */}
              <svg
                data-arrow
                className="w-4 h-4 text-forest shrink-0"
                style={{ opacity: 0.4 }}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </TransitionLink>
          );
        })}
      </div>

      {/* Mobile CTA */}
      <div className="container-site pt-6 pb-16 sm:hidden">
        <TransitionLink href="/products" className="text-[12px] font-bold text-forest uppercase tracking-[0.12em] inline-flex items-center gap-2 hover:opacity-60 transition-opacity">
          View All Products
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </TransitionLink>
      </div>
    </section>
  );
}
