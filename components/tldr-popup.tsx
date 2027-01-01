"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"

interface TldrPopupProps {
  safeTldrHtml: string
}

export default function TldrPopup({ safeTldrHtml }: TldrPopupProps) {
  const [showTldr, setShowTldr] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('tldr-dismissed') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!safeTldrHtml || isDismissed) return
    
    const timer = setTimeout(() => {
      setShowTldr(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [safeTldrHtml, isDismissed])

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const handleDismiss = () => {
    if (closeTimer.current) return
    setIsClosing(true)
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350
    closeTimer.current = setTimeout(() => {
      setShowTldr(false)
      setIsDismissed(true)
      try { sessionStorage.setItem("tldr-dismissed", "1") } catch { /* storage may be unavailable */ }
    }, delay)
  }

  if (!showTldr) return null

  return (
    <div
      role="dialog"
      aria-label="TL;DR summary"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation()
          handleDismiss()
        }
      }}
      className={`fixed bottom-6 right-4 z-50 max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain w-[clamp(15rem,calc(50vw-22.5rem),20rem)] hidden md:block ${
        isClosing ? "animate-spring-slide-down" : "animate-spring-slide-up"
      }`}
    >
      <div
        className="border border-line-1 rounded-xl px-4 pt-2.5 pb-3.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
        style={{ backgroundColor: "var(--surface, var(--bg))" }}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-ink-3">TL;DR</span>
          <button
            onClick={handleDismiss}
            aria-label="Dismiss summary"
            className="flex h-6 w-6 -mr-1.5 items-center justify-center rounded-full text-ink-3 hover:text-ink hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
        {/* Render as plain text — tldr is never HTML (stored XSS fix) */}
        <p className="text-sm font-normal leading-[22px] text-ink-2 whitespace-pre-line">
          {safeTldrHtml}
        </p>
      </div>
    </div>
  )
}
