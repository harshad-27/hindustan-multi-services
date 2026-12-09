import { HeroSection } from "@/components/sections/hero";
import { TrustMarquee, ProductCategoriesSection } from "@/components/sections/categories";
import { FeaturedProductsSection } from "@/components/sections/products";
import { WhyUsSection, ProcessSection } from "@/components/sections/why-process";
import { ServiceAreasSection, FAQSection } from "@/components/sections/areas-faq";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarquee />
      <ProductCategoriesSection />
      <FeaturedProductsSection />
      <WhyUsSection />
      <ProcessSection />
      <ServiceAreasSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
