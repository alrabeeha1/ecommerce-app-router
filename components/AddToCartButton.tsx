
"use client";

import { useRouter } from "next/navigation";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart(product);

    router.push("/cart");
  };

  return (
    <button
      type="button"
      className="btn btn-primary btn-lg mt-3"
      onClick={handleAddToCart}
    >
      Add to Cart
    </button>
  );
}
