"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  products,
  categoryLabels,
  categoryDescriptions,
  type ProductCategory,
} from "@/lib/products";
import ProductCard from "@/components/ui/ProductCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Search, Filter, X } from "lucide-react";

const allCategories: ProductCategory[] = [
  "semiconductor",
  "nanotechnology",
  "materials",
  "wafers",
  "sputter-targets",
  "resists",
];

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as ProductCategory | null;
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">(
    initialCategory || "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        activeCategory === "all" || p.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#1898dd] text-sm font-semibold uppercase tracking-widest mb-4 block">
              Our Products
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-heading mb-6">
              Scientific{" "}
              <span className="gradient-text">Equipment Catalog</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl max-w-3xl leading-relaxed">
              Explore our comprehensive range of high-technology instruments
              and materials for semiconductor fabrication, nanotechnology research,
              and advanced materials science.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-[60px] z-30 py-4 glass border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-shrink-0 w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-black/10 rounded-lg pl-10 pr-4 py-2.5 text-gray-900 text-sm placeholder-slate-400 focus:outline-none focus:border-[#1898dd]/50 focus:ring-1 focus:ring-[#1898dd]/20 transition-all shadow-sm"
                id="product-search"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-gray-900"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full">
              <Filter className="w-4 h-4 text-slate-500 shrink-0" />
              <button
                onClick={() => setActiveCategory("all")}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === "all"
                    ? "bg-[#1898dd]/10 text-[#1898dd] border border-[#1898dd]/20"
                    : "text-slate-600 hover:text-gray-900 hover:bg-slate-50 border border-transparent"
                }`}
              >
                All ({products.length})
              </button>
              {allCategories.map((cat) => {
                const count = products.filter(
                  (p) => p.category === cat
                ).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? "bg-[#1898dd]/10 text-[#1898dd] border border-[#1898dd]/20"
                        : "text-slate-600 hover:text-gray-900 hover:bg-slate-50 border border-transparent"
                    }`}
                  >
                    {categoryLabels[cat].split(" ")[0]} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Category Description */}
      {activeCategory !== "all" && (
        <section className="py-8 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass rounded-xl p-6 flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#1898dd] mt-2 shrink-0" />
              <div>
                <h2 className="text-gray-900 font-bold font-heading mb-1">
                  {categoryLabels[activeCategory]}
                </h2>
                <p className="text-slate-600 text-sm">
                  {categoryDescriptions[activeCategory]}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Product Grid */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  category={categoryLabels[product.category]}
                  description={product.description}
                  icon={product.icon}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <AnimatedSection>
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-gray-900 font-bold font-heading text-xl mb-2">
                  No products found
                </h3>
                <p className="text-slate-600 text-sm">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            </AnimatedSection>
          )}

          {/* Result count */}
          <div className="mt-8 text-center text-slate-500 text-sm">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>
      </section>
    </>
  );
}
