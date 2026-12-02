import type { Response } from "express";
import { pool } from "./database";

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetSeconds: number;
}

async function cleanupExpired(): Promise<void> {
  await pool.query("DELETE FROM rate_limit_hits WHERE expires_at < now()");
}

async function checkRateLimit(identifierHash: string, limit: number, windowMs: number): Promise<RateLimitResult> {
  const windowStart = new Date(Math.floor(Date.now() / windowMs) * windowMs);
  const expiresAt = new Date(windowStart.getTime() + windowMs);

  const { rows: [row] } = await pool.query(`
    INSERT INTO rate_limit_hits (identifier_hash, window_start, expires_at)
    VALUES ($1, $2, $3)
    ON CONFLICT (identifier_hash, window_start)
    DO UPDATE SET request_count = rate_limit_hits.request_count + 1
    RETURNING request_count`, [identifierHash, windowStart, expiresAt]);
  const requestCount: number = row.request_count;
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
