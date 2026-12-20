import type { SourceNote } from "@/types/product";

const flag = (
  productSlug: string,
  field: string,
  literal: string,
  issue: string,
): SourceNote => ({
  productSlug,
  field,
  literal,
  issue,
  status: "needs-client-confirmation",
});
const fixed = (
  productSlug: string,
  field: string,
  literal: string,
  issue: string,
): SourceNote => ({
  productSlug,
  field,
  literal,
  issue,
  status: "typo-fixed",
});

/**
 * Every deviation from, or doubt about, the portfolio text.
 * "needs-client-confirmation": shown as printed, the client must decide.
 * "typo-fixed": spelling or punctuation corrected, wording untouched.
 */
export const sourceNotes: SourceNote[] = [
  // ---- Needs client confirmation: content ----
  flag(
    "creme-de-jour-anti-age",
    "name / description",
    "Title: ANTI-ÂGE. Description: « Crème de Jour Anti-Rides »",
    "Two different product names.",
  ),
  flag(
    "gommage-2en1-gel-de-cactus",
    "specs.size",
    "Contenance: « Naturel de cactus »",
    "Size missing; the scent value is repeated in its place.",
  ),
  flag(
    "shampoing-extrait-ortie",
    "recommendedUse",
    "… un shampoing solide purifiant … pour un usage",
    "Says « solide » on a liquid shampoo and the sentence is cut off.",
  ),
  flag(
    "shampoing-solide",
    "ingredients",
    "MACÉRAT D'AIL, HUILE D'OLIVE, …",
    "No rosemary powder or cactus gel although both are described as actives.",
  ),
  flag(
    "shampoing-solide",
    "specs",
    "Liquide visqueux, 250 ml",
    "Same values as the liquid shampoo, on a solid product.",
  ),
  flag(
    "masque-capillaire-reparateur",
    "recommendedUse",
    "Particulièrement aux cheveux secs…",
    "A word seems missing (« recommandé »).",
  ),
  flag(
    "serum-capillaire-demelant",
    "precautions",
    "… cesser immédiatement l'utilisation et rincer",
    "Line stops early; sibling sheets end « rincer soigneusement ».",
  ),
  flag(
    "soin-capillaire",
    "name / description",
    "SOIN CAPILLAIRE / « Le Shampoing au Romarin est… »",
    "Product title and description name different products.",
  ),
  flag(
    "soin-capillaire",
    "badges",
    "100% d'origine naturelle",
    "Same ingredient list as the nettle shampoo, which says 99%.",
  ),
  flag(
    "creme-solaire",
    "ingredients",
    "MÉTHXYNAMMAT; DIOXYDE DE TITANIUM",
    "First name looks garbled; second is not the usual French INCI form.",
  ),
  flag(
    "creme-solaire",
    "specs.size",
    "50 g",
    "The pack shown in the graphic charter reads 50 ml.",
  ),
  flag(
    "lotion-nettoyante",
    "ingredients",
    "(no cactus gel)",
    "Description and actives name cactus gel, absent from the list.",
  ),
  flag(
    "masque-eclaircissant",
    "description",
    "… lui redonne l'éclat",
    "Sentence is cut off.",
  ),
  flag(
    "masque-eclaircissant",
    "activeIngredients",
    "« Reconnue pour ses propriétés apaisantes, tonifiantes et rafraîchissantes, elle aide à nettoyer… »",
    "Paragraph copied from the rose-water sheet sits among these actives; not displayed.",
  ),
  flag(
    "hydrolat",
    "ingredients",
    "PRÉSERVATIVES (SELON LA FORMULE FINALE)",
    "Reads like an unfinished placeholder.",
  ),
  flag(
    "baume-reparateur-mains-et-pieds",
    "ingredients / specs.scent",
    "Huile de tournesol (active) / Parfum: Miel",
    "Sunflower oil is not in the list; no honey ingredient, only mint essential oil.",
  ),
  flag(
    "deodorant-solide",
    "specs",
    "Baume · … · 50 g · 6.0 · Menthe Vanille Concombre",
    "Values are out of the usual row order (mapped by meaning); category « Baume » for a deodorant.",
  ),
  flag(
    "deodorant-solide",
    "recommendedUse",
    "Aux personnes recherchant…",
    "A leading phrase seems missing.",
  ),
  flag(
    "dentifrice-en-poudre",
    "precautions",
    "Ne pas appliquer sur un cuir chevelu irrité ou lésé.",
    "Scalp warning copied onto an oral product.",
  ),
  flag(
    "dentifrice-en-poudre",
    "specs.category / ingredients",
    "Savon / BICARBONATE DE CALCIUM",
    "Category « Savon » for a toothpaste; ingredient name may be wrong.",
  ),
  flag(
    "dentifrice-solide",
    "precautions / specs.category",
    "cuir chevelu / Savon",
    "Same two copy errors as the powder toothpaste.",
  ),
  flag(
    "savon-au-cactus",
    "activeIngredients",
    "Beurre de karité 15% and Gel de cactus 05%: identical text",
    "Same sentence under both; the olive-oil text was matched by position on the page.",
  ),
  flag(
    "savon-a-l-argile-verte",
    "recommendedUse",
    "Nourrit la peau, aide à préserver son confort…",
    "The recommended-use block holds a generic sentence.",
  ),
  flag(
    "savon-a-l-argile-verte",
    "specs.scent",
    "Huile d'olive",
    "No olive oil in the ingredients; tea tree oil is listed.",
  ),
  flag(
    "savon-au-nila",
    "benefits",
    "Réduit l'excès de sébum…",
    "Looks copied from another soap, unrelated to a pigmentation soap.",
  ),

  // ---- Needs client confirmation: claims and legal review ----
  flag(
    "*",
    "badges",
    "« Adapté aux femmes enceintes (à partir du 2e trimestre) », « Sans perturbateurs endocriniens », « X% d'origine naturelle »",
    "Safety and origin claims on every sheet; confirm they are covered by the market authorisations. Several formulas also list Kathon CG.",
  ),
  flag(
    "savon-au-romarin",
    "description / benefits",
    "« Il combat les imperfections, telles que l'acné »",
    "Acne-treatment wording; confirm it is allowed for a cosmetic.",
  ),
  flag(
    "savon-a-l-argile-verte",
    "benefits",
    "« Combat les imperfections des peaux à tendance acnéique »",
    "Same acne wording.",
  ),
  flag(
    "savon-au-nila",
    "benefits",
    "« … et élimine les taches »",
    "Pigmentation-removal wording.",
  ),
  flag(
    "creme-solaire",
    "description / benefits",
    "SPF 50+, UVA/UVB",
    "A sun-protection claim usually needs test evidence on file.",
  ),

  // ---- Typos fixed (wording untouched) ----
  fixed(
    "creme-de-jour-anti-age",
    "benefits",
    "Revitalise adoucit / Maintenient",
    "Missing comma; « Maintient ».",
  ),
  fixed("creme-de-jour-anti-age", "suitableFor", "séches", "« sèches »."),
  fixed(
    "*",
    "precautions",
    "recomandé / premiere",
    "« recommandé » / « première ».",
  ),
  fixed("*", "badges", "endoctriniens", "« endocriniens »."),
  fixed(
    "*",
    "specs.texture",
    "Emulsion / Emultion / Solid / liqude",
    "« Émulsion », « Solide », « liquide ».",
  ),
  fixed(
    "*",
    "specs.ph",
    "5.8, 6.0 …",
    "Decimal comma used everywhere (« 5,8 »).",
  ),
  fixed(
    "serum-visage-anti-age",
    "activeIngredients",
    "Nourrissantes, adoucissantes et protectrices",
    "Singular to agree with « elle ».",
  ),
  fixed(
    "gommage-2en1-gel-de-cactus",
    "specs.texture",
    "Gel aqueux poudre granuleuse",
    "Comma added.",
  ),
  fixed("shampoing-extrait-ortie", "benefits", "assainie", "« assainit »."),
  fixed("shampoing-solide", "suitableFor", "Cheveeux", "« Cheveux »."),
  fixed(
    "creme-solaire",
    "benefits / precautions",
    "Prévenient / Bien fermer le po",
    "« Prévient » / « pot ».",
  ),
  fixed(
    "creme-solaire",
    "activeIngredients",
    "Apaisantes et purifiantes",
    "Singular to agree with « elle ».",
  ),
  fixed(
    "baume-reparateur-mains-et-pieds",
    "description",
    "nourri, protége, sècheresse les gerçures",
    "« nourrit », « protège », « sécheresse, les gerçures ».",
  ),
  fixed(
    "baume-reparateur-mains-et-pieds",
    "benefits",
    "Restaure … et à protéger",
    "« et protège ».",
  ),
  fixed("dentifrice-solide", "description", "excelente", "« excellente »."),
  fixed(
    "savon-au-cactus",
    "ingredients",
    "NOOH",
    "« NAOH » (as on the other soaps).",
  ),
  fixed(
    "savon-au-romarin",
    "benefits",
    "éliminer / let … ,. / favorisant",
    "« élimine », « et », punctuation, « favorise ».",
  ),
  fixed("savon-au-cactus", "activeIngredients", "pritège", "« protège »."),
];
