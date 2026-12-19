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
    "Writing by Tirup Mehta: articles and essays on software engineering, web security, design systems, and AI safety. Browse recent pieces, then read the full posts on the blog.",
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
    // Summary view: the list renders a title, a TL;DR and a date, so there is
    // no reason to pull every article body across the wire.
    const res = await fetch(`${CONVEX_API_URL}/api/posts?view=summary`, {
      next: { revalidate: 60 },
    })
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        posts = (data as (BlogPost & { status?: string })[])
          // The summary endpoint only returns published posts and omits `status`.
          .filter((post) => post && post.slug)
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
          .map(({ slug, title, tldr, createdAt }) => ({ slug, title, tldr, createdAt }))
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

      {/* Writing index. Paginated exactly like blogs.tirup.in (10 per page) so
          no post is reachable on one surface and missing from the other. */}
      <section className="section max-w-4xl mx-auto w-full px-6 md:px-20 pb-10">
        <h1 className="sr-only">Writing by Tirup Mehta</h1>
        {error ? (
          <div className="py-8">
            <p className="text-sm leading-6 text-black/45 dark:text-white/55">Failed to load articles. Please check back later.</p>
          </div>
        ) : (
          <>
            {/* The mirror only teases: eight latest posts, no pagination.
                The full paginated archive lives on blogs.tirup.in and the
                "Read all blogs" button below is the way there. The closing
                rule is off so the button sits directly under the last row.
                Descriptions are hidden here on purpose (list page only; the
                blog list and every article page still match exactly). */}
            <PaginatedPosts posts={posts.slice(0, 8)} pageSize={8} showDescriptions={false} />

            {/* Read all blogs: sends readers to the main blogs site */}
            <TextWithBlur delay={120}>
              <div className="pt-4 flex justify-start">
                <a
                  href="https://blogs.tirup.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hit-area group inline-flex items-center gap-1 pl-4 pr-3 h-8 text-xs font-medium tracking-[0.005em] rounded-full border bg-transparent transition-all duration-150 select-none cursor-pointer shrink-0 active:scale-[0.97] border-[rgba(43,43,34,0.18)] hover:border-[rgba(43,43,34,0.34)] hover:bg-[rgba(43,43,34,0.05)] text-[rgba(43,43,34,0.72)] hover:text-black dark:border-[rgba(255,255,255,0.09)] dark:hover:border-[rgba(255,255,255,0.18)] dark:hover:bg-[rgba(255,255,255,0.05)] dark:text-[rgba(245,242,234,0.7)] dark:hover:text-white"
                >
                  <span className="leading-none select-none">Read all blogs</span>
                  <LinkIcon name="arrow" />
                </a>
              </div>
            </TextWithBlur>
          </>
        )}
      </section>

      <SiteFooter />
    </main>
  )
}
