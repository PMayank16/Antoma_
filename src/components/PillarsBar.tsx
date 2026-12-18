import { Feather, Gem, Gift } from "lucide-react";
import { BRAND_CONFIG, type BrandPillar } from "@/config/brand";
import { SparkleIcon } from "./AtomaLogo";

function PillarIcon({ icon }: { icon: BrandPillar["icon"] }) {
  const common = "h-6 w-6 text-ink stroke-[1.5]";
  switch (icon) {
    case "diamond":
      return <Gem className={common} />;
    case "feather":
      return <Feather className={common} />;
    case "sparkle":
      return <SparkleIcon className="h-6 w-6 text-gold-dark" />;
    case "gift":
      return <Gift className={common} />;
  }
}

export function PillarsBar() {
  return (
    <section
      id="pillars"
      aria-label="Atoma Quality Promises"
      className="border-b border-hairline bg-cream"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-hairline">
          {BRAND_CONFIG.pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="flex items-center gap-4 px-2 lg:justify-center lg:px-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blush-border bg-blush/60">
                <PillarIcon icon={pillar.icon} />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-ink">
                  {pillar.title}
                </h2>
                <p className="mt-0.5 text-xs leading-snug text-muted">
                  {pillar.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
