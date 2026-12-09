"use client";

import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { SplitTextReveal, LineReveal } from "@/components/gsap/split-text";

const reasons = [
  { num: "01", title: "In-House Manufacturing", desc: "We fabricate every product at our Dhayari, Pune facility — full quality control from raw material to installation." },
  { num: "02", title: "Expert Installation", desc: "Trained teams with years of on-site experience. Clean, precise, on-time." },
  { num: "03", title: "Premium Materials", desc: "High-tensile SS cables, UV-resistant fabrics, durable hardware. Built to outlast." },
  { num: "04", title: "Transparent Pricing", desc: "₹500 site visit fee, fully adjusted in your final bill. No hidden charges, ever." },
  { num: "05", title: "After-Sales Support", desc: "Phone or WhatsApp — we're reachable long after installation." },
  { num: "06", title: "Custom Solutions", desc: "Every home is measured, designed and installed to exact specifications." },
];

export function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = listRef.current?.querySelectorAll<HTMLDivElement>("[data-row]");
      if (!rows?.length) return;

      gsap.set(leftRef.current, { opacity: 0, x: -32 });
      gsap.set(rows, { opacity: 0, x: 16 });

      gsap.to(leftRef.current, {
        opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });

      gsap.to(rows, {
        opacity: 1, x: 0, duration: 0.55, ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: listRef.current, start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-ivory overflow-hidden">
      <div className="container-site">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 items-start">

          <div ref={leftRef} className="lg:sticky lg:top-32">
            <LineReveal className="mb-5">
              <p className="label-eyebrow">Why Us</p>
            </LineReveal>
            <SplitTextReveal
              text="Why homeowners choose us"
              as="h2"
              className="font-display text-[clamp(2rem,4vw,3.2rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-6"
              stagger={0.07}
            />
            <p className="text-muted text-[14px] leading-relaxed mb-8 max-w-[320px]">
              Since 2016, we've helped families across Pune make their homes safer and more beautiful — with products we manufacture ourselves.
            </p>
            <TransitionLink
              href="/about"
              className="inline-flex items-center gap-2 text-[12px] font-bold text-forest uppercase tracking-[0.12em] hover:opacity-60 transition-opacity duration-200"
            >
              Our Story
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </TransitionLink>
          </div>

          <div ref={listRef} className="border-t border-border">
            {reasons.map((r) => (
              <div
                key={r.num}
                data-row
                className="group flex gap-6 py-6 border-b border-border hover:pl-2 transition-all duration-300"
              >
                <span className="text-[11px] font-bold text-subtle tracking-widest pt-0.5 shrink-0 w-6">{r.num}</span>
                <div>
                  <h3 className="font-heading font-semibold text-charcoal text-[15px] mb-1.5 group-hover:text-forest transition-colors duration-200">
                    {r.title}
                  </h3>
                  <p className="text-muted text-[13px] leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { num: "01", title: "Book a Site Visit", desc: "Schedule a ₹500 site visit. Our expert comes to your home, understands your space and requirements." },
  { num: "02", title: "Measurement & Consultation", desc: "We measure precisely and recommend the best product and material for your specific needs." },
  { num: "03", title: "Custom Quotation", desc: "Receive a detailed, transparent quote. The ₹500 visit fee is fully adjusted in your final bill." },
  { num: "04", title: "Manufacturing & Installation", desc: "We fabricate at our Pune facility and install with precision. Clean site, on-time delivery." },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const stepEls = gridRef.current?.querySelectorAll<HTMLDivElement>("[data-step]");
      if (!stepEls?.length) return;

      gsap.set(headRef.current, { opacity: 0, y: 28 });
      gsap.set(stepEls, { opacity: 0, y: 36 });

      gsap.to(headRef.current, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      gsap.to(stepEls, {
        opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: gridRef.current, start: "top 84%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-forest relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="container-site relative z-10">
        <div ref={headRef} className="mb-10">
          <LineReveal className="mb-4">
            <p className="label-eyebrow text-brass/80">How It Works</p>
          </LineReveal>
          <SplitTextReveal
            text="From visit to installation"
            as="h2"
            className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-ivory leading-[1.05] tracking-[-0.025em]"
            stagger={0.07}
          />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-ivory/10">
          {steps.map((step) => (
            <div
              key={step.num}
              data-step
              className="group pt-8 pb-6 lg:px-8 first:pl-0 border-b lg:border-b-0 lg:border-r border-ivory/10 last:border-r-0 last:border-b-0 last:pr-0"
            >
              <span className="text-[11px] font-bold text-brass/60 tracking-widest block mb-6">{step.num}</span>
              <h3 className="font-heading font-semibold text-ivory text-[15px] mb-3 leading-snug">{step.title}</h3>
              <p className="text-ivory/40 text-[13px] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
