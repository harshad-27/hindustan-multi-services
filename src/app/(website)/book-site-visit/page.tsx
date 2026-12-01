import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/booking/booking-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Site Visit",
  description: `Book a site visit with ${siteConfig.name} for just ₹500 — adjusted in your final bill. Available in Pune, PCMC and Lonavala.`,
};

export default function BookSiteVisitPage() {
  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Book Site Visit</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            Book a Site Visit
          </h1>
          <p className="text-ivory/70 max-w-xl">
            Our expert will visit your home, measure your space and provide a detailed
            quotation — completely tailored to your requirements.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 bg-brass/20 text-brass text-sm font-medium px-4 py-2 rounded-full">
            Site Visit Charge: ₹500 — adjusted in your final bill
          </div>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
