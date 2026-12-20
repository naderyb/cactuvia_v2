import type { Metadata } from "next";
import { identity } from "@/lib/identity";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { address } = identity;
  return (
    <div className="container-page pb-24 pt-10 md:pt-16">
      <h1 className="text-display font-light uppercase tracking-[0.08em]">
        Contact
      </h1>
      <dl className="mt-10 grid max-w-2xl gap-8 sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-violet/70">
            Adresse
          </dt>
          <dd className="mt-2">
            {identity.company}
            <br />
            {address.street}
            <br />
            {address.city}, {address.country}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-violet/70">
            Téléphone
          </dt>
          <dd className="mt-2 space-y-1">
            {identity.phones.map((p) => (
              <p key={p.href}>
                <a href={p.href} className="link-underline">
                  {p.label}
                </a>
              </p>
            ))}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs uppercase tracking-[0.16em] text-violet/70">
            Courriel
          </dt>
          <dd className="mt-2">
            <a href={`mailto:${identity.email}`} className="link-underline">
              {identity.email}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
