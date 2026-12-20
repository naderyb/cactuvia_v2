import type { ProductRecord } from "@/types/product";
import { cheveuxProducts } from "./products.cheveux";
import { corpsProducts } from "./products.corps";
import { savonsProducts } from "./products.savons";
import { visageProducts } from "./products.visage";
import { PRODUCT_SLUGS } from "./slugs";

/** Portfolio order: Visage, Cheveux, Corps, Savons. */
export const products: ProductRecord[] = [
  ...visageProducts,
  ...cheveuxProducts,
  ...corpsProducts,
  ...savonsProducts,
];

// Fail fast if the catalogue and the slug list ever drift apart.
const known: readonly string[] = PRODUCT_SLUGS;
const seen = new Set<string>();
for (const { slug } of products) {
  if (!known.includes(slug)) throw new Error(`Unknown product slug "${slug}"`);
  if (seen.has(slug)) throw new Error(`Duplicate product slug "${slug}"`);
  seen.add(slug);
}
for (const slug of PRODUCT_SLUGS) {
  if (!seen.has(slug)) throw new Error(`No product data for slug "${slug}"`);
}
