import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ShopFilters } from "@/components/shop/ShopFilters";
import { buttonClasses } from "@/components/ui/button-styles";
import { TAG_LABELS } from "@/data/mock/tag-labels";
import { productRepository } from "@/lib/data";
import { readParam, SORT_OPTIONS, type RawSearchParams } from "@/lib/shop-url";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}): Promise<Metadata> {
  const raw = await searchParams;
  const ranges = await productRepository.ranges();
  const range = ranges.find(
    (r) => r.slug === readParam(raw, "gamme"),
  );
  return range
    ? {
        title: range.name,
        alternates: { canonical: `/boutique?gamme=${range.slug}` },
      }
    : { title: "Boutique", alternates: { canonical: "/boutique" } };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const raw = await searchParams;
  const ranges = await productRepository.ranges();

  // Only values that match real data are honoured; anything else is ignored.
  const range = ranges.find((r) => r.slug === readParam(raw, "gamme"));
  const sortOption =
    SORT_OPTIONS.find((o) => o.param === readParam(raw, "tri")) ??
    SORT_OPTIONS[0];

  const inRange = await productRepository.list({
    range: range?.id,
    sort: sortOption.sort,
  });
  const tags = Object.entries(TAG_LABELS)
    .filter(([tag]) => inRange.some((p) => p.tags.includes(tag)))
    .map(([value, label]) => ({ value, label }));
  const requestedType = readParam(raw, "type");
  const type =
    requestedType && tags.some((tag) => tag.value === requestedType)
      ? requestedType
      : undefined;
  const products = type
    ? inRange.filter((p) => p.tags.includes(type))
    : inRange;

  return (
    <div className="container-page pb-24 pt-10 md:pt-16">
      <h1 className="text-display font-light uppercase tracking-[0.08em]">
        {range ? range.name : "Boutique"}
      </h1>
      {range && (
        <div className="mt-6 max-w-2xl space-y-3 leading-relaxed">
          {range.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      <div className="mt-8">
        <ShopFilters
          ranges={ranges.map((r) => ({ slug: r.slug, name: r.name }))}
          tags={tags}
          current={{ gamme: range?.slug, type, tri: sortOption.param }}
        />
      </div>

      <p className="mt-10 text-sm text-violet/70">
        {products.length} produit{products.length > 1 ? "s" : ""}
      </p>

      {products.length > 0 ? (
        <div className="mt-6">
          <ProductGrid products={products} priorityCount={4} />
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="text-lead">Aucun produit ne correspond à ce filtre.</p>
          <Link
            href="/boutique"
            className={buttonClasses({
              variant: "secondary",
              className: "mt-8",
            })}
          >
            Voir tous les produits
          </Link>
        </div>
      )}
    </div>
  );
}
