import type { ProductRecord } from "@/types/product";
import {
  ALLERGY,
  CLOSE_CONTAINER,
  EXTERNAL_USE_BODY,
  EYE_CONTACT,
  KEEP_OUT_OF_REACH,
  NO_ENDOCRINE_DISRUPTORS,
  PREGNANCY_ANY,
  PREGNANCY_T2,
  SKIN_TEST_24H,
  STORAGE,
  natural,
} from "./shared";
import { productImages } from "./images";

const CLOSE_POT = "Bien fermer le pot après utilisation";

const BODY_PRECAUTIONS = [
  CLOSE_POT,
  EYE_CONTACT,
  EXTERNAL_USE_BODY,
  KEEP_OUT_OF_REACH,
  ALLERGY,
  SKIN_TEST_24H,
];

// Printed identically on both toothpaste sheets.
// FLAG: "cuir chevelu" (scalp) is a copy error on an oral product.
const TOOTHPASTE_PRECAUTIONS = [
  CLOSE_CONTAINER,
  EYE_CONTACT,
  "Usage bucco-dentaire uniquement, à ne pas avaler",
  KEEP_OUT_OF_REACH,
  "Ne pas appliquer sur un cuir chevelu irrité ou lésé.",
  SKIN_TEST_24H,
];

const TOOTHPASTE_BENEFITS = [
  "Nettoie efficacement les dents et purifie la cavité buccale",
  "Aide à réduire la plaque dentaire et à limiter la formation du tartre",
  "Contribue à préserver des gencives saines et à apaiser les sensibilités",
  "Favorise une hygiène bucco-dentaire optimale au quotidien",
  "Rafraîchit durablement l'haleine et procure propreté et fraîcheur",
];

const SIWAK = {
  name: "Poudre de siwak",
  benefit:
    "Traditionnellement utilisée pour l'hygiène bucco-dentaire, elle aide à nettoyer les dents, à réduire la plaque dentaire, à préserver la santé des gencives et à rafraîchir l'haleine.",
};

const PEPPERMINT = {
  name: "Huile essentielle de menthe poivrée",
  benefit:
    "Procure une sensation de fraîcheur intense, aide à purifier la cavité buccale et contribue à rafraîchir durablement l'haleine.",
};

const ROSE_WATER_BENEFIT =
  "Reconnue pour ses propriétés apaisantes, tonifiantes et rafraîchissantes, elle aide à nettoyer la peau en douceur, à raviver l'éclat du teint et à procurer une agréable sensation de fraîcheur. Elle contribue également à préserver le confort des peaux sensibles.";

export const corpsProducts: ProductRecord[] = [
  {
    id: "creme-solaire",
    slug: "creme-solaire",
    name: "Crème Solaire",
    range: "corps",
    description:
      "L'Écran Solaire SPF 50+ Cactuvia est un soin de protection solaire à très haute protection conçu pour protéger la peau contre les rayons UVA et UVB. Sa formule aide à prévenir les effets néfastes de l'exposition solaire tout en contribuant à maintenir l'hydratation et le confort de la peau.",
    // FLAG: "MÉTHXYNAMMAT" looks garbled; "DIOXYDE DE TITANIUM" kept as printed.
    ingredients: [
      "HYDROLAT DE ROSE",
      "HYDROLAT DE LAVANDE",
      "OXYDE DE ZINC",
      "DIOXYDE DE TITANIUM",
      "MÉTHXYNAMMAT",
      "HUILE D'AVOCAT",
      "HUILE DE CAROTTE",
      "HUILE DE SÉSAME",
      "HUILE ESSENTIELLE DE LAVANDE VRAIE",
    ],
    activeIngredients: [
      {
        name: "Oxyde de zinc",
        benefit:
          "Filtre minéral qui offre une protection à large spectre contre les rayons UVA et UVB. Il aide à prévenir les coups de soleil et à protéger la peau des dommages liés à l'exposition solaire.",
      },
      {
        name: "Huile de carotte",
        benefit:
          "Riche en bêta-carotène et en antioxydants, elle aide à protéger la peau du stress oxydatif tout en favorisant un teint éclatant. Elle contribue à nourrir, assouplir et revitaliser la peau.",
      },
      {
        name: "Huile essentielle de lavande",
        benefit:
          "Apaisante et purifiante, elle aide à calmer les inconforts cutanés et à préserver l'équilibre de la peau. Elle procure également une agréable sensation de fraîcheur et de bien-être.",
      },
    ],
    benefits: [
      "Offre une haute protection contre les rayons UVA et UVB (SPF 50+)",
      "Prévient les coups de soleil et les taches pigmentaires",
      "Contribue à protéger la peau contre le vieillissement cutané lié au soleil",
      "Hydrate et aide à maintenir le confort de la peau",
      "Laisse un fini léger et non gras, idéal pour un usage quotidien",
    ],
    application:
      "Appliquer quotidiennement sur une peau propre et bien hydratée. Renouveler l'application toutes les 2 heures ainsi qu'après chaque baignade afin d'assurer une protection optimale.",
    precautions: BODY_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient à tous les types de peau, y compris les peaux sensibles. Recommandée pour les adultes et les enfants de plus de 3 ans nécessitant une très haute protection solaire lors d'une exposition au soleil. Adaptée aux personnes pratiquant des activités de plein air ou exposées régulièrement aux rayons UV.",
    // FLAG: size is 50 g here, "50 ml" on the packaging shown in the graphic charter.
    specs: {
      category: "Crème",
      texture: "Émulsion",
      color: "Blanche",
      scent: "Lavande",
      ph: "6,5",
      size: "50 g",
    },
    badges: [natural(85), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "violet",
    images: productImages("creme-solaire", "Crème Solaire"),
    tags: ["solaire", "tous-types-de-peaux"],
  },
  {
    id: "lotion-nettoyante",
    slug: "lotion-nettoyante",
    name: "Lotion Nettoyante",
    range: "corps",
    description:
      "Lotion nettoyante formulée à base de gel de cactus et d'eau de rose, conçue pour nettoyer délicatement la peau, éliminer les impuretés et les traces de maquillage tout en respectant son équilibre naturel. Sa formule hydrate, apaise et rafraîchit la peau pour un teint propre, doux et éclatant.",
    // FLAG: the description and actives name cactus gel, which is not in this list.
    ingredients: [
      "EAU DÉMINÉRALISÉE",
      "EAU DE ROSE DE DAMAS",
      "GLYCÉRINE VÉGÉTALE",
      "HUILE ESSENTIELLE DE GÉRANIUM ROSA",
      "VITAMINE E",
      "BÉTAINE",
    ],
    activeIngredients: [
      { name: "Eau de rose de Damas", benefit: ROSE_WATER_BENEFIT },
      {
        name: "Gel de cactus",
        benefit:
          "Riche en composés hydratants et antioxydants, il aide à maintenir l'hydratation de la peau, apaise les sensations d'inconfort et laisse la peau douce, souple et revitalisée.",
      },
      {
        name: "Huile essentielle de Géranium",
        benefit:
          "Reconnue pour ses propriétés purifiantes, équilibrantes et tonifiantes, elle contribue à purifier la peau, à réguler l'excès de sébum et à favoriser un teint frais et lumineux. Elle apporte également une délicate fragrance naturelle.",
      },
    ],
    benefits: [
      "Nettoie délicatement la peau et élimine impuretés et maquillage",
      "Purifie, hydrate et apaise la peau, même la plus sensible",
      "Tonifie, rafraîchit et aide à raviver l'éclat naturel du teint",
      "Laisse la peau douce, souple et confortable, sans effet de tiraillement",
      "Prépare la peau à recevoir les soins suivants",
    ],
    application:
      "Appliquez matin et/ou soir sur le visage et le cou à l'aide d'un coton ou directement avec les mains propres. Passez délicatement sur la peau pour éliminer les impuretés, l'excès de sébum et les résidus de maquillage. Ne pas rincer, sauf si souhaité.",
    precautions: [
      KEEP_OUT_OF_REACH,
      EYE_CONTACT,
      EXTERNAL_USE_BODY,
      CLOSE_CONTAINER,
      ALLERGY,
      SKIN_TEST_24H,
    ],
    storage: STORAGE,
    recommendedUse:
      "Elle convient à tous les types de peau, notamment aux peaux normales, mixtes, grasses, sensibles et déshydratées, ainsi qu'aux personnes souhaitant éliminer les impuretés, l'excès de sébum et les résidus de maquillage tout en apportant fraîcheur, hydratation et éclat au teint. Cette lotion nettoyante est conseillée aux personnes recherchant un nettoyage doux et quotidien du visage tout en préservant l'équilibre naturel de la peau.",
    specs: {
      category: "Lotion",
      texture: "Liquide",
      color: "Transparente",
      scent: "Géranium rosat",
      ph: "5,5",
      size: "150 ml",
    },
    badges: [natural(95), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux / peaux sensibles",
    tone: "peche",
    images: productImages("lotion-nettoyante", "Lotion Nettoyante"),
    tags: ["nettoyant", "peaux-sensibles", "tous-types-de-peaux"],
  },
  {
    id: "masque-eclaircissant",
    slug: "masque-eclaircissant",
    name: "Masque Éclaircissant",
    range: "corps",
    // FLAG: the description stops after "lui redonne l'éclat".
    description:
      "Soin éclaircissant à la poudre de Nila cible les taches pigmentaires, aide à éclaircir le visage et à unifier le teint. Grâce à sa synergie d'ingrédients actifs, ce soin lisse, adoucit la peau, lui redonne l'éclat",
    ingredients: [
      "EAU DÉMINÉRALISÉE",
      "EAU DE ROSE",
      "POUDRE DE NILA",
      "ARGILE BLANCHE",
      "GLYCÉRINE VÉGÉTALE",
      "GEL DE CACTUS",
      "KATHON CG",
      "HUILE D'ARGAN",
    ],
    // FLAG: a paragraph copied from the rose-water sheet sits among these actives
    // on the page; it is kept out of the display and logged in sourceNotes.
    activeIngredients: [
      {
        name: "Poudre de Nila",
        benefit:
          "Contribue à illuminer le teint, à améliorer l'apparence de la peau et à lui redonner éclat et douceur.",
      },
      {
        name: "Gel de Cactus",
        benefit:
          "Aide à hydrater, apaiser et revitaliser la peau tout en améliorant son confort et sa souplesse.",
      },
      {
        name: "Eau de rose de Damas",
        benefit:
          "Aide à raviver l'éclat naturel de la peau et à illuminer le teint.",
      },
    ],
    benefits: [
      "Atténue l'apparence des zones ternes et des irrégularités du teint.",
      "Apporte douceur, confort et hydratation à la peau.",
      "Laisse la peau plus lumineuse, plus fraîche et visiblement revitalisée.",
      "Offre un teint plus uniforme et éclatant.",
    ],
    application:
      "Appliquer le masque sur une peau propre et sèche en couche uniforme sur le visage et/ou le corps, en évitant soigneusement le contour des yeux. Laisser agir pendant 12 à 15 minutes, puis rincer abondamment à l'eau tiède. Utiliser une à deux fois par semaine.",
    precautions: [
      KEEP_OUT_OF_REACH,
      EYE_CONTACT,
      EXTERNAL_USE_BODY,
      CLOSE_CONTAINER,
      ALLERGY,
      SKIN_TEST_24H,
    ],
    storage: STORAGE,
    recommendedUse:
      "Ce masque est conseillé aux personnes ayant le teint terne, irrégulier ou en manque d'éclat. Il convient à tous les types de peau, notamment aux peaux normales, sèches, mixtes, grasses et matures, recherchant un soin hydratant, revitalisant et anti-âge pour retrouver une peau plus douce et un teint plus uniforme et lumineux.",
    specs: {
      category: "Masque",
      texture: "Crème",
      color: "Bleu",
      scent: "Nila",
      ph: "6,5",
      size: "50 g",
    },
    badges: [natural(95), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "violet",
    images: productImages("masque-eclaircissant", "Masque Éclaircissant"),
    tags: ["teint-terne", "taches-pigmentaires", "tous-types-de-peaux"],
  },
  {
    id: "hydrolat",
    slug: "hydrolat",
    name: "Hydrolat",
    range: "corps",
    description:
      "L'Eau de Rose de Damas est une lotion tonique naturelle obtenue par distillation des pétales de Rosa damascena. Elle rafraîchit, hydrate et apaise la peau, aide à resserrer les pores et à rééquilibrer le pH naturel.",
    // FLAG: "(SELON LA FORMULE FINALE)" reads like an unfinished placeholder.
    ingredients: [
      "ROSA DAMASCENA FLOWER WATER",
      "PRÉSERVATIVES (SELON LA FORMULE FINALE)",
    ],
    activeIngredients: [
      { name: "Eau de rose de Damas", benefit: ROSE_WATER_BENEFIT },
    ],
    benefits: [
      "Tonifie et rafraîchit la peau.",
      "Hydrate et apaise la peau.",
      "Élimine les dernières impuretés après le nettoyage.",
      "Ravive l'éclat naturel du teint.",
      "Procure une sensation immédiate de fraîcheur.",
    ],
    application:
      "Appliquer matin et soir sur une peau propre à l'aide d'un coton ou en vaporisation directe sur le visage. Laisser pénétrer naturellement avant l'application du sérum ou de la crème.",
    precautions: BODY_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient à tous les types de peau, notamment aux peaux normales, sèches, mixtes, grasses, sensibles, déshydratées et ternes. Particulièrement recommandée aux personnes recherchant une lotion tonique naturelle pour hydrater, apaiser, rafraîchir la peau, raviver l'éclat du teint et compléter le nettoyage quotidien tout en respectant l'équilibre cutané.",
    specs: {
      category: "Lotion",
      texture: "Liquide",
      color: "Transparente",
      scent: "Florale",
      ph: "5,5",
      size: "100 ml",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Peaux normales / sèches, déshydratées & matures",
    tone: "peche",
    images: productImages("hydrolat", "Hydrolat"),
    tags: ["tonique", "peaux-normales", "peaux-seches", "peaux-matures"],
  },
  {
    id: "baume-reparateur-mains-et-pieds",
    slug: "baume-reparateur-mains-et-pieds",
    name: "Baume Réparateur Mains et Pieds",
    range: "corps",
    description:
      "Baume naturel réparateur, nourrit, hydrate et protège les mains et les pieds secs ou fragilisés. Enrichie en beurres et huiles végétales qui restaure la barrière cutanée. Utilisé quotidiennement, il laisse la peau douce, souple en aidant à prévenir la sécheresse, les gerçures et les crevasses.",
    // FLAG: sunflower oil is an active ingredient here but absent from this list;
    // the scent is "Miel" while the only essential oil listed is mint.
    ingredients: [
      "BEURRE DE KARITÉ",
      "CIRE D'ABEILLE",
      "HUILE D'AMANDE DOUCE",
      "HUILE DE COCO",
      "VITAMINE E",
      "HUILE ESSENTIELLE DE MENTHE",
    ],
    activeIngredients: [
      {
        name: "Cire d'abeille",
        benefit:
          "Forme un film protecteur à la surface de la peau, aide à limiter la déshydratation, protège des agressions extérieures et contribue à maintenir la souplesse de la peau.",
      },
      {
        name: "Beurre de karité",
        benefit:
          "Riche en acides gras et en composés nourrissants, il nourrit intensément, assouplit la peau, aide à réparer les zones sèches et procure un confort durable.",
      },
      {
        name: "Huile de tournesol",
        benefit:
          "Riche en vitamine E et en acides gras essentiels, elle nourrit, adoucit et aide à préserver la barrière cutanée. Elle contribue à maintenir la peau souple, douce et protégée du dessèchement.",
      },
    ],
    benefits: [
      "Hydrate et nourrit intensément la peau même la plus sèche",
      "Répare les zones rugueuses, les gerçures et les crevasses superficielles",
      "Restaure la barrière cutanée et protège la peau des agressions",
      "Prévient le dessèchement et apporte confort à la peau",
      "Apaise les sensations d'inconfort et de tiraillement",
    ],
    application:
      "Masser une petite quantité de baume sur une peau propre et sèche, délicatement des mains et/ou pieds en insistant sur les zones sèches, rugueuses, les talons, les gerçures et les crevasses jusqu'à absorption complète.",
    precautions: BODY_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient en particulier aux peaux sèches à très sèches, rugueuses, gercées ou fragilisées. Idéal pour les mains et les pieds exposés au froid, aux lavages fréquents, aux produits ménagers ou à toute autre agression extérieure, ainsi que pour les talons, coudes et autres zones épaissies nécessitant une réparation et une nutrition intensives.",
    specs: {
      category: "Baume",
      texture: "Baume",
      color: "Jaune clair",
      scent: "Miel",
      ph: "7,0",
      size: "50 g",
    },
    badges: [natural(98), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "Tous types de peaux",
    tone: "orange",
    images: productImages(
      "baume-reparateur-mains-et-pieds",
      "Baume Réparateur Mains et Pieds",
    ),
    tags: ["mains", "pieds", "peaux-seches"],
  },
  {
    id: "deodorant-solide",
    slug: "deodorant-solide",
    name: "Déodorant Solide",
    range: "corps",
    description:
      "Déodorant naturel formulé à partir d'ingrédients d'origine naturelle, conçu pour neutraliser les mauvaises odeurs tout en respectant l'équilibre naturel de la peau. Il aide à absorber l'humidité, procure une sensation de fraîcheur durable et laisse les aisselles douces et confortables.",
    ingredients: [
      "HUILE DE COCO",
      "BEURRE DE KARITÉ",
      "CIRE D'ABEILLE",
      "HUILE D'AMANDE DOUCE",
      "POUDRE D'ARGILE BLANCHE",
      "OXYDE DE ZINC",
      "VITAMINE E",
      "FRAGRANCE",
    ],
    activeIngredients: [
      {
        name: "Poudre d'argile blanche",
        benefit:
          "Reconnue pour ses propriétés absorbantes et adoucissantes, elle aide à absorber l'excès d'humidité, à purifier la peau et à préserver le confort des aisselles.",
      },
      {
        name: "Oxyde de zinc",
        benefit:
          "Contribue à neutraliser les mauvaises odeurs, protège la peau des irritations liées aux frottements et aide à maintenir les aisselles fraîches et confortables.",
      },
      {
        name: "Huile d'amande douce",
        benefit:
          "Nourrit, adoucit et assouplit la peau. Riche en acides gras essentiels, elle aide à prévenir le dessèchement, apaise les peaux sensibles et laisse les aisselles douces et hydratées.",
      },
    ],
    benefits: [
      "Neutralise efficacement les mauvaises odeurs au long de la journée.",
      "Absorbe l'excès d'humidité grâce à l'argile blanche et à l'oxyde de zinc.",
      "Respecte le processus de transpiration et n'obstrue pas les pores",
      "Apaise, nourrit et laisse la peau douce et fraîche.",
      "Prévient les sensations d'inconfort après le rasage ou l'épilation.",
    ],
    application:
      "Appliquer directement le stick sur des aisselles propres et sèches en effectuant 2 à 3 passages sous chaque aisselle afin de déposer une fine couche de produit.",
    precautions: BODY_PRECAUTIONS,
    storage: STORAGE,
    // FLAG: the text starts "Aux personnes recherchant…" (a leading phrase seems missing).
    recommendedUse:
      "Aux personnes recherchant une protection efficace contre les mauvaises odeurs tout en respectant le processus naturel de transpiration. Il convient à tous les types de peau, notamment aux peaux normales, sensibles et délicates, ainsi qu'aux personnes souhaitant utiliser un déodorant d'origine naturelle offrant confort, douceur et fraîcheur au quotidien.",
    // FLAG: on the sheet the values for size, pH and scent are out of the usual
    // row order; mapped here by meaning. Category is "Baume" for a deodorant stick.
    specs: {
      category: "Baume",
      texture: "Émulsion",
      color: "Blanche",
      scent: "Menthe Vanille Concombre",
      ph: "6,0",
      size: "50 g",
    },
    badges: [natural(98), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_ANY],
    suitableFor: "Tous types de peaux",
    tone: "peche",
    images: productImages("deodorant-solide", "Déodorant Solide"),
    tags: ["deodorant", "tous-types-de-peaux"],
  },
  {
    id: "dentifrice-en-poudre",
    slug: "dentifrice-en-poudre",
    name: "Dentifrice en Poudre",
    range: "corps",
    description:
      "Dentifrice en poudre d'origine naturelle conçu pour nettoyer efficacement les dents tout en respectant l'équilibre de la cavité buccale. Il aide à rafraîchir durablement l'haleine, à préserver le confort des gencives et constitue une alternative écologique grâce à son format anhydre.",
    // FLAG: "BICARBONATE DE CALCIUM" is kept as printed (possibly carbonate or bicarbonate of sodium).
    ingredients: [
      "POUDRE DE SIWAK",
      "POUDRE DE CURCUMA",
      "POUDRE D'ARGILE BLANCHE",
      "SEL DE MER",
      "BICARBONATE DE CALCIUM",
      "HUILE ESSENTIELLE DE MENTHE POIVRÉE",
      "HUILE ESSENTIELLE DE GIROFLE",
    ],
    activeIngredients: [
      SIWAK,
      {
        name: "Poudre de curcuma",
        benefit:
          "Reconnue pour ses propriétés antioxydantes et purifiantes, elle contribue à maintenir une bonne hygiène buccale, à apaiser les gencives sensibles et à favoriser l'éclat naturel des dents.",
      },
      PEPPERMINT,
    ],
    benefits: TOOTHPASTE_BENEFITS,
    application:
      "Humidifier la brosse à dents, puis la tremper légèrement dans la poudre ou déposer une quantité de dentifrice en poudre sur les poils de la brosse à l'aide d'une spatule propre. Brosser les dents et les gencives délicatement pendant 2 à 3 minutes, puis rincer abondamment la bouche à l'eau.",
    precautions: TOOTHPASTE_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient à tous les utilisateurs. Particulièrement recommandé aux personnes recherchant une solution naturelle pour leur hygiène bucco-dentaire quotidienne, notamment celles ayant des gencives sensibles, une tendance à l'accumulation de plaque dentaire ou de tartre, une haleine persistante, ou souhaitant maintenir des dents propres, des gencives saines et une haleine fraîche au quotidien.",
    // FLAG: category is "Savon" on the sheet.
    specs: {
      category: "Savon",
      texture: "Granuleuse",
      color: "Jaune",
      scent: "Siwak et menthe",
      ph: "7,0",
      size: "30 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "",
    tone: "orange",
    images: productImages("dentifrice-en-poudre", "Dentifrice en Poudre"),
    tags: ["dentifrice", "hygiene-bucco-dentaire"],
  },
  {
    id: "dentifrice-solide",
    slug: "dentifrice-solide",
    name: "Dentifrice Solide",
    range: "corps",
    description:
      "Dentifrice solide formulé à base de gel de cactus et d'ingrédients naturels, nettoie efficacement les dents tout en respectant l'équilibre de la cavité buccale. Il aide à rafraîchir durablement l'haleine et à préserver le confort des gencives, excellente alternative écologique aux dentifrices classiques.",
    ingredients: [
      "EAU DÉMINÉRALISÉE",
      "HUILE DE COCO",
      "SODIUM COCOYL ISETHIONATE (SCI)",
      "BETAINE",
      "GEL DE CACTUS",
      "POUDRE DE SIWAK",
      "POUDRE D'ARGILE BLANCHE",
      "BICARBONATE DE CALCIUM",
      "POUDRE DE CURCUMA",
      "HUILE ESSENTIELLE DE MENTHE POIVRÉE",
      "HUILE ESSENTIELLE DE GIROFLE",
    ],
    activeIngredients: [
      {
        name: "Gel de cactus",
        benefit:
          "Reconnu pour ses propriétés hydratantes et apaisantes, il contribue à préserver le confort des gencives, à maintenir une bonne hydratation de la muqueuse.",
      },
      PEPPERMINT,
      SIWAK,
    ],
    benefits: TOOTHPASTE_BENEFITS,
    application:
      "Humidifier légèrement la brosse à dents, puis la frotter directement sur le dentifrice solide pendant quelques secondes afin de prélever une quantité suffisante de produit. Brosser les dents et les gencives délicatement pendant 2 à 3 minutes, puis rincer abondamment la bouche à l'eau.",
    precautions: TOOTHPASTE_PRECAUTIONS,
    storage: STORAGE,
    recommendedUse:
      "Convient à tous les utilisateurs. Particulièrement recommandé aux personnes recherchant un dentifrice solide naturel pour une hygiène bucco-dentaire quotidienne, notamment en cas de gencives sensibles, de plaque dentaire ou de tartre. Il offre une alternative écologique et pratique aux dentifrices classiques.",
    // FLAG: category is "Savon" on the sheet.
    specs: {
      category: "Savon",
      texture: "Émulsion",
      color: "Jaune",
      scent: "Siwak et menthe",
      ph: "7,0",
      size: "20 g",
    },
    badges: [natural(100), NO_ENDOCRINE_DISRUPTORS, PREGNANCY_T2],
    suitableFor: "",
    tone: "cactus",
    images: productImages("dentifrice-solide", "Dentifrice Solide"),
    tags: ["dentifrice", "hygiene-bucco-dentaire"],
  },
];
