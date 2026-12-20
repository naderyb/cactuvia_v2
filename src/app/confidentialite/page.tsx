import type { Metadata } from "next";
import {
  LegalPage,
  legalRobots,
  Section,
  Todo,
} from "@/components/legal/LegalPage";
import { identity } from "@/lib/identity";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  robots: legalRobots,
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <Section title="Responsable du traitement">
        <p>
          {identity.company}, {identity.address.street}, {identity.address.city}
          , {identity.address.country}. Contact :{" "}
          <a className="link-underline" href={`mailto:${identity.email}`}>
            {identity.email}
          </a>
          .
        </p>
      </Section>

      <Section title="Données collectées">
        <p>
          Lors d&apos;une commande, uniquement les informations nécessaires à la
          livraison :
        </p>
        <ul>
          <li>nom complet</li>
          <li>numéro de téléphone mobile</li>
          <li>wilaya, commune et adresse</li>
          <li>note de livraison (facultative)</li>
        </ul>
        <p>Aucune adresse e-mail n&apos;est demandée lors de la commande.</p>
      </Section>

      <Section title="Finalité et base du traitement">
        <p>
          Ces données servent uniquement à traiter et livrer votre commande et à
          vous contacter à son sujet. Le traitement repose sur votre
          consentement, exprimé en cochant la case prévue avant de confirmer la
          commande.
        </p>
      </Section>

      <Section title="Destinataires">
        <p>
          <Todo>
            qui reçoit les données : équipe Cactuvia, société de livraison,
            hébergeur…
          </Todo>
        </p>
      </Section>

      <Section title="Durée de conservation">
        <p>
          <Todo>durée de conservation des commandes</Todo>
        </p>
      </Section>

      <Section title="Transfert hors d'Algérie">
        <p>
          <Todo>
            à confirmer selon l&apos;hébergement : aucun transfert, ou autorisation
            ANPDP obtenue
          </Todo>
        </p>
      </Section>

      <Section title="Vos droits">
        <p>
          Vous pouvez demander l&apos;accès à vos données, leur rectification, ou
          vous opposer à leur traitement pour un motif légitime, en écrivant à{" "}
          <a className="link-underline" href={`mailto:${identity.email}`}>
            {identity.email}
          </a>
          . Vous pouvez aussi vous adresser à l&apos;Autorité nationale de protection
          des données à caractère personnel (ANPDP).
        </p>
        <p>
          Déclaration ou autorisation ANPDP :{" "}
          <Todo>référence du récépissé</Todo>
        </p>
      </Section>

      <Section title="Cookies et stockage local">
        <p>
          Ce site n&apos;utilise ni traceur publicitaire ni outil d&apos;analyse tiers, et
          les polices sont hébergées sur le site. Votre navigateur conserve
          localement le contenu de votre panier (références des produits et
          quantités) afin de le retrouver à votre prochaine visite. Vous pouvez
          l&apos;effacer à tout moment depuis les réglages de votre navigateur.
        </p>
      </Section>
    </LegalPage>
  );
}
