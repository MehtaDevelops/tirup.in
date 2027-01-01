import { defineCloudflareConfig } from "@opennextjs/cloudflare"
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue"
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache"
import incrementalCache from "./cache"

// ISR on Workers without KV: cache.ts stores the pages, the Durable Object queue runs the
// `revalidate` windows, and D1 backs revalidatePath("/github").
//
// Cache interception serves prerendered pages straight from the cache without
// loading the Next.js server. proxy.ts still runs first, so Markdown requests
// are answered before the cache is consulted.
const config = defineCloudflareConfig({
  incrementalCache,
  queue: doQueue,
  tagCache: d1NextTagCache,
  enableCacheInterception: true,
})

// Call the tools directly: a nested `pnpm build` re-runs pnpm's dependency check.
const openNextConfig = { ...config, buildCommand: "node scripts/build-registry.mjs && node node_modules/next/dist/bin/next build" }

export default openNextConfig
