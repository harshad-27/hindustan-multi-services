"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/transitions/transition-link";
import { gsap } from "gsap";
import { siteConfig } from "@/config/site";
import { SplitTextReveal, LineReveal } from "@/components/gsap/split-text";

export function ServiceAreasSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gridRef.current?.querySelectorAll<HTMLAnchorElement>("[data-panel]");
      if (!panels?.length) return;

      gsap.set(headRef.current, { opacity: 0, y: 28 });
      gsap.set(panels, { opacity: 0, y: 24 });

      gsap.to(headRef.current, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      gsap.to(panels, {
        opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: gridRef.current, start: "top 84%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-site">
        <div ref={headRef} className="mb-14">
          <LineReveal className="mb-4">
            <p className="label-eyebrow">Where We Serve</p>
          </LineReveal>
          <SplitTextReveal
            text="Service Areas"
            as="h2"
            className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.05] tracking-[-0.025em]"
            stagger={0.1}
          />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {siteConfig.serviceAreas.map((area, i) => (
            <TransitionLink
              key={area}
              data-panel
              href={`/service-areas/${area.toLowerCase()}`}
              className="group bg-ivory hover:bg-forest transition-colors duration-500 p-10 flex flex-col justify-between min-h-[280px]"
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-bold text-subtle group-hover:text-ivory/40 tracking-widest transition-colors duration-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <svg
                  className="w-5 h-5 text-subtle group-hover:text-brass -rotate-45 group-hover:rotate-0 transition-all duration-400"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-bold text-[2.4rem] text-charcoal group-hover:text-ivory transition-colors duration-300 tracking-[-0.03em] leading-none mb-3">
                  {area}
                </h3>
                <p className="text-muted text-[13px] group-hover:text-ivory/55 transition-colors duration-300">
                  Full installation and support services available
                </p>
              </div>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "What is the site visit charge?", a: "We charge ₹500 for a site visit. This amount is fully adjusted in your final bill if you confirm the service with us." },
  { q: "Which areas do you serve?", a: "We currently serve Pune, PCMC (Pimpri-Chinchwad) and Lonavala. Contact us to confirm coverage for your specific locality." },
  { q: "How long does installation take?", a: "Most residential installations are completed within 1–2 days after measurement and manufacturing." },
  { q: "Do you provide a warranty?", a: "Warranty terms vary by product. Our team will confirm applicable warranty details during your site visit and quotation." },
  { q: "Can I get a quote without a site visit?", a: "We recommend a site visit for accurate measurement. However, you can contact us by phone or WhatsApp for a preliminary discussion." },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = listRef.current?.querySelectorAll<HTMLDivElement>("[data-faq]");
      if (!rows?.length) return;

      gsap.set(headRef.current, { opacity: 0, y: 28 });
      gsap.set(rows, { opacity: 0, y: 18 });

      gsap.to(headRef.current, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      gsap.to(rows, {
        opacity: 1, y: 0, duration: 0.5, ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: listRef.current, start: "top 84%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-ivory">
      <div className="container-site">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">

          <div ref={headRef} className="lg:sticky lg:top-32">
            <LineReveal className="mb-5">
              <p className="label-eyebrow">FAQs</p>
            </LineReveal>
            <SplitTextReveal
              text="Common questions"
              as="h2"
              className="font-display text-[clamp(2rem,4vw,3.2rem)] text-charcoal leading-[1.05] tracking-[-0.025em]"
              stagger={0.09}
            />
          </div>

          <div ref={listRef} className="border-t border-border">
            {faqs.map((faq, i) => (
              <div key={i} data-faq className="border-b border-border">
                <button
                  className="w-full flex items-start justify-between gap-6 py-6 text-left cursor-pointer group"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-heading font-semibold text-charcoal text-[15px] leading-snug group-hover:text-forest transition-colors duration-200">
                    {faq.q}
                  </span>
                  <span className={`text-[20px] font-light text-subtle shrink-0 mt-0.5 transition-transform duration-300 leading-none ${open === i ? "rotate-45 text-forest" : ""}`}>
                    +
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-350 ${open === i ? "max-h-48 pb-6" : "max-h-0"}`}>
                  <p className="text-muted text-[14px] leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
