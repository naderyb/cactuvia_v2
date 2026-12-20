import type { ProductSort } from "@/lib/data/repository";

export const SORT_OPTIONS: {
  param: string | undefined;
  sort: ProductSort;
  label: string;
}[] = [
  { param: undefined, sort: "default", label: "Sélection" },
  { param: "prix-croissant", sort: "price-asc", label: "Prix croissant" },
  { param: "prix-decroissant", sort: "price-desc", label: "Prix décroissant" },
  { param: "nom", sort: "name", label: "Nom" },
];

export interface ShopQuery {
  gamme?: string;
  type?: string;
  tri?: string;
}

export type RawSearchParams = Record<string, string | string[] | undefined>;

/** First value only, control characters removed, trimmed, max 80 chars. */
export function readParam(
  raw: RawSearchParams,
  key: string,
): string | undefined {
  const value = Array.isArray(raw[key]) ? raw[key]?.[0] : raw[key];
  if (!value) return undefined;
  const cleaned = value
    .replace(/\p{Cc}/gu, "")
    .trim()
    .slice(0, 80);
  return cleaned || undefined;
}

export function shopHref(query: ShopQuery, base = "/boutique"): string {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(query))
    if (value) sp.set(key, value);
  const qs = sp.toString();
  return qs ? `${base}?${qs}` : base;
}
