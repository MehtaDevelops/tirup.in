import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { ProjectShot } from "@/lib/project-shots"

interface ProjectFigureProps {
  title: string
  shot: ProjectShot
  /** Link target (the live project). Omit for a non-clickable figure. */
  href?: string
  /** Shown bottom right, e.g. the project's domain. */
  caption?: string
}

// Viewfinder brackets that sit just outside the image corners.
const CORNERS = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
]

/**
 * Project hero screenshot: a hairline-framed image with corner brackets and a
 * small caption. Flat on purpose: no shadow, no blur, square corners. Served
 * unoptimized so the pre-encoded WebP stays pixel-sharp at any pixel density.
 */
export default function ProjectFigure({ title, shot, href, caption }: ProjectFigureProps) {
  const frame = (
    <div className="relative p-3 md:p-4">
      {CORNERS.map((corner) => (
        <span
          key={corner}
          aria-hidden="true"
          className={`pointer-events-none absolute h-3.5 w-3.5 border-black/50 dark:border-white/50 ${corner}`}
        />
      ))}
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-black/15 bg-white dark:border-white/15 dark:bg-neutral-900">
        <Image
          src={shot.light}
          alt={`${title} screenshot`}
          fill
          priority
          unoptimized
          sizes="(min-width: 896px) 736px, 100vw"
          className={`object-cover object-top${shot.dark ? " dark:hidden" : ""}`}
        />
        {shot.dark && (
          <Image
            src={shot.dark}
            alt={`${title} screenshot, dark theme`}
            fill
            priority
            unoptimized
            sizes="(min-width: 896px) 736px, 100vw"
            className="hidden object-cover object-top dark:block"
          />
        )}
      </div>
    </div>
  )

  return (
    <figure className="mb-10">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`} className="block">
          {frame}
        </a>
      ) : (
        frame
      )}
      {/* Same pieces as the rest of the page: tracked section label on the
          left, a "Live Demo"-style link on the right. */}
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/45 dark:text-white/45 select-none">
          Preview
        </span>
        {href && caption && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-0 inline-flex items-center gap-1 text-sm md:text-base font-light text-black/45 dark:text-white/45 hover:text-black dark:hover:text-white transition-colors"
          >
            <span className="link-hover pb-0.5 truncate">{caption}</span>
            <ArrowUpRight size={12} className="shrink-0 opacity-40 group-hover:opacity-100 icon-arrow-hover" />
          </a>
        )}
      </figcaption>
    </figure>
  )
}
