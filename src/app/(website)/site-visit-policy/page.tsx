import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Site Visit Policy",
  description: `Site visit booking policy for ${siteConfig.name}.`,
};

export default function SiteVisitPolicyPage() {
  return (
    <>
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Site Visit Policy</span>
          </nav>
        </div>
      </div>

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
