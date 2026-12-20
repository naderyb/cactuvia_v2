import clsx from "clsx";
import type { CSSProperties } from "react";
import { illustrationRatio, type IllustrationName } from "@/lib/illustrations";
import { toneBg } from "@/lib/tone";
import type { Tone } from "@/types/product";

/** Brand illustration painted in any palette colour (see .illustration in globals.css). */
export function Illustration({
  name,
  tone,
  className,
}: {
  name: IllustrationName;
  tone: Tone;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={clsx("illustration", toneBg[tone], className)}
      style={
        {
          aspectRatio: illustrationRatio[name],
          "--illustration": `url("/brand/illustrations/${name}.png")`,
        } as CSSProperties
      }
    />
  );
}
