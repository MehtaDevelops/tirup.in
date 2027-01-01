// Front of the OpenNext Worker. Fully static routes are answered from static
// assets without loading Next.js, which keeps CPU use low. Everything else
// (ISR pages, APIs, Markdown, redirects) goes to OpenNext.
import manifest from "./.open-next/static-manifest.json"

export { DOQueueHandler } from "./.open-next/.build/durable-objects/queue.js"

const BASIC_HEADERS = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
}

const PAGE_VARY = "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept, Accept-Encoding"

/** The asset and headers for a request, or null when Next.js has to answer. */
function staticMatch(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null
  // proxy.ts and the www redirect still see anything unusual.
  if (url.hostname.startsWith("www.") || url.href.length > 2048) return null
  if (/%7b|%24|%2e|%00|union|drop/i.test(url.search)) return null
  if (/text\/(x-)?markdown/.test(request.headers.get("accept") ?? "")) return null
  if (!Object.hasOwn(manifest, url.pathname)) return null

  const entry = manifest[url.pathname]
  if (entry.body !== undefined) return { file: entry.body, headers: entry.headers }

  const headers = { "Cache-Control": "public, max-age=0, must-revalidate", Vary: PAGE_VARY }
  if (url.pathname === "/") headers.Link = '</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby"'

  if (request.headers.get("rsc") !== "1") {
    return { file: entry.html, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } }
  }
  headers["Content-Type"] = "text/x-component"
  headers["x-nextjs-stale-time"] = "300"
  headers["x-nextjs-prerender"] = "1"
  const segment = request.headers.get("next-router-segment-prefetch")
  if (segment) {
    if (!Object.hasOwn(entry.segments, segment)) return null
    return { file: entry.segments[segment], headers: { ...headers, "x-nextjs-postponed": "2" } }
  }
  return request.headers.has("next-router-prefetch") ? null : { file: entry.rsc, headers }
}

async function respond(request, env, ctx, url) {
  // The copies under /__static are internal.
  if (url.pathname.startsWith("/__static")) return new Response("Not Found", { status: 404 })

  const match = staticMatch(request, url)
  if (match) {
    const asset = await env.ASSETS.fetch(new Request(new URL(`/__static/${match.file}`, url), request))
    if (asset.status === 200 || asset.status === 304) {
      const response = new Response(asset.body, asset)
      for (const [key, value] of Object.entries(match.headers)) response.headers.set(key, value)
      response.headers.set("Access-Control-Allow-Origin", "*")
      return response
    }
  }

  const { default: next } = await import("./.open-next/worker.js")
  return next.fetch(request, env, ctx)
}

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const response = await respond(request, env, ctx, url)
    // The workers.dev copy exists for checking; keep it out of search results.
    const isPreview = url.hostname.endsWith(".workers.dev")
    // Redirects and proxy.ts responses arrive without the next.config headers.
    const secured = response.headers.has("strict-transport-security")
    if (secured && !isPreview) return response
    const copy = new Response(response.body, response)
    if (!secured) for (const [key, value] of Object.entries(BASIC_HEADERS)) copy.headers.set(key, value)
    if (isPreview) copy.headers.set("X-Robots-Tag", "noindex")
    return copy
  },
}

export default worker
