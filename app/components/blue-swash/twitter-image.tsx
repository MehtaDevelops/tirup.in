import { ImageResponse } from "next/og"
import { OgShell, OG_SIZE, loadOgFonts } from "@/lib/og"
import { SITE } from "@/lib/components-site"

/* Twitter variant of the Blue Swash card, mirroring opengraph-image.tsx. */

export const runtime = "nodejs"
export const alt = "Blue Swash: React component that renders a night beach from above whose surf glows like bioluminescent plankton wherever the water is shaken, by Tirup Mehta"
export const size = OG_SIZE
export const contentType = "image/png"

export default async function Image() {
  const fonts = await loadOgFonts()
  return new ImageResponse(
    (
      <OgShell
        kicker="React Component"
        title="Blue Swash"
        excerpt="A night beach from above whose surf glows electric blue where the water is shaken, and where your cursor drags through it. A WebGL2 fluid simulation. Zero dependencies: one file you own forever."
        section="Blue Swash"
        meta={["WebGL2 fluid sim", "Cursor-lit plankton", "React + TypeScript"]}
        domain={`${SITE.url.replace(/\/$/, "")}/blue-swash`}
      />
    ),
    { ...OG_SIZE, fonts },
  )
}
