"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/types/product.type";
import { useAuth } from "@/context/authContext";
import { readApiResponse } from "@/lib/api-response";

interface WishlistContextValue {
  products: Product[];
  loading: boolean;
  error: string;
  toggle: (product: Product) => Promise<void>;
  refresh: (signal?: AbortSignal) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async (signal?: AbortSignal) => {
    if (signal?.aborted) return;
    if (!isAuthenticated) {
      setProducts([]);
      setError("");
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/wishlist", { cache: "no-store", signal });
      const result = await readApiResponse<{ data?: unknown }>(response, "Could not load wishlist");
      if (signal?.aborted) return;
      setProducts(Array.isArray(result.data) ? result.data as Product[] : []);
      setError("");
    } catch (err) {
      if (signal?.aborted) return;
      setError(err instanceof Error ? err.message : "Could not load wishlist");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (authLoading) return;
    const controller = new AbortController();
    void Promise.resolve().then(() => refresh(controller.signal));
    return () => controller.abort();
  }, [authLoading, refresh]);

  const toggle = useCallback(async (product: Product) => {
    const exists = products.some((item) => item._id === product._id);
    const response = await fetch("/api/wishlist", {
      method: exists ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product._id }),
    });
    await readApiResponse(response, "Could not update wishlist");
    setProducts((current) =>
      exists
        ? current.filter((item) => item._id !== product._id)
        : [product, ...current],
    );
    setError("");
  }, [products]);

  const value = useMemo(
    () => ({ products, loading: authLoading || (isAuthenticated && loading), error, toggle, refresh }),
    [products, authLoading, isAuthenticated, loading, error, toggle, refresh],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
