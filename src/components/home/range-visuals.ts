import type { IllustrationName } from "@/lib/illustrations";
import type { RangeId, Tone } from "@/types/product";

// Charter colour pairings: violet + cactus (face), forest + cactus (hair).
export const rangeVisuals: Record<
  RangeId,
  { bg: Tone; text: Tone; art: Tone; illustration: IllustrationName }
> = {
  visage: {
    bg: "violet",
    text: "ivoire",
    art: "cactus",
    illustration: "figue",
  },
  cheveux: {
    bg: "foret",
    text: "ivoire",
    art: "cactus",
    illustration: "ortie",
  },
  corps: { bg: "peche", text: "violet", art: "violet", illustration: "cactus" },
  savons: { bg: "cactus", text: "violet", art: "foret", illustration: "figue" },
};
