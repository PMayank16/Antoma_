"use client";

import Image from "next/image";
import { Check, Quote } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { SparkleIcon } from "./AtomaLogo";

export function FounderSection() {
  const { siteSettings } = useStore();

  return (
    <section
      id="founder"
      className="border-b border-hairline bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] border border-gold/40 bg-cream p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 card-silk-shadow">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-hairline bg-silk p-2.5">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.25rem]">
                <Image
                  src={siteSettings.founderImage || "/images/atelier-founder.jpg"}
                  alt={`Atoma Jewellery creative atelier curated by ${siteSettings.founderName}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-cream/30 bg-cream/92 px-4 py-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
                    {siteSettings.founderRole}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-ink">
                    {siteSettings.founderName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1.5 text-xs font-semibold tracking-wider text-ink uppercase">
              <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
              {siteSettings.founderBadge}
            </span>

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Meet the Founder:{" "}
              <span className="italic text-gold-dark">
                {siteSettings.founderName}
              </span>
            </h2>

            <blockquote className="mt-5 relative rounded-2xl border border-hairline bg-ivory/90 p-5 sm:p-6">
              <Quote className="h-6 w-6 text-gold/70 mb-2" />
              <p className="font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
                &ldquo;{siteSettings.founderQuote}&rdquo;
              </p>
            </blockquote>

            <p className="mt-5 text-sm leading-relaxed text-taupe sm:text-base">
              {siteSettings.founderStory}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {BRAND_CONFIG.founder.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-hairline bg-ivory px-3.5 py-2.5 text-xs font-medium text-ink"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
              <div>
                <p className="font-serif text-3xl italic text-ink leading-none">
                  {siteSettings.founderName}
                </p>
                <p className="mt-1 text-xs font-medium tracking-[0.18em] text-muted uppercase">
                  {siteSettings.founderRole}, {siteSettings.brandName}
                  {siteSettings.trademark}
                </p>
              </div>

              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-6 py-2.5 text-xs font-semibold text-ink transition hover:bg-blush-hover"
              >
                <span>Shop Curated Favorites</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
