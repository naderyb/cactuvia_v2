import { CHECKOUT_IS_MOCK } from "@/lib/checkout-config";

export function MockNotice() {
  if (!CHECKOUT_IS_MOCK) return null;
  return (
    <p className="rounded-card bg-peche px-5 py-4 text-sm">
      Commande de démonstration : aucune commande n&apos;est enregistrée ni
      transmise.
    </p>
  );
}
