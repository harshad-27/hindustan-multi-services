import type { Metadata } from "next";
import Link from "next/link";
import { Shield, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `View installation projects by ${siteConfig.name} across Pune, PCMC and Lonavala.`,
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Projects</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            Our Projects
          </h1>
          <p className="text-ivory/70 max-w-xl">
            Real installations across Pune, PCMC and Lonavala.
          </p>
        </div>
      </section>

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
