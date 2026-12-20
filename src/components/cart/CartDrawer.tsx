"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { buttonClasses } from "@/components/ui/button-styles";
import { SideSheet } from "@/components/ui/SideSheet";
import { formatDZD } from "@/lib/format";
import { toneBg } from "@/lib/tone";
import {
  MAX_LINE_QUANTITY,
  type PricedCart,
  type PricedCartLine,
  type PricedCartResponse,
} from "@/types/cart";
import { useCart } from "./CartProvider";

type Result = { key: string; cart?: PricedCart; failed?: boolean };

export function CartDrawer() {
  const { lines, isOpen, closeCart, setQuantity, remove, prune } = useCart();
  const key = useMemo(() => JSON.stringify(lines), [lines]);
  const [result, setResult] = useState<Result | null>(null);
  const [attempt, setAttempt] = useState(0);

  // Ask the server to price the cart whenever the drawer is open and the lines change.
  useEffect(() => {
    if (!isOpen || lines.length === 0) return;
    const controller = new AbortController();
    fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        return (await res.json()) as PricedCartResponse;
      })
      .then(({ cart, unknownIds }) => {
        setResult({ key, cart });
        if (unknownIds.length > 0) prune(unknownIds);
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key, failed: true });
      });
    return () => controller.abort();
  }, [isOpen, key, lines, attempt, prune]);

  const isCurrent = result?.key === key;
  const loading = lines.length > 0 && !isCurrent;
  const failed = isCurrent && result?.failed === true;
  const pricedById = new Map(result?.cart?.lines.map((l) => [l.productId, l]));
  const subtotal = isCurrent ? result?.cart?.subtotalDZD : undefined;
  const hasPlaceholder =
    result?.cart?.lines.some((l) => l.isPlaceholderPrice) ?? false;

  return (
    <SideSheet open={isOpen} onClose={closeCart} label="Panier">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-6 pb-2 pt-4">
          <h2 className="text-xl uppercase tracking-[0.18em]">Panier</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fermer le panier"
            className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-violet/10"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-lead">Votre panier est vide.</p>
              <Link
                href="/boutique"
                onClick={closeCart}
                className={buttonClasses({ className: "mt-8" })}
              >
                Voir la boutique
              </Link>
            </div>
          ) : failed ? (
            <div className="py-16 text-center">
              <p>Le panier n&apos;a pas pu être chargé.</p>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setAttempt((n) => n + 1);
                }}
                className={buttonClasses({
                  variant: "secondary",
                  className: "mt-6",
                })}
              >
                Réessayer
              </button>
            </div>
          ) : (
            <ul aria-busy={loading} className="divide-y divide-violet/15">
              {lines.map((line) => {
                const priced = pricedById.get(line.productId);
                return priced ? (
                  <CartRow
                    key={line.productId}
                    priced={priced}
                    quantity={line.quantity}
                    onQuantity={(q) => setQuantity(line.productId, q)}
                    onRemove={() => remove(line.productId)}
                    onNavigate={closeCart}
                  />
                ) : (
                  <li
                    key={line.productId}
                    className="flex gap-4 py-5"
                    aria-hidden
                  >
                    <div className="h-24 w-20 animate-pulse rounded-card bg-violet/10" />
                    <div className="flex-1 space-y-3 pt-1">
                      <div className="h-4 w-2/3 animate-pulse rounded bg-violet/10" />
                      <div className="h-4 w-1/3 animate-pulse rounded bg-violet/10" />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && !failed && (
          <div className="border-t border-violet/15 px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="uppercase tracking-[0.14em]">Sous-total</span>
              <span className="text-xl font-medium">
                {subtotal !== undefined ? formatDZD(subtotal) : "…"}
              </span>
            </div>
            {hasPlaceholder && (
              <p className="mt-2 text-xs text-violet/70">
                Prix provisoires (données de démonstration).
              </p>
            )}
            <Link
              href="/commande"
              onClick={closeCart}
              className={buttonClasses({ className: "mt-5 w-full" })}
            >
              Commander
            </Link>
          </div>
        )}
      </div>
    </SideSheet>
  );
}

function CartRow({
  priced,
  quantity,
  onQuantity,
  onRemove,
  onNavigate,
}: {
  priced: PricedCartLine;
  quantity: number;
  onQuantity: (q: number) => void;
  onRemove: () => void;
  onNavigate: () => void;
}) {
  const stepper =
    "grid h-9 w-9 place-items-center transition-colors hover:bg-violet/10 disabled:opacity-40";
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/boutique/${priced.slug}`}
        onClick={onNavigate}
        className={clsx(
          "relative h-24 w-20 shrink-0 overflow-hidden rounded-card",
          toneBg[priced.tone],
        )}
      >
        {priced.image && (
          <Image
            src={priced.image.src}
            alt={priced.image.alt}
            fill
            sizes="80px"
            className="object-cover"
          />
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <Link
          href={`/boutique/${priced.slug}`}
          onClick={onNavigate}
          className="link-underline self-start"
        >
          {priced.name}
        </Link>
        <p className="mt-1 text-sm text-violet/70">
          {formatDZD(priced.unitPriceDZD)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="inline-flex items-center rounded-full border border-violet/60">
            <button
              type="button"
              className={clsx(stepper, "rounded-l-full")}
              onClick={() => onQuantity(quantity - 1)}
              disabled={quantity <= 1}
              aria-label={`Diminuer la quantité de ${priced.name}`}
            >
              <MinusIcon className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center text-sm" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className={clsx(stepper, "rounded-r-full")}
              onClick={() => onQuantity(quantity + 1)}
              disabled={quantity >= MAX_LINE_QUANTITY}
              aria-label={`Augmenter la quantité de ${priced.name}`}
            >
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Retirer ${priced.name} du panier`}
            className="link-underline text-sm"
          >
            Retirer
          </button>
        </div>
      </div>
      <p className="shrink-0 font-medium">
        {formatDZD(priced.unitPriceDZD * quantity)}
      </p>
    </li>
  );
}
