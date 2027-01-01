// OpenNext copies .env* values into the Worker bundle. Secrets belong in
// `wrangler secret put`, so blank them before upload. NEXT_PUBLIC_* stay.
import { readFileSync, writeFileSync } from "node:fs"

const file = ".open-next/cloudflare/next-env.mjs"
const out = readFileSync(file, "utf8").replace(/^export const (\w+) = (.*);$/gm, (_, mode, json) => {
  const kept = Object.entries(JSON.parse(json)).filter(([key]) => key.startsWith("NEXT_PUBLIC_"))
  return `export const ${mode} = ${JSON.stringify(Object.fromEntries(kept))};`
})
writeFileSync(file, out)
