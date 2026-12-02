\set ON_ERROR_STOP on
BEGIN;
\ir ../../../artifacts/api-server/news-archive/schema.sql
\ir ../../../artifacts/api-server/news-archive/photos.sql
\ir ../../../artifacts/api-server/news-archive/video.sql
COMMIT;
