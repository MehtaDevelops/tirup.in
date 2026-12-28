/// <reference types="react/canary" />
"use client"

import { useLayoutEffect, useRef, ViewTransition } from "react"
import { usePathname } from "next/navigation"

// The name and avatar travel between pages only when the reader can see them.
function authorIsAway() {
  const face = document.querySelector(".route-shell [data-author-face]")
  return !face || face.getBoundingClientRect().bottom <= 0
}

function markAuthor() {
  document.documentElement.toggleAttribute("data-author-away", authorIsAway())
}

export default function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const current = useRef(pathname)
  const shell = useRef<HTMLDivElement>(null)
  const pending = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    current.current = pathname
    pending.current?.()
  }, [pathname])

  useLayoutEffect(() => {
    // Capture phase: before Link starts the navigation.
    document.addEventListener("click", markAuthor, true)
    return () => document.removeEventListener("click", markAuthor, true)
  }, [])

  useLayoutEffect(() => {
    if (!document.startViewTransition) return
    let cancel: (() => void) | undefined

    function onHistory() {
      cancel?.()
      const page = shell.current
      if (!page || document.hidden || location.pathname === current.current ||
          matchMedia("(prefers-reduced-motion: reduce)").matches) return

      markAuthor()

      // Next can commit a cached history entry before the browser takes its
      // first snapshot. Hold the outgoing pixels for that frame only. The
      // actual page stays in flow so native focus and scroll restoration work.
      const outgoing = page.cloneNode(true) as HTMLElement
      outgoing.inert = true
      outgoing.setAttribute("aria-hidden", "true")
      outgoing.querySelectorAll("script, iframe, video, audio, [hidden]").forEach(el => el.remove())
      outgoing.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"))
      outgoing.style.cssText = `position:fixed;inset-inline:0;top:${page.getBoundingClientRect().top}px;pointer-events:none`
      const root = document.documentElement
      root.dataset.routeHistory = page.querySelector(".masthead") ? "enter" : "return"
      page.dataset.capturing = ""
      document.body.append(outgoing)

      const reveal = () => {
        outgoing.remove()
        delete page.dataset.capturing
      }
      // Going back can land far down the page, where the name would otherwise
      // fly off above the screen. The browser may restore scroll before or just
      // after the new page is captured, so check at both moments.
      const settle = () => {
        if (cancel === stop) root.toggleAttribute("data-author-leaves", authorIsAway())
      }
      const ready = new Promise<void>(resolve => { pending.current = resolve })
      const transition = document.startViewTransition(async () => {
        await ready
        if (cancel === stop) reveal()
      })
      function stop() {
        transition.skipTransition()
        pending.current?.()
        cleanup()
      }
      const timer = window.setTimeout(stop, 700)
      function cleanup() {
        clearTimeout(timer)
        if (cancel !== stop) return
        reveal()
        cancel = undefined
        pending.current = null
        window.removeEventListener("scroll", settle)
        delete root.dataset.routeHistory
        root.removeAttribute("data-author-leaves")
      }
      cancel = stop
      window.addEventListener("scroll", settle, { passive: true })
      transition.ready.then(() => {
        clearTimeout(timer)
        settle()
      }, cleanup)
      transition.finished.then(cleanup, cleanup)
    }

    window.addEventListener("popstate", onHistory, true)
    return () => {
      window.removeEventListener("popstate", onHistory, true)
      cancel?.()
    }
  }, [])

  return (
    <ViewTransition
      default="none"
      update={{ "detail-open": "detail", "detail-close": "return", "detail-next": "next-detail", default: "route" }}
    >
      <div ref={shell} className="route-shell min-h-dvh flex flex-col" data-route={pathname}>
        {children}
      </div>
    </ViewTransition>
  )
}
