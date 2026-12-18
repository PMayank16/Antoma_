import { BRAND_CONFIG } from "@/config/brand";

/**
 * Builds a pre-filled WhatsApp booking URL targeting Atoma's WhatsApp desk.
 */
export function buildWhatsAppBookingUrl(
  message: string,
  phoneNumber: string = BRAND_CONFIG.whatsapp.number
): string {
  const digits = phoneNumber.replace(/[^0-9]/g, "") || BRAND_CONFIG.whatsapp.number;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
