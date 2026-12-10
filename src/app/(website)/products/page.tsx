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
    <section className="bg-ivory min-h-screen">
      <div className="container-site pt-8 pb-16">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 text-[11px] font-medium uppercase tracking-[0.12em]">
          <TransitionLink href="/" className="text-muted hover:text-forest transition-colors">Home</TransitionLink>
          <span className="text-border">/</span>
          <TransitionLink href="/products" className={activeCategory ? "text-muted hover:text-forest transition-colors" : "text-forest"}>Products</TransitionLink>
          {activeCategory && (
            <>
              <span className="text-border">/</span>
              <span className="text-forest">{activeCategory.label}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar */}
          <aside className="lg:w-48 shrink-0">
            <p className="text-[10px] font-bold text-subtle uppercase tracking-[0.18em] mb-3">Categories</p>
            <nav className="flex flex-row lg:flex-col gap-1 flex-wrap">
              <TransitionLink
                href="/products"
                className={`text-[13px] px-3 py-2 transition-colors duration-150 ${
                  !category ? "text-forest font-semibold border-l-2 border-forest pl-3" : "text-muted hover:text-forest"
                }`}
              >
                All Products
              </TransitionLink>
              {PRODUCT_CATEGORIES.map((cat) => (
                <TransitionLink
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className={`text-[13px] px-3 py-2 transition-colors duration-150 ${
                    category === cat.slug ? "text-forest font-semibold border-l-2 border-forest pl-3" : "text-muted hover:text-forest"
                  }`}
                >
                  {cat.label}
                </TransitionLink>
              ))}
            </nav>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="flex items-baseline justify-between mb-8">
              <h1 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] text-charcoal tracking-[-0.02em] leading-none">
                {activeCategory ? activeCategory.label : "All Products"}
              </h1>
              <span className="text-muted text-[12px]">{filtered.length} products</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-px bg-border">
              {filtered.map((product) => {
                const catLabel = PRODUCT_CATEGORIES.find((c) => c.slug === product.category)?.label;
                return (
                  <TransitionLink
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="group bg-white hover:bg-forest-mist transition-colors duration-200 p-6 flex flex-col gap-4"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] font-bold text-brass/70 uppercase tracking-[0.16em]">{catLabel}</span>
                      <svg className="w-4 h-4 text-subtle group-hover:text-forest -rotate-45 group-hover:rotate-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-charcoal text-[15px] group-hover:text-forest transition-colors duration-200 mb-2 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-muted text-[12px] leading-relaxed">{product.shortDesc}</p>
                    </div>
                  </TransitionLink>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
