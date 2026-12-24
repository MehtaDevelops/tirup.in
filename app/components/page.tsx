import type { Metadata } from "next"
import Image from "next/image"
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

/** Previews are captures of each component's own playground, 1040×650, in public/components/previews. */
const components: { title: string; description: string; slug: string; preview: string; alt: string }[] = [
  {
    title: "Blue Swash",
    description: "A night beach from above whose surf glows like plankton wherever the water is shaken, and under your cursor.",
    slug: "/components/blue-swash",
    preview: "/components/previews/blue-swash.jpg",
    alt: "Blue Swash: electric-blue surf lines glowing on a dark beach seen from above",
  },
  {
    title: "Liquid Ascii",
    description: "FLIP fluid simulation rendered as ASCII characters.",
    slug: "/components/liquid-ascii",
    preview: "/components/previews/liquid-ascii-plume.jpg",
    alt: "Liquid Ascii: a pool of ASCII characters rippling across a black canvas",
  },
  {
    title: "Song Bubble",
    description: "Spotify-style floating mini player: a YouTube engine you can drag around.",
    slug: "/components/song-bubble",
    preview: "/components/previews/song-bubble.jpg",
    alt: "Song Bubble: the floating mini player showing a track, transport controls and a progress bar",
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

        {/* Index: one row per component, a drawn preview beside its text */}
        <TextWithBlur delay={220}>
          <div className="mt-4 border-t border-line-2 pt-4">
            <h2 className="eyebrow mb-2">
              Components
            </h2>
            <ul className="flex flex-col">
              {components.map((component, index) => (
                <li key={component.slug} className={index === 0 ? "" : "border-t border-line-2"}>
                  <Link
                    href={component.slug}
                    className="group grid gap-4 py-5 md:grid-cols-[18rem_minmax(0,1fr)] md:items-center md:gap-8"
                    suppressHydrationWarning
                  >
                    <div className="relative aspect-[8/5] overflow-hidden rounded-md border border-line-2 bg-black">
                      <Image
                        src={component.preview}
                        alt={component.alt}
                        fill
                        sizes="(min-width: 768px) 288px, 100vw"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="tabular-nums text-xs text-ink-3 select-none">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-lg font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent">
                        {component.title}
                      </h3>
                      <p className="mt-1.5 max-w-[46ch] text-sm leading-6 text-ink-2">
                        {component.description}
                      </p>
                      <p className="mt-3 text-sm text-ink-3 transition-colors duration-300 group-hover:text-accent">
                        Open playground <span aria-hidden="true">→</span>
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-line-2" />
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
