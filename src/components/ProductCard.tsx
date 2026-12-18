"use client";

import Image from "next/image";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/currency";
import type { Product } from "@/types/jewelry";

export function ProductCard({ product }: { product: Product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
    reviews,
  } = useStore();

  const saved = isWishlisted(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const productReviewCount = productReviews.length;
  const productRating =
    productReviewCount > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) /
        productReviewCount
      : product.rating;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-hairline bg-cream transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 card-silk-shadow">
      {/* Image Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-silk">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Top Badges & Wishlist */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full border border-blush-border bg-blush/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink backdrop-blur-sm">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition ${
              saved
                ? "border-blush-border bg-blush text-ink"
                : "border-hairline bg-cream/90 text-taupe hover:border-gold hover:text-ink"
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-ink" : ""}`} />
          </button>
        </div>

        {/* Hover Quick View Pill */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product, "details")}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-hairline bg-cream/95 px-4 py-2 text-xs font-semibold text-ink shadow-md backdrop-blur-sm transition hover:border-gold"
          >
            <Eye className="h-3.5 w-3.5 text-gold-dark" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-[0.18em] text-gold-dark uppercase">
            {product.category}
          </span>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product, "reviews")}
            title="View & write reviews for this piece"
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-gold-dark"
          >
            <Star className="h-3.5 w-3.5 fill-gold text-gold-dark" />
            <span>{productRating.toFixed(1)}</span>
            <span className="font-normal text-muted">
              ({productReviewCount})
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProduct(product, "details")}
          className="mt-1.5 text-left font-serif text-xl font-semibold leading-snug text-ink transition-colors hover:text-gold-dark"
        >
          {product.name}
        </button>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-taupe">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-hairline/80">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-ink">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-cream transition hover:bg-taupe disabled:cursor-not-allowed disabled:bg-muted/50"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{product.inStock ? "Add to Bag" : "Sold Out"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
