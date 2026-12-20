import type { CartLine, PricedCartResponse } from "@/types/cart";

export async function fetchPricedCart(
  lines: CartLine[],
  signal?: AbortSignal,
): Promise<PricedCartResponse> {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lines }), // ASSUMPTION: matches cartRequestSchema
    signal,
  });
  if (!res.ok) throw new Error(`cart ${res.status}`);
  return res.json();
}
