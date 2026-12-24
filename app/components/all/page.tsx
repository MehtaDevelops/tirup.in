import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import TextWithBlur from "@/components/text-with-blur"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "All components",
  description: "Unique React components I built. Live, self-owned, dependency-free.",
  alternates: { canonical: "/components/all" },
  openGraph: { url: "/components/all" },
}

const components = [
  {
    title: "Liquid Ascii",
    description: "FLIP fluid simulation rendered as ASCII characters.",
    slug: "/components/liquid-ascii",
  },
  {
    title: "Song Bubble",
    description: "Spotify-style floating mini player: a YouTube engine you can drag around.",
    slug: "/components/song-bubble",
  },
  {
    title: "Blue Swash",
    description: "A night beach from above whose surf glows like plankton wherever the water is shaken, and under your cursor.",
    slug: "/components/blue-swash",
  },
]

export default function AllComponentsPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />

      {/* Components index: same row system as the tools page */}
      <section className="section max-w-4xl mx-auto w-full px-6 md:px-20 pb-10 md:pb-12">
        <h1 className="sr-only">All Components</h1>
        <div className="flex flex-col">
          {components.map((component, index) => (
            <TextWithBlur key={component.slug} delay={index * 50}>
              <Link
                href={component.slug}
                className={`group block ${index === 0 ? "pb-4" : "py-4 border-t"} border-line-2`}
                suppressHydrationWarning
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className="tabular-nums text-xs text-ink-3 select-none w-6 shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                    <span className="text-base font-medium tracking-[-0.01em] text-ink group-hover:text-accent transition-colors duration-300">
                      {component.title}
                    </span>
                    <span className="text-ink-4 select-none font-normal">/</span>
                    <span className="text-sm leading-6 text-ink-2 group-hover:text-ink-2 transition-colors duration-300">
                      {component.description}
                    </span>
                  </div>
                </div>
              </Link>
            </TextWithBlur>
          ))}
          {/* End of list bottom border */}
          <div className="border-t border-line-2" />

          <TextWithBlur delay={120}>
            <div className="pt-4">
              <p className="text-sm leading-6 text-ink-3">
                New components land here as I build them. Each one ships with a
                live playground and build notes.
              </p>
            </div>
          </TextWithBlur>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
