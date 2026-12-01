import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Shield, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";
import { siteConfig } from "@/config/site";
import { ProductSchema, BreadcrumbSchema } from "@/components/seo/structured-data";

// Static product content — extend with Supabase data in Phase 4
const PRODUCT_DETAILS: Record<
  string,
  {
    description: string;
    benefits: string[];
    applications: string[];
    process: string[];
  }
> = {
  "invisible-grill": {
    description:
      "Invisible Grills use high-tensile stainless steel cables tensioned between top and bottom tracks to create a near-invisible safety barrier. They provide maximum protection without blocking your view or natural light.",
    benefits: [
      "Unobstructed panoramic views",
      "High-tensile stainless steel cables",
      "Child and pet safety",
      "Corrosion resistant",
      "Low maintenance",
      "Customisable to any opening size",
    ],
    applications: [
      "Balconies",
      "Windows",
      "Staircases",
      "Terraces",
      "High-rise apartments",
    ],
    process: [
      "Site measurement and assessment",
      "Custom fabrication at our Pune facility",
      "Professional installation by trained team",
      "Quality check and handover",
    ],
  },
  "pleated-mosquito-mesh": {
    description:
      "Pleated Mosquito Mesh uses a concertina-fold design that retracts neatly when not in use. It provides effective insect protection while allowing full ventilation and natural light.",
    benefits: [
      "Insect-free ventilation",
      "Smooth retractable operation",
      "Fits doors and windows of all sizes",
      "Durable fibreglass mesh",
      "Powder-coated aluminium frame",
      "Easy to clean",
    ],
    applications: [
      "Main doors",
      "Bedroom windows",
      "Kitchen windows",
      "Balcony openings",
      "French doors",
    ],
    process: [
      "Measurement of all openings",
      "Custom frame fabrication",
      "Mesh selection and fitting",
      "On-site installation and testing",
    ],
  },
  "crystal-folding-door": {
    description:
      "Crystal Folding Doors use transparent polycarbonate or glass panels in a bi-fold configuration to enclose balconies and open spaces while maintaining a light, airy feel.",
    benefits: [
      "Transparent panels for unobstructed views",
      "Weather and wind protection",
      "Space-saving folding design",
      "Smooth sliding and folding mechanism",
      "Aluminium frame with powder coating",
      "Customisable panel count",
    ],
    applications: [
      "Balcony enclosures",
      "Terrace partitions",
      "Patio enclosures",
      "Commercial spaces",
    ],
    process: [
      "Site survey and measurement",
      "Frame and panel fabrication",
      "Track installation",
      "Panel fitting and alignment",
    ],
  },
};

function getProductDetails(slug: string) {
  return (
    PRODUCT_DETAILS[slug] ?? {
      description:
        "Contact us for detailed product information. Our team will provide complete specifications during your site visit.",
      benefits: ["Premium quality materials", "Professional installation", "Custom sizing available"],
      applications: ["Residential", "Commercial"],
      process: ["Site measurement", "Custom fabrication", "Professional installation", "Quality handover"],
    }
  );
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.shortDesc} — manufactured and installed by ${siteConfig.name} in Pune, PCMC and Lonavala.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const details = getProductDetails(slug);
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === product.category);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== slug
  ).slice(0, 3);

  return (
    <>
      <ProductSchema
        name={product.name}
        description={details.description}
        url={`${siteConfig.url}/products/${slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Products", url: `${siteConfig.url}/products` },
          { name: product.name, url: `${siteConfig.url}/products/${slug}` },
        ]}
      />
      {/* Breadcrumb + Header */}
      <section className="bg-forest py-14">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-ivory transition-colors">Products</Link>
            <span>/</span>
            <span className="text-ivory">{product.name}</span>
          </nav>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-brass font-medium uppercase tracking-widest bg-brass/20 px-2.5 py-1 rounded-full">
              {category?.label}
            </span>
          </div>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory">
            {product.name}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Image */}
              <div className="aspect-video bg-ivory-sand rounded-xl flex items-center justify-center border border-border">
                <div className="text-center">
                  <Shield className="w-16 h-16 text-forest/20 mx-auto mb-3" />
                  <p className="text-muted text-sm">Product image coming soon</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-3">
                  About {product.name}
                </h2>
                <p className="text-muted leading-relaxed">{details.description}</p>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-4">
                  Key Benefits
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {details.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span className="text-charcoal text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-4">
                  Applications
                </h2>
                <div className="flex flex-wrap gap-2">
                  {details.applications.map((app) => (
                    <span
                      key={app}
                      className="bg-white border border-border text-charcoal text-sm px-3 py-1.5 rounded-full"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Installation Process */}
              <div>
                <h2 className="font-heading font-semibold text-xl text-charcoal mb-4">
                  Installation Process
                </h2>
                <div className="flex flex-col gap-3">
                  {details.process.map((step, i) => (
                    <div key={step} className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-forest/10 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-forest font-heading font-bold text-xs">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <span className="text-charcoal text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: CTA Sidebar */}
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-border p-6 sticky top-24">
                <h3 className="font-heading font-semibold text-charcoal mb-2">
                  Interested in {product.name}?
                </h3>
                <p className="text-muted text-sm mb-5">
                  Book a site visit for ₹500 — adjusted in your final bill. Our expert
                  will measure your space and provide a detailed quotation.
                </p>
                <div className="flex flex-col gap-3">
                  <Button asChild className="w-full">
                    <Link href={`/book-site-visit?product=${slug}`}>
                      Book Site Visit — ₹500
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <a href={`https://wa.me/${siteConfig.whatsapp}?text=Hi, I'm interested in ${product.name}`} target="_blank" rel="noopener noreferrer">
                      WhatsApp Us
                    </a>
                  </Button>
                  <Button asChild variant="ghost" className="w-full">
                    <a href={`tel:${siteConfig.phone}`}>
                      <Phone className="w-4 h-4" />
                      {siteConfig.phoneDisplay}
                    </a>
                  </Button>
                </div>
                <p className="text-muted text-xs mt-4 text-center">
                  ₹500 visit fee adjusted in your final bill
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-site">
            <h2 className="font-heading font-bold text-2xl text-charcoal mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/products/${rel.slug}`}
                  className="group bg-ivory rounded-xl p-5 border border-border hover:border-forest/30 hover:shadow-md transition-all"
                >
                  <h3 className="font-heading font-semibold text-charcoal group-hover:text-forest transition-colors mb-2">
                    {rel.name}
                  </h3>
                  <p className="text-muted text-sm mb-3">{rel.shortDesc}</p>
                  <span className="text-forest text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    View <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
