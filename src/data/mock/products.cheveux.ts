import type { ProductRecord } from "@/types/product";
import {
  CLOSE_BOTTLE,
  EYE_CONTACT,
  KEEP_OUT_OF_REACH,
  NO_ENDOCRINE_DISRUPTORS,
  PREGNANCY_T2,
  STORAGE,
  natural,
} from "./shared";
import { productImages } from "./images";

// Precautions printed identically on the hair sheets.
const HAIR_PRECAUTIONS = [
  KEEP_OUT_OF_REACH,
  EYE_CONTACT,
  "Usage externe uniquement, en cas de rougeurs, d'irritations ou de réactions cutanées, cesser immédiatement l'utilisation et rincer soigneusement",
  CLOSE_BOTTLE,
  "Ne pas appliquer sur un cuir chevelu irrité ou lésé.",
  "Effectuer un test cutané 24 heures avant la première utilisation.",
];

const SHAMPOO_INGREDIENTS = [
  "EAU DÉMINÉRALISÉE",
  "GLYCÉRINE VÉGÉTALE",
  "HUILE D'AVOCAT",
  "HUILE DE RICIN",
  "EXTRAIT D'ORTIE",
  "HUILE ESSENTIELLE DE ROMARIN",
  "PROTÉINES DE GERME DE BLÉ",
  "KATHON CG",
  "CC7",
  "BÉTAINE AB30",
  "ACIDE CITRIQUE",
  "PLANTAPON",
  "PLANTACARD",
  "ARYLPON TT",
];

export const cheveuxProducts: ProductRecord[] = [
  {
    id: "shampoing-extrait-ortie",
    slug: "shampoing-extrait-ortie",
    name: "Shampoing à l'extrait d'ortie",
    range: "cheveux",
    description:
      "Grâce à l'action combinée de ces trois ingrédients naturels, il hydrate, fortifie la fibre capillaire, redonne du volume et de la brillance aux cheveux, aide à limiter leur chute et contribue à éliminer les pellicules tout en apaisant le cuir chevelu. Nettoie les cheveux en douceur sans agresser le cuir chevelu.",
    ingredients: SHAMPOO_INGREDIENTS,
    activeIngredients: [
      {
        name: "Extrait d'ortie",
        benefit:
          "Reconnu pour ses propriétés purifiantes et équilibrantes, il aide à réguler l'excès de sébum, à assainir le cuir chevelu et à renforcer les cheveux.",
      },
      {
        name: "Huile essentielle de romarin",
        benefit:
          "Réputée pour ses propriétés tonifiantes et stimulantes, elle aide à revitaliser le cuir chevelu, à fortifier les cheveux et à favoriser leur vitalité.",
      },
      {
        name: "Gel de Cactus",
        benefit:
          "Riche en composés hydratants et antioxydants, il contribue à hydrater, apaiser et protéger le cuir chevelu tout en apportant douceur et souplesse aux cheveux.",
      },
    ],
    benefits: [
      "Purifie et assainit le cuir chevelu",
      "Régule l'excès de sébum",
      "Réduit l'apparition des pellicules",
      "Fortifie les cheveux et limite la chute",
      "Apporte volume et brillance",
    ],
    application:
      "Appliquer une quantité suffisante de shampoing sur cheveux mouillés, masser délicatement le cuir chevelu jusqu'à obtention d'une mousse, puis rincer abondamment. Renouveler l'application si nécessaire.",
    precautions: HAIR_PRECAUTIONS,
    storage: STORAGE,
    // FLAG: the sheet says "shampoing solide" (copy of the solid shampoo sheet)
    // and the sentence stops at "pour un usage".
    recommendedUse:
      "Convient particulièrement aux cheveux gras ou mixtes, aux cuirs chevelus à tendance pelliculaire, sujets à l'excès de sébum ou aux inconforts du cuir chevelu. Adapté également aux cheveux ternes, fragilisés ou sujets à la casse, ainsi qu'à toute personne recherchant un shampoing solide purifiant, fortifiant et équilibrant pour un usage",
    specs: {
      category: "Shampoing",
      texture: "Liquide visqueux",
      color: "Vert clair",
      scent: "Romarin",
      ph: "6,0",
      size: "250 ml",
    },
    badges: [natural(99), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Cheveux gras",
    tone: "foret",
    images: productImages(
      "shampoing-extrait-ortie",
      "Shampoing à l'extrait d'ortie",
    ),
    tags: ["cheveux-gras", "cheveux-mixtes", "pellicules"],
  },
  {
    id: "shampoing-solide",
    slug: "shampoing-solide",
    name: "Shampoing Solide",
    range: "cheveux",
    description:
      "Shampoing solide naturel formulé à base de poudre de romarin, conçu pour nettoyer les cheveux en douceur tout en purifiant le cuir chevelu. Sa formule aide à réguler l'excès de sébum, à réduire les pellicules et à fortifier la fibre capillaire, laissant les cheveux propres, légers, brillants et revitalisés. Adapté à un usage fréquent.",
    // FLAG: this list does not contain the rosemary powder or cactus gel that the
    // description and active ingredients name, and it lists "MACÉRAT D'AIL".
    ingredients: [
      "MACÉRAT D'AIL",
      "HUILE D'OLIVE",
      "HUILE DE PÉPINS DE FIGUE DE BARBARIE",
      "HUILE ESSENTIELLE DE ROMARIN",
      "VITAMINE E",
    ],
    activeIngredients: [
      {
        name: "Poudre de romarin",
        benefit:
          "Purifie le cuir chevelu et aide à réguler l'excès de sébum. Contribue à assainir le cuir chevelu et à limiter l'apparition des pellicules.",
      },
      {
        name: "Huile Essentielle de Romarin",
        benefit:
          "Réputée pour ses propriétés tonifiantes et stimulantes, elle aide à revitaliser le cuir chevelu, à fortifier les cheveux et à favoriser leur vitalité.",
      },
      {
        name: "Gel de Cactus",
        benefit:
          "Riche en composés hydratants et antioxydants, il contribue à hydrater, apaiser et protéger le cuir chevelu tout en apportant douceur et souplesse aux cheveux.",
      },
    ],
    benefits: [
      "Régule l'excès de sébum et réduit les pellicules et les squames",
      "Purifie le cuir chevelu et apaise les sensations d'inconfort",
      "Fortifie la fibre capillaire et limite la casse des cheveux",
      "Favorise des cheveux plus forts, plus brillants et plus volumineux",
      "Laisse les cheveux souples, légers et faciles à coiffer",
    ],
    application:
      "Mouiller abondamment les cheveux et le shampoing solide. Faire mousser entre les mains ou directement sur le cuir chevelu, masser délicatement quelques minutes, puis répartir la mousse sur les longueurs avant de rincer soigneusement à l'eau claire.",
    precautions: HAIR_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient particulièrement aux cheveux gras, aux cuirs chevelus à tendance pelliculaire et aux cheveux sujets à l'excès de sébum. Adapté aux cheveux fragilisés, fins ou sujets à la chute liée à la casse, ainsi qu'à toute personne recherchant un shampoing purifiant, fortifiant et équilibrant pour un usage régulier.",
    // FLAG: texture and size are identical to the liquid shampoo ("Liquide visqueux", 250 ml)
    // although this product is solid.
    specs: {
      category: "Shampoing",
      texture: "Liquide visqueux",
      color: "Vert clair",
      scent: "Romarin",
      ph: "6,0",
      size: "250 ml",
    },
    badges: [natural(95), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Cheveux gras / mixte, à tendance pelliculaire",
    tone: "foret",
    images: productImages("shampoing-solide", "Shampoing Solide"),
    tags: ["cheveux-gras", "cheveux-mixtes", "pellicules"],
  },
  {
    id: "masque-capillaire-reparateur",
    slug: "masque-capillaire-reparateur",
    name: "Masque Capillaire Réparateur",
    range: "cheveux",
    description:
      "Le Masque Capillaire Réparateur est un soin intensif à base d'actifs naturels, formulé pour nourrir, réparer et renforcer les cheveux secs, abîmés ou fragilisés. Il hydrate durablement, facilite le démêlage et laisse les cheveux plus doux, plus souples, plus brillants et visiblement plus sains.",
    ingredients: [
      "EAU DISTILLÉE",
      "HUILE D'AMANDE DOUCE",
      "HUILE DE RICIN",
      "HUILE D'ARGAN",
      "GEL DE CACTUS",
      "KÉRATINE",
      "PROVITAMINE B5",
      "GLYCÉRINE",
      "LAANET 16",
      "CIRE ÉMULSIFIANTE (BTMS)",
      "POLYQUATERNIUM",
      "CC7",
      "CONSERVATEUR",
      "PARFUM",
    ],
    activeIngredients: [
      {
        name: "Huile d'Amande Douce",
        benefit:
          "Reconnue pour ses propriétés nourrissantes et adoucissantes. Elle aide à prévenir le dessèchement des cheveux, facilite le démêlage et apporte douceur, souplesse et brillance à la fibre capillaire.",
      },
      {
        name: "Huile d'Argan",
        benefit:
          "Riche en acides gras essentiels et en vitamine E, elle nourrit intensément les cheveux, contribue à réparer les longueurs fragilisées, renforce la fibre capillaire et protège les cheveux des agressions extérieures.",
      },
      {
        name: "Gel de Cactus",
        benefit:
          "Apprécié pour ses propriétés hydratantes et revitalisantes, il aide à maintenir l'hydratation des cheveux, améliore leur élasticité, réduit les frisottis et laisse la chevelure douce, souple et brillante.",
      },
    ],
    benefits: [
      "Nourrit intensément les cheveux",
      "Répare, renforce et lisse la fibre capillaire",
      "Hydrate durablement les cheveux",
      "Facilite le démêlage",
      "Redonne douceur, souplesse et brillance",
    ],
    application:
      "Appliquer une quantité généreuse de masque sur cheveux propres et essorés, sur les longueurs et les pointes. Répartir uniformément à l'aide des doigts ou d'un peigne à dents larges. Laisser agir 10 à 15 minutes, puis rincer abondamment à l'eau tiède. Utiliser 1 à 2 fois par semaine, selon les besoins.",
    precautions: HAIR_PRECAUTIONS,
    storage: STORAGE,
    // FLAG: "Particulièrement aux cheveux..." reads as if a word is missing.
    recommendedUse:
      "Particulièrement aux cheveux secs, très secs, abîmés, cassants, déshydratés, ternes, colorés, bouclés, frisés, crépus ou sensibilisés par les traitements chimiques, les appareils chauffants ou les agressions extérieures.",
    specs: {
      category: "Crème",
      texture: "Émulsion crème",
      color: "Blanche",
      scent: "Orange",
      ph: "5,8",
      size: "100 g",
    },
    badges: [natural(95), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Cheveux secs, abîmés, cassants & fragilisés",
    tone: "peche",
    images: productImages(
      "masque-capillaire-reparateur",
      "Masque Capillaire Réparateur",
    ),
    tags: ["cheveux-secs", "cheveux-abimes", "cheveux-cassants"],
  },
  {
    id: "serum-capillaire-demelant",
    slug: "serum-capillaire-demelant",
    name: "Sérum Capillaire Démêlant",
    range: "cheveux",
    description:
      "Sérum capillaire naturel conçu pour faciliter le démêlage, nourrir et protéger la fibre capillaire. Sa formule aide à discipliner les cheveux, à réduire les frisottis et à prévenir la casse liée au brossage. Il apporte douceur, souplesse et brillance tout en laissant les cheveux légers, soyeux et faciles à coiffer, sans effet gras.",
    ingredients: [
      "HUILE D'AMANDE DOUCE",
      "HUILE D'OLIVE",
      "HUILE DE PÉPINS DE FIGUE DE BARBARIE",
      "HUILE ESSENTIELLE DE LAVANDE VRAIE",
      "VITAMINE E",
    ],
    activeIngredients: [
      {
        name: "Huile d'Amande Douce",
        benefit:
          "Nourrit et adoucit la fibre capillaire. Elle facilite le démêlage, aide à prévenir la casse et apporte douceur, souplesse et brillance aux cheveux.",
      },
      {
        name: "Huile d'Olive",
        benefit:
          "Riche en acides gras essentiels et en antioxydants, elle nourrit intensément les cheveux, améliore leur souplesse et aide à protéger la fibre capillaire contre le dessèchement.",
      },
      {
        name: "Huile de Pépins de Figue de Barbarie",
        benefit:
          "Huile précieuse riche en vitamine E et en acides gras essentiels. Elle contribue à nourrir, protéger et revitaliser les cheveux tout en améliorant leur douceur, leur souplesse et leur éclat.",
      },
    ],
    benefits: [
      "Discipline les cheveux, facilite démêlage et coiffage sans effet gras.",
      "Nourrit intensément et lisse la fibre capillaire",
      "Aide à prévenir la casse liée au brossage",
      "Protège les longueurs contre le dessèchement et agressions",
      "Laisse les cheveux soyeux, brillants et doux",
    ],
    application:
      "Déposer 2 à 5 gouttes de sérum dans le creux de la main selon la longueur et la nature des cheveux, puis répartir uniformément sur les longueurs et les pointes des cheveux propres, humides ou secs. Insister sur les zones sèches ou sujettes aux nœuds. Ne pas rincer. Utiliser quotidiennement ou selon les besoins.",
    precautions: [
      KEEP_OUT_OF_REACH,
      EYE_CONTACT,
      // FLAG: this line stops at "rincer" on the sheet (the sibling sheets continue "soigneusement").
      "Usage externe uniquement, en cas de rougeurs, d'irritations ou de réactions cutanées, cesser immédiatement l'utilisation et rincer",
      CLOSE_BOTTLE,
      "Ne pas appliquer sur un cuir chevelu irrité ou lésé.",
      "Effectuer un test cutané 24 heures avant la première utilisation.",
    ],
    storage: STORAGE,
    recommendedUse:
      "Particulièrement recommandé aux cheveux secs, abîmés, cassants, ternes, bouclés, frisés, crépus, difficiles à démêler ou sensibilisés par les colorations, les décolorations, les lissages, les appareils chauffants ou les agressions extérieures. Il est également adapté aux cheveux longs sujets aux nœuds et à la casse.",
    specs: {
      category: "Sérum",
      texture: "Huile",
      color: "Dorée",
      scent: "Lavande",
      ph: "5,5",
      size: "50 ml",
    },
    badges: [natural(99), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Cheveux secs, abîmés & difficiles à démêler",
    tone: "orange",
    images: productImages(
      "serum-capillaire-demelant",
      "Sérum Capillaire Démêlant",
    ),
    tags: ["cheveux-secs", "cheveux-abimes", "cheveux-boucles"],
  },
  {
    id: "soin-capillaire",
    slug: "soin-capillaire",
    // FLAG: titled "Soin Capillaire" but described as "Le Shampoing au Romarin".
    name: "Soin Capillaire",
    range: "cheveux",
    description:
      "Le Shampoing au Romarin est un soin lavant formulé à partir d'actifs d'origine naturelle, conçu pour purifier le cuir chevelu et prendre soin des cheveux gras ou à tendance pelliculaire. Il aide à réguler l'excès de sébum, à fortifier la fibre capillaire et laisse les cheveux propres, légers, doux, brillants et revitalisés.",
    ingredients: SHAMPOO_INGREDIENTS,
    activeIngredients: [
      {
        name: "Extrait d'Ortie",
        benefit:
          "Reconnu pour ses propriétés purifiantes et équilibrantes, il aide à réguler l'excès de sébum, assainit le cuir chevelu et contribue à renforcer les cheveux dès la racine.",
      },
      {
        name: "Huile Essentielle de Romarin",
        benefit:
          "Réputée pour ses propriétés tonifiantes et stimulantes, elle aide à revitaliser le cuir chevelu, fortifie les cheveux et favorise leur vitalité tout en procurant une agréable sensation de fraîcheur.",
      },
      {
        name: "Gel de Cactus",
        benefit:
          "Naturellement riche en composés hydratants et antioxydants, il contribue à hydrater, apaiser et protéger le cuir chevelu tout en apportant douceur et souplesse aux cheveux.",
      },
    ],
    benefits: [
      "Purifie le cuir chevelu",
      "Régule l'excès de sébum",
      "Fortifie les cheveux",
      "Apporte volume et brillance",
      "Aide à réduire l'apparition de pellicules",
    ],
    application:
      "Appliquer une quantité suffisante de shampoing sur cheveux mouillés, masser délicatement le cuir chevelu jusqu'à obtention d'une mousse, puis rincer abondamment. Renouveler l'application si nécessaire. Utiliser 2 fois par semaine ou selon les besoins.",
    precautions: HAIR_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient particulièrement aux cheveux fragilisés, fins, cassants, clairsemés ou sujets à la chute liée à la casse. Adapté aux cuirs chevelus normaux à secs ainsi qu'aux cheveux sensibilisés par le stress, la fatigue, les colorations, les décolorations, les lissages, les appareils chauffants ou la période post-partum.",
    specs: {
      category: "Shampoing",
      texture: "Liquide visqueux",
      color: "Vert clair",
      scent: "Romarin",
      ph: "6,0",
      size: "250 ml",
    },
    // FLAG: same ingredient list as the nettle shampoo (99%), but this sheet says 100%.
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Cheveux fins, clairsemés ou affaiblis",
    tone: "foret",
    images: productImages("soin-capillaire", "Soin Capillaire"),
    tags: ["cheveux-fins", "cheveux-clairsemes", "cheveux-affaiblis"],
  },
];
