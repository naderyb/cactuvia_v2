"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { buttonClasses } from "@/components/ui/button-styles";
import { Illustration } from "@/components/ui/Illustration";
import { formatDZD } from "@/lib/format";
import { contrastTone, type IllustrationName } from "@/lib/illustrations";
import { toneBg, toneText } from "@/lib/tone";
import type { ProductImage, Tone } from "@/types/product";

export interface ShowcaseItem {
  id: string;
  slug: string;
  name: string;
  rangeName: string;
  suitableFor: string;
  benefits: string[];
  priceDZD: number;
  tone: Tone;
  illustration: IllustrationName;
  image?: ProductImage;
}

const pad = (n: number) => String(n).padStart(2, "0");

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function Showcase({ items }: { items: ShowcaseItem[] }) {
  const reduced = usePrefersReducedMotion();
  return reduced ? (
    <StaticShowcase items={items} />
  ) : (
    <StickyShowcase items={items} />
  );
}

function SlideText({ item }: { item: ShowcaseItem }) {
  return (
    <div className="self-center">
      <p className="text-xs uppercase tracking-[0.18em] text-foret md:text-sm">
        {item.rangeName}
      </p>
      <h2 className="mt-2 text-2xl uppercase tracking-[0.06em] md:mt-3 md:text-title">
        {item.name}
      </h2>
      {item.suitableFor && (
        <p className="mt-2 text-sm text-violet/80 md:mt-3 md:text-base">
          {item.suitableFor}
        </p>
      )}
      <ul className="mt-4 space-y-1.5 text-sm [@media(max-width:767px)_and_(max-height:700px)]:hidden md:mt-6 md:space-y-2 md:text-base">
        {item.benefits.slice(0, 3).map((benefit, i) => (
          <li
            key={benefit}
            className={clsx("flex gap-3", i === 2 && "max-md:hidden")}
          >
            <span
              aria-hidden
              className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-orange md:mt-2.5"
            />
            {benefit}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xl font-medium md:mt-6 md:text-2xl">
        {formatDZD(item.priceDZD)}
      </p>
      <div className="mt-4 flex gap-2 md:mt-6 md:gap-3">
        <Link
          href={`/boutique/${item.slug}`}
          className={buttonClasses({ size: "fluid" })}
        >
          Voir le produit
        </Link>
        <AddToCartButton
          productId={item.id}
          productName={item.name}
          size="fluid"
          compact
        />
      </div>
    </div>
  );
}

function SlideVisual({
  item,
  index,
  live,
}: {
  item: ShowcaseItem;
  index: number;
  live: boolean;
}) {
  const art = contrastTone[item.tone];
  return (
    <>
      {item.image ? (
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-x-0 bottom-0 top-[18%] grid place-items-center md:top-[12%]">
          {/* --slide-p (0..1) is written on the section while scrolling */}
          <div
            className="h-full w-full"
            style={
              live
                ? {
                    transform:
                      "translateY(calc((0.5 - var(--slide-p, 0.5)) * 4rem)) rotate(calc((var(--slide-p, 0.5) - 0.5) * 10deg))",
                  }
                : undefined
            }
          >
            <Illustration
              name={item.illustration}
              tone={art}
              className="mx-auto h-full max-w-[80%]"
            />
          </div>
        </div>
      )}
      <span
        aria-hidden
        className={clsx(
          "absolute left-4 top-3 text-3xl font-light md:left-5 md:top-4 md:text-5xl",
          toneText[art],
        )}
      >
        {pad(index + 1)}
      </span>
    </>
  );
}

function StickyShowcase({ items }: { items: ShowcaseItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = items.length;

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = parseFloat(getComputedStyle(sticky).top) || 0;
      const total = section.offsetHeight - window.innerHeight;
      const rect = section.getBoundingClientRect();
      const progress =
        total > 0 ? Math.min(1, Math.max(0, (offset - rect.top) / total)) : 0;
      const scaled = Math.min(count - 0.001, progress * count);
      section.style.setProperty(
        "--slide-p",
        String(scaled - Math.floor(scaled)),
      );
      setActive(Math.floor(scaled));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const total = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + ((index + 0.5) / count) * total,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Sélection de produits"
      className="relative h-[calc(var(--n)*70dvh)] md:h-[calc(var(--n)*90dvh)]"
      style={{ "--n": count } as CSSProperties}
    >
      <div
        ref={stickyRef}
        className="sticky top-18 flex h-[calc(100dvh-4.5rem)] flex-col lg:top-24 lg:h-[calc(100dvh-6rem)]"
      >
        <div className="container-page grid min-h-0 flex-1 gap-4 py-3 md:grid-cols-2 md:gap-14 md:py-8">
          {/* Panels: the incoming one fades in first, the outgoing one leaves afterwards. */}
          <div className="relative order-1 h-[30dvh] md:order-2 md:h-auto">
            {items.map((item, i) => (
              <div
                key={item.id}
                aria-hidden
                className={clsx(
                  "absolute inset-0 overflow-hidden rounded-card transition-opacity",
                  toneBg[item.tone],
                  i === active
                    ? "z-10 opacity-100 duration-700"
                    : "opacity-0 delay-700 duration-0",
                )}
              >
                <SlideVisual item={item} index={i} live={i === active} />
              </div>
            ))}
          </div>

          <div className="order-2 grid md:order-1">
            {items.map((item, i) => (
              <div
                key={item.id}
                inert={i !== active}
                aria-hidden={i !== active}
                className={clsx(
                  "col-start-1 row-start-1 flex transition-[opacity,transform]",
                  i === active
                    ? "translate-y-0 opacity-100 delay-200 duration-700"
                    : "pointer-events-none translate-y-5 opacity-0 duration-300",
                )}
              >
                <SlideText item={item} />
              </div>
            ))}
          </div>
        </div>

        <nav
          aria-label="Produits mis en avant"
          className="container-page flex items-center justify-between pb-4"
        >
          <span className="text-sm tabular-nums">
            {pad(active + 1)} / {pad(count)}
          </span>
          <ul className="flex">
            {items.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Voir ${item.name}`}
                  aria-current={i === active}
                  className="group grid h-11 w-10 place-items-center"
                >
                  <span
                    className={clsx(
                      "h-0.5 transition-all duration-500 ease-soft",
                      i === active
                        ? "w-8 bg-violet"
                        : "w-5 bg-violet/25 group-hover:bg-violet/60",
                    )}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/** Reduced motion: the same content as a plain list, no sticky scrolling. */
function StaticShowcase({ items }: { items: ShowcaseItem[] }) {
  return (
    <section
      aria-label="Sélection de produits"
      className="container-page space-y-16"
    >
      {items.map((item, i) => (
        <article
          key={item.id}
          className="grid gap-8 md:grid-cols-2 md:items-center md:gap-14"
        >
          <div
            className={clsx(
              "relative aspect-5/4 overflow-hidden rounded-card md:aspect-4/5",
              toneBg[item.tone],
            )}
          >
            <SlideVisual item={item} index={i} live={false} />
          </div>
          <SlideText item={item} />
        </article>
      ))}
    </section>
  );
}
