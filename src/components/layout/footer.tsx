import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PRODUCTS } from "@/constants/products";

const footerProducts = PRODUCTS.slice(0, 6);

export function Footer() {
  return (
    <footer className="bg-forest text-ivory">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brass rounded-sm flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm">H</span>
              </div>
              <span className="font-heading font-semibold text-ivory">
                Hindustan Multi Services
              </span>
            </div>
            <p className="text-ivory/70 text-sm leading-relaxed mb-6">
              Modern safety and space-saving solutions for your home. Manufacturing
              in Pune since 2016.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-ivory/80 hover:text-brass transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-ivory/80 hover:text-brass transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
              <div className="flex items-start gap-2 text-ivory/80">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Dhayari, Pune, Maharashtra</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-semibold text-ivory mb-4">Products</h3>
            <ul className="flex flex-col gap-2">
              {footerProducts.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm text-ivory/70 hover:text-brass transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-sm text-brass hover:text-brass/80 transition-colors font-medium"
                >
                  View all products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-semibold text-ivory mb-4">Company</h3>
            <ul className="flex flex-col gap-2">
              {[
                { href: "/about", label: "About Us" },
                { href: "/projects", label: "Projects" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
                { href: "/dealers-builders", label: "Dealers & Builders" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 hover:text-brass transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas + Book */}
          <div>
            <h3 className="font-heading font-semibold text-ivory mb-4">Service Areas</h3>
            <ul className="flex flex-col gap-2 mb-6">
              {siteConfig.serviceAreas.map((area) => (
                <li key={area}>
                  <Link
                    href={`/service-areas/${area.toLowerCase()}`}
                    className="text-sm text-ivory/70 hover:text-brass transition-colors"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/book-site-visit"
              className="inline-flex items-center gap-2 bg-brass text-white text-sm font-medium px-5 py-2.5 rounded-md hover:bg-brass/90 transition-colors"
            >
              Book Site Visit — ₹500
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} Hindustan Multi Services. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms
            </Link>
            <Link href="/site-visit-policy" className="hover:text-ivory transition-colors">
              Site Visit Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
