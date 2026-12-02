BEGIN;
CREATE TABLE IF NOT EXISTS site_content (
  section text PRIMARY KEY,
  draft jsonb NOT NULL,
  published jsonb NOT NULL DEFAULT '{}'::jsonb,
  revision integer NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS site_images (
  id uuid PRIMARY KEY,
  mime text NOT NULL,
  bytes bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
COMMIT;
