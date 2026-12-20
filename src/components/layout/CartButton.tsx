"use client";

import { BagIcon } from "@/components/ui/icons";
import { useCart } from "@/components/cart/CartProvider";

export function CartButton() {
  const { itemCount, hydrated, openCart } = useCart();
  const count = hydrated ? itemCount : 0;
  const label =
    count > 0 ? `Panier, ${count} article${count > 1 ? "s" : ""}` : "Panier";

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={label}
      className="relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-violet/10"
    >
      <BagIcon />
      {count > 0 && (
        <span
          key={count}
          aria-hidden
          className="absolute right-0 top-0 grid h-5 min-w-5 animate-bump place-items-center rounded-full bg-violet px-1 text-[11px] font-semibold leading-none text-ivoire"
        >
          {count}
        </span>
      )}
    </button>
  );
}
