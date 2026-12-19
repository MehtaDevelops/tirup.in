import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import TextWithBlur from "@/components/text-with-blur"
import ExpressionAvatar from "@/components/expression-avatar"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import TldrPopup from "@/components/tldr-popup"
import { BlogContentRenderer } from "@/components/blog-content-renderer"
import { ArticleAiToolbar } from "@/components/ui/article-ai-toolbar"
import { sanitizeHtml } from "@/lib/sanitize"
import { formatCategory } from "@/lib/category"
import { CONVEX_API_URL } from "@/lib/utils"
import { notFound } from "next/navigation"
import SiteFooter from "@/components/site-footer"

interface BlogPost {
  title: string
  // Crawler-facing title. blogs.tirup.in/[slug] uses `seoTitle || title` for
  // <title>, OG and Twitter, so the mirror must read the same field or the two
  // surfaces advertise different titles (Rule #1 parity field).
  seoTitle?: string
  tldr: string
  contentHtml: string
  createdAt: string
  readingTime: number
  tags: string[]
}

interface PageProps {
  params: Promise<{ slug: string }>
}

// ─── Slug validation ──────────────────────────────────────────────────────────
const SAFE_SLUG_RE = /^[a-zA-Z0-9_.-]{1,300}$/

function isValidSlug(slug: string): boolean {
  if (!slug || typeof slug !== "string") return false
  if (!SAFE_SLUG_RE.test(slug)) return false
  if (/^\.+$/.test(slug) || slug.startsWith(".")) return false
  return true
}

function isPublishedPost(data: unknown): data is BlogPost {
  if (!data || typeof data !== "object") return false
  const d = data as Record<string, unknown>
  if (d.error) return false
  if (typeof d.title !== "string" || !d.title) return false
  // Defense-in-depth: Convex /api/post now filters drafts, but never render
  // a non-published post even if the backend ever regresses.
  if ("status" in d && d.status !== undefined && d.status !== "published") return false
  return true
}

// ─── API base URL ─────────────────────────────────────────────────────────────
const API_BASE = CONVEX_API_URL.replace(/\/+$/, "")

export const dynamicParams = true
export const revalidate = 60 // Revalidate posts every minute

export async function generateStaticParams() {
  try {
    // Build-time read of the post list. Must NOT reuse Next's fetch cache:
    // a stale list leaves freshly published posts out of the prerender
    // manifest, and the on-demand fallback for /writing/[slug] is what
    // throws on Vercel (every non-prerendered slug, valid or not, 500s).
    // Summary view: only slug/status/dates are needed, and it keeps every
    // article body out of the build-time response.
    const res = await fetch(`${API_BASE}/api/posts?view=summary`, {
      cache: "no-store",
    })
    if (!res.ok) return []
    const posts = await res.json()
    if (Array.isArray(posts)) {
      return posts
        .filter((post) => post && post.slug && (post.status === "published" || !post.status))
        .map((post: { slug: string }) => ({
          slug: String(post.slug),
        }))
    }
  } catch (err) {
    console.error("Failed to generate static params for blogs:", err)
  }
  return []
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  let slug = ""
  try {
    const p = await params
    slug = p?.slug || ""
  } catch {
    return { title: "Article Not Found" }
  }

  // Validate slug before using in any external fetch
  if (!isValidSlug(slug)) {
    return { title: "Article Not Found" }
  }

  try {
    const res = await fetch(`${API_BASE}/api/post?slug=${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    })

    if (!res.ok) return { title: "Article Not Found" }

    const data = await res.json()
    if (isPublishedPost(data)) {
      // TL;DR is plain text on both sites (matches blogs.tirup.in metadata)
      const description = String(data.tldr ?? "").slice(0, 2000)
      // Two-title system, identical to blogs.tirup.in/[slug]: crawlers get
      // seoTitle, humans keep the short `title` in the H1.
      const title = String(data.seoTitle || data.title).slice(0, 200)
      const originalUrl = `https://blogs.tirup.in/${encodeURIComponent(slug)}`
      return {
        title,
        description,
        alternates: { canonical: originalUrl },
        robots: { index: false, follow: true },
        openGraph: {
          title: `${title} | Tirup Mehta`,
          description,
          type: "article",
          url: originalUrl,
          // Share image comes from ./opengraph-image.tsx
        },
        twitter: {
          card: "summary_large_image",
          title,
          description,
          // Share image comes from ./twitter-image.tsx
        },
      }
    }
  } catch (err) {
    console.error("[blog/metadata] Error fetching post metadata:", err)
  }
  return {
    title: "Article Not Found",
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  let slug = ""
  try {
    const p = await params
    slug = p?.slug || ""
  } catch {
    notFound()
  }

  // ── Validate slug strictly before touching the network ─────────────────────
  if (!isValidSlug(slug)) {
    notFound()
  }

  let post: BlogPost | null = null

  // Distinguish "no such post" from "the store is unreachable". Collapsing both
  // into notFound() used to turn a Convex 5xx or timeout into a real 404 on
  // every published article, cached for the revalidate window. A thrown error
  // instead keeps the last good ISR copy serving and surfaces a 500 only when
  // there is nothing cached yet.
  let res: Response
  try {
    res = await fetch(`${API_BASE}/api/post?slug=${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    })
  } catch (err) {
    console.error("[blog/page] Failed to reach the post API:", err)
    throw err
  }

  if (res.status === 404) {
    notFound()
  }
  if (!res.ok) {
    console.error(`[blog/page] Post API returned ${res.status} for ${slug}`)
    throw new Error(`Post API unavailable (${res.status})`)
  }

  const data = await res.json().catch(() => null)
  if (!isPublishedPost(data)) {
    notFound()
  }
  post = data

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr)
      if (isNaN(date.getTime())) return ""
      // UTC getters so Vercel regions render the identical day string (parity with blogs)
      const day = String(date.getUTCDate()).padStart(2, "0")
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      const month = months[date.getUTCMonth()]
      const year = date.getUTCFullYear()
      return `${day}.${month}.${year}`
    } catch {
      return ""
    }
  }

  // ── Sanitize ALL content from the external API before rendering ─────────────
  // Fail CLOSED: never render raw HTML if the sanitizer throws.
  let safeContentHtml = ""
  try {
    safeContentHtml = sanitizeHtml(post.contentHtml ?? "")
  } catch (e) {
    console.error("[blog/page] Error sanitizing post content:", e)
    safeContentHtml = ""
  }
  // TL;DR is plain text (React escapes it), same as blogs.tirup.in
  const tldrText = String(post.tldr ?? "").slice(0, 2000)

  const safeTitle = String(post.title ?? "").slice(0, 300)
  const safeReadingTime = Number.isFinite(post.readingTime) ? Math.max(1, Math.min(999, post.readingTime)) : 0
  const safeTags = Array.isArray(post.tags)
    ? post.tags
        .filter((t) => typeof t === "string")
        .map((t) => t.replace(/[^a-zA-Z0-9 _-]/g, "").slice(0, 60))
        .slice(0, 20)
    : []

  const dynamicCategory = formatCategory(safeTags)

  // ── Related Reading: same selection logic as blogs.tirup.in/[slug] ─────────
  // Chronological neighbours always included, then same-tag overlap with most
  // recent as tiebreaker, capped at 3. Fails soft: any error hides the section.
  type RelatedPost = { slug: string; title: string; createdAt: string; readingTime: number; tags: string[] }
  let relatedPosts: RelatedPost[] = []
  try {
    const listRes = await fetch(`${API_BASE}/api/posts?view=summary`, { next: { revalidate: 60 } })
    if (listRes.ok) {
      const raw = await listRes.json()
      if (Array.isArray(raw)) {
        const allPosts: RelatedPost[] = raw
          .filter(
            (p) =>
              p &&
              typeof p.slug === "string" &&
              isValidSlug(p.slug) &&
              typeof p.title === "string" &&
              p.title &&
              (p.status === "published" || !p.status)
          )
          .map((p) => ({
            slug: p.slug as string,
            title: String(p.title).slice(0, 300),
            createdAt: String(p.createdAt ?? ""),
            readingTime: Number.isFinite(p.readingTime) ? p.readingTime : 0,
            tags: Array.isArray(p.tags)
              ? p.tags
                  .filter((t: unknown): t is string => typeof t === "string")
                  .map((t: string) => t.replace(/[^a-zA-Z0-9 _-]/g, "").slice(0, 60))
                  .slice(0, 20)
              : [],
          }))
        const time = (p: RelatedPost) => new Date(p.createdAt).getTime()
        const ordered = [...allPosts].sort((a, b) => time(b) - time(a))
        const myIndex = ordered.findIndex((p) => p.slug === slug)
        const neighbours: RelatedPost[] = []
        if (myIndex >= 0) {
          if (ordered[myIndex - 1]) neighbours.push(ordered[myIndex - 1])
          if (ordered[myIndex + 1]) neighbours.push(ordered[myIndex + 1])
        }
        const tagRanked = allPosts
          .filter((p) => p.slug !== slug)
          .map((p) => ({ post: p, shared: p.tags.filter((t) => safeTags.includes(t)).length }))
          .sort((a, b) => (b.shared !== a.shared ? b.shared - a.shared : time(b.post) - time(a.post)))
          .map(({ post: related }) => related)
        const neighbourSlugs = new Set(neighbours.map((p) => p.slug))
        relatedPosts = [...neighbours, ...tagRanked.filter((p) => !neighbourSlugs.has(p.slug))].slice(0, 3)
      }
    }
  } catch {
    relatedPosts = []
  }

  // Wrap tables in responsive scroll wrapper if not already wrapped
  const processBlogHtml = (html: string) => {
    if (!html) return ""
    const unwrapped = html.replace(/<div class="table-wrapper">\s*(<table[\s\S]*?<\/table>)\s*<\/div>/gi, "$1")
    return unwrapped.replace(/(<table[\s\S]*?<\/table>)/gi, '<div class="table-wrapper">$1</div>')
  }

  return (
    <main className="relative min-h-dvh flex flex-col text-[#2b2b22] dark:text-[#f5f2ea]">
            <div className="section flex-1 px-6 md:px-20 pt-8 sm:pt-10 md:pt-14 pb-10 max-w-4xl mx-auto w-full">

        {/* Breadcrumb Header + Theme Switcher on the right */}
        <TextWithBlur>
          <div className="flex items-center justify-between gap-3 sm:gap-4 mb-4 select-none">
            <div className="flex items-center gap-2 text-sm leading-6 text-black/45 dark:text-white/50 min-w-0 flex-1 flex-wrap">
              <Link href="/" className="flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors shrink-0">
                <div className="shrink-0">
                  <ExpressionAvatar size={20} interactive={false} face="laugh" />
                </div>
                <span className="whitespace-nowrap">Tirup Mehta</span>
              </Link>
              <span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none shrink-0">›</span>
              <Link href="/writing" className="hover:text-black dark:hover:text-white transition-colors shrink-0">
                Writing
              </Link>
            </div>

            {/* Right: Theme Switcher */}
            <div className="flex items-center h-5 shrink-0">
              <AnimatedThemeToggler
                variant="circle"
                className="hit-area flex items-center justify-center w-8 h-8 -my-1.5 rounded-full text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 border border-black/5 dark:border-white/5 transition-all duration-150 cursor-pointer shrink-0 active:scale-[0.97]"
              />
            </div>
          </div>
        </TextWithBlur>

        {/* Title */}
        <TextWithBlur delay={50}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance text-black dark:text-white mb-4 leading-[1.06] max-w-3xl break-words">
            {safeTitle}
          </h1>
        </TextWithBlur>

        {/* Article Header info */}
        <TextWithBlur delay={50}>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 text-black/50 dark:text-white/50 mb-3">
            <span className="font-medium text-black dark:text-white">{dynamicCategory}</span>
            <span className="select-none text-black/25 dark:text-white/25">/</span>
            <span className="tabular-nums text-black/50 dark:text-white/50">{formatDate(post.createdAt)}</span>
            {safeReadingTime > 0 && (
              <>
                <span className="select-none text-black/25 dark:text-white/25">/</span>
                <span className="tabular-nums text-black/50 dark:text-white/50">{safeReadingTime} min read</span>
              </>
            )}
          </div>
        </TextWithBlur>

        {/* Separator line */}
        <TextWithBlur delay={80}>
          <div className="border-b border-black/5 dark:border-white/5 mb-4 pb-4 flex flex-wrap justify-between items-center gap-x-4 gap-y-2 max-w-3xl">
            {safeTags.length > 0 && (
              <div className="flex min-w-0 flex-wrap gap-2">
                {safeTags.map((tag) => (
                  <span key={tag} className="min-w-0 text-xs font-medium text-black/60 dark:text-white/55 break-words">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            {/* External link to blogs.tirup.in */}
            <a
              href={`https://blogs.tirup.in/${encodeURIComponent(slug)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hit-area group text-sm leading-6 text-black/45 dark:text-white/50 hover:text-black dark:hover:text-white transition-[color,transform] inline-flex items-center gap-1 shrink-0 active:scale-[0.97]"
            >
              <span className="link-hover pb-0.5">View on original site</span> <ArrowUpRight size={13} className="opacity-40 -translate-y-[2.5px]" />
            </a>
          </div>
        </TextWithBlur>

        {/* TL;DR inline on mobile only: hidden on desktop */}
        {tldrText && !safeContentHtml.includes("tldr-box") && (
          <TextWithBlur delay={90}>
            <div className="tldr-box max-w-3xl mb-6 block md:hidden">
              <div className="tldr-header flex items-center gap-2.5 mb-2">
                <span className="tldr-label">TL;DR Summary</span>
              </div>
              <p>
                {tldrText}
              </p>
            </div>
          </TextWithBlur>
        )}

        {/* Article Content: sanitized and enhanced with copy buttons + AI selection toolbar */}
        <TextWithBlur delay={120}>
          <ArticleAiToolbar articleTitle={safeTitle}>
            <BlogContentRenderer html={processBlogHtml(safeContentHtml)} />
          </ArticleAiToolbar>
        </TextWithBlur>

        {/* Related Reading: identical markup to blogs.tirup.in (links stay inside /writing) */}
        {relatedPosts.length > 0 && (
          <TextWithBlur delay={140}>
            <nav aria-label="Related articles" className="max-w-3xl mt-4 mb-0 border-t border-black/5 dark:border-white/5 pt-4">
              <h2 className="text-2xl font-[560] tracking-[-0.028em] leading-tight text-black dark:text-white mb-4">
                Related Reading
              </h2>
              <ul className="flex flex-col gap-4">
                {relatedPosts.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/writing/${related.slug}`}
                      className="group block active:scale-[0.99] transition-transform"
                    >
                      <span className="link-hover text-base font-medium leading-6 tracking-[-0.012em] text-black dark:text-white transition-colors">
                        {related.title}
                      </span>
                      <span className="block mt-1 text-xs leading-5 text-black/50 dark:text-white/50">
                        {formatCategory(related.tags)}
                        <span className="select-none text-black/25 dark:text-white/25"> / </span>
                        <span className="tabular-nums">{formatDate(related.createdAt)}</span>
                        {related.readingTime > 0 && (
                          <>
                            <span className="select-none text-black/25 dark:text-white/25"> / </span>
                            <span className="tabular-nums">{related.readingTime} min read</span>
                          </>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </TextWithBlur>
        )}
      </div>

      <SiteFooter />

      {/* TL;DR Animated Summary Popup: rendered as direct child of main to align on viewport edge on desktop.
          Suppressed when the body already carries a tldr-box, otherwise desktop
          readers see the same summary twice (AGENTS.md §1.3). */}
      {tldrText && !safeContentHtml.includes("tldr-box") && <TldrPopup safeTldrHtml={tldrText} />}
    </main>
  )
}
