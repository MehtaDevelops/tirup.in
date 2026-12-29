import Link from 'next/link'
import ListSpotlight from '@/components/list-spotlight'

export interface PostSummary {
  slug: string
  title: string
  createdAt: string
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

export function WritingList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return (
      <div className="py-8">
        <p className="text-sm leading-6 text-ink-3">No articles published yet.</p>
      </div>
    )
  }

  return (
    <div id="blog-posts-list">
      <ListSpotlight className="flex flex-col list-hover-group">
        {posts.map((post, index) => {
          return (
            <div key={post.slug} className="relative">
              <Link
                transitionTypes={["detail-open"]}
                href={`/writing/${post.slug}`}
                className={[
                  "group block",
                  // The first row hugs the intro line: its top padding would
                  // read as dead space under the list introduction.
                  index === 0 ? "pb-4" : index === posts.length - 1 ? "pt-4 pb-0" : "py-4",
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
      </ListSpotlight>
    </div>
  )
}
