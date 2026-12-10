"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { TransitionLink } from "@/components/transitions/transition-link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { gsap } from "gsap";
import { siteConfig } from "@/config/site";
import { PRODUCT_CATEGORIES } from "@/constants/products";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products", hasDropdown: true },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Areas" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const openProducts  = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setProductsOpen(true);
  };
  const closeProducts = () => {
    closeTimer.current = setTimeout(() => setProductsOpen(false), 150);
  };

  // GSAP entrance
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(headerRef.current, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7 });
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  // Clear close timer on unmount
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  return (
    <>
      {/* Header */}
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500",
          isScrolled
            ? "bg-white/92 backdrop-blur-xl border-b border-border/60 shadow-[0_1px_0_0_rgba(0,0,0,0.06)]"
            : "bg-white border-b border-border"
        )}
      >
        <div className="container-site">
          <div className="flex h-[68px] items-center justify-between gap-8">

            {/* Logo */}
            <TransitionLink href="/" className="flex items-center gap-3 shrink-0 group">
              <div className="relative w-9 h-9 bg-forest rounded-xl flex items-center justify-center overflow-hidden">
                <span className="font-display font-black text-brass text-base leading-none">H</span>
                <div className="absolute inset-0 bg-forest-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-heading font-bold text-charcoal text-[13px] leading-tight tracking-tight group-hover:text-forest transition-colors duration-200">
                  Hindustan Multi Services
                </span>
                <span className="text-subtle text-[10px] leading-tight tracking-widest uppercase">
                  Since 2016
                </span>
              </div>
            </TransitionLink>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0 flex-1 justify-center">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={openProducts}
                    onMouseLeave={closeProducts}
                  >
                    <button
                      className={cn(
                        "relative flex items-center gap-1 px-4 py-2 text-[13px] font-medium transition-colors duration-200 cursor-pointer group",
                        pathname.startsWith("/products") ? "text-forest" : "text-ink hover:text-forest"
                      )}
                    >
                      {link.label}
                      <svg
                        className={cn("w-3 h-3 transition-transform duration-200", productsOpen && "rotate-180")}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                      {pathname.startsWith("/products") && (
                        <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-forest" />
                      )}
                      {!pathname.startsWith("/products") && (
                        <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-brass origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out" />
                      )}
                    </button>

                    {/* Dropdown — pt-2 bridges the gap so mouse never leaves the wrapper */}
                    <div className={cn(
                      "absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50 transition-all duration-200 origin-top",
                      productsOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
                    )}>
                      <div className="bg-white shadow-2xl shadow-charcoal/10 border border-border/60 py-3">
                        <TransitionLink href="/products"
                          className="flex items-center justify-between px-5 py-3 text-[13px] font-semibold text-forest hover:bg-forest-mist transition-colors mx-2"
                        >
                          All Products
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </TransitionLink>
                        <div className="h-px bg-border/60 mx-4 my-2" />
                        <div className="grid grid-cols-2 gap-0.5 px-2">
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <TransitionLink
                              key={cat.slug}
                              href={`/products?category=${cat.slug}`}
                              className="px-3 py-2.5 text-[12px] text-ink hover:text-forest hover:bg-forest-mist transition-colors leading-snug"
                            >
                              {cat.label}
                            </TransitionLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <TransitionLink
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-4 py-2 text-[13px] font-medium transition-colors duration-200 group",
                      pathname === link.href ? "text-forest" : "text-ink hover:text-forest"
                    )}
                  >
                    {link.label}
                    {/* Permanent active line */}
                    {pathname === link.href && (
                      <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-forest" />
                    )}
                    {/* Brass hover line — slides in from left, only when not active */}
                    {pathname !== link.href && (
                      <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-brass origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out" />
                    )}
                  </TransitionLink>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-[13px] font-medium text-ink hover:text-forest transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                {siteConfig.phoneDisplay}
              </a>
              <TransitionLink href="/book-site-visit"
                className="bg-forest text-ivory text-[13px] font-semibold px-5 py-2.5 hover:bg-forest-mid transition-colors duration-200"
              >
                Book Site Visit
              </TransitionLink>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-ink hover:text-forest hover:bg-forest/5 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={cn(
          "lg:hidden border-t border-border bg-white overflow-hidden transition-all duration-300",
          isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        )}>
          <nav className="container-site py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <TransitionLink
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-3 text-[14px] font-medium rounded-xl transition-colors",
                  pathname === link.href
                    ? "bg-forest/8 text-forest"
                    : "text-ink hover:bg-forest/5 hover:text-forest"
                )}
              >
                {link.label}
              </TransitionLink>
            ))}
            <div className="pt-4 border-t border-border mt-2 flex flex-col gap-2.5">
              <TransitionLink href="/book-site-visit"
                className="w-full text-center bg-forest text-ivory text-[14px] font-semibold px-5 py-3.5 rounded-xl hover:bg-forest-mid transition-colors"
              >
                Book Site Visit — ₹500
              </TransitionLink>
              <a
                href={`tel:${siteConfig.phone}`}
                className="w-full text-center border border-border text-ink text-[14px] font-medium px-5 py-3.5 rounded-xl hover:border-forest/30 hover:text-forest transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-border">
        <div className="grid grid-cols-3 divide-x divide-border">
          <a href={`tel:${siteConfig.phone}`} className="flex flex-col items-center gap-1 py-3.5 text-ink hover:text-forest transition-colors">
            <Phone className="w-[18px] h-[18px]" />
            <span className="text-[10px] font-semibold tracking-wide">Call</span>
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank" rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 py-3.5 text-ink hover:text-forest transition-colors"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="text-[10px] font-semibold tracking-wide">WhatsApp</span>
          </a>
          <TransitionLink href="/book-site-visit"
            className="flex flex-col items-center gap-1 py-3.5 bg-forest text-ivory hover:bg-forest-mid transition-colors"
          >
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-[10px] font-semibold tracking-wide">Book Visit</span>
          </TransitionLink>
        </div>
      </div>
    </>
  );
}
