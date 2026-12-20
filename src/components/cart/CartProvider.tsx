"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import {
  CART_STORAGE_KEY,
  parseStoredLines,
  readLines,
  writeLines,
} from "@/lib/cart/storage";
import { MAX_CART_LINES, MAX_LINE_QUANTITY, type CartLine } from "@/types/cart";

interface State {
  lines: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
}

type Action =
  | { type: "hydrate"; lines: CartLine[] }
  | { type: "add"; productId: string; quantity: number }
  | { type: "setQuantity"; productId: string; quantity: number }
  | { type: "remove"; productId: string }
  | { type: "prune"; ids: string[] }
  | { type: "clear" }
  | { type: "open" }
  | { type: "close" };

const clamp = (n: number) =>
  Math.max(1, Math.min(MAX_LINE_QUANTITY, Math.floor(n)));

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { ...state, lines: action.lines, hydrated: true };
    case "add": {
      const exists = state.lines.some((l) => l.productId === action.productId);
      if (exists) {
        return {
          ...state,
          lines: state.lines.map((l) =>
            l.productId === action.productId
              ? { ...l, quantity: clamp(l.quantity + action.quantity) }
              : l,
          ),
        };
      }
      if (state.lines.length >= MAX_CART_LINES) return state;
      return {
        ...state,
        lines: [
          ...state.lines,
          { productId: action.productId, quantity: clamp(action.quantity) },
        ],
      };
    }
    case "setQuantity":
      return {
        ...state,
        lines: state.lines.map((l) =>
          l.productId === action.productId
            ? { ...l, quantity: clamp(action.quantity) }
            : l,
        ),
      };
    case "remove":
      return {
        ...state,
        lines: state.lines.filter((l) => l.productId !== action.productId),
      };
    case "prune":
      return {
        ...state,
        lines: state.lines.filter((l) => !action.ids.includes(l.productId)),
      };
    case "clear":
      return { ...state, lines: [] };
    case "open":
      return { ...state, isOpen: true };
    case "close":
      return { ...state, isOpen: false };
  }
}

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  isOpen: boolean;
  hydrated: boolean;
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  prune: (ids: string[]) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    lines: [],
    isOpen: false,
    hydrated: false,
  });

  // Load once on the client, then follow other tabs.
  useEffect(() => {
    dispatch({ type: "hydrate", lines: readLines() });
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY) {
        dispatch({ type: "hydrate", lines: parseStoredLines(e.newValue) });
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (state.hydrated) writeLines(state.lines);
  }, [state.hydrated, state.lines]);

  const addItem = useCallback((productId: string, quantity = 1) => {
    dispatch({ type: "add", productId, quantity });
    dispatch({ type: "open" });
  }, []);
  const setQuantity = useCallback(
    (productId: string, quantity: number) =>
      dispatch({ type: "setQuantity", productId, quantity }),
    [],
  );
  const remove = useCallback(
    (productId: string) => dispatch({ type: "remove", productId }),
    [],
  );
  const prune = useCallback(
    (ids: string[]) => dispatch({ type: "prune", ids }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: "clear" }), []);
  const openCart = useCallback(() => dispatch({ type: "open" }), []);
  const closeCart = useCallback(() => dispatch({ type: "close" }), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      itemCount: state.lines.reduce((sum, l) => sum + l.quantity, 0),
      isOpen: state.isOpen,
      hydrated: state.hydrated,
      addItem,
      setQuantity,
      remove,
      prune,
      clear,
      openCart,
      closeCart,
    }),
    [state, addItem, setQuantity, remove, prune, clear, openCart, closeCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
