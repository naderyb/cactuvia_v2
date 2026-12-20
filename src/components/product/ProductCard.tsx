import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { Illustration } from "@/components/ui/Illustration";
import { formatDZD } from "@/lib/format";
import { contrastTone, rangeIllustration } from "@/lib/illustrations";
import { toneBg } from "@/lib/tone";
import type { Product } from "@/types/product";

const SIZES = "(min-width: 1024px) 25vw, 50vw";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const [first, second] = product.images;

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/boutique/${product.slug}`} className="block">
        <div
          className={clsx(
            "relative aspect-4/5 overflow-hidden rounded-card",
            toneBg[product.tone],
          )}
        >
          {first ? (
            <>
              <Image
                src={first.src}
                alt={first.alt}
                fill
                priority={priority}
                sizes={SIZES}
                className="object-cover transition-transform duration-1400 ease-soft group-hover:scale-[1.04]"
              />
              {second && (
                <Image
                  src={second.src}
                  alt=""
                  fill
                  sizes={SIZES}
                  className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <Illustration
              name={rangeIllustration[product.range]}
              tone={contrastTone[product.tone]}
              className="absolute bottom-[-8%] left-1/2 h-[80%] -translate-x-1/2 transition-transform duration-1200 ease-soft group-hover:-translate-y-2 group-hover:rotate-2"
            />
          )}
        </div>
        <h3 className="mt-4 text-lg leading-snug">{product.name}</h3>
      </Link>
      {product.specs.size && (
        <p className="mt-1 text-sm text-violet/70">{product.specs.size}</p>
      )}
      <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium">{formatDZD(product.price.amountDZD)}</p>
        <AddToCartButton
          productId={product.id}
          productName={product.name}
          size="sm"
          compact
          className="w-full sm:w-auto"
        />
      </div>
    </article>
  );
}
