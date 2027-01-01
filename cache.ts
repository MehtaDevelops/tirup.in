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
const rowKey = (key: string, cacheType?: string) => `${process.env.OPEN_NEXT_BUILD_ID}/${cacheType ?? "cache"}/${key}`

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
      if (row) return { value: JSON.parse(row.value), lastModified: row.last_modified }
    } catch (error) {
      console.error("ISR cache read failed, using the build copy", error)
    }
    return buildCache.get(key, cacheType)
  },

  async set(key: string, value: unknown, cacheType?: string) {
    try {
      await db()
        .prepare("INSERT OR REPLACE INTO isr_cache (key, value, last_modified) VALUES (?, ?, ?)")
        .bind(rowKey(key, cacheType), JSON.stringify(value), Date.now())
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
