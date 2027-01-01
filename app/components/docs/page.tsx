import type { Metadata } from "next"
import Link from "next/link"
import ExpressionAvatar from "@/components/expression-avatar"
import { CodeDemo } from "@/components/library/code-demo"
import { SITE, installCommand, namespaceAddCommand } from "@/lib/components-site"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Component Docs",
  description: "Install the components I built: registry setup, theming, mobile, performance.",
  alternates: { canonical: "/components/docs" },
  openGraph: { url: "/components/docs" },
}

const STEPS: Array<{ title: string; body: React.ReactNode }> = [
  {
    title: "Pick a component",
    body: (
      <>
        Browse{" "}
        <Link href="/components/all" className="link-hover hover:text-accent transition-colors">
          the index
        </Link>
        , open one, tune the playground until it feels right, then copy the
        usage snippet. It follows your settings live.
      </>
    ),
  },
  {
    title: "Theming",
    body: (
      <>
        Components read the <code>dark</code> class on <code>&lt;html&gt;</code>{" "}
        and adapt automatically. Reduced-motion users get a still frame, and
        simulations sleep when settled.
      </>
    ),
  },
  {
    title: "Mobile",
    body: (
      <>
        Interactive demos are desktop-first. Gate heavy components behind a
        pointer or screen-size check, load them client-side only, and skip them
        entirely on small screens.
      </>
    ),
  },
  {
    title: "Performance",
    body: (
      <>
        Cost scales with the size of the box. Demos sleep when settled, pause
        offscreen and in hidden tabs, and render one still frame for
        reduced-motion users.
      </>
    ),
  },
  {
    title: "License",
    body: (
      <>
        MIT. Every component is yours once installed: copy it,
        modify it, ship it. No keys, no lock-in.
      </>
    ),
  },
  {
    title: "Credit",
    body: (
      <>
        Liquid Ascii was inspired by{" "}
        <a
          href="https://pro.reactbits.dev/docs/components/liquid-ascii"
          target="_blank"
          rel="noopener noreferrer"
          className="link-hover hover:text-accent transition-colors"
        >
          React Bits&apos; Liquid ASCII
        </a>
        . The implementation here is my own, written from scratch.
      </>
    ),
  },
]

export default function DocsPage() {
  let blockIndex = 0

  return (
    <main className="relative min-h-dvh flex flex-col">
      <div className="section pt-6 sm:pt-8 md:pt-10 pb-6 reading-column">

        {/* Breadcrumb: same as writing detail pages */}
        <div className="relative">
          <div className="flex items-center gap-2 text-sm leading-6 text-ink-3 mb-4 select-none flex-wrap">
            <Link href="/" className="flex items-center gap-1.5 hover:text-ink transition-colors">
              <div data-author-face="" className="shrink-0">
                <ExpressionAvatar size={20} interactive={false} face="laugh" />
              </div>
              <span data-author-name="" className="whitespace-nowrap leading-none font-medium tracking-[-0.032em]">Tirup Mehta</span>
            </Link>
            <span aria-hidden="true" className="text-ink-4 select-none">›</span>
            <Link href="/components" className="hover:text-ink transition-colors">
              Components
            </Link>
            <span aria-hidden="true" className="text-ink-4 select-none">›</span>
            <span className="truncate max-w-[200px] sm:max-w-xs text-ink-3">Docs</span>
          </div>
        </div>

        {/* Title: same display treatment as every page title */}
        <div className="relative">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance text-ink mb-4 leading-[1.06] max-w-3xl break-words">
            Installing my components
          </h1>
        </div>

        {/* Meta row: same as writing detail pages */}
        <div className="relative">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 text-ink-3 mb-3">
            <span className="font-medium text-ink">Components</span>
            <span className="select-none text-ink-4">/</span>
            <span>Guide</span>
            <span className="select-none text-ink-4">/</span>
            <span className="tabular-nums">2 min read</span>
          </div>
        </div>

        {/* Separator line: same as writing detail pages */}
        <div className="relative">
          <div className="border-b border-line-2 mb-4 pb-4 flex flex-wrap justify-between items-center gap-x-4 gap-y-2 max-w-3xl">
            <div className="flex min-w-0 flex-wrap gap-2">
              {["shadcn", "registry", "guide"].map((tag) => (
                <span key={tag} className="min-w-0 text-xs font-medium text-ink-2 break-words">
                  #{tag}
                </span>
              ))}
            </div>
            <Link
              href="/components"
              className="hit-area group text-sm leading-6 text-ink-3 hover:text-ink transition-[color,transform] inline-flex items-center gap-1 shrink-0 active:scale-[0.97]"
            >
              <span className="link-hover pb-0.5">All components</span>
            </Link>
          </div>
        </div>

        {/* Intro: prose in the article voice */}
        <div className="relative">
          <div className="space-y-4 lede max-w-3xl mb-4">
            <p>
              From zero to a running component in under a minute. No setup, no
              config, one command per component.
            </p>
          </div>
        </div>

        {/* Numbered sections: same corridor system as everywhere else.
            Code takes the full-width row: the corridor's content column is
            sized for prose, and commands only read right at article width. */}
        <div className="flex flex-col">
          <div className="relative">
            <div className="border-t border-line-2 py-4">
              <div className="flex items-baseline gap-2">
                <span className="tabular-nums text-xs text-ink-3 select-none">
                  {String(++blockIndex).padStart(2, "0")}
                </span>
                <h2 className="eyebrow">Install</h2>
              </div>
              <div className="mt-6 min-w-0">
                <CodeDemo
                  blocks={[
                    { lang: "bash", code: installCommand("<name>") },
                    {
                      lang: "bash",
                      code: `${namespaceAddCommand}\nnpx shadcn@latest add ${SITE.namespace}/<name>`,
                    },
                  ]}
                />
                <p className="mt-4 text-base leading-7 tracking-[-0.008em] text-ink">
                  The first command drops the component straight into your
                  project as a single file with zero third-party dependencies.
                  Replace <code className="whitespace-nowrap rounded-md border border-line-2 bg-black/5 dark:bg-white/5 px-1.5 py-0.5 font-mono text-sm">&lt;name&gt;</code> with any component.
                  The second registers the namespace once, so afterwards you can
                  add things by short name.
                </p>
              </div>
            </div>
          </div>

          {STEPS.map((s) => (
            <div key={s.title} className="relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-line-2 py-4">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="tabular-nums text-xs text-ink-3 select-none">
                    {String(++blockIndex).padStart(2, "0")}
                  </span>
                  <h2 className="eyebrow">{s.title}</h2>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-base leading-7 tracking-[-0.008em] text-ink max-w-2xl">
                    {s.body}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="border-t border-line-2" />

        </div>

      </div>

      <SiteFooter />
    </main>
  )
}
