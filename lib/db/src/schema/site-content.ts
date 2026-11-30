import { customType, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const siteContentTable = pgTable("site_content", {
  section: text("section").primaryKey(),
  draft: jsonb("draft").notNull(),
  published: jsonb("published").notNull().default({}),
  revision: integer("revision").notNull().default(1),
});

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });
export const siteImagesTable = pgTable("site_images", {
  id: uuid("id").primaryKey(),
  mime: text("mime").notNull(),
  bytes: bytea("bytes").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
