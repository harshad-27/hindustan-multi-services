"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCT_CATEGORIES } from "@/constants/products";
import { SplitTextReveal, LineReveal } from "@/components/gsap/split-text";

// No registerPlugin — done once in SmoothScrollProvider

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

// Placeholder SVG patterns per category — geometric, not icons
const categoryVisuals: Record<string, React.ReactNode> = {
  "safety": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      <polygon points="100,20 180,60 180,140 100,180 20,140 20,60" />
      <polygon points="100,45 155,72 155,128 100,155 45,128 45,72" />
      <circle cx="100" cy="100" r="20" />
    </svg>
  ),
  "insect-protection": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 8 }).map((_, c) => (
          <rect key={`${r}-${c}`} x={10 + c * 24} y={10 + r * 24} width="18" height="18" />
        ))
      )}
    </svg>
  ),
  "doors-partitions": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="30" y="20" width="60" height="160" />
      <rect x="110" y="20" width="60" height="160" />
      <line x1="30" y1="100" x2="90" y2="100" />
      <line x1="110" y1="100" x2="170" y2="100" />
      <circle cx="95" cy="100" r="4" fill="currentColor" />
      <circle cx="105" cy="100" r="4" fill="currentColor" />
    </svg>
  ),
  "blinds": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1="20" y1={20 + i * 18} x2="180" y2={20 + i * 18} />
      ))}
      <line x1="100" y1="20" x2="100" y2="200" strokeDasharray="4 4" />
    </svg>
  ),
  "drying-systems": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      <line x1="20" y1="40" x2="180" y2="40" />
      <line x1="20" y1="80" x2="180" y2="80" />
      <line x1="20" y1="120" x2="180" y2="120" />
      {[40, 70, 100, 130, 160].map((x) => (
        <path key={x} d={`M${x},40 Q${x + 10},60 ${x},80 Q${x - 10},100 ${x},120`} />
      ))}
    </svg>
  ),
  "protection-nets": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`h${i}`} x1="10" y1={10 + i * 30} x2="190" y2={10 + i * 30} />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`v${i}`} x1={10 + i * 30} y1="10" x2={10 + i * 30} y2="190" />
      ))}
      {Array.from({ length: 7 }).map((_, i) =>
        Array.from({ length: 7 }).map((_, j) => (
          <circle key={`d${i}-${j}`} cx={10 + i * 30} cy={10 + j * 30} r="2.5" fill="currentColor" />
        ))
      )}
    </svg>
  ),
  "sports-nets": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="100" cy="100" r="70" />
      <circle cx="100" cy="100" r="45" />
      <circle cx="100" cy="100" r="20" />
      <line x1="30" y1="100" x2="170" y2="100" />
      <line x1="100" y1="30" x2="100" y2="170" />
    </svg>
  ),
  "construction-nets": (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20" fill="none" stroke="currentColor" strokeWidth="1">
      <polygon points="100,15 185,185 15,185" />
      <polygon points="100,50 160,170 40,170" />
      <polygon points="100,85 135,155 65,155" />
      <line x1="100" y1="15" x2="100" y2="185" />
    </svg>
  ),
};

const categoryDescriptions: Record<string, string> = {
  "safety": "High-tensile stainless steel invisible grills for balconies and windows.",
  "insect-protection": "Retractable pleated mesh screens — insect-free ventilation year-round.",
  "doors-partitions": "Crystal-clear folding partitions for balconies and open spaces.",
  "blinds": "Honeycomb and motorized screens for light control and privacy.",
  "drying-systems": "Ceiling-mounted manual and remote-controlled cloth drying systems.",
  "protection-nets": "Durable pigeon nets and safety nets for balconies and terraces.",
  "sports-nets": "Custom nets for cricket, football, badminton and more.",
  "construction-nets": "Construction-grade green safety nets for building sites.",
};

export function ProductCategoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const header = headerRef.current;
    if (!section || !track || !header) return;

    // Read the actual computed padding-left of container-site and apply to track
    const syncPadding = () => {
      const px = window.getComputedStyle(header).paddingLeft;
      track.style.paddingLeft = px;
      track.style.paddingRight = px;
    };
    syncPadding();
    window.addEventListener("resize", syncPadding);

    const ctx = gsap.context(() => {
      // How far to scroll horizontally
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      // Pin section and scrub horizontal
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.abs(getScrollAmount()) + window.innerHeight * 0.5}`,
        pin: true,
        anticipatePin: 1,
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(track, { x: getScrollAmount() * self.progress });
        },
        invalidateOnRefresh: true,
      });

      // Stagger reveal each panel as it enters viewport
      const panels = section.querySelectorAll<HTMLAnchorElement>("[data-cat-panel]");
      if (panels.length) {
        gsap.set(panels, { opacity: 0, y: 24 });
        gsap.to(panels, {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: section, start: "top 85%", once: true },
        });
      }

      return () => st.kill();
    }, section);

    // Drag to scroll
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      startX = e.pageX;
      startScroll = ScrollTrigger.getById("cat-scroll")?.scroll() ?? 0;
      track.style.cursor = "grabbing";
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const delta = (startX - e.pageX) * 2;
      window.scrollTo({ top: startScroll + delta });
    };
    const onMouseUp = () => {
      isDragging = false;
      track.style.cursor = "grab";
    };

    track.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", syncPadding);
      track.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return (
    <div ref={sectionRef} className="bg-ivory overflow-hidden" style={{ height: "100svh" }}>
      <div ref={headerRef} className="container-site pt-16 pb-8">
        <div>
          <LineReveal className="mb-3">
            <p className="label-eyebrow">What We Offer</p>
          </LineReveal>
          <SplitTextReveal
            text="Solutions for every space"
            as="h2"
            className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal leading-[1.05] tracking-[-0.025em]"
            onScroll={true}
            stagger={0.06}
          />
        </div>
      </div>

      {/* Horizontal track — padding via JS to exactly match container-site */}
      <div
        ref={trackRef}
        className="flex gap-px bg-border"
        style={{
          cursor: "grab",
          willChange: "transform",
          width: "max-content",
        }}
      >
        {PRODUCT_CATEGORIES.map((cat, i) => (
          <TransitionLink
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className="group flex-shrink-0 w-[320px] md:w-[380px] bg-white hover:bg-forest transition-colors duration-500 flex flex-col" data-cat-panel
            style={{ height: "calc(100svh - 160px)" }}
            draggable={false}
          >
            {/* Visual area */}
            <div className="flex-1 flex items-center justify-center text-forest group-hover:text-brass transition-colors duration-500 relative overflow-hidden p-8">
              <div className="w-full h-full max-w-[200px] max-h-[200px]">
                {categoryVisuals[cat.slug]}
              </div>
              {/* Hover overlay line */}
              <div className="absolute bottom-0 left-0 w-full h-px bg-border group-hover:bg-brass/30 transition-colors duration-500" />
            </div>

            {/* Content */}
            <div className="p-7 border-t border-border group-hover:border-brass/20 transition-colors duration-500">
              <div className="flex items-start justify-between mb-3">
                <span className="text-[10px] font-bold text-subtle group-hover:text-ivory/40 tracking-[0.18em] uppercase transition-colors duration-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <svg
                  className="w-4 h-4 text-subtle group-hover:text-brass -rotate-45 group-hover:rotate-0 transition-all duration-400"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-charcoal text-[17px] group-hover:text-ivory transition-colors duration-300 mb-2 leading-snug">
                {cat.label}
              </h3>
              <p className="text-muted text-[12px] leading-relaxed group-hover:text-ivory/50 transition-colors duration-300">
                {categoryDescriptions[cat.slug]}
              </p>
            </div>
          </TransitionLink>
        ))}
      </div>
    </div>
  );
}
