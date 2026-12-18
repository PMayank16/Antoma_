"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { INITIAL_PRODUCTS } from "@/data/products";
import { initFirebaseAnalytics } from "@/lib/firebase/client";
import {
  addReviewToFirestore,
  addSubscriberToFirestore,
  createBookingOrderInFirestore,
  DEFAULT_SITE_SETTINGS,
  incrementReviewHelpfulInFirestore,
  subscribeOccasionLooks,
  subscribeProducts,
  subscribeReviews,
  subscribeSiteSettings,
} from "@/lib/firebase/service";
import type {
  BookingOrder,
  CartItem,
  CollectorReview,
  OccasionLookItem,
  Product,
  SiteSettings,
} from "@/types/jewelry";

export type QuickViewTab = "details" | "reviews";

interface StoreContextValue {
  products: Product[];
  siteSettings: SiteSettings;
  occasionLooks: OccasionLookItem[];
  firebaseConnected: boolean;
  firebaseError: string | null;
  cart: CartItem[];
  wishlist: string[];
  reviews: CollectorReview[];
  helpfulIds: string[];
  promoCode: string | null;
  discountPercent: number;
  discountAmount: number;
  finalTotal: number;
  isBagOpen: boolean;
  quickViewProduct: Product | null;
  quickViewTab: QuickViewTab;
  searchQuery: string;
  showWishlistOnly: boolean;
  totalItems: number;
  subtotal: number;
  setBagOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null, tab?: QuickViewTab) => void;
  setQuickViewTab: (tab: QuickViewTab) => void;
  setSearchQuery: (query: string) => void;
  setShowWishlistOnly: (value: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  addReview: (
    review: Omit<CollectorReview, "id" | "helpfulCount" | "dateLabel">
  ) => Promise<void>;
  toggleHelpful: (reviewId: string) => Promise<void>;
  recordBookingOrder: (
    order: Omit<BookingOrder, "id" | "createdAt">
  ) => Promise<string | null>;
  subscribeVipEmail: (email: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "atoma_cart_v2";
const WISHLIST_STORAGE_KEY = "atoma_wishlist_v1";
const PROMO_STORAGE_KEY = "atoma_promo_v1";
const STORE_CHANGE_EVENT = "atoma-store-change";

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

let cachedCartRaw: string | null | undefined;
let cachedCartParsed: CartItem[] = EMPTY_CART;

let cachedWishlistRaw: string | null | undefined;
let cachedWishlistParsed: string[] = EMPTY_WISHLIST;

let cachedPromoRaw: string | null | undefined;
let cachedPromoParsed: string | null = null;

function subscribeToLocalStore(callback: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === CART_STORAGE_KEY ||
      event.key === WISHLIST_STORAGE_KEY ||
      event.key === PROMO_STORAGE_KEY
    ) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(STORE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(STORE_CHANGE_EVENT, callback);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedCartRaw) return cachedCartParsed;
    cachedCartRaw = raw;
    if (!raw) {
      cachedCartParsed = EMPTY_CART;
      return cachedCartParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedCartParsed = Array.isArray(parsed)
      ? (parsed as CartItem[])
      : EMPTY_CART;
    return cachedCartParsed;
  } catch {
    return EMPTY_CART;
  }
}

function getWishlistSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === cachedWishlistRaw) return cachedWishlistParsed;
    cachedWishlistRaw = raw;
    if (!raw) {
      cachedWishlistParsed = EMPTY_WISHLIST;
      return cachedWishlistParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedWishlistParsed = Array.isArray(parsed)
      ? (parsed as string[])
      : EMPTY_WISHLIST;
    return cachedWishlistParsed;
  } catch {
    return EMPTY_WISHLIST;
  }
}

function getPromoSnapshot(): string | null {
  try {
    const raw = window.localStorage.getItem(PROMO_STORAGE_KEY);
    if (raw === cachedPromoRaw) return cachedPromoParsed;
    cachedPromoRaw = raw;
    cachedPromoParsed = raw || null;
    return cachedPromoParsed;
  } catch {
    return null;
  }
}

function writeCartStorage(nextCart: CartItem[]) {
  try {
    const raw = JSON.stringify(nextCart);
    cachedCartRaw = raw;
    cachedCartParsed = nextCart;
    window.localStorage.setItem(CART_STORAGE_KEY, raw);
    window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function writeWishlistStorage(nextWishlist: string[]) {
  try {
    const raw = JSON.stringify(nextWishlist);
    cachedWishlistRaw = raw;
    cachedWishlistParsed = nextWishlist;
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, raw);
    window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function writePromoStorage(code: string | null) {
  try {
    cachedPromoRaw = code;
    cachedPromoParsed = code;
    if (code) {
      window.localStorage.setItem(PROMO_STORAGE_KEY, code);
    } else {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
    }
    window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeToLocalStore,
    getCartSnapshot,
    () => EMPTY_CART
  );
  const wishlist = useSyncExternalStore(
    subscribeToLocalStore,
    getWishlistSnapshot,
    () => EMPTY_WISHLIST
  );
  const promoCode = useSyncExternalStore(
    subscribeToLocalStore,
    getPromoSnapshot,
    () => null
  );

  // Live Firestore-backed state with clean initial defaults before first snapshot
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(
    DEFAULT_SITE_SETTINGS
  );
  const [occasionLooks, setOccasionLooks] = useState<OccasionLookItem[]>([
    ...BRAND_CONFIG.occasionLooks,
  ]);
  const [reviews, setReviews] = useState<CollectorReview[]>(
    BRAND_CONFIG.collectorReviews
  );
  const [firebaseConnected, setFirebaseConnected] = useState(false);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  const [helpfulIds, setHelpfulIds] = useState<string[]>([]);
  const [isBagOpen, setBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProductState] =
    useState<Product | null>(null);
  const [quickViewTab, setQuickViewTab] = useState<QuickViewTab>("details");
  const [searchQuery, setSearchQuery] = useState("");
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  // Real-time Firestore listeners + Analytics init
  useEffect(() => {
    void initFirebaseAnalytics();

    const handleSyncError = (err: Error) => {
      setFirebaseError(err.message);
    };

    const unsubProducts = subscribeProducts((liveProducts) => {
      setFirebaseConnected(true);
      setFirebaseError(null);
      if (liveProducts.length > 0) {
        setProducts(liveProducts);
      }
    }, handleSyncError);

    const unsubSettings = subscribeSiteSettings((liveSettings) => {
      setFirebaseConnected(true);
      if (liveSettings) {
        setSiteSettings(liveSettings);
      }
    }, handleSyncError);

    const unsubLooks = subscribeOccasionLooks((liveLooks) => {
      if (liveLooks.length > 0) {
        setOccasionLooks(liveLooks);
      }
    }, handleSyncError);

    const unsubReviews = subscribeReviews((liveReviews) => {
      if (liveReviews.length > 0) {
        setReviews(liveReviews);
      }
    }, handleSyncError);

    return () => {
      unsubProducts();
      unsubSettings();
      unsubLooks();
      unsubReviews();
    };
  }, []);

  const setQuickViewProduct = useCallback(
    (product: Product | null, tab: QuickViewTab = "details") => {
      setQuickViewProductState(product);
      setQuickViewTab(tab);
    },
    []
  );

  const addToCart = useCallback((product: Product, quantity = 1) => {
    const current = getCartSnapshot();
    const existing = current.find((item) => item.product.id === product.id);
    const next = existing
      ? current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      : [...current, { product, quantity }];
    writeCartStorage(next);
    setBagOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    const current = getCartSnapshot();
    writeCartStorage(current.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getCartSnapshot();
    if (quantity <= 0) {
      writeCartStorage(current.filter((item) => item.product.id !== productId));
      return;
    }
    writeCartStorage(
      current.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    writeCartStorage(EMPTY_CART);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    const current = getWishlistSnapshot();
    const next = current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    writeWishlistStorage(next);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      const activeCode = siteSettings.promoCode.trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: "Please enter a promo code." };
      }
      if (normalized === activeCode) {
        writePromoStorage(activeCode);
        return {
          ok: true,
          message: `${activeCode} applied! You get ${siteSettings.promoDiscountPercent}% OFF.`,
        };
      }
      return {
        ok: false,
        message: `Invalid code. Try ${activeCode} for ${siteSettings.promoDiscountPercent}% OFF.`,
      };
    },
    [siteSettings.promoCode, siteSettings.promoDiscountPercent]
  );

  const removePromoCode = useCallback(() => {
    writePromoStorage(null);
  }, []);

  const addReview = useCallback(
    async (
      newReview: Omit<CollectorReview, "id" | "helpfulCount" | "dateLabel">
    ) => {
      try {
        await addReviewToFirestore(newReview);
      } catch {
        // Fallback local append if Firestore write rules are not yet open
        setReviews((prev) => [
          {
            ...newReview,
            id: `rev-local-${Date.now()}`,
            helpfulCount: 1,
            dateLabel: "Just now",
            createdAt: Date.now(),
          },
          ...prev,
        ]);
      }
    },
    []
  );

  const toggleHelpful = useCallback(
    async (reviewId: string) => {
      const alreadyVoted = helpfulIds.includes(reviewId);
      setHelpfulIds((prev) =>
        alreadyVoted
          ? prev.filter((id) => id !== reviewId)
          : [...prev, reviewId]
      );
      setReviews((prev) =>
        prev.map((rev) =>
          rev.id === reviewId
            ? {
                ...rev,
                helpfulCount: rev.helpfulCount + (alreadyVoted ? -1 : 1),
              }
            : rev
        )
      );
      try {
        await incrementReviewHelpfulInFirestore(
          reviewId,
          alreadyVoted ? -1 : 1
        );
      } catch {
        // Ignore if review only exists locally before seeding
      }
    },
    [helpfulIds]
  );

  const recordBookingOrder = useCallback(
    async (order: Omit<BookingOrder, "id" | "createdAt">) => {
      try {
        return await createBookingOrderInFirestore(order);
      } catch {
        return null;
      }
    },
    []
  );

  const subscribeVipEmail = useCallback(async (email: string) => {
    try {
      await addSubscriberToFirestore(email);
    } catch {
      // Allow UI confirmation gracefully even if Firestore rules restrict public writes
    }
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const discountPercent =
    promoCode === siteSettings.promoCode.trim().toUpperCase()
      ? siteSettings.promoDiscountPercent
      : 0;

  const discountAmount = useMemo(
    () => Math.round((subtotal * discountPercent) / 100),
    [subtotal, discountPercent]
  );

  const finalTotal = Math.max(0, subtotal - discountAmount);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      siteSettings,
      occasionLooks,
      firebaseConnected,
      firebaseError,
      cart,
      wishlist,
      reviews,
      helpfulIds,
      promoCode,
      discountPercent,
      discountAmount,
      finalTotal,
      isBagOpen,
      quickViewProduct,
      quickViewTab,
      searchQuery,
      showWishlistOnly,
      totalItems,
      subtotal,
      setBagOpen,
      setQuickViewProduct,
      setQuickViewTab,
      setSearchQuery,
      setShowWishlistOnly,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyPromoCode,
      removePromoCode,
      addReview,
      toggleHelpful,
      recordBookingOrder,
      subscribeVipEmail,
    }),
    [
      products,
      siteSettings,
      occasionLooks,
      firebaseConnected,
      firebaseError,
      cart,
      wishlist,
      reviews,
      helpfulIds,
      promoCode,
      discountPercent,
      discountAmount,
      finalTotal,
      isBagOpen,
      quickViewProduct,
      quickViewTab,
      searchQuery,
      showWishlistOnly,
      totalItems,
      subtotal,
      setQuickViewProduct,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyPromoCode,
      removePromoCode,
      addReview,
      toggleHelpful,
      recordBookingOrder,
      subscribeVipEmail,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
