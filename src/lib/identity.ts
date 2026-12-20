import { site } from "@/lib/site";

export const identity = {
  brand: site.name,
  company: site.contact.company,
  address: site.contact.address,
  email: site.contact.email,
  phones: site.contact.phones,
} as const;

/** While true: legal pages show a draft banner and are noindex. Set false only after legal review. */
export const LEGAL_IS_DRAFT = true;
