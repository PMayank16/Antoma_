import { BRAND_CONFIG } from "@/config/brand";
import { SparkleIcon } from "./AtomaLogo";

export function AttractionMarquee() {
  const items = [
    ...BRAND_CONFIG.marqueeHighlights,
    ...BRAND_CONFIG.marqueeHighlights,
  ];

  return (
    <div
      aria-label="Atoma Signature Highlights"
      className="relative overflow-hidden border-b border-hairline bg-blush/55 py-3.5"
    >
      <div className="animate-atoma-marquee items-center gap-8">
        {items.map((highlight, index) => (
          <div
            key={`${highlight}-${index}`}
            className="inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-ink uppercase">
              {highlight}
            </span>
            <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
          </div>
        ))}
      </div>
    </div>
  );
}
