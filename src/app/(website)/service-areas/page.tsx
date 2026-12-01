import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `${siteConfig.name} provides installation services across Pune, PCMC and Lonavala.`,
};

export default function ServiceAreasPage() {
  const areas = [
    {
      slug: "pune",
      name: "Pune",
      desc: "Full installation and support across all major Pune localities including Kothrud, Baner, Aundh, Wakad and more.",
    },
    {
      slug: "pcmc",
      name: "PCMC",
      desc: "Serving Pimpri-Chinchwad Municipal Corporation area including Pimpri, Chinchwad, Akurdi, Nigdi and Bhosari.",
    },
    {
      slug: "lonavala",
      name: "Lonavala",
      desc: "Installation services for residential and holiday homes in Lonavala, Khandala and surrounding areas.",
    },
  ];

  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Service Areas</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            Service Areas
          </h1>
          <p className="text-ivory/70 max-w-xl">
            We manufacture in Pune and install across Pune, PCMC and Lonavala.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areas.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="group bg-white rounded-xl p-8 border border-border hover:border-forest/30 hover:shadow-md transition-all duration-200"
              >
                <div className="w-12 h-12 bg-forest/10 rounded-full flex items-center justify-center mb-5 group-hover:bg-forest/20 transition-colors">
                  <MapPin className="w-6 h-6 text-forest" />
                </div>
                <h2 className="font-heading font-bold text-xl text-charcoal group-hover:text-forest transition-colors mb-3">
                  {area.name}
                </h2>
                <p className="text-muted text-sm leading-relaxed mb-5">{area.desc}</p>
                <span className="inline-flex items-center gap-1 text-forest text-sm font-medium group-hover:gap-2 transition-all">
                  View details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
