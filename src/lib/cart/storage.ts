import { MAX_CART_LINES, MAX_LINE_QUANTITY, type CartLine } from "@/types/cart";

export const CART_STORAGE_KEY = "cactuvia.cart.v1";

/** localStorage is user-editable: validate everything. This is not a security boundary, the server re-validates. */
export function parseStoredLines(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const lines: CartLine[] = [];
    for (const item of data) {
      if (lines.length >= MAX_CART_LINES) break;
      if (typeof item !== "object" || item === null) continue;
      const { productId, quantity } = item as Record<string, unknown>;
      if (
        typeof productId !== "string" ||
        !/^[a-z0-9-]{1,100}$/.test(productId)
      )
        continue;
      if (
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1
      )
        continue;
      if (lines.some((l) => l.productId === productId)) continue;
      lines.push({
        productId,
        quantity: Math.min(quantity, MAX_LINE_QUANTITY),
      });
    }
    return lines;
  } catch {
    return [];
  }
}

export function readLines(): CartLine[] {
  try {
    return parseStoredLines(window.localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeLines(lines: CartLine[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* private mode or quota: the cart just won't persist */
  }
}
