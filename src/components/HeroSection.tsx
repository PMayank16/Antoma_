import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { AtomaMedallion, SparkleIcon } from "./AtomaLogo";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-silk-drape border-b border-hairline"
    >
      {/* Subtle ambient blush & champagne gold silk glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-blush/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-gold-light/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Editorial Column */}
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1.5 text-xs font-semibold tracking-wider text-ink uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
            <span>Anti-Tarnish Fine Demi-Jewelry</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Shine More.{" "}
            <span className="italic font-medium text-gold-dark">
              Style More.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-taupe sm:text-lg">
            {BRAND_CONFIG.aboutCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#collections"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-cream shadow-sm transition hover:bg-taupe"
            >
              <span>Shop Signature Pieces</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#brand-story"
              className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-blush-hover"
            >
              <span>{BRAND_CONFIG.aboutBadge}</span>
            </a>
          </div>

          {/* Signature Italic Line */}
          <p className="mt-8 flex items-center gap-2 font-serif text-xl italic text-taupe">
            <SparkleIcon className="h-3.5 w-3.5 text-gold" />
            <span>{BRAND_CONFIG.signature}</span>
          </p>
        </div>

        {/* Right Showcase Column: Silk Jewelry Photo + Floating Atoma Medallion */}
        <div className="relative mx-auto w-full max-w-xl lg:col-span-6">
          <div className="relative rounded-[2rem] border border-gold/40 bg-cream p-3 card-silk-shadow">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/hero-silk-jewelry.jpg"
                alt="Atoma 18k champagne gold necklace, hoop earrings, and ring styled on draped ivory silk with baby's breath"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />
            </div>

            {/* Overlapping Circular Gold-Rimmed Atoma Crest */}
            <div className="hidden sm:block sm:absolute sm:-bottom-10 sm:-left-10">
              <AtomaMedallion className="w-52 lg:w-56" />
            </div>

            {/* Floating Quality Tag */}
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-hairline bg-ivory/95 px-4 py-3 sm:mt-0 sm:ml-44">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-gold-dark uppercase">
                  18k PVD Champagne Gold
                </p>
                <p className="text-xs text-taupe">
                  Waterproof • Hypoallergenic • 2-Year Shine Warranty
                </p>
              </div>
              <SparkleIcon className="h-4 w-4 shrink-0 text-gold" />
            </div>
          </div>

          {/* Mobile Medallion Preview */}
          <div className="mt-8 flex justify-center sm:hidden">
            <AtomaMedallion className="w-60" />
          </div>
        </div>
      </div>
    </section>
  );
}
