import Image from "next/image";
import { Gem, Heart, Infinity as InfinityIcon } from "lucide-react";
import { BRAND_CONFIG, type BrandMeaningItem } from "@/config/brand";
import { SparkleIcon } from "./AtomaLogo";

function MeaningSymbol({ symbol }: { symbol: BrandMeaningItem["symbol"] }) {
  switch (symbol) {
    case "sparkle":
      return <SparkleIcon className="h-5 w-5 text-gold-dark" />;
    case "infinity":
      return <InfinityIcon className="h-5 w-5 text-taupe" />;
    case "diamond":
      return <Gem className="h-5 w-5 text-taupe" />;
    case "heart":
      return <Heart className="h-5 w-5 text-taupe" />;
  }
}

export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      className="border-y border-hairline bg-silk-drape py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Lookbook Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[2rem] border border-gold/40 bg-cream p-3 card-silk-shadow">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/editorial-portrait.jpg"
                  alt="Model wearing Atoma layered 18k champagne gold necklaces and sculptural hoop earrings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-3 pb-1">
                <span className="font-serif text-lg italic text-ink">
                  {BRAND_CONFIG.signature}
                </span>
                <Heart className="h-4 w-4 text-gold-dark" />
              </div>
            </div>
          </div>

          {/* Right Brand Card ("What is Atoma?" + "Brand Meaning") */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-hairline bg-cream p-7 sm:p-10 card-silk-shadow">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-hairline">
                {/* Column 1: What is Atoma? */}
                <div className="md:pr-8">
                  <span className="inline-block rounded-full bg-blush px-5 py-1.5 font-serif text-xl font-semibold text-ink border border-blush-border/60">
                    {BRAND_CONFIG.aboutBadge}
                  </span>

                  <p className="mt-5 text-[15px] leading-relaxed text-taupe">
                    {BRAND_CONFIG.aboutCopy}
                  </p>

                  <div className="mt-6 rounded-2xl border border-hairline bg-ivory p-4">
                    <p className="text-xs font-semibold tracking-wider text-gold-dark uppercase">
                      Crafted for Daily Rituals
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Nickel-free, tarnish-resistant 18k PVD champagne gold
                      designed to stay radiant through showers, workouts, and
                      celebrations.
                    </p>
                  </div>
                </div>

                {/* Column 2: Brand Meaning */}
                <div id="brand-meaning" className="md:pl-8">
                  <span className="inline-block rounded-full bg-blush px-5 py-1.5 font-serif text-xl font-semibold text-ink border border-blush-border/60">
                    {BRAND_CONFIG.meaningBadge}
                  </span>

                  <p className="mt-5 text-sm font-medium text-ink">
                    {BRAND_CONFIG.meaningLead}
                  </p>

                  <ul className="mt-4 space-y-4">
                    {BRAND_CONFIG.meaningItems.map((item) => (
                      <li key={item.id} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-ivory">
                          <MeaningSymbol symbol={item.symbol} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {item.label}
                          </p>
                          <p className="text-xs leading-relaxed text-muted">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 flex items-center gap-1.5 font-serif text-lg italic text-taupe">
                    <span>{BRAND_CONFIG.signature}</span>
                    <Heart className="h-3.5 w-3.5 text-taupe" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
