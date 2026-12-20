import type { IllustrationName } from "@/lib/illustrations";
import type { ProductSlug } from "./slugs";

/**
 * Editorial choices for the home page. These are my selection, not client data:
 * one or two products per range. In Payload this becomes a "featured" flag.
 */
export const SHOWCASE: { slug: ProductSlug; illustration: IllustrationName }[] =
  [
    { slug: "creme-de-jour-anti-age", illustration: "figue" },
    { slug: "serum-visage-anti-age", illustration: "cactus" },
    { slug: "shampoing-extrait-ortie", illustration: "ortie" },
    { slug: "masque-capillaire-reparateur", illustration: "ortie" },
    { slug: "baume-reparateur-mains-et-pieds", illustration: "figue" },
    { slug: "savon-au-cactus", illustration: "cactus" },
  ];

export const HOME_GRID: ProductSlug[] = [
  "gommage-2en1-gel-de-cactus",
  "shampoing-solide",
  "serum-capillaire-demelant",
  "creme-solaire",
  "lotion-nettoyante",
  "hydrolat",
  "savon-au-nila",
  "savon-a-l-argile-verte",
];
