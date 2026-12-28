"use client"

import { Moon, Sun } from "lucide-react"
import { applyTheme, persistTheme } from "@/lib/theme-preference"

function toggleTheme() {
  const next = document.documentElement.classList.contains("dark") ? "light" : "dark"
  applyTheme(next)
  persistTheme(next)
}

// The root class already knows the theme before hydration. Keep both icons
// mounted so a second click reverses the transition at its current position.
export function AnimatedThemeToggler({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-preserve-player=""
      className={`theme-toggle ${className ?? ""}`}
    >
      <Moon aria-hidden="true" size={16} />
      <Sun aria-hidden="true" size={16} />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </button>
  )
}
