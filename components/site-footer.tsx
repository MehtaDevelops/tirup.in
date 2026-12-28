import Link from "next/link"
import type { ReactNode } from "react"
import CopyEmail from "@/components/copy-email"

interface SiteFooterProps {
  /** Optional page-specific line (for example the about page dedication). */
  note?: ReactNode
  compactTop?: boolean
}

/**
 * Portfolio footer. Identical structure to the blog footer: identity column
 * with the email, then a 3x2 link grid. Only the destinations differ.
 */
const FOOTER_LINKS: ReadonlyArray<{ label: string; href: string; external?: boolean }> = [
  // Row-major 2-column grid: left column = Writing / Blog / About / Contact,
  // right column = X (Twitter) / GitHub / LinkedIn.
  { label: "Writing", href: "/writing" },
  { label: "X (Twitter)", href: "https://x.com/TirupMehta", external: true },
  { label: "Blog", href: "https://blogs.tirup.in", external: true },
  { label: "GitHub", href: "https://github.com/TirupMehta", external: true },
  { label: "About", href: "/about" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/TirupMehta", external: true },
  { label: "Contact", href: "/contact" },
]

const linkClass =
  "w-fit text-sm leading-6 text-ink-2 transition-colors hover:text-ink"

const metaLinkClass =
  "transition-colors hover:text-ink"

export default function SiteFooter({ note, compactTop = false }: SiteFooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="reading-column">
        <div className={`border-t border-line-1 pb-10 ${compactTop ? "pt-6" : "pt-10"}`}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold leading-6 tracking-[-0.01em] text-ink">Tirup Mehta</p>
            <p className="max-w-sm text-sm leading-6 text-ink-2">
              Software engineer building secure, fast interfaces.
            </p>
            <CopyEmail
              email="contact@tirup.in"
              className="inline-block cursor-pointer text-sm leading-6 text-ink-2 underline decoration-ink-4 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink-3"
            />
            {note ? (
              <div className="pt-2 text-xs leading-5 text-ink-3 text-pretty">
                {note}
              </div>
            ) : null}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2">
            {FOOTER_LINKS.map(({ label, href, external }) =>
              external ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {label}
                </a>
              ) : (
                <Link key={label} href={href} className={linkClass}>
                  {label}
                </Link>
              )
            )}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line-2 pt-4 text-sm leading-6 text-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>© {currentYear} Tirup Mehta</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy" className={metaLinkClass}>Privacy</Link>
            <a href="https://blogs.tirup.in/feed.xml" className={metaLinkClass}>RSS</a>
            <a href="/llms.txt" className={metaLinkClass}>llms.txt</a>
            <a href="#main-content" className={`${metaLinkClass} group inline-flex items-center gap-1`}>
              Back to top
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 opacity-60 transition-[opacity,transform] duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px group-hover:opacity-100 motion-reduce:transition-none [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
              >
                <svg
                  className="-rotate-45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6.5 17.5 15 9" />
                  <path d="M9 6.5h8.5V15z" fill="currentColor" />
                </svg>
              </span>
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  )
}
