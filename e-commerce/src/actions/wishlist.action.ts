"use server";

import { getMyToken } from "@/utilities";

export async function updateWishlist(productId: string, isAdded: boolean) {
  const token = await getMyToken();

  if (!token) {
    return { success: false, message: "Please sign in to use your wishlist." };
  }

  let response: Response;

  if (isAdded) {
    response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
      {
        method: "DELETE",
        headers: { token },
      }
    );
  } else {
    response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    });
  }

  if (!response.ok) {
    return { success: false, message: "Could not update your wishlist. Please try again." };
  }

  return { success: true, message: "" };
}