import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { PRODUCTS } from "@/constants/products";

export const metadata: Metadata = {
  title: "Dealers & Builders Enquiry",
  description: `B2B enquiry for dealers, builders and architects — ${siteConfig.name}.`,
};

export default function DealersBuildersPage() {
  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Dealers & Builders</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            Dealers & Builders Enquiry
          </h1>
          <p className="text-ivory/70 max-w-xl">
            Partner with us for bulk supply and installation. Contact us to discuss
            your requirements.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <DealerForm />
          </div>
        </div>
      </section>
    </>
  );
}

function DealerForm() {
  return (
    <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
      <h2 className="font-heading font-semibold text-xl text-charcoal mb-6">
        Business Enquiry Form
      </h2>
      <form action="/api/leads" method="POST" className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">
              Business Name <span className="text-red-500">*</span>
            </label>
            <input
              name="businessName"
              required
              placeholder="Your business name"
              className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">
              Contact Person <span className="text-red-500">*</span>
            </label>
            <input
              name="contactPerson"
              required
              placeholder="Your name"
              className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              name="phone"
              required
              placeholder="10-digit mobile"
              className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="business@email.com"
              className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            City <span className="text-red-500">*</span>
          </label>
          <input
            name="city"
            required
            placeholder="Your city"
            className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">
            Products of Interest
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PRODUCTS.map((p) => (
              <label key={p.slug} className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
                <input type="checkbox" name="products" value={p.slug} className="accent-forest" />
                {p.name}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            Expected Monthly Requirement
          </label>
          <input
            name="monthlyRequirement"
            placeholder="e.g. 10 units/month or describe your needs"
            className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            Additional Notes
          </label>
          <textarea
            name="notes"
            rows={3}
            placeholder="Any specific requirements..."
            className="w-full px-4 py-3 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors resize-none"
          />
        </div>

        <p className="text-xs text-muted">
          We will review your enquiry and contact you within 1–2 business days.
          Wholesale rates are shared after discussion and are not published online.
        </p>

        <Button type="submit" className="w-full">
          Submit Enquiry
        </Button>
      </form>
    </div>
  );
}
