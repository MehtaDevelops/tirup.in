/**
 * Shared light/dark preference between tirup.in and blogs.tirup.in.
 *
 * The two sites are separate origins, so localStorage never crosses between
 * them. A cookie scoped to `.tirup.in` does, which is what makes the reader's
 * choice on one surface already active on the other. localStorage stays as the
 * per-origin mirror that the rest of the app (and the tint engine) reads.
 *
 * The pre-paint read lives in the inline theme script in each `app/layout.tsx`,
 * because it has to run before the first paint. This module owns the write side
 * and the fallback read used when that script never runs (client-rendered 404s).
 *
 * Keep this file identical in both repositories: it is one contract, not two
 * implementations.
 */

export const THEME_COOKIE = "tirup-theme"

export type ThemeMode = "light" | "dark"

/** One year, the longest max-age browsers reliably honour. */
const MAX_AGE = 60 * 60 * 24 * 365

/**
 * Parent-domain scope so the sibling surface can read the same value.
 * Localhost and preview hosts fall back to a host-only cookie, which is still
 * shared across ports (localhost:3000 and localhost:3001 agree). Secure is
 * added only on https, because a Secure cookie set over http is rejected.
 */
function cookieAttributes(): string {
  const host = window.location.hostname
  const domain = host === "tirup.in" || host.endsWith(".tirup.in") ? "; Domain=.tirup.in" : ""
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  return `${domain}${secure}`
}

/** Persist the choice for this origin and for the sibling surface. */
export function persistTheme(mode: ThemeMode) {
  try {
    // Clear any legacy host-only cookie first. Browsers send it alongside the
    // shared .tirup.in one, and it used to shadow the newer value on read.
    document.cookie = `${THEME_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
  } catch {
    /* ignore: the write below still applies */
  }
  try {
    document.cookie = `${THEME_COOKIE}=${mode}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${cookieAttributes()}`
  } catch {
    /* cookies blocked: this origin keeps working from localStorage */
  }
  // After the cookie on purpose: this write is what wakes other tabs on this
  // origin, and they read the cookie first.
  try {
    localStorage.setItem("theme", mode)
  } catch {
    /* storage blocked: the cookie above still carries the preference */
  }
  applyThemeColor(mode)
}

/**
 * Resolve the active mode with the same order of truth as the inline pre-paint
 * script: cookie (shared across both surfaces) -> localStorage (this origin) ->
 * system preference.
 */
export function resolveTheme(): ThemeMode {
  try {
    // Last match wins. A legacy host-only cookie sorts ahead of the shared
    // .tirup.in one, so reading the first match could return a stale value.
    const pairs = document.cookie.split("; ")
    for (let i = pairs.length - 1; i >= 0; i--) {
      const value = pairs[i].startsWith(`${THEME_COOKIE}=`)
        ? pairs[i].slice(THEME_COOKIE.length + 1)
        : ""
      if (value === "dark" || value === "light") return value
    }
  } catch {
    /* cookies blocked: fall through to localStorage */
  }
  try {
    const stored = localStorage.getItem("theme")
    if (stored === "dark" || stored === "light") return stored
  } catch {
    /* storage blocked: fall through to the system preference */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

/** Keep the browser chrome (mobile address bar, PWA title bar) on the page. */
export function applyThemeColor(mode: ThemeMode) {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) return
  meta.setAttribute("content", mode === "dark" ? "#0a0a0a" : "#fdfdfc")
}

/** Apply a mode to <html> without persisting anything. */
export function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle("dark", mode === "dark")
  applyThemeColor(mode)
}

/** Not in every TypeScript DOM lib yet, so only the part used here is typed. */
interface ThemeCookieStore extends EventTarget {
  addEventListener(type: "change", listener: (event: Event) => void): void
}

/**
 * Follow theme changes made in other open tabs, on this site or the sibling.
 *
 * - `cookieStore` change: the only signal that crosses tirup.in and
 *   blogs.tirup.in, because the cookie is all the two origins share.
 * - `storage`: tabs on this origin, including browsers without cookieStore.
 * - becoming visible, focused or restored from bfcache: everything else, such
 *   as an older browser returning to a tab on the other site.
 *
 * Reads only. Writing back here would make two tabs answer each other forever.
 */
export function watchTheme(onChange: (mode: ThemeMode) => void): () => void {
  const sync = () => {
    const mode = resolveTheme()
    const current = document.documentElement.classList.contains("dark") ? "dark" : "light"
    if (mode !== current) onChange(mode)
  }
  const onCookie = (event: Event) => {
    // Deletions are ignored: persistTheme clears a legacy cookie just before
    // writing the new one, and reading in between would flash the old theme.
    const { changed } = event as Event & { changed?: ReadonlyArray<{ name?: string }> }
    if (changed?.some((cookie) => cookie.name === THEME_COOKIE)) sync()
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === "theme") sync()
  }
  const onVisible = () => {
    if (document.visibilityState === "visible") sync()
  }
  const store = (window as Window & { cookieStore?: ThemeCookieStore }).cookieStore

  store?.addEventListener("change", onCookie)
  window.addEventListener("storage", onStorage)
  window.addEventListener("focus", sync)
  window.addEventListener("pageshow", sync)
  document.addEventListener("visibilitychange", onVisible)
  return () => {
    store?.removeEventListener("change", onCookie)
    window.removeEventListener("storage", onStorage)
    window.removeEventListener("focus", sync)
    window.removeEventListener("pageshow", sync)
    document.removeEventListener("visibilitychange", onVisible)
  }
}
