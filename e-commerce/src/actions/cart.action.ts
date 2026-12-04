'use server'
import {getMyToken} from'../utilities'

export async function addToCart(productId: string) {
    const token = await getMyToken();
    

    const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
        method: 'POST',
        headers: {
             token  ,
            'content-type': 'application/json'

        },
        body: JSON.stringify({
            productId: productId
        })

    })
    const data = await response.json()
      
    return data
}


export async function getCart() {
  const token = await getMyToken();

 

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v2/cart",
    {
      headers: {
         token },
      cache: "no-store",
    }
  );

  const data = await response.json();

 

  return data;
}
export async function updateCartItem(productId: string, count: number) {
  const token = await getMyToken();



  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "PUT",
      headers: {
        token,
        "content-type": "application/json",
      },
      body: JSON.stringify({ count }),
    }
  );

  return {ok: response.ok };
}

export async function removeCartItem(productId: string) {
  const token = await getMyToken();

  

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: { token },
    }
  );

  return { ok: response.ok };
}
