"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink } from "@/components/transitions/transition-link";
import { usePageEnter } from "@/hooks/use-page-enter";
import { siteConfig } from "@/config/site";

const values = [
  { num: "01", title: "Quality",  desc: "Premium materials and strict quality standards at our Pune manufacturing facility." },
  { num: "02", title: "Safety",   desc: "Every product is designed with safety as the primary consideration — for your family and your home." },
  { num: "03", title: "Service",  desc: "From site visit to installation and after-sales support, we are with you at every step." },
];

export default function AboutPage() {
  const heroRef   = usePageEnter(); // handles hero enter animation
  const storyRef  = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Story section
      const storyLeft  = storyRef.current?.querySelector<HTMLElement>("[data-story-left]");
      const storyRight = storyRef.current?.querySelector<HTMLElement>("[data-story-right]");
      if (storyLeft && storyRight) {
        gsap.set([storyLeft, storyRight], { opacity: 0 });
        gsap.to(storyLeft,  { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: storyRef.current, start: "top 78%", once: true } });
        gsap.to(storyRight, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", delay: 0.1, scrollTrigger: { trigger: storyRef.current, start: "top 78%", once: true } });
        gsap.set(storyLeft,  { x: -32 });
        gsap.set(storyRight, { x: 32 });
      }

      // Values
      const valueCards = valuesRef.current?.querySelectorAll<HTMLElement>("[data-value]");
      if (valueCards?.length) {
        gsap.set(valueCards, { opacity: 0, y: 32 });
        gsap.to(valueCards, {
          opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: valuesRef.current, start: "top 80%", once: true },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="bg-forest relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="container-site relative z-10">
          <nav className="flex items-center gap-2 text-ivory/40 text-[12px] font-medium mb-8" data-enter>
            <TransitionLink href="/" className="hover:text-ivory/70 transition-colors">Home</TransitionLink>
            <span>/</span>
            <span className="text-ivory/70">About Us</span>
          </nav>
          <p className="label-eyebrow text-brass/80 mb-5" data-enter>Our Story</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] text-ivory leading-[0.95] tracking-[-0.03em] mb-6" data-enter>
            Built on Quality,<br />
            <em className="text-brass not-italic">Safety &amp; Service</em>
          </h1>
          <p className="text-ivory/55 text-[15px] md:text-[17px] leading-relaxed max-w-[500px]" data-enter>
            Manufacturing premium home safety solutions in Pune since 2016.
          </p>
        </div>
      </section>

      {/* Story */}
      <section ref={storyRef} className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div data-story-left>
              <p className="label-eyebrow mb-5">Who We Are</p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-6">
                Pune's trusted home<br />safety specialists
              </h2>
              <div className="space-y-4 text-muted text-[14px] leading-relaxed">
                <p>Hindustan Multi Services was established in 2016 with a clear mission: to provide modern, high-quality safety and space-saving solutions for homes and commercial spaces across Pune.</p>
                <p>Operating from our manufacturing facility in Dhayari, Pune, we design and fabricate every product in-house — ensuring quality control at every step, from raw material to final installation.</p>
                <p>Today, we serve customers across Pune, PCMC and Lonavala, offering Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds, Cloth Drying Systems and Safety Nets.</p>
              </div>
            </div>
            <div data-story-right>
              <div className="bg-forest p-10">
                <div className="grid grid-cols-2 gap-px bg-ivory/10">
                  {[
                    { value: "2016", label: "Established" },
                    { value: "8+",   label: "Years Experience" },
                    { value: "500+", label: "Homes Secured" },
                    { value: "3",    label: "Service Cities" },
                  ].map((s) => (
                    <div key={s.label} className="bg-forest p-7">
                      <span className="font-display font-bold text-[2.4rem] text-brass leading-none block mb-2">{s.value}</span>
                      <span className="text-ivory/45 text-[11px] font-semibold tracking-[0.15em] uppercase">{s.label}</span>
                    </div>
                  ))}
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
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal leading-[1.05] tracking-[-0.025em] mb-12">What drives us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {values.map((v) => (
              <div key={v.num} data-value className="bg-ivory hover:bg-white transition-colors duration-300 p-10">
                <span className="text-[11px] font-bold text-brass/70 tracking-widest mb-6 block">{v.num}</span>
                <h3 className="font-display font-bold text-[2rem] text-charcoal tracking-[-0.025em] mb-4 leading-none">{v.title}</h3>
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
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] text-ivory leading-[1.05] tracking-[-0.025em] mb-5">Ready to work with us?</h2>
          <p className="text-ivory/50 text-[14px] mb-8 max-w-[400px] mx-auto">Book a site visit and let our experts recommend the right solution for your home.</p>
          <TransitionLink
            href="/book-site-visit"
            className="inline-flex items-center gap-3 bg-brass text-charcoal text-[14px] font-bold px-7 py-4 hover:bg-brass-hover transition-colors duration-200"
          >
            Book Site Visit — ₹500
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
