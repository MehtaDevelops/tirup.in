import type { Metadata } from "next"
import Link from "next/link"
import SiteSchemaExtras from "@/components/site-schema-extras"
import SiteFooter from "@/components/site-footer"
import { ArrowUpRight, Coffee } from "lucide-react"

export const metadata: Metadata = {
  title: "About",
  description: "Tirup Mehta from Gujarat, India: building software, experimenting with the web, and writing about things I find interesting.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
}

export default function AboutPage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <SiteSchemaExtras />

      <section className="section pb-10 md:pb-12 reading-column">
        <h1 className="sr-only">About Me</h1>

        <div className="doc-sections space-y-8 text-base leading-7 tracking-[-0.008em] text-ink max-w-3xl">
          <div className="md:grid md:grid-cols-[128px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Hello</h2>
            <div>
              <p className="lede">
                I&apos;m Tirup Mehta. I build software, experiment with the web, and write about
                things I find interesting.
              </p>
              <p className="mt-4">
                If something doesn&apos;t exist the way I want it to, I usually end up building it
                myself.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[128px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">So far</h2>
            <div>
              <p>
                I live in Gujarat, India, and I&apos;ve been coding since 9th standard.
              </p>
              <p className="mt-4">
                I&apos;ve built{" "}
                <a href="https://draft.tirup.in" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">Draft</a>,
                private on-device dictation for Windows;{" "}
                <a href="https://modelregistry.tirup.in" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">ModelRegistry</a>,
                an open registry of AI models with a live API;{" "}
                <a href="https://github.com/tirupmehta/trace-guard" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">trace-guard</a>,
                an npm package that blocks AI bots; and{" "}
                <a href="https://makeagentready.tech" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">Agent Ready</a>,
                which checks how AI agents read a website.
              </p>
              <p className="mt-4">
                I also made TG Client for MCPE, which passed 30,000 downloads.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[128px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">I like</h2>
            <div>
              <p>
                Travelling, and going to tech events all around Gujarat. I also like websites that
                are clean, smooth and premium, and feel different from the AI-generated internet.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[128px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Right now</h2>
            <div>
              <p>
                AI and web development. I know cyber security too, and I use it to keep my websites
                secure instead of full of vulnerabilities.
              </p>
              <p className="mt-4">
                The rest is in my <Link href="/work" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">work</Link> and my{" "}
                <Link href="/writing" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">writing</Link>.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[128px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Connect</h2>
            <div>
            <p className="mb-4">
              I am open to collaboration, freelance engineering work, and conversations about
              systems security and frontend architecture. The best ways to reach me are by
              email at{" "}
              <a href="mailto:contact@tirup.in" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">
                contact@tirup.in
              </a>{" "}
              or via the{" "}
              <a href="/contact" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">
                contact page
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6 text-ink-2">
              <a href="mailto:contact@tirup.in" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
                Email <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://github.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
                GitHub <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://www.linkedin.com/in/TirupMehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
                LinkedIn <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://peerlist.io/tirupmehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
                Peerlist <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://x.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
                X (Twitter) <ArrowUpRight size={13} className="opacity-40" />
              </a>
            </div>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[128px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Support</h2>
            <div>
            <p className="mb-4">
              If my work or writing has helped you, you can support what I build with a coffee.
            </p>
            <a
              href="https://buymeacoffee.com/tirupmehta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm leading-6 text-ink-2 hover:text-ink transition-colors"
            >
              <Coffee size={14} className="opacity-60" /> Buy me a coffee <ArrowUpRight size={13} className="opacity-40" />
            </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter
        note={
          <span data-nosnippet>
            Son of Jayrambhai Mehta and Purviben Mehta, with love and&nbsp;gratitude.
          </span>
        }
      />
    </main>
  )
}
