import type { Range } from "@/types/product";

export const ranges: Range[] = [
  {
    id: "visage",
    slug: "visage",
    name: "Gamme Visage",
    tone: { bg: "violet", fg: "cactus" },
    intro: [
      "Cactuvia propose une gamme de soins visage anti-âge et revitalisante, développée autour de deux ingrédients emblématiques de notre terroir : le gel de cactus et l'huile de pépins de figue de Barbarie, reconnus pour leurs propriétés hydratantes, antioxydantes, apaisantes et régénérantes.",
      "Fidèle à la philosophie de la marque, cette gamme se distingue par des formulations pures, simples et respectueuses de la peau. Nous privilégions des ingrédients naturels soigneusement sélectionnés et évitons les substances controversées afin d'offrir des soins sûrs, efficaces et adaptés à un usage quotidien. Notre objectif n'est pas de masquer la beauté naturelle de la peau, mais de l'aider à retrouver son équilibre, son éclat, son hydratation et sa luminosité.",
    ],
  },
  {
    id: "cheveux",
    slug: "cheveux",
    name: "Gamme Cheveux",
    tone: { bg: "foret", fg: "cactus" },
    intro: [
      "La gamme capillaire Cactuvia a été conçue pour permettre à chacun de retrouver des cheveux forts, brillants et en pleine santé, comme ceux de notre enfance. Inspirée des rituels capillaires berbères et enrichie par les connaissances scientifiques actuelles, elle met à l'honneur des plantes emblématiques de la Kabylie telles que le cactus, le romarin et l'ortie, reconnues depuis des générations pour leurs nombreux bienfaits sur les cheveux et le cuir chevelu.",
      "Grâce à cette routine complète, Cactuvia accompagne les personnes souhaitant retrouver des cheveux naturellement forts, brillants et en bonne santé, tout en faisant revivre les rituels capillaires berbères transmis de génération en génération et en valorisant les plantes emblématiques de la Kabylie.",
    ],
  },
  {
    id: "corps",
    slug: "corps",
    name: "Gamme Corps",
    tone: { bg: "peche", fg: "violet" },
    intro: [
      "À travers l'ensemble de ses produits, Cactuvia poursuit la même ambition : offrir des soins inspirés des rituels de beauté berbères, élaborés à partir de plantes emblématiques de la Kabylie et développés selon une approche scientifique afin de proposer des cosmétiques purs, sains, simples et respectueux de la santé et de l'environnement.",
      "En complément de ses gammes visage et cheveux, Cactuvia propose une sélection de soins formulés selon la même philosophie : des compositions simples, naturelles, efficaces et respectueuses de la santé.",
    ],
  },
  {
    id: "savons",
    slug: "savons",
    name: "Gamme Savons",
    tone: { bg: "cactus", fg: "foret" },
    intro: [
      "Nous proposons une sélection de savons naturels formulés à partir d'ingrédients végétaux soigneusement sélectionnés. Doux et respectueux de la peau, ils associent les bienfaits des plantes emblématiques de notre terroir à des formules simples et efficaces pour nettoyer, purifier et prendre soin de la peau au quotidien.",
    ],
  },
];
