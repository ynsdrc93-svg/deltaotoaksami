BEGIN;
CREATE TABLE IF NOT EXISTS rate_limit_hits (
  identifier_hash text NOT NULL,
  window_start timestamptz NOT NULL,
  request_count integer NOT NULL DEFAULT 1,
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (identifier_hash, window_start)
);
CREATE INDEX IF NOT EXISTS rate_limit_hits_expiry_idx ON rate_limit_hits (expires_at);
COMMIT;
