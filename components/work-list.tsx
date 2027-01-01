"use client"

import Image from "next/image"
import Link from "next/link"
import { createPortal } from "react-dom"
import { useCallback, useEffect, useRef, useState } from "react"
import ListSpotlight from "@/components/list-spotlight"
import type { WorkProject } from "@/lib/projects-data"

// Hover previews are a desktop affordance: they need a real hover-capable
// pointer and room to breathe. Touch and small screens get the plain list.
const DESKTOP_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (min-height: 260px)"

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
  // Mount only visited shots. Keep them decoded for quick reversals.
  const [visited, setVisited] = useState<string[]>([])
  const activeRef = useRef<string | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)
  const target = useRef(0)
  const current = useRef(0)
  const lastTime = useRef(0)
  const raf = useRef(0)
  const reduced = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      setEnabled(mq.matches)
      reduced.current = motion.matches
      if (!mq.matches || motion.matches) {
        cancelAnimationFrame(raf.current)
        raf.current = 0
        activeRef.current = null
        setActive(null)
      }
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

  // Time-based damping gives the same response at 60 and 120 Hz.
  const tick = useCallback((now: number) => {
    raf.current = 0
    const el = cardRef.current
    if (!el) return
    const dt = lastTime.current ? now - lastTime.current : 16
    lastTime.current = now
    const delta = target.current - current.current
    current.current += delta * (1 - Math.exp(-dt / 64))
    if (Math.abs(delta) < 0.25) current.current = target.current
    else raf.current = requestAnimationFrame(tick)
    el.style.transform = `translate3d(0, ${current.current}px, 0)`
  }, [])

  const place = (y: number) => {
    const el = cardRef.current
    if (!el) return
    // Leave the text completely clear. Only follow the vertical axis.
    const edge = 116
    target.current = Math.max(edge, Math.min(y, window.innerHeight - edge))
    if (!activeRef.current || reduced.current) {
      current.current = target.current
      el.style.transform = `translate3d(0, ${current.current}px, 0)`
    } else if (!raf.current) {
      lastTime.current = 0
      raf.current = requestAnimationFrame(tick)
    }
  }

  const show = useCallback((slug: string | null) => {
    if (slug) setVisited(prev => prev.includes(slug) ? prev : [...prev, slug])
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
    if (reduced.current && activeRef.current === slug) return
    place(event.clientY)
    if (activeRef.current !== slug) show(slug)
  }

  const onFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!enabled || !event.target.matches(":focus-visible")) return
    const row = (event.target as Element).closest<HTMLElement>("[data-slug]")
    const slug = row?.dataset.slug ?? null
    if (!row || !slug || !previews.includes(slug)) return
    const rect = row.getBoundingClientRect()
    place(rect.top + rect.height / 2)
    show(slug)
  }

  const hide = useCallback(() => {
    cancelAnimationFrame(raf.current)
    raf.current = 0
    if (activeRef.current) show(null)
  }, [show])

  useEffect(() => {
    if (!enabled) return
    window.addEventListener("scroll", hide, { passive: true })
    window.addEventListener("resize", hide)
    window.addEventListener("blur", hide)
    return () => {
      window.removeEventListener("scroll", hide)
      window.removeEventListener("resize", hide)
      window.removeEventListener("blur", hide)
    }
  }, [enabled, hide])

  return (
    <div
      onKeyDown={(e) => { if (e.key === "Escape") hide() }}
      onPointerMove={onPointerMove}
      onPointerLeave={hide}
      onFocus={onFocus}
      onBlur={hide}
    >
      <ListSpotlight className="flex flex-col list-hover-group">
        {projects.map((project, index) => {
          const host = hostOf(project)
          return (
            <div key={project.slug} className="relative">
              <Link
                href={`/projects/${project.slug}`}
                transitionTypes={["detail-open"]}
                data-slug={project.slug}
                className={[
                  "group block",
                  index === 0 ? "pb-4" : index === projects.length - 1 ? "pt-4 pb-0" : "py-4",
                  index > 0 ? "border-t border-line-2" : "",
                  // Press feedback is transform-only: no background wash on
                  // hover, ever (ADR-0002). Hover is spoken through the
                  // group-hover text colors inside the row.
                ].join(" ")}
                suppressHydrationWarning
              >
                <div className="flex items-baseline justify-between gap-2 sm:gap-4">
                  <div className="flex min-w-0 flex-1 flex-col gap-y-1">
                    <h2 className="row-title text-lg font-semibold tracking-[-0.025em] leading-7 group-hover:text-accent [transition:color_80ms_ease-out]">
                      {project.title}
                    </h2>
                    <span className="min-w-0 text-[0.9375rem] leading-6 font-normal text-ink-2 group-hover:text-ink-2 [transition:color_80ms_ease-out]">
                      {project.description}
                    </span>
                  </div>
                  {host && (
                    <span className="hidden sm:block shrink-0 whitespace-nowrap text-[0.8125rem] leading-5 text-ink-3 group-hover:text-ink-2 [transition:color_80ms_ease-out]">
                      {host}
                    </span>
                  )}
                </div>
              </Link>
            </div>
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
          className="work-preview pointer-events-none fixed top-0 z-50"
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-lg border border-line-1 bg-white dark:bg-neutral-900"
            style={{
              opacity: active ? 1 : 0,
              transform: active ? "scale(1)" : "scale(0.975)",
              transition:
                "opacity var(--motion-feedback), transform 210ms var(--ease-settle)",
            }}
          >
            {projects
              .filter((project) => visited.includes(project.slug))
              .map((project) => {
                const hasDark = darkPreviews.includes(project.slug)
                const style = {
                  opacity: active === project.slug ? 1 : 0,
                  transition: "opacity 140ms ease-out",
                }
                return (
                  <span key={project.slug} className="absolute inset-0">
                    <Image
                      src={`/work/${project.slug}-sm.webp`}
                      alt=""
                      fill
                      sizes="320px"
                      loading="lazy"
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
                        loading="lazy"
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
