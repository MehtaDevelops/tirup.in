"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import ExpressionAvatar from "@/components/expression-avatar"
import ResumeModal from "@/components/resume-modal"
import { LinkIcon } from "@/components/inline-link-icons"
import { X } from "lucide-react"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

// ---------------------------------------------------------------------------
// Nav items: single source of truth
// ---------------------------------------------------------------------------
// Detail pages have their own breadcrumbs and theme control.
const HEADER_ROUTES = new Set([
  "/", "/work", "/skills", "/writing", "/about", "/privacy", "/contact", "/github",
  "/tools", "/tools/utm-builder", "/tool/qr", "/components", "/components/all",
])

const NAV_ITEMS = [
  { label: "Home",    href: "/" },
  { label: "Work",    href: "/work" },
  { label: "Skills",  href: "/skills" },
  { label: "Writing", href: "/writing" },
] as const

// ---------------------------------------------------------------------------
// NavLinks: plain text links.
//
// Rule (ADR-0002): no sliding pill, no background wash on hover or active.
// The active route is marked with color, and hover only
// darkens the text. Backgrounds under nav links are what broke this site
// before; do not reintroduce them.
// --------------------------------------------------------------------------- 
function NavLinks({ pathname }: { pathname: string }) {
  function isLinkActive(href: string) {
    if (href === "/writing") return pathname === "/writing" || pathname?.startsWith("/writing/")
    if (href === "/work") return pathname === "/work" || pathname?.startsWith("/projects/")
    return pathname === href
  }

  return (
    <nav aria-label="Primary" className="primary-nav flex items-center gap-4 max-[375px]:gap-2 sm:gap-6">
      {NAV_ITEMS.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={isLinkActive(href) ? "page" : undefined}
          className={[
            "hit-area py-1 text-base max-[360px]:text-sm font-normal leading-6 tracking-[-0.012em] select-none cursor-pointer whitespace-nowrap",
            isLinkActive(href)
              ? "text-ink"
              : "text-ink-3 hover:text-ink",
          ].join(" ")}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

// ---------------------------------------------------------------------------
// Main Header
// ---------------------------------------------------------------------------
export default function Header() {
  const pathname = usePathname()
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  if (!HEADER_ROUTES.has(pathname)) return null

  const handleDismissPopup = () => {
    try { localStorage.setItem("dismissedBlogPopup", "true") } catch { /* storage blocked */ }
    document.documentElement.setAttribute("data-banner", "off")
  }

  const isHome = pathname === "/"

  // Start fetching the PDF as soon as someone reaches for the Resume button,
  // so opening the preview paints immediately instead of waiting on the network.
  const warmResume = () => {
    if (typeof document === "undefined" || document.getElementById("resume-prefetch")) return
    const link = document.createElement("link")
    link.id = "resume-prefetch"
    link.rel = "prefetch"
    link.href = "/Resume_Tirup_Mehta.pdf"
    document.head.appendChild(link)
  }

  return (
    <>
      {/* ── Top notice banner ────────────────────────────────────────────── */}
      <div className="masthead-space">
        <div className="blog-banner w-full bg-black/[0.015] dark:bg-white/[0.01] border-b border-line-2 py-2.5 text-xs text-ink-3">
          <div className="reading-column flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex flex-wrap items-center gap-x-2 max-[350px]:gap-x-1 gap-y-1">
              <span className="font-semibold uppercase tracking-[0.1em] text-[#5b64b0] dark:text-accent">blogs</span>
              <span className="text-ink-4 select-none">/</span>
              <span>
                <span className="hidden sm:inline">Thoughts on development, design, and security. Read at </span>
                <span className="sm:hidden">Read thoughts at </span>
                <a
                  href="https://blogs.tirup.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-hover hover:text-accent dark:hover:text-white transition-colors font-medium"
                >
                  blogs.tirup.in
                </a>{" "}
                ↗
              </span>
            </div>
            <button
              onClick={handleDismissPopup}
              className="hit-area group p-1 rounded-full text-ink-4 hover:text-ink hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-150 shrink-0 cursor-pointer active:scale-[0.97]"
              aria-label="Dismiss banner"
            >
              <X size={13} className="transition-transform duration-200 group-hover:rotate-90" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Avatar + name ────────────────────────────────────────────────── */}
      <div className="masthead reading-column pb-0">
        <div className="relative top-[19px] flex items-center justify-between gap-x-2 min-[390px]:gap-x-4 gap-y-3 mb-4 md:mb-6 flex-wrap max-sm:min-h-[3.875rem]">
          <div className="flex items-center gap-3 max-[350px]:gap-2 sm:gap-4 min-w-0">
            <div data-author-face="" className="shrink-0"><ExpressionAvatar size={56} /></div>

            <div className="min-w-0">
              {isHome ? (
                <h1 data-author-name="" className="text-2xl max-[350px]:text-xl sm:text-3xl font-medium tracking-[-0.032em] text-ink leading-none sm:leading-none md:leading-none">
                  Tirup Mehta
                </h1>
              ) : (
                <p data-author-name="" className="text-2xl max-[350px]:text-xl sm:text-3xl font-medium tracking-[-0.032em] text-ink leading-none sm:leading-none md:leading-none">
                  Tirup Mehta
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsResumeOpen(true)}
            onPointerEnter={warmResume}
            onFocus={warmResume}
            className="hit-area group ml-auto inline-flex items-center gap-1 px-2 min-[390px]:pl-4 min-[390px]:pr-3 h-8 text-xs font-medium tracking-[0.005em] rounded-full border bg-transparent transition-all duration-150 select-none cursor-pointer shrink-0 active:scale-[0.97] border-line-1 hover:border-ink-4 hover:bg-black/5 dark:hover:bg-white/5 text-ink-2 hover:text-ink"
          >
            <span className="leading-none select-none">Resume</span>
            <LinkIcon name="arrow" />
          </button>
        </div>

        {/* ── Navigation tabs ─────────────────────────────────────────────── */}
        <div className="flex justify-between items-center gap-2 mb-6 md:mb-7 border-b border-line-1 pb-4 flex-nowrap *:relative *:top-2.5">
          <div className="min-w-0">
            <NavLinks pathname={pathname} />
          </div>

          {/* Theme switcher */}
          <AnimatedThemeToggler
            className="hit-area flex items-center justify-center w-8 h-8 rounded-full text-ink-3 hover:text-ink hover:bg-black/5 dark:hover:bg-white/5 border border-line-1 transition-all duration-150 cursor-pointer shrink-0 active:scale-[0.97]"
          />
        </div>
      </div>

      {/* ── Resume preview popup (inline, no auto-download) ── */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  )
}
