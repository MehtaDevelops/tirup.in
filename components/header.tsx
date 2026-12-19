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
// The active route is marked with color only (black vs zinc), and hover only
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
    <nav className="flex items-center gap-4 sm:gap-6">
      {NAV_ITEMS.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          style={{ transition: "color 160ms ease-out" }}
          className={[
            "hit-area py-1 text-base font-medium leading-6 tracking-[-0.012em] select-none cursor-pointer whitespace-nowrap",
            isLinkActive(href)
              ? "text-black dark:text-white"
              : "text-black/45 dark:text-white/45 hover:text-black dark:hover:text-white",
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
      <div className="blog-banner w-full bg-black/[0.015] dark:bg-white/[0.01] border-b border-black/5 dark:border-white/5 py-2.5 text-xs text-black/55 dark:text-white/50">
          <div className="max-w-4xl mx-auto w-full px-6 md:px-20 flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold uppercase tracking-[0.1em] text-[#5b64b0] dark:text-accent">blogs</span>
              <span className="text-black/20 dark:text-white/20 select-none">/</span>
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
              className="hit-area group p-1 rounded-full text-black/35 dark:text-white/35 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-150 shrink-0 cursor-pointer active:scale-[0.97]"
              aria-label="Dismiss banner"
            >
              <X size={13} className="transition-transform duration-200 group-hover:rotate-90" />
            </button>
          </div>
        </div>

      {/* ── Avatar + name ────────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto w-full px-6 md:px-20 pt-6 md:pt-28 pb-0">
        <div className="flex items-center justify-between gap-x-4 gap-y-3 mb-4 md:mb-6 flex-wrap">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <ExpressionAvatar size={56} />

            <div className="min-w-0">
              {isHome ? (
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.025em] text-black dark:text-white leading-none">
                  Tirup Mehta
                </h1>
              ) : (
                <p className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.025em] text-black dark:text-white leading-none">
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
            className="hit-area group ml-auto inline-flex items-center gap-1 pl-4 pr-3 h-8 text-xs font-medium tracking-[0.005em] rounded-full border bg-transparent transition-all duration-150 select-none cursor-pointer shrink-0 active:scale-[0.97] border-[rgba(43,43,34,0.18)] hover:border-[rgba(43,43,34,0.34)] hover:bg-[rgba(43,43,34,0.05)] text-[rgba(43,43,34,0.72)] hover:text-black dark:border-[rgba(255,255,255,0.09)] dark:hover:border-[rgba(255,255,255,0.18)] dark:hover:bg-[rgba(255,255,255,0.05)] dark:text-[rgba(245,242,234,0.7)] dark:hover:text-white"
          >
            <span className="leading-none select-none">Resume</span>
            <LinkIcon name="arrow" />
          </button>
        </div>

        {/* ── Navigation tabs ─────────────────────────────────────────────── */}
        <div className="flex justify-between items-center gap-4 mb-4 border-b border-black/5 dark:border-white/5 pb-4 flex-nowrap">
          <div className="min-w-0">
            <NavLinks pathname={pathname} />
          </div>

          {/* Theme switcher */}
          <AnimatedThemeToggler
            variant="circle"
            className="hit-area flex items-center justify-center w-8 h-8 rounded-full text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 border border-black/5 dark:border-white/5 transition-all duration-150 cursor-pointer shrink-0 active:scale-[0.97]"
          />
        </div>
      </div>

      {/* ── Resume preview popup (inline, no auto-download) ── */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  )
}
