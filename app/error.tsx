"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, RotateCw } from "lucide-react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[Global Error Boundary Caught]", error)
  }, [error])

  return (
    <main className="min-h-dvh flex flex-col max-w-4xl mx-auto w-full px-6 md:px-20 pt-16 md:pt-24 pb-10 text-[#2b2b22] dark:text-[#f5f2ea]">
      <div className="max-w-xl w-full reveal-in">
        <span className="eyebrow">
          System Signal Interrupted
        </span>

        <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.06]">
          Unable to complete request.
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed text-ink-2 max-w-md">
          An unexpected glitch occurred while rendering this page. You can reload or navigate back home.
        </p>

        <div className="mt-6 pt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => reset()}
            className="hit-area inline-flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border border-line-2 hover:border-ink-4 bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.05] dark:hover:bg-white/[0.05] rounded-full text-ink-2 hover:text-ink transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            <RotateCw size={12} />
            <span>Reload</span>
          </button>
          <Link
            href="/"
            className="hit-area inline-flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border border-line-2 hover:border-ink-4 bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.05] dark:hover:bg-white/[0.05] rounded-full text-ink-2 hover:text-ink transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            <ArrowLeft size={12} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
