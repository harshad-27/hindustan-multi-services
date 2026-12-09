"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

const values = [
  { num: "01", title: "Quality", desc: "Premium materials and strict quality standards at our Pune manufacturing facility." },
  { num: "02", title: "Safety", desc: "Every product is designed with safety as the primary consideration — for your family and your home." },
  { num: "03", title: "Service", desc: "From site visit to installation and after-sales support, we are with you at every step." },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero
      gsap.fromTo(".about-hero-text", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.3,
      });

      // Story
      gsap.fromTo(".story-left", { opacity: 0, x: -40 }, {
        opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: storyRef.current, start: "top 78%", once: true },
      });
      gsap.fromTo(".story-right", { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: storyRef.current, start: "top 78%", once: true },
      });

      // Values
      gsap.fromTo(".value-card", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1,
        scrollTrigger: { trigger: valuesRef.current, start: "top 80%", once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="bg-forest relative overflow-hidden py-24 md:py-32">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "36px 36px" }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brass/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container-site relative z-10">
          <nav className="about-hero-text flex items-center gap-2 text-ivory/40 text-[12px] font-medium mb-8 opacity-0">
            <Link href="/" className="hover:text-ivory/70 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory/70">About Us</span>
          </nav>
          <p className="about-hero-text label-eyebrow text-brass/80 mb-5 opacity-0">Our Story</p>
          <h1 className="about-hero-text font-display text-[clamp(2.8rem,7vw,5.5rem)] text-ivory leading-[0.95] tracking-[-0.03em] mb-6 opacity-0">
            Built on Quality,<br />
            <em className="text-brass not-italic">Safety &amp; Service</em>
          </h1>
          <p className="about-hero-text text-ivory/55 text-[15px] md:text-[17px] leading-relaxed max-w-[500px] opacity-0">
            Manufacturing premium home safety solutions in Pune since 2016.
          </p>
        </div>
      </section>

      {/* Story */}
      <section ref={storyRef} className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="story-left opacity-0">
              <p className="label-eyebrow mb-5">Who We Are</p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-6">
                Pune's trusted home<br />safety specialists
              </h2>
              <div className="space-y-4 text-muted text-[14px] leading-relaxed">
                <p>
                  Hindustan Multi Services was established in 2016 with a clear mission: to provide modern, high-quality safety and space-saving solutions for homes and commercial spaces across Pune.
                </p>
                <p>
                  Operating from our manufacturing facility in Dhayari, Pune, we design and fabricate every product in-house — ensuring quality control at every step, from raw material to final installation.
                </p>
                <p>
                  Today, we serve customers across Pune, PCMC and Lonavala, offering Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds, Cloth Drying Systems and Safety Nets.
                </p>
              </div>
            </div>
            <div className="story-right opacity-0">
              <div className="bg-forest rounded-3xl p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-brass/8 rounded-full -translate-y-16 translate-x-16" />
                <div className="relative z-10">
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { value: "2016", label: "Established" },
                      { value: "8+", label: "Years Experience" },
                      { value: "500+", label: "Homes Secured" },
                      { value: "3", label: "Service Cities" },
                    ].map((s) => (
                      <div key={s.label} className="bg-white/6 rounded-2xl p-5 border border-white/8">
                        <span className="font-display font-bold text-[2rem] text-brass leading-none block mb-1">{s.value}</span>
                        <span className="text-ivory/50 text-[11px] font-semibold tracking-wide uppercase">{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="section-padding bg-white">
        <div className="container-site">
          <p className="label-eyebrow mb-5">Our Values</p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-12">
            What drives us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map((v) => (
              <div key={v.num} className="value-card bg-ivory rounded-2xl p-8 border border-border hover:border-forest/20 hover:shadow-md transition-all duration-300 opacity-0">
                <span className="text-[11px] font-bold text-brass/70 tracking-widest mb-4 block">{v.num}</span>
                <h3 className="font-display font-bold text-[1.6rem] text-charcoal tracking-[-0.02em] mb-3">{v.title}</h3>
                <p className="text-muted text-[13px] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-forest relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="container-site relative z-10 text-center">
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] text-ivory leading-[1.05] tracking-[-0.025em] mb-5">
            Ready to work with us?
          </h2>
          <p className="text-ivory/50 text-[14px] mb-8 max-w-[400px] mx-auto">
            Book a site visit and let our experts recommend the right solution for your home.
          </p>
          <Link
            href="/book-site-visit"
            className="inline-flex items-center gap-3 bg-brass text-charcoal text-[14px] font-bold px-7 py-4 rounded-2xl hover:bg-brass-hover transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brass/20"
          >
            Book Site Visit — ₹500
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
