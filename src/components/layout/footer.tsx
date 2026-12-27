"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { TransitionLink } from "@/components/transitions/transition-link";
import { siteConfig } from "@/config/site";
import { PRODUCTS } from "@/constants/products";


const footerProducts = PRODUCTS.slice(0, 6);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cols = footerRef.current?.querySelectorAll<HTMLElement>(".footer-col");
      if (!cols?.length) return;
      gsap.set(cols, { opacity: 1 });
      gsap.from(cols, {
        opacity: 0, y: 20, duration: 0.6, ease: "power3.out",
        stagger: 0.08,
        delay: 0.1,
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-forest text-ivory">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-ivory/10 to-transparent" />

      <div className="container-site py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-8">

          {/* Brand */}
          <div className="footer-col">
            <TransitionLink href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="w-9 h-9 bg-brass rounded-xl flex items-center justify-center">
                <span className="font-display font-black text-charcoal text-base leading-none">H</span>
              </div>
              <div>
                <span className="font-heading font-bold text-ivory text-[13px] leading-tight block">Hindustan Multi Services</span>
                <span className="text-ivory/40 text-[10px] tracking-widest uppercase">Since 2016</span>
              </div>
            </TransitionLink>
            <p className="text-ivory/50 text-[13px] leading-relaxed mb-7 max-w-[260px]">
              Modern safety and space-saving solutions for your home. Manufacturing in Pune since 2016.
            </p>
            <div className="flex flex-col gap-3">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2.5 text-[13px] text-ivory/60 hover:text-brass transition-colors duration-200 group w-fit">
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0 5.318 2.368 10.088 6.135 13.355l.007.006a18.75 18.75 0 0013.355 6.135" />
                </svg>
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[13px] text-ivory/60 hover:text-brass transition-colors duration-200 w-fit"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[13px] text-ivory/50 hover:text-brass transition-colors duration-200 w-fit"
              >
                <svg className="w-3.5 h-3.5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                Dhayari, Pune, Maharashtra
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h3 className="font-heading font-semibold text-ivory text-[12px] uppercase tracking-[0.12em] mb-5">Products</h3>
            <ul className="flex flex-col gap-2.5">
              {footerProducts.map((p) => (
                <li key={p.slug}>
                  <TransitionLink href={`/products/${p.slug}`} className="text-[13px] text-ivory/50 hover:text-brass transition-colors duration-200">
                    {p.name}
                  </TransitionLink>
                </li>
              ))}
              <li>
                <TransitionLink href="/products" className="text-[13px] text-brass/80 hover:text-brass transition-colors duration-200 font-medium inline-flex items-center gap-1 mt-1">
                  All products →
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h3 className="font-heading font-semibold text-ivory text-[12px] uppercase tracking-[0.12em] mb-5">Company</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: "/about", label: "About Us" },
                { href: "/projects", label: "Projects" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
                { href: "/dealers-builders", label: "Dealers & Builders" },
              ].map((l) => (
                <li key={l.href}>
                  <TransitionLink href={l.href} className="text-[13px] text-ivory/50 hover:text-brass transition-colors duration-200">
                    {l.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas + CTA */}
          <div className="footer-col">
            <h3 className="font-heading font-semibold text-ivory text-[12px] uppercase tracking-[0.12em] mb-5">Service Areas</h3>
            <ul className="flex flex-col gap-2.5 mb-7">
              {siteConfig.serviceAreas.map((area) => (
                <li key={area}>
                  <TransitionLink href={`/service-areas/${area.toLowerCase()}`} className="text-[13px] text-ivory/50 hover:text-brass transition-colors duration-200">
                    {area}
                  </TransitionLink>
                </li>
              ))}
            </ul>
            <TransitionLink
              href="/book-site-visit"
              className="inline-flex items-center gap-2 bg-brass text-charcoal text-[13px] font-bold px-5 py-3 rounded-xl hover:bg-brass-hover transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-brass/20"
            >
              Book Site Visit — ₹500
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </TransitionLink>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/8">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-ivory/30">© {new Date().getFullYear()} Hindustan Multi Services. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {[
              { href: "/privacy-policy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
              { href: "/site-visit-policy", label: "Site Visit Policy" },
            ].map((l) => (
              <TransitionLink key={l.href} href={l.href} className="text-[11px] text-ivory/30 hover:text-ivory/60 transition-colors duration-200">
                {l.label}
              </TransitionLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
