"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { Loader2, Upload, X } from "lucide-react";
import {
  saveProductToFirestore,
  uploadImageToFirebaseStorage,
} from "@/lib/firebase/service";
import type { Product, ProductCategory } from "@/types/jewelry";

interface ProductEditorModalProps {
  product: Product | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

const STUDIO_IMAGES = [
  "/images/product-necklaces.jpg",
  "/images/product-earrings.jpg",
  "/images/product-rings.jpg",
  "/images/product-bracelets.jpg",
  "/images/product-solstice-choker.jpg",
  "/images/product-serene-huggies.jpg",
  "/images/product-promise-band.jpg",
  "/images/hero-silk-jewelry.jpg",
];

const CATEGORIES: Exclude<ProductCategory, "All">[] = [
  "Necklaces",
  "Earrings",
  "Rings",
  "Bracelets",
];

const BADGES: Array<"" | NonNullable<Product["badge"]>> = [
  "",
  "Signature",
  "Bestseller",
  "Gift Favorite",
  "New Arrival",
];

export function ProductEditorModal({
  product,
  onClose,
  onSaved,
}: ProductEditorModalProps) {
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [category, setCategory] = useState<Exclude<ProductCategory, "All">>(
    product?.category ?? "Necklaces"
  );
  const [price, setPrice] = useState(String(product?.price ?? 999));
  const [compareAtPrice, setCompareAtPrice] = useState(
    product?.compareAtPrice ? String(product.compareAtPrice) : ""
  );
  const [badge, setBadge] = useState<"" | NonNullable<Product["badge"]>>(
    product?.badge ?? ""
  );
  const [image, setImage] = useState(
    product?.image ?? "/images/product-necklaces.jpg"
  );
  const [shortDescription, setShortDescription] = useState(
    product?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(product?.description ?? "");
  const [material, setMaterial] = useState(
    product?.material ?? "316L Surgical Stainless Steel + 18k PVD Gold"
  );
  const [finish, setFinish] = useState(
    product?.finish ?? "Mirror Champagne Gold"
  );
  const [weight, setWeight] = useState(product?.weight ?? "4.0 g");
  const [antiTarnishWarranty, setAntiTarnishWarranty] = useState(
    product?.antiTarnishWarranty ?? "2-Year Anti-Tarnish Shine Guarantee"
  );
  const [inStock, setInStock] = useState(product?.inStock ?? true);
  const [featured, setFeatured] = useState(product?.featured ?? true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadImageToFirebaseStorage(file, "products");
      setImage(url);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Upload failed: ${err.message}. You can paste an image URL or choose a studio photo below.`
          : "Image upload failed."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const parsedPrice = Math.max(1, Number(price) || 999);
      const parsedCompare = compareAtPrice.trim()
        ? Number(compareAtPrice)
        : undefined;

      await saveProductToFirestore({
        id: product?.id,
        name: name.trim(),
        slug:
          slug.trim() ||
          name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-"),
        category,
        price: parsedPrice,
        compareAtPrice:
          parsedCompare && parsedCompare > parsedPrice
            ? parsedCompare
            : undefined,
        badge: badge || undefined,
        rating: product?.rating ?? 5.0,
        reviewCount: product?.reviewCount ?? 0,
        shortDescription: shortDescription.trim(),
        description: description.trim() || shortDescription.trim(),
        material: material.trim(),
        finish: finish.trim(),
        weight: weight.trim(),
        antiTarnishWarranty: antiTarnishWarranty.trim(),
        image: image.trim() || "/images/product-necklaces.jpg",
        inStock,
        featured,
        createdAt: product?.createdAt,
      });

      onSaved(
        product
          ? `Updated "${name.trim()}" in Firebase.`
          : `Added "${name.trim()}" — live on the website now!`
      );
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? `Could not save to Firestore: ${err.message}`
          : "Failed to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product ? "Edit Product" : "Add New Product"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-gold/45 bg-cream p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Firebase Live Catalog
            </p>
            <h2 className="font-serif text-3xl font-semibold text-ink">
              {product ? `Edit: ${product.name}` : "Add New Jewellery Piece"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-ivory text-ink hover:border-gold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {error && (
            <div className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900">
              {error}
            </div>
          )}

          {/* Core Identity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Celeste Star Layered Necklace"
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="auto-generated-if-empty"
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value as Exclude<ProductCategory, "All">
                  )
                }
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Highlight Badge
              </label>
              <select
                value={badge}
                onChange={(e) =>
                  setBadge(
                    e.target.value as "" | NonNullable<Product["badge"]>
                  )
                }
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              >
                {BADGES.map((b) => (
                  <option key={b || "none"} value={b}>
                    {b || "No Badge"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                min={1}
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Compare-at MRP (₹, optional)
              </label>
              <input
                type="number"
                min={0}
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                placeholder="e.g. 1599"
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Image Upload & Preview */}
          <div className="rounded-2xl border border-hairline bg-ivory p-4">
            <label className="mb-2 block text-xs font-semibold text-ink">
              Product Image (Upload to Firebase Storage, paste URL, or pick
              preset)
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-hairline bg-silk">
                <Image
                  src={image || "/images/product-necklaces.jpg"}
                  alt="Preview"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blush-border bg-blush px-4 py-2 text-xs font-semibold text-ink hover:bg-blush-hover">
                    {uploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {uploading
                        ? "Uploading..."
                        : "Upload Photo to Firebase Storage"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://... or /images/product-necklaces.jpg"
                  className="w-full rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink focus:border-gold focus:outline-none"
                />

                <div className="flex flex-wrap gap-1.5">
                  {STUDIO_IMAGES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setImage(preset)}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-medium ${
                        image === preset
                          ? "border-gold bg-blush text-ink"
                          : "border-hairline bg-cream text-muted hover:text-ink"
                      }`}
                    >
                      {preset.replace("/images/", "").replace(".jpg", "")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Short Summary *
              </label>
              <input
                type="text"
                required
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="One-line highlight shown on product cards"
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Full Story &amp; Sizing Details
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed description, chain length / hoop size, and styling tips"
                className="w-full resize-none rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Material
              </label>
              <input
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs text-ink focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Finish &amp; Dimensions
              </label>
              <input
                type="text"
                value={finish}
                onChange={(e) => setFinish(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs text-ink focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Weight
              </label>
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs text-ink focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Warranty Promise
              </label>
              <input
                type="text"
                value={antiTarnishWarranty}
                onChange={(e) => setAntiTarnishWarranty(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs text-ink focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 rounded-2xl border border-hairline bg-ivory px-4 py-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="h-4 w-4 accent-ink"
              />
              <span>In Stock (Available for Booking)</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-ink"
              />
              <span>Featured Piece</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-hairline pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-hairline bg-ivory px-6 py-2.5 text-xs font-semibold text-taupe hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-2.5 text-xs font-semibold text-cream transition hover:bg-taupe disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{product ? "Update Product" : "Publish Product"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
