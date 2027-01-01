// Incremental cache without Workers KV.
//
// Build-time pages are read from static assets: a deploy writes nothing to any
// metered store. Pages refreshed by `revalidate` are kept in D1. If D1 is
// unavailable or over quota, the build-time copy is served instead.
import { getCloudflareContext } from "@opennextjs/cloudflare"
import buildCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache"

type Cache = typeof buildCache

type Statement = {
  bind(...values: unknown[]): Statement
  first<T>(): Promise<T | null>
  run(): Promise<unknown>
}

const db = () => (getCloudflareContext().env as unknown as { NEXT_TAG_CACHE_D1: { prepare(sql: string): Statement } }).NEXT_TAG_CACHE_D1
// One row per page: a new build overwrites the old copy instead of piling up,
// and the stored build id stops an old copy from being served.
const rowKey = (key: string, cacheType?: string) => `${cacheType ?? "cache"}/${key}`
const build = () => process.env.OPEN_NEXT_BUILD_ID

const cache = {
  // Keeping this name makes `opennextjs-cloudflare deploy` copy the build
  // cache into static assets.
  name: buildCache.name,

  async get(key: string, cacheType?: Parameters<Cache["get"]>[1]) {
    try {
      const row = await db()
        .prepare("SELECT value, last_modified FROM isr_cache WHERE key = ?")
        .bind(rowKey(key, cacheType))
        .first<{ value: string; last_modified: number }>()
      const stored = row && JSON.parse(row.value)
      if (stored && stored.build === build()) return { value: stored.value, lastModified: row.last_modified }
    } catch (error) {
      console.error("ISR cache read failed, using the build copy", error)
    }
    return buildCache.get(key, cacheType)
  },

  async set(key: string, value: unknown, cacheType?: string) {
    try {
      // A made-up URL has no earlier copy, so its 404 is skipped and can't spend
      // the daily write quota. A deleted post has one, which the 404 must replace.
      if ((value as { meta?: { status?: number } } | null)?.meta?.status === 404) {
        const row = await db().prepare("SELECT 1 AS found FROM isr_cache WHERE key = ?").bind(rowKey(key, cacheType)).first()
        if (!row && !(await buildCache.get(key, cacheType as Parameters<Cache["get"]>[1]))?.value) return
      }
      await db()
        .prepare(
          "INSERT INTO isr_cache (key, value, last_modified) VALUES (?, ?, ?) " +
            "ON CONFLICT(key) DO UPDATE SET value = excluded.value, last_modified = excluded.last_modified",
        )
        .bind(rowKey(key, cacheType), JSON.stringify({ build: build(), value }), Date.now())
        .run()
    } catch (error) {
      console.error("ISR cache write failed", error)
    }
  },

  async delete(key: string) {
    try {
      await db().prepare("DELETE FROM isr_cache WHERE key = ?").bind(rowKey(key)).run()
    } catch (error) {
      console.error("ISR cache delete failed", error)
    }
  },
}

export default cache as unknown as Cache
