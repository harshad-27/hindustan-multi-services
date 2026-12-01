import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name}. Call, WhatsApp or visit us in Pune.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Contact</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            Contact Us
          </h1>
          <p className="text-ivory/70">
            Reach us by phone, WhatsApp or visit our facility in Pune.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-6">
                  Get in Touch
                </h2>
                <div className="flex flex-col gap-5">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 bg-forest/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-forest/20 transition-colors">
                      <Phone className="w-5 h-5 text-forest" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal text-sm">Phone / WhatsApp</p>
                      <p className="text-forest font-semibold">{siteConfig.phoneDisplay}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-forest/10 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-forest" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal text-sm">Manufacturing Location</p>
                      <p className="text-muted text-sm">
                        Dhayari, Pune, Maharashtra
                        <br />
                        <span className="text-xs">(Exact address on confirmation)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-forest/10 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-forest" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal text-sm">Business Hours</p>
                      <p className="text-muted text-sm">
                        Monday – Saturday: 9:00 AM – 7:00 PM
                        <br />
                        Sunday: By appointment
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-border">
                <h3 className="font-heading font-semibold text-charcoal mb-3">
                  Service Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="bg-forest/10 text-forest text-sm px-3 py-1.5 rounded-full font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h2 className="font-heading font-semibold text-xl text-charcoal mb-6">
                Quick Actions
              </h2>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-4 bg-white rounded-xl p-5 border border-border hover:border-forest/30 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 bg-forest rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-ivory" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-charcoal group-hover:text-forest transition-colors">
                    Call Now
                  </p>
                  <p className="text-muted text-sm">{siteConfig.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white rounded-xl p-5 border border-border hover:border-forest/30 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-semibold text-charcoal group-hover:text-forest transition-colors">
                    WhatsApp
                  </p>
                  <p className="text-muted text-sm">Chat with us instantly</p>
                </div>
              </a>

              <Link
                href="/book-site-visit"
                className="flex items-center gap-4 bg-forest rounded-xl p-5 hover:bg-forest-deep transition-colors group"
              >
                <div className="w-12 h-12 bg-brass/20 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-brass" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-semibold text-ivory">
                    Book a Site Visit
                  </p>
                  <p className="text-ivory/70 text-sm">₹500 — adjusted in your final bill</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
