import type { Metadata } from "next";
import { TransitionLink } from "@/components/transitions/transition-link";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse all home safety and space-saving products by ${siteConfig.name}.`,
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return <ProductsContent searchParams={searchParams} />;
}

async function ProductsContent({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const filtered = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  const activeCategory = PRODUCT_CATEGORIES.find((c) => c.slug === category);

  return (
    <>
      {/* Hero */}
      <section className="bg-forest relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="container-site relative z-10">
          <nav className="flex items-center gap-2 text-ivory/40 text-[12px] font-medium mb-8">
            <TransitionLink href="/" className="hover:text-ivory/70 transition-colors">Home</TransitionLink>
            <span>/</span>
            <span className="text-ivory/70">Products</span>
          </nav>
          <p className="label-eyebrow text-brass/80 mb-5">Our Products</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5rem)] text-ivory leading-[0.95] tracking-[-0.03em] mb-4">
            {activeCategory ? activeCategory.label : (
              <>Built to last,<br /><em className="text-brass not-italic">made in Pune</em></>
            )}
          </h1>
          <p className="text-ivory/55 text-[15px] leading-relaxed max-w-[460px]">
            Premium home safety and space-saving solutions — manufactured in Pune, installed across Pune, PCMC and Lonavala.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <aside className="lg:w-52 shrink-0">
              <p className="text-[11px] font-bold text-muted uppercase tracking-[0.15em] mb-4">Categories</p>
              <nav className="flex flex-row lg:flex-col gap-1.5 flex-wrap">
                <TransitionLink
                  href="/products"
                  className={`text-[13px] font-medium px-4 py-2.5 rounded-xl transition-all duration-200 ${
                    !category ? "bg-forest text-ivory shadow-sm" : "text-ink hover:bg-white hover:text-forest hover:shadow-sm"
                  }`}
                >
                  All Products
                </TransitionLink>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <TransitionLink
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    className={`text-[13px] font-medium px-4 py-2.5 rounded-xl transition-all duration-200 ${
                      category === cat.slug ? "bg-forest text-ivory shadow-sm" : "text-ink hover:bg-white hover:text-forest hover:shadow-sm"
                    }`}
                  >
                    {cat.label}
                  </TransitionLink>
                ))}
              </nav>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              <p className="text-muted text-[13px] mb-8">
                <span className="font-semibold text-charcoal">{filtered.length}</span> product{filtered.length !== 1 ? "s" : ""}
                {activeCategory ? ` in ${activeCategory.label}` : ""}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((product) => {
                  const catLabel = PRODUCT_CATEGORIES.find((c) => c.slug === product.category)?.label;
                  return (
                    <TransitionLink
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="group block bg-white rounded-2xl overflow-hidden border border-border hover:border-forest/20 hover:shadow-xl hover:shadow-forest/8 transition-all duration-400 hover:-translate-y-1"
                    >
                      <div className="aspect-[16/10] bg-gradient-to-br from-forest/6 to-forest/12 flex items-center justify-center relative overflow-hidden">
                        <div className="w-14 h-14 rounded-2xl bg-white/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-sm">
                          <svg className="w-7 h-7 text-forest/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                          </svg>
                        </div>
                        <span className="absolute top-3 left-3 text-[10px] font-semibold text-forest/70 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
                          {catLabel}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-heading font-semibold text-charcoal text-[15px] group-hover:text-forest transition-colors duration-200 mb-2">
                          {product.name}
                        </h3>
                        <p className="text-muted text-[13px] leading-relaxed mb-4">{product.shortDesc}</p>
                        <span className="text-forest text-[13px] font-semibold flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
                          View details
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </TransitionLink>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
