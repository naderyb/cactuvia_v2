export const site = {
  name: "Cactuvia",
  baseline: "Soins Naturels",
  tagline: ["Inspirée de nos traditions", "issue de la nature"],
  description:
    "Cactuvia est une entreprise familiale algérienne de cosmétiques naturels, fondée en 2021.",
  contact: {
    company: "Société Cactuvia",
    address: {
      street: "Cité 338",
      city: "Bouira",
      country: "Algérie",
      countryCode: "DZ",
    },
    customerService: "Service Client",
    email: "cactuvia.officiel@gmail.com",
    phones: [
      { label: "0 540 149 386", href: "tel:+213540149386" },
      { label: "0 559 599 119", href: "tel:+213559599119" },
    ],
    // FLAG: printed "linkt.ree/Cactuvia", probably linktr.ee; shown as text, not linked.
    linktree: "linkt.ree/Cactuvia",
  },
} as const;
