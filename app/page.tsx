import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import SiteSchemaExtras from "@/components/site-schema-extras"
import TextWithBlur from "@/components/text-with-blur"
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

export default function Home() {
  const currentYear = new Date().getFullYear()

  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />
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
          <p>
            I&apos;m a software engineering student in Gujarat who builds small user-facing products, from web interfaces to privacy-focused desktop software. I focus on making them clear to use and dependable underneath.
          </p>
          <p>
            I built <Link href="/projects/modelregistry">ModelRegistry</Link>, an open AI model registry with a public API and RSS feed, and <Link href="/projects/draft">Draft</Link>, an offline Windows dictation app that transcribes on-device without sending audio to the cloud.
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
      <section className="section px-6 md:px-20 pb-8 max-w-4xl mx-auto w-full">
        {/* Story Description Paragraphs */}
        <div className="space-y-6 text-base md:text-lg font-light text-black/70 dark:text-white/70 leading-relaxed max-w-3xl">
          <TextWithBlur delay={150}>
            <p>
              I&apos;m a software engineering student in Gujarat who builds small user-facing products, from web interfaces to privacy-focused desktop software. I focus on making them clear to use and dependable underneath.
            </p>
          </TextWithBlur>

          <TextWithBlur delay={200}>
            <p>
              I built <InlineIconLink href="/projects/modelregistry" icon="cube">ModelRegistry</InlineIconLink>, an open AI model registry with a public API and RSS feed, and <InlineIconLink href="/projects/draft" icon="wave">Draft</InlineIconLink>, an offline Windows dictation app that transcribes on-device without sending audio to the cloud.
            </p>
          </TextWithBlur>

          <TextWithBlur delay={250}>
            <p>
              I write about building and securing software on my <InlineIconLink href="https://blogs.tirup.in" icon="code" external>engineering blog</InlineIconLink> and share code on <InlineIconLink href="/github" icon="github">GitHub</InlineIconLink>. Hiring for frontend or product engineering? <InlineIconLink href="/contact" icon="mail">Get in touch</InlineIconLink>.
            </p>
          </TextWithBlur>
        </div>

        {/* Connect Links */}
        <TextWithBlur delay={300}>
          <div className="mt-8 border-t border-black/5 dark:border-white/5 pt-6">
            <h2 className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/40 dark:text-white/40 mb-6">
              Connect
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-4 text-xs md:text-sm font-light text-black/55 dark:text-white/55">
              <a href="https://github.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> LinkedIn
              </a>
              <a href="https://peerlist.io/tirupmehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Peerlist
              </a>
              <a href="https://happenstance.ai/u/tirupmehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Happenstance
              </a>
              <a href="https://x.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> X (Twitter)
              </a>
              <a href="https://www.kaggle.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Kaggle
              </a>
              <a href="https://g.dev/Tirup" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Google Dev
              </a>
              <a href="https://www.cloudskillsboost.google/public_profiles/5de29c1c-84d0-46a5-a4eb-5fa999499184" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Google Cloud
              </a>
              <a href="https://medium.com/@TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Medium
              </a>
              <a href="https://instagram.com/TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> Instagram
              </a>
              <a href="https://youtube.com/@TirupMehta" target="_blank" rel="noopener noreferrer" className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1 w-fit">
                <LinkIcon name="arrow" /> YouTube
              </a>
            </div>
          </div>
        </TextWithBlur>

        {/* Dynamic Indicator Dots at the bottom of hero */}
        <HeroDots />
      </section>

      {/* Footer (original landing footer, restored) */}
      <footer className="mt-auto">
        <div className="max-w-4xl mx-auto w-full px-6 md:px-20">
          <div className="py-4 text-center border-t border-black/10 dark:border-white/10">
            <p className="text-xs md:text-sm text-black/40 dark:text-white/40" suppressHydrationWarning>
              © {currentYear} Tirup Mehta
              <span aria-hidden="true"> · </span>
              <Link href="/about" className="transition-colors hover:text-black dark:hover:text-white">About</Link>
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
