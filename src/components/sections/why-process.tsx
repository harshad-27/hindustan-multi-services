"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".why-left", { opacity: 0, x: -50 }, {
        opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      });
      gsap.fromTo(".why-item", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".why-grid", start: "top 80%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-ivory overflow-hidden">
      <div className="container-site">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
          <div className="why-left opacity-0 lg:sticky lg:top-32">
            <p className="label-eyebrow mb-5">Why Us</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-6">
              Why homeowners<br />
              choose <em className="text-forest not-italic">us</em>
            </h2>
            <p className="text-muted text-[14px] leading-relaxed mb-8 max-w-[340px]">
              Since 2016, we've helped families across Pune make their homes safer and more beautiful — with products we manufacture ourselves.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-forest border border-forest/25 px-5 py-2.5 rounded-xl hover:bg-forest hover:text-ivory transition-all duration-300"
            >
              Our Story
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="why-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((r) => (
              <div
                key={r.num}
                className="why-item group bg-white rounded-2xl p-6 border border-border hover:border-forest/20 hover:shadow-md transition-all duration-300 opacity-0"
              >
                <span className="text-[11px] font-bold text-brass/70 tracking-widest mb-3 block">{r.num}</span>
                <h3 className="font-heading font-semibold text-charcoal text-[14px] mb-2 group-hover:text-forest transition-colors duration-200">
                  {r.title}
                </h3>
                <p className="text-muted text-[13px] leading-relaxed">{r.desc}</p>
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".process-head", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
      gsap.fromTo(".process-step", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".process-grid", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-forest relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brass/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-site relative z-10">
        <div className="process-head text-center mb-16 opacity-0">
          <p className="label-eyebrow text-brass/80 mb-4">How It Works</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] text-ivory leading-[1.05] tracking-[-0.025em]">
            From visit to<br />
            <em className="text-brass not-italic">installation</em>
          </h2>
        </div>

        <div className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <div key={step.num} className="process-step relative opacity-0">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-ivory/8 z-0" />
              )}
              <div className="relative z-10 bg-white/5 border border-white/8 rounded-2xl p-6 hover:bg-white/8 transition-colors duration-300 backdrop-blur-sm">
                <div className="w-12 h-12 bg-brass/15 rounded-xl flex items-center justify-center mb-5">
                  <span className="font-heading font-bold text-brass text-[13px]">{step.num}</span>
                </div>
                <h3 className="font-heading font-semibold text-ivory text-[14px] mb-2">{step.title}</h3>
                <p className="text-ivory/45 text-[13px] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
