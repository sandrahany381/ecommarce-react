"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import AddBtn from "@/app/_components/AddBtn/AddBtn";

type WishlistProduct = {
  _id: string;
  id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  quantity: number;
  category?: { name: string };
};

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const token = (session as (typeof session & { accessToken?: string }) | null)
    ?.accessToken;

  const [products, setProducts] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      setLoading(false);
      return;
    }

    async function getWishlist() {
      try {
        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/wishlist",
          { headers: { token: token || "" } }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error("Could not load wishlist.");
        }

        setProducts(result.data);
      } catch {
        setError("Could not load wishlist.");
      } finally {
        setLoading(false);
      }
    }

    getWishlist();
  }, [status, token]);

  async function removeProduct(productId: string) {
    setRemovingId(productId);
    setError("");

    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
        {
          method: "DELETE",
          headers: { token: token || "" },
        }
      );

      if (!response.ok) {
        throw new Error("Could not remove item.");
      }

      setProducts(products.filter((product) => product._id !== productId));
    } catch {
      setError("Could not remove item.");
    } finally {
      setRemovingId("");
    }
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="text-3xl font-bold">My Wishlist</h1>
        <p className="mt-3 text-slate-600">Sign in to view your wishlist.</p>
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
    return <p className="p-8 text-slate-500">Loading your wishlist...</p>;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="mb-4 text-sm text-slate-500">
          <Link href="/">Home</Link> / Wishlist
        </p>

        <h1 className="text-2xl font-bold">♥ My Wishlist</h1>
        <p className="mt-2 text-sm text-slate-500">
          {products.length} items saved
        </p>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}

        {products.length === 0 ? (
          <div className="mt-8 rounded-xl border bg-white p-10 text-center">
            <p className="text-lg font-semibold">Your wishlist is empty</p>
            <p className="mt-2 text-slate-500">
              Browse products and save your favorites here.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white"
            >
              Browse Products →
            </Link>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {products.map((product) => (
              <div
                key={product._id}
                className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/productdetails/${product._id}`}
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="h-16 w-16 rounded-lg object-contain"
                  />
                  <span>
                    <span className="block">{product.title}</span>
                    <span className="text-slate-500">
                      {product.category?.name}
                    </span>
                  </span>
                </Link>

                <span className="text-sm">
                  {product.priceAfterDiscount || product.price} EGP
                </span>

                <span className="text-xs text-green-700">
                  {product.quantity > 0 ? "● In Stock" : "Out of Stock"}
                </span>

                <div className="flex items-center gap-2">
                  <AddBtn
                    id={product.id}
                    classes="rounded-lg bg-green-700 px-4 py-2 text-sm text-white"
                    word="Add to Cart"
                  />
                  <button
                    type="button"
                    disabled={removingId === product._id}
                    onClick={() => removeProduct(product._id)}
                    className="rounded-lg border px-3 py-2 text-sm text-slate-600 hover:text-red-600 disabled:opacity-50"
                  >
                    {removingId === product._id ? "Removing..." : "Remove"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}