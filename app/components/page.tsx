import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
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
    <main className="relative flex flex-1 flex-col">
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
      <section className="section reading-column pb-10 md:pb-12">
        <h1 className="sr-only">React components with live playgrounds</h1>

        {/* Intro: same voice and rhythm as the homepage hero */}
        <p className="lede">
          Try each React component in its playground, adjust the props and copy the source or install it with one command.{" "}
          <Link href="/components/docs" className="intro-link">Getting started</Link>
        </p>

        {/* Index: one row per component, a drawn preview beside its text */}
        <div className="relative">
          <div className="mt-8 border-t border-line-1 pt-6">
            <h2 className="eyebrow mb-2">
              Components
            </h2>
            <ul className="flex flex-col">
              {components.map((component, index) => (
                <li key={component.slug} className={index === 0 ? "" : "border-t border-line-2"}>
                  <Link
                    href={component.slug}
                    className="group grid gap-4 py-5 sm:grid-cols-[50%_1fr] sm:items-center sm:gap-7"
                    suppressHydrationWarning
                  >
                    <div className="plate relative aspect-[8/5] overflow-hidden rounded-md border border-line-2 bg-black">
                      <Image
                        src={component.preview}
                        alt={component.alt}
                        fill
                        sizes="(min-width: 640px) 320px, 100vw"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent">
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
        </div>

        {/* Where new components land: quiet note, list-page style */}
        <div className="relative">
          <div className="pt-4">
            <p className="text-sm leading-6 text-ink-3">
              New components land here as I build them. Everything is MIT
              licensed.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
