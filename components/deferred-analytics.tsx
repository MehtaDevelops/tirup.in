"use client"

import { useEffect } from "react"

/**
 * Starts Google Tag Manager and Google Analytics (and, through the tag,
 * Clarity) once a real person is on the page, instead of during page load.
 *
 * Avoid evaluating the tags in the middle of the first scroll or hover.
 * The inline queue keeps early events. Continuous input cannot postpone
 * startup indefinitely, and passive readers retain the 15 second fallback.
 */

const QUIET_MS = 450
const MAX_WAIT_MS = 3000
const FALLBACK_MS = 15_000
const EVENTS = ["pointermove", "pointerdown", "keydown", "touchstart", "scroll", "wheel"] as const

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

export default function DeferredAnalytics({ gtmId, gaId }: { gtmId: string; gaId: string }) {
  useEffect(() => {
    let started = false
    let quietTimer: number | undefined
    let lastInput = 0
    let deadline = 0

    function checkQuiet() {
      const remaining = Math.min(deadline, lastInput + QUIET_MS) - performance.now()
      if (remaining <= 0) start()
      else quietTimer = window.setTimeout(checkQuiet, remaining)
    }

    function onInput() {
      lastInput = performance.now()
      // Only update a timestamp on subsequent high-frequency events.
      if (quietTimer !== undefined) return
      deadline = lastInput + MAX_WAIT_MS
      quietTimer = window.setTimeout(checkQuiet, QUIET_MS)
    }

    const stopListening = () => {
      for (const type of EVENTS) window.removeEventListener(type, onInput, true)
      window.clearTimeout(quietTimer)
      window.clearTimeout(timer)
    }

    function start() {
      if (started) return
      started = true
      stopListening()
      const w = window as AnalyticsWindow

      // Google Tag Manager
      w.dataLayer = w.dataLayer || []
      w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" })
      const gtm = document.createElement("script")
      gtm.async = true
      gtm.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`
      document.head.appendChild(gtm)

      // Google Analytics (gtag.js). Respect Do Not Track / denied consent for
      // the config call, exactly as before.
      const ga = document.createElement("script")
      ga.async = true
      ga.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
      document.head.appendChild(ga)
      try {
        if (navigator.doNotTrack === "1" || localStorage.getItem("analytics-consent") === "denied") {
          /* respect privacy */
        } else if (typeof w.gtag === "function") {
          w.gtag("js", new Date())
          w.gtag("config", gaId, { anonymize_ip: true })
        }
      } catch {
        /* ignore */
      }
    }

    for (const type of EVENTS) window.addEventListener(type, onInput, { passive: true, capture: true })
    const timer = window.setTimeout(start, FALLBACK_MS)

    return stopListening
  }, [gtmId, gaId])

  return null
}
