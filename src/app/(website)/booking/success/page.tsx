import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Booking Confirmed",
  robots: { index: false, follow: false },
};

export default function BookingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  return <SuccessContent searchParams={searchParams} />;
}

async function SuccessContent({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <section className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-forest" />
        </div>

        <h1 className="font-heading font-bold text-2xl text-charcoal mb-2">
          Booking Request Received
        </h1>

        {ref && (
          <p className="text-muted mb-2">
            Reference:{" "}
            <strong className="text-charcoal font-mono text-sm">{ref}</strong>
          </p>
        )}

        <p className="text-muted text-sm mb-8">
          Our team will confirm your appointment via phone or WhatsApp shortly.
        </p>

        <div className="bg-white rounded-xl border border-border p-6 text-left mb-8">
          <p className="font-heading font-semibold text-charcoal text-sm mb-3">Next Steps</p>
          <ul className="space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
              Our team will call/WhatsApp to confirm your appointment
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
              Our expert will visit at your chosen date and time slot
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
              Measurements taken and quotation provided on the spot
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
              ₹500 visit fee adjusted in your final bill
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-11 px-6 rounded-md bg-forest text-ivory text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            Back to Home
          </Link>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center justify-center h-11 px-6 rounded-md border border-forest text-forest text-sm font-medium hover:bg-forest hover:text-ivory transition-colors"
          >
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
