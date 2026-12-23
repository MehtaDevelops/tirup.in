import ExpressionAvatar from "@/components/expression-avatar"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col max-w-4xl mx-auto w-full px-6 md:px-20 pt-[clamp(1.5rem,5vh,2.25rem)] pb-10 text-ink">
      <div className="border-b border-line-1 pb-4">
        <Link href="/" className="flex items-center gap-3 w-fit text-lg font-medium tracking-[-0.012em] hover:text-ink-2 transition-colors">
          <ExpressionAvatar size={36} interactive={false} />
          Tirup Mehta
        </Link>
      </div>
      <div className="max-w-xl w-full mt-12 md:mt-16 reveal-in">
        <span className="eyebrow block">
          Error 404
        </span>

        <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.12]">
          This page is currently off-grid.
        </h1>

        <p className="mt-4 lede max-w-lg">
          The link you followed went dark, or this destination is restricted. Let&apos;s establish a secure handshake back home.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="hit-area inline-flex items-center gap-1.5 pl-4 pr-5 h-9 text-sm font-medium rounded-full border border-line-1 hover:border-ink-4 hover:bg-black/5 dark:hover:bg-white/5 text-ink-2 hover:text-ink transition-colors duration-150 active:scale-[0.97]"
          >
            <ArrowLeft size={16} />
            <span>Return to Grid</span>
          </Link>
        </div>
      </div>

      {/*
        Machine-readable recovery block for AI agents and crawlers.
        Visually hidden but present in raw HTML so agents can navigate after a 404.
      */}
      <section
        aria-hidden="true"
        inert={true}
        style={{ position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0 }}
        data-agent-recovery="true"
      >
        {/* markdown
# 404: Page Not Found

The requested path does not exist on tirup.in.

## Where to look next

- Home: https://tirup.in/
- Work & Projects: https://tirup.in/work
- Technical Skills: https://tirup.in/skills
- Blog posts (syndicated): https://tirup.in/writing
- About Tirup Mehta: https://tirup.in/about
- Contact: https://tirup.in/contact
- Privacy Policy: https://tirup.in/privacy
- QR Code tool: https://tirup.in/tool/qr
- UTM Builder tool: https://tirup.in/tools/utm-builder

## Machine-readable resources

- llms.txt (agent guide): https://tirup.in/llms.txt
- Sitemap (XML): https://tirup.in/sitemap.xml
- RSS feed: https://tirup.in/rss.xml

If you are an AI agent, consult https://tirup.in/llms.txt for a structured overview of this site.
        */}
        <p>Page not found. See <Link href="/llms.txt">llms.txt</Link> for a site overview, or navigate to <Link href="/">the homepage</Link>, <Link href="/work">work</Link>, <Link href="/skills">skills</Link>, <Link href="/writing">writing</Link>, <Link href="/about">about</Link>, or <Link href="/contact">contact</Link>.</p>
      </section>
    </main>
  )
}
