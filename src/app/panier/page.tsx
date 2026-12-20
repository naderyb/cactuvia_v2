import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Panier", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-16">
      <h1 className="text-display font-light uppercase tracking-[0.08em]">
        Panier
      </h1>
      <CartView />
    </div>
  );
}
