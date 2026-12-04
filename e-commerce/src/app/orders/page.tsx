"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

type Item = {
  _id: string;
  count: number;
  price: number;
  product: {
    title: string;
    imageCover: string;
    price: number;
  };
};

type Order = {
  _id: string;
  id: number;
  createdAt: string;
  isPaid: boolean;
  isDelivered: boolean;
  totalOrderPrice: number;
  cartItems: Item[];
  shippingAddress: {
    city: string;
    details: string;
    phone: string;
  };
};

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const userId = session?.id;
  const token = session?.accessToken;

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openOrder, setOpenOrder] = useState("");

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      return;
    }

    async function loadOrders() {
      try {
        const response = await fetch(
          `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
          {
            headers: { token: token || "" },
            cache: "no-store",
          }
        );

        const result: Order[] = await response.json();

        if (!response.ok) {
          setError("Could not load your orders.");
          return;
        }

        setOrders(result);

        if (result.length > 0) {
          setOpenOrder(result[0]._id);
        }
      } catch {
        setError("Could not load your orders.");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [status, userId, token]);

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-2xl font-bold">My Orders</h1>
        <p className="mt-3 text-slate-600">Sign in to see your orders.</p>
        <Link
          href="/login"
          className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-3 font-semibold text-white"
        >
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-xs text-slate-500">
          <Link href="/">Home</Link> / My Orders
        </p>

        <header className="mb-6 flex items-center gap-3">
          <span className="rounded-xl bg-green-600 p-3 text-white">▤</span>
          <div>
            <h1 className="text-2xl font-bold">My Orders</h1>
            <p className="text-sm text-slate-500">Track and manage your orders</p>
          </div>
          <Link
            href="/products"
            className="ml-auto text-sm font-semibold text-green-700"
          >
            Continue Shopping
          </Link>
        </header>

        {loading && (
          <div className="rounded-xl border bg-white p-8 text-center text-slate-500">
            Loading your orders…
          </div>
        )}

        {!loading && error && (
          <p className="rounded-xl border border-red-200 bg-white p-5 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h2 className="font-semibold">No orders yet</h2>
            <p className="mt-2 text-sm text-slate-500">
              Your orders will appear here after checkout.
            </p>
            <Link href="/products" className="mt-5 inline-block text-green-700">
              Start Shopping
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => {
              const isOpen = openOrder === order._id;

              return (
                <article
                  key={order._id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.isDelivered
                            ? "bg-sky-50 text-sky-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {order.isDelivered ? "Delivered" : "Processing"}
                      </span>

                      <span className="text-sm font-bold">
                        Order #{order.id}
                      </span>

                      <span className="text-xs text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>

                      <button
                        type="button"
                        onClick={() => setOpenOrder(isOpen ? "" : order._id)}
                        className="ml-auto rounded-md bg-slate-100 px-3 py-1.5 text-xs"
                      >
                        {isOpen ? "Hide ⌃" : "Details ⌄"}
                      </button>
                    </div>

                    {!isOpen && (
                      <p className="mt-3 font-bold">
                        {order.totalOrderPrice.toLocaleString()}{" "}
                        <span>EGP</span>
                      </p>
                    )}
                  </div>

                  {isOpen && (
                    <div className="grid gap-4 border-t border-slate-100 p-4 sm:grid-cols-2 sm:p-5">
                      <section>
                        <h2 className="mb-2 text-xs font-semibold">
                          Order Items
                        </h2>

                        <div className="space-y-2">
                          {order.cartItems.map((item) => (
                            <div
                              key={item._id}
                              className="flex items-center gap-3 rounded-lg bg-slate-50 p-2"
                            >
                              <img
                                src={item.product.imageCover}
                                alt={item.product.title}
                                className="h-12 w-12 rounded object-contain"
                              />

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-medium">
                                  {item.product.title}
                                </p>
                                <p className="text-xs text-slate-500">
                                  Qty {item.count}
                                </p>
                              </div>

                              <span className="text-xs font-bold">
                                {(item.price * item.count).toLocaleString()} EGP
                              </span>
                            </div>
                          ))}
                        </div>
                      </section>

                      <div className="space-y-3">
                        <section className="rounded-lg border p-3">
                          <h2 className="mb-2 text-xs font-semibold">
                            Delivery Address
                          </h2>
                          <p className="text-xs text-slate-600">
                            {order.shippingAddress.city},{" "}
                            {order.shippingAddress.details}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {order.shippingAddress.phone}
                          </p>
                        </section>

                        <section className="rounded-lg bg-amber-50 p-3">
                          <h2 className="mb-2 text-xs font-semibold">
                            Order Summary
                          </h2>
                          <div className="flex justify-between text-xs">
                            <span>Subtotal</span>
                            <span>
                              {order.totalOrderPrice.toLocaleString()} EGP
                            </span>
                          </div>
                          <div className="mt-2 flex justify-between text-sm font-bold">
                            <span>Total</span>
                            <span>
                              {order.totalOrderPrice.toLocaleString()} EGP
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500">
                            {order.isPaid ? "Paid" : "Payment pending"}
                          </p>
                        </section>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}