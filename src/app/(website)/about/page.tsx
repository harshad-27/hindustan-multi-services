import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — manufacturing premium home safety solutions in Pune since 2016.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">About Us</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            About Hindustan Multi Services
          </h1>
          <p className="text-ivory/70 max-w-xl">
            Manufacturing premium home safety and space-saving solutions in Pune since 2016.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <p className="text-brass text-sm font-medium uppercase tracking-widest mb-3">
                Our Story
              </p>
              <h2 className="font-heading font-bold text-3xl text-charcoal mb-5">
                Built on Quality, Safety and Service
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Hindustan Multi Services was established in 2016 with a clear mission:
                  to provide modern, high-quality safety and space-saving solutions for
                  homes and commercial spaces across Pune.
                </p>
                <p>
                  Operating from our manufacturing facility in Dhayari, Pune, we design
                  and fabricate every product in-house — ensuring quality control at
                  every step, from raw material to final installation.
                </p>
                <p>
                  Today, we serve customers across Pune, PCMC and Lonavala, offering
                  a comprehensive range of products including Invisible Grills, Mosquito
                  Mesh, Crystal Folding Doors, Blinds, Cloth Drying Systems and Safety Nets.
                </p>
              </div>
            </div>
            <div className="bg-ivory-sand rounded-2xl aspect-square flex items-center justify-center">
              <div className="text-center">
                <p className="font-heading font-bold text-6xl text-forest/20">2016</p>
                <p className="text-muted text-sm mt-2">Established in Pune</p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                title: "Quality",
                desc: "We use premium materials and maintain strict quality standards at our Pune manufacturing facility.",
              },
              {
                title: "Safety",
                desc: "Every product is designed with safety as the primary consideration — for your family and your home.",
              },
              {
                title: "Service",
                desc: "From site visit to installation and after-sales support, we are with you at every step.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-8 border border-border text-center"
              >
                <div className="w-12 h-12 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-forest" />
                </div>
                <h3 className="font-heading font-bold text-xl text-charcoal mb-3">
                  {value.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-forest rounded-2xl p-10 text-center">
            <h2 className="font-heading font-bold text-2xl text-ivory mb-3">
              Ready to Work With Us?
            </h2>
            <p className="text-ivory/70 mb-6">
              Book a site visit and let our experts recommend the right solution for your home.
            </p>
            <Button asChild variant="brass">
              <Link href="/book-site-visit">
                Book Site Visit — ₹500
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
