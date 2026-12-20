"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { loadReceipt } from "@/lib/cart/receipt";
import { formatDZD } from "@/lib/format";
import type { OrderReceipt } from "@/types/order";
import { MockNotice } from "./MockNotice";

export function ConfirmationView() {
  const [receipt, setReceipt] = useState<OrderReceipt | null | undefined>(
    undefined,
  );
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setReceipt(loadReceipt());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  if (receipt === undefined)
    return (
      <div
        className="mt-10 h-40 animate-pulse rounded-card bg-violet/10"
        aria-busy="true"
      />
    );

  if (!receipt) {
    return (
      <div className="mt-10">
        <p className="text-lead">Aucune commande à afficher.</p>
        <Link href="/boutique" className={buttonClasses({ className: "mt-8" })}>
          Découvrir la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 max-w-2xl space-y-8">
      <MockNotice />
      <p className="text-lead">
        Référence :{" "}
        <strong className="font-medium tracking-[0.08em]">
          {receipt.reference}
        </strong>
      </p>
      <ul className="divide-y divide-violet/20 border-y border-violet/20">
        {receipt.lines.map((line) => (
          <li key={line.name} className="flex justify-between gap-4 py-3">
            <span>
              {line.name}{" "}
              <span className="text-violet/70">× {line.quantity}</span>
            </span>
            <span>{formatDZD(line.lineTotalDZD)}</span>
          </li>
        ))}
      </ul>
      <p className="flex justify-between text-lg">
        <span>Sous-total</span>
        <span className="font-medium">{formatDZD(receipt.totalDZD)}</span>
      </p>
      <Link
        href="/boutique"
        className={buttonClasses({ variant: "secondary" })}
      >
        Continuer mes achats
      </Link>
    </div>
  );
}
