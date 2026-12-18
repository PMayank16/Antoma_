"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import {
  deleteOccasionLookFromFirestore,
  saveOccasionLookToFirestore,
  saveSiteSettingsToFirestore,
  uploadImageToFirebaseStorage,
} from "@/lib/firebase/service";
import type { OccasionLookItem, Product, SiteSettings } from "@/types/jewelry";

export function SiteSettingsTab({
  initialSettings,
  onToast,
}: {
  initialSettings: SiteSettings;
  onToast: (msg: string) => void;
}) {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<
    "heroImage" | "founderImage" | null
  >(null);

  const handleImageUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    field: "heroImage" | "founderImage"
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    try {
      const url = await uploadImageToFirebaseStorage(file, "brand");
      setForm((prev) => ({ ...prev, [field]: url }));
    } catch (err) {
      onToast(
        err instanceof Error ? `Upload error: ${err.message}` : "Upload failed"
      );
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettingsToFirestore(form);
      onToast("Site settings, promo, hero & founder saved live to Firebase!");
    } catch (err) {
      onToast(
        err instanceof Error
          ? `Save error: ${err.message}`
          : "Could not save site settings."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Brand & Promo */}
      <div className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow">
        <h3 className="font-serif text-2xl font-semibold text-ink">
          Brand Identity, Promo Code &amp; WhatsApp Desk
        </h3>
        <p className="mt-1 text-xs text-muted">
          Changes saved here update the header, top promo notification bar,
          cart discount, and WhatsApp links in real time.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Brand Name
            </label>
            <input
              type="text"
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Tagline
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Signature Line
            </label>
            <input
              type="text"
              value={form.signature}
              onChange={(e) => setForm({ ...form, signature: e.target.value })}
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Active Promo Code
            </label>
            <input
              type="text"
              value={form.promoCode}
              onChange={(e) =>
                setForm({ ...form, promoCode: e.target.value.toUpperCase() })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm uppercase text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Promo Discount (%)
            </label>
            <input
              type="number"
              min={0}
              max={90}
              value={form.promoDiscountPercent}
              onChange={(e) =>
                setForm({
                  ...form,
                  promoDiscountPercent: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Free Shipping Over (₹)
            </label>
            <input
              type="number"
              min={0}
              value={form.freeShippingThreshold}
              onChange={(e) =>
                setForm({
                  ...form,
                  freeShippingThreshold: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              WhatsApp Number (with 91)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, "");
                const raw = digits.startsWith("91") ? digits.slice(2) : digits;
                setForm({
                  ...form,
                  whatsappNumber: digits,
                  whatsappRaw: raw || digits,
                  whatsappDisplay: digits.startsWith("91")
                    ? `+91 ${raw}`
                    : digits,
                });
              }}
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Support Hours
            </label>
            <input
              type="text"
              value={form.supportHours}
              onChange={(e) =>
                setForm({ ...form, supportHours: e.target.value })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
              <input
                type="checkbox"
                checked={form.showTopBanner}
                onChange={(e) =>
                  setForm({ ...form, showTopBanner: e.target.checked })
                }
                className="h-4 w-4 accent-ink"
              />
              <span>Show Top Promo Notification Bar</span>
            </label>
          </div>
        </div>
      </div>

      {/* Hero & Brand Story */}
      <div className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow">
        <h3 className="font-serif text-2xl font-semibold text-ink">
          Hero Section &amp; Brand Story
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Hero Pill Badge
            </label>
            <input
              type="text"
              value={form.heroBadge}
              onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Hero Title Line 1
            </label>
            <input
              type="text"
              value={form.heroTitlePrefix}
              onChange={(e) =>
                setForm({ ...form, heroTitlePrefix: e.target.value })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Hero Title Gold Accent
            </label>
            <input
              type="text"
              value={form.heroTitleAccent}
              onChange={(e) =>
                setForm({ ...form, heroTitleAccent: e.target.value })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Hero Image URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.heroImage}
                onChange={(e) =>
                  setForm({ ...form, heroImage: e.target.value })
                }
                className="flex-1 rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs text-ink focus:border-gold focus:outline-none"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-blush-border bg-blush px-3 py-2 text-xs font-semibold text-ink">
                {uploadingField === "heroImage" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, "heroImage")}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              About Badge Title
            </label>
            <input
              type="text"
              value={form.aboutBadge}
              onChange={(e) => setForm({ ...form, aboutBadge: e.target.value })}
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-xs font-semibold text-ink">
            What is Atoma? Copy
          </label>
          <textarea
            rows={3}
            value={form.aboutCopy}
            onChange={(e) => setForm({ ...form, aboutCopy: e.target.value })}
            className="w-full resize-none rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Founder Pooja Pathak */}
      <div className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow">
        <h3 className="font-serif text-2xl font-semibold text-ink">
          Founder Spotlight ({form.founderName})
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Founder Name
            </label>
            <input
              type="text"
              value={form.founderName}
              onChange={(e) =>
                setForm({ ...form, founderName: e.target.value })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Founder Role
            </label>
            <input
              type="text"
              value={form.founderRole}
              onChange={(e) =>
                setForm({ ...form, founderRole: e.target.value })
              }
              className="w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Founder Atelier Photo URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.founderImage}
                onChange={(e) =>
                  setForm({ ...form, founderImage: e.target.value })
                }
                className="flex-1 rounded-xl border border-hairline bg-ivory px-3 py-2 text-xs text-ink focus:border-gold focus:outline-none"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-blush-border bg-blush px-3 py-2 text-xs font-semibold text-ink">
                {uploadingField === "founderImage" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, "founderImage")}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Founder Quote
            </label>
            <textarea
              rows={2}
              value={form.founderQuote}
              onChange={(e) =>
                setForm({ ...form, founderQuote: e.target.value })
              }
              className="w-full resize-none rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">
              Founder Story
            </label>
            <textarea
              rows={2}
              value={form.founderStory}
              onChange={(e) =>
                setForm({ ...form, founderStory: e.target.value })
              }
              className="w-full resize-none rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-cream shadow-sm transition hover:bg-taupe disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>Save All Website Settings to Firebase</span>
        </button>
      </div>
    </form>
  );
}

export function CuratedLooksTab({
  looks,
  products,
  onToast,
}: {
  looks: OccasionLookItem[];
  products: Product[];
  onToast: (msg: string) => void;
}) {
  const [occasion, setOccasion] = useState("");
  const [headline, setHeadline] = useState("");
  const [mood, setMood] = useState("Minimalist • Waterproof • Champagne Gold");
  const [stylistNote, setStylistNote] = useState("");
  const [image, setImage] = useState("/images/product-necklaces.jpg");
  const [bundleDiscountLabel, setBundleDiscountLabel] = useState("Curated Edit");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggleProductId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddLook = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!occasion.trim() || !headline.trim()) return;
    setSaving(true);
    try {
      await saveOccasionLookToFirestore({
        occasion: occasion.trim(),
        headline: headline.trim(),
        mood: mood.trim(),
        stylistNote: stylistNote.trim(),
        image: image.trim(),
        bundleDiscountLabel: bundleDiscountLabel.trim() || "Curated Look",
        featuredProductIds:
          selectedIds.length > 0
            ? selectedIds
            : products.slice(0, 2).map((p) => p.id),
      });
      setOccasion("");
      setHeadline("");
      setStylistNote("");
      setSelectedIds([]);
      onToast("New Curated Look published live to Firebase!");
    } catch (err) {
      onToast(
        err instanceof Error ? `Error: ${err.message}` : "Failed to save look."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAddLook}
        className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow"
      >
        <h3 className="font-serif text-2xl font-semibold text-ink">
          Add New Curated Look (Public Attraction)
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            placeholder="Occasion Tab (e.g. Bridal Brunch)"
            className="rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
          />
          <input
            type="text"
            required
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Headline (e.g. Soft Champagne Glow)"
            className="rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
          />
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="Mood tags"
            className="rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
          />
          <input
            type="text"
            value={bundleDiscountLabel}
            onChange={(e) => setBundleDiscountLabel(e.target.value)}
            placeholder="Badge label (e.g. Signature Duo)"
            className="rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
          />
        </div>

        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Lookbook image path or URL"
          className="mt-3 w-full rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-xs text-ink focus:border-gold focus:outline-none"
        />

        <textarea
          rows={2}
          value={stylistNote}
          onChange={(e) => setStylistNote(e.target.value)}
          placeholder="Pooja's styling tip for this occasion..."
          className="mt-3 w-full resize-none rounded-xl border border-hairline bg-ivory px-3.5 py-2 text-sm text-ink focus:border-gold focus:outline-none"
        />

        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold text-ink">
            Select Paired Products:
          </p>
          <div className="flex flex-wrap gap-2">
            {products.map((p) => {
              const checked = selectedIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggleProductId(p.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    checked
                      ? "border-ink bg-ink text-cream"
                      : "border-hairline bg-ivory text-taupe hover:border-gold"
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-xs font-semibold text-cream hover:bg-taupe"
        >
          <Plus className="h-4 w-4" />
          <span>{saving ? "Publishing..." : "Publish Curated Look"}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {looks.map((look) => (
          <div
            key={look.id}
            className="flex flex-col justify-between rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-blush px-3 py-1 text-xs font-semibold text-ink">
                  {look.occasion}
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteOccasionLookFromFirestore(look.id);
                    onToast(`Removed look "${look.occasion}"`);
                  }}
                  aria-label={`Delete ${look.occasion}`}
                  className="text-muted hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <h4 className="mt-3 font-serif text-2xl font-semibold text-ink">
                {look.headline}
              </h4>
              <p className="mt-1 text-xs text-taupe">{look.stylistNote}</p>
            </div>
            <p className="mt-4 text-[11px] font-medium text-gold-dark">
              Includes {look.featuredProductIds.length} product(s)
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
