import Link from "next/link"
import type { ReactNode } from "react"
import CopyEmail from "@/components/copy-email"

interface SiteFooterProps {
  /** Optional page-specific line (for example the about page dedication). */
  note?: ReactNode
}

/**
 * Portfolio footer. Identical structure to the blog footer: identity column
 * with the email, then a 3x2 link grid. Only the destinations differ.
 */
const FOOTER_LINKS: ReadonlyArray<{ label: string; href: string; external?: boolean }> = [
  // Row-major 2-column grid: left column = Writing / Blog / About / Contact,
  // right column = X / GitHub / LinkedIn.
  { label: "Writing", href: "/writing" },
  { label: "X", href: "https://x.com/TirupMehta", external: true },
  { label: "Blog", href: "https://blogs.tirup.in", external: true },
  { label: "GitHub", href: "https://github.com/TirupMehta", external: true },
  { label: "About", href: "/about" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/TirupMehta", external: true },
  { label: "Contact", href: "/contact" },
]

const linkClass =
  "w-fit text-sm leading-6 text-black/60 transition-colors hover:text-black dark:text-white/55 dark:hover:text-white"

const metaLinkClass =
  "transition-colors hover:text-black dark:hover:text-white"

export default function SiteFooter({ note }: SiteFooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="mx-auto w-full max-w-4xl px-6 md:px-20">
        <div className="border-t border-black/10 py-10 dark:border-white/10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold leading-6 tracking-[-0.01em] text-black dark:text-white">Tirup Mehta</p>
            <p className="max-w-sm text-sm leading-6 text-black/60 dark:text-white/55">
              Software engineer building secure, fast interfaces.
            </p>
            <CopyEmail
              email="contact@tirup.in"
              className="inline-block cursor-pointer text-sm leading-6 text-black/60 underline decoration-black/20 underline-offset-4 transition-colors hover:text-black hover:decoration-black/40 dark:text-white/55 dark:decoration-white/20 dark:hover:text-white dark:hover:decoration-white/40"
            />
            {note ? (
              <div className="pt-2 text-xs leading-5 text-black/40 dark:text-white/45 text-pretty">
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

        <div className="mt-8 flex flex-col gap-3 border-t border-black/5 pt-4 text-xs text-black/40 dark:border-white/5 dark:text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>© {currentYear} Tirup Mehta</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy" className={metaLinkClass}>Privacy</Link>
            <a href="/llms.txt" className={metaLinkClass}>llms.txt</a>
            <a href="#main-content" className={`${metaLinkClass} group inline-flex items-center gap-1`}>
              Back to top
              <span
                aria-hidden="true"
                className="inline-block h-3 w-3 opacity-60 transition-[opacity,transform] duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px group-hover:opacity-100 motion-reduce:transition-none [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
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
