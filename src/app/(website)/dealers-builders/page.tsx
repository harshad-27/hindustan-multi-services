import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { PRODUCTS } from "@/constants/products";

export const metadata: Metadata = {
  title: "Dealers & Builders Enquiry",
  description: `B2B enquiry for dealers, builders and architects — ${siteConfig.name}.`,
};

export default function DealersBuildersPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Dealers &amp; Builders</span>
          </nav>
        </div>
      </div>

      <div className="container-site py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal tracking-[-0.02em] mb-3">Dealers &amp; Builders Enquiry</h1>
          <p className="text-muted text-[14px] leading-relaxed mb-8">Partner with us for bulk supply and installation. Wholesale rates shared after discussion.</p>
          <DealerForm />
        </div>
      </div>
    </div>
  );
}

function DealerForm() {
  return (
    <div className="bg-white border border-border p-6 md:p-8">
      <form action="/api/leads" method="POST" className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-subtle uppercase tracking-[0.12em] mb-2">Business Name <span className="text-red-500">*</span></label>
            <input name="businessName" required placeholder="Your business name" className="w-full h-11 px-4 border border-border bg-white text-charcoal placeholder:text-subtle text-[13px] focus:outline-none focus:border-forest transition-colors" />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-subtle uppercase tracking-[0.12em] mb-2">Contact Person <span className="text-red-500">*</span></label>
            <input name="contactPerson" required placeholder="Your name" className="w-full h-11 px-4 border border-border bg-white text-charcoal placeholder:text-subtle text-[13px] focus:outline-none focus:border-forest transition-colors" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-subtle uppercase tracking-[0.12em] mb-2">Phone <span className="text-red-500">*</span></label>
            <input name="phone" required placeholder="10-digit mobile" className="w-full h-11 px-4 border border-border bg-white text-charcoal placeholder:text-subtle text-[13px] focus:outline-none focus:border-forest transition-colors" />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-subtle uppercase tracking-[0.12em] mb-2">City <span className="text-red-500">*</span></label>
            <input name="city" required placeholder="Your city" className="w-full h-11 px-4 border border-border bg-white text-charcoal placeholder:text-subtle text-[13px] focus:outline-none focus:border-forest transition-colors" />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-subtle uppercase tracking-[0.12em] mb-2">Products of Interest</label>
          <div className="grid grid-cols-2 gap-2">
            {PRODUCTS.map((p) => (
              <label key={p.slug} className="flex items-center gap-2 text-[13px] text-charcoal cursor-pointer">
                <input type="checkbox" name="products" value={p.slug} className="accent-forest" />
                {p.name}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-subtle uppercase tracking-[0.12em] mb-2">Additional Notes</label>
          <textarea name="notes" rows={3} placeholder="Any specific requirements..." className="w-full px-4 py-3 border border-border bg-white text-charcoal placeholder:text-subtle text-[13px] focus:outline-none focus:border-forest transition-colors resize-none" />
        </div>
        <Button type="submit" className="w-full">Submit Enquiry</Button>
      </form>
    </div>
  );
}
