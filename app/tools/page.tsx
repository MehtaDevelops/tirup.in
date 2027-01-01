import type { Metadata } from "next"
import Link from "next/link"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Tools",
  description: "Privacy-first, client-side developer utilities and marketing attribution tools built by Tirup Mehta.",
  alternates: { canonical: "/tools" },
  openGraph: { url: "/tools" },
}

const tools = [
  {
    title: "QR Studio",
    description: "Pro vector QR code and Wi-Fi credential generator. 100% offline & client-side.",
    slug: "/tool/qr",
  },
  {
    title: "UTM Builder",
    description: "GA4 campaign URL generator and link attribution studio with bulk exports.",
    slug: "/tools/utm-builder",
  },
]

export default function ToolsPage() {
  return (
    <main className="relative flex flex-1 flex-col">
      {/* Tools Section */}
      <section className="section reading-column pb-10 md:pb-12">
        <h1 className="sr-only">Developer Tools &amp; Utilities</h1>
        <div className="flex flex-col">
          {tools.map((tool, index) => {
            return (
              <div key={tool.slug} className="relative">
                <Link
                  href={tool.slug}
                  className={`group block ${index === 0 ? "pb-4" : index === tools.length - 1 ? "pt-4 pb-0 border-t" : "py-4 border-t"} border-line-2`}
                  suppressHydrationWarning
                >
                  <div className="flex flex-col gap-1">
                    <span className="row-title self-start text-lg font-semibold tracking-[-0.025em] text-ink group-hover:text-accent transition-colors duration-300">
                      {tool.title}
                    </span>
                    <span className="text-sm leading-6 text-ink-2 group-hover:text-ink-2 transition-colors duration-300">
                      {tool.description}
                    </span>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
