import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { BookingForm } from "@/components/booking/booking-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Site Visit",
  description: `Book a site visit with ${siteConfig.name} for just ₹500 — adjusted in your final bill. Available in Pune, PCMC and Lonavala.`,
};

export default function BookSiteVisitPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Book Site Visit</span>
          </nav>
        </div>
      </div>

      <div className="container-site py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal tracking-[-0.02em] mb-3">Book a Site Visit</h1>
            <p className="text-muted text-[14px] leading-relaxed mb-4">
              Our expert visits your home, measures your space and provides a detailed quotation — tailored to your requirements.
            </p>
            <span className="inline-flex items-center gap-2 border border-brass/30 text-brass text-[11px] font-bold px-4 py-2 uppercase tracking-[0.1em]">
              ₹500 visit fee — adjusted in your final bill
            </span>
          </div>
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
