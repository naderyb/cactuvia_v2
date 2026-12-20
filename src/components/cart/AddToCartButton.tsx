"use client";

import { buttonClasses } from "@/components/ui/button-styles";
import { useCart } from "./CartProvider";

export function AddToCartButton({
  productId,
  productName,
  variant = "secondary",
  size = "md",
  compact = false,
  className,
}: {
  productId: string;
  productName: string;
  variant?: "primary" | "secondary" | "onDark";
  size?: "md" | "sm" | "fluid";
  compact?: boolean;
  className?: string;
}) {
  const { addItem } = useCart();
  return (
    <button
      type="button"
      onClick={() => addItem(productId)}
      aria-label={`Ajouter ${productName} au panier`}
      className={buttonClasses({ variant, size, className })}
    >
      {compact ? (
        <>
          <span className="sm:hidden">Ajouter</span>
          <span className="hidden sm:inline">Ajouter au panier</span>
        </>
      ) : (
        "Ajouter au panier"
      )}
    </button>
  );
}
