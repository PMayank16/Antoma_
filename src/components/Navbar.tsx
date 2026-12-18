"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  Heart,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { INITIAL_PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/currency";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/jewelry";
import { AtomaAMonogram, AtomaWordmark } from "./AtomaLogo";
import { MobileSidebar } from "./MobileSidebar";

const NAV_LINKS = [
  { label: "Curated Looks", href: "#style-attractions" },
  { label: "Shop", href: "#collections" },
  { label: "Reviews", href: "#community-love" },
  { label: "Founder", href: "#founder" },
  { label: "Our Story", href: "#brand-story" },
];

const QUICK_SEARCH_CHIPS = [
  "Necklaces",
  "Hoops",
  "Rings",
  "Bracelets",
  "Under ₹999",
  "Gift",
];

export function Navbar({ products: initialProducts = INITIAL_PRODUCTS }: { products?: Product[] }) {
  const {
    products: liveProducts,
    siteSettings,
    totalItems,
    wishlist,
    promoCode,
    applyPromoCode,
    addToCart,
    setBagOpen,
    setQuickViewProduct,
    searchQuery,
    setSearchQuery,
    showWishlistOnly,
    setShowWishlistOnly,
  } = useStore();

  const products = liveProducts.length > 0 ? liveProducts : initialProducts;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  const isPromoApplied =
    promoCode === siteSettings.promoCode.trim().toUpperCase();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    if (q === "under ₹999" || q === "under 999") {
      return products.filter((p) => p.price <= 999);
    }
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.shortDescription} ${product.material} ${product.badge ?? ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [products, searchQuery]);

  const handlePromoClick = async () => {
    applyPromoCode(siteSettings.promoCode);
    setCopiedJustNow(true);
    try {
      await navigator.clipboard.writeText(siteSettings.promoCode);
    } catch {
      // Clipboard may be restricted; promo is still applied to bag
    }
    window.setTimeout(() => setCopiedJustNow(false), 2600);
  };

  const handleWishlistFilterClick = () => {
    setShowWishlistOnly(!showWishlistOnly);
    const section = document.getElementById("collections");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
    <header className="sticky top-0 z-40 w-full">
      {/* Top Interactive Promo Notification Bar */}
      {siteSettings.showTopBanner && !bannerDismissed && (
        <div className="relative border-b border-gold/35 bg-ink text-cream px-4 py-2.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2.5 pr-7 text-center text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium tracking-wide text-gold-light uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Special Offer</span>
            </span>
            <span className="text-cream/90">
              Use promo code{" "}
              <strong className="font-semibold text-gold-light">
                {siteSettings.promoCode}
              </strong>{" "}
              to get{" "}
              <strong className="text-cream">
                {siteSettings.promoDiscountPercent}% OFF
              </strong>{" "}
              + extra savings on curated sets • Free shipping over ₹
              {siteSettings.freeShippingThreshold}
            </span>

            <button
              type="button"
              onClick={handlePromoClick}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-blush px-3 py-0.5 text-[11px] font-bold tracking-wider text-ink transition hover:bg-blush-hover"
            >
              <span>{siteSettings.promoCode}</span>
              {copiedJustNow || isPromoApplied ? (
                <>
                  <Check className="h-3 w-3 text-gold-dark" />
                  <span>
                    {copiedJustNow
                      ? `Copied & ${siteSettings.promoDiscountPercent}% Applied`
                      : `${siteSettings.promoDiscountPercent}% Applied`}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy &amp; Apply</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss promo notification"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-cream/70 transition hover:bg-cream/10 hover:text-cream"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Glassmorphic Bar */}
      <div className="border-b border-hairline/90 bg-ivory/92 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile menu button + Left nav */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-cream text-ink transition hover:border-gold md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-taupe transition-colors hover:text-gold-dark"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Brand Emblem */}
          <a href="#top" className="focus:outline-none">
            <AtomaWordmark size="md" />
          </a>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search jewelry"
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition ${
                searchOpen
                  ? "border-gold bg-ink text-cream"
                  : "border-hairline bg-cream text-ink hover:border-gold hover:text-gold-dark"
              }`}
            >
              <Search className="h-4 w-4" />
              <span className="hidden lg:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={handleWishlistFilterClick}
              aria-label="View saved wishlist"
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
                showWishlistOnly
                  ? "border-gold bg-blush text-ink"
                  : "border-hairline bg-cream text-ink hover:border-gold hover:text-gold-dark"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${showWishlistOnly ? "fill-ink" : ""}`}
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blush-hover px-1 text-[10px] font-semibold text-ink border border-blush-border">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open shopping bag"
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-gold/40 bg-blush px-4 text-sm font-medium text-ink transition hover:bg-blush-hover"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-semibold text-cream">
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Luxury A-Monogram Search Studio Panel */}
        {searchOpen && (
          <div className="border-t border-gold/30 bg-cream/98 px-4 py-5 shadow-xl sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              {/* Branded A-Logo Search Input */}
              <div className="flex items-center gap-3 rounded-2xl border border-gold/50 bg-ivory px-3.5 py-2.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ink">
                  <AtomaAMonogram className="h-8 w-8" darkBackdrop />
                </div>

                <div className="flex flex-1 items-center gap-2.5">
                  <Search className="h-4 w-4 shrink-0 text-gold-dark" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Atoma necklaces, sculpted hoops, rings, bracelets..."
                    className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
                    autoFocus
                  />
                </div>

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="rounded-full bg-blush/70 px-3 py-1 text-xs font-semibold text-ink hover:bg-blush"
                  >
                    Clear
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search panel"
                  className="rounded-full p-1.5 text-muted hover:bg-blush/50 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick Filter Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Popular:
                </span>
                {QUICK_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSearchQuery(chip)}
                    className="rounded-full border border-blush-border bg-blush/55 px-3 py-1 text-xs font-medium text-ink transition hover:bg-blush"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Live Search Results Preview */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>
                    {searchQuery.trim()
                      ? `${searchResults.length} matching ${
                          searchResults.length === 1 ? "piece" : "pieces"
                        }`
                      : "Featured Atoma Pieces"}
                  </span>
                  <a
                    href="#collections"
                    onClick={() => setSearchOpen(false)}
                    className="font-semibold text-gold-dark hover:underline"
                  >
                    View all in catalog →
                  </a>
                </div>

                {searchResults.length > 0 ? (
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {searchResults.slice(0, 4).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-ivory p-2.5 transition hover:border-gold/60"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setQuickViewProduct(product, "details");
                            setSearchOpen(false);
                          }}
                          className="flex flex-1 items-center gap-3 text-left"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-silk">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-serif text-base font-semibold leading-tight text-ink">
                              {product.name}
                            </p>
                            <div className="mt-0.5 flex items-center gap-2 text-xs">
                              <span className="font-semibold text-ink">
                                {formatINR(product.price)}
                              </span>
                              <span className="inline-flex items-center gap-0.5 text-[11px] text-taupe">
                                <Star className="h-3 w-3 fill-gold text-gold-dark" />
                                {product.rating.toFixed(1)}
                              </span>
                            </div>
                          </div>
                        </button>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product, 1);
                              setSearchOpen(false);
                            }}
                            title="Add to Bag"
                            className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-medium text-cream hover:bg-taupe"
                          >
                            + Bag
                          </button>
                          <a
                            href={buildWhatsAppBookingUrl(
                              `Hello Atoma! I want to book *${product.name}* (${formatINR(product.price)}). Promo code: ${BRAND_CONFIG.promo.code} (10% OFF).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Book directly on WhatsApp"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-700/25 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 rounded-2xl border border-hairline bg-ivory p-4 text-center text-xs text-muted">
                    No pieces found for &ldquo;{searchQuery}&rdquo;. Try
                    &ldquo;Necklaces&rdquo;, &ldquo;Hoops&rdquo;, or
                    &ldquo;Rings&rdquo;.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
    <MobileSidebar
      open={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
      onOpenSearch={() => setSearchOpen(true)}
    />
    </>
  );
}
