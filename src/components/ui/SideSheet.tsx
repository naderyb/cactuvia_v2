"use client";

import clsx from "clsx";
import { useEffect, useRef, type ReactNode } from "react";

interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: "left" | "right";
  children: ReactNode;
}

/**
 * Modal side panel on the native <dialog>: focus trap, Escape to close,
 * inert background and focus return come from the browser.
 */
export function SideSheet({
  open,
  onClose,
  label,
  side = "right",
  children,
}: SideSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      // A click on the backdrop targets the dialog itself (the panel has no padding).
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={clsx(
        "sheet fixed inset-y-0 m-0 h-dvh max-h-none w-[min(26rem,100vw)] max-w-none overflow-hidden border-0 bg-ivoire p-0 text-violet",
        side === "right"
          ? "sheet-right left-auto right-0"
          : "sheet-left left-0 right-auto",
      )}
    >
      {children}
    </dialog>
  );
}
