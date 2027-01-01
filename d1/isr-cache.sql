-- Refreshed ISR entries (see cache.ts). Run once per database:
--   wrangler d1 execute tirup-in-tag-cache --remote --file d1/isr-cache.sql
CREATE TABLE IF NOT EXISTS isr_cache (key TEXT PRIMARY KEY, value TEXT NOT NULL, last_modified INTEGER NOT NULL);
