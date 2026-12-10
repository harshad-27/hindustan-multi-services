import type { Metadata } from "next";
import Link from "next/link";
import { Shield, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Projects",
  description: `View installation projects by ${siteConfig.name} across Pune, PCMC and Lonavala.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        title="Our Projects"
      />

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="text-center py-20">
            <Shield className="w-12 h-12 text-forest/20 mx-auto mb-4" />
            <h2 className="font-heading font-semibold text-xl text-charcoal mb-2">
              Projects Coming Soon
            </h2>
            <p className="text-muted mb-6">
              We are adding our installation gallery. Check back soon.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-forest font-medium hover:underline"
            >
              Contact us to see samples <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
