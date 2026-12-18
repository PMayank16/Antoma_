"use client";

import { useState } from "react";
import { CheckCircle2, Droplets, Feather, ShieldCheck, Sparkles, XCircle } from "lucide-react";
import { SparkleIcon } from "./AtomaLogo";

interface DurabilityMetric {
  id: string;
  label: string;
  atomaScore: string;
  atomaDetail: string;
  ordinaryScore: string;
  ordinaryDetail: string;
}

const DURABILITY_TESTS: DurabilityMetric[] = [
  {
    id: "water",
    label: "Daily Shower & Humidity",
    atomaScore: "100% Waterproof",
    atomaDetail: "Vacuum-bonded 18k PVD gold seals out water, steam, and coastal humidity without fading.",
    ordinaryScore: "Fades in 2–4 weeks",
    ordinaryDetail: "Thin flash plating oxidizes quickly when exposed to moisture or sweat.",
  },
  {
    id: "skin",
    label: "Sensitive Skin & Comfort",
    atomaScore: "Zero Green Marks",
    atomaDetail: "Hypoallergenic 316L surgical steel & titanium posts protect delicate skin all day.",
    ordinaryScore: "Allergic Irritation",
    ordinaryDetail: "Nickel and brass base alloys frequently discolor skin and trigger redness.",
  },
  {
    id: "weight",
    label: "Morning-to-Night Wear",
    atomaScore: "Featherlight Hollow Core",
    atomaDetail: "Engineered between 2g–7g so earrings never pull and chains lay smoothly.",
    ordinaryScore: "Heavy & Bulky",
    ordinaryDetail: "Dense base metals cause earlobe fatigue after just a few hours.",
  },
  {
    id: "warranty",
    label: "Long-Term Radiance",
    atomaScore: "2-Year Shine Guarantee",
    atomaDetail: "Backed by Atoma's promise to keep your warm champagne luster glowing.",
    ordinaryScore: "No Coverage",
    ordinaryDetail: "Requires frequent polishing or costly replacement every season.",
  },
];

export function ShineLabSection() {
  const [selectedMode, setSelectedMode] = useState<"atoma" | "ordinary">("atoma");

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-hairline bg-cream p-7 sm:p-12 card-silk-shadow">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Explanation & Interactive Toggle */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
              <Droplets className="h-3.5 w-3.5 text-gold-dark" />
              365-Day Shine Test
            </span>

            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Why Thousands Switch to{" "}
              <span className="italic text-gold-dark">Atoma Anti-Tarnish</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-taupe">
              Compare how Atoma&apos;s 18k champagne-gold PVD craft performs in
              everyday life versus conventional fashion jewelry.
            </p>

            {/* Interactive Comparison Switch */}
            <div className="mt-6 inline-flex rounded-full border border-hairline bg-ivory p-1.5">
              <button
                type="button"
                onClick={() => setSelectedMode("atoma")}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                  selectedMode === "atoma"
                    ? "bg-ink text-cream shadow-sm"
                    : "text-taupe hover:text-ink"
                }`}
              >
                Atoma 18k PVD Gold
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode("ordinary")}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                  selectedMode === "ordinary"
                    ? "bg-blush text-ink shadow-sm"
                    : "text-taupe hover:text-ink"
                }`}
              >
                Ordinary Plated Brass
              </button>
            </div>

            {/* Live Status Card */}
            <div
              className={`mt-6 rounded-2xl border p-5 transition-colors ${
                selectedMode === "atoma"
                  ? "border-gold/50 bg-gradient-to-br from-ivory to-blush/40"
                  : "border-hairline bg-ivory"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-gold-dark uppercase">
                  {selectedMode === "atoma"
                    ? "Atoma Standard"
                    : "Conventional Fashion"}
                </span>
                {selectedMode === "atoma" ? (
                  <SparkleIcon className="h-4 w-4 text-gold-dark" />
                ) : (
                  <XCircle className="h-4 w-4 text-muted" />
                )}
              </div>
              <p className="mt-2 font-serif text-2xl font-semibold text-ink">
                {selectedMode === "atoma"
                  ? "10x Thicker Vacuum-Bonded Gold"
                  : "Thin Flash Dip Coating"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-taupe">
                {selectedMode === "atoma"
                  ? "Shower-safe, perfume-friendly, and engineered to stay warm champagne gold for years."
                  : "Prone to oxidation, dulling, and tarnish streaks within weeks of daily wear."}
              </p>
            </div>
          </div>

          {/* Right 2x2 Interactive Metric Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {DURABILITY_TESTS.map((metric, idx) => {
              const isAtoma = selectedMode === "atoma";
              const IconComp =
                idx === 0
                  ? Droplets
                  : idx === 1
                    ? ShieldCheck
                    : idx === 2
                      ? Feather
                      : Sparkles;
              return (
                <div
                  key={metric.id}
                  className={`rounded-2xl border p-5 transition-all ${
                    isAtoma
                      ? "border-blush-border bg-ivory/90"
                      : "border-hairline bg-ivory/40 opacity-85"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blush-border bg-blush/60">
                      <IconComp className="h-4 w-4 text-ink" />
                    </div>
                    {isAtoma ? (
                      <CheckCircle2 className="h-4 w-4 text-gold-dark" />
                    ) : (
                      <XCircle className="h-4 w-4 text-muted" />
                    )}
                  </div>

                  <p className="mt-3 text-xs font-semibold tracking-wider text-muted uppercase">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-ink">
                    {isAtoma ? metric.atomaScore : metric.ordinaryScore}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-taupe">
                    {isAtoma ? metric.atomaDetail : metric.ordinaryDetail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
