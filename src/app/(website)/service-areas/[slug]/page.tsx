import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { PRODUCTS } from "@/constants/products";

const SERVICE_AREA_DATA: Record<
  string,
  { name: string; description: string; areas: string[] }
> = {
  pune: {
    name: "Pune",
    description:
      "We provide full installation and support services across Pune. From central Pune to the suburbs, our team covers all major residential and commercial areas.",
    areas: ["Kothrud", "Baner", "Aundh", "Wakad", "Hinjewadi", "Dhayari", "Warje", "Karve Nagar", "Deccan", "Shivajinagar"],
  },
  pcmc: {
    name: "PCMC",
    description:
      "Serving Pimpri-Chinchwad Municipal Corporation area with the same quality and service standards as Pune.",
    areas: ["Pimpri", "Chinchwad", "Akurdi", "Nigdi", "Bhosari", "Moshi", "Ravet", "Wakad"],
  },
  lonavala: {
    name: "Lonavala",
    description:
      "We extend our services to Lonavala for residential and holiday home installations.",
    areas: ["Lonavala", "Khandala", "Tungarli", "Valvan"],
  },
};

export async function generateStaticParams() {
  return siteConfig.serviceAreas.map((area) => ({
    slug: area.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = SERVICE_AREA_DATA[slug];
  if (!area) return {};
  return {
    title: `${area.name} — Service Area`,
    description: `${siteConfig.name} provides Invisible Grills, Mosquito Mesh, Safety Nets and more in ${area.name}. ${area.description}`,
  };
}

export default async function ServiceAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = SERVICE_AREA_DATA[slug];
  if (!area) notFound();

  return (
    <>
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <Link href="/" className="text-muted hover:text-forest transition-colors">Home</Link>
            <span className="text-border">/</span>
            <Link href="/service-areas" className="text-muted hover:text-forest transition-colors">Service Areas</Link>
            <span className="text-border">/</span>
            <span className="text-forest">{area.name}</span>
          </nav>
        </div>
      </div>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-4">
                  Areas We Cover in {area.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {area.areas.map((a) => (
                    <span
                      key={a}
                      className="bg-white border border-border text-charcoal text-sm px-3 py-1.5 rounded-full"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-4">
                  Products Available in {area.name}
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {PRODUCTS.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="flex items-center gap-2 text-sm text-charcoal hover:text-forest transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-forest shrink-0" />
                      {product.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl border border-border p-6 sticky top-24">
                <h3 className="font-heading font-semibold text-charcoal mb-2">
                  Book a Visit in {area.name}
                </h3>
                <p className="text-muted text-sm mb-5">
                  Our expert will visit your home in {area.name} and provide a
                  detailed quotation.
                </p>
                <Button asChild className="w-full mb-3">
                  <Link href="/book-site-visit">Book Site Visit — ₹500</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
