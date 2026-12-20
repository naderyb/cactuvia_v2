import type { ProductImage, Tone } from "./product";

export const MAX_LINE_QUANTITY = 10;
export const MAX_CART_LINES = 50;

/** The only thing the client is trusted to send. Prices are never sent. */
export interface CartLine {
  productId: string;
  quantity: number;
}

export interface PricedCartLine extends CartLine {
  slug: string;
  name: string;
  tone: Tone;
  unitPriceDZD: number;
  lineTotalDZD: number;
  isPlaceholderPrice: boolean;
  image?: ProductImage;
}

export interface PricedCart {
  lines: PricedCartLine[];
  subtotalDZD: number;
  itemCount: number;
}

export interface PricedCartResponse {
  cart: PricedCart;
  unknownIds: string[];
}
