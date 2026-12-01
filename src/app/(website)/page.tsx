import Link from "next/link";
import { ArrowRight, Shield, Star, Wrench, MapPin, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";

// ─── Hero ────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative bg-forest overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      <div className="container-site relative z-10 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-brass/20 text-brass text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-brass rounded-full" />
            Manufacturing in Pune since {siteConfig.established}
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-ivory leading-tight mb-6 text-balance">
            Modern Safety &amp; Space-Saving Solutions for Your Home
          </h1>

          <p className="text-ivory/75 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds, Cloth
            Drying Systems and Safety Nets — installed across Pune, PCMC and Lonavala.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" variant="brass">
              <Link href="/book-site-visit">
                Book a Free Site Visit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-ivory/30 text-ivory hover:bg-ivory/10 hover:text-ivory">
              <Link href="/products">Explore Products</Link>
            </Button>
          </div>

          {/* Quick stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-sm">
            {[
              { value: "8+", label: "Years Experience" },
              { value: "3", label: "Service Cities" },
              { value: "12+", label: "Product Types" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading font-bold text-2xl text-brass">{stat.value}</p>
                <p className="text-ivory/60 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Indicators ────────────────────────────────────────────────────────
function TrustSection() {
  const items = [
    { icon: Shield, label: "Safety Certified", desc: "High-tensile materials" },
    { icon: Wrench, label: "In-House Manufacturing", desc: "Dhayari, Pune" },
    { icon: Star, label: "Quality Assured", desc: "Since 2016" },
    { icon: MapPin, label: "3 Service Areas", desc: "Pune · PCMC · Lonavala" },
  ];

  return (
    <section className="bg-white border-b border-border">
      <div className="container-site py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-forest/10 rounded-lg flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-forest" />
              </div>
              <div>
                <p className="font-heading font-semibold text-charcoal text-sm">{label}</p>
                <p className="text-muted text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Product Categories ───────────────────────────────────────────────────────
function ProductCategoriesSection() {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal mb-4">
            Solutions for Every Space
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            From balcony safety to insect protection — we manufacture and install
            premium solutions tailored to your home.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group bg-white rounded-xl p-6 border border-border hover:border-forest/30 hover:shadow-md transition-all duration-200"
            >
              <div className="w-10 h-10 bg-forest/10 rounded-lg mb-4 group-hover:bg-forest/20 transition-colors" />
              <h3 className="font-heading font-semibold text-charcoal text-sm group-hover:text-forest transition-colors">
                {cat.label}
              </h3>
              <p className="text-muted text-xs mt-1 flex items-center gap-1 group-hover:text-forest/70 transition-colors">
                View products <ArrowRight className="w-3 h-3" />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Featured Products ────────────────────────────────────────────────────────
function FeaturedProductsSection() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
              Our Products
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal">
              Featured Products
            </h2>
          </div>
          <Button asChild variant="outline" className="hidden sm:flex">
            <Link href="/products">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group bg-ivory rounded-xl overflow-hidden border border-border hover:border-forest/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="aspect-[4/3] bg-ivory-sand flex items-center justify-center">
                <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-forest/40" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-charcoal group-hover:text-forest transition-colors mb-2">
                  {product.name}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  {product.shortDesc}
                </p>
                <span className="text-forest text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button asChild variant="outline">
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyChooseUsSection() {
  const reasons = [
    {
      title: "In-House Manufacturing",
      desc: "We manufacture at our Dhayari, Pune facility — ensuring quality control at every step.",
    },
    {
      title: "Expert Installation",
      desc: "Trained installation teams with years of on-site experience across Pune, PCMC and Lonavala.",
    },
    {
      title: "Premium Materials",
      desc: "High-tensile stainless steel, UV-resistant fabrics and durable hardware for lasting performance.",
    },
    {
      title: "Transparent Pricing",
      desc: "Site visit, measurement and quotation — no hidden charges. ₹500 visit fee adjusted in your final bill.",
    },
    {
      title: "After-Sales Support",
      desc: "We stand behind our products. Reach us by phone or WhatsApp for any post-installation queries.",
    },
    {
      title: "Custom Solutions",
      desc: "Every home is different. We measure, design and install solutions tailored to your exact space.",
    },
  ];

  return (
    <section className="section-padding bg-ivory">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
              Why Us
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal mb-6">
              Why Homeowners Choose Hindustan Multi Services
            </h2>
            <p className="text-muted leading-relaxed mb-8">
              Since 2016, we have been helping families across Pune make their homes
              safer, more comfortable and more beautiful — with products we manufacture
              ourselves.
            </p>
            <Button asChild>
              <Link href="/about">
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-semibold text-charcoal text-sm mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────
function ProcessSection() {
  const steps = [
    { num: "01", title: "Book a Site Visit", desc: "Schedule a ₹500 site visit. Our expert visits your home to understand your requirements." },
    { num: "02", title: "Measurement & Consultation", desc: "We measure your space and recommend the best products and materials for your needs." },
    { num: "03", title: "Custom Quotation", desc: "Receive a detailed, transparent quotation. The ₹500 visit fee is adjusted in your final bill." },
    { num: "04", title: "Manufacturing & Installation", desc: "We manufacture at our Pune facility and install with precision by our trained team." },
  ];

  return (
    <section className="section-padding bg-forest">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
            How It Works
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-ivory">
            Our Working Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-ivory/10 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 bg-brass/20 rounded-xl flex items-center justify-center mb-4">
                  <span className="font-heading font-bold text-brass text-sm">{step.num}</span>
                </div>
                <h3 className="font-heading font-semibold text-ivory mb-2">{step.title}</h3>
                <p className="text-ivory/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Service Areas ────────────────────────────────────────────────────────────
function ServiceAreasSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="text-center mb-12">
          <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
            Where We Serve
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal">
            Service Areas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.serviceAreas.map((area) => (
            <Link
              key={area}
              href={`/service-areas/${area.toLowerCase()}`}
              className="group relative bg-ivory rounded-xl p-8 border border-border hover:border-forest/30 hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-12 h-12 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-forest/20 transition-colors">
                <MapPin className="w-6 h-6 text-forest" />
              </div>
              <h3 className="font-heading font-bold text-xl text-charcoal group-hover:text-forest transition-colors mb-2">
                {area}
              </h3>
              <p className="text-muted text-sm">
                Full installation and support services available
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-forest text-sm font-medium group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQSection() {
  const faqs = [
    {
      q: "What is the site visit charge?",
      a: "We charge ₹500 for a site visit. This amount is fully adjusted in your final bill if you confirm the service or order with us.",
    },
    {
      q: "Which areas do you serve?",
      a: "We currently serve Pune, PCMC (Pimpri-Chinchwad) and Lonavala. Contact us to confirm coverage for your specific area.",
    },
    {
      q: "How long does installation take?",
      a: "Installation time depends on the product and scope. Most residential installations are completed within 1–2 days after measurement and manufacturing.",
    },
    {
      q: "Do you provide a warranty?",
      a: "Warranty terms vary by product. Our team will confirm applicable warranty details during your site visit and quotation.",
    },
    {
      q: "Can I get a quote without a site visit?",
      a: "We recommend a site visit for accurate measurement and quotation. However, you can contact us by phone or WhatsApp for a preliminary discussion.",
    },
  ];

  return (
    <section className="section-padding bg-ivory">
      <div className="container-site">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
              FAQs
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-charcoal">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-white rounded-xl p-6 border border-border"
              >
                <h3 className="font-heading font-semibold text-charcoal mb-2">
                  {faq.q}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="section-padding bg-forest-deep">
      <div className="container-site text-center">
        <p className="text-brass text-sm font-medium uppercase tracking-widest mb-4">
          Get Started Today
        </p>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-4 text-balance">
          Ready to Transform Your Home?
        </h2>
        <p className="text-ivory/70 max-w-xl mx-auto mb-10">
          Book a site visit for just ₹500 — adjusted in your final bill. Our expert
          will visit, measure and recommend the perfect solution for your space.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="brass">
            <Link href="/book-site-visit">
              Book Site Visit — ₹500
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-ivory/30 text-ivory hover:bg-ivory/10 hover:text-ivory"
          >
            <a href={`tel:${siteConfig.phone}`}>
              <Phone className="w-4 h-4" />
              {siteConfig.phoneDisplay}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ProductCategoriesSection />
      <FeaturedProductsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ServiceAreasSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
