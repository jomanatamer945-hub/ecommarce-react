
"use client";

import { useState } from "react";
import { Plus, LoaderCircle } from "lucide-react";
import { readApiResponse } from "@/lib/api-response";

export default function AddToCartButton({
  productId,
}: {
  productId: string;
}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleAddToCart() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      await readApiResponse(response, "Failed to add product");

      setMessage("Added to cart!");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={handleAddToCart}
        disabled={loading}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-200 text-white transition hover:bg-pink-400 disabled:opacity-50"
      >
        {loading ? (
          <LoaderCircle className="animate-spin" size={20} />
        ) : (
          <Plus size={20} />
        )}
      </button>

      {message && (
        <p className="text-xs text-pink-300">
          {message}
        </p>
      )}
    </div>
  );
}
