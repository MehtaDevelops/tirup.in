import type { Metadata } from "next"
import { BlueSwashDoc } from "./doc-client"
import { JsonLd } from "@/components/library/json-ld"
import { SITE, AUTHOR, installCommand } from "@/lib/components-site"

export const metadata: Metadata = {
  title: "Blue Swash — React Bioluminescent Beach Shader Component",
  description:
    "Blue Swash is a React component that renders a night beach from above, where the surf glows electric blue like bioluminescent plankton wherever the water is shaken, including under your cursor. A WebGL2 fluid simulation. Live playground, props, install command, and copy-paste code. Zero dependencies, MIT licensed.",
  keywords: [
    "blue swash",
    "bioluminescence react",
    "bioluminescent water shader",
    "glowing waves webgl",
    "webgl2 fluid simulation react",
    "react webgl background",
    "animated beach background",
    "ocean shader background",
    "cursor interactive water",
    "plankton glow effect",
    "shadcn background component",
    "single file react component",
    "zero dependency react component",
  ],
  alternates: { canonical: "/components/blue-swash" },
  openGraph: {
    title: "Blue Swash | Tirup Mehta",
    description:
      "A night beach from above whose surf glows where the water is shaken, and where your cursor drags through it. Try it live, then copy the code.",
    type: "website",
    url: "/components/blue-swash",
  },
  twitter: {
    title: "Blue Swash — React Bioluminescent Beach Shader Component",
    description:
      "A night beach from above whose surf glows where the water is shaken, and where your cursor drags through it. Try it live, then copy the code.",
  },
}

const FAQ = [
  {
    q: "What is Blue Swash?",
    a: "Blue Swash is an open-source React component that draws a night beach from straight above. Waves roll up the sand, and wherever the water is shaken (a breaking crest, the rim of a swash, your cursor dragging through it) the plankton flash electric blue and fade to a slower afterglow. It is a real fluid simulation running in a WebGL2 shader, in one file with no dependencies.",
  },
  {
    q: "How do I install Blue Swash?",
    a: `Run ${installCommand("blue-swash")} in your Next.js or React project, then render <BlueSwash /> in a container. It is a client component, so in the App Router import it from a file that is already marked "use client" or wrap it in one.`,
  },
  {
    q: "Can I use Blue Swash in commercial projects?",
    a: "Yes. It is MIT licensed: copy it, modify it, ship it in commercial projects. No keys, no lock-in.",
  },
  {
    q: "Does it work on phones?",
    a: "It needs WebGL2 with float render targets, which many current phones have, and it listens to pointer events, so a finger can drag through the water. Vertical pans are left to the page so scrolling still works. The simulation is two small grids (320×180 and 960×540), so the cost is modest, but it is still a shader: test it on the devices you care about, and give it a poster and a gate where it matters.",
  },
  {
    q: "What happens without WebGL2, or with reduced motion?",
    a: "Without WebGL2 and float render targets the canvas stays dark, so supply a fallback image behind it. With prefers-reduced-motion it simulates nine seconds in advance and then holds one still frame instead of animating. It also pauses while it is off screen or the tab is hidden.",
  },
  {
    q: "Can I change the colors?",
    a: "Not with props: the palette lives in the shader. The plankton's blue-to-white ramp is one small function (ramp), and the sea and sand colors are constants in the final pass. They are in the file you own, so change them there. The props cover what you would tune live: glow, waveSpeed, cursorGlow and interactive.",
  },
  {
    q: "Why is the beach seen from above?",
    a: "From above the shoreline reads as a single line the whole scene can agree on, so the waves, the water's motion and the light all share one definition of where the sea is. It also makes the glow readable: you see the sparks drift apart in the flow, which is most of the effect.",
  },
  {
    q: "Why does the canvas not fill any box I give it?",
    a: "The scene is a fixed 16:9 frame, and the canvas scales to its container's width and sets its own height. To use it as a full-screen background, size the container to the viewport width and let the canvas decide the height, or place it inside an aspect-video box.",
  },
]

export default function BlueSwashPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareSourceCode",
              "@id": `${SITE.url}/blue-swash#software`,
              name: "Blue Swash",
              description:
                "React component that renders a night beach from above whose surf glows like bioluminescent plankton wherever the water is shaken, including under the cursor. A WebGL2 fluid simulation. Zero dependencies, MIT licensed.",
              url: `${SITE.url}/blue-swash`,
              programmingLanguage: "TypeScript",
              runtimePlatform: "React, WebGL2",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Web",
              keywords: [
                "blue swash",
                "bioluminescence react",
                "bioluminescent water shader",
                "glowing waves webgl",
                "webgl2 fluid simulation react",
                "animated beach background",
                "shadcn component",
              ],
              codeRepository: "https://github.com/MehtaDevelops/tirup.in",
              license: "https://opensource.org/licenses/MIT",
              author: {
                "@type": "Person",
                "@id": "https://tirup.in/about#person",
                name: AUTHOR.name,
                url: AUTHOR.url,
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "All components",
                  item: `${SITE.url}/all`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Blue Swash",
                  item: `${SITE.url}/blue-swash`,
                },
              ],
            },
          ],
        }}
      />
      <BlueSwashDoc faqs={FAQ} />
    </>
  )
}
