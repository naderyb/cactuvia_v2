import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { productRepository } from "@/lib/data";
import { formatDZD } from "@/lib/format";
import { productLd } from "@/lib/structured-data";
import type { ProductSpecs } from "@/types/product";

type Props = { params: Promise<{ slug: string }> };

const SPEC_ROWS: [keyof ProductSpecs, string][] = [
  ["category", "Catégorie"],
  ["texture", "Texture"],
  ["color", "Couleur"],
  ["scent", "Parfum"],
  ["ph", "pH"],
  ["size", "Contenance"],
];

export async function generateStaticParams() {
  const all = await productRepository.list({ sort: "default" });
  return all.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await productRepository.bySlug(slug);
  if (!product) return {};
  const description = product.description.slice(0, 160) || undefined;
  const url = `/boutique/${product.slug}`;
  const image = product.images[0];
  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description,
      url,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
  };
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-orange"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Text({ children }: { children: string }) {
  return <p className="whitespace-pre-line">{children}</p>;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await productRepository.bySlug(slug);
  if (!product) notFound();

  const [ranges, all] = await Promise.all([
    productRepository.ranges(),
    productRepository.list({ sort: "default" }),
  ]);
  const range = ranges.find((item) => item.id === product.range);
  const others = all.filter((item) => item.id !== product.id);
  const related = [
    ...others.filter((item) => item.range === product.range),
    ...others.filter((item) => item.range !== product.range),
  ].slice(0, 4);

  const specs = SPEC_ROWS.filter(([key]) => product.specs[key].trim());
  const sections: AccordionItem[] = [];

  if (product.benefits.length) {
    sections.push({
      id: "benefits",
      title: "Bienfaits",
      content: <Bullets items={product.benefits} />,
    });
  }
  if (product.activeIngredients.length) {
    sections.push({
      id: "actives",
      title: "Ingrédients actifs",
      content: (
        <ul className="space-y-4">
          {product.activeIngredients.map((ingredient) => (
            <li key={ingredient.name}>
              <strong className="font-medium">{ingredient.name}</strong>
              {ingredient.benefit && (
                <span className="mt-1 block text-violet/80">
                  {ingredient.benefit}
                </span>
              )}
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (product.application.trim()) {
    sections.push({
      id: "application",
      title: "Application",
      content: <Text>{product.application}</Text>,
    });
  }
  if (product.recommendedUse.trim()) {
    sections.push({
      id: "use",
      title: "Utilisations conseillées",
      content: <Text>{product.recommendedUse}</Text>,
    });
  }
  if (product.ingredients.length || specs.length) {
    sections.push({
      id: "technical",
      title: "Informations techniques",
      content: (
        <div className="space-y-6">
          {product.ingredients.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs uppercase tracking-[0.16em] text-violet/70">
                Ingrédients
              </h3>
              <p>{product.ingredients.join(", ")}</p>
            </div>
          )}
          {specs.length > 0 && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-3">
              {specs.map(([key, label]) => (
                <div key={key} className="contents">
                  <dt className="text-violet/80">{label}</dt>
                  <dd>{product.specs[key]}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      ),
    });
  }
  if (product.precautions.length) {
    sections.push({
      id: "precautions",
      title: "Précautions d'emploi",
      content: <Bullets items={product.precautions} />,
    });
  }
  if (product.storage.length) {
    sections.push({
      id: "storage",
      title: "Conditions de conservation",
      content: <Bullets items={product.storage} />,
    });
  }

  return (
    <div className="container-page pb-24 pt-8 md:pt-12">
      <JsonLd data={productLd(product)} />

      <nav aria-label="Fil d'Ariane" className="text-sm text-violet/70">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/boutique" className="link-underline">
              Boutique
            </Link>
          </li>
          {range && (
            <>
              <li aria-hidden>›</li>
              <li>
                <Link
                  href={`/boutique?gamme=${range.slug}`}
                  className="link-underline"
                >
                  {range.name}
                </Link>
              </li>
            </>
          )}
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductGallery product={product} />
        </div>

        <div>
          {range && (
            <p className="text-sm uppercase tracking-[0.18em] text-foret">
              {range.name}
            </p>
          )}
          <h1 className="mt-3 text-title uppercase tracking-[0.06em]">
            {product.name}
          </h1>
          {product.suitableFor && (
            <p className="mt-3 text-violet/80">{product.suitableFor}</p>
          )}

          {product.badges.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full border border-violet/40 px-3 py-1 text-xs uppercase tracking-[0.12em]"
                >
                  {badge}
                </li>
              ))}
            </ul>
          )}

          {product.description && (
            <p className="mt-6 leading-relaxed">{product.description}</p>
          )}

          <p className="mt-8 text-3xl font-medium">
            {formatDZD(product.price.amountDZD)}
          </p>
          {product.specs.size && (
            <p className="mt-1 text-sm text-violet/70">
              {product.specs.size}
            </p>
          )}

          <div className="mt-8">
            <AddToCartButton
              productId={product.id}
              productName={product.name}
              variant="primary"
              className="w-full sm:w-auto"
            />
          </div>

          <div className="mt-12">
            <Accordion items={sections} group="fiche-produit" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-28">
          <h2
            id="related"
            className="text-title uppercase tracking-[0.12em]"
          >
            Vous aimerez aussi
          </h2>
          <div className="mt-10">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
