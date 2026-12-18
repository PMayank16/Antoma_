"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock,
  CreditCard,
  RefreshCw,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SparkleIcon } from "./AtomaLogo";

interface PolicyFaq {
  id: string;
  question: string;
  answer: string;
}

const STORE_FAQS: PolicyFaq[] = [
  {
    id: "dispatch",
    question: "How fast is shipping & how do I track my order?",
    answer:
      "All confirmed orders are carefully quality-checked, packed in our blush-ivory keepsake box, and dispatched within 24–48 hours across India. Delivery takes 3–5 business days, and tracking details are shared directly on your WhatsApp.",
  },
  {
    id: "payment",
    question: "What payment options are accepted when booking?",
    answer: `Once you tap Book on WhatsApp (${BRAND_CONFIG.whatsapp.display}), our order desk confirms availability and shares secure UPI / Bank Transfer details, or Cash on Delivery (COD) availability for your pincode.`,
  },
  {
    id: "sizing",
    question: "Will necklaces, bracelets, and rings fit comfortably?",
    answer:
      "Yes! Necklaces come with a 16-inch chain plus a 2-inch adjustable extender (16\"–18\"). Bracelets include sliding/extender clasps for 6\"–7.5\" wrists, and our rings feature smooth comfort-fit US 6–8 / adjustable sizing.",
  },
  {
    id: "exchange",
    question: "What is your exchange & anti-tarnish warranty policy?",
    answer: `We offer a 7-day easy exchange on unused pieces in original packaging, plus a 2-Year Anti-Tarnish Shine Guarantee on 18k PVD gold plating. Message ${BRAND_CONFIG.whatsapp.display} with your order details for instant support.`,
  },
];

export function StorePoliciesSection() {
  const [openId, setOpenId] = useState<string>("dispatch");

  return (
    <section
      id="store-policies"
      className="border-b border-hairline bg-cream py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Real Trust & Service Cards */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blush-border bg-blush px-4 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
              <SparkleIcon className="h-3.5 w-3.5 text-gold-dark" />
              Customer Care &amp; Policies
            </span>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Transparent Service, From Atelier to Doorstep
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-taupe">
              Every order is personally overseen by {BRAND_CONFIG.founder.name}
              &apos;s team with clear dispatch timelines, secure payment
              options, and real WhatsApp support on{" "}
              <strong className="text-ink">
                {BRAND_CONFIG.whatsapp.display}
              </strong>
              .
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-hairline bg-ivory p-4">
                <Truck className="h-4 w-4 text-gold-dark" />
                <p className="mt-2 text-xs font-semibold text-ink">
                  24–48 Hr Dispatch
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Free shipping over ₹999 across India
                </p>
              </div>
              <div className="rounded-2xl border border-hairline bg-ivory p-4">
                <CreditCard className="h-4 w-4 text-gold-dark" />
                <p className="mt-2 text-xs font-semibold text-ink">
                  UPI, Card &amp; COD
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Confirmed safely via WhatsApp desk
                </p>
              </div>
              <div className="rounded-2xl border border-hairline bg-ivory p-4">
                <RefreshCw className="h-4 w-4 text-gold-dark" />
                <p className="mt-2 text-xs font-semibold text-ink">
                  7-Day Easy Exchange
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Simple swap on unused pieces
                </p>
              </div>
              <div className="rounded-2xl border border-hairline bg-ivory p-4">
                <Ruler className="h-4 w-4 text-gold-dark" />
                <p className="mt-2 text-xs font-semibold text-ink">
                  Adjustable Fit
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Extender chains &amp; comfort sizing
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-hairline bg-ivory px-4 py-3 text-xs text-taupe">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Clock className="h-3.5 w-3.5 text-gold-dark" />
                Mon–Sat, 10 AM – 7 PM IST
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" />
                2-Year Anti-Tarnish Warranty
              </span>
            </div>
          </div>

          {/* Right Interactive FAQ Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {STORE_FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-hairline bg-ivory transition hover:border-gold/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-serif text-xl font-semibold text-ink">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-gold-dark transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-hairline/70 px-5 py-4 text-sm leading-relaxed text-taupe">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
