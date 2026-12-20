import type { Metadata } from "next";
import {
  LegalPage,
  legalRobots,
  Section,
  Todo,
} from "@/components/legal/LegalPage";
import { identity } from "@/lib/identity";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: legalRobots,
};

export default function LegalNoticePage() {
  const { address } = identity;
  return (
    <LegalPage title="Mentions légales">
      <Section title="Éditeur du site">
        <ul>
          <li>{identity.company}</li>
          <li>
            {address.street}, {address.city}, {address.country}
          </li>
          <li>
            Courriel :{" "}
            <a className="link-underline" href={`mailto:${identity.email}`}>
              {identity.email}
            </a>
          </li>
          <li>Téléphone : {identity.phones.map((p) => p.label).join(" / ")}</li>
          <li>
            Forme juridique : <Todo>forme juridique</Todo>
          </li>
          <li>
            Registre du commerce n° : <Todo>numéro RC</Todo>
          </li>
          <li>
            Numéro d&apos;identification fiscale (NIF) : <Todo>NIF</Todo>
          </li>
          <li>
            Directeur de la publication : <Todo>nom</Todo>
          </li>
        </ul>
      </Section>
      <Section title="Hébergement">
        <p>
          <Todo>nom, adresse et pays de l&apos;hébergeur</Todo>
        </p>
      </Section>
      <Section title="Propriété intellectuelle">
        <p>
          Les textes, illustrations, logos et photographies de ce site sont la
          propriété de {identity.company} ou utilisés avec autorisation. Toute
          reproduction sans accord préalable est interdite.
        </p>
      </Section>
    </LegalPage>
  );
}
