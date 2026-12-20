"use client";

import clsx from "clsx";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { Illustration } from "@/components/ui/Illustration";
import { contrastTone, rangeIllustration } from "@/lib/illustrations";
import { toneBg } from "@/lib/tone";
import type { Product } from "@/types/product";

const TILT_DEG = 5;

export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const tiltRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const { images } = product;
  const current = images[index];

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      !window.matchMedia(
        "(hover: hover) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    const el = tiltRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (clientX - r.left) / r.width - 0.5;
      const y = (clientY - r.top) / r.height - 0.5;
      el.style.transition = "transform 80ms linear";
      el.style.transform = `perspective(1100px) rotateY(${x * TILT_DEG}deg) rotateX(${-y * TILT_DEG}deg)`;
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    const el = tiltRef.current;
    if (!el) return;
    el.style.transition = "transform 700ms var(--ease-soft)";
    el.style.transform = "";
  };

  return (
    <div>
      <div
        className={clsx(
          "relative aspect-4/5 overflow-hidden rounded-card",
          toneBg[product.tone],
        )}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div ref={tiltRef} className="absolute inset-0 will-change-transform">
          {current ? (
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <Illustration
              name={rangeIllustration[product.range]}
              tone={contrastTone[product.tone]}
              className="absolute bottom-[-6%] left-1/2 h-[86%] -translate-x-1/2"
            />
          )}
        </div>
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Photos du produit">
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Photo ${i + 1} sur ${images.length}`}
                aria-pressed={i === index}
                className={clsx(
                  "relative block h-20 w-16 overflow-hidden rounded transition-opacity duration-300",
                  i === index
                    ? "ring-2 ring-violet ring-offset-2 ring-offset-ivoire"
                    : "opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
