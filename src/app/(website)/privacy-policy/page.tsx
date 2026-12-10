import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Privacy Policy</span>
          </nav>
        </div>
      </div>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="max-w-3xl mx-auto prose prose-sm text-charcoal space-y-6">
            <p className="text-muted text-sm">Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>

            <div className="bg-white rounded-xl border border-border p-6 space-y-4">
              <h2 className="font-heading font-semibold text-lg text-charcoal">Information We Collect</h2>
              <p className="text-muted text-sm leading-relaxed">
                When you use our website or book a site visit, we collect information you provide directly:
                your name, mobile number, email address (optional), and installation address. We use this
                information solely to process your booking and contact you regarding our services.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-border p-6 space-y-4">
              <h2 className="font-heading font-semibold text-lg text-charcoal">How We Use Your Information</h2>
              <ul className="text-muted text-sm leading-relaxed space-y-2 list-disc list-inside">
                <li>To process and confirm your site visit booking</li>
                <li>To contact you regarding your enquiry or booking</li>
                <li>To send booking confirmations and updates</li>
                <li>To improve our services</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-border p-6 space-y-4">
              <h2 className="font-heading font-semibold text-lg text-charcoal">Data Security</h2>
              <p className="text-muted text-sm leading-relaxed">
                We take reasonable measures to protect your personal information. We do not store payment
                card details. Online payments are processed securely through Razorpay.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-border p-6 space-y-4">
              <h2 className="font-heading font-semibold text-lg text-charcoal">Contact</h2>
              <p className="text-muted text-sm leading-relaxed">
                For privacy-related queries, contact us at{" "}
                <a href={`tel:${siteConfig.phone}`} className="text-forest font-medium">
                  {siteConfig.phoneDisplay}
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
