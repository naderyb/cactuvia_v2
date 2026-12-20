import "server-only";
import { ranges } from "@/data/mock/categories";
import { PLACEHOLDER_PRICES_DZD } from "@/data/mock/prices";
import { products as records } from "@/data/mock/products";
import type { Product } from "@/types/product";
import type { ProductFilters, ProductRepository } from "./repository";

const prices = PLACEHOLDER_PRICES_DZD as Record<string, number>;

const catalogue: Product[] = records.map((record) => {
  const amountDZD = prices[record.slug];
  if (amountDZD === undefined) {
    throw new Error(`Missing price for product "${record.slug}"`);
  }
  return { ...record, price: { amountDZD, isPlaceholder: true } };
});

const fold = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const searchText = (p: Product): string =>
  fold(
    [
      p.name,
      p.description,
      p.range,
      p.ingredients.join(" "),
      p.activeIngredients.map((a) => a.name).join(" "),
      p.tags.join(" "),
    ].join(" "),
  );

const index = new Map(catalogue.map((p) => [p.id, searchText(p)]));

function matches(product: Product, query: string): boolean {
  const haystack = index.get(product.id) ?? "";
  return fold(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

function applySort(items: Product[], sort: ProductFilters["sort"]): Product[] {
  const copy = [...items];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price.amountDZD - b.price.amountDZD);
    case "price-desc":
      return copy.sort((a, b) => b.price.amountDZD - a.price.amountDZD);
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    default:
      return copy;
  }
}

export function createMockRepository(): ProductRepository {
  return {
    async ranges() {
      return ranges;
    },

    async list({ range, q, sort } = {}) {
      let items = catalogue;
      if (range) items = items.filter((p) => p.range === range);
      if (q?.trim()) items = items.filter((p) => matches(p, q));
      return applySort(items, sort);
    },

    async bySlug(slug) {
      return catalogue.find((p) => p.slug === slug) ?? null;
    },

    async byIds(ids) {
      const wanted = new Set(ids);
      return catalogue.filter((p) => wanted.has(p.id));
    },

    async bySlugs(slugs) {
      return slugs
        .map((slug) => catalogue.find((p) => p.slug === slug))
        .filter((p): p is Product => p !== undefined);
    },

    async related(slug, limit = 4) {
      const current = catalogue.find((p) => p.slug === slug);
      if (!current) return [];
      const others = catalogue.filter((p) => p.slug !== slug);
      const sameRange = others.filter((p) => p.range === current.range);
      const rest = others.filter((p) => p.range !== current.range);
      return [...sameRange, ...rest].slice(0, limit);
    },

    async search(query, limit = 8) {
      if (!query.trim()) return [];
      return catalogue.filter((p) => matches(p, query)).slice(0, limit);
    },
  };
}
