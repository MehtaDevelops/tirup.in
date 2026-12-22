"use client"

import { useEffect, useRef } from "react"

interface BlogContentRendererProps {
  html: string
}

export function BlogContentRenderer({ html }: BlogContentRendererProps) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const preElements = container.querySelectorAll("pre")
    const cleanups: (() => void)[] = []

    preElements.forEach((pre) => {
      // Check if copy button is already attached
      if (pre.querySelector(".code-copy-btn")) return

      pre.style.position = "relative"

      const codeElement = pre.querySelector("code")

      // Extract and display language badge if available (e.g. "typescript", "tsx", "bash", "json")
      let lang = ""
      if (codeElement?.className) {
        const match = codeElement.className.match(/(?:lang|language)-([a-zA-Z0-9_-]+)/i)
        if (match) lang = match[1]
      }
      if (!lang) {
        lang = pre.getAttribute("data-language") || pre.getAttribute("data-lang") || codeElement?.getAttribute("data-language") || ""
      }
      if (!lang && codeElement?.innerText) {
        const codeText = codeElement.innerText.trim()
        if (codeText.startsWith("import ") || codeText.startsWith("export ") || codeText.startsWith("interface ") || codeText.startsWith("const ") || codeText.startsWith("type ")) {
          lang = "typescript"
        } else if (codeText.startsWith("curl ") || codeText.startsWith("npm ") || codeText.startsWith("pnpm ") || codeText.startsWith("bun ") || codeText.startsWith("git ")) {
          lang = "bash"
        }
      }

      if (lang && !pre.querySelector(".code-lang-label")) {
        const langBadge = document.createElement("span")
        langBadge.className = "code-lang-label"
        langBadge.setAttribute("aria-hidden", "true")
        langBadge.textContent = lang.toLowerCase()
        pre.appendChild(langBadge)
        cleanups.push(() => langBadge.remove())
      }

      // Create copy button
      const button = document.createElement("button")
      button.type = "button"
      button.className = "code-copy-btn"
      button.setAttribute("aria-label", "Copy code to clipboard")
      button.setAttribute("title", "Copy code")

      button.innerHTML = `
        <svg aria-hidden="true" class="copy-icon transition-transform duration-150" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
        </svg>
        <svg aria-hidden="true" class="check-icon hidden text-emerald-500 dark:text-emerald-400 transition-transform duration-150" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      `

      // Preserve focus when the clipboard API is unavailable or denied.
      const copyFallback = (text: string): boolean => {
        const previousFocus = document.activeElement
        const textarea = document.createElement("textarea")
        textarea.value = text
        textarea.readOnly = true
        textarea.style.position = "fixed"
        textarea.style.left = "-9999px"
        document.body.appendChild(textarea)
        try {
          textarea.select()
          return document.execCommand("copy")
        } catch {
          return false
        } finally {
          textarea.remove()
          if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true })
        }
      }

      let timeoutId: ReturnType<typeof setTimeout> | null = null
      let mounted = true

      const handleCopy = async (event: Event) => {
        event.preventDefault()
        event.stopPropagation()
        const source = codeElement ?? pre.cloneNode(true) as HTMLElement
        if (!codeElement) source.querySelectorAll(".code-copy-btn, .code-lang-label").forEach((element) => element.remove())
        const text = source.textContent ?? ""
        let copied = false
        try {
          if (navigator.clipboard?.writeText && window.isSecureContext) {
            await navigator.clipboard.writeText(text)
            copied = true
          }
        } catch {
          // A denied clipboard permission can still allow the selection fallback.
        }
        if (!copied && mounted) copied = copyFallback(text)
        if (!mounted) return

        const copyIcon = button.querySelector(".copy-icon")
        const checkIcon = button.querySelector(".check-icon")
        copyIcon?.classList.remove("hidden")
        checkIcon?.classList.add("hidden")
        button.classList.remove("copied")
        if (copied && copyIcon && checkIcon) {
          copyIcon.classList.add("hidden")
          checkIcon.classList.remove("hidden")
          button.classList.add("copied")
        }
        const message = copied ? "Copied!" : "Copy failed"
        button.setAttribute("title", message)
        button.setAttribute("aria-label", message)
        if (timeoutId) clearTimeout(timeoutId)
        timeoutId = setTimeout(() => {
          copyIcon?.classList.remove("hidden")
          checkIcon?.classList.add("hidden")
          button.classList.remove("copied")
          button.setAttribute("title", "Copy code")
          button.setAttribute("aria-label", "Copy code to clipboard")
        }, 2000)
      }

      button.addEventListener("click", handleCopy)
      pre.appendChild(button)

      cleanups.push(() => {
        mounted = false
        if (timeoutId) clearTimeout(timeoutId)
        button.removeEventListener("click", handleCopy)
        button.remove()
      })
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [html])

  return (
    <article
      ref={containerRef}
      className="blog-content text-ink-2 max-w-3xl mb-0"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
