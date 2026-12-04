"use client";

import { getCart } from "@/actions/cart.action";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { type SubmitEvent, useEffect, useState } from "react";

type CartItem = {
  _id: string;
  count: number;
  price?: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
    price?: number;
    priceAfterDiscount?: number;
  };
};

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const token = (session as { accessToken: string } | null)?.accessToken;

  const [items, setItems] = useState<CartItem[]>([]);
  const [cartId, setCartId] = useState("");
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [payment, setPayment] = useState<"cash" | "online">("cash");

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      return;
    }

    async function loadCart() {
      const result = await getCart();
      const cart = result.data;

      setItems(cart.products);
      setCartId(cart._id);
      setLoading(false);
    }

    loadCart();
  }, [status]);

  function getPrice(item: CartItem) {
    return item.price || item.product.priceAfterDiscount || item.product.price || 0;
  }

  const subtotal = items.reduce(
    (total, item) => total + getPrice(item) * item.count,
    0
  );

  const itemCount = items.reduce((total, item) => total + item.count, 0);

  async function placeOrder(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPlacingOrder(true);

    const form = new FormData(event.currentTarget);

    const shippingAddress = {
      city: String(form.get("city")),
      details: String(form.get("details")),
      phone: String(form.get("phone")),
      postalCode: String(form.get("postalCode")),
    };

    try {
      if (payment === "online") {
        const response = await fetch(
          `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}/orders`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              token: token!,
            },
            body: JSON.stringify({ shippingAddress }),
          }
        );

        const result = await response.json();

        if (!response.ok) {
          setError(result.message);
          setPlacingOrder(false);
          return;
        }

        window.location.href = result.session.url;
        return;
      }

      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v2/orders/${cartId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token: token!,
          },
          body: JSON.stringify({ shippingAddress }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setError(result.message);
        setPlacingOrder(false);
        return;
      }

      router.push("/orders");
    } catch {
      setError("Could not complete your order. Please try again.");
      setPlacingOrder(false);
    }
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <p className="mt-3 text-slate-600">Sign in to check out.</p>
        <Link
          href="/login"
          className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-3 font-semibold text-white"
        >
          Sign In
        </Link>
      </main>
    );
  }

  if (loading) {
    return <main className="p-8 text-slate-500">Loading your checkout…</main>;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 text-xs text-slate-500">
          <Link href="/" className="hover:text-green-700">Home</Link> /
          <Link href="/cart" className="mx-1 hover:text-green-700">Cart</Link> /
          Checkout
        </p>

        <div className="mb-6 flex items-center gap-3">
          <span className="rounded-lg bg-green-700 p-2 text-xl text-white">▤</span>
          <div>
            <h1 className="text-2xl font-bold">Complete Your Order</h1>
            <p className="text-xs text-slate-500">
              Review your items and complete your purchase
            </p>
          </div>
          <Link href="/cart" className="ml-auto text-sm font-medium text-green-700">
            ← Back to Cart
          </Link>
        </div>

        {items.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-semibold">Your cart is empty.</p>
            <Link href="/shop" className="mt-3 inline-block text-green-700 hover:underline">
              Continue shopping
            </Link>
          </div>
        )}

        {items.length > 0 && (
          <form
            onSubmit={placeOrder}
            className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]"
          >
            <div className="space-y-5">
              <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <header className="bg-green-700 px-4 py-3 text-white">
                  <h2 className="font-semibold">Shipping Address</h2>
                  <p className="text-xs text-green-100">
                    Where should we deliver your order?
                  </p>
                </header>

                <div className="space-y-4 p-4">
                  <p className="rounded-lg bg-green-50 p-3 text-xs text-green-800">
                    Delivery Information — Please check your address for smooth delivery.
                  </p>

                  <label className="block text-xs font-medium">
                    City *
                    <input
                      name="city"
                      required
                      className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-green-600"
                      placeholder="e.g. Cairo, Alexandria, Giza"
                    />
                  </label>

                  <label className="block text-xs font-medium">
                    Street Address *
                    <textarea
                      name="details"
                      required
                      rows={2}
                      className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-green-600"
                      placeholder="Street name, building, floor, apartment"
                    />
                  </label>

                  <label className="block text-xs font-medium">
                    Phone Number *
                    <input
                      name="phone"
                      required
                      type="tel"
                      className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-green-600"
                      placeholder="01xxxxxxxxx"
                    />
                  </label>

                  
                </div>
              </section>

              <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <header className="bg-green-700 px-4 py-3 text-white">
                  <h2 className="font-semibold">Payment Method</h2>
                  <p className="text-xs text-green-100">
                    Choose how you’d like to pay
                  </p>
                </header>

                <div className="space-y-3 p-4">
                  <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${payment === "cash" ? "border-green-600 bg-green-50" : "border-slate-200"}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === "cash"}
                      onChange={() => setPayment("cash")}
                    />
                    <span>
                      <b className="block text-sm">Cash on Delivery</b>
                      <small className="text-xs text-slate-500">
                        Pay when your order arrives
                      </small>
                    </span>
                  </label>

                  <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${payment === "online" ? "border-green-600 bg-green-50" : "border-slate-200"}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === "online"}
                      onChange={() => setPayment("online")}
                    />
                    <span>
                      <b className="block text-sm">Pay by Card</b>
                      <small className="text-xs text-slate-500">
                        Secure checkout powered by Stripe
                      </small>
                    </span>
                  </label>

                  <p className="rounded-lg bg-green-50 p-3 text-xs text-green-800">
                    Secure &amp; encrypted payment
                  </p>
                </div>
              </section>
            </div>

            <aside className="h-fit overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-5">
              <header className="bg-green-700 px-4 py-3 text-white">
                <h2 className="font-semibold">Order Summary</h2>
                <p className="text-xs text-green-100">{itemCount} items</p>
              </header>

              <div className="p-4">
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item._id} className="flex items-center gap-3 rounded-lg bg-slate-50 p-2">
                      <img
                        src={item.product.imageCover}
                        alt={item.product.title}
                        className="h-12 w-11 rounded object-contain"
                      />
                      <div className="min-w-0 flex-1">
                        <b className="block truncate text-xs">{item.product.title}</b>
                        <small className="text-xs text-slate-500">
                          {item.count} × {getPrice(item)} EGP
                        </small>
                      </div>
                      <b className="text-xs">
                        {(getPrice(item) * item.count).toLocaleString()} EGP
                      </b>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-sm">
                  <span>Subtotal</span>
                  <b>{subtotal.toLocaleString()} EGP</b>
                </div>

                <div className="mt-2 flex justify-between text-sm">
                  <span>Shipping</span>
                  <b className="text-green-700">FREE</b>
                </div>

                <div className="mt-3 flex justify-between border-t border-slate-200 pt-3">
                  <b>Total</b>
                  <b className="text-lg text-green-700">
                    {subtotal.toLocaleString()} EGP
                  </b>
                </div>

                <button
                  disabled={placingOrder}
                  type="submit"
                  className="mt-4 w-full rounded-lg bg-green-700 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60"
                >
                  {placingOrder
                    ? "Processing..."
                    : payment === "online"
                      ? "Continue to Payment"
                      : "Place Order"}
                </button>

                {error && (
                  <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
                    {error}
                  </p>
                )}

                <p className="mt-4 text-center text-xs text-slate-500">
                  Secure Payment · Fast Delivery
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
}