import type { Metadata } from "next";
import {
  LegalPage,
  legalRobots,
  Section,
  Todo,
} from "@/components/legal/LegalPage";
import { identity } from "@/lib/identity";

export const metadata: Metadata = {
  title: "Conditions de vente",
  robots: legalRobots,
};

export default function TermsPage() {
  return (
    <LegalPage title="Conditions de vente">
      <Section title="Vendeur">
        <p>
          {identity.company}, {identity.address.street}, {identity.address.city}
          , {identity.address.country} · RC <Todo>numéro RC</Todo> · NIF{" "}
          <Todo>NIF</Todo>.
        </p>
      </Section>
      <Section title="Prix">
        <p>
          Les prix sont indiqués en dinars algériens (DZD). Taxes comprises :{" "}
          <Todo>oui / non</Todo>.
        </p>
      </Section>
      <Section title="Commande">
        <p>
          <Todo>étapes de la commande et moment où le contrat est conclu</Todo>
        </p>
      </Section>
      <Section title="Paiement">
        <p>
          <Todo>modes de paiement acceptés</Todo>
        </p>
      </Section>
      <Section title="Livraison">
        <p>
          <Todo>zones desservies, délais, frais de livraison</Todo>
        </p>
      </Section>
      <Section title="Retours et rétractation">
        <p>
          <Todo>
            conditions de retour et d&apos;échange, conformes à la réglementation
          </Todo>
        </p>
      </Section>
      <Section title="Réclamations">
        <p>
          Pour toute réclamation :{" "}
          <a className="link-underline" href={`mailto:${identity.email}`}>
            {identity.email}
          </a>
          .
        </p>
      </Section>
      <Section title="Droit applicable">
        <p>
          Les présentes conditions sont soumises au droit algérien. Juridiction
          compétente : <Todo>juridiction</Todo>.
        </p>
      </Section>
    </LegalPage>
  );
}
