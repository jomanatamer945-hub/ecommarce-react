
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import { readApiResponse } from "@/lib/api-response";

type PaymentMethod = "cash" | "visa";

export default function CheckoutPage() {
  const [cartId, setCartId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [clearCartWarning, setClearCartWarning] = useState("");

  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("cash");

  // Get Cart ID
  useEffect(() => {
    async function getCartId() {
      try {
        const response = await fetch("/api/cart", {
          cache: "no-store",
        });

        const result = await readApiResponse<{ data?: { _id?: string } }>(
          response,
          "Could not load your cart",
        );

        if (!result.data?._id) {
          throw new Error("Cart ID was not found");
        }

        setCartId(result.data._id);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    getCartId();
  }, []);

  // Handle Checkout
  async function handleCheckout(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!cartId) {
      setError("Your cart was not found");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setClearCartWarning("");

      // Select API Endpoint
      const endpoint =
        paymentMethod === "cash"
          ? `/api/orders/${cartId}`
          : `/api/orders/checkout-session/${cartId}`;

      // Send Order Request
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          details,
          phone,
          city,
        }),
      });

      // Read Response Safely
      const result = await readApiResponse<{
        session?: { url?: string };
      }>(response, "Failed to create order");

      // Visa Payment
      if (paymentMethod === "visa") {
        const checkoutUrl = result.session?.url;

        if (!checkoutUrl) {
          throw new Error(
            "Payment URL was not returned by the API"
          );
        }

        window.location.href = checkoutUrl;
        return;
      }

      // Cash on Delivery
      // Order created successfully, now clear cart
      try {
        const clearResponse = await fetch("/api/cart", {
          method: "DELETE",
        });

        await readApiResponse<unknown>(clearResponse, "Could not clear cart");
      } catch (clearError) {
        setClearCartWarning(
          clearError instanceof Error
            ? clearError.message
            : "Cart could not be cleared"
        );
      }

      // Show success because order was already created
      setSuccess(true);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle
          className="animate-spin text-pink-400"
          size={40}
        />
      </div>
    );
  }

  // Success
  if (success) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-black">
        <h1 className="mb-4 text-3xl font-bold text-pink-400">
          Order Created Successfully!
        </h1>

        <p className="mb-6 text-gray-600">
          Your order has been placed successfully.
        </p>

        <Link
          href="/orders"
          className="mb-6 inline-block rounded-lg border border-pink-200 px-6 py-3 font-semibold text-pink-600 hover:bg-pink-50"
        >
          View your orders
        </Link>

        {clearCartWarning && (
          <p className="mx-auto mb-6 max-w-md rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
            Your order was created, but the cart could not be
            cleared. Please refresh your cart before ordering again.
            <br />
            Details: {clearCartWarning}
          </p>
        )}

        <Link
          href="/"
          className="rounded-lg bg-pink-300 px-6 py-3 text-white hover:bg-pink-400"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 text-black">

      <h1 className="mb-2 text-3xl font-bold">
        Checkout
      </h1>

      <p className="mb-8 text-gray-500">
        Enter your shipping information.
      </p>

      {error && (
        <p className="mb-5 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <form
        onSubmit={handleCheckout}
        className="space-y-6"
      >

        {/* Address Details */}
        <div>
          <label className="mb-2 block font-medium">
            Address Details
          </label>

          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Enter your full address"
            required
            rows={4}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-pink-400"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block font-medium">
            Phone Number
          </label>

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            required
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-pink-400"
          />
        </div>

        {/* City */}
        <div>
          <label className="mb-2 block font-medium">
            City
          </label>

          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your city"
            required
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-pink-400"
          />
        </div>

        {/* Payment Method */}
        <div>
          <label className="mb-3 block text-lg font-semibold">
            Choose Payment Method
          </label>

          <div className="space-y-3">

            {/* Cash on Delivery */}
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                paymentMethod === "cash"
                  ? "border-pink-300 bg-pink-50"
                  : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={() => setPaymentMethod("cash")}
                className="accent-pink-300"
              />

              <div className="flex-1">
                <p className="font-semibold">
                  Cash on Delivery
                </p>

                <p className="text-sm text-gray-500">
                  Pay when your order arrives
                </p>
              </div>

              <span className="font-semibold text-pink-400">
                Cash
              </span>
            </label>

            {/* Visa */}
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                paymentMethod === "visa"
                  ? "border-pink-400 bg-pink-50"
                  : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="visa"
                checked={paymentMethod === "visa"}
                onChange={() => setPaymentMethod("visa")}
                className="accent-pink-300"
              />

              <div className="flex-1">
                <p className="font-semibold">
                  Visa / Credit Card
                </p>

                <p className="text-sm text-gray-500">
                  Pay securely online
                </p>
              </div>

              <span className="font-bold text-blue-600">
                VISA
              </span>
            </label>

          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting || !cartId}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-300 py-3 font-semibold text-white transition hover:bg-pink-400 disabled:opacity-50"
        >
          {submitting && (
            <LoaderCircle
              className="animate-spin"
              size={20}
            />
          )}

          {submitting
            ? "Processing..."
            : paymentMethod === "cash"
              ? "Place Order"
              : "Pay Now"}
        </button>

      </form>
    </div>
  );
}
