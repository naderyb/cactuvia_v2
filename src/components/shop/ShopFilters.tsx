import clsx from "clsx";
import Link from "next/link";
import { SORT_OPTIONS, shopHref, type ShopQuery } from "@/lib/shop-url";

const chip = (active: boolean) =>
  clsx(
    "inline-flex h-11 shrink-0 items-center rounded-full border px-5 text-xs uppercase tracking-[0.14em] transition-colors duration-300",
    active
      ? "border-violet bg-violet text-ivoire"
      : "border-violet/60 hover:border-violet",
  );

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
      <p className="w-24 shrink-0 text-xs uppercase tracking-[0.16em] text-violet/70">
        {label}
      </p>
      <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
        {children}
      </ul>
    </div>
  );
}

export function ShopFilters({
  ranges,
  tags,
  current,
}: {
  ranges: { slug: string; name: string }[];
  tags: { value: string; label: string }[];
  current: ShopQuery;
}) {
  return (
    <nav aria-label="Filtrer les produits" className="space-y-4">
      <Row label="Gamme">
        <li>
          <Link
            href={shopHref({ tri: current.tri })}
            aria-current={!current.gamme ? "true" : undefined}
            className={chip(!current.gamme)}
          >
            Tout
          </Link>
        </li>
        {ranges.map((range) => (
          <li key={range.slug}>
            <Link
              href={shopHref({ gamme: range.slug, tri: current.tri })}
              aria-current={current.gamme === range.slug ? "true" : undefined}
              className={chip(current.gamme === range.slug)}
            >
              {range.name}
            </Link>
          </li>
        ))}
      </Row>

      {tags.length > 0 && (
        <Row label="Type">
          {tags.map(({ value, label }) => {
            const active = current.type === value;
            return (
              <li key={value}>
                <Link
                  href={shopHref({
                    ...current,
                    type: active ? undefined : value,
                  })}
                  aria-current={active ? "true" : undefined}
                  className={chip(active)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </Row>
      )}

      <Row label="Trier par">
        {SORT_OPTIONS.map((option) => (
          <li key={option.label}>
            <Link
              href={shopHref({ ...current, tri: option.param })}
              aria-current={current.tri === option.param ? "true" : undefined}
              className={chip(current.tri === option.param)}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </Row>
    </nav>
  );
}
