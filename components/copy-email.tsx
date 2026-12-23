"use client"

import { useEffect, useRef, useState } from "react"

interface CopyEmailProps {
  email: string
  className?: string
}

/** Legacy copy path for browsers without the async Clipboard API. */
function legacyCopy(text: string): boolean {
  try {
    const ta = document.createElement("textarea")
    ta.value = text
    ta.setAttribute("readonly", "")
    ta.style.position = "absolute"
    ta.style.left = "-9999px"
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand("copy")
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

/**
 * Footer email link. mailto: does nothing on many desktops (no mail client
 * registered), so a click copies the address and confirms it beside the address.
 * If copying is impossible the browser falls back to the normal mailto: link.
 */
export default function CopyEmail({ email, className }: CopyEmailProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    let ok = false
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(email)
        ok = true
      } else {
        ok = legacyCopy(email)
      }
    } catch {
      ok = legacyCopy(email)
    }
    if (!ok) {
      window.location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <span className="relative inline-block">
      <a
        href={`mailto:${email}`}
        onClick={handleClick}
        className={className}
        data-tip="Click to copy"
      >
        {email}
      </a>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium leading-5 text-ink-2 transition-opacity duration-150 motion-reduce:transition-none ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        Copied
      </span>
    </span>
  )
}
