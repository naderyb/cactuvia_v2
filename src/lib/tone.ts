import type { Tone } from "@/types/product";

// Full class names so Tailwind can see them at build time.
export const toneBg: Record<Tone, string> = {
  violet: "bg-violet",
  cactus: "bg-cactus",
  foret: "bg-foret",
  orange: "bg-orange",
  peche: "bg-peche",
  ivoire: "bg-ivoire",
};

export const toneText: Record<Tone, string> = {
  violet: "text-violet",
  cactus: "text-cactus",
  foret: "text-foret",
  orange: "text-orange",
  peche: "text-peche",
  ivoire: "text-ivoire",
};
