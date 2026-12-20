import { env } from "@/lib/env";

export const siteUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
export const absoluteUrl = (path: string) =>
  `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
