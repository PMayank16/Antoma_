"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Heart, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import { SparkleIcon } from "./AtomaLogo";

export function FollowSection() {
  const { siteSettings, subscribeVipEmail } = useStore();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    await subscribeVipEmail(email);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-blush-border bg-gradient-to-br from-cream via-ivory to-blush/60 px-6 py-12 sm:px-12 sm:py-14 card-silk-shadow">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-6 py-2 shadow-sm">
            <span className="font-serif text-2xl font-semibold text-ink">
              {BRAND_CONFIG.followCta}
            </span>
            <Heart className="h-5 w-5 text-ink" />
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-taupe">
            <span>{BRAND_CONFIG.followSubtext}</span>
            <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Get private early access to new anti-tarnish collections curated by{" "}
            <strong className="text-ink">{siteSettings.founderName}</strong>,
            restock alerts, and VIP festive codes on WhatsApp or email.
          </p>

          {submitted ? (
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-cream px-6 py-3 text-sm font-medium text-ink">
              <CheckCircle2 className="h-4 w-4 text-gold-dark" />
              <span>
                You&apos;re on the Atoma VIP list — watch your inbox for new
                collections!
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for Atoma updates"
                className="flex-1 rounded-full border border-hairline bg-cream px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-ink px-7 py-3 text-sm font-medium text-cream transition hover:bg-taupe"
              >
                Join VIP List
              </button>
            </form>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildWhatsAppBookingUrl(
                `Hello Atoma! Please add me to VIP New Collection Updates on WhatsApp. (Code: ${siteSettings.promoCode})`,
                siteSettings.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-700/25 bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>
                Get VIP Drop Alerts on WhatsApp ({siteSettings.whatsappRaw})
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
