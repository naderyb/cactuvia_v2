import { identity } from "@/lib/identity";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import type { Product } from "@/types/product";

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: identity.brand,
  url: siteUrl,
  email: identity.email,
  telephone: identity.phones[0].href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: identity.address.street,
    addressLocality: identity.address.city,
    addressCountry: identity.address.countryCode,
  },
});

export const productLd = (product: Product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.description || undefined,
  image: product.images.length
    ? product.images.map((i) => absoluteUrl(i.src))
    : undefined,
  brand: { "@type": "Brand", name: identity.brand },
  url: absoluteUrl(`/boutique/${product.slug}`),
  ...(!product.price.isPlaceholder
    ? {
        offers: {
          "@type": "Offer",
          priceCurrency: "DZD",
          price: product.price.amountDZD,
          url: absoluteUrl(`/boutique/${product.slug}`),
        },
      }
    : {}),
});
