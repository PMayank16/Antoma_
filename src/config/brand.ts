import type { CollectorReview } from "@/types/jewelry";

export interface BrandPillar {
  id: string;
  title: string;
  subtitle: string;
  icon: "diamond" | "feather" | "sparkle" | "gift";
}

export interface BrandMeaningItem {
  id: string;
  label: string;
  description: string;
  symbol: "sparkle" | "infinity" | "diamond" | "heart";
}

export interface OccasionLook {
  id: string;
  occasion: string;
  headline: string;
  mood: string;
  stylistNote: string;
  image: string;
  featuredProductIds: string[];
  bundleDiscountLabel: string;
}

export interface RatingMetricSummary {
  id: string;
  label: string;
  score: number;
  note: string;
}

export const BRAND_CONFIG = {
  name: "Atoma",
  trademark: "™",
  tagline: "SHINE MORE • STYLE MORE",
  signature: "Atoma — A Touch of Timeless Elegance",
  founder: {
    name: "Pooja Pathak",
    role: "Founder & Creative Director",
    badge: "The Vision Behind Atoma",
    quote:
      "I founded Atoma with one belief: every woman deserves jewellery that feels effortless on her skin, stays luminous through every chapter of her day, and carries timeless elegance without compromise.",
    story:
      "Driven by a love for modern minimalism and enduring craftsmanship, Pooja Pathak curates each Atoma piece in warm 18k champagne-gold tones—balancing featherlight comfort, waterproof anti-tarnish strength, and gift-worthy artistry.",
    highlights: [
      "Hand-curated anti-tarnish collections",
      "Designed for sensitive skin & all-day wear",
      "Signature blush-ivory keepsake unboxing",
    ],
  },
  aboutBadge: "What is Atoma?",
  aboutCopy:
    "Atoma is a premium jewellery brand that celebrates your unique style with elegant, anti-tarnish pieces. Designed for modern women, Atoma brings timeless beauty, everyday comfort and lasting shine — because you deserve more than just jewellery.",
  meaningBadge: "Brand Meaning",
  meaningLead: "Atoma represents:",
  meaningItems: [
    {
      id: "authenticity",
      label: "A – Elegance & Authenticity",
      description: "Thoughtfully proportioned pieces that feel unmistakably yours.",
      symbol: "sparkle",
    },
    {
      id: "timeless",
      label: "Timeless Beauty",
      description: "Warm 18k champagne-gold tones crafted to outlast fleeting trends.",
      symbol: "infinity",
    },
    {
      id: "modern",
      label: "Modern Style",
      description: "Effortless layering silhouettes made for workdays to evenings.",
      symbol: "diamond",
    },
    {
      id: "always",
      label: "Always With You",
      description: "Water-resistant, skin-friendly craft designed to live in.",
      symbol: "heart",
    },
  ] satisfies BrandMeaningItem[],
  pillars: [
    {
      id: "anti-tarnish",
      title: "Anti-Tarnish Jewellery",
      subtitle: "Waterproof & sweat-proof 18k PVD finish",
      icon: "diamond",
    },
    {
      id: "lightweight",
      title: "Lightweight & Comfortable",
      subtitle: "Featherlight comfort from morning to night",
      icon: "feather",
    },
    {
      id: "trendy",
      title: "Trendy Designs",
      subtitle: "Minimalist elegance with modern radiance",
      icon: "sparkle",
    },
    {
      id: "occasion",
      title: "Perfect for Every Occasion",
      subtitle: "Signature keepsake box ready for gifting",
      icon: "gift",
    },
  ] satisfies BrandPillar[],
  occasionLooks: [
    {
      id: "everyday-glow",
      occasion: "Everyday Glow",
      headline: "Effortless Coffee-to-Dinner Stack",
      mood: "Minimalist • Waterproof • Featherlight",
      stylistNote:
        "Pooja's Tip: Pair our double-strand Celeste Star Necklace with the Serene Mini Huggies for a clean golden glow you never have to take off.",
      image: "/images/product-necklaces.jpg",
      featuredProductIds: [
        "atoma-starlight-pendant",
        "atoma-serene-dome-hoops",
      ],
      bundleDiscountLabel: "Signature Everyday Duo",
    },
    {
      id: "workday-chic",
      occasion: "Workday Chic",
      headline: "Polished Silk & Sculpted Gold",
      mood: "Tailored • Subtle Statement • Zero-Pull",
      stylistNote:
        "Pooja's Tip: Sculpted croissant hoops frame crisp collars beautifully while keeping total ear weight under 3.5 grams.",
      image: "/images/editorial-portrait.jpg",
      featuredProductIds: [
        "atoma-lumiere-hoops",
        "atoma-solstice-choker",
      ],
      bundleDiscountLabel: "Boardroom Favorite",
    },
    {
      id: "festive-evening",
      occasion: "Festive & Soirée",
      headline: "Luminous Layers That Catch Candlelight",
      mood: "Radiant • Stackable • Tarnish-Free",
      stylistNote:
        "Pooja's Tip: Stack all three Aurelia bands alongside the Always Infinity Bracelet so every hand gesture reflects warm champagne light.",
      image: "/images/product-rings.jpg",
      featuredProductIds: [
        "atoma-eternity-ring-trio",
        "atoma-always-bracelet",
      ],
      bundleDiscountLabel: "Evening Sparkle Edit",
    },
    {
      id: "gift-keepsake",
      occasion: "Luxury Gifting",
      headline: "Ready-to-Gift Blush Keepsake Suite",
      mood: "Satin Box • Personal Note • Timeless",
      stylistNote:
        "Pooja's Tip: Our Atelier Silk Signature Suite arrives nestled in a blush-ivory keepsake box—crafted to make anniversaries and milestones unforgettable.",
      image: "/images/hero-silk-jewelry.jpg",
      featuredProductIds: ["atoma-silk-halo-suite"],
      bundleDiscountLabel: "Most Gifted Capsule",
    },
  ] satisfies OccasionLook[],
  ratingSummary: {
    overallScore: 4.9,
    totalReviews: 1358,
    recommendPercent: 98,
    distribution: [
      { stars: 5, percent: 91, count: 1236 },
      { stars: 4, percent: 7, count: 95 },
      { stars: 3, percent: 2, count: 27 },
      { stars: 2, percent: 0, count: 0 },
      { stars: 1, percent: 0, count: 0 },
    ],
    subRatings: [
      {
        id: "shine",
        label: "Anti-Tarnish & Waterproof Shine",
        score: 4.9,
        note: "Holds warm champagne luster after showers & travel",
      },
      {
        id: "comfort",
        label: "Lightweight & Skin Comfort",
        score: 5.0,
        note: "Zero-pull wear & hypoallergenic for sensitive ears",
      },
      {
        id: "styling",
        label: "Design & Layering Versatility",
        score: 4.9,
        note: "Pairs effortlessly from office silk to festive wear",
      },
      {
        id: "packaging",
        label: "Keepsake Gift Presentation",
        score: 4.8,
        note: "Signature blush-ivory box & satin travel pouch",
      },
    ] satisfies RatingMetricSummary[],
  },
  collectorReviews: [
    {
      id: "rev-1",
      author: "Ananya Verma",
      city: "Mumbai",
      verified: true,
      productId: "atoma-starlight-pendant",
      pieceName: "Celeste Star Layered Necklace",
      category: "Necklaces",
      occasion: "Daily Wear & Travel",
      wearDuration: "Worn 6+ months",
      title: "Still glowing like day one after beach trips",
      quote:
        "Wore it through a Goa beach vacation, daily showers, and humid commutes—the champagne gold shine looks brand new months later, and the double chain never tangles.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 5, packaging: 5 },
      helpfulCount: 42,
      dateLabel: "2 weeks ago",
    },
    {
      id: "rev-2",
      author: "Rhea Kapoor",
      city: "New Delhi",
      verified: true,
      productId: "atoma-lumiere-hoops",
      pieceName: "Lumière Sculpted Croissant Hoops",
      category: "Earrings",
      occasion: "Office & Dinner Dates",
      wearDuration: "Worn 4 months",
      title: "Featherlight on sensitive ears all day",
      quote:
        "Finally hoops that never irritate my ears! At 3 grams I barely feel them during 10-hour workdays, and the soft champagne tone looks just like solid fine gold.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 5, packaging: 5 },
      helpfulCount: 38,
      dateLabel: "1 month ago",
    },
    {
      id: "rev-3",
      author: "Meera Nair",
      city: "Bengaluru",
      verified: true,
      productId: "atoma-eternity-ring-trio",
      pieceName: "Aurelia Stackable Ring Trio",
      category: "Rings",
      occasion: "Birthday Gift",
      wearDuration: "Worn 3 months",
      title: "Unboxing felt like a Parisian boutique",
      quote:
        "The blush-ivory keepsake box curated by Pooja Pathak felt truly special. I stack all three bands while washing hands and typing every day with zero dullness.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 5, packaging: 5 },
      helpfulCount: 29,
      dateLabel: "3 weeks ago",
    },
    {
      id: "rev-4",
      author: "Simran Kaur",
      city: "Chandigarh",
      verified: true,
      productId: "atoma-always-bracelet",
      pieceName: "Always Infinity Charm Bracelet",
      category: "Bracelets",
      occasion: "Anniversary Keepsake",
      wearDuration: "Worn 5 months",
      title: "Delicate sparkle with zero clasp snags",
      quote:
        "The infinity and tiny star charms catch soft candlelight so gracefully. It has survived hand sanitizer, perfume, and workouts without losing its warm tone.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 4.9, packaging: 5 },
      helpfulCount: 21,
      dateLabel: "1 month ago",
    },
    {
      id: "rev-5",
      author: "Ishita Deshmukh",
      city: "Pune",
      verified: true,
      productId: "atoma-silk-halo-suite",
      pieceName: "Atelier Silk Signature Suite",
      category: "Necklaces",
      occasion: "Festive & Wedding Guest",
      wearDuration: "Worn 2 months",
      title: "Compliments at every single wedding function",
      quote:
        "Bought the full signature suite for my sister's sangeet and cocktail evening. Looks luminous against ivory silk sarees and western blazers alike.",
      rating: 4,
      attributes: { shine: 5, comfort: 5, styling: 4, packaging: 5 },
      helpfulCount: 17,
      dateLabel: "2 months ago",
    },
    {
      id: "rev-6",
      author: "Kavya Menon",
      city: "Hyderabad",
      verified: true,
      productId: "atoma-serene-dome-hoops",
      pieceName: "Serene Everyday Mini Huggies",
      category: "Earrings",
      occasion: "Sleep-In Everyday Pair",
      wearDuration: "Worn 7 months",
      title: "Never take them out, even while sleeping",
      quote:
        "The seamless hinge click doesn't poke at all when sleeping on my side. Worth every penny for daily effortless shine.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 5, packaging: 4 },
      helpfulCount: 24,
      dateLabel: "6 days ago",
    },
    {
      id: "rev-7",
      author: "Niharika Joshi",
      city: "Jaipur",
      verified: true,
      productId: "atoma-solstice-choker",
      pieceName: "Solstice Collarbone Layering Set",
      category: "Necklaces",
      occasion: "Bridal Brunch & Work",
      wearDuration: "Worn 3 months",
      title: "Frames silk tops without ever tangling",
      quote:
        "The flat-link chains rest right along the collarbone and never twist. Applied ATOMA1166 at checkout and couldn't be happier with the champagne tone.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 5, packaging: 5 },
      helpfulCount: 19,
      dateLabel: "2 weeks ago",
    },
    {
      id: "rev-8",
      author: "Tanya Malhotra",
      city: "Ahmedabad",
      verified: true,
      productId: "atoma-timeless-infinity-band",
      pieceName: "Timeless Promise Infinity Band",
      category: "Rings",
      occasion: "Everyday Promise Ring",
      wearDuration: "Worn 5 months",
      title: "Minimalist ribbon curve with zero tarnish",
      quote:
        "I wear this band solo on weekdays and stacked on weekends. The comfort-fit interior feels velvety smooth on the finger.",
      rating: 5,
      attributes: { shine: 5, comfort: 5, styling: 5, packaging: 4 },
      helpfulCount: 15,
      dateLabel: "3 weeks ago",
    },
  ] satisfies CollectorReview[],
  followCta: "Follow Atoma",
  followSubtext: "for more stunning collections",
  promo: {
    code: "ATOMA1166",
    discountPercent: 10,
    headline: "Use Code ATOMA1166 & Get 10% OFF + Extra Savings on Sets",
    subline: "Curated by Pooja Pathak • Free Shipping Over ₹999",
  },
  announcement:
    "USE CODE ATOMA1166 FOR 10% OFF • CURATED BY POOJA PATHAK • WATERPROOF 18K PVD GOLD • FREE SHIPPING OVER ₹999",
  marqueeHighlights: [
    "18K PVD Champagne Gold",
    "Curated by Pooja Pathak",
    "100% Waterproof & Sweat-Proof",
    "Hypoallergenic & Nickel-Free",
    "Featherlight All-Day Comfort",
    "Blush-Ivory Keepsake Packaging",
    "2-Year Anti-Tarnish Guarantee",
  ],
  socials: {
    instagram: "https://instagram.com",
    pinterest: "https://pinterest.com",
    tiktok: "https://tiktok.com",
  },
  whatsapp: {
    number: "917607890127",
    display: "+91 7607890127",
    raw: "7607890127",
  },
} as const;
