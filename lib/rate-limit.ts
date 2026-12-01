import "server-only";

/*
  Simple fixed-window rate limiter kept in memory. On Vercel each serverless
  instance has its own memory, so this is a speed bump against bursts and
  bots, not a hard global limit (that would need a store such as Upstash Redis).
*/
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string): { ok: boolean; retryInMinutes: number } {
  const now = Date.now();
  // Drop expired entries so the map can't grow without bound.
  if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryInMinutes: 0 };
  }
  entry.count += 1;
  return { ok: entry.count <= MAX_PER_WINDOW, retryInMinutes: Math.ceil((entry.resetAt - now) / 60000) };
}
