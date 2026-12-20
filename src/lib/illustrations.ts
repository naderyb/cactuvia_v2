import type { RangeId, Tone } from "@/types/product";

export type IllustrationName = "figue" | "ortie" | "cactus";

// width / height of each source PNG
export const illustrationRatio: Record<IllustrationName, string> = {
  figue: "1323 / 1501",
  ortie: "926 / 1501",
  cactus: "1 / 1",
};

/** Default illustration for a product with no photo yet. */
export const rangeIllustration: Record<RangeId, IllustrationName> = {
  visage: "figue",
  cheveux: "ortie",
  corps: "cactus",
  savons: "figue",
};

/** Palette colour that reads well on top of each background tone. */
export const contrastTone: Record<Tone, Tone> = {
  violet: "cactus",
  cactus: "foret",
  foret: "cactus",
  orange: "violet",
  peche: "violet",
  ivoire: "violet",
};
