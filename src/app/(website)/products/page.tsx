import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/constants/products";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse all home safety and space-saving products by ${siteConfig.name} — Invisible Grills, Mosquito Mesh, Crystal Folding Doors, Blinds, Safety Nets and more.`,
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <ProductsContent searchParams={searchParams} />
  );
}

async function ProductsContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const filtered = category
    ? PRODUCTS.filter((p) => p.category === category)
    : PRODUCTS;

  const activeCategory = PRODUCT_CATEGORIES.find((c) => c.slug === category);

  return (
    <>
      {/* Page Header */}
      <section className="bg-forest py-16">
        <div className="container-site">
          <nav className="text-ivory/60 text-sm mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-ivory transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ivory">Products</span>
          </nav>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-ivory mb-3">
            {activeCategory ? activeCategory.label : "All Products"}
          </h1>
          <p className="text-ivory/70 max-w-xl">
            Premium home safety and space-saving solutions — manufactured in Pune,
            installed across Pune, PCMC and Lonavala.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="container-site">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar Filters */}
            <aside className="lg:w-56 shrink-0">
              <h2 className="font-heading font-semibold text-charcoal text-sm uppercase tracking-wide mb-4">
                Categories
              </h2>
              <nav className="flex flex-row lg:flex-col gap-2 flex-wrap">
                <Link
                  href="/products"
                  className={`text-sm px-3 py-2 rounded-md transition-colors ${
                    !category
                      ? "bg-forest text-ivory"
                      : "text-charcoal hover:bg-white hover:text-forest"
                  }`}
                >
                  All Products
                </Link>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    className={`text-sm px-3 py-2 rounded-md transition-colors ${
                      category === cat.slug
                        ? "bg-forest text-ivory"
                        : "text-charcoal hover:bg-white hover:text-forest"
                    }`}
                  >
                    {cat.label}
                  </Link>
                ))}
              </nav>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              <p className="text-muted text-sm mb-6">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
                {activeCategory ? ` in ${activeCategory.label}` : ""}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="group bg-white rounded-xl overflow-hidden border border-border hover:border-forest/30 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="aspect-[4/3] bg-ivory-sand flex items-center justify-center">
                      <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center">
                        <Shield className="w-8 h-8 text-forest/40" />
                      </div>
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-brass font-medium uppercase tracking-wide">
                        {PRODUCT_CATEGORIES.find((c) => c.slug === product.category)?.label}
                      </span>
                      <h3 className="font-heading font-semibold text-charcoal group-hover:text-forest transition-colors mt-1 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mb-4">
                        {product.shortDesc}
                      </p>
                      <span className="text-forest text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        View details <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
