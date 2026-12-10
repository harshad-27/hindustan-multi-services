import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `${siteConfig.name} provides installation services across Pune, PCMC and Lonavala.`,
};

const areas = [
  { slug: "pune",     name: "Pune",     desc: "Full installation across all major Pune localities — Kothrud, Baner, Aundh, Wakad, Hinjewadi and more." },
  { slug: "pcmc",     name: "PCMC",     desc: "Serving Pimpri-Chinchwad including Pimpri, Chinchwad, Akurdi, Nigdi, Bhosari and Ravet." },
  { slug: "lonavala", name: "Lonavala", desc: "Residential and holiday home installations in Lonavala, Khandala and surrounding areas." },
];

export default function ServiceAreasPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Service Areas</span>
          </nav>
        </div>
      </div>

      <div className="container-site py-12">
        <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal tracking-[-0.02em] mb-10">Where We Work</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {areas.map((area) => (
            <TransitionLink
              key={area.slug}
              href={`/service-areas/${area.slug}`}
              className="group bg-white hover:bg-forest-mist transition-colors duration-200 p-8 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between">
                <h2 className="font-heading font-bold text-charcoal text-[18px] group-hover:text-forest transition-colors">{area.name}</h2>
                <svg className="w-4 h-4 text-subtle group-hover:text-forest -rotate-45 group-hover:rotate-0 transition-all duration-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <p className="text-muted text-[13px] leading-relaxed">{area.desc}</p>
            </TransitionLink>
          ))}
        </div>
      </div>
    </div>
  );
}
