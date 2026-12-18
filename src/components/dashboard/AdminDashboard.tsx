"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Database,
  Gem,
  LayoutDashboard,
  Loader2,
  Menu,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { AtomaAMonogram } from "@/components/AtomaLogo";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/currency";
import {
  deleteBookingOrderInFirestore,
  deleteProductFromFirestore,
  deleteReviewFromFirestore,
  saveProductToFirestore,
  seedInitialStoreToFirestore,
  subscribeOrders,
  subscribeSubscribers,
  toggleReviewVerifiedInFirestore,
  updateBookingStatusInFirestore,
} from "@/lib/firebase/service";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import type {
  BookingOrder,
  BookingStatus,
  Product,
  VipSubscriber,
} from "@/types/jewelry";
import { ProductEditorModal } from "./ProductEditorModal";
import { CuratedLooksTab, SiteSettingsTab } from "./SiteSettingsTab";

type DashboardTab =
  | "overview"
  | "products"
  | "orders"
  | "looks"
  | "reviews"
  | "settings"
  | "subscribers";

const TABS: {
  id: DashboardTab;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Gem },
  { id: "orders", label: "Orders & Bookings", icon: ShoppingBag },
  { id: "looks", label: "Curated Looks", icon: Sparkles },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "settings", label: "Site & Founder", icon: Settings },
  { id: "subscribers", label: "VIP & Firebase", icon: Users },
];

const ORDER_STATUSES: BookingStatus[] = [
  "Pending WhatsApp",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Cancelled",
];

const FIRESTORE_RULES_SNIPPET = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{docId} { allow read, write: if true; }
    match /siteSettings/{docId} { allow read, write: if true; }
    match /occasionLooks/{docId} { allow read, write: if true; }
    match /reviews/{docId} { allow read, write: if true; }
    match /orders/{docId} { allow read, write: if true; }
    match /subscribers/{docId} { allow read, write: if true; }
  }
}`;

export function AdminDashboard() {
  const {
    products,
    siteSettings,
    occasionLooks,
    reviews,
    firebaseConnected,
    firebaseError,
  } = useStore();

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProductOpen, setIsNewProductOpen] = useState(false);

  const [orders, setOrders] = useState<BookingOrder[]>([]);
  const [subscribers, setSubscribers] = useState<VipSubscriber[]>([]);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    const unsubOrders = subscribeOrders(
      (items) => setOrders(items),
      (err) => setAdminError(err.message)
    );
    const unsubSubs = subscribeSubscribers(
      (items) => setSubscribers(items),
      (err) => setAdminError(err.message)
    );
    return () => {
      unsubOrders();
      unsubSubs();
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4000);
  };

  const handleSeedDatabase = async () => {
    setSeeding(true);
    setAdminError(null);
    try {
      await seedInitialStoreToFirestore();
      showToast(
        "Starter catalog, curated looks, reviews & settings synced to Firebase!"
      );
    } catch (err) {
      setAdminError(
        err instanceof Error
          ? err.message
          : "Could not seed Firestore. Check Firestore Rules in Firebase Console."
      );
    } finally {
      setSeeding(false);
    }
  };

  const stats = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.finalTotal, 0);
    const avgRating =
      reviews.length > 0
        ? (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        : "5.0";
    return {
      totalRevenue,
      totalOrders: orders.length,
      inStockProducts: products.filter((p) => p.inStock).length,
      totalProducts: products.length,
      avgRating,
      totalReviews: reviews.length,
      totalSubscribers: subscribers.length,
    };
  }, [orders, products, reviews, subscribers]);

  const combinedError = adminError || firebaseError;

  return (
    <div className="min-h-screen bg-ivory text-ink">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle dashboard sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-ivory md:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-ink">
              <AtomaAMonogram className="h-7 w-7" darkBackdrop />
            </div>

            <div>
              <p className="font-serif text-xl font-semibold leading-none text-ink">
                {siteSettings.brandName} Studio Dashboard
              </p>
              <p className="text-[10px] font-medium tracking-wider text-muted uppercase">
                Owner: {siteSettings.founderName} • Firebase Real-Time Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                combinedError
                  ? "border-amber-300 bg-amber-50 text-amber-900"
                  : firebaseConnected
                    ? "border-emerald-700/25 bg-emerald-50 text-emerald-900"
                    : "border-hairline bg-ivory text-taupe"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  combinedError
                    ? "bg-amber-500"
                    : firebaseConnected
                      ? "bg-emerald-600"
                      : "bg-gold"
                }`}
              />
              {combinedError
                ? "Check Firestore Rules"
                : firebaseConnected
                  ? "Firebase Live"
                  : "Connecting..."}
            </span>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-blush-border bg-blush px-4 py-1.5 text-xs font-semibold text-ink transition hover:bg-blush-hover"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Live Storefront</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Sidebar Navigation */}
        <aside
          className={`${
            mobileNavOpen ? "block" : "hidden"
          } md:block md:col-span-3`}
        >
          <div className="sticky top-24 space-y-2 rounded-3xl border border-hairline bg-cream p-3 card-silk-shadow">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-ink text-cream shadow-xs"
                      : "text-taupe hover:bg-blush/50 hover:text-ink"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === "orders" && orders.length > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] ${
                        active
                          ? "bg-gold text-ink"
                          : "bg-blush text-ink"
                      }`}
                    >
                      {orders.length}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="mt-4 border-t border-hairline pt-3">
              <button
                type="button"
                onClick={handleSeedDatabase}
                disabled={seeding}
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-gold/50 bg-ivory px-3 py-2.5 text-[11px] font-semibold text-ink transition hover:bg-blush/50 disabled:opacity-60"
              >
                {seeding ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Database className="h-3.5 w-3.5 text-gold-dark" />
                )}
                <span>Sync Starter Data to Firebase</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="space-y-6 md:col-span-9">
          {toast && (
            <div className="flex items-center justify-between rounded-2xl border border-gold/50 bg-blush/70 px-4 py-3 text-xs font-semibold text-ink shadow-xs">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-dark" />
                {toast}
              </span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-taupe hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {combinedError && (
            <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-xs text-amber-950">
              <p className="font-semibold">
                Firebase Permission / Setup Notice: {combinedError}
              </p>
              <p className="mt-1 text-amber-900">
                Make sure <strong>Firestore Database</strong> is created in
                Firebase Console (`antoma`) and rules allow read/write (see the{" "}
                <strong>VIP &amp; Firebase</strong> tab for copy-paste rules).
              </p>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Booking Volume
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-ink">
                    {formatINR(stats.totalRevenue)}
                  </p>
                  <p className="mt-1 text-xs text-gold-dark">
                    {stats.totalOrders} live WhatsApp bookings
                  </p>
                </div>

                <div className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Active Products
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-ink">
                    {stats.inStockProducts} / {stats.totalProducts}
                  </p>
                  <p className="mt-1 text-xs text-taupe">
                    Synced in real time
                  </p>
                </div>

                <div className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Collector Rating
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-ink">
                    {stats.avgRating} ★
                  </p>
                  <p className="mt-1 text-xs text-taupe">
                    {stats.totalReviews} verified reviews
                  </p>
                </div>

                <div className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                  <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    VIP Subscribers
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-ink">
                    {stats.totalSubscribers}
                  </p>
                  <p className="mt-1 text-xs text-taupe">
                    Promo: {siteSettings.promoCode} ({siteSettings.promoDiscountPercent}% OFF)
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold/40 bg-cream p-6 card-silk-shadow">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    Manage Your Website in Real Time
                  </h2>
                  <p className="mt-1 text-xs text-taupe">
                    Add products, upload photos, update promo codes, or review
                    bookings — changes appear immediately on the storefront.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsNewProductOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-cream hover:bg-taupe"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Jewellery Piece</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("settings")}
                    className="rounded-full border border-blush-border bg-blush px-5 py-2.5 text-xs font-semibold text-ink hover:bg-blush-hover"
                  >
                    Edit Promo &amp; Founder
                  </button>
                </div>
              </div>

              {/* Recent Bookings Preview */}
              <div className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    Recent WhatsApp Bookings
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="text-xs font-semibold text-gold-dark hover:underline"
                  >
                    View all →
                  </button>
                </div>

                {orders.length === 0 ? (
                  <p className="mt-4 rounded-2xl border border-hairline bg-ivory p-5 text-center text-xs text-muted">
                    No WhatsApp bookings yet. When a customer taps &ldquo;Book
                    on WhatsApp&rdquo; on the storefront, it appears here
                    immediately!
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {orders.slice(0, 4).map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-ivory p-4 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-ink">
                            {order.orderRef} • {order.customerName}
                          </p>
                          <p className="text-muted">
                            {order.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-ink">
                            {formatINR(order.finalTotal)}
                          </span>
                          <span className="rounded-full bg-blush px-3 py-1 text-[10px] font-semibold text-ink">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS MANAGER */}
          {activeTab === "products" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    Jewellery Catalog ({products.length})
                  </h2>
                  <p className="text-xs text-muted">
                    Add, edit, toggle stock, or upload new piece photography.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsNewProductOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-cream hover:bg-taupe"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add New Piece</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 rounded-3xl border border-hairline bg-cream p-4 card-silk-shadow"
                  >
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-silk">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-semibold tracking-wider text-gold-dark uppercase">
                            {product.category}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              product.inStock
                                ? "bg-emerald-50 text-emerald-800"
                                : "bg-blush text-taupe"
                            }`}
                          >
                            {product.inStock ? "In Stock" : "Sold Out"}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-ink">
                          {product.name}
                        </h3>
                        <p className="text-xs font-semibold text-ink">
                          {formatINR(product.price)}{" "}
                          {product.compareAtPrice && (
                            <span className="font-normal text-muted line-through">
                              {formatINR(product.compareAtPrice)}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingProduct(product)}
                          className="inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-[11px] font-semibold text-ink hover:border-gold"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={async () => {
                            await saveProductToFirestore({
                              ...product,
                              inStock: !product.inStock,
                            });
                            showToast(
                              `${product.name} marked ${
                                !product.inStock ? "In Stock" : "Sold Out"
                              }`
                            );
                          }}
                          className="rounded-full border border-blush-border bg-blush/60 px-3 py-1 text-[11px] font-semibold text-ink hover:bg-blush"
                        >
                          {product.inStock ? "Mark Sold Out" : "Restock"}
                        </button>

                        <button
                          type="button"
                          onClick={async () => {
                            await deleteProductFromFirestore(product.id);
                            showToast(`Deleted "${product.name}"`);
                          }}
                          aria-label={`Delete ${product.name}`}
                          className="ml-auto text-muted hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS & WHATSAPP BOOKINGS */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              <div className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Live Bookings &amp; WhatsApp Orders ({orders.length})
                </h2>
                <p className="text-xs text-muted">
                  Every booking placed from the Shopping Bag or Quick View
                  streams here in real time.
                </p>
              </div>

              {orders.length === 0 ? (
                <div className="rounded-3xl border border-hairline bg-cream p-10 text-center">
                  <Package className="mx-auto h-8 w-8 text-gold-dark" />
                  <p className="mt-3 font-serif text-2xl font-semibold text-ink">
                    No bookings recorded yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Add an item to your bag on the live storefront and click
                    &ldquo;Book on WhatsApp&rdquo; to test real-time order sync.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-blush px-3 py-0.5 text-xs font-bold text-ink">
                              {order.orderRef}
                            </span>
                            <span className="font-serif text-xl font-semibold text-ink">
                              {order.customerName}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted">
                            {order.customerPhone || "No phone entered"} •{" "}
                            {order.customerCity || "City pending on WhatsApp"}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <select
                            aria-label="Booking status"
                            value={order.status}
                            onChange={async (e) => {
                              const nextStatus = e.target
                                .value as BookingStatus;
                              await updateBookingStatusInFirestore(
                                order.id,
                                nextStatus
                              );
                              showToast(
                                `Order ${order.orderRef} updated to ${nextStatus}`
                              );
                            }}
                            className="rounded-full border border-hairline bg-ivory px-3.5 py-1.5 text-xs font-semibold text-ink focus:border-gold focus:outline-none"
                          >
                            {ORDER_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={async () => {
                              await deleteBookingOrderInFirestore(order.id);
                              showToast(`Removed order ${order.orderRef}`);
                            }}
                            aria-label={`Delete ${order.orderRef}`}
                            className="text-muted hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2">
                        {order.items.map((item, idx) => (
                          <div
                            key={`${item.productId}-${idx}`}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="font-medium text-ink">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="text-taupe">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                        {order.giftNote && (
                          <p className="rounded-xl bg-ivory px-3 py-2 text-xs italic text-taupe">
                            Gift Note: &ldquo;{order.giftNote}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
                        <div className="text-xs">
                          <span className="text-muted">Final Total: </span>
                          <strong className="font-serif text-xl text-ink">
                            {formatINR(order.finalTotal)}
                          </strong>
                          {order.promoCode && (
                            <span className="ml-2 text-gold-dark">
                              ({order.promoCode} -{formatINR(order.discountAmount)})
                            </span>
                          )}
                        </div>

                        {order.customerPhone && (
                          <a
                            href={buildWhatsAppBookingUrl(
                              `Hello ${order.customerName}! Regarding your Atoma booking ${order.orderRef} (${formatINR(order.finalTotal)}): your status is now *${order.status}*.`,
                              order.customerPhone
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Update Customer on WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: CURATED LOOKS */}
          {activeTab === "looks" && (
            <CuratedLooksTab
              looks={occasionLooks}
              products={products}
              onToast={showToast}
            />
          )}

          {/* TAB 5: REVIEWS MODERATION */}
          {activeTab === "reviews" && (
            <div className="space-y-4">
              <div className="rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Customer Reviews Moderation ({reviews.length})
                </h2>
                <p className="text-xs text-muted">
                  Toggle verified badges or remove unwanted comments in real
                  time.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex flex-col justify-between rounded-3xl border border-hairline bg-cream p-5 card-silk-shadow"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-gold-dark">
                          {rev.pieceName}
                        </span>
                        <span className="text-xs font-bold text-ink">
                          {rev.rating.toFixed(1)} ★
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-lg font-semibold text-ink">
                        {rev.title}
                      </h3>
                      <p className="mt-1 text-xs text-taupe">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-xs">
                      <span className="font-medium text-ink">
                        {rev.author} ({rev.city})
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await toggleReviewVerifiedInFirestore(
                              rev.id,
                              !rev.verified
                            );
                            showToast(
                              `Updated verification for ${rev.author}`
                            );
                          }}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            rev.verified
                              ? "bg-blush text-ink"
                              : "border border-hairline bg-ivory text-muted"
                          }`}
                        >
                          <BadgeCheck className="h-3.5 w-3.5 text-gold-dark" />
                          <span>{rev.verified ? "Verified" : "Verify"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteReviewFromFirestore(rev.id);
                            showToast("Review deleted.");
                          }}
                          aria-label="Delete review"
                          className="text-muted hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SITE SETTINGS, PROMO & FOUNDER */}
          {activeTab === "settings" && (
            <SiteSettingsTab
              key={JSON.stringify(siteSettings)}
              initialSettings={siteSettings}
              onToast={showToast}
            />
          )}

          {/* TAB 7: VIP SUBSCRIBERS & FIREBASE SETUP */}
          {activeTab === "subscribers" && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-hairline bg-cream p-6 card-silk-shadow">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  VIP Guest List Subscribers ({subscribers.length})
                </h2>
                {subscribers.length === 0 ? (
                  <p className="mt-3 text-xs text-muted">
                    No email subscribers yet. Visitors joining from the Follow
                    Atoma section appear here live.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-hairline">
                    {subscribers.map((sub) => (
                      <li
                        key={sub.id}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <span className="font-medium text-ink">
                          {sub.email}
                        </span>
                        <span className="text-muted">Subscribed</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-3xl border border-gold/40 bg-cream p-6 card-silk-shadow">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Firebase Project (`antoma`) Firestore Rules
                </h3>
                <p className="mt-1 text-xs text-taupe">
                  In Firebase Console → <strong>Firestore Database → Rules</strong>
                  , make sure rules allow your storefront &amp; dashboard to read
                  and write:
                </p>
                <pre className="mt-4 overflow-x-auto rounded-2xl bg-ink p-4 font-mono text-[11px] leading-relaxed text-cream">
                  {FIRESTORE_RULES_SNIPPET}
                </pre>
              </div>
            </div>
          )}
        </main>
      </div>

      {(isNewProductOpen || editingProduct) && (
        <ProductEditorModal
          product={editingProduct}
          onClose={() => {
            setIsNewProductOpen(false);
            setEditingProduct(null);
          }}
          onSaved={showToast}
        />
      )}
    </div>
  );
}
