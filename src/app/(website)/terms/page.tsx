import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <>
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Terms &amp; Conditions</span>
          </nav>
        </div>
      </div>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="max-w-3xl mx-auto space-y-5">
            <p className="text-muted text-sm">Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>

            {[
              {
                title: "Use of Website",
                content: "By accessing this website, you agree to use it only for lawful purposes. You must not use this site in any way that causes damage to the website or impairs its availability.",
              },
              {
                title: "Products & Services",
                content: "All product information on this website is for reference only. Final specifications, pricing and availability are confirmed after a site visit and measurement. We reserve the right to update product information without notice.",
              },
              {
                title: "Site Visit Bookings",
                content: "Booking a site visit constitutes a request, not a confirmed appointment. Confirmation is provided by our team via phone or WhatsApp. Please refer to our Site Visit Policy for full terms.",
              },
              {
                title: "Payments",
                content: "Online payments are processed securely through Razorpay. We do not store card or banking credentials. The ₹500 site visit charge is subject to our Site Visit Policy.",
              },
              {
                title: "Intellectual Property",
                content: "All content on this website including text, images and design is the property of Hindustan Multi Services. You may not reproduce or distribute any content without written permission.",
              },
              {
                title: "Limitation of Liability",
                content: "Hindustan Multi Services shall not be liable for any indirect or consequential loss arising from the use of this website or our services beyond the extent permitted by applicable law.",
              },
              {
                title: "Governing Law",
                content: "These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Pune, Maharashtra.",
              },
              {
                title: "Contact",
                content: `For any queries regarding these terms, contact us at ${siteConfig.phoneDisplay}.`,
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
