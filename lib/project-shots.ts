/**
 * Screenshots live in public/work as WebP: <slug>.webp (1800 px, project page) and
 * <slug>-sm.webp (640 px, /work hover card), plus -dark variants when the project
 * has its own dark theme. This is the single
 * source of truth for /work hover previews and the project page hero.
 */
export const PROJECT_SHOTS: Record<string, { dark?: boolean }> = {
  modelregistry: { dark: true },
  draft: { dark: true },
  makeagentready: { dark: true },
  "trace-guard": { dark: true },
  archive: { dark: true },
  "utm-builder": { dark: true },
  "qr-studio": { dark: true },
  discuss: { dark: true },
  peace: {},
  "vectorize-ai-api": {},
  "typing-challenge": {},
  quott: {},
}

export interface ProjectShot {
  light: string
  dark?: string
}

/** Full-size (1800 px) shots for the project page. */
export function getProjectShot(slug: string): ProjectShot | null {
  const shot = Object.prototype.hasOwnProperty.call(PROJECT_SHOTS, slug) ? PROJECT_SHOTS[slug] : undefined
  if (!shot) return null
  return { light: `/work/${slug}.webp`, dark: shot.dark ? `/work/${slug}-dark.webp` : undefined }
}

/** Small (640 px) shots for the /work hover card. */
export function getProjectShotSmall(slug: string): ProjectShot | null {
  const shot = getProjectShot(slug)
  if (!shot) return null
  return { light: shot.light.replace(".webp", "-sm.webp"), dark: shot.dark?.replace(".webp", "-sm.webp") }
}
