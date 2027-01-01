// Copies every never-revalidated prerender into the Worker's static assets, so
// worker.js can answer it without loading Next.js. Runs after the OpenNext build.
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs"

const app = ".next/server/app"
const out = ".open-next/assets/__static"
const { routes } = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"))
mkdirSync(out, { recursive: true })

let count = 0
// Extensionless names, so _headers rules keyed on extensions never match them.
const add = (file) => {
  const name = String(count++)
  copyFileSync(file, `${out}/${name}`)
  return name
}

const manifest = {}
for (const [route, info] of Object.entries(routes)) {
  if (info.initialRevalidateSeconds !== false || route.startsWith("/_")) continue
  if (info.initialStatus && info.initialStatus !== 200) continue
  const base = app + (route === "/" ? "/index" : route)
  if (!existsSync(`${base}.meta`)) continue
  const meta = JSON.parse(readFileSync(`${base}.meta`, "utf8"))
  if (meta.status && meta.status !== 200) continue

  if (existsSync(`${base}.html`)) {
    const segments = {}
    for (const path of meta.segmentPaths ?? []) {
      const file = `${base}.segments${path}.segment.rsc`
      if (existsSync(file)) segments[path] = add(file)
    }
    manifest[route] = { html: add(`${base}.html`), rsc: add(`${base}.rsc`), segments }
  } else if (existsSync(`${base}.body`)) {
    const headers = Object.fromEntries(Object.entries(meta.headers).filter(([key]) => !key.startsWith("x-next")))
    manifest[route] = { body: add(`${base}.body`), headers }
  }
}

writeFileSync(".open-next/static-manifest.json", JSON.stringify(manifest))
console.log(`static: ${Object.keys(manifest).length} routes, ${count} files`)
