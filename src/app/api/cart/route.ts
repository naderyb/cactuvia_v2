import { NextResponse } from "next/server";
import { priceCart } from "@/lib/cart/price-cart";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/security/request";
import { cartRequestSchema } from "@/lib/validation/cart";

const MAX_BODY_BYTES = 8 * 1024;
const headers = { "Cache-Control": "no-store" };

const fail = (
  error: string,
  status: number,
  extraHeaders: Record<string, string> = {},
) =>
  NextResponse.json(
    { error },
    { status, headers: { ...headers, ...extraHeaders } },
  );

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return fail("Requête non autorisée.", 403);
  }
  const limit = rateLimit(`cart:${clientIp(request)}`, {
    limit: 60,
    windowMs: 60_000,
  });
  if (!limit.ok) {
    return fail("Trop de requêtes.", 429, {
      "Retry-After": String(limit.retryAfterSec),
    });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return fail("unsupported_media_type", 415);
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return fail("payload_too_large", 413);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail("payload_too_large", 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("invalid_json", 400);
  }

  const parsed = cartRequestSchema.safeParse(body);
  if (!parsed.success) return fail("invalid_cart", 400);

  return NextResponse.json(await priceCart(parsed.data.lines), { headers });
}
