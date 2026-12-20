"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button-styles";
import { subtotalDZD } from "@/lib/cart/totals";
import { formatDZD } from "@/lib/format";
import { toneBg } from "@/lib/tone";
import { MAX_LINE_QUANTITY, type PricedCartLine } from "@/types/cart";
import { useCart } from "./CartProvider";
import { usePricedCart } from "./usePricedCart";

const stepBtn =
  "grid h-11 w-11 place-items-center text-lg transition-colors hover:bg-violet/10 disabled:opacity-30 disabled:hover:bg-transparent";

function Row({
  line,
  quantity,
  onQuantity,
  onRemove,
}: {
  line: PricedCartLine;
  quantity: number;
  onQuantity: (q: number) => void;
  onRemove: () => void;
}) {
  return (
    <li className="grid grid-cols-[5rem_1fr] gap-4 py-6 sm:grid-cols-[6rem_1fr_auto] sm:gap-6">
      <Link
        href={`/boutique/${line.slug}`}
        className={clsx(
          "relative block aspect-4/5 overflow-hidden rounded-card",
          toneBg[line.tone],
        )}
      >
        {line.image && (
          <Image
            src={line.image.src}
            alt=""
            fill
            sizes="96px"
            className="object-cover"
          />
        )}
      </Link>

      <div className="flex flex-col">
        <Link
          href={`/boutique/${line.slug}`}
          className="link-underline self-start leading-snug"
        >
          {line.name}
        </Link>
        <p className="mt-1 text-sm text-violet/70">
          {formatDZD(line.unitPriceDZD)}
        </p>
        <div className="mt-auto flex items-center gap-4 pt-4">
          <div
            className="inline-flex items-center rounded-full border border-violet/60"
            role="group"
            aria-label={`Quantité de ${line.name}`}
          >
            <button
              type="button"
              className={clsx(stepBtn, "rounded-l-full")}
              aria-label="Diminuer la quantité"
              disabled={quantity <= 1}
              onClick={() => onQuantity(quantity - 1)}
            >
              −
            </button>
            <span className="w-8 text-center tabular-nums" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className={clsx(stepBtn, "rounded-r-full")}
              aria-label="Augmenter la quantité"
              disabled={quantity >= MAX_LINE_QUANTITY}
              onClick={() => onQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="link-underline min-h-11 text-sm"
          >
            Retirer
          </button>
        </div>
      </div>

      <p className="col-start-2 font-medium sm:col-start-3 sm:text-right">
        {formatDZD(line.lineTotalDZD)}
      </p>
    </li>
  );
}

export function CartView() {
  const { lines, hydrated, setQuantity, remove, prune } = useCart();
  const priced = usePricedCart(lines, hydrated, prune);

  if (priced.status === "empty") {
    return (
      <div className="mt-16 text-center">
        <p className="text-lead">Votre panier est vide.</p>
        <Link href="/boutique" className={buttonClasses({ className: "mt-8" })}>
          Découvrir la boutique
        </Link>
      </div>
    );
  }

  if (priced.status === "error") {
    return (
      <div className="mt-16 text-center" role="alert">
        <p className="text-lead">Impossible de charger votre panier.</p>
        <button
          type="button"
          onClick={priced.retry}
          className={buttonClasses({ variant: "secondary", className: "mt-8" })}
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (priced.status === "loading") {
    return (
      <div className="mt-10 space-y-6" aria-busy="true">
        <span role="status" className="sr-only">
          Chargement du panier…
        </span>
        {[0, 1].map((i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-card bg-violet/10"
          />
        ))}
      </div>
    );
  }

  const { cart } = priced;
  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-violet/20 border-y border-violet/20">
        {cart.lines.map((line) => (
          <Row
            key={line.productId}
            line={line}
            quantity={
              lines.find((l) => l.productId === line.productId)?.quantity ??
              line.quantity
            }
            onQuantity={(q) => setQuantity(line.productId, q)}
            onRemove={() => remove(line.productId)}
          />
        ))}
      </ul>

      <aside className="h-fit rounded-card bg-peche p-6 lg:sticky lg:top-28">
        <p className="flex items-baseline justify-between text-lg">
          <span>Sous-total</span>
          <span className="font-medium">{formatDZD(subtotalDZD(cart))}</span>
        </p>
        <p className="mt-2 text-sm text-violet">Livraison : à confirmer.</p>
        <Link
          href="/commande"
          className={buttonClasses({ className: "mt-6 w-full" })}
        >
          Passer la commande
        </Link>
        <Link
          href="/boutique"
          className="link-underline mt-4 inline-block text-sm"
        >
          Continuer mes achats
        </Link>
      </aside>
    </div>
  );
}
