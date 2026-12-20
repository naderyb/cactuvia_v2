import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

export function ProductGrid({
  products,
  priorityCount = 0,
}: {
  products: Product[];
  priorityCount?: number;
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {products.map((product, i) => (
        <li key={product.id}>
          <Reveal delay={(i % 4) * 80} className="h-full">
            <ProductCard product={product} priority={i < priorityCount} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
