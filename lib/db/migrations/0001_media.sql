BEGIN;
CREATE TABLE IF NOT EXISTS media_posts (
  slug text PRIMARY KEY,
  content jsonb NOT NULL,
  published_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS media_assets (
  id uuid PRIMARY KEY,
  post_slug text NOT NULL REFERENCES media_posts(slug) ON DELETE CASCADE,
  mime text NOT NULL,
  alt_tr text NOT NULL,
  alt_en text NOT NULL,
  bytes bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS media_assets_post_idx ON media_assets (post_slug);
CREATE TABLE IF NOT EXISTS media_admin_sessions (
  token_hash text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);
COMMIT;
