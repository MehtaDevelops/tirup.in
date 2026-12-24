"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ArrowUpRight, Check, Copy, Maximize2, X } from "lucide-react"
import TextWithBlur from "@/components/text-with-blur"
import ExpressionAvatar from "@/components/expression-avatar"
import { BlueSwash } from "@/components/library/blue-swash"
import { SwashPlayground, SWASH_DEFAULTS, type SwashConfig } from "@/components/library/blue-swash-playground"
import { CodeDemo } from "@/components/library/code-demo"
import { copyText } from "@/lib/utils"
import { SITE, installCommand } from "@/lib/components-site"
import SiteFooter from "@/components/site-footer"

const PROPS = [
  { name: "glow", type: "number", defaultValue: "1", description: "Brightness of the plankton light and its bloom (0.3–2)." },
  { name: "waveSpeed", type: "number", defaultValue: "1", description: "How fast the waves arrive (0.5–2). 1 is one crest every 3.5 seconds." },
  { name: "cursorGlow", type: "number", defaultValue: "1", description: "How bright the cursor's wake is (0–2). 0 leaves it dark." },
  { name: "interactive", type: "boolean", defaultValue: "true", description: "Let the pointer drag through the water. Off, the sea runs on its own." },
  { name: "className", type: "string", defaultValue: '""', description: "Additional classes for the canvas element." },
]

const STAGES = [
  [
    "Shore",
    "One shoreline and one set of waves, defined once in shader code that the flow, the glow and the picture all share, so they can never disagree about where the water is. A wave's phase is its distance from the shore over the wavelength, plus time over the 3.5 second period, plus a few layers of noise, so crests bow, kink, lengthen and shorten along the beach. Every wave also gets a strength that drifts smoothly from one wave to the next. Where the water reaches follows the same arrivals: each crest throws a tongue up the sand, then it slides back, slower than it came.",
  ],
  [
    "Shake",
    "A 320×180 fluid simulation holds the water's motion. Velocity is carried along itself (semi-Lagrangian advection), then 14 Jacobi pressure iterations make it divergence-free, and the pressure gradient is subtracted back out. Each breaking crest shoves the water toward the sand, slow eddies keep still water from being quite still, and your cursor takes the water with it: a Gaussian around the pointer is mixed toward the pointer's velocity. There is no flow on dry sand.",
  ],
  [
    "Spark",
    "Plankton only light up when the water is shaken, so the light is made from shear. A 960×540 half-float texture holds two channels: the flash (fading in 0.2 seconds) and the afterglow it leaves (1.4 seconds). New light is written only on single texels picked by a hash, in five places: the breaking crest, the foam behind it, the rim of the swash, anywhere the flow shears hard, and the segment the cursor swept since the last frame, so a fast pass leaves no gaps. The light rides the flow by nearest-texel advection with a random sub-texel nudge. Linear sampling would smear every speck into fog; this keeps each one sharp and lets the sparks drift apart like real plankton.",
  ],
  [
    "Shore light",
    "Seen from above, the edge is a gradient, not a line. Dry sand grades into a damp band that darkens toward the water. Then comes a thin clear film: the same wet sand shows through it, bent by ripples on top and tinted blue by depth, until the sea takes over a little way out. A pale rim and lace foam mark where the sheet ends. The open water has a surface height field, so light from the upper left catches the faces of the waves that lean toward it and leaves the others in shade.",
  ],
  [
    "Sand",
    "Procedural, nothing sampled from an image: pixel-scale grain, a coarser mottling, wind ripples that fork and fade instead of running in even stripes, dark mineral grains, the odd quartz fleck, and a ragged line of weed and shell where the highest wave stopped. Under the water it is the same sand, only wetter.",
  ],
  [
    "Bloom",
    "The glow is brightened and blurred at two sizes (480×270 and 160×90) and added back on a soft tone curve, so the brightest flashes bloom without clipping to flat white. A light vignette and a little grain finish the frame. The color ramp goes electric blue at the edge of each flash, cyan, then nearly white at its heart.",
  ],
]

const METRICS: Record<string, string> = {
  flowGrid: "320 × 180",
  glowGrid: "960 × 540",
  pressureSteps: "14 / step",
  dependencies: "0",
}

function usageSnippet(c: SwashConfig) {
  return `import { BlueSwash } from "@/components/blue-swash"

export function Hero() {
  return (
    <div className="bg-[#01040a]">
      <BlueSwash
        glow={${c.glow}}
        waveSpeed={${c.waveSpeed}}
        cursorGlow={${c.cursorGlow}}
        interactive={${c.interactive}}
      />
    </div>
  )
}`
}

function aiSummary(c: SwashConfig) {
  return `# Blue Swash (${SITE.name})\n\nA night beach seen from above, where the surf glows electric blue like bioluminescent plankton wherever the water is shaken: breaking waves, the rim of each swash, and your cursor dragging through it. Self-owned single-file React component I built from scratch: WebGL2, zero dependencies.\n\n## Install\n\n\`\`\`bash\n${installCommand("blue-swash")}\n\`\`\`\n\n## Usage\n\n\`\`\`tsx\n${usageSnippet(c)}\n\`\`\`\n\n## Props\n\n${PROPS.map((p) => `- \`${p.name}\` (${p.type}, default \`${p.defaultValue}\`): ${p.description}`).join("\n")}\n\n## Notes\n\n- Fixed 16:9 scene; the canvas scales to its container's width and sets its own height.\n- Needs WebGL2 with float render targets (EXT_color_buffer_float). Without it the canvas stays dark: gate it or give it a poster.\n- Holds a still frame under prefers-reduced-motion, pauses off screen and in hidden tabs.\n- Colors live in the shader (the RAMP function, the sea and sand constants), not in props. Edit the file.\n`
}

/* Detail block: the numbered corridor from the project detail pages.
   Prose flows through the standard 3-column split; wide content (code
   blocks, tables) needs the full width of the article box, so `wide` puts
   the index + title label on its own row with the content below, same
   borders and rhythm. */
function DetailBlock({
  index,
  title,
  children,
  delay = 0,
  wide = false,
}: {
  index: string
  title: string
  children: React.ReactNode
  delay?: number
  wide?: boolean
}) {
  const label = (
    <div className="flex items-baseline gap-2">
      <span className="tabular-nums text-xs text-ink-3 select-none">{index}</span>
      <h2 className="eyebrow">{title}</h2>
    </div>
  )
  return (
    <TextWithBlur delay={delay}>
      <div className="border-t border-line-2 py-4">
        {wide ? (
          <>
            {label}
            <div className="mt-6 min-w-0">{children}</div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="col-span-1 flex items-baseline gap-2 min-w-0">{label}</div>
            <div className="col-span-1 md:col-span-2 min-w-0">{children}</div>
          </div>
        )}
      </div>
    </TextWithBlur>
  )
}

export function BlueSwashDoc({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  const [cfg, setCfg] = useState<SwashConfig>(SWASH_DEFAULTS)
  const [aiCopied, setAiCopied] = useState(false)
  const [full, setFull] = useState(false)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  let blockIndex = 0
  const next = () => String(++blockIndex).padStart(2, "0")

  const closeFull = () => {
    setFull(false)
    try {
      const doc = document as Document & { webkitFullscreenElement?: Element }
      if (document.fullscreenElement ?? doc.webkitFullscreenElement) {
        void document.exitFullscreen().catch(() => {})
      }
    } catch {
      /* overlay alone still fills the viewport */
    }
  }

  useEffect(() => {
    if (!full) return
    const html = document.documentElement
    const prev = document.body.style.overflow
    const prevHtml = html.style.overflow
    html.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFull()
    }
    // Native fullscreen: the browser consumes Esc and fires this event
    // instead, so leaving fullscreen must dismiss the overlay too.
    const onFsChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element }
      if (!(document.fullscreenElement ?? doc.webkitFullscreenElement)) setFull(false)
    }
    window.addEventListener("keydown", onKey)
    document.addEventListener("fullscreenchange", onFsChange)
    return () => {
      html.style.overflow = prevHtml
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("fullscreenchange", onFsChange)
    }
  }, [full])

  const copyForAI = async () => {
    await copyText(aiSummary(cfg))
    setAiCopied(true)
    window.setTimeout(() => setAiCopied(false), 1600)
  }

  return (
    <main className="relative min-h-dvh flex flex-col">
      <div className="section px-6 md:px-20 pt-6 sm:pt-8 md:pt-10 pb-10 md:pb-12 max-w-4xl mx-auto w-full">

        {/* Breadcrumb: same as project detail pages */}
        <TextWithBlur>
          <div className="flex items-center gap-2 text-sm leading-6 text-ink-3 mb-5 select-none flex-wrap">
            <Link href="/" className="flex items-center gap-1.5 hover:text-ink transition-colors">
              <div className="shrink-0">
                <ExpressionAvatar size={20} interactive={false} face="laugh" />
              </div>
              <span className="whitespace-nowrap">Tirup Mehta</span>
            </Link>
            <span className="text-ink-4 select-none">›</span>
            <Link href="/components" className="hover:text-ink transition-colors">
              Components
            </Link>
            <span className="text-ink-4 select-none">›</span>
            <span className="truncate max-w-[200px] sm:max-w-xs text-ink-3">Blue Swash</span>
          </div>
        </TextWithBlur>

        {/* Label + title: same as project detail pages */}
        <TextWithBlur delay={50}>
          <p className="eyebrow mb-4">
            Component
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.06] text-ink mb-6">
            Blue Swash
          </h1>
        </TextWithBlur>

        {/* Links row: same treatment as project detail pages */}
        <TextWithBlur delay={80}>
          <div className="flex flex-wrap gap-6 text-sm leading-6 font-medium text-ink-3 mb-4 border-b border-line-2 pb-4">
            <button
              type="button"
              onClick={copyForAI}
              className="group hover:text-ink transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span className="link-hover pb-0.5">{aiCopied ? "Copied" : "Copy for AI"}</span>
              {aiCopied ? <Check size={13} className="text-emerald-500 dark:text-emerald-400" /> : <Copy size={13} className="opacity-40 group-hover:opacity-100" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setFull(true)
                // Real fullscreen where the browser allows it (user gesture),
                // degrading to a viewport overlay where it does not (iOS).
                try {
                  const root = document.documentElement as HTMLElement & {
                    webkitRequestFullscreen?: () => Promise<void> | void
                  }
                  if (typeof root.requestFullscreen === "function") {
                    void root.requestFullscreen().catch(() => {})
                  } else if (typeof root.webkitRequestFullscreen === "function") {
                    root.webkitRequestFullscreen()
                  }
                } catch {
                  /* viewport overlay only */
                }
              }}
              aria-haspopup="dialog"
              aria-expanded={full}
              className="group hover:text-ink transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span className="link-hover pb-0.5">Fullscreen</span>
              <Maximize2 size={13} className="opacity-40 group-hover:opacity-100" />
            </button>
            <Link href="/components/docs" className="group hover:text-ink transition-colors inline-flex items-center gap-1">
              <span className="link-hover pb-0.5">Install guide</span>
              <ArrowUpRight size={13} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
            </Link>
          </div>
        </TextWithBlur>

        {/* Description: same as project detail pages */}
        <TextWithBlur delay={100}>
          <div className="space-y-4 lede max-w-3xl mb-4">
            <p>
              A night beach from above, its surf alive with glowing plankton.
              Waves breaking, the rim of each swash and your cursor dragging
              through the water all light it electric blue, then it fades to
              an afterglow. A real fluid simulation in WebGL2, live on this
              page, then one install command in your project. Zero
              dependencies, MIT licensed.
            </p>
          </div>
        </TextWithBlur>

        {/* Fullscreen overlay: portalled to document.body. The site's
            `.section` wrapper carries a transform, which makes any fixed
            descendant position against the content column instead of the
            viewport; a portal is the only way to break out of it. */}
        {full &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Blue Swash fullscreen demo"
              className="fixed inset-0 z-[90] bg-[#01040a]"
            >
              {/* The scene is a fixed 16:9 frame: fit it inside the screen, whichever way the screen is cut. */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[min(100vw,calc(100dvh*16/9))]">
                  <BlueSwash
                    glow={cfg.glow}
                    waveSpeed={cfg.waveSpeed}
                    cursorGlow={cfg.cursorGlow}
                    interactive={cfg.interactive}
                  />
                </div>
              </div>
              <p className="pointer-events-none absolute top-5 left-5 rounded-full border border-line-2 bg-white/80 dark:bg-white/10 text-ink-2 backdrop-blur px-3 py-1 text-xs font-normal leading-4 tracking-[-0.09px]">
                drag through the water (esc to exit)
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={closeFull}
                aria-label="Exit fullscreen demo"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-ink hover:bg-black/10 dark:hover:bg-white/20 active:scale-[0.97] transition-all duration-150"
              >
                <X size={16} />
              </button>
            </div>,
            document.body
          )}

        {/* Live playground */}
        <TextWithBlur delay={120}>
          {/* Equal air above and below the note (mt-3 inside, mb-3 out)
              so it doesn't read as closer to one neighbour than the other. */}
          <div className="mb-3">
            <SwashPlayground onConfig={setCfg} />
            <p className="mt-3 text-xs leading-5 text-ink-3">
              Every number you set here flows straight into the install snippet
              below.
            </p>
          </div>
        </TextWithBlur>

        {/* Numbered sections: same corridor system as project detail pages */}
        <div className="flex flex-col">

          <DetailBlock index={next()} title="Install" wide>
            <CodeDemo
              blocks={[
                { lang: "bash", code: installCommand("blue-swash") },
                { lang: "tsx", code: usageSnippet(cfg) },
              ]}
            />
            <p className="text-base leading-7 tracking-[-0.008em] text-ink">
              The snippet follows your playground settings live. Read more in
              the{" "}
              <Link href="/components/docs" className="link-hover hover:text-accent transition-colors">
                install guide
              </Link>
              .
            </p>
          </DetailBlock>

          <DetailBlock index={next()} title="Props" wide>
            <div className="blog-content">
              <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {PROPS.map((p) => (
                    <tr key={p.name}>
                      <td><code>{p.name}</code></td>
                      <td><code>{p.type}</code></td>
                      <td><code>{p.defaultValue}</code></td>
                      <td>{p.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </DetailBlock>

          {STAGES.map(([title, body], i) => (
            <DetailBlock key={title} index={next()} title={title} delay={i * 40}>
              <p className="text-base leading-7 tracking-[-0.008em] text-ink">
                {body}
              </p>
            </DetailBlock>
          ))}

          <DetailBlock index={next()} title="Metrics">
            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
              {Object.entries(METRICS).map(([key, value]) => (
                <div key={key} className="flex flex-col">
                  <h3 className="eyebrow mb-1 select-none">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </h3>
                  <p className="mt-auto font-semibold text-accent leading-snug text-2xl tabular-nums tracking-[-0.025em]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </DetailBlock>

          <DetailBlock index={next()} title="Honest limits">
            <p className="text-base leading-7 tracking-[-0.008em] text-ink">
              One fixed 16:9 scene, seen from straight above: the canvas
              scales to its container&apos;s width and picks its own height, it
              does not crop to fill an arbitrary box. It needs WebGL2 with
              float render targets; where those are missing the canvas stays
              dark, so give it a poster or gate the mount. Colors live in the
              shader (the ramp function and the sea and sand constants), not
              in props: edit the file. It runs the simulation at a fixed 60 Hz
              and catches up at most three steps a frame, so a slow tab
              slows the water instead of tearing it. It pauses when it is
              off screen or the tab is hidden, and under
              prefers-reduced-motion it simulates nine seconds in advance and
              holds one still frame. One pointer at a time.
            </p>
          </DetailBlock>

          <DetailBlock index={next()} title="Credit">
            <p className="text-base leading-7 tracking-[-0.008em] text-ink">
              I built this for{" "}
              <a
                href="https://github.com/palakonweb/backdrops-fun"
                target="_blank"
                rel="noopener noreferrer"
                className="link-hover hover:text-accent transition-colors"
              >
                Backdrops
              </a>
              , an open library of animated website backgrounds, where it is
              submitted as Blue Swash. The idea of water that lights up under
              the cursor comes from that library&apos;s Medusa scene; the beach,
              the waves, the solver and every shader here are my own.
            </p>
          </DetailBlock>

          <DetailBlock index={next()} title="Questions">
            <div className="space-y-6">
              {faqs.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-base font-medium leading-6 text-ink mb-1.5">{q}</h3>
                  <p className="text-base leading-7 tracking-[-0.008em] text-ink">{a}</p>
                </div>
              ))}
            </div>
          </DetailBlock>

          {/* End border */}
          <div className="border-t border-line-2" />
        </div>

        {/* Continue reading: same row system as the project "Next" block */}
        <TextWithBlur>
          <div className="pt-4">
            <h2 className="eyebrow mb-4">
              Continue
            </h2>
            <Link
              href="/components"
              className="group block py-4 border-t border-line-2"
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="tabular-nums text-xs text-ink-3 select-none w-6 shrink-0 group-hover:translate-x-0.5 transition-transform duration-300 ease-out">→</span>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                  <span className="text-base font-medium tracking-[-0.01em] text-ink group-hover:text-accent transition-colors duration-300">
                    Components
                  </span>
                  <span className="text-ink-4 select-none font-normal">/</span>
                  <span className="text-sm leading-6 text-ink-2 group-hover:text-ink-2 transition-colors duration-300">
                    browse what&apos;s live
                  </span>
                </div>
              </div>
            </Link>
            <Link
              href="/components/docs"
              className="group block pt-4 pb-0 border-t border-line-2"
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="tabular-nums text-xs text-ink-3 select-none w-6 shrink-0 group-hover:translate-x-0.5 transition-transform duration-300 ease-out">→</span>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                  <span className="text-base font-medium tracking-[-0.01em] text-ink group-hover:text-accent transition-colors duration-300">
                    Install guide
                  </span>
                  <span className="text-ink-4 select-none font-normal">/</span>
                  <span className="text-sm leading-6 text-ink-2 group-hover:text-ink-2 transition-colors duration-300">
                    registry setup, theming, mobile
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </TextWithBlur>

      </div>

      <SiteFooter />
    </main>
  )
}
