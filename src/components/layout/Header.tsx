import Image from "next/image";
import Link from "next/link";
import { productRepository } from "@/lib/data";
import { CartButton } from "./CartButton";
import { MobileNav, type NavItem } from "./MobileNav";
import { NavLink } from "./NavLink";

export async function Header() {
  const ranges = await productRepository.ranges();
  const links: NavItem[] = [
    { href: "/boutique", label: "Boutique" },
    ...ranges.map((r) => ({
      href: `/boutique?gamme=${r.slug}`,
      label: r.name.replace(/^Gamme /, ""),
    })),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-violet/15 bg-ivoire text-violet">
      <div className="container-page grid h-18 grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-24 lg:grid-cols-[auto_1fr_auto]">
        <div className="lg:hidden">
          <MobileNav links={links} />
        </div>

        <Link
          href="/"
          aria-label="Cactuvia, accueil"
          className="justify-self-center lg:justify-self-start"
        >
          <Image
            src="/brand/logo-header-violet.svg"
            alt=""
            width={500}
            height={198}
            priority
            className="h-11 w-auto lg:h-14"
          />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden justify-self-center lg:block"
        >
          <ul className="flex items-center gap-10">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  className="link-underline py-2 text-sm uppercase tracking-[0.16em]"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end">
          <Link
            href="/recherche"
            aria-label="Rechercher"
            className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-violet/10"
          >
            <span className="sr-only">Rechercher</span>
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
