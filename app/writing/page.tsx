import type { Metadata } from "next"
import Header from "@/components/header"
import TextWithBlur from "@/components/text-with-blur"
import { LinkIcon } from "@/components/inline-link-icons"
import { CONVEX_API_URL } from "@/lib/utils"
import SiteFooter from "@/components/site-footer"
import { PaginatedPosts, type PostSummary } from "@/components/paginated-posts"

export const revalidate = 60

export const metadata: Metadata = {
  // This page is the portfolio's writing index, not the blog. It deliberately
  // targets the "Tirup Mehta writing / articles / essays" queries so it does
  // not compete with blogs.tirup.in, which owns "Tirup Mehta Blogs". Individual
  // article pages here are noindex + canonical to the blog, so no post can
  // appear twice in search results.
  title: { absolute: "Writing by Tirup Mehta | Articles & Essays" },
  description:
    "Writing by Tirup Mehta: articles and essays on software engineering, web security, design systems, and AI safety. Browse the full archive.",
  keywords: [
    "Tirup Mehta writing",
    "Tirup Mehta articles",
    "Tirup Mehta essays",
    "Tirup Mehta blog posts",
  ],
  alternates: { canonical: "/writing" },
  openGraph: {
    url: "/writing",
    title: "Writing by Tirup Mehta | Articles & Essays",
    description:
      "Articles and essays by Tirup Mehta on software engineering, web security, design systems, and AI safety.",
  },
}

interface BlogPost {
  slug: string
  title: string
  tldr: string
  createdAt: string
  status?: "draft" | "published"
}

export default async function BlogsPage() {
  let posts: PostSummary[] = []
  let error = false

  try {
    const res = await fetch(`${CONVEX_API_URL}/api/posts?view=summary`, {
      next: { revalidate: 60 },
    })
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        posts = (data as (BlogPost & { status?: string })[])
          // The summary endpoint only returns published posts and omits `status`.
          .filter((post) => post && typeof post.slug === "string" && /^[a-zA-Z0-9_.-]{1,300}$/.test(post.slug) &&
            typeof post.title === "string" && typeof post.tldr === "string" && typeof post.createdAt === "string" &&
            (post.status === undefined || post.status === "published"))
          .sort((a, b) => {
            const ta = new Date(a.createdAt).getTime()
            const tb = new Date(b.createdAt).getTime()
            const aBad = isNaN(ta)
            const bBad = isNaN(tb)
            if (aBad && bBad) return 0
            if (aBad) return 1
            if (bBad) return -1
            return tb - ta
          })
          .slice(0, 10)
          .map(({ slug, title, createdAt }) => ({ slug, title, createdAt }))
      } else {
        error = true
      }
    } else {
      error = true
    }
  } catch (err) {
    console.error("Error fetching posts:", err)
    error = true
  }

  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />

      <section className="section max-w-4xl mx-auto w-full px-6 md:px-20 flex flex-col flex-1">
        <h1 className="sr-only">Writing by Tirup Mehta</h1>
        {error ? (
          <div className="py-8">
            <p className="text-sm leading-6 text-ink-3">Failed to load articles. Please check back later.</p>
          </div>
        ) : (
          <>
            <PaginatedPosts posts={posts} showEndBorder={false} />

            <TextWithBlur delay={120} className="flex flex-1 items-center py-8">
              <a
                href="https://blogs.tirup.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hit-area group inline-flex items-center gap-1.5 pl-5 pr-4 h-9 text-sm font-medium tracking-[0.005em] rounded-full border bg-transparent transition-all duration-150 select-none cursor-pointer shrink-0 active:scale-[0.97] border-line-1 hover:border-ink-4 hover:bg-black/5 dark:hover:bg-white/5 text-ink-2 hover:text-ink"
              >
                <span className="leading-none select-none">Read all blogs</span>
                <LinkIcon name="arrow" />
              </a>
            </TextWithBlur>
          </>
        )}
      </section>

      <SiteFooter />
    </main>
  )
}
