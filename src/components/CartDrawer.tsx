"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  Check,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/currency";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";

export function CartDrawer() {
  const {
    cart,
    siteSettings,
    isBagOpen,
    setBagOpen,
    subtotal,
    promoCode,
    discountPercent,
    discountAmount,
    finalTotal,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeFromCart,
    clearCart,
    recordBookingOrder,
  } = useStore();

  const [giftNote, setGiftNote] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [lastOrderRef, setLastOrderRef] = useState<string | null>(null);

  const freeShippingThreshold = siteSettings.freeShippingThreshold || 999;

  const whatsappBookingUrl = useMemo(() => {
    const itemLines = cart
      .map(
        ({ product, quantity }, idx) =>
          `${idx + 1}. *${product.name}* x ${quantity} — ${formatINR(
            product.price * quantity
          )}`
      )
      .join("\n");

    const lines = [
      `✨ *New Booking Request — ${siteSettings.brandName}${siteSettings.trademark}*`,
      "",
      "*Selected Jewellery:*",
      itemLines,
      "",
      `Subtotal: ${formatINR(subtotal)}`,
      promoCode
        ? `Promo Applied (${promoCode} • ${discountPercent}% OFF): -${formatINR(
            discountAmount
          )}`
        : `Promo Code Tip: ${siteSettings.promoCode} available for ${siteSettings.promoDiscountPercent}% OFF`,
      `*Final Payable Total: ${formatINR(finalTotal)}*`,
      customerName.trim() ? `Name: ${customerName.trim()}` : "",
      customerPhone.trim() ? `Phone: ${customerPhone.trim()}` : "",
      customerCity.trim() ? `Delivery City: ${customerCity.trim()}` : "",
      giftNote.trim() ? `Gift Note: "${giftNote.trim()}"` : "",
      "",
      "Please confirm availability and payment details for my booking!",
    ].filter(Boolean);

    return buildWhatsAppBookingUrl(
      lines.join("\n"),
      siteSettings.whatsappNumber
    );
  }, [
    cart,
    siteSettings,
    subtotal,
    promoCode,
    discountPercent,
    discountAmount,
    finalTotal,
    customerName,
    customerPhone,
    customerCity,
    giftNote,
  ]);

  if (!isBagOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - finalTotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((finalTotal / freeShippingThreshold) * 100)
  );

  const handlePromoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) {
      setPromoInput("");
    }
  };

  const handleWhatsAppBooking = () => {
    const orderRef = `ATM-${Date.now().toString(36).toUpperCase().slice(-5)}`;
    setLastOrderRef(orderRef);
    void recordBookingOrder({
      orderRef,
      items: cart.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
      })),
      subtotal,
      promoCode,
      discountPercent,
      discountAmount,
      finalTotal,
      customerName: customerName.trim() || "Guest Collector",
      customerPhone: customerPhone.trim(),
      customerCity: customerCity.trim(),
      giftNote: giftNote.trim(),
      status: "Pending WhatsApp",
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-xs"
      onClick={() => setBagOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-hairline bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-gold-dark" />
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Your {siteSettings.brandName} Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-ivory text-ink transition hover:border-gold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-hairline bg-ivory/80 px-6 py-3">
          <p className="text-xs font-medium text-taupe">
            {remainingForFreeShipping === 0
              ? "Complimentary insured shipping & keepsake box unlocked ✨"
              : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-blush/60">
            <div
              className="h-full rounded-full bg-gold-metallic transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blush-border bg-blush/60">
                <Sparkles className="h-6 w-6 text-gold-dark" />
              </div>
              <p className="mt-4 font-serif text-2xl font-semibold text-ink">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted">
                Add any piece to your bag and book directly via WhatsApp (
                {siteSettings.whatsappRaw}) with promo code{" "}
                <strong className="text-ink">{siteSettings.promoCode}</strong>{" "}
                for {siteSettings.promoDiscountPercent}% off.
              </p>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="mt-6 rounded-full bg-ink px-6 py-2.5 text-xs font-medium text-cream transition hover:bg-taupe"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-700/25 bg-emerald-50/80 px-4 py-3 text-xs text-emerald-950">
                <p className="flex items-center gap-1.5 font-semibold">
                  <MessageCircle className="h-4 w-4 text-emerald-700" />
                  <span>Direct WhatsApp Booking Ready</span>
                </p>
                <p className="mt-0.5 text-[11px] text-emerald-900/85">
                  Tap <strong>Book on WhatsApp</strong> below to save your
                  booking &amp; message{" "}
                  <strong>{siteSettings.whatsappDisplay}</strong>.
                </p>
              </div>

              {lastOrderRef && (
                <div className="rounded-2xl border border-gold/50 bg-blush/50 px-4 py-2.5 text-xs text-ink">
                  Booking Reference <strong>{lastOrderRef}</strong> recorded!
                  Complete your message in WhatsApp.
                </div>
              )}

              {cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 rounded-2xl border border-hairline bg-ivory p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-silk">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-base font-semibold leading-snug text-ink">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-muted">
                          {product.finish}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-muted transition hover:text-ink"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-hairline bg-cream">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-taupe hover:text-ink"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold text-ink">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-taupe hover:text-ink"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-ink">
                        {formatINR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-gold/40 bg-ivory p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Tag className="h-3.5 w-3.5 text-gold-dark" />
                    <span>Promo Code</span>
                  </span>
                  {!promoCode && (
                    <button
                      type="button"
                      onClick={() => {
                        const res = applyPromoCode(siteSettings.promoCode);
                        setPromoFeedback(res);
                      }}
                      className="rounded-full bg-blush px-2.5 py-0.5 text-[10px] font-semibold text-ink border border-blush-border hover:bg-blush-hover"
                    >
                      Tap to Apply {siteSettings.promoCode} (
                      {siteSettings.promoDiscountPercent}% OFF)
                    </button>
                  )}
                </div>

                {promoCode ? (
                  <div className="mt-2.5 flex items-center justify-between rounded-xl border border-gold/50 bg-blush/50 px-3 py-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                      <Check className="h-3.5 w-3.5 text-gold-dark" />
                      {promoCode} ({discountPercent}% OFF applied)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removePromoCode();
                        setPromoFeedback(null);
                      }}
                      className="text-[11px] font-medium text-taupe hover:text-ink"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePromoSubmit} className="mt-2.5 flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={`Enter ${siteSettings.promoCode}`}
                      aria-label="Promo code"
                      className="flex-1 rounded-xl border border-hairline bg-cream px-3 py-2 text-xs uppercase text-ink placeholder:normal-case placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-cream transition hover:bg-taupe"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {promoFeedback && (
                  <p
                    className={`mt-2 text-[11px] font-medium ${
                      promoFeedback.ok ? "text-gold-dark" : "text-taupe"
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 rounded-2xl border border-hairline bg-ivory p-3.5">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name"
                    className="rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone / WhatsApp"
                    className="rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="Delivery City & Pincode"
                  className="w-full rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                />
              </div>

              <div className="rounded-2xl border border-blush-border/70 bg-blush/35 p-4">
                <label
                  htmlFor="gift-note"
                  className="flex items-center gap-2 text-xs font-semibold text-ink"
                >
                  <Gift className="h-3.5 w-3.5 text-gold-dark" />
                  <span>Complimentary Keepsake Gift Note</span>
                </label>
                <textarea
                  id="gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Add a personal message for your gift card..."
                  className="mt-2 w-full resize-none rounded-xl border border-hairline bg-cream px-3 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-hairline bg-ivory px-6 py-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-taupe">
                <span>Subtotal</span>
                <span className="font-medium text-ink">
                  {formatINR(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-gold-dark font-medium">
                  <span>
                    Promo ({promoCode} • {discountPercent}% OFF)
                  </span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-hairline pt-2.5 text-sm">
              <span className="font-medium text-ink">Total</span>
              <span className="font-serif text-2xl font-semibold text-ink">
                {formatINR(finalTotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted">
              UPI, Card &amp; COD confirmed via WhatsApp (
              {siteSettings.whatsappRaw}) • Dispatched in 24–48 hrs.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppBooking}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  Book on WhatsApp ({siteSettings.whatsappRaw})
                </span>
              </a>

              <button
                type="button"
                onClick={clearCart}
                className="w-full rounded-full border border-hairline bg-cream px-4 py-2 text-xs font-medium text-taupe transition hover:border-gold hover:text-ink"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
