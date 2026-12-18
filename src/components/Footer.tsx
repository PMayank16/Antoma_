"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import { AtomaWordmark, SparkleIcon } from "./AtomaLogo";

export function Footer() {
  const { siteSettings } = useStore();

  return (
    <footer className="border-t border-hairline bg-cream text-taupe">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <AtomaWordmark size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteSettings.signature}. Anti-tarnish, lightweight, and crafted
              for modern women who deserve lasting shine every day.
            </p>
            <p className="mt-3 text-xs font-semibold tracking-wider text-ink uppercase">
              Founded &amp; Curated by {siteSettings.founderName}
            </p>
            <a
              href={buildWhatsAppBookingUrl(
                `Hello Atoma! I would like assistance booking jewelry. (Code: ${siteSettings.promoCode})`,
                siteSettings.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-emerald-800 hover:underline"
            >
              WhatsApp Order Desk: {siteSettings.whatsappDisplay}
            </a>
            <p className="mt-1 text-[11px] text-muted">
              Support Hours: {siteSettings.supportHours} • India Shipping
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-ink uppercase">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#collections" className="hover:text-gold-dark">
                  Necklaces
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-gold-dark">
                  Earrings
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-gold-dark">
                  Rings
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-gold-dark">
                  Bracelets
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-ink uppercase">
              Maison {siteSettings.brandName}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#founder" className="hover:text-gold-dark">
                  Founder: {siteSettings.founderName}
                </a>
              </li>
              <li>
                <a href="#brand-story" className="hover:text-gold-dark">
                  {siteSettings.aboutBadge}
                </a>
              </li>
              <li>
                <a href="#store-policies" className="hover:text-gold-dark">
                  Shipping, Sizing &amp; Exchange
                </a>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-dark hover:underline"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>Owner Dashboard</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-ink uppercase">
              Jewellery Promise
            </h3>
            <div className="mt-4 rounded-2xl border border-hairline bg-ivory p-4 text-xs leading-relaxed text-muted">
              <p className="flex items-center gap-1.5 font-semibold text-ink">
                <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
                <span>2-Year Shine Guarantee</span>
              </p>
              <p className="mt-1.5">
                All {siteSettings.brandName} pieces are 18k PVD gold-plated over
                316L surgical steel—waterproof, sweat-proof, and hypoallergenic.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row">
          <p>
            © 2026 {siteSettings.brandName}
            {siteSettings.trademark} Jewellery. All rights reserved.
          </p>
          <p className="font-serif text-sm italic text-taupe">
            {siteSettings.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
