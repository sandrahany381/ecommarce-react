"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { getCart, updateCartItem,removeCartItem,} from "@/actions/cart.action";
import { Button } from "@/components/ui/button";
import {
  FaShoppingCart,
  FaTruck,
  FaUndo,
  FaShieldAlt,
  FaPhone,
} from "react-icons/fa";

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
    category?: {
      name: string;
    };
  };
};

export default function CartPage() {
  const { status } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      return;
    }

    async function loadCart() {
      try {
        const result = await getCart();

        if (result.status === "fail") {
          setError(result.message || "Could not load your cart.");
          return;
        }

        setItems(result.data?.products || result.data?.data?.products || []);
      } catch {
        setError("Could not load your cart.");
      } finally {
        setLoading(false);
      }
    }

    loadCart();
  }, [status]);

  async function refreshCart() {
    const result = await getCart();

    if (result.status === "fail") {
      setError(result.message || "Could not update your cart.");
      return;
    }

    setItems(result.data?.products || result.data?.data?.products || []);
  }

  async function updateQuantity(productId: string, count: number) {
    if (count < 1) return;

    const result = await updateCartItem(productId, count);

    if (result.ok) {
      refreshCart();
    }
  }

  async function removeItem(productId: string) {
    const result = await removeCartItem(productId);

    if (result.ok) {
      refreshCart();
    }
  }

  function getPrice(item: CartItem) {
    return Number(
      item.price ||
        item.product.priceAfterDiscount ||
        item.product.price ||
        0
    );
  }

  const total = items.reduce(
    (sum, item) => sum + getPrice(item) * item.count,
    0
  );

  const itemCount = items.reduce((sum, item) => sum + item.count, 0);

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="text-3xl font-bold text-slate-900">Shopping Cart</h1>
        <p className="mt-3 text-slate-600">Sign in to view your cart.</p>
        <Link
          href="/login"
          className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
        >
          Sign In
        </Link>
      </main>
    );
  }

  if (loading) {
    return <p className="p-8 text-slate-500">Loading your cart...</p>;
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm text-slate-500">
          <Link href="/" className="hover:text-green-700">Home</Link>
          {" / Shopping Cart"}
        </p>

        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          <FaShoppingCart className="text-green-700" />
          Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          You have{" "}
          <span className="font-semibold text-green-700">{itemCount} items</span>{" "}
          in your cart
        </p>

        {items.length === 0 && (
          <div className="mt-8 rounded-xl border bg-white p-8 text-center">
            <p className="font-semibold text-slate-800">Your cart is empty.</p>
            <Link
              href="/shop"
              className="mt-3 inline-block text-green-700 hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <section className="space-y-4">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="h-24 w-24 self-center rounded-lg bg-slate-50 object-contain p-2 sm:self-auto"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-green-700">
                      {item.product.category?.name || "FreshCart"}
                    </p>

                    <h2 className="mt-1 font-semibold text-slate-900">
                      {item.product.title}
                    </h2>

                    <p className="mt-2 text-sm font-bold text-green-700">
                      {getPrice(item)} EGP{" "}
                      <span className="font-normal text-slate-500">per unit</span>
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          updateQuantity(item.product._id, item.count - 1)
                        }
                        disabled={item.count <= 1}
                      >
                        −
                      </Button>

                      <span>{item.count}</span>

                      <Button
                        type="button"
                        size="icon"
                        className="bg-green-700 hover:bg-green-800"
                        onClick={() =>
                          updateQuantity(item.product._id, item.count + 1)
                        }
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end">
                    <p className="text-sm text-slate-500">
                      Total:{" "}
                      <strong className="text-slate-900">
                        {getPrice(item) * item.count} EGP
                      </strong>
                    </p>

                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => removeItem(item.product._id)}
                    >
                      Remove
                    </Button>
                  </div>
                </article>
              ))}

              <Link
                href="/shop"
                className="inline-block py-2 text-sm text-green-700 hover:underline"
              >
                ← Continue Shopping
              </Link>
            </section>

            <aside className="h-fit overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-green-700 px-5 py-4 text-white">
                <h2 className="font-bold">Order Summary</h2>
                <p className="text-xs">{itemCount} items in your cart</p>
              </div>

              <div className="p-5">
                <div className="rounded-lg bg-green-50 p-4">
                  <p className="font-semibold text-green-800">Free Shipping!</p>
                  <p className="text-sm text-green-700">
                    You qualify for free delivery.
                  </p>
                </div>

                <div className="mt-5 flex justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span>{total} EGP</span>
                </div>

                <div className="mt-3 flex justify-between text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-700">FREE</span>
                </div>

                <div className="my-4 border-t" />

                <div className="flex justify-between font-bold text-slate-900">
                  <span>Total</span>
                  <span>{total} EGP</span>
                </div>

                <Link href="/checkout">
                  <Button className="mt-5 w-full bg-green-700 hover:bg-green-800">
                    Secure Checkout
                  </Button>
                </Link>

                <p className="mt-4 text-center text-xs text-slate-500">
                  Secure Payment · Fast Delivery
                </p>
              </div>
            </aside>
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-3 rounded-xl bg-green-50 p-4 text-center text-xs text-slate-700 sm:grid-cols-4">
          <p className="flex items-center justify-center gap-2">
            <FaTruck className="text-green-700" /> Free Shipping
          </p>
          <p className="flex items-center justify-center gap-2">
            <FaUndo className="text-green-700" /> Easy Returns
          </p>
          <p className="flex items-center justify-center gap-2">
            <FaShieldAlt className="text-green-700" /> Secure Payment
          </p>
          <p className="flex items-center justify-center gap-2">
            <FaPhone className="text-green-700" /> 24/7 Support
          </p>
        </div>
      </div>
    </main>
  );
}