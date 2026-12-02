import { customType, index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });
const date = (name: string) => timestamp(name, { withTimezone: true });

export const mediaPostsTable = pgTable("media_posts", {
  slug: text("slug").primaryKey(),
  content: jsonb("content").notNull(),
  publishedAt: date("published_at"),
  updatedAt: date("updated_at").notNull().defaultNow(),
});

export const mediaAssetsTable = pgTable("media_assets", {
  id: uuid("id").primaryKey(),
  postSlug: text("post_slug").notNull().references(() => mediaPostsTable.slug, { onDelete: "cascade" }),
  mime: text("mime").notNull(),
  altTr: text("alt_tr").notNull(),
  altEn: text("alt_en").notNull(),
  bytes: bytea("bytes").notNull(),
  createdAt: date("created_at").notNull().defaultNow(),
}, (table) => [index("media_assets_post_idx").on(table.postSlug)]);

export const mediaAdminSessionsTable = pgTable("media_admin_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  expiresAt: date("expires_at").notNull(),
});

export const newsArchivePostsTable = pgTable("news_archive_posts", {
  slug: text("slug").primaryKey(),
  sourceUrl: text("source_url"),
});

export const newsArchiveAssetsTable = pgTable("news_archive_assets", {
  name: text("name").primaryKey(),
  postSlug: text("post_slug").notNull().references(() => newsArchivePostsTable.slug),
  mime: text("mime").notNull(),
  bytes: bytea("bytes").notNull(),
});
