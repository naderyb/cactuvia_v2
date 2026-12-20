import "server-only";
import { productRepository } from "@/lib/data";
import {
  MAX_LINE_QUANTITY,
  type CartLine,
  type PricedCartLine,
  type PricedCartResponse,
} from "@/types/cart";

export async function priceCart(
  input: CartLine[],
): Promise<PricedCartResponse> {
  const merged = new Map<string, number>();
  for (const { productId, quantity } of input) {
    merged.set(
      productId,
      Math.min(MAX_LINE_QUANTITY, (merged.get(productId) ?? 0) + quantity),
    );
  }

  const products = await productRepository.byIds([...merged.keys()]);
  const byId = new Map(products.map((p) => [p.id, p]));

  const lines: PricedCartLine[] = [];
  const unknownIds: string[] = [];
  for (const [productId, quantity] of merged) {
    const product = byId.get(productId);
    if (!product) {
      unknownIds.push(productId);
      continue;
    }
    lines.push({
      productId,
      quantity,
      slug: product.slug,
      name: product.name,
      tone: product.tone,
      unitPriceDZD: product.price.amountDZD,
      lineTotalDZD: product.price.amountDZD * quantity,
      isPlaceholderPrice: product.price.isPlaceholder,
      image: product.images[0],
    });
  }

  return {
    cart: {
      lines,
      subtotalDZD: lines.reduce((sum, l) => sum + l.lineTotalDZD, 0),
      itemCount: lines.reduce((sum, l) => sum + l.quantity, 0),
    },
    unknownIds,
  };
}
