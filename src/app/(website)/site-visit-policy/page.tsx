import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Site Visit Policy",
  description: `Site visit booking policy for ${siteConfig.name}.`,
};

export default function SiteVisitPolicyPage() {
  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Site Visit Policy</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl text-ivory">Site Visit Policy</h1>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="max-w-3xl mx-auto space-y-5">
            {[
              {
                title: "Site Visit Charge",
                content: "A site visit charge of ₹500 is applicable for all bookings. This charge covers the cost of sending our expert to your location for measurement and consultation.",
              },
              {
                title: "Adjustment in Final Bill",
                content: "The ₹500 site visit charge will be fully adjusted in your final bill if you confirm the service or place an order with Hindustan Multi Services following the visit.",
              },
              {
                title: "Booking Confirmation",
                content: "A booking request is not automatically confirmed. Our team will review your request and confirm the appointment via phone or WhatsApp. Please ensure your mobile number is correct.",
              },
              {
                title: "Rescheduling",
                content: "You may request to reschedule your visit by contacting us at least 24 hours before the scheduled time. Rescheduling is subject to availability.",
              },
              {
                title: "Cancellation",
                content: "If you cancel a confirmed booking, the ₹500 charge may not be refunded. Refund eligibility will be assessed on a case-by-case basis. Contact us to discuss your situation.",
              },
              {
                title: "No-Show",
                content: "If our executive visits and no one is available at the address, the visit will be marked as a no-show. A rescheduling fee may apply.",
              },
              {
                title: "Service Coverage",
                content: `We currently serve Pune, PCMC and Lonavala. Bookings outside these areas will be reviewed individually. Contact us at ${siteConfig.phoneDisplay} to confirm coverage.`,
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-border p-6">
                <h2 className="font-heading font-semibold text-charcoal mb-2">{item.title}</h2>
                <p className="text-muted text-sm leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
