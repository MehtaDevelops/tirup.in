/// <reference types="react/canary" />
"use client"

import { useLayoutEffect, useRef, ViewTransition } from "react"
import { usePathname } from "next/navigation"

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
    if (!document.startViewTransition) return
    let cancel: (() => void) | undefined

    function onHistory() {
      cancel?.()
      const page = shell.current
      if (!page || document.hidden || location.pathname === current.current ||
          matchMedia("(prefers-reduced-motion: reduce)").matches) return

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
        delete root.dataset.routeHistory
      }
      cancel = stop
      transition.ready.then(() => clearTimeout(timer), cleanup)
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
