"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { copyText } from "@/lib/utils"

/**
 * Copy-to-clipboard pill rendered with the exact border-pill treatment of the
 * writing page ("Read all blogs"), so every action button on the site shares
 * one visual system. The icon swaps to a check on a successful copy.
 */
export default function CopyCommand({
  command,
  label = "Copy",
}: {
  command: string
  label?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await copyText(command)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : `Copy: ${command}`}
      className="hit-area group inline-flex items-center gap-1 pl-4 pr-3 h-8 text-xs font-medium tracking-[0.005em] rounded-full border bg-transparent transition-all duration-150 select-none cursor-pointer shrink-0 active:scale-[0.97] border-line-1 hover:border-ink-4 hover:bg-black/5 dark:hover:bg-white/5 text-ink-2 hover:text-ink"
    >
      <span className="leading-none select-none whitespace-nowrap">{label}</span>
      {copied ? (
        <Check size={13} className="text-emerald-500 dark:text-emerald-400" />
      ) : (
        <Copy size={13} className="opacity-70" />
      )}
    </button>
  )
}
