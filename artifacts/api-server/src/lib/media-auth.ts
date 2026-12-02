import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import cookieParser from "cookie-parser";
import { json, Router, type Request, type Response, type NextFunction } from "express";
import { pool } from "@workspace/db";
import { checkMediaLoginRateLimit, setRateLimitHeaders } from "./rate-limit";

const origin = process.env.MEDIA_ADMIN_ORIGIN;
const password = process.env.MEDIA_ADMIN_PASSWORD;
function validAdminOrigin(value: string | undefined) {
  if (!value) return false;
  try {
    const url = new URL(value);
    if (url.origin !== value) return false;
    return url.protocol === "https:" || (process.env.NODE_ENV !== "production" &&
      url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname));
  } catch {
    return false;
  }
}
const enabled = Boolean(password && password.length >= 24 && validAdminOrigin(origin));
const cookie = "delta_media_session";
const options = { httpOnly: true, sameSite: "strict" as const, secure: origin?.startsWith("https://"), path: "/api/media/admin" };
const sessionHours = 8;

const digest = (value: string) => createHash("sha256").update(value).digest();

// Changing the admin password invalidates previously issued session cookies.
function tokenHash(token: string) {
  return createHmac("sha256", password!).update("delta-admin-session-v2:").update(token).digest("hex");
}

function sessionHash(req: Request) {
  const token = req.cookies?.[cookie];
  return typeof token === "string" && /^[a-f0-9]{64}$/.test(token) ? tokenHash(token) : undefined;
}

export async function requireMediaAdmin(req: Request, res: Response, next: NextFunction) {
  const token = sessionHash(req);
  if (token) {
    const { rowCount } = await pool.query("SELECT 1 FROM media_admin_sessions WHERE token_hash = $1 AND expires_at > now()", [token]);
    if (rowCount) return next();
  }
  res.status(401).json({ error: "Oturum açmanız gerekiyor." });
}

export const mediaAdmin = Router();
mediaAdmin.use(cookieParser());
mediaAdmin.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (!enabled) {
    res.status(503).json({ error: "Yönetim paneli henüz yapılandırılmadı." });
    return;
  }
  if (!["GET", "HEAD"].includes(req.method) && req.get("origin") !== origin) {
    res.status(403).json({ error: "İstek kaynağı doğrulanamadı." });
    return;
  }
  next();
});

mediaAdmin.post("/login", json({ limit: "8kb", inflate: false }), async (req, res) => {
  const rate = await checkMediaLoginRateLimit();
  if (!rate.allowed) {
    setRateLimitHeaders(res, rate);
    res.status(429).json({ error: "Çok fazla giriş denemesi yapıldı. Daha sonra tekrar deneyin." });
    return;
  }
  const supplied: unknown = req.body?.password;
  if (typeof supplied !== "string" || !timingSafeEqual(digest(supplied), digest(password!))) {
    res.status(401).json({ error: "Parola hatalı." });
    return;
  }
  const token = randomBytes(32).toString("hex");
  const maxAge = sessionHours * 60 * 60 * 1000;
  await pool.query("DELETE FROM media_admin_sessions WHERE expires_at <= now() OR token_hash = $1", [sessionHash(req) ?? null]);
  await pool.query("INSERT INTO media_admin_sessions (token_hash, expires_at) VALUES ($1, $2)", [tokenHash(token), new Date(Date.now() + maxAge)]);
  res.cookie(cookie, token, { ...options, maxAge }).sendStatus(204);
});

mediaAdmin.use(requireMediaAdmin);
mediaAdmin.use(json({ limit: "100kb", inflate: false }));
mediaAdmin.get("/session", (_req, res) => { res.sendStatus(204); });
mediaAdmin.post("/logout", async (req, res) => {
  await pool.query("DELETE FROM media_admin_sessions WHERE token_hash = $1", [sessionHash(req)]);
  res.clearCookie(cookie, options).sendStatus(204);
});
