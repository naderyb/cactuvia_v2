import type { ProductImage } from "@/types/product";
import type { ProductSlug } from "./slugs";

const IMAGE_COUNTS: Partial<Record<ProductSlug, number>> = {
  // "creme-de-jour-anti-age": 3,
};

const WIDTH = 1200;
const HEIGHT = 1500;

export function productImages(slug: ProductSlug, name: string): ProductImage[] {
  return Array.from({ length: IMAGE_COUNTS[slug] ?? 0 }, (_, i) => ({
    src: `/products/${slug}/${i + 1}.jpg`,
    alt: i === 0 ? name : `${name}, vue ${i + 1}`,
    width: WIDTH,
    height: HEIGHT,
  }));
}
