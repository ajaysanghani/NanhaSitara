import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX = 12;
const hits = new Map<string, number[]>();

/**
 * Allows a few tries per address in ten minutes. The count lives in this server instance's
 * memory, so it slows a flood down but is not a hard wall across instances.
 */
export function tooManyRequests(key: string, now = Date.now()): boolean {
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX;
}
