"use client";

import { useState } from "react";
import { updateWishlist } from "@/actions/wishlist.action";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { toast } from "sonner";

type WishlistButtonProps = {productId: string;};

export default function WishlistButton({ productId }: WishlistButtonProps) {
  const [isAdded, setIsAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  async function toggleWishlist() {
    setLoading(true);

    try {
      const result = await updateWishlist(productId, isAdded);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      if (isAdded) {
        setIsAdded(false);
        toast.success("Removed from wishlist.");
      } else {
        setIsAdded(true);
        toast.success("Added to wishlist.");
      }
    } catch {
      toast.error("Could not update your wishlist. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleWishlist}
      disabled={loading}
      aria-label="Toggle wishlist"
      className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm disabled:opacity-50"
    >
      {isAdded && <FaHeart size={14} className="text-red-500" />}
      {!isAdded && (
        <FaRegHeart size={14} className="text-gray-600 hover:text-red-500" />
      )}
    </button>
  );
}