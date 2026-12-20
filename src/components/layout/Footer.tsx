import Image from "next/image";
import Link from "next/link";
import { productRepository } from "@/lib/data";
import { site } from "@/lib/site";

const heading = "text-sm uppercase tracking-[0.18em] text-foret";

export async function Footer() {
  const ranges = await productRepository.ranges();
  const { contact } = site;

  return (
    <footer className="bg-peche text-violet">
      <div className="diamond-row text-violet" aria-hidden />
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/icone-violet.svg"
            alt=""
            width={500}
            height={476}
            className="h-14 w-auto"
          />
          <p className="mt-6 text-lg uppercase leading-relaxed tracking-[0.18em]">
            {site.tagline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <nav aria-label="Boutique">
          <h2 className={heading}>Boutique</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/boutique" className="link-underline">
                Tous les produits
              </Link>
            </li>
            {ranges.map((range) => (
              <li key={range.id}>
                <Link
                  href={`/boutique?gamme=${range.slug}`}
                  className="link-underline"
                >
                  {range.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{contact.customerService}</h2>
          <address className="mt-5 space-y-3 not-italic">
            <p>
              {contact.company}
              <br />
              {contact.address.street}, {contact.address.city},{" "}
              {contact.address.country}
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="link-underline">
                {contact.email}
              </a>
            </p>
            <p>
              {contact.phones.map((phone, i) => (
                <span key={phone.href}>
                  {i > 0 && " / "}
                  <a href={phone.href} className="link-underline">
                    {phone.label}
                  </a>
                </span>
              ))}
            </p>
            <p>{contact.linktree}</p>
          </address>
        </div>
      </div>
      <div className="container-page flex flex-col gap-6 border-t border-violet/20 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">© {new Date().getFullYear()} Cactuvia</p>
        <nav aria-label="Informations légales">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <Link href="/contact" className="link-underline">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" className="link-underline">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="link-underline">
                Confidentialité
              </Link>
            </li>
            <li>
              <Link href="/conditions-de-vente" className="link-underline">
                Conditions de vente
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
