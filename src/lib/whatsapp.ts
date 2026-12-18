import { BRAND_CONFIG } from "@/config/brand";

/**
 * Builds a pre-filled WhatsApp booking URL targeting Atoma's WhatsApp desk (7607890127).
 */
export function buildWhatsAppBookingUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_CONFIG.whatsapp.number}?text=${encoded}`;
}
