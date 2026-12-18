"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/currency";
import type { Product } from "@/types/jewelry";
import { SparkleIcon } from "./AtomaLogo";

export function PublicAttractionsSection({
  products,
}: {
  products: Product[];
}) {
  const [activeLookId, setActiveLookId] = useState<string>(
    BRAND_CONFIG.occasionLooks[0].id
  );
  const { addToCart, setQuickViewProduct } = useStore();

  const activeLook = useMemo(
    () =>
      BRAND_CONFIG.occasionLooks.find((look) => look.id === activeLookId) ??
      BRAND_CONFIG.occasionLooks[0],
    [activeLookId]
  );

  const pairedProducts = useMemo(
    () =>
      activeLook.featuredProductIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [activeLook, products]
  );

  const bundleTotal = useMemo(
    () => pairedProducts.reduce((sum, p) => sum + p.price, 0),
    [pairedProducts]
  );

  const handleAddCompleteLook = () => {
    pairedProducts.forEach((product) => addToCart(product, 1));
  };

  return (
    <section
      id="style-attractions"
      className="border-b border-hairline bg-silk-drape py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
            Interactive Style Curator
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Curated Looks for Every Moment
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-taupe sm:text-base">
            Select an occasion below to preview{" "}
            <strong className="font-semibold text-ink">
              {BRAND_CONFIG.founder.name}&apos;s
            </strong>{" "}
            recommended pairings and add the complete look to your bag in one
            tap.
          </p>
        </div>

        {/* Occasion Selector Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {BRAND_CONFIG.occasionLooks.map((look) => {
            const active = look.id === activeLook.id;
            return (
              <button
                key={look.id}
                type="button"
                onClick={() => setActiveLookId(look.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition sm:text-sm ${
                  active
                    ? "bg-ink text-cream shadow-sm"
                    : "border border-blush-border bg-cream text-ink hover:bg-blush/70"
                }`}
              >
                {look.occasion}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Card */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-gold/40 bg-cream lg:grid-cols-12 card-silk-shadow">
          {/* Lookbook Image */}
          <div className="relative min-h-[320px] bg-silk lg:col-span-5 lg:min-h-[480px]">
            <Image
              src={activeLook.image}
              alt={activeLook.headline}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <span className="inline-block rounded-full border border-cream/30 bg-ink/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-cream uppercase backdrop-blur-sm">
                  {activeLook.bundleDiscountLabel}
                </span>
                <p className="mt-2 font-serif text-2xl font-semibold text-cream">
                  {activeLook.headline}
                </p>
              </div>
            </div>
          </div>

          {/* Pairing Details & One-Click Add */}
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  {activeLook.mood}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                  <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
                  <span>Styled by {BRAND_CONFIG.founder.name}</span>
                </span>
              </div>

              {/* Founder Stylist Quote Box */}
              <div className="mt-4 rounded-2xl border border-blush-border/70 bg-blush/40 p-4">
                <p className="text-sm leading-relaxed text-ink">
                  {activeLook.stylistNote}
                </p>
              </div>

              {/* Paired Pieces List */}
              <div className="mt-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                  Included in this Look ({pairedProducts.length}{" "}
                  {pairedProducts.length === 1 ? "Suite" : "Pieces"})
                </p>
                <div className="mt-3 space-y-3">
                  {pairedProducts.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-ivory p-3 transition hover:border-gold/60"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-silk">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <button
                            type="button"
                            onClick={() => setQuickViewProduct(item)}
                            className="text-left font-serif text-lg font-semibold text-ink hover:text-gold-dark"
                          >
                            {item.name}
                          </button>
                          <p className="text-xs text-muted">
                            {item.category} • {item.weight}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-ink">
                        {formatINR(item.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-7 flex flex-col gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-muted">Complete Look Total</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-semibold text-ink">
                    {formatINR(bundleTotal)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-dark">
                    <Check className="h-3.5 w-3.5" />
                    Free keepsake box included
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddCompleteLook}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-cream shadow-sm transition hover:bg-taupe"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add Complete Look to Bag</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
