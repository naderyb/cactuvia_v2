import "server-only";

const buckets = new Map<string, { hits: number[]; windowMs: number }>();

/** Sliding-window limiter. In-memory: per server instance, reset on restart. */
export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
) {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { hits: [], windowMs };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    buckets.set(key, bucket);
    return {
      ok: false as const,
      retryAfterSec: Math.max(
        1,
        Math.ceil((windowMs - (now - bucket.hits[0])) / 1000),
      ),
    };
  }
  bucket.hits.push(now);
  buckets.set(key, bucket);

  if (buckets.size > 5000) {
    // Bound memory: drop the oldest entries first.
    let toDrop = 1000;
    for (const k of buckets.keys()) {
      if (toDrop-- <= 0) break;
      buckets.delete(k);
    }
  }
  return { ok: true as const };
}
