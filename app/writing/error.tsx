"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, RotateCw } from "lucide-react"

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[Blog Error Boundary Caught]", error)
  }, [error])

  const actionClass =
    "hit-area inline-flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border border-line-2 hover:border-ink-4 bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.05] dark:hover:bg-white/[0.05] rounded-full text-ink-2 hover:text-ink transition-all duration-150 active:scale-[0.97] cursor-pointer"

  return (
    <main className="min-h-dvh flex flex-col max-w-4xl mx-auto w-full px-6 md:px-20 pt-16 md:pt-24 pb-10 text-[#2b2b22] dark:text-[#f5f2ea]">
      <div className="max-w-xl w-full reveal-in">
        <span className="eyebrow">
          Temporary Sync Error
        </span>

        <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.06]">
          Article stream momentarily interrupted.
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed text-ink-2 max-w-md">
          We encountered an issue syncing this article. Reload to try again or return to writing archives.
        </p>

        <div className="mt-6 pt-4 flex flex-wrap items-center gap-3">
          <button onClick={() => reset()} className={actionClass}>
            <RotateCw size={12} aria-hidden="true" />
            <span>Reload</span>
          </button>
          <Link href="/writing" className={actionClass}>
            <ArrowLeft size={12} aria-hidden="true" />
            <span>All Articles</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
