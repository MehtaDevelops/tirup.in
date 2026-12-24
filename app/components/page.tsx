import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import TextWithBlur from "@/components/text-with-blur"
import { JsonLd } from "@/components/library/json-ld"
import { SITE } from "@/lib/components-site"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "React Components with Live Playgrounds",
  description:
    "Unique single-file React components with live playgrounds: copy the code, own it forever. Zero dependencies, MIT licensed, installed straight from the shadcn registry.",
  keywords: [
    "react components copy paste",
    "single file react components",
    "zero dependency react components",
    "shadcn registry components",
    "unique react components",
  ],
  alternates: { canonical: "/components" },
  openGraph: {
    title: "React Components with Live Playgrounds",
    description:
      "Unique single-file React components with live playgrounds: copy the code, own it forever. Zero dependencies, MIT licensed.",
    type: "website",
    url: "/components",
  },
  twitter: {
    title: "React Components with Live Playgrounds",
    description:
      "Unique single-file React components with live playgrounds: copy the code, own it forever. Zero dependencies, MIT licensed.",
  },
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

export default function ComponentsPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${SITE.url}#collection`,
              url: SITE.url,
              name: SITE.name,
              description: SITE.description,
              author: {
                "@type": "Person",
                "@id": "https://tirup.in/about#person",
                name: "Tirup Mehta",
                url: "https://tirup.in",
              },
            },
            {
              "@type": "ItemList",
              name: "Components",
              itemListElement: components.map((component, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: component.title,
                url: `https://tirup.in${component.slug}`,
              })),
            },
          ],
        }}
      />
      <Header />

      <section className="section max-w-4xl mx-auto w-full px-6 md:px-20 pb-10 md:pb-12">
        <h1 className="sr-only">React components with live playgrounds</h1>

        {/* Intro: same voice and rhythm as the homepage hero */}
        <div className="space-y-4 lede max-w-3xl">
          <TextWithBlur delay={100}>
            <p>
              React components I build and post here. Each one ships as a
              single file with zero third-party dependencies, a live
              playground, and an install command.{" "}
              <Link href="/components/docs" className="link-hover hover:text-accent transition-colors">Getting started.</Link>
            </p>
          </TextWithBlur>
          <TextWithBlur delay={180}>
            <p>
              No registry games and no license keys: read the source, tune the
              props until it feels right, copy the code. What you install is
              yours forever.
            </p>
          </TextWithBlur>
        </div>

        {/* Index: identical row treatment to the tools page */}
        <TextWithBlur delay={220}>
          <div className="mt-4 border-t border-line-2 pt-4">
            <h2 className="eyebrow mb-4">
              Components
            </h2>
            <div className="flex flex-col">
              {components.map((component, index) => (
                <Link
                  key={component.slug}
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
              ))}
              <div className="border-t border-line-2" />
            </div>
          </div>
        </TextWithBlur>

        {/* Where new components land: quiet note, list-page style */}
        <TextWithBlur delay={320}>
          <div className="pt-4">
            <p className="text-sm leading-6 text-ink-3">
              New components land here as I build them. Everything is MIT
              licensed.
            </p>
          </div>
        </TextWithBlur>
      </section>

      <SiteFooter />
    </main>
  )
}
