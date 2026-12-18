import { BRAND_CONFIG } from "@/config/brand";

/**
 * Crisp SVG four-point sparkle star motif matching the Atoma brand card.
 */
export function SparkleIcon({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z" />
    </svg>
  );
}

/**
 * Sculpted luxury 'A' monogram SVG inspired by the uploaded metallic crest:
 * pearl-ivory faceted 'A' with champagne-gold beveled edges, sweeping tapered
 * golden diagonal ribbon swoosh, and subtle warm horizon shimmer underneath.
 */
export function AtomaAMonogram({
  className = "w-10 h-10",
  darkBackdrop = false,
}: {
  className?: string;
  darkBackdrop?: boolean;
}) {
  const uid = darkBackdrop ? "dark" : "light";
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`goldEdge-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A5F1B" />
          <stop offset="32%" stopColor="#F5DC93" />
          <stop offset="65%" stopColor="#C8973E" />
          <stop offset="100%" stopColor="#7C5314" />
        </linearGradient>
        <linearGradient id={`ivoryFace-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="55%" stopColor="#F6EFE6" />
          <stop offset="100%" stopColor="#DEC59A" />
        </linearGradient>
        <linearGradient id={`swooshGold-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B8842E" />
          <stop offset="38%" stopColor="#FCE7A8" />
          <stop offset="72%" stopColor="#D4A349" />
          <stop offset="100%" stopColor="#9B6E22" />
        </linearGradient>
        <radialGradient id={`flare-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#D4AF5A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D4AF5A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Left lower leg of A (behind the swoosh) */}
      <path
        d="M57 20 L48 20 L25 89 L18 93 L38 93 L33 88 L49 38 Z"
        fill={`url(#goldEdge-${uid})`}
      />
      <path
        d="M56 23 L29 88 L35 88 L52 38 Z"
        fill={`url(#ivoryFace-${uid})`}
      />

      {/* Right leg of A + inner serif arch */}
      <path
        d="M57 20 L65 20 L92 88 L99 93 L72 93 L78 88 L60 36 Z"
        fill={`url(#goldEdge-${uid})`}
      />
      <path
        d="M59 24 L88 89 L76 89 L58 37 Z"
        fill={`url(#ivoryFace-${uid})`}
      />

      {/* Subtle inner crescent highlight bridging the center */}
      <path
        d="M44 63 Q61 57 73 66 L71 62 Q58 53 45 59 Z"
        fill={`url(#goldEdge-${uid})`}
      />

      {/* Sweeping tapered golden diagonal ribbon crossing across the A */}
      <path
        d="M12 87 C36 74, 62 43, 108 46 C78 51, 44 77, 12 87 Z"
        fill={`url(#swooshGold-${uid})`}
        stroke="#7D5417"
        strokeWidth="0.6"
      />
      {/* Top specular highlight along ribbon */}
      <path
        d="M18 84 C42 70, 68 44, 105 46 C78 48, 49 69, 18 84 Z"
        fill="#FFF5D4"
        opacity="0.55"
      />

      {/* Faceted star glint at apex */}
      <path
        d="M92 26 L94 31 L99 33 L94 35 L92 40 L90 35 L85 33 L90 31 Z"
        fill={`url(#swooshGold-${uid})`}
      />

      {/* Warm golden floor flare line */}
      <ellipse cx="60" cy="98" rx="44" ry="3.2" fill={`url(#flare-${uid})`} />
      <line
        x1="20"
        y1="98"
        x2="100"
        y2="98"
        stroke={`url(#swooshGold-${uid})`}
        strokeWidth="1.2"
        opacity="0.85"
      />
    </svg>
  );
}

/**
 * Compact horizontal Atoma monogram + wordmark for header, search, and footer.
 */
export function AtomaWordmark({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const dimensions =
    size === "sm"
      ? "h-9 w-9"
      : size === "lg"
        ? "h-14 w-14"
        : "h-11 w-11";

  const textSize =
    size === "sm"
      ? "text-xl"
      : size === "lg"
        ? "text-3xl"
        : "text-[26px]";

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div
        className={`${dimensions} relative rounded-full p-[2px] bg-gold-metallic shadow-sm transition-transform duration-500 group-hover:scale-105`}
      >
        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-ink ring-1 ring-inset ring-gold/45">
          <AtomaAMonogram className="h-[88%] w-[88%]" darkBackdrop />
        </div>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-serif font-semibold tracking-tight text-ink`}
        >
          {BRAND_CONFIG.name}
          <sup className="ml-0.5 text-[10px] font-sans font-semibold text-taupe">
            {BRAND_CONFIG.trademark}
          </sup>
        </span>
        <span className="mt-0.5 text-[9px] font-medium tracking-[0.26em] text-gold-dark uppercase">
          {BRAND_CONFIG.tagline}
        </span>
      </div>
    </div>
  );
}

/**
 * Museum-grade luxury circular gold-rimmed Atoma crest combining the sculpted
 * 'A' ribbon monogram on obsidian-velvet backdrop or warm ivory crest with
 * double-bezel gold frame and Maison Pooja Pathak signature.
 */
export function AtomaMedallion({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full p-[3.5px] bg-gold-metallic gold-ring-shadow ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full border border-gold/25"
      />

      <div className="relative flex aspect-square w-full flex-col items-center justify-center rounded-full bg-gradient-to-b from-cream via-ivory to-silk/70 px-6 py-5 text-center ring-1 ring-inset ring-gold/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-full border border-gold/30"
        />

        {/* Sculpted A Monogram Crest Badge */}
        <div className="relative z-10 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-gold/60 bg-ink shadow-md">
          <AtomaAMonogram className="h-[88%] w-[88%]" darkBackdrop />
        </div>

        {/* Brand wordmark */}
        <p className="relative z-10 mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-none">
          {BRAND_CONFIG.name}
          <sup className="ml-0.5 align-super text-[11px] font-sans font-semibold text-ink/80">
            {BRAND_CONFIG.trademark}
          </sup>
        </p>

        {/* Tagline */}
        <p className="relative z-10 mt-1.5 text-[9.5px] font-semibold tracking-[0.26em] text-taupe uppercase">
          {BRAND_CONFIG.tagline}
        </p>

        {/* Gold hairline + center sparkle */}
        <div className="relative z-10 mt-2 flex w-3/4 items-center justify-center gap-2">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold to-gold-dark/70" />
          <SparkleIcon className="h-3 w-3 text-gold-dark" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-gold to-gold-dark/70" />
        </div>

        <p className="relative z-10 mt-1 text-[8px] font-medium tracking-[0.22em] text-muted uppercase">
          Maison {BRAND_CONFIG.founder.name}
        </p>
      </div>
    </div>
  );
}
