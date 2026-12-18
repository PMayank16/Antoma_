import { BRAND_CONFIG } from "@/config/brand";
import { INITIAL_PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/currency";
import type { CartItem } from "@/types/jewelry";

export interface AiAction {
  label: string;
  type: "scroll" | "open_bag" | "apply_promo" | "whatsapp";
  target?: string;
}

export interface AiResponse {
  text: string;
  actions?: AiAction[];
}

export const AI_QUICK_PROMPTS = [
  "How to book / order on WhatsApp?",
  "What is code ATOMA1166 (10% OFF)?",
  "Guide me: what is where on website?",
  "Show all pieces & prices in ₹",
  "Tell me about Founder Pooja Pathak",
  "Is it waterproof & anti-tarnish?",
  "Shipping, exchange & sizing details",
] as const;

export function getWelcomeMessage(): AiResponse {
  return {
    text:
      `Namaste & Welcome to ${BRAND_CONFIG.name}${BRAND_CONFIG.trademark}!\n\n` +
      `I am your personal **Atoma™ Care & Styling Assistant** (representing Founder **${BRAND_CONFIG.founder.name}**). ` +
      `Ask me anything in English or Hinglish — where to find any piece, sizing & anti-tarnish details, how promo code **${BRAND_CONFIG.promo.code} (10% OFF)** works, or how to book your order directly on WhatsApp (**${BRAND_CONFIG.whatsapp.raw}**)!`,
    actions: [
      { label: "Explore Collection", type: "scroll", target: "#collections" },
      { label: "Apply ATOMA1166 (10% OFF)", type: "apply_promo" },
      { label: "Book on WhatsApp", type: "whatsapp" },
    ],
  };
}

export function generateStaticAiReply(
  rawQuery: string,
  context: {
    cart: CartItem[];
    subtotal: number;
    finalTotal: number;
    promoCode: string | null;
  }
): AiResponse {
  const q = rawQuery.trim().toLowerCase();

  if (
    /book|order|buy|checkout|whatsapp|kaise|kare|cart|bag|lena|purchase|khareed|payment|upi|cod/.test(
      q
    )
  ) {
    const bagSummary =
      context.cart.length > 0
        ? `\n\n**Your Current Bag:** ${context.cart.length} item(s) — Payable Total: **${formatINR(
            context.finalTotal
          )}**${
            context.promoCode
              ? ` (${context.promoCode} 10% OFF applied!)`
              : ` (Tip: apply ${BRAND_CONFIG.promo.code} for 10% OFF!)`
          }`
        : "";

    return {
      text:
        `**How Booking Works at Atoma™ (4 Easy Steps):**\n\n` +
        `1. **Choose Pieces:** Browse **Shop** (#collections) or **Curated Looks** (#style-attractions), or click **Search** at the top.\n` +
        `2. **Add to Bag:** Click **Add to Bag** on any piece (or tap **WhatsApp Book** inside a piece's Quick View).\n` +
        `3. **Apply 10% OFF Code:** In your Bag, tap **${BRAND_CONFIG.promo.code}** to unlock **10% OFF** (plus Free Shipping over ₹999).\n` +
        `4. **Confirm on WhatsApp:** Tap **Book on WhatsApp (${BRAND_CONFIG.whatsapp.raw})** — our order desk (**${BRAND_CONFIG.whatsapp.display}**) confirms stock, UPI / COD payment options, and dispatch within 24–48 hours.` +
        bagSummary,
      actions: [
        { label: "Open Bag & Book", type: "open_bag" },
        { label: "Apply ATOMA1166", type: "apply_promo" },
        { label: "Chat on WhatsApp 7607890127", type: "whatsapp" },
      ],
    };
  }

  if (/promo|code|discount|offer|1166|10%|sasta|off|coupon/.test(q)) {
    return {
      text:
        `**Atoma™ Celebration Offer — Code \`${BRAND_CONFIG.promo.code}\`:**\n\n` +
        `• Use promo code **${BRAND_CONFIG.promo.code}** to get **10% OFF** across all necklaces, hoops, rings, and bracelets.\n` +
        `• Curated sets (like the **Atelier Silk Signature Suite** & **Aurelia Ring Trio**) already include set pricing — stacking **${BRAND_CONFIG.promo.code}** saves you even more!\n` +
        `• **Free Insured Shipping** applies automatically on orders over **₹999**.`,
      actions: [
        { label: "Apply ATOMA1166 Now", type: "apply_promo" },
        { label: "Open Shopping Bag", type: "open_bag" },
      ],
    };
  }

  if (/where|kaha|guide|map|website|section|navigate|find|sab|explain/.test(q)) {
    return {
      text:
        `**Complete Guide — What Is Where on Atoma™:**\n\n` +
        `• **Top Offer Bar:** One-click copy & apply for **${BRAND_CONFIG.promo.code} (10% OFF)**.\n` +
        `• **Search Panel (Top Right):** Search by piece, category, or *Under ₹999*.\n` +
        `• **Curated Looks:** Pick an occasion (*Everyday Glow*, *Workday Chic*, *Festive & Soirée*, *Luxury Gifting*) and add the complete styled set in 1 click.\n` +
        `• **Shop Collection:** Filter **Necklaces, Earrings, Rings, Bracelets** with quick view & wishlist.\n` +
        `• **365-Day Shine Lab & Policies:** Waterproof craft comparison, sizing, shipping & 7-day exchange details.\n` +
        `• **Founder & Brand Story:** Meet **${BRAND_CONFIG.founder.name}** and read *"What is Atoma?"*.\n` +
        `• **Verified Reviews:** Read & submit reviews separately for each individual piece.`,
      actions: [
        { label: "Curated Looks", type: "scroll", target: "#style-attractions" },
        { label: "Shop All Pieces", type: "scroll", target: "#collections" },
        { label: "Meet Pooja Pathak", type: "scroll", target: "#founder" },
      ],
    };
  }

  if (/pooja|pathak|founder|owner|who|kisne|meaning|story|about|atoma/.test(q)) {
    return {
      text:
        `**About Atoma™ & Founder ${BRAND_CONFIG.founder.name}:**\n\n` +
        `**${BRAND_CONFIG.founder.name}** (*${BRAND_CONFIG.founder.role}*) founded **${BRAND_CONFIG.name}${BRAND_CONFIG.trademark}** so modern women never have to choose between everyday comfort and lasting fine-gold elegance.\n\n` +
        `**What Atoma Represents:**\n` +
        `✦ **A – Elegance & Authenticity**\n` +
        `∞ **Timeless Beauty**\n` +
        `💎 **Modern Style**\n` +
        `♡ **Always With You**\n\n` +
        `*Tagline:* **${BRAND_CONFIG.tagline}** — ${BRAND_CONFIG.signature}.`,
      actions: [
        { label: "Meet Pooja Pathak", type: "scroll", target: "#founder" },
        { label: "Brand Story & Meaning", type: "scroll", target: "#brand-story" },
      ],
    };
  }

  if (
    /price|rate|kitne|rupee|₹|necklace|earring|hoop|ring|bracelet|suite|set|under|product|item|collection/.test(
      q
    )
  ) {
    const productLines = INITIAL_PRODUCTS.map(
      (p) =>
        `• **${p.name}** (${p.category}) — **${formatINR(p.price)}**`
    ).join("\n");

    return {
      text:
        `**Atoma™ Collection & Prices (in ₹):**\n\n` +
        `${productLines}\n\n` +
        `Use code **${BRAND_CONFIG.promo.code}** for an extra **10% OFF** on any piece above!`,
      actions: [
        { label: "Browse Shop Grid", type: "scroll", target: "#collections" },
        { label: "Apply ATOMA1166", type: "apply_promo" },
      ],
    };
  }

  if (/tarnish|water|shower|sweat|kala|skin|allergy|weight|light|warranty|material|gold|care/.test(q)) {
    return {
      text:
        `**Anti-Tarnish Craft & 2-Year Shine Guarantee:**\n\n` +
        `• **Material:** 316L Surgical Stainless Steel vacuum-bonded with **18k PVD Champagne Gold** & hypoallergenic titanium posts.\n` +
        `• **Waterproof & Sweat-Proof:** Safe for daily showers, humid weather, travel, and workouts.\n` +
        `• **Skin-Friendly:** 100% nickel-free — zero green marks or ear irritation.\n` +
        `• **Featherlight Comfort:** Pieces weigh just **2.1g – 7.1g** for effortless morning-to-night wear.`,
      actions: [
        { label: "View Policies & Care", type: "scroll", target: "#store-policies" },
        { label: "Shop Anti-Tarnish", type: "scroll", target: "#collections" },
      ],
    };
  }

  if (/review|rating|star|feedback|comment|write/.test(q)) {
    return {
      text:
        `**How Separate Product Reviews Work:**\n\n` +
        `• **On Any Product Card:** Click the star badge to open that exact piece's **Piece Reviews** tab and read or write a review just for that item.\n` +
        `• **In the Reviews Section (#community-love):** Use the **"Filter Reviews by Separate Product"** dropdown to view reviews for one piece at a time or write a verified piece review.`,
      actions: [
        { label: "Go to Reviews", type: "scroll", target: "#community-love" },
      ],
    };
  }

  if (/ship|deliver|gift|box|pack|free|time|return|exchange|size|length/.test(q)) {
    return {
      text:
        `**Shipping, Sizing & 7-Day Exchange Policy:**\n\n` +
        `• **Dispatch & Delivery:** Ships within **24–48 hours** across India; typically delivered in **3–5 business days**.\n` +
        `• **Free Shipping:** Complimentary insured shipping on orders above **₹999**.\n` +
        `• **Sizing:** Necklaces include a **2-inch extender** (16"–18"); bracelets fit **6"–7.5"** wrists; rings come in comfortable US 6–8 / adjustable silhouettes.\n` +
        `• **7-Day Exchange:** Hassle-free exchange for unused pieces with original keepsake box via **${BRAND_CONFIG.whatsapp.display}**.`,
      actions: [
        { label: "View Full Policies", type: "scroll", target: "#store-policies" },
        { label: "Chat on WhatsApp", type: "whatsapp" },
      ],
    };
  }

  return {
    text:
      `I can help with anything on **${BRAND_CONFIG.name}${BRAND_CONFIG.trademark}**! Here's a quick overview:\n\n` +
      `• **Shop & Prices:** Anti-tarnish 18k PVD gold pieces from **₹699 to ₹2,499** (#collections).\n` +
      `• **10% OFF Promo:** Apply **${BRAND_CONFIG.promo.code}** in your Bag or top bar.\n` +
      `• **How to Book:** Add pieces to your Bag and click **Book on WhatsApp (${BRAND_CONFIG.whatsapp.raw})**.\n` +
      `• **Founder:** Curated by **${BRAND_CONFIG.founder.name}** (#founder).\n\n` +
      `Tap a topic below or ask me about any piece, sizing, or booking step!`,
    actions: [
      { label: "How to Book?", type: "open_bag" },
      { label: "Apply ATOMA1166", type: "apply_promo" },
      { label: "WhatsApp 7607890127", type: "whatsapp" },
    ],
  };
}
