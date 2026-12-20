import type { ProductRecord } from "@/types/product";
import {
  CLOSE_BOTTLE,
  EYE_CONTACT,
  KEEP_OUT_OF_REACH,
  NO_ENDOCRINE_DISRUPTORS,
  PREGNANCY_ANY,
  PREGNANCY_T2,
  STORAGE,
  natural,
} from "./shared";
import { productImages } from "./images";

export const visageProducts: ProductRecord[] = [
  {
    id: "creme-de-jour-anti-age",
    slug: "creme-de-jour-anti-age",
    name: "Crème de Jour Anti-Âge",
    range: "visage",
    // FLAG: the sheet title says "Anti-Âge", the description says "Anti-Rides".
    description:
      "Crème de Jour Anti-Rides est un soin quotidien, enrichie en actifs naturels, aide à préserver la souplesse, la fermeté et l'éclat de la peau. Elle hydrate et contribue à réduire l'apparence des rides et ridules.",
    ingredients: [
      "PANTHENOL",
      "OXYDE DE ZINC",
      "GEL DE CACTUS",
      "ACIDE HYALURONIQUE",
      "HUILE DE JOJOBA",
      "HUILE D'AMANDE DOUCE",
      "HUILE ESSENTIELLE D'ORANGE",
    ],
    activeIngredients: [
      {
        name: "Gel de Cactus",
        benefit:
          "Un véritable réservoir de vitalité qui désaltère intensément l'épiderme. Véritable bouclier protecteur, il renforce la résistance naturelle de votre visage face aux agressions.",
      },
      {
        name: "Acide Hyaluronique",
        benefit:
          "Un prodige scientifique qui gorge vos cellules d'une hydratation repulpante. Il comble les rides et ridules, redonnant au visage une fermeté et un éclat visiblement rajeunis.",
      },
      {
        name: "Huile essentielle d'Orange",
        benefit:
          "Un concentré d'éclat qui revitalise les teints les plus ternes. Ses vertus antioxydantes protègent votre peau et révèlent une luminosité naturelle très fraîche.",
      },
    ],
    benefits: [
      "Hydrate, lisse et nourrit la peau en profondeur",
      "Préserve la souplesse et l'éclat de la peau",
      "Protège la peau des agressions extérieures",
      "Revitalise, adoucit et améliore la peau",
      "Maintient son équilibre hydrique",
    ],
    application:
      "Appliquer de préférence le soir sur une peau propre, légèrement humide. Massez jusqu'à absorption complète en évitant le contour des yeux.",
    precautions: [
      CLOSE_BOTTLE,
      EYE_CONTACT,
      "Usage externe uniquement, en cas de rougeurs, d'irritations ou de réactions cutanées, cesser l'utilisation et rincer soigneusement",
      KEEP_OUT_OF_REACH,
      "Un test cutané est recommandé avant la première utilisation.",
    ],
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandée pour les peaux normales, sèches, déshydratées, matures et en manque de fermeté ou d'éclat. Idéale pour les personnes souhaitant hydrater leur peau, améliorer son confort et contribuer à prévenir ou atténuer l'apparence des rides et ridules.",
    specs: {
      category: "Crème",
      texture: "Émulsion",
      color: "Blanche",
      scent: "Orange",
      ph: "5,8",
      size: "50 g",
    },
    badges: [natural(95), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux / sèches, déshydratées",
    tone: "orange",
    images: productImages("creme-de-jour-anti-age", "Crème de Jour Anti-Âge"),
    tags: [
      "peaux-normales",
      "peaux-seches",
      "peaux-deshydratees",
      "peaux-matures",
    ],
  },
  {
    id: "serum-visage-anti-age",
    slug: "serum-visage-anti-age",
    name: "Sérum Visage Anti-Âge",
    range: "visage",
    description:
      "Le Sérum Visage Anti-Âge Cactuvia est un soin naturel concentré associant des huiles végétales reconnues pour leurs propriétés nourrissantes, régénérantes et antioxydantes. Il aide à préserver la peau, à atténuer l'apparence des rides et ridules, tout en nourrissant et protégeant la peau du dessèchement. Adapté à tous les types de peau.",
    ingredients: [
      "HUILE D'AMANDE DOUCE",
      "MYRITOL 318",
      "HUILE D'OLIVE",
      "HUILE DE PÉPINS DE FIGUE DE BARBARIE",
      "HUILE DE RICIN",
      "HUILE D'AVOCAT",
      "HUILE DE GERME DE BLÉ",
      "HUILE DE CAROTTE",
      "HUILE ESSENTIELLE D'EUCALYPTUS CITRONNÉ",
      "HUILE ESSENTIELLE DE CITRONNELLE",
      "VITAMINE E",
    ],
    activeIngredients: [
      {
        name: "Huile de pépins de Figue de Barbarie",
        benefit:
          "Naturellement riche en acides gras essentiels et en vitamine E. Elle aide à nourrir intensément la peau, à préserver son élasticité et à réduire l'apparence des signes visibles du vieillissement cutané.",
      },
      {
        name: "Huile d'Olive",
        benefit:
          "Nourrissante, adoucissante et protectrice. Riche en antioxydants naturels, elle contribue à maintenir l'hydratation de la peau tout en améliorant sa souplesse et son confort.",
      },
      {
        name: "Vitamine E",
        benefit:
          "Un puissant antioxydant qui aide à protéger la peau contre les agressions extérieures et le stress oxydatif. Elle participe à préserver la jeunesse, l'éclat et la vitalité de la peau.",
      },
    ],
    benefits: [
      "Nourrit et protège la peau contre le stress oxydatif",
      "Atténue l'apparence des rides et ridules",
      "Préserve la souplesse et l'élasticité de la peau",
      "Améliore l'éclat naturel du teint",
      "Aide à prévenir le dessèchement cutané",
    ],
    application:
      "Appliquer de préférence le soir sur une peau propre, légèrement humide. Massez jusqu'à absorption complète en évitant le contour des yeux.",
    precautions: [
      CLOSE_BOTTLE,
      EYE_CONTACT,
      "Usage externe uniquement, en cas de rougeurs, d'irritations ou de réactions cutanées, cesser l'utilisation et rincer soigneusement",
      KEEP_OUT_OF_REACH,
      "Ne pas appliquer sur une peau irritée, lésée ou présentant des plaies.",
      "Un test cutané est recommandé avant la première utilisation.",
    ],
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé pour les peaux sèches, très sèches, matures, déshydratées, ternes et en manque de fermeté ou d'élasticité. Idéal pour les personnes souhaitant nourrir intensément leur peau, préserver son confort et prévenir les signes visibles du vieillissement cutané.",
    specs: {
      category: "Sérum",
      texture: "Sérum huileux",
      color: "Dorée",
      scent: "Agrumes",
      ph: "6,0",
      size: "30 ml",
    },
    badges: [natural(99), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "cactus",
    images: productImages("serum-visage-anti-age", "Sérum Visage Anti-Âge"),
    tags: [
      "peaux-seches",
      "peaux-matures",
      "peaux-deshydratees",
      "peaux-ternes",
    ],
  },
  {
    id: "gommage-2en1-gel-de-cactus",
    slug: "gommage-2en1-gel-de-cactus",
    name: "Gommage 2en1 Gel de Cactus",
    range: "visage",
    description:
      "Un soin naturel 2-en-1 associant les propriétés hydratantes et apaisantes du gel de cactus aux vertus exfoliantes de la poudre de grains de figue de Barbarie. Il aide à revitaliser la peau, à éliminer les cellules mortes, à affiner le grain de peau tout en l'hydratant et en respectant son équilibre naturel. Adapté à tous les types de peau.",
    ingredients: [
      "GEL DE CACTUS",
      "EAU DÉMINÉRALISÉE",
      "GOMME XANTHANE",
      "VITAMINE E",
      "KATHON CG",
      "POUDRE DE GRAINS DE FIGUE DE BARBARIE",
    ],
    activeIngredients: [
      {
        name: "Gel de Cactus",
        benefit:
          "Riche en composés hydratants et apaisants. Il aide à maintenir l'hydratation naturelle de la peau, calme les sensations d'inconfort et favorise une peau souple, douce et revitalisée.",
      },
      {
        name: "Poudre de Grains de Figue de Barbarie",
        benefit:
          "Un exfoliant naturel qui élimine les cellules mortes et les impuretés de la peau. Elle affine le grain de peau, stimule le renouvellement cutané et redonne éclat et douceur au teint.",
      },
      {
        name: "Vitamine E",
        benefit:
          "Un puissant antioxydant qui aide à protéger la peau contre les agressions et le stress oxydatif. Elle contribue à préserver la souplesse de la peau et favorise son maintien en bon état.",
      },
    ],
    benefits: [
      "Élimine les cellules mortes et les impuretés",
      "Ravive l'éclat naturel du teint",
      "Favorise le renouvellement cutané",
      "Hydrate et apaise la peau",
      "Affine le grain de peau",
    ],
    application:
      "Appliquer de préférence le soir sur une peau propre, légèrement humide. Massez jusqu'à absorption complète en évitant le contour des yeux.",
    precautions: [
      CLOSE_BOTTLE,
      EYE_CONTACT,
      "Usage externe uniquement, en cas de rougeurs, d'irritations ou de réactions cutanées, cesser l'utilisation et rincer soigneusement",
      KEEP_OUT_OF_REACH,
      "Ne pas appliquer sur une peau irritée, lésée ou présentant des plaies.",
    ],
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé pour les peaux grasses, mixtes, à tendance acnéique, ternes ou présentant un grain de peau irrégulier. Convient également aux peaux normales souhaitant exfolier délicatement la peau, retrouver un teint plus lumineux et une peau plus lisse, tout en préservant son hydratation naturelle.",
    specs: {
      category: "Gommage",
      texture: "Gel aqueux, poudre granuleuse",
      color: "Vert (gel) / Marron (poudre)",
      scent: "Naturel de cactus",
      ph: "6,0",
      // FLAG: the sheet repeats "Naturel de cactus" in the Contenance row; no size is given.
      size: "",
    },
    badges: [natural(98), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_ANY],
    suitableFor: "Tous types de peaux",
    tone: "peche",
    images: productImages(
      "gommage-2en1-gel-de-cactus",
      "Gommage 2en1 Gel de Cactus",
    ),
    tags: [
      "peaux-grasses",
      "peaux-mixtes",
      "peaux-acneiques",
      "peaux-normales",
    ],
  },
];
