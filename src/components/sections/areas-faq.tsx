"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function ServiceAreasSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".area-head", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.fromTo(".area-card", { opacity: 0, y: 50, scale: 0.96 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".area-grid", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-site">
        <div className="area-head mb-14 opacity-0">
          <p className="label-eyebrow mb-4">Where We Serve</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.05] tracking-[-0.025em]">
            Service Areas
          </h2>
        </div>

        <div className="area-grid grid grid-cols-1 md:grid-cols-3 gap-5">
          {siteConfig.serviceAreas.map((area, i) => (
            <Link
              key={area}
              href={`/service-areas/${area.toLowerCase()}`}
              className="area-card group relative bg-ivory rounded-2xl p-8 border border-border hover:border-forest/20 hover:shadow-xl hover:shadow-forest/8 transition-all duration-400 hover:-translate-y-1 overflow-hidden opacity-0"
            >
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-forest/4 rounded-full group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-forest/8 rounded-xl flex items-center justify-center mb-6 group-hover:bg-forest/15 transition-colors duration-300">
                  <svg className="w-6 h-6 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <span className="text-[11px] font-bold text-brass/70 tracking-widest mb-2 block">0{i + 1}</span>
                <h3 className="font-display font-bold text-[1.8rem] text-charcoal group-hover:text-forest transition-colors duration-200 mb-2 tracking-[-0.02em]">
                  {area}
                </h3>
                <p className="text-muted text-[13px] mb-5">Full installation and support services available</p>
                <span className="text-forest text-[13px] font-semibold flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
                  Learn more
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".faq-head", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.fromTo(".faq-item", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".faq-list", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-ivory">
      <div className="container-site">
        <div className="max-w-[720px] mx-auto">
          <div className="faq-head text-center mb-14 opacity-0">
            <p className="label-eyebrow mb-4">FAQs</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-charcoal leading-[1.05] tracking-[-0.025em]">
              Common questions
            </h2>
          </div>

          <div className="faq-list flex flex-col gap-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="faq-item bg-white rounded-2xl border border-border overflow-hidden opacity-0 transition-shadow duration-200 hover:shadow-sm"
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-heading font-semibold text-charcoal text-[14px] pr-4">{faq.q}</span>
                  <span className={`w-6 h-6 rounded-full border border-border flex items-center justify-center shrink-0 transition-all duration-300 ${open === i ? "bg-forest border-forest rotate-45" : ""}`}>
                    <svg className={`w-3 h-3 transition-colors duration-200 ${open === i ? "text-ivory" : "text-muted"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-40" : "max-h-0"}`}>
                  <p className="px-6 pb-5 text-muted text-[13px] leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
