// Bundled at build time: Workers has no project filesystem to read from.
// Add a line here when scripts/build-registry.mjs gains a new item.
import blueSwash from "@/generated/registry/blue-swash.json"
import liquidAscii from "@/generated/registry/liquid-ascii.json"
import registry from "@/generated/registry/registry.json"
import songBubble from "@/generated/registry/song-bubble.json"

const files: Record<string, unknown> = {
  "blue-swash": blueSwash,
  "liquid-ascii": liquidAscii,
  registry,
  "song-bubble": songBubble,
}

export const registryNames = Object.keys(files)

/** The exact bytes build-registry.mjs wrote, or null for an unknown name. */
export const registryRaw = (name: string): string | null =>
  Object.hasOwn(files, name) ? JSON.stringify(files[name], null, 2) + "\n" : null
