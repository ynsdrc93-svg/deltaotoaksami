CREATE TABLE IF NOT EXISTS news_archive_posts (
  slug text PRIMARY KEY,
  source_url text
);
CREATE TABLE IF NOT EXISTS news_archive_assets (
  name text PRIMARY KEY,
  post_slug text NOT NULL REFERENCES news_archive_posts(slug),
  mime text NOT NULL,
  bytes bytea NOT NULL
);
