"use client"

import { useEffect, useState, type ReactNode } from "react"
import styles from "./project-demo.module.css"

export default function DraftPreview({ children }: { children: ReactNode }) {
  const [held, setHeld] = useState(false)
  const [keyboardUsed, setKeyboardUsed] = useState(false)

  useEffect(() => {
    const release = () => setHeld(false)
    function onKeyDown(event: KeyboardEvent) {
      if (event.code === "ControlRight") {
        if (!event.repeat) {
          setKeyboardUsed(true)
          setHeld(true)
        }
      }
    }

    function onKeyUp(event: KeyboardEvent) {
      if (event.code === "ControlRight") release()
    }

    function onVisibilityChange() {
      if (document.hidden) release()
    }

    window.addEventListener("keydown", onKeyDown, true)
    window.addEventListener("keyup", onKeyUp, true)
    window.addEventListener("blur", release)
    window.addEventListener("pagehide", release)
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      window.removeEventListener("keydown", onKeyDown, true)
      window.removeEventListener("keyup", onKeyUp, true)
      window.removeEventListener("blur", release)
      window.removeEventListener("pagehide", release)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [])

  return (
    <span
      className={styles.dictation}
      data-held={held || undefined}
      data-keyboard={keyboardUsed || undefined}
      onPointerEnter={() => { if (!held) setKeyboardUsed(false) }}
    >
      {children}
    </span>
  )
}
