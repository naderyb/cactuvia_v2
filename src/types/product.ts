export type Tone =
  | "violet"
  | "cactus"
  | "foret"
  | "orange"
  | "peche"
  | "ivoire";
export type RangeId = "visage" | "cheveux" | "corps" | "savons";

export interface Range {
  id: RangeId;
  slug: string;
  name: string;
  intro: string[]; // portfolio paragraphs, in order
  tone: { bg: Tone; fg: Tone };
}

export interface ProductImage {
  src: string; // /products/<slug>/<n>.jpg in /public
  alt: string;
  width: number;
  height: number;
}

export interface ActiveIngredient {
  name: string;
  benefit: string;
}

export interface ProductSpecs {
  category: string;
  texture: string;
  color: string;
  scent: string;
  ph: string;
  size: string;
}

export interface Money {
  amountDZD: number;
  isPlaceholder: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  range: RangeId;
  description: string;
  ingredients: string[]; // INCI list as printed
  activeIngredients: ActiveIngredient[];
  benefits: string[];
  application: string;
  precautions: string[];
  storage: string[];
  recommendedUse: string; // "Utilisations conseillées"
  specs: ProductSpecs;
  badges: string[]; // printed claims (natural %, etc.)
  suitableFor: string; // printed target line
  tone: Tone; // ingredient colour used for the product's section
  images: ProductImage[];
  price: Money;
  tags: string[]; // search/filter metadata only, never displayed
}

/** What the content source (mock now, Payload later) provides; price is merged in. */
export type ProductRecord = Omit<Product, "price">;

/** One entry per text that differs from the portfolio or looks wrong. */
export interface SourceNote {
  productSlug: string;
  field: string;
  literal: string; // as printed in the portfolio
  issue: string;
  status: "typo-fixed" | "needs-client-confirmation";
}
