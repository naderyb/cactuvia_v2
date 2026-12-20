"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { SideSheet } from "@/components/ui/SideSheet";
import { NavLink } from "./NavLink";

export interface NavItem {
  href: string;
  label: string;
}

export function MobileNav({ links }: { links: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ouvrir le menu"
        className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-violet/10"
      >
        <MenuIcon />
      </button>
      <SideSheet open={open} onClose={close} label="Menu" side="left">
        <div className="flex h-full flex-col px-6 pb-8 pt-4">
          <button
            type="button"
            onClick={close}
            aria-label="Fermer le menu"
            className="-ml-2 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-violet/10"
          >
            <CloseIcon />
          </button>
          <nav aria-label="Menu principal" className="mt-8">
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    onNavigate={close}
                    className="link-underline inline-block py-3 text-title uppercase tracking-widest"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </SideSheet>
    </>
  );
}
