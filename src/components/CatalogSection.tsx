"use client";

import { useMemo, useState } from "react";
import { Heart, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { Product, ProductCategory } from "@/types/jewelry";
import { SparkleIcon } from "./AtomaLogo";
import { ProductCard } from "./ProductCard";

const CATEGORIES: ProductCategory[] = [
  "All",
  "Necklaces",
  "Earrings",
  "Rings",
  "Bracelets",
];

export function CatalogSection({ products: initialProducts }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const {
    products: liveProducts,
    searchQuery,
    setSearchQuery,
    showWishlistOnly,
    setShowWishlistOnly,
    wishlist,
  } = useStore();

  const products = liveProducts.length > 0 ? liveProducts : initialProducts;

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (
        selectedCategory !== "All" &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      if (showWishlistOnly && !wishlist.includes(product.id)) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.name} ${product.category} ${product.shortDescription} ${product.material}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery, showWishlistOnly, wishlist]);

  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
          <SparkleIcon className="h-3 w-3 text-gold-dark" />
          Curated Collections
        </span>
        <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          Everyday Anti-Tarnish Treasures
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-taupe sm:text-base">
          Crafted in warm 18k champagne-gold PVD over surgical steel—made to
          shower, travel, and glow with you effortlessly.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                active
                  ? "bg-ink text-cream shadow-sm"
                  : "border border-blush-border bg-blush/70 text-ink hover:bg-blush-hover"
              }`}
            >
              {category}
            </button>
          );
        })}

        {showWishlistOnly && (
          <button
            type="button"
            onClick={() => setShowWishlistOnly(false)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-cream px-4 py-2 text-xs font-semibold text-gold-dark transition hover:bg-blush/40"
          >
            <Heart className="h-3.5 w-3.5 fill-gold-dark" />
            <span>Saved Wishlist ({wishlist.length})</span>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Active Search Banner */}
      {searchQuery.trim() && (
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-taupe">
          <span>
            Showing results for{" "}
            <strong className="text-ink">&ldquo;{searchQuery}&rdquo;</strong>
          </span>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="rounded-full border border-hairline bg-cream px-3 py-0.5 text-xs font-medium text-ink hover:border-gold"
          >
            Reset
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-hairline bg-cream px-6 py-14 text-center">
          <p className="font-serif text-2xl font-semibold text-ink">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-taupe">
            {showWishlistOnly
              ? "Tap the heart icon on any piece to save it to your wishlist."
              : "Try clearing your search or choosing another jewelry category."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
              setShowWishlistOnly(false);
            }}
            className="mt-5 rounded-full bg-blush px-6 py-2.5 text-xs font-semibold text-ink border border-blush-border hover:bg-blush-hover"
          >
            View Full Collection
          </button>
        </div>
      )}
    </section>
  );
}
