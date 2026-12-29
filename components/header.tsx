"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import ExpressionAvatar from "@/components/expression-avatar"
import ResumeModal from "@/components/resume-modal"
import { ArrowUpRight, X } from "lucide-react"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

// ---------------------------------------------------------------------------
// Nav items: single source of truth
// ---------------------------------------------------------------------------
// Detail pages have their own breadcrumbs and theme control.
const HEADER_ROUTES = new Set([
  "/", "/work", "/skills", "/writing", "/about", "/contact", "/github",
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
    if (href === "/writing") return pathname === "/writing" || pathname.startsWith("/writing/")
    if (href === "/work") return pathname === "/work" || pathname.startsWith("/projects/")
    return pathname === href
  }

  return (
    <nav aria-label="Primary" className="primary-nav">
      {NAV_ITEMS.map(({ label, href }) => (
        <Link key={href} href={href} aria-current={isLinkActive(href) ? "page" : undefined}>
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

      <header className="masthead reading-column">
        <div className="masthead-identity">
          <div className="masthead-brand">
            <div data-author-face="" className="shrink-0"><ExpressionAvatar size={56} /></div>
            {isHome ? (
              <h1 data-author-name="" className="masthead-name">Tirup Mehta</h1>
            ) : (
              <p data-author-name="" className="masthead-name">Tirup Mehta</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsResumeOpen(true)}
            onPointerEnter={warmResume}
            onFocus={warmResume}
            className="masthead-control masthead-resume hit-area"
          >
            Resume <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
        <div className="masthead-navigation">
          <NavLinks pathname={pathname} />
          <AnimatedThemeToggler className="masthead-control masthead-theme hit-area" />
        </div>
      </header>

      {/* ── Resume preview popup (inline, no auto-download) ── */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  )
}
