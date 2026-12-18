"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Heart,
  MessageCircle,
  MessageSquarePlus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  ThumbsUp,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/currency";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";

export function ProductModal() {
  const {
    quickViewProduct,
    quickViewTab,
    setQuickViewProduct,
    setQuickViewTab,
    addToCart,
    toggleWishlist,
    isWishlisted,
    reviews,
    addReview,
    toggleHelpful,
    helpfulIds,
    siteSettings,
    recordBookingOrder,
  } = useStore();

  const [showWriteForm, setShowWriteForm] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [authorCity, setAuthorCity] = useState("");
  const [occasion, setOccasion] = useState("Daily Wear");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewQuote, setReviewQuote] = useState("");
  const [overallRating, setOverallRating] = useState(5);
  const [shineRating, setShineRating] = useState(5);
  const [comfortRating, setComfortRating] = useState(5);
  const [submittedNote, setSubmittedNote] = useState(false);

  const productReviews = useMemo(() => {
    if (!quickViewProduct) return [];
    return reviews.filter((r) => r.productId === quickViewProduct.id);
  }, [quickViewProduct, reviews]);

  if (!quickViewProduct) return null;

  const productRating =
    productReviews.length > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) /
        productReviews.length
      : quickViewProduct.rating;

  const saved = isWishlisted(quickViewProduct.id);

  const handleClose = () => {
    setShowWriteForm(false);
    setSubmittedNote(false);
    setQuickViewProduct(null);
  };

  const handleProductReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorName.trim() || !reviewQuote.trim()) return;

    addReview({
      author: authorName.trim(),
      city: authorCity.trim() || "Verified Buyer",
      verified: true,
      productId: quickViewProduct.id,
      pieceName: quickViewProduct.name,
      category: quickViewProduct.category,
      occasion: occasion.trim() || "Everyday Elegance",
      wearDuration: "Verified Purchase",
      title: reviewTitle.trim() || `Loved my ${quickViewProduct.name}`,
      quote: reviewQuote.trim(),
      rating: overallRating,
      attributes: {
        shine: shineRating,
        comfort: comfortRating,
        styling: overallRating,
        packaging: 5,
      },
    });

    setAuthorName("");
    setAuthorCity("");
    setReviewTitle("");
    setReviewQuote("");
    setShowWriteForm(false);
    setSubmittedNote(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-[2rem] border border-gold/40 bg-cream shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-cream/95 text-ink transition hover:border-gold"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Column */}
        <div className="relative aspect-square w-full bg-silk md:col-span-5 md:aspect-auto md:min-h-[480px]">
          <Image
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
          />
        </div>

        {/* Details & Separate Product Reviews Column */}
        <div className="flex max-h-[90vh] flex-col overflow-y-auto p-6 sm:p-8 md:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pr-8">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-blush-border bg-blush px-3 py-1 text-[11px] font-semibold tracking-wider text-ink uppercase">
              <Sparkles className="h-3 w-3 text-gold-dark" />
              {quickViewProduct.category}
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink">
              <Star className="h-3.5 w-3.5 fill-gold text-gold-dark" />
              {productRating.toFixed(1)}
              <span className="font-normal text-muted">
                ({productReviews.length}{" "}
                {productReviews.length === 1 ? "review" : "reviews"})
              </span>
            </span>
          </div>

          <h3
            id="product-modal-title"
            className="mt-3 font-serif text-3xl font-semibold text-ink"
          >
            {quickViewProduct.name}
          </h3>

          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-semibold text-ink">
              {formatINR(quickViewProduct.price)}
            </span>
            {quickViewProduct.compareAtPrice && (
              <span className="text-sm text-muted line-through">
                {formatINR(quickViewProduct.compareAtPrice)}
              </span>
            )}
            <span className="rounded-full bg-blush/65 px-2.5 py-0.5 text-[10px] font-semibold text-ink">
              10% OFF with {BRAND_CONFIG.promo.code}
            </span>
          </div>

          {/* Two-Tab Switcher: Details vs Separate Product Reviews */}
          <div className="mt-5 flex gap-2 border-b border-hairline pb-3">
            <button
              type="button"
              onClick={() => setQuickViewTab("details")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                quickViewTab === "details"
                  ? "bg-ink text-cream"
                  : "border border-hairline bg-ivory text-taupe hover:text-ink"
              }`}
            >
              Details &amp; Craft
            </button>
            <button
              type="button"
              onClick={() => setQuickViewTab("reviews")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                quickViewTab === "reviews"
                  ? "bg-ink text-cream"
                  : "border border-hairline bg-ivory text-taupe hover:text-ink"
              }`}
            >
              <Star className="h-3.5 w-3.5 fill-gold text-gold-dark" />
              <span>Piece Reviews ({productReviews.length})</span>
            </button>
          </div>

          {quickViewTab === "details" ? (
            <>
              <p className="mt-4 text-sm leading-relaxed text-taupe">
                {quickViewProduct.description}
              </p>

              <dl className="mt-5 space-y-2 rounded-2xl border border-hairline bg-ivory p-4 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Material</dt>
                  <dd className="text-right font-medium text-ink">
                    {quickViewProduct.material}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Finish</dt>
                  <dd className="text-right font-medium text-ink">
                    {quickViewProduct.finish}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Weight</dt>
                  <dd className="text-right font-medium text-ink">
                    {quickViewProduct.weight}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-gold-dark">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{quickViewProduct.antiTarnishWarranty}</span>
              </div>
            </>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-taupe">
                  Showing reviews only for{" "}
                  <strong className="text-ink">{quickViewProduct.name}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowWriteForm((prev) => !prev);
                    setSubmittedNote(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blush-border bg-blush px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-blush-hover"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  <span>
                    {showWriteForm ? "Cancel" : "Write Review for This Piece"}
                  </span>
                </button>
              </div>

              {submittedNote && (
                <div className="rounded-xl border border-gold/50 bg-blush/50 px-3.5 py-2 text-xs font-medium text-ink">
                  Your review for {quickViewProduct.name} has been added!
                </div>
              )}

              {showWriteForm && (
                <form
                  onSubmit={handleProductReviewSubmit}
                  className="space-y-3 rounded-2xl border border-gold/40 bg-ivory p-4"
                >
                  <p className="text-xs font-semibold text-ink">
                    Reviewing: {quickViewProduct.name}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="Your Name *"
                      className="rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                    <input
                      type="text"
                      value={authorCity}
                      onChange={(e) => setAuthorCity(e.target.value)}
                      placeholder="City (e.g. Mumbai)"
                      className="rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      {
                        label: "Overall",
                        val: overallRating,
                        set: setOverallRating,
                      },
                      { label: "Shine", val: shineRating, set: setShineRating },
                      {
                        label: "Comfort",
                        val: comfortRating,
                        set: setComfortRating,
                      },
                    ].map((picker) => (
                      <div
                        key={picker.label}
                        className="rounded-xl border border-hairline bg-cream px-2.5 py-1.5 text-center"
                      >
                        <p className="text-[10px] font-medium text-muted">
                          {picker.label}
                        </p>
                        <div className="mt-1 flex justify-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => picker.set(star)}
                              aria-label={`Rate ${picker.label} ${star}`}
                            >
                              <Star
                                className={`h-3 w-3 ${
                                  star <= picker.val
                                    ? "fill-gold text-gold-dark"
                                    : "text-hairline"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      placeholder="Occasion (e.g. Daily Wear)"
                      className="rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="Short Headline"
                      className="rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                  </div>

                  <textarea
                    required
                    rows={2}
                    value={reviewQuote}
                    onChange={(e) => setReviewQuote(e.target.value)}
                    placeholder={`Share how ${quickViewProduct.name} feels and shines...`}
                    className="w-full resize-none rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-full bg-ink py-2 text-xs font-semibold text-cream hover:bg-taupe"
                  >
                    Submit Piece Review
                  </button>
                </form>
              )}

              {/* Product-specific reviews list */}
              {productReviews.length > 0 ? (
                <div className="space-y-3">
                  {productReviews.map((review) => {
                    const voted = helpfulIds.includes(review.id);
                    return (
                      <div
                        key={review.id}
                        className="rounded-2xl border border-hairline bg-ivory p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`h-3 w-3 ${
                                  s <= Math.round(review.rating)
                                    ? "fill-gold text-gold-dark"
                                    : "text-hairline"
                                }`}
                              />
                            ))}
                            <span className="text-xs font-semibold text-ink">
                              {review.title}
                            </span>
                          </div>
                          <span className="rounded-full bg-blush/70 px-2.5 py-0.5 text-[10px] font-medium text-ink">
                            {review.occasion}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-taupe">
                          &ldquo;{review.quote}&rdquo;
                        </p>
                        <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted">
                          <span className="inline-flex items-center gap-1 font-medium text-ink">
                            {review.author}
                            {review.verified && (
                              <BadgeCheck className="h-3.5 w-3.5 text-gold-dark" />
                            )}
                            <span className="font-normal text-muted">
                              • {review.wearDuration}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleHelpful(review.id)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                              voted
                                ? "border-gold bg-blush text-ink"
                                : "border-hairline bg-cream text-taupe"
                            }`}
                          >
                            <ThumbsUp className="h-2.5 w-2.5" />
                            {review.helpfulCount}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-hairline bg-ivory p-5 text-center text-xs text-muted">
                  No written reviews yet for this piece — be the first to share
                  your experience above!
                </div>
              )}
            </div>
          )}

          {/* Action Bar */}
          <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct);
                handleClose();
              }}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:bg-taupe"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bag • {formatINR(quickViewProduct.price)}</span>
            </button>

            <a
              href={buildWhatsAppBookingUrl(
                `Hello Atoma! I would like to book *${quickViewProduct.name}* (${formatINR(
                  quickViewProduct.price
                )}). Please share booking details. (Code: ${siteSettings.promoCode} for ${siteSettings.promoDiscountPercent}% OFF)`,
                siteSettings.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                void recordBookingOrder({
                  orderRef: `ATM-${Date.now().toString(36).toUpperCase().slice(-5)}`,
                  items: [
                    {
                      productId: quickViewProduct.id,
                      name: quickViewProduct.name,
                      price: quickViewProduct.price,
                      quantity: 1,
                      image: quickViewProduct.image,
                    },
                  ],
                  subtotal: quickViewProduct.price,
                  promoCode: null,
                  discountPercent: 0,
                  discountAmount: 0,
                  finalTotal: quickViewProduct.price,
                  customerName: "Direct Piece Inquiry",
                  customerPhone: "",
                  customerCity: "",
                  giftNote: "",
                  status: "Pending WhatsApp",
                });
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 px-4 py-3 text-xs font-semibold text-white transition hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Book</span>
            </a>

            <button
              type="button"
              onClick={() => toggleWishlist(quickViewProduct.id)}
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                saved
                  ? "border-blush-border bg-blush text-ink"
                  : "border-hairline bg-ivory text-taupe hover:border-gold hover:text-ink"
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? "fill-ink" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
