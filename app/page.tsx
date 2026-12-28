import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import SiteSchemaExtras from "@/components/site-schema-extras"
import HeroDots from "@/components/hero-dots"
import { InlineIconLink, LinkIcon } from "@/components/inline-link-icons"

export const metadata: Metadata = {
  title: {
    // Distinct from the visible H1 ("Tirup Mehta" in the header) so the
    // homepage is not a byte-identical title/H1 duplicate.
    absolute: "Tirup Mehta | Software Engineer",
  },
  description: "Tirup Mehta is a software engineering student building secure, high-performance web interfaces. Frontend, cryptography, and systems security. Based in Gujarat, India.",
  alternates: {
    canonical: "https://tirup.in"
  }
}

const featured = [
  { slug: "makeagentready", title: "Agent Ready", summary: "Check what AI agents can read on a site or in a repo." },
  { slug: "modelregistry", title: "ModelRegistry", summary: "Track AI model releases through an open API and RSS feed." },
  { slug: "draft", title: "Draft", summary: "Dictate into Windows apps with all audio processed offline." },
]

export default function Home() {
  const currentYear = new Date().getFullYear()

  return (
    <main className="relative flex flex-1 flex-col">
      <SiteSchemaExtras />

      {/*
        SSR content block for AI crawlers and agents that do not execute JavaScript.
        <noscript> is hidden from JS-enabled browsers but present in raw HTML.
      */}
      <noscript>
        <article style={{ maxWidth: "48rem", margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "sans-serif", lineHeight: 1.7, color: "#111" }}>
          <h2>Tirup Mehta, Software Engineer</h2>
          <p>
            Tirup Mehta is a software engineering student building secure, high-performance web interfaces. Frontend, cryptography, and systems security. Based in Gujarat, India.
          </p>

          <h2>About</h2>
          <p className="font-medium">
            I&apos;m a software engineering student in Gujarat who builds small user-facing products, from web interfaces to privacy-focused desktop software. I focus on making them clear to use and dependable underneath.
          </p>
          <p>
            I built <Link href="/projects/makeagentready">Agent Ready</Link> to scan websites and GitHub repositories for AI readiness and generate fixes. I also built <Link href="/projects/modelregistry">ModelRegistry</Link>, an open AI model registry with a public API and RSS feed, and <Link href="/projects/draft">Draft</Link>, a private, offline dictation app for Windows.
          </p>
          <p>
            I write about building and securing software on my <a href="https://blogs.tirup.in">engineering blog</a> and share code on <a href="/github">GitHub</a>. Hiring for frontend or product engineering? <a href="/contact">Get in touch</a>.
          </p>

          <h2>Technical Stack</h2>
          <ul>
            <li><strong>Languages:</strong> TypeScript, JavaScript</li>
            <li><strong>Frameworks:</strong> React, Next.js</li>
            <li><strong>Styling &amp; UI:</strong> Tailwind CSS, Motion, shadcn/ui, Base UI</li>
            <li><strong>Backend &amp; Databases:</strong> Convex, Supabase, Redis, MongoDB</li>
            <li><strong>Security focus:</strong> Secure key exchange, CSP, cryptographic protocols, data protection</li>
          </ul>

          <h2>Navigation</h2>
          <ul>
            <li><a href="/work">Work &amp; Projects</a></li>
            <li><a href="/skills">Technical Skills</a></li>
            <li><Link href="/writing">Writing</Link></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>

          <h2>Connect</h2>
          <ul>
            <li><a href="mailto:contact@tirup.in" rel="noopener noreferrer">Email</a></li>
            <li><a href="https://github.com/TirupMehta" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/TirupMehta" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://blogs.tirup.in" rel="noopener noreferrer">Engineering Blog</a></li>
            <li><a href="https://peerlist.io/tirupmehta" rel="noopener noreferrer">Peerlist</a></li>
            <li><a href="https://x.com/TirupMehta" rel="noopener noreferrer">X (Twitter)</a></li>
          </ul>
        </article>
      </noscript>

      {/* Intro/Hero Section */}
      <section className="section pb-8 reading-column">
        <div className="space-y-3 lede">
          <p>
            I&apos;m a software engineering student in Gujarat. I build web tools and desktop
            software, with a particular interest in privacy and security.
          </p>
          <p>
            I write about what I build on my <InlineIconLink href="https://blogs.tirup.in" icon="code" external>engineering blog</InlineIconLink> and share code on <InlineIconLink href="/github" icon="github">GitHub</InlineIconLink>.
            {" "}Hiring for frontend or product engineering? <InlineIconLink href="/contact" icon="mail">Get in touch</InlineIconLink>.
          </p>
        </div>

        <section aria-labelledby="featured" className="mt-8 border-t border-line-1 pt-5">
          <div className="flex items-center justify-between mb-4">
            <h2 id="featured" className="eyebrow">Selected work</h2>
            <Link href="/work" className="hit-area text-sm text-ink-2 hover:text-ink">All work →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 sm:gap-4">
            {featured.map(({ slug, title, summary }) => (
              <div key={slug} className="feature">
                <Link href={`/projects/${slug}`} className="feature-link">
                  <span className="feature-shot">
                    <Image src={`/work/${slug}-sm.webp`} alt="" fill unoptimized className="object-cover object-top dark:hidden" />
                    <Image src={`/work/${slug}-dark-sm.webp`} alt="" fill unoptimized className="object-cover object-top hidden dark:block" />
                  </span>
                  <span>
                    <strong className="block text-[15px] leading-6 tracking-tight">{title}</strong>
                    <span className="block text-sm leading-5 text-ink-2 text-pretty">{summary}</span>
                  </span>
                </Link>
                {slug === "makeagentready" && (
                  <a href="https://peerlist.io/tirupmehta/project/agent-ready" className="feature-credit text-xs leading-5 text-ink-3 hover:text-ink">
                    Peerlist · #3 Project of the Week
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Connect Links */}
        <div className="relative">
          <div className="mt-8 border-t border-line-1 pt-5">
            <h2 className="eyebrow mb-4">
              Connect
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-4 text-sm leading-6 text-ink-2">
              <a href="https://github.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> LinkedIn
              </a>
              <a href="https://peerlist.io/tirupmehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Peerlist
              </a>
              <a href="https://happenstance.ai/u/tirupmehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Happenstance
              </a>
              <a href="https://x.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> X (Twitter)
              </a>
              <a href="https://www.kaggle.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Kaggle
              </a>
              <a href="https://g.dev/Tirup" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Google Dev
              </a>
              <a href="https://www.cloudskillsboost.google/public_profiles/5de29c1c-84d0-46a5-a4eb-5fa999499184" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Google Cloud
              </a>
              <a href="https://medium.com/@TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Medium
              </a>
              <a href="https://instagram.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Instagram
              </a>
              <a href="https://youtube.com/@TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-ink transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> YouTube
              </a>
            </div>
          </div>
        </div>

        {/* Dynamic Indicator Dots at the bottom of hero */}
        <HeroDots />
      </section>

      {/* Footer (original landing footer, restored) */}
      <footer className="mt-auto">
        <div className="reading-column">
          <div className="py-4 text-center border-t border-line-2">
            <p className="text-sm leading-6 text-ink-2" suppressHydrationWarning>
              © {currentYear} Tirup Mehta
              <span aria-hidden="true"> · </span>
              <Link href="/about" className="transition-colors hover:text-ink">About</Link>
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
