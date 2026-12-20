"use client";

import { useEffect, useRef, useState } from "react";
import { fetchPricedCart } from "@/lib/cart/client";
import type { CartLine, PricedCart } from "@/types/cart";

type State =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "error" }
  | { status: "ready"; cart: PricedCart };

export function usePricedCart(
  lines: CartLine[],
  ready: boolean,
  onUnknown?: (ids: string[]) => void,
) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const onUnknownRef = useRef(onUnknown);
  useEffect(() => {
    onUnknownRef.current = onUnknown;
  });
  const key = JSON.stringify(lines);

  useEffect(() => {
    if (!ready) return;
    const current: CartLine[] = JSON.parse(key);
    if (current.length === 0) return;

    const controller = new AbortController();
    // Keep the previous prices on screen while refetching, to avoid flicker.
    fetchPricedCart(current, controller.signal)
      .then(({ cart, unknownIds }) => {
        setState({ status: "ready", cart });
        if (unknownIds.length) onUnknownRef.current?.(unknownIds);
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => controller.abort();
  }, [key, ready, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
