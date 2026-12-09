"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { TransitionLink } from "@/components/transitions/transition-link";
import { usePageEnter } from "@/hooks/use-page-enter";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const heroRef = usePageEnter();
  const bodyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = bodyRef.current?.querySelectorAll<HTMLElement>("[data-card]");
      if (!cards?.length) return;
      gsap.set(cards, { opacity: 0, y: 28 });
      gsap.to(cards, {
        opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.09,
        scrollTrigger: { trigger: bodyRef.current, start: "top 80%", once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={heroRef} className="bg-forest relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="container-site relative z-10">
          <nav className="flex items-center gap-2 text-ivory/40 text-[12px] font-medium mb-8" data-enter>
            <TransitionLink href="/" className="hover:text-ivory/70 transition-colors">Home</TransitionLink>
            <span>/</span>
            <span className="text-ivory/70">Contact</span>
          </nav>
          <p className="label-eyebrow text-brass/80 mb-5" data-enter>Get In Touch</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] text-ivory leading-[0.95] tracking-[-0.03em] mb-6" data-enter>
            Let's talk about<br />
            <em className="text-brass not-italic">your home</em>
          </h1>
          <p className="text-ivory/55 text-[15px] leading-relaxed max-w-[420px]" data-enter>
            Reach us by phone, WhatsApp or book a site visit. We're based in Pune and serve Pune, PCMC and Lonavala.
          </p>
        </div>
      </section>

      <section ref={bodyRef} className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="border-t border-border">
              <a href={`tel:${siteConfig.phone}`} data-card className="group flex items-center gap-6 py-7 border-b border-border hover:pl-3 transition-all duration-300">
                <div className="w-10 h-10 bg-forest flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-ivory" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0 5.318 2.368 10.088 6.135 13.355l.007.006a18.75 18.75 0 0013.355 6.135c.338 0 .67-.014.998-.04a.75.75 0 00.69-.75v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 00-.75.75v.75" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-subtle uppercase tracking-[0.15em] mb-1">Phone / WhatsApp</p>
                  <p className="font-heading font-bold text-charcoal text-[17px] group-hover:text-forest transition-colors duration-200">{siteConfig.phoneDisplay}</p>
                </div>
                <svg className="w-4 h-4 text-subtle group-hover:text-forest group-hover:translate-x-1 transition-all duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>

              <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" data-card className="group flex items-center gap-6 py-7 border-b border-border hover:pl-3 transition-all duration-300">
                <div className="w-10 h-10 bg-[#25D366] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-subtle uppercase tracking-[0.15em] mb-1">WhatsApp</p>
                  <p className="font-heading font-bold text-charcoal text-[17px] group-hover:text-[#25D366] transition-colors duration-200">Chat with us instantly</p>
                </div>
                <svg className="w-4 h-4 text-subtle group-hover:text-[#25D366] group-hover:translate-x-1 transition-all duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>

              <div data-card className="flex items-center gap-6 py-7 border-b border-border">
                <div className="w-10 h-10 bg-forest/8 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-subtle uppercase tracking-[0.15em] mb-1">Business Hours</p>
                  <p className="font-heading font-semibold text-charcoal text-[14px]">Mon–Sat: 9:00 AM – 7:00 PM</p>
                  <p className="text-muted text-[12px]">Sunday: By appointment</p>
                </div>
              </div>

              <div data-card className="flex items-center gap-6 py-7">
                <div className="w-10 h-10 bg-forest/8 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-subtle uppercase tracking-[0.15em] mb-1">Location</p>
                  <p className="font-heading font-semibold text-charcoal text-[14px]">Dhayari, Pune, Maharashtra</p>
                  <p className="text-muted text-[12px]">Exact address on confirmation</p>
                </div>
              </div>
            </div>

            <div>
              <div data-card className="bg-forest p-10">
                <p className="label-eyebrow text-brass/80 mb-6">Service Areas</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {siteConfig.serviceAreas.map((area) => (
                    <TransitionLink
                      key={area}
                      href={`/service-areas/${area.toLowerCase()}`}
                      className="border border-ivory/15 text-ivory/70 text-[13px] font-medium px-4 py-2 hover:border-ivory/35 hover:text-ivory transition-all duration-200"
                    >
                      {area}
                    </TransitionLink>
                  ))}
                </div>
                <TransitionLink
                  href="/book-site-visit"
                  className="group inline-flex items-center gap-3 bg-brass text-charcoal text-[14px] font-bold px-6 py-4 hover:bg-brass-hover transition-colors duration-200"
                >
                  Book Site Visit — ₹500
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
