import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Commande",
  robots: { index: false },
};
// Rendered per request so Next.js can attach the CSP nonce to its scripts.
export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  return (
    <div className="container-page pb-24 pt-10 md:pt-16">
      <h1 className="text-display font-light uppercase tracking-[0.08em]">
        Commande
      </h1>
      <CheckoutForm />
    </div>
  );
}
