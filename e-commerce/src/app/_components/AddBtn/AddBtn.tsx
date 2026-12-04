'use client';
import { addToCart } from '@/actions/cart.action';
import { Button } from '@base-ui/react';
import { useState } from "react";
import { toast } from 'sonner';

export default function AddBtn({ classes, word ,id}: { 
    classes: string,
     word: string ,
     id:string
}) {

      const [added, setAdded] = useState(false);

    async function AddProduct() {
      const res= await  addToCart(id)
    
      if (res.status === "success") {
        setAdded(true);
        toast.success("Product added successfully to your cart", {
          position: "top-center",
          duration: 2000,
        });
      } else {
        toast.error("Product failed to add to your cart", {
          position: "top-center",
          duration: 2000,
        });
      }
    }





    return <>

        <Button
            onClick={AddProduct}
            className={classes}>
            {added ? "✓" : word}
        </Button>
    </>
}
