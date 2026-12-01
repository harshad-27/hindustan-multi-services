"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { PRODUCT_CATEGORIES } from "@/constants/products";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products", hasDropdown: true },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(false);
      setProductsOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-forest text-ivory text-xs sm:text-sm py-2 text-center px-4">
        <span>Manufacturing in Pune since 2016 — </span>
        <a
          href={`tel:${siteConfig.phone}`}
          className="font-semibold underline underline-offset-2 hover:text-brass transition-colors"
        >
          Call {siteConfig.phoneDisplay}
        </a>
        <span> for a free consultation</span>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-border"
            : "bg-white border-b border-border"
        )}
      >
        <div className="container-site">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 bg-forest rounded-sm flex items-center justify-center">
                <span className="text-ivory font-heading font-bold text-sm">H</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-heading font-700 text-charcoal text-sm leading-tight">
                  Hindustan Multi Services
                </p>
                <p className="text-muted text-[10px] leading-tight">
                  Quality • Safety • Service
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.href} className="relative group">
                    <button
                      className={cn(
                        "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                        pathname.startsWith("/products")
                          ? "text-forest"
                          : "text-charcoal hover:text-forest"
                      )}
                      onMouseEnter={() => setProductsOpen(true)}
                      onMouseLeave={() => setProductsOpen(false)}
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    {/* Products Dropdown */}
                    <div
                      className={cn(
                        "absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-border py-2 transition-all duration-200",
                        productsOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      )}
                      onMouseEnter={() => setProductsOpen(true)}
                      onMouseLeave={() => setProductsOpen(false)}
                    >
                      <Link
                        href="/products"
                        className="block px-4 py-2 text-sm font-medium text-forest hover:bg-ivory transition-colors"
                      >
                        All Products
                      </Link>
                      <div className="border-t border-border my-1" />
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products?category=${cat.slug}`}
                          className="block px-4 py-2 text-sm text-charcoal hover:bg-ivory hover:text-forest transition-colors"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      pathname === link.href
                        ? "text-forest"
                        : "text-charcoal hover:text-forest"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={`tel:${siteConfig.phone}`}>
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  {siteConfig.phoneDisplay}
                </Button>
              </a>
              <Button asChild size="sm">
                <Link href="/book-site-visit">Book Site Visit</Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 rounded-md text-charcoal hover:text-forest transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-border bg-white">
            <nav className="container-site py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                    pathname === link.href
                      ? "bg-forest/10 text-forest"
                      : "text-charcoal hover:bg-ivory hover:text-forest"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-border mt-2 flex flex-col gap-2">
                <Button asChild className="w-full">
                  <Link href="/book-site-visit">Book Site Visit — ₹500</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={`tel:${siteConfig.phone}`}>
                    <Phone className="w-4 h-4" />
                    {siteConfig.phoneDisplay}
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-border safe-area-pb">
        <div className="grid grid-cols-3 divide-x divide-border">
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex flex-col items-center gap-1 py-3 text-charcoal hover:text-forest transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="text-[10px] font-medium">Call</span>
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 py-3 text-charcoal hover:text-forest transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="text-[10px] font-medium">WhatsApp</span>
          </a>
          <Link
            href="/book-site-visit"
            className="flex flex-col items-center gap-1 py-3 bg-forest text-ivory hover:bg-forest-deep transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-[10px] font-medium">Book Visit</span>
          </Link>
        </div>
      </div>
    </>
  );
}
