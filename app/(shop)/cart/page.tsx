
import type { Metadata } from "next";
import CartList from "../../../components/CartList";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "View and manage the products in your shopping cart.",
};

export default function CartPage() {
  return <CartList />;
}
