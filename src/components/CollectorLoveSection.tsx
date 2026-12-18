"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  BadgeCheck,
  Clock,
  MessageSquarePlus,
  Sparkles,
  Star,
  ThumbsUp,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import type { Product, ProductCategory } from "@/types/jewelry";
import { SparkleIcon } from "./AtomaLogo";

type ReviewSortMode = "helpful" | "highest" | "recent";

const CATEGORY_TABS: ProductCategory[] = [
  "All",
  "Necklaces",
  "Earrings",
  "Rings",
  "Bracelets",
];

function StarRow({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const iconClass = size === "md" ? "h-5 w-5" : "h-3.5 w-3.5";
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${iconClass} ${
            star <= Math.round(rating)
              ? "fill-gold text-gold-dark"
              : "text-hairline"
          }`}
        />
      ))}
    </div>
  );
}

function InteractiveStarPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-hairline bg-ivory px-3 py-2">
      <span className="text-xs font-medium text-taupe">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            aria-label={`Rate ${label} ${star} out of 5`}
            className="p-0.5 transition hover:scale-110"
          >
            <Star
              className={`h-4 w-4 ${
                star <= value
                  ? "fill-gold text-gold-dark"
                  : "text-hairline hover:text-gold"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function CollectorLoveSection({ products: initialProducts }: { products: Product[] }) {
  const {
    products: liveProducts,
    reviews,
    helpfulIds,
    addReview,
    toggleHelpful,
    setQuickViewProduct,
  } = useStore();

  const products = liveProducts.length > 0 ? liveProducts : initialProducts;

  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [selectedFilterProductId, setSelectedFilterProductId] =
    useState<string>("all");
  const [selectedStarFilter, setSelectedStarFilter] = useState<number | null>(
    null
  );
  const [sortMode, setSortMode] = useState<ReviewSortMode>("helpful");
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Review submission state (always targets a specific separate product)
  const [authorName, setAuthorName] = useState("");
  const [authorCity, setAuthorCity] = useState("");
  const [formProductId, setFormProductId] = useState<string>(
    products[0]?.id ?? ""
  );
  const [occasion, setOccasion] = useState("Daily Wear");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewQuote, setReviewQuote] = useState("");
  const [overallRating, setOverallRating] = useState(5);
  const [shineRating, setShineRating] = useState(5);
  const [comfortRating, setComfortRating] = useState(5);
  const [stylingRating, setStylingRating] = useState(5);
  const [packagingRating, setPackagingRating] = useState(5);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const { ratingSummary } = BRAND_CONFIG;

  const liveStats = useMemo(() => {
    const total = reviews.length || 1;
    const avgScore =
      reviews.reduce((sum, r) => sum + r.rating, 0) / total;
    const fourPlusCount = reviews.filter((r) => r.rating >= 4).length;
    const recommendPct = Math.round((fourPlusCount / total) * 100);

    const distribution = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter(
        (r) => Math.round(r.rating) === stars
      ).length;
      const percent = Math.round((count / total) * 100);
      return { stars, count, percent };
    });

    const attrAvg = (key: "shine" | "comfort" | "styling" | "packaging") =>
      reviews.reduce((sum, r) => sum + r.attributes[key], 0) / total;

    const subRatings = ratingSummary.subRatings.map((item) => ({
      ...item,
      score: attrAvg(
        item.id as "shine" | "comfort" | "styling" | "packaging"
      ),
    }));

    return {
      overallScore: avgScore,
      totalReviews: reviews.length,
      recommendPercent: recommendPct,
      distribution,
      subRatings,
    };
  }, [reviews, ratingSummary.subRatings]);

  const filteredReviews = useMemo(() => {
    const filtered = reviews.filter((review) => {
      if (
        selectedFilterProductId !== "all" &&
        review.productId !== selectedFilterProductId
      ) {
        return false;
      }
      if (
        selectedCategory !== "All" &&
        review.category !== selectedCategory
      ) {
        return false;
      }
      if (
        selectedStarFilter !== null &&
        Math.round(review.rating) !== selectedStarFilter
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortMode === "helpful") {
      sorted.sort((a, b) => b.helpfulCount - a.helpfulCount);
    } else if (sortMode === "highest") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [
    reviews,
    selectedFilterProductId,
    selectedCategory,
    selectedStarFilter,
    sortMode,
  ]);

  const activeFilterProduct = useMemo(
    () => products.find((p) => p.id === selectedFilterProductId) ?? null,
    [products, selectedFilterProductId]
  );

  const handleOpenWriteForm = () => {
    if (selectedFilterProductId !== "all") {
      setFormProductId(selectedFilterProductId);
    }
    setIsFormOpen((prev) => !prev);
    setSubmitSuccess(null);
  };

  const handleSubmitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authorName.trim() || !reviewQuote.trim() || !formProductId) return;

    const chosenProduct =
      products.find((p) => p.id === formProductId) ?? products[0];

    addReview({
      author: authorName.trim(),
      city: authorCity.trim() || "Verified Buyer",
      verified: true,
      productId: chosenProduct.id,
      pieceName: chosenProduct.name,
      category: chosenProduct.category,
      occasion: occasion.trim() || "Everyday Elegance",
      wearDuration: "Recent Purchase",
      title: reviewTitle.trim() || `Loved my ${chosenProduct.name}`,
      quote: reviewQuote.trim(),
      rating: overallRating,
      attributes: {
        shine: shineRating,
        comfort: comfortRating,
        styling: stylingRating,
        packaging: packagingRating,
      },
    });

    // Focus the feed cleanly on that separate product so the user immediately sees their product review
    setSelectedFilterProductId(chosenProduct.id);
    setSelectedCategory("All");
    setSelectedStarFilter(null);
    setSortMode("recent");
    setAuthorName("");
    setAuthorCity("");
    setReviewTitle("");
    setReviewQuote("");
    setIsFormOpen(false);
    setSubmitSuccess(chosenProduct.name);
  };

  return (
    <section
      id="community-love"
      className="border-b border-hairline bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
            <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
            <span>Verified Collector Ratings &amp; Reviews</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Rated Across Every Detail
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-taupe sm:text-base">
            Inspect ratings by separate jewellery piece across shine, comfort,
            styling, and keepsake packaging—or write a review for your specific
            piece.
          </p>
        </div>

        {/* Multi-Dimensional Rating Dashboard */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Overall Score + Star Breakdown + Quality Sub-Ratings */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-gold/40 bg-cream p-6 card-silk-shadow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                    Overall Score
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-serif text-5xl font-semibold text-ink">
                      {liveStats.overallScore.toFixed(1)}
                    </span>
                    <span className="text-sm text-muted">/ 5.0</span>
                  </div>
                  <div className="mt-2">
                    <StarRow rating={liveStats.overallScore} size="md" />
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    Based on{" "}
                    <strong className="text-ink">
                      {liveStats.totalReviews}
                    </strong>{" "}
                    verified customer reviews
                  </p>
                </div>

                <div className="rounded-2xl border border-blush-border bg-blush/65 px-3.5 py-2.5 text-center">
                  <p className="font-serif text-2xl font-semibold text-ink">
                    {liveStats.recommendPercent}%
                  </p>
                  <p className="text-[10px] font-semibold tracking-wider text-taupe uppercase">
                    Would Gift Again
                  </p>
                </div>
              </div>

              {/* Clickable Star Distribution Bars */}
              <div className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-muted uppercase">
                  <span>Star Rating Filter</span>
                  {selectedStarFilter !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedStarFilter(null)}
                      className="text-gold-dark hover:underline"
                    >
                      Clear ({selectedStarFilter}★)
                    </button>
                  )}
                </div>

                {liveStats.distribution.map((row) => {
                  const isActive = selectedStarFilter === row.stars;
                  return (
                    <button
                      key={row.stars}
                      type="button"
                      disabled={row.count === 0}
                      onClick={() =>
                        setSelectedStarFilter(isActive ? null : row.stars)
                      }
                      className={`flex w-full items-center gap-3 rounded-xl px-2 py-1 text-left transition ${
                        isActive
                          ? "bg-blush/70"
                          : row.count > 0
                            ? "hover:bg-ivory"
                            : "opacity-50 cursor-default"
                      }`}
                    >
                      <span className="w-8 text-xs font-semibold text-ink">
                        {row.stars} ★
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-silk">
                        <div
                          className="h-full rounded-full bg-gold-metallic"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-xs text-muted">
                        {row.percent}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category / Attribute Sub-Ratings Card */}
            <div className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-dark" />
                <h3 className="font-serif text-xl font-semibold text-ink">
                  Craft &amp; Experience Ratings
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {liveStats.subRatings.map((metric) => (
                  <div key={metric.id}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-ink">
                        {metric.label}
                      </span>
                      <span className="font-semibold text-gold-dark">
                        {metric.score.toFixed(1)} / 5
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-blush/45">
                      <div
                        className="h-full rounded-full bg-gold-metallic"
                        style={{ width: `${(metric.score / 5) * 100}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-muted">{metric.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Separate Product Selector + Filter Bar + Write Review + Reviews */}
          <div className="lg:col-span-8">
            <div className="space-y-4 rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
              {/* Separate Product Selector Row */}
              <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <label
                    htmlFor="separate-product-filter"
                    className="block text-[11px] font-semibold tracking-[0.18em] text-gold-dark uppercase"
                  >
                    Filter Reviews by Separate Product
                  </label>
                  <select
                    id="separate-product-filter"
                    value={selectedFilterProductId}
                    onChange={(e) => {
                      setSelectedFilterProductId(e.target.value);
                      setSelectedCategory("All");
                    }}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs font-medium text-ink focus:border-gold focus:outline-none sm:max-w-sm"
                  >
                    <option value="all">
                      All Atoma Pieces ({reviews.length} reviews)
                    </option>
                    {products.map((product) => {
                      const count = reviews.filter(
                        (r) => r.productId === product.id
                      ).length;
                      return (
                        <option key={product.id} value={product.id}>
                          {product.name} ({count}{" "}
                          {count === 1 ? "review" : "reviews"})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="flex items-center gap-2.5 self-start sm:self-end">
                  <select
                    aria-label="Sort reviews"
                    value={sortMode}
                    onChange={(e) =>
                      setSortMode(e.target.value as ReviewSortMode)
                    }
                    className="rounded-full border border-hairline bg-ivory px-3.5 py-2 text-xs font-medium text-ink focus:border-gold focus:outline-none"
                  >
                    <option value="helpful">Most Helpful</option>
                    <option value="highest">Highest Rated</option>
                    <option value="recent">Most Recent</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleOpenWriteForm}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blush px-4 py-2 text-xs font-semibold text-ink border border-blush-border transition hover:bg-blush-hover"
                  >
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>
                      {isFormOpen
                        ? "Close Form"
                        : activeFilterProduct
                          ? `Review ${activeFilterProduct.name.split(" ")[0]}`
                          : "Write a Review"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Category Tabs (shown when browsing All Pieces) */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {CATEGORY_TABS.map((tab) => {
                    const active =
                      selectedCategory === tab &&
                      selectedFilterProductId === "all";
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          setSelectedFilterProductId("all");
                          setSelectedCategory(tab);
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "bg-ink text-cream"
                            : "border border-blush-border bg-blush/45 text-ink hover:bg-blush"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {activeFilterProduct && (
                  <button
                    type="button"
                    onClick={() => setSelectedFilterProductId("all")}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:underline"
                  >
                    <span>Showing: {activeFilterProduct.name}</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {submitSuccess && (
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-gold/50 bg-blush/50 px-4 py-3 text-xs font-medium text-ink">
                <span>
                  Thank you! Your verified review for{" "}
                  <strong>{submitSuccess}</strong> has been published below.
                </span>
                <button
                  type="button"
                  onClick={() => setSubmitSuccess(null)}
                  aria-label="Dismiss notification"
                  className="text-taupe hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Interactive Write-a-Review Panel (Strictly Per Separate Product) */}
            {isFormOpen && (
              <form
                onSubmit={handleSubmitReview}
                className="mt-5 rounded-3xl border border-gold/45 bg-cream p-6 card-silk-shadow"
              >
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Write a Review for a Specific Piece
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Choose the exact Atoma piece you purchased and rate its shine,
                  comfort, styling, and gift packaging.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="review-product-select"
                      className="mb-1 block text-[11px] font-semibold text-taupe uppercase"
                    >
                      Select Piece *
                    </label>
                    <select
                      id="review-product-select"
                      required
                      value={formProductId}
                      onChange={(e) => setFormProductId(e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-ivory px-4 py-2.5 text-xs font-medium text-ink focus:border-gold focus:outline-none"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="review-occasion-input"
                      className="mb-1 block text-[11px] font-semibold text-taupe uppercase"
                    >
                      Occasion
                    </label>
                    <input
                      id="review-occasion-input"
                      type="text"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      placeholder="e.g. Daily Wear, Wedding Gift"
                      className="w-full rounded-xl border border-hairline bg-ivory px-4 py-2.5 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                  </div>

                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Your Name *"
                    className="rounded-xl border border-hairline bg-ivory px-4 py-2.5 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    value={authorCity}
                    onChange={(e) => setAuthorCity(e.target.value)}
                    placeholder="City (e.g. Mumbai, Delhi)"
                    className="rounded-xl border border-hairline bg-ivory px-4 py-2.5 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                  />
                </div>

                {/* Multi-type star pickers */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  <InteractiveStarPicker
                    label="Overall"
                    value={overallRating}
                    onChange={setOverallRating}
                  />
                  <InteractiveStarPicker
                    label="Shine"
                    value={shineRating}
                    onChange={setShineRating}
                  />
                  <InteractiveStarPicker
                    label="Comfort"
                    value={comfortRating}
                    onChange={setComfortRating}
                  />
                  <InteractiveStarPicker
                    label="Styling"
                    value={stylingRating}
                    onChange={setStylingRating}
                  />
                  <InteractiveStarPicker
                    label="Gift Box"
                    value={packagingRating}
                    onChange={setPackagingRating}
                  />
                </div>

                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Review headline (e.g. Lightweight & luminous!)"
                  className="mt-4 w-full rounded-xl border border-hairline bg-ivory px-4 py-2.5 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                />

                <textarea
                  required
                  rows={3}
                  value={reviewQuote}
                  onChange={(e) => setReviewQuote(e.target.value)}
                  placeholder="Tell others how this piece feels, wears, and shines..."
                  className="mt-3 w-full resize-none rounded-xl border border-hairline bg-ivory px-4 py-2.5 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                />

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="rounded-full border border-hairline bg-ivory px-5 py-2 text-xs font-medium text-taupe hover:text-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-ink px-6 py-2 text-xs font-semibold text-cream transition hover:bg-taupe"
                  >
                    Publish Piece Review
                  </button>
                </div>
              </form>
            )}

            {/* Review Cards List */}
            {filteredReviews.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredReviews.map((review) => {
                  const linkedProduct = products.find(
                    (p) => p.id === review.productId
                  );
                  const votedHelpful = helpfulIds.includes(review.id);

                  return (
                    <article
                      key={review.id}
                      className="flex flex-col justify-between rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow transition hover:border-gold/50"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <StarRow rating={review.rating} />
                            <span className="text-xs font-semibold text-ink">
                              {review.rating.toFixed(1)}
                            </span>
                          </div>
                          <span className="rounded-full border border-blush-border/70 bg-blush/65 px-3 py-0.5 text-[11px] font-medium text-ink">
                            {review.occasion}
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink">
                          {review.title}
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-taupe sm:text-[13px]">
                          &ldquo;{review.quote}&rdquo;
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          <span className="rounded-lg border border-hairline bg-ivory px-2.5 py-1 text-[10px] font-medium text-taupe">
                            Shine:{" "}
                            <strong className="text-ink">
                              {review.attributes.shine}/5
                            </strong>
                          </span>
                          <span className="rounded-lg border border-hairline bg-ivory px-2.5 py-1 text-[10px] font-medium text-taupe">
                            Comfort:{" "}
                            <strong className="text-ink">
                              {review.attributes.comfort}/5
                            </strong>
                          </span>
                          <span className="rounded-lg border border-hairline bg-ivory px-2.5 py-1 text-[10px] font-medium text-taupe">
                            Style:{" "}
                            <strong className="text-ink">
                              {review.attributes.styling}/5
                            </strong>
                          </span>
                          <span className="rounded-lg border border-hairline bg-ivory px-2.5 py-1 text-[10px] font-medium text-taupe">
                            Gift Box:{" "}
                            <strong className="text-ink">
                              {review.attributes.packaging}/5
                            </strong>
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 border-t border-hairline pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-serif text-base font-semibold text-ink">
                                {review.author}
                              </span>
                              {review.verified && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-gold-dark">
                                  <BadgeCheck className="h-3.5 w-3.5" />
                                  Verified
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-muted">
                              {review.city} • {review.dateLabel}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleHelpful(review.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                              votedHelpful
                                ? "border-gold bg-blush text-ink"
                                : "border-hairline bg-ivory text-taupe hover:border-gold hover:text-ink"
                            }`}
                          >
                            <ThumbsUp className="h-3 w-3" />
                            <span>Helpful ({review.helpfulCount})</span>
                          </button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          {linkedProduct ? (
                            <button
                              type="button"
                              onClick={() =>
                                setQuickViewProduct(linkedProduct, "reviews")
                              }
                              className="font-medium text-gold-dark hover:underline"
                            >
                              Piece: {review.pieceName} →
                            </button>
                          ) : (
                            <span className="font-medium text-gold-dark">
                              Piece: {review.pieceName}
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1 text-muted">
                            <Clock className="h-3 w-3" />
                            {review.wearDuration}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 rounded-3xl border border-hairline bg-cream p-10 text-center">
                <p className="font-serif text-2xl font-semibold text-ink">
                  No reviews match that filter
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFilterProductId("all");
                    setSelectedCategory("All");
                    setSelectedStarFilter(null);
                  }}
                  className="mt-4 rounded-full bg-blush px-5 py-2 text-xs font-semibold text-ink border border-blush-border"
                >
                  Show All Reviews
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
