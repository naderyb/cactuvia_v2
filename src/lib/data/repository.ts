import type { Product, Range, RangeId } from "@/types/product";

export type ProductSort = "default" | "price-asc" | "price-desc" | "name";

export interface ProductFilters {
  range?: RangeId;
  q?: string;
  sort?: ProductSort;
}

export interface ProductRepository {
  ranges(): Promise<Range[]>;
  list(filters?: ProductFilters): Promise<Product[]>;
  bySlug(slug: string): Promise<Product | null>;
  byIds(ids: string[]): Promise<Product[]>;
  related(slug: string, limit?: number): Promise<Product[]>;
  search(query: string, limit?: number): Promise<Product[]>;
  bySlugs(slugs: string[]): Promise<Product[]>; // keeps the order requested
}
