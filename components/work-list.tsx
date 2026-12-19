"use client"

import Image from "next/image"
import Link from "next/link"
import { createPortal } from "react-dom"
import { useCallback, useEffect, useRef, useState } from "react"
import ListSpotlight from "@/components/list-spotlight"
import TextWithBlur from "@/components/text-with-blur"
import type { WorkProject } from "@/lib/projects-data"

const CARD_W = 320
const CARD_H = 200
const GAP = 28
const EDGE = 16

// Hover previews are a desktop affordance: they need a real hover-capable
// pointer and room to breathe. Touch and small screens get the plain list.
const DESKTOP_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px)"

function hostOf(project: WorkProject): string {
  if (!project.liveUrl) return ""
  try {
    return new URL(project.liveUrl).host.replace(/^www\./, "")
  } catch {
    return ""
  }
}

interface WorkListProps {
  projects: WorkProject[]
  /** Slugs that have a screenshot at /work/<slug>-sm.webp. */
  previews: string[]
  /** Subset of previews that also have a dark-theme shot at /work/<slug>-dark-sm.webp. */
  darkPreviews?: string[]
}

export default function WorkList({ projects, previews, darkPreviews = [] }: WorkListProps) {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const activeRef = useRef<string | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const raf = useRef(0)
  const reduced = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      setEnabled(mq.matches)
      reduced.current = motion.matches
      if (!mq.matches) setActive(null)
    }
    sync()
    mq.addEventListener("change", sync)
    motion.addEventListener("change", sync)
    return () => {
      mq.removeEventListener("change", sync)
      motion.removeEventListener("change", sync)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  const tick = useCallback(() => {
    const el = cardRef.current
    if (!el) {
      raf.current = 0
      return
    }
    const ease = reduced.current ? 1 : 0.2
    current.current.x += (target.current.x - current.current.x) * ease
    current.current.y += (target.current.y - current.current.y) * ease
    el.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`
    const settled =
      Math.abs(target.current.x - current.current.x) < 0.3 &&
      Math.abs(target.current.y - current.current.y) < 0.3
    raf.current = settled ? 0 : requestAnimationFrame(tick)
  }, [])

  const place = useCallback(
    (x: number, y: number, snap: boolean) => {
      let px = x + GAP
      if (px + CARD_W > window.innerWidth - EDGE) px = x - GAP - CARD_W
      const py = Math.min(Math.max(y - CARD_H / 2, EDGE), window.innerHeight - CARD_H - EDGE)
      target.current = { x: px, y: py }
      if (snap) current.current = { x: px, y: py }
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    },
    [tick],
  )

  const show = useCallback((slug: string | null) => {
    activeRef.current = slug
    setActive(slug)
  }, [])

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== "mouse") return
    const row = (event.target as Element).closest<HTMLElement>("[data-slug]")
    const slug = row?.dataset.slug ?? null
    if (!slug || !previews.includes(slug)) {
      if (activeRef.current) show(null)
      return
    }
    place(event.clientX, event.clientY, activeRef.current === null)
    if (activeRef.current !== slug) show(slug)
  }

  const onFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!enabled) return
    const row = (event.target as Element).closest<HTMLElement>("[data-slug]")
    const slug = row?.dataset.slug ?? null
    if (!row || !slug || !previews.includes(slug)) return
    const rect = row.getBoundingClientRect()
    place(rect.left + rect.width * 0.55, rect.top + rect.height / 2, activeRef.current === null)
    show(slug)
  }

  const hide = useCallback(() => {
    if (activeRef.current) show(null)
  }, [show])

  useEffect(() => {
    if (!enabled) return
    window.addEventListener("scroll", hide, { passive: true })
    return () => window.removeEventListener("scroll", hide)
  }, [enabled, hide])

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={hide} onFocus={onFocus} onBlur={hide}>
      <ListSpotlight className="flex flex-col list-hover-group">
        {projects.map((project, index) => {
          const host = hostOf(project)
          return (
            <TextWithBlur key={project.slug} delay={Math.min(index * 35, 140)}>
              <Link
                href={`/projects/${project.slug}`}
                data-slug={project.slug}
                className={[
                  "group block",
                  index === 0 ? "pb-4" : index === projects.length - 1 ? "pt-4 pb-0" : "py-4",
                  index > 0 ? "border-t border-black/10 dark:border-white/10" : "",
                  // Press feedback is transform-only: no background wash on
                  // hover, ever (ADR-0002). Hover is spoken through the
                  // group-hover text colors inside the row.
                  "[transition:transform_100ms_cubic-bezier(0.16,1,0.3,1)]",
                  "active:scale-[0.99]",
                ].join(" ")}
                suppressHydrationWarning
              >
                <div className="flex items-baseline justify-between gap-2 sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-baseline gap-x-2">
                    <h2 className="shrink-0 text-base font-medium leading-6 tracking-[-0.012em] text-black dark:text-white group-hover:text-accent [transition:color_80ms_ease-out]">
                      {project.title}
                    </h2>
                    <span className="shrink-0 text-black/20 dark:text-white/20 select-none font-normal">/</span>
                    {/* Truncate only on desktop (lg+). Below that the description
                        wraps in place of being chopped mid-sentence. */}
                    <span className="min-w-0 lg:truncate text-sm leading-6 font-normal text-black/60 dark:text-white/55 group-hover:text-black/80 dark:group-hover:text-white/75 [transition:color_80ms_ease-out]">
                      {project.description}
                    </span>
                  </div>
                  {host && (
                    <span className="hidden sm:block shrink-0 whitespace-nowrap tabular-nums text-xs leading-4 text-black/45 dark:text-white/50 group-hover:text-black/60 dark:group-hover:text-white/60 [transition:color_80ms_ease-out]">
                      {host}
                    </span>
                  )}
                </div>
              </Link>
            </TextWithBlur>
          )
        })}
      </ListSpotlight>

      {enabled &&
        createPortal(
        // Portaled to <body>: an ancestor with a transform or filter would
        // otherwise become the containing block for this fixed card.
        <div
          ref={cardRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-50 will-change-transform"
          style={{ width: CARD_W, height: CARD_H }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-[3px] border border-black/20 bg-white dark:border-white/20 dark:bg-neutral-900"
            style={{
              opacity: active ? 1 : 0,
              transform: active ? "scale(1)" : "scale(0.94)",
              transition:
                "opacity 160ms ease-out, transform 220ms cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {projects
              .filter((project) => previews.includes(project.slug))
              .map((project) => {
                const hasDark = darkPreviews.includes(project.slug)
                const style = {
                  opacity: active === project.slug ? 1 : 0,
                  transition: "opacity 140ms ease-out",
                }
                return (
                  <span key={project.slug}>
                    <Image
                      src={`/work/${project.slug}-sm.webp`}
                      alt=""
                      fill
                      sizes="320px"
                      loading="eager"
                      unoptimized
                      className={`object-cover object-top${hasDark ? " dark:hidden" : ""}`}
                      style={style}
                    />
                    {hasDark && (
                      <Image
                        src={`/work/${project.slug}-dark-sm.webp`}
                        alt=""
                        fill
                        sizes="320px"
                        loading="eager"
                        unoptimized
                        className="hidden object-cover object-top dark:block"
                        style={style}
                      />
                    )}
                  </span>
                )
              })}
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
