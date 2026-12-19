import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import SiteSchemaExtras from "@/components/site-schema-extras"
import SiteFooter from "@/components/site-footer"
import { ArrowUpRight, Coffee } from "lucide-react"

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Tirup Mehta, software engineer, open-source author, and cryptography enthusiast based in Gujarat, India.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
}

export default function AboutPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />
      <SiteSchemaExtras />

      <section className="section px-6 md:px-20 pb-10 max-w-4xl mx-auto w-full">
        <h1 className="sr-only">About Me</h1>

        <div className="space-y-8 text-base leading-7 tracking-[-0.008em] text-black dark:text-white max-w-3xl">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">Background</h2>
            <p>
              I am Tirup Mehta, a software engineer based in Gujarat, India, working at the
              intersection of frontend engineering, systems security, and cryptography. My work
              spans building fast, secure web applications and publishing open-source developer
              tools used in production environments around the world.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">What I build</h2>
            <p>
              My technical focus is on creating interfaces where visual clarity meets system
              performance. I specialise in React and Next.js frontends with secure-by-default
              architectures: strict Content Security Policies, cryptographic data pipelines,
              and stateless session designs that reduce attack surface without degrading user
              experience.
            </p>
            <p className="mt-4">
              On the security side, I have shipped trace-guard, a production-grade
              behavioural security engine that detects and blocks AI agents and Vision-Language
              Model (VLM) bots at the edge. It is available as an npm package and is actively
              maintained. I have also built GleanBox, an open-source structured data harvesting
              and intelligence toolkit for developers.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">Open Source</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://makeagentready.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors"
                >
                  Agent Ready <ArrowUpRight size={13} className="opacity-40" />
                </a>
                {" "}<span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">/</span>{" "}A website I built: scans sites and GitHub repos the way AI engines and coding agents read them, and generates the files that fix what they get wrong.
              </li>
              <li>
                <a
                  href="https://modelregistry.tirup.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors"
                >
                  ModelRegistry <ArrowUpRight size={13} className="opacity-40" />
                </a>
                {" "}<span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">/</span>{" "}Open frontier AI model registry with free REST API.
              </li>
              <li>
                <a
                  href="https://github.com/tirupmehta/trace-guard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors"
                >
                  trace-guard (GitHub) <ArrowUpRight size={13} className="opacity-40" />
                </a>
                {" "}<span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">/</span>{" "}Behavioural security engine, blocks AI/VLM bots at the edge. Published on npm as trace-guard.
              </li>
              <li>
                <a
                  href="https://github.com/TirupMehta/GleanBox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors"
                >
                  GleanBox (GitHub) <ArrowUpRight size={13} className="opacity-40" />
                </a>
                {" "}<span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">/</span>{" "}Structured data harvesting and intelligence toolkit.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">Writing</h2>
            <p>
              I write about interface engineering, web performance, cryptographic system design,
              and application security on my engineering blog at{" "}
              <a
                href="https://blogs.tirup.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors underline underline-offset-2"
              >
                blogs.tirup.in
              </a>
              . Selected essays are syndicated to the{" "}
              <Link href="/writing" className="hover:text-black dark:hover:text-white transition-colors underline underline-offset-2">
                /writing
              </Link>{" "}
              section of this portfolio.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">Values</h2>
            <p>
              I believe good software is an act of craft. Every decision, from type signatures
              to HTTP headers, carries responsibility. Security and privacy should be
              first-class design constraints, not afterthoughts. I am drawn to systems where
              correct behaviour is enforced by structure rather than discipline alone.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">Connect</h2>
            <p className="mb-4">
              I am open to collaboration, freelance engineering work, and conversations about
              systems security and frontend architecture. The best ways to reach me are by
              email at{" "}
              <a href="mailto:contact@tirup.in" className="hover:text-black dark:hover:text-white transition-colors underline underline-offset-2">
                contact@tirup.in
              </a>{" "}
              or via the{" "}
              <a href="/contact" className="hover:text-black dark:hover:text-white transition-colors underline underline-offset-2">
                contact page
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6 text-black/60 dark:text-white/55">
              <a href="mailto:contact@tirup.in" className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
                Email <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://github.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
                GitHub <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://www.linkedin.com/in/TirupMehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
                LinkedIn <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://peerlist.io/tirupmehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
                Peerlist <ArrowUpRight size={13} className="opacity-40" />
              </a>
              <a href="https://x.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
                X (Twitter) <ArrowUpRight size={13} className="opacity-40" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-3">Support</h2>
            <p className="mb-4">
              If my work or writing has helped you, you can support what I build with a coffee.
            </p>
            <a
              href="https://buymeacoffee.com/tirupmehta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm leading-6 text-black/60 dark:text-white/55 hover:text-black dark:hover:text-white transition-colors"
            >
              <Coffee size={14} className="opacity-60" /> Buy me a coffee <ArrowUpRight size={13} className="opacity-40" />
            </a>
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
