import type { OrderReceipt } from "@/types/order";

const KEY = "cactuvia.receipt.v1";

export function saveReceipt(receipt: OrderReceipt) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(receipt));
  } catch {
    /* storage unavailable: the confirmation page falls back to a generic message */
  }
}

export function loadReceipt(): OrderReceipt | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (
      data &&
      typeof data.reference === "string" &&
      typeof data.totalDZD === "number" &&
      Array.isArray(data.lines)
    )
      return data as OrderReceipt;
  } catch {
    /* ignore */
  }
  return null;
}
