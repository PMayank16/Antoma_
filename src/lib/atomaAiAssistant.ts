import { BRAND_CONFIG } from "@/config/brand";
import { INITIAL_PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/currency";
import type { CartItem } from "@/types/jewelry";

export interface AiAction {
  label: string;
  type:
    | "scroll"
    | "open_bag"
    | "apply_promo"
    | "whatsapp";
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
  "How to write a separate product review?",
] as const;

export function getWelcomeMessage(): AiResponse {
  return {
    text:
      `Namaste & Welcome to ${BRAND_CONFIG.name}${BRAND_CONFIG.trademark}!\n\n` +
      `I am your offline **Atoma AI Concierge** (curated by Founder **${BRAND_CONFIG.founder.name}**). ` +
      `Ask me anything in English or Hinglish — I'll clearly explain what is where on this website, our anti-tarnish craft, promo code **${BRAND_CONFIG.promo.code} (10% OFF)**, and how to book any piece directly on WhatsApp (**${BRAND_CONFIG.whatsapp.raw}**)!`,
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

  // 1. Booking / Order / Cart / WhatsApp flow ("kaise book hoga", "order", "whatsapp")
  if (
    /book|order|buy|checkout|whatsapp|kaise|kare|cart|bag|lena|purchase|khareed/.test(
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
        `2. **Add to Bag:** Click **Add to Bag** on any piece (or tap **WhatsApp Book** directly inside a piece's Quick View).\n` +
        `3. **Apply 10% OFF Code:** In your Bag, tap **${BRAND_CONFIG.promo.code}** to unlock **10% OFF** (plus Free Shipping over ₹999).\n` +
        `4. **Direct WhatsApp Booking:** Tap **Book on WhatsApp (${BRAND_CONFIG.whatsapp.raw})** — your itemized order, ₹ total, and gift note are pre-filled automatically to **${BRAND_CONFIG.whatsapp.display}** for instant confirmation!` +
        bagSummary,
      actions: [
        { label: "Open Bag & Book", type: "open_bag" },
        { label: "Apply ATOMA1166", type: "apply_promo" },
        { label: "Chat on WhatsApp 7607890127", type: "whatsapp" },
      ],
    };
  }

  // 2. Promo code / Discount ("promo", "discount", "10%", "ATOMA1166", "offer")
  if (/promo|code|discount|offer|1166|10%|sasta|off|coupon/.test(q)) {
    return {
      text:
        `**Atoma™ Celebration Offer — Code \`${BRAND_CONFIG.promo.code}\`:**\n\n` +
        `• Use promo code **${BRAND_CONFIG.promo.code}** to get **10% OFF** across all necklaces, hoops, rings, and bracelets.\n` +
        `• Curated sets (like the **Atelier Silk Signature Suite** & **Aurelia Ring Trio**) already include bundle savings — stacking **${BRAND_CONFIG.promo.code}** gives you even more value!\n` +
        `• **Free Insured Shipping** unlocks automatically on orders over **₹999**.\n\n` +
        `You can click the top notification bar or tap **Apply ${BRAND_CONFIG.promo.code}** below to activate it in your Bag right now.`,
      actions: [
        { label: "Apply ATOMA1166 Now", type: "apply_promo" },
        { label: "Open Shopping Bag", type: "open_bag" },
      ],
    };
  }

  // 3. Website Map / Navigation ("where", "kaha", "guide", "website", "kya hai", "sections")
  if (/where|kaha|guide|map|website|section|navigate|find|sab|explain/.test(q)) {
    return {
      text:
        `**Complete Guide — What Is Where on Atoma™:**\n\n` +
        `• **Top Notification Bar:** One-click copy & apply for **${BRAND_CONFIG.promo.code} (10% OFF)**.\n` +
        `• **Search Button (Top Right):** Branded **A** search panel with quick chips (*Under ₹999*, *Hoops*, *Necklaces*, *Gift*).\n` +
        `• **Curated Looks:** Pick an occasion (*Everyday Glow*, *Workday Chic*, *Festive & Soirée*, *Luxury Gifting*) and add the complete styled set in 1 click.\n` +
        `• **Shop Collection:** Filter by **Necklaces, Earrings, Rings, Bracelets** with quick view & wishlist.\n` +
        `• **365-Day Shine Lab:** Interactive comparison showing why Atoma 18k PVD beats ordinary plated brass.\n` +
        `• **Brand Story & Founder:** Read *"What is Atoma?"*, **Brand Meaning**, and meet Founder **${BRAND_CONFIG.founder.name}**.\n` +
        `• **Ratings & Reviews:** View & write reviews separately for every single piece!`,
      actions: [
        { label: "Curated Looks", type: "scroll", target: "#style-attractions" },
        { label: "Shop All Pieces", type: "scroll", target: "#collections" },
        { label: "Meet Pooja Pathak", type: "scroll", target: "#founder" },
      ],
    };
  }

  // 4. Founder / Owner / Pooja Pathak / Brand Meaning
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

  // 5. Products / Categories / Prices in INR
  if (
    /price|rate|kitne|rupee|₹|necklace|earring|hoop|ring|bracelet|suite|set|under|product|item|collection/.test(
      q
    )
  ) {
    const productLines = INITIAL_PRODUCTS.map(
      (p) => `• **${p.name}** (${p.category}) — **${formatINR(p.price)}** (${p.rating.toFixed(1)}★)`
    ).join("\n");

    return {
      text:
        `**Atoma™ Collection & Prices (in ₹):**\n\n` +
        `${productLines}\n\n` +
        `💡 Use code **${BRAND_CONFIG.promo.code}** for an extra **10% OFF** on any piece above!`,
      actions: [
        { label: "Browse Shop Grid", type: "scroll", target: "#collections" },
        { label: "Apply ATOMA1166", type: "apply_promo" },
      ],
    };
  }

  // 6. Anti-tarnish / Waterproof / Care / Quality / Warranty
  if (/tarnish|water|shower|sweat|kala|skin|allergy|weight|light|warranty|material|gold|care/.test(q)) {
    return {
      text:
        `**Anti-Tarnish Craft & 2-Year Shine Guarantee:**\n\n` +
        `• **Material:** 316L Surgical Stainless Steel vacuum-bonded with **18k PVD Champagne Gold** (10x thicker than ordinary flash plating) & hypoallergenic titanium posts.\n` +
        `• **Waterproof & Sweat-Proof:** Safe for daily showers, humid weather, travel, and workouts.\n` +
        `• **Skin-Friendly:** 100% nickel-free — zero green marks or ear irritation.\n` +
        `• **Featherlight Comfort:** Pieces weigh just **2.1g – 7.1g** for effortless morning-to-night wear.`,
      actions: [
        { label: "Compare in Shine Lab", type: "scroll", target: "#pillars" },
        { label: "Shop Anti-Tarnish", type: "scroll", target: "#collections" },
      ],
    };
  }

  // 7. Reviews & Ratings ("review", "rating", "star", "write", "comment")
  if (/review|rating|star|feedback|comment|write/.test(q)) {
    return {
      text:
        `**How Separate Product Reviews Work:**\n\n` +
        `• **On Any Product Card:** Click the star badge (e.g. **4.9 ★**) to open that exact piece's **Piece Reviews** tab and read or write a review just for that item.\n` +
        `• **In the Reviews Hub (#community-love):** Use the **"Filter Reviews by Separate Product"** dropdown to view reviews for one piece at a time, check multi-dimensional ratings (*Shine, Comfort, Styling, Gift Box*), or click **Write a Review** for any specific piece.`,
      actions: [
        { label: "Go to Reviews Hub", type: "scroll", target: "#community-love" },
      ],
    };
  }

  // 8. Shipping / Gifting / Packaging
  if (/ship|deliver|gift|box|pack|free|time/.test(q)) {
    return {
      text:
        `**Shipping & Signature Keepsake Gifting:**\n\n` +
        `• **Free Shipping:** Complimentary insured shipping on all orders above **₹999**.\n` +
        `• **Gift-Ready Unboxing:** Every order arrives in Atoma's blush-ivory keepsake box + satin pouch.\n` +
        `• **Personal Gift Note:** Add a complimentary message inside your Bag before clicking **Book on WhatsApp (${BRAND_CONFIG.whatsapp.raw})**!`,
      actions: [
        { label: "Open Bag & Gift Note", type: "open_bag" },
        { label: "Explore Gift Sets", type: "scroll", target: "#style-attractions" },
      ],
    };
  }

  // Fallback smart response covering everything concisely
  return {
    text:
      `I can help with anything on **${BRAND_CONFIG.name}${BRAND_CONFIG.trademark}**! Here's a quick overview:\n\n` +
      `• **Shop & Prices:** Anti-tarnish 18k PVD gold pieces from **₹699 to ₹2,499** (#collections).\n` +
      `• **10% OFF Promo:** Apply **${BRAND_CONFIG.promo.code}** in your Bag or top bar.\n` +
      `• **How to Book:** Add pieces to your Bag and click **Book on WhatsApp (${BRAND_CONFIG.whatsapp.raw})**.\n` +
      `• **Founder:** Curated by **${BRAND_CONFIG.founder.name}** (#founder).\n\n` +
      `Tap a topic below or ask me about any piece, price, or booking step!`,
    actions: [
      { label: "How to Book?", type: "open_bag" },
      { label: "Apply ATOMA1166", type: "apply_promo" },
      { label: "WhatsApp 7607890127", type: "whatsapp" },
    ],
  };
}
