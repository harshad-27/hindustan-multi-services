import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `View installation projects by ${siteConfig.name} across Pune, PCMC and Lonavala.`,
};

export default function ProjectsPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <div className="border-b border-border bg-white">
        <div className="container-site py-4">
          <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
            <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
            <span className="text-border">/</span>
            <span className="text-forest">Projects</span>
          </nav>
        </div>
      </div>

      <div className="container-site py-16">
        <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] text-charcoal tracking-[-0.02em] mb-12">Our Projects</h1>
        <div className="border-t border-border pt-16 text-center">
          <p className="text-muted text-[14px] mb-6">Installation gallery coming soon.</p>
          <TransitionLink href="/contact" className="text-[12px] font-bold text-forest uppercase tracking-[0.12em] inline-flex items-center gap-2 hover:opacity-60 transition-opacity">
            Contact us to see samples
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
