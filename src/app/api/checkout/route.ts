import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { priceCart } from "@/lib/cart/price-cart";
import { subtotalDZD } from "@/lib/cart/totals";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/security/request";
import { checkoutSchema } from "@/lib/validation/checkout";
import type { OrderReceipt } from "@/types/order";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 16 * 1024;
const NO_STORE = { "Cache-Control": "no-store" };

const fail = (
  status: number,
  error: string,
  extra: Record<string, unknown> = {},
  headers: Record<string, string> = {},
) =>
  NextResponse.json(
    { error, ...extra },
    { status, headers: { ...NO_STORE, ...headers } },
  );

const newReference = () =>
  `CAC-${randomBytes(6).toString("hex").toUpperCase().slice(0, 8)}`;

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return fail(403, "Requête non autorisée.");

  const limit = rateLimit(`checkout:${clientIp(request)}`, {
    limit: 5,
    windowMs: 10 * 60_000,
  });
  if (!limit.ok) {
    return fail(
      429,
      "Trop de tentatives. Réessayez dans quelques minutes.",
      {},
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  ) {
    return fail(415, "Format non pris en charge.");
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES)
    return fail(413, "Requête trop volumineuse.");
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES)
    return fail(413, "Requête trop volumineuse.");

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "Requête invalide.");
  }

  const parsed = checkoutSchema.safeParse(json);
  if (!parsed.success) {
    return fail(422, "Veuillez corriger les champs indiqués.", {
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }
  const input = parsed.data;

  // Honeypot: real people never see this field. Pretend success, do nothing.
  if (input.website) {
    const decoy: OrderReceipt = {
      reference: newReference(),
      placedAt: new Date().toISOString(),
      lines: [],
      totalDZD: 0,
    };
    return NextResponse.json(decoy, { headers: NO_STORE });
  }

  // The server is the only source of truth for money: re-price from the catalogue.
  const { cart, unknownIds } = await priceCart(input.lines);
  if (unknownIds.length > 0 || cart.lines.length === 0) {
    return fail(
      409,
      "Certains produits de votre panier ne sont plus disponibles. Vérifiez votre panier.",
    );
  }

  const receipt: OrderReceipt = {
    reference: newReference(),
    placedAt: new Date().toISOString(),
    lines: cart.lines.map((l) => ({
      name: l.name,
      quantity: l.quantity,
      lineTotalDZD: l.lineTotalDZD,
    })),
    totalDZD: subtotalDZD(cart),
  };

  // MOCK: nothing is stored or sent. The reference is the only thing logged, never personal data.
  // Payload / real storage must be declared to the ANPDP (Law 18-07) before going live.
  console.info(
    `[checkout:mock] ${receipt.reference} lines=${receipt.lines.length} total=${receipt.totalDZD}`,
  );

  return NextResponse.json(receipt, { headers: NO_STORE });
}
