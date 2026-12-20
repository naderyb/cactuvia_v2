import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd } from "@/lib/structured-data";
import { rangeVisuals } from "@/components/home/range-visuals";
import { Showcase, type ShowcaseItem } from "@/components/home/Showcase";
import { ProductCard } from "@/components/product/ProductCard";
import { buttonClasses } from "@/components/ui/button-styles";
import { Illustration } from "@/components/ui/Illustration";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_GRID, SHOWCASE } from "@/data/mock/featured";
import { productRepository } from "@/lib/data";
import { toneBg, toneText } from "@/lib/tone";

export default async function Home() {
  const [ranges, showcaseProducts, gridProducts] = await Promise.all([
    productRepository.ranges(),
    productRepository.bySlugs(SHOWCASE.map((s) => s.slug)),
    productRepository.bySlugs(HOME_GRID),
  ]);
  const rangeName = new Map(ranges.map((r) => [r.id, r.name]));

  const showcaseItems: ShowcaseItem[] = SHOWCASE.flatMap(
    ({ slug, illustration }) => {
      const p = showcaseProducts.find((x) => x.slug === slug);
      if (!p) return [];
      return [
        {
          id: p.id,
          slug: p.slug,
          name: p.name,
          rangeName: rangeName.get(p.range) ?? "",
          suitableFor: p.suitableFor,
          benefits: p.benefits,
          priceDZD: p.price.amountDZD,
          tone: p.tone,
          illustration,
          image: p.images[0],
        },
      ];
    },
  );

  return (
    <>
      <JsonLd data={organizationLd()} />
      {/* Hero */}
      <section className="container-page grid items-center gap-10 pb-12 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pb-20 md:pt-16">
        <div>
          <h1 className="text-[clamp(2.25rem,1.1rem+3.4vw,4.25rem)] font-light uppercase leading-[1.08] tracking-wider">
            <span className="block animate-rise">
              Inspirée de nos traditions,
            </span>
            <span className="block animate-rise text-foret [animation-delay:150ms]">
              issue de la nature
            </span>
          </h1>
          <div className="mt-10 animate-rise [animation-delay:350ms]">
            <Link href="/boutique" className={buttonClasses()}>
              Découvrir la boutique
            </Link>
          </div>
        </div>

        <div className="relative aspect-5/4 animate-rise overflow-hidden rounded-card bg-violet [animation-delay:200ms] md:aspect-4/5">
          <Image
            src="/brand/border-cactus.png"
            alt=""
            width={1600}
            height={89}
            priority
            className="absolute left-6 top-6 w-[calc(100%-3rem)] opacity-70"
          />
          <Illustration
            name="figue"
            tone="cactus"
            className="hero-float absolute bottom-[-6%] left-1/2 h-[88%] -translate-x-1/2"
          />
        </div>
      </section>

      <Image
        src="/brand/border-violet.png"
        alt=""
        width={1600}
        height={89}
        aria-hidden
        className="mx-auto h-auto w-[min(100%-2.5rem,64rem)] opacity-90"
      />

      {/* Ranges */}
      <section aria-labelledby="gammes" className="container-page mt-16">
        <h2 id="gammes" className="sr-only">
          Gammes
        </h2>
        <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {ranges.map((range, i) => {
            const v = rangeVisuals[range.id];
            return (
              <li key={range.id}>
                <Reveal delay={i * 80} className="h-full">
                  <Link
                    href={`/boutique?gamme=${range.slug}`}
                    className={clsx(
                      "group relative flex aspect-3/4 flex-col justify-between overflow-hidden rounded-card p-5 md:p-6",
                      toneBg[v.bg],
                      toneText[v.text],
                    )}
                  >
                    <Illustration
                      name={v.illustration}
                      tone={v.art}
                      className="absolute -bottom-4 -right-4 h-[68%] transition-transform duration-1000 ease-soft group-hover:-translate-y-2 group-hover:rotate-2 group-hover:scale-105"
                    />
                    <h3 className="relative text-lg uppercase tracking-[0.14em] md:text-xl">
                      {range.name}
                    </h3>
                    <span className="link-underline relative self-start text-xs uppercase tracking-[0.16em] md:text-sm">
                      Voir les produits
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Scroll-driven product showcase */}
      <div className="mt-24">
        <Showcase items={showcaseItems} />
      </div>

      {/* Product grid */}
      <section aria-labelledby="produits" className="container-page mt-24">
        <h2 id="produits" className="text-title uppercase tracking-[0.12em]">
          Nos produits
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {gridProducts.map((product, i) => (
            <li key={product.id}>
              <Reveal delay={(i % 4) * 80} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <Link
            href="/boutique"
            className={buttonClasses({ variant: "secondary" })}
          >
            Voir tous les produits
          </Link>
        </div>
      </section>

      {/* Brand statement (portfolio text) */}
      <section className="mt-28 bg-cactus text-violet">
        <Image
          src="/brand/border-violet.png"
          alt=""
          width={1600}
          height={89}
          aria-hidden
          className="mx-auto h-auto w-[min(100%-2.5rem,56rem)] pt-12"
        />
        <div className="container-page py-16 text-center md:py-24">
          <p className="mx-auto max-w-3xl text-title leading-snug">
            <span className="font-script">Revenir à l&apos;essentiel</span> est la
            devise de notre marque.
            <br />
            Le retour à l&apos;origine, adopter la pureté de la nature.
          </p>
        </div>
      </section>
    </>
  );
}
