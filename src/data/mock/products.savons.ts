import type { ProductRecord } from "@/types/product";
import {
  ALLERGY,
  CLOSE_CONTAINER,
  EYE_CONTACT,
  KEEP_OUT_OF_REACH,
  NO_ENDOCRINE_DISRUPTORS,
  PREGNANCY_T2,
  STORAGE,
  natural,
} from "./shared";
import { productImages } from "./images";

const SOAP_PRECAUTIONS = [
  KEEP_OUT_OF_REACH,
  EYE_CONTACT,
  "Usage externe uniquement",
  ALLERGY,
  CLOSE_CONTAINER,
];

const SOAP_APPLICATION =
  "Humidifier la peau et le savon, faire mousser, appliquer sur la peau, puis rincer abondamment à l'eau claire.";

// FLAG: this exact sentence is printed under several different actives
// (shea butter, coconut oil, cactus gel) on the soap sheets.
const NOURISH =
  "Nourrit la peau, aide à préserver son confort et laisse une sensation de douceur après utilisation";

const OLIVE_OIL = {
  name: "Huile d'olive 50%",
  benefit:
    "Nourrit, protège et adoucit la peau. Elle contribue à préserver le film hydrolipidique et aide à prévenir le dessèchement cutané.",
};

const GLYCERIN = {
  name: "Glycérine végétale 50%",
  benefit:
    "Humectant naturel, attire et retient l'eau dans la peau. Maintient l'hydratation, préserve la barrière cutanée et assouplit la peau.",
};

const COCONUT_30 = { name: "Huile de coco 30%", benefit: NOURISH };
const CACTUS_GEL_5 = { name: "Gel de cactus 05%", benefit: NOURISH };
const SHEA_15 = { name: "Beurre de karité 15%", benefit: NOURISH };

export const savonsProducts: ProductRecord[] = [
  {
    id: "savon-au-cactus",
    slug: "savon-au-cactus",
    name: "Savon au Cactus",
    range: "savons",
    description:
      "Savon naturel à base de gel de cactus et huile d'olive et autres actifs naturels, élimine efficacement les impuretés et l'excès de sébum sans dessécher la peau. Enrichi en gel de cactus, il aide à hydrater, apaiser et adoucir la peau, laissant une agréable sensation de fraîcheur.",
    ingredients: [
      "HUILE D'OLIVE",
      "HUILE DE COCO",
      "BEURRE DE KARITÉ",
      "HUILE DE RICIN",
      "GEL DE CACTUS",
      "POUDRE DE GRAINES DE FIGUE DE BARBARIE",
      "EAU DÉMINÉRALISÉE",
      "NAOH",
    ],
    activeIngredients: [OLIVE_OIL, SHEA_15, CACTUS_GEL_5],
    benefits: [
      "Réduit l'excès de sébum en respectant l'équilibre naturel de la peau",
      "Hydrate, nourrit et apaise contre la sécheresse et déshydratation",
      "Redonne douceur, souplesse et confort à la peau",
      "Contribue à raviver l'éclat naturel du teint et élimine les impuretés",
      "Aide à préserver la souplesse et la fermeté de la peau",
    ],
    application: SOAP_APPLICATION,
    precautions: SOAP_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé pour les peaux normales, sèches, déshydratées, sensibles, ternes et fatiguées, ainsi que pour les peaux en manque de confort et d'éclat. Idéal pour les personnes recherchant un nettoyage doux, hydratant, apaisant et respectueux de l'équilibre naturel de la peau.",
    specs: {
      category: "Savon",
      texture: "Solide",
      color: "Beige / Vert",
      scent: "Huile d'olive",
      ph: "7,0",
      size: "100 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "cactus",
    images: productImages("savon-au-cactus", "Savon au Cactus"),
    tags: ["savon", "tous-types-de-peaux"],
  },
  {
    id: "savon-au-romarin",
    slug: "savon-au-romarin",
    name: "Savon au Romarin",
    range: "savons",
    description:
      "Savon naturel à base de gel de cactus, d'huile d'olive, poudre de romarin et d'autres actifs naturels. Il combat les imperfections, telles que l'acné, les boutons et les points noirs et contribue à réguler l'excès de sébum.",
    ingredients: [
      "HUILE D'OLIVE",
      "HUILE DE COCO",
      "BEURRE DE KARITÉ",
      "HUILE DE RICIN",
      "POUDRE DE ROMARIN",
      "EXTRAIT DE CACTUS BIO",
      "EAU DÉMINÉRALISÉE",
      "NAOH",
    ],
    activeIngredients: [
      OLIVE_OIL,
      SHEA_15,
      CACTUS_GEL_5,
      {
        name: "Poudre de Romarin 05%",
        benefit:
          "Apporte des composés antioxydants d'origine naturelle, qui aident à protéger la peau du stress oxydatif.",
      },
    ],
    benefits: [
      "Purifie la peau et élimine les impuretés et l'excès de sébum.",
      "Nettoie et respecte l'équilibre naturel de la peau.",
      "Tonifie, revitalise et contribue à une peau plus nette.",
      "Exfolie et favorise une peau plus lisse et un teint plus éclatant.",
      "Protège la peau du stress oxydatif",
    ],
    application: SOAP_APPLICATION,
    precautions: SOAP_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé pour les peaux mixtes, grasses et à imperfections, sujettes à l'excès de sébum, aux boutons et aux points noirs. Convient également aux peaux normales recherchant un nettoyage doux, purifiant et respectueux de l'équilibre cutané.",
    specs: {
      category: "Savon",
      texture: "Solide",
      color: "Beige / Vert",
      scent: "Huile d'olive",
      ph: "7,0",
      size: "100 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "foret",
    images: productImages("savon-au-romarin", "Savon au Romarin"),
    tags: ["savon", "peaux-mixtes", "peaux-grasses", "imperfections"],
  },
  {
    id: "savon-au-nila",
    slug: "savon-au-nila",
    name: "Savon au Nila",
    range: "savons",
    description:
      "Le Savon Glycériné à la Poudre de Nila est un soin nettoyant doux conçu pour les peaux présentant un teint irrégulier et des taches pigmentaires, il nettoie délicatement la peau et contribue à raviver son éclat naturel.",
    ingredients: [
      "EAU DÉMINÉRALISÉE",
      "NAOH",
      "EXTRAIT DE CACTUS BIO",
      "GLYCÉRINE VÉGÉTALE",
      "HUILE DE COCO",
      "ACIDE STÉARIQUE",
      "SUCRE",
      "POUDRE DE NILA",
      "HUILE ESSENTIELLE DE LAVANDE VRAIE",
    ],
    activeIngredients: [
      GLYCERIN,
      COCONUT_30,
      CACTUS_GEL_5,
      {
        name: "Poudre de Nila 05%",
        benefit:
          "Contribue à raviver l'éclat du teint, à améliorer visuellement son uniformité et à atténuer l'apparence des taches pigmentaires.",
      },
    ],
    benefits: [
      "Réduit l'excès de sébum et respecte l'équilibre naturel de la peau",
      "Hydrate, nourrit et apaise contre la sécheresse et déshydratation",
      "Redonne douceur, souplesse et confort à la peau",
      "Contribue à raviver l'éclat naturel du teint et élimine les taches",
      "Aide à préserver la souplesse et la fermeté de la peau",
    ],
    application: SOAP_APPLICATION,
    precautions: SOAP_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé pour les peaux ternes, présentant un teint irrégulier, des taches pigmentaires, des marques post-imperfections ou un manque d'éclat. Idéal pour les personnes souhaitant retrouver un teint plus uniforme, lumineux et une peau douce tout en bénéficiant d'un nettoyage quotidien respectueux de l'équilibre cutané.",
    specs: {
      category: "Savon",
      texture: "Solide",
      color: "Bleu verdâtre",
      scent: "Lavande",
      ph: "6,5",
      size: "70 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "violet",
    images: productImages("savon-au-nila", "Savon au Nila"),
    tags: ["savon", "teint-terne", "taches-pigmentaires"],
  },
  {
    id: "savon-a-l-argile-verte",
    slug: "savon-a-l-argile-verte",
    name: "Savon à l'Argile Verte",
    range: "savons",
    description:
      "Le Savon Glycériné à l'Argile Verte est spécialement formulé pour les peaux mixtes, grasses et à tendance acnéique. Il élimine l'excès de sébum et les impuretés susceptibles de favoriser l'apparition des imperfections, tout en nettoyant la peau en douceur sans la dessécher.",
    ingredients: [
      "EAU DÉMINÉRALISÉE",
      "NAOH",
      "EXTRAIT DE CACTUS BIO",
      "GLYCÉRINE VÉGÉTALE",
      "HUILE DE COCO",
      "ACIDE STÉARIQUE",
      "SUCRE",
      "POUDRE D'ARGILE VERTE",
      "HUILE ESSENTIELLE D'ARBRE À THÉ",
    ],
    activeIngredients: [
      GLYCERIN,
      COCONUT_30,
      CACTUS_GEL_5,
      {
        name: "Poudre d'argile verte 05%",
        benefit:
          "Aux propriétés purifiantes et absorbantes, aide à éliminer l'excès de sébum, les impuretés et à laisser la peau plus nette.",
      },
    ],
    benefits: [
      "Purifie la peau en douceur et élimine les impuretés.",
      "Aide à absorber l'excès de sébum.",
      "Combat les imperfections des peaux à tendance acnéique.",
      "Hydrate et apaise en respectant la barrière cutanée",
      "Affine le grain de peau et favorise un teint plus net",
    ],
    application: SOAP_APPLICATION,
    precautions: SOAP_PRECAUTIONS,
    storage: STORAGE,
    // FLAG: the "Utilisations conseillées" block of this sheet holds the generic
    // sentence below instead of a real recommendation.
    recommendedUse: NOURISH + ".",
    // FLAG: scent "Huile d'olive" while the ingredients list tea tree oil and no olive oil.
    specs: {
      category: "Savon",
      texture: "Solide",
      color: "Beige / Vert",
      scent: "Huile d'olive",
      ph: "6,5",
      size: "70 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "foret",
    images: productImages("savon-a-l-argile-verte", "Savon à l'Argile Verte"),
    tags: ["savon", "peaux-mixtes", "peaux-grasses", "peaux-acneiques"],
  },
  {
    id: "savon-de-douche",
    slug: "savon-de-douche",
    name: "Savon de Douche",
    range: "savons",
    description:
      "Le Savon de Douche Glycériné au Gel de Cactus et aux Huiles Aromatiques Fraîches est un soin qui nettoie la peau en douceur tout en préservant son hydratation et procure une agréable sensation de fraîcheur.",
    ingredients: [
      "HUILE DE COCO",
      "GLYCÉRINE VÉGÉTALE",
      "ACIDE STÉARIQUE",
      "EXTRAIT DE CACTUS BIO",
      "FRAGRANCE NATURELLE",
      "EAU DÉMINÉRALISÉE",
    ],
    activeIngredients: [
      GLYCERIN,
      COCONUT_30,
      CACTUS_GEL_5,
      {
        name: "Huiles aromatiques fraîches 03%",
        benefit:
          "Apportent une agréable sensation de fraîcheur, participent au confort cutané et procurent une expérience sensorielle revitalisante.",
      },
    ],
    benefits: [
      "Nettoie efficacement la peau sans l'agresser.",
      "Hydrate et apaise la peau et apporte douceur et souplesse.",
      "Procure une agréable sensation de fraîcheur durable.",
      "Respecte l'équilibre naturel de la peau.",
      "Laisse la peau douce, confortable et revitalisée après chaque douche.",
    ],
    application: SOAP_APPLICATION,
    precautions: SOAP_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé pour les peaux normales, sèches, déshydratées et sensibles, ainsi que pour les personnes recherchant un nettoyage quotidien doux, hydratant et rafraîchissant. Idéal pour préserver le confort cutané et maintenir l'hydratation naturelle de la peau après chaque douche.",
    specs: {
      category: "Savon",
      texture: "Solide",
      color: "Marron / Vert",
      scent: "Frais / Fruité",
      ph: "6,5",
      size: "100 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "foret",
    images: productImages("savon-de-douche", "Savon de Douche"),
    tags: ["savon", "douche", "tous-types-de-peaux"],
  },
];
