"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Award,
  Check,
  ChevronRight,
  Gem,
  Heart,
  LayoutDashboard,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import { AtomaAMonogram, SparkleIcon } from "./AtomaLogo";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

const SIDEBAR_LINKS = [
  {
    label: "Curated Looks",
    sub: "Occasion styling by Pooja Pathak",
    href: "#style-attractions",
    icon: Sparkles,
  },
  {
    label: "Shop All Pieces",
    sub: "Anti-tarnish 18k PVD collection",
    href: "#collections",
    icon: Gem,
  },
  {
    label: "Ratings & Reviews",
    sub: "4.9 ★ verified wearer feedback",
    href: "#community-love",
    icon: Star,
  },
  {
    label: "Founder: Pooja Pathak",
    sub: "Meet our Creative Director",
    href: "#founder",
    icon: Award,
  },
  {
    label: "What is Atoma?",
    sub: "Brand story & meaning",
    href: "#brand-story",
    icon: Heart,
  },
];

const CATEGORY_QUICK_PICKS = [
  "Necklaces",
  "Earrings",
  "Rings",
  "Bracelets",
] as const;

export function MobileSidebar({
  open,
  onClose,
  onOpenSearch,
}: MobileSidebarProps) {
  const {
    totalItems,
    wishlist,
    promoCode,
    applyPromoCode,
    setBagOpen,
    setSearchQuery,
    setShowWishlistOnly,
  } = useStore();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isPromoApplied = promoCode === BRAND_CONFIG.promo.code;

  const handleCategoryJump = (category: string) => {
    setSearchQuery(category);
    onClose();
    const el = document.getElementById("collections");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Sidebar"
      className="fixed inset-0 z-50 flex md:hidden"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
      />

      {/* Sliding Champagne-Cream Drawer */}
      <aside className="animate-slide-in-left relative z-10 flex h-full w-[86%] max-w-sm flex-col border-r border-gold/40 bg-cream shadow-2xl">
        {/* Luxury Top Brand Header */}
        <div className="flex items-center justify-between border-b border-gold/30 bg-ink px-5 py-4 text-cream">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-ink shadow-sm">
              <AtomaAMonogram className="h-9 w-9" darkBackdrop />
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold leading-none text-cream">
                {BRAND_CONFIG.name}
                <sup className="ml-0.5 text-[10px] font-sans text-gold-light">
                  {BRAND_CONFIG.trademark}
                </sup>
              </p>
              <p className="mt-1 text-[9px] tracking-[0.24em] text-gold-light uppercase">
                {BRAND_CONFIG.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation sidebar"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-cream/10 text-cream transition hover:bg-cream/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Promo Highlight Card */}
          <div className="rounded-2xl border border-blush-border bg-gradient-to-br from-ivory to-blush/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-gold-dark uppercase">
                <Tag className="h-3.5 w-3.5" />
                Code {BRAND_CONFIG.promo.code}
              </span>
              <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
            </div>
            <p className="mt-1 text-xs font-medium text-ink">
              Get <strong>10% OFF</strong> + Free Shipping over ₹999
            </p>
            <button
              type="button"
              onClick={() => applyPromoCode(BRAND_CONFIG.promo.code)}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-[11px] font-semibold text-cream transition hover:bg-taupe"
            >
              {isPromoApplied ? (
                <>
                  <Check className="h-3 w-3 text-gold-light" />
                  <span>10% OFF Applied to Bag</span>
                </>
              ) : (
                <span>Tap to Apply 10% OFF</span>
              )}
            </button>
          </div>

          {/* Primary Navigation Links */}
          <div>
            <p className="mb-2.5 text-[10px] font-semibold tracking-[0.22em] text-muted uppercase">
              Explore Maison Atoma
            </p>
            <nav className="space-y-2" aria-label="Mobile Drawer Navigation">
              {SIDEBAR_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-ivory px-3.5 py-3 transition hover:border-gold/60 hover:bg-blush/35"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blush-border bg-blush/60 text-ink">
                        <Icon className="h-4 w-4 text-gold-dark" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-muted">{item.sub}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Quick Category Grid */}
          <div>
            <p className="mb-2.5 text-[10px] font-semibold tracking-[0.22em] text-muted uppercase">
              Shop by Category
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORY_QUICK_PICKS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryJump(cat)}
                  className="rounded-xl border border-blush-border bg-blush/45 px-3 py-2.5 text-left text-xs font-semibold text-ink transition hover:bg-blush"
                >
                  {cat} →
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Bottom Actions Footer */}
        <div className="space-y-2.5 border-t border-hairline bg-ivory px-5 py-4">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              className="rounded-xl border border-hairline bg-cream py-2 text-[11px] font-semibold text-ink hover:border-gold"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => {
                setShowWishlistOnly(true);
                onClose();
                const el = document.getElementById("collections");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-xl border border-hairline bg-cream py-2 text-[11px] font-semibold text-ink hover:border-gold"
            >
              Saved ({wishlist.length})
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                setBagOpen(true);
              }}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-gold/50 bg-blush py-2 text-[11px] font-semibold text-ink"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Bag ({totalItems})
            </button>
          </div>

          <a
            href={buildWhatsAppBookingUrl(
              `Hello Atoma (${BRAND_CONFIG.founder.name}'s Team)! I'd like to explore and book jewelry. (Code: ${BRAND_CONFIG.promo.code} for 10% OFF)`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-800"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Booking ({BRAND_CONFIG.whatsapp.raw})</span>
          </a>

          <Link
            href="/dashboard"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-1.5 rounded-full border border-gold/40 bg-cream py-2 text-[11px] font-semibold text-ink hover:bg-blush/50"
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-gold-dark" />
            <span>Open Owner Dashboard</span>
          </Link>

          <p className="text-center text-[10px] text-muted">
            Curated by <strong className="text-ink">{BRAND_CONFIG.founder.name}</strong> •
            Anti-Tarnish 18k PVD Gold
          </p>
        </div>
      </aside>
    </div>
  );
}
