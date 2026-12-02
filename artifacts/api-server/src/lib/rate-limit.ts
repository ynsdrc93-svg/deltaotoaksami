import type { Response } from "express";
import { db, rateLimitHitsTable, sql, lt } from "@workspace/db";

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetSeconds: number;
}

async function cleanupExpired(): Promise<void> {
  // Fırsatçı temizlik: ayrı bir cron/worker olmadan, süresi dolmuş
  // satırların birikmesini önler. Küçük bir tablo üzerinde çalıştığı için
  // (kısa saklama süresi + düşük hacim) her istekte bir kez çalıştırmak ucuz.
  await db.delete(rateLimitHitsTable).where(lt(rateLimitHitsTable.expiresAt, new Date()));
}

async function checkRateLimit(identifierHash: string, limit: number, windowMs: number): Promise<RateLimitResult> {
  const windowStart = new Date(Math.floor(Date.now() / windowMs) * windowMs);
  const expiresAt = new Date(windowStart.getTime() + windowMs);

  const [row] = await db
    .insert(rateLimitHitsTable)
    .values({ identifierHash, windowStart, expiresAt, requestCount: 1 })
    .onConflictDoUpdate({
      target: [rateLimitHitsTable.identifierHash, rateLimitHitsTable.windowStart],
      set: { requestCount: sql`${rateLimitHitsTable.requestCount} + 1` },
    })
    .returning({ requestCount: rateLimitHitsTable.requestCount });

  const requestCount = row?.requestCount ?? 0;
  const resetSeconds = Math.ceil((expiresAt.getTime() - Date.now()) / 1000);

  return {
    allowed: requestCount <= limit,
    limit,
    remaining: Math.max(limit - requestCount, 0),
    resetSeconds,
  };
}

export function setRateLimitHeaders(res: Response, result: RateLimitResult): void {
  res.setHeader("RateLimit-Limit", String(result.limit));
  res.setHeader("RateLimit-Remaining", String(result.remaining));
  res.setHeader("RateLimit-Reset", String(result.resetSeconds));
  if (!result.allowed) {
    res.setHeader("Retry-After", String(result.resetSeconds));
  }
}

export async function checkMediaLoginRateLimit(): Promise<RateLimitResult> {
  await cleanupExpired();
  return checkRateLimit("media-admin-login", 20, 10 * 60 * 1000);
}
