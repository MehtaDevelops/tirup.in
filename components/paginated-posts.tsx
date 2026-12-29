'use client'

import { Suspense, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import ListSpotlight from '@/components/list-spotlight'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Paginated article list for /writing.
 *
 * Mirrors blogs.tirup.in's components/paginated-posts.tsx so the two list
 * surfaces show the same posts in the same order with the same page size
 * (Rule #1 lists "list limit" as a parity field). The portfolio shows titles and dates only.
 */
export interface PostSummary {
  slug: string
  title: string
  createdAt: string
}

interface PaginatedPostsProps {
  posts: PostSummary[]
  pageSize?: number
  /** Closing rule under the last row. Off when a call to action follows it. */
  showEndBorder?: boolean
}

function formatDate(dateStr: string) {
  try {
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return ""
    const day = String(date.getUTCDate()).padStart(2, '0')
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getUTCMonth()]
    const year = date.getUTCFullYear()
    return `${day}.${month}.${year}`
  } catch {
    return ""
  }
}

export function PaginatedPosts(props: PaginatedPostsProps) {
  return (
    <Suspense fallback={<ArticleList {...props} page={1} />}>
      <Archive {...props} />
    </Suspense>
  )
}

function Archive(props: PaginatedPostsProps) {
  const page = Number(useSearchParams().get('page'))
  return <ArticleList {...props} page={page} />
}

function ArticleList({ posts, pageSize = 10, showEndBorder = true, page }: PaginatedPostsProps & { page: number }) {
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize))
  const currentPage = Number.isInteger(page) && page > 0 && page <= totalPages ? page : 1
  const startIndex = (currentPage - 1) * pageSize
  const currentPosts = posts.slice(startIndex, startIndex + pageSize)
  const firstLink = useRef<HTMLAnchorElement>(null)
  const moveFocus = useRef(false)

  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    firstLink.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [currentPage])

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) return
    const url = new URL(window.location.href)
    if (nextPage === 1) url.searchParams.delete('page')
    else url.searchParams.set('page', String(nextPage))
    url.hash = ''
    moveFocus.current = true
    window.history.pushState(null, '', url)
  }

  if (posts.length === 0) {
    return (
      <div className="py-8">
        <p className="text-sm leading-6 text-ink-3">No articles published yet.</p>
      </div>
    )
  }

  return (
    <div id="blog-posts-list" className="flex flex-1 flex-col">
      <div key={`page-${currentPage}`} className="flex flex-col">
        {/* ListSpotlight owns the rows: the sibling dimming needs them as
            direct children, so the pagination controls sit outside it. */}
        <ListSpotlight className="flex flex-col list-hover-group">
          {currentPosts.map((post, index) => {
            return (
              <div key={post.slug} className="relative">
                <Link
                  ref={index === 0 ? firstLink : undefined}
                  transitionTypes={["detail-open"]}
                  href={`/writing/${post.slug}`}
                  className={[
                    "group block",
                    // The first row hugs the intro line: its top padding would
                    // read as dead space under the list introduction.
                    index === 0 ? "pb-4" : index === currentPosts.length - 1 && !showEndBorder ? "pt-4 pb-0" : "py-4",
                    index > 0 ? "border-t border-line-2" : "",
                    // Hover is color-only: the row never shifts or washes, so the
                    // dividers stay perfectly aligned with the text column.
                  ].join(" ")}
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:justify-between sm:items-baseline sm:gap-4">
                    <h2 className="min-w-0 text-base leading-6 tracking-[-0.015em] text-pretty text-ink font-medium group-hover:text-accent [transition:color_80ms_ease-out] break-words">
                      {post.title}
                    </h2>
                    <span className="text-[0.8125rem] tabular-nums tracking-[-0.01em] leading-5 text-ink-3 select-none shrink-0 group-hover:text-ink-2 [transition:color_80ms_ease-out] whitespace-nowrap">
                      {formatDate(post.createdAt)}
                    </span>
                  </div>
                </Link>
              </div>
            )
          })}
          {/* End border */}
          {showEndBorder && (
            <div className="border-t border-line-2" />
          )}
        </ListSpotlight>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav aria-label="Article pages" className="grid grid-cols-[1fr_auto_1fr] items-center flex-1 py-8 select-none">
          {/* Previous Page Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous Page"
            className="justify-self-start hit-area inline-flex items-center gap-1 py-2 text-sm leading-5 text-ink-2 hover:text-ink disabled:invisible transition-colors duration-200 cursor-pointer active:scale-[0.97]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {/* Page Indicators */}
          <div className="flex items-center gap-1.5">
            {totalPages > 4 ? (
              <span className="text-sm tabular-nums text-ink-2">{currentPage} / {totalPages}</span>
            ) : (
              Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = pageNum === currentPage
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    aria-label={`Go to page ${pageNum}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-9 h-9 rounded-full text-sm leading-5 tabular-nums flex items-center justify-center transition-colors cursor-pointer active:scale-[0.97] ${
                      isActive
                        ? 'bg-black/5 dark:bg-white/10 text-ink font-semibold'
                        : 'text-ink-3 hover:text-ink hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })
            )}
          </div>

          {/* Next Page Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next Page"
            className="justify-self-end hit-area inline-flex items-center gap-1 py-2 text-sm leading-5 text-ink-2 hover:text-ink disabled:invisible transition-colors duration-200 cursor-pointer active:scale-[0.97]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      )}
    </div>
  )
}
