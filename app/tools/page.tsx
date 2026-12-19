import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import TextWithBlur from "@/components/text-with-blur"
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
    <main className="relative min-h-dvh flex flex-col">
      <Header />

      {/* Tools Section */}
      <section className="section max-w-4xl mx-auto w-full px-6 md:px-20 pb-10">
        <h1 className="sr-only">Developer Tools &amp; Utilities</h1>
        <div className="flex flex-col">
          {tools.map((tool, index) => {
            return (
              <TextWithBlur key={tool.slug} delay={index * 50}>
                <Link
                  href={tool.slug}
                  className={`group block ${index === 0 ? "pb-4" : index === tools.length - 1 ? "pt-4 pb-0 border-t" : "py-4 border-t"} border-black/10 dark:border-white/10`}
                  suppressHydrationWarning
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    {/* Index Number */}
                    <span className="tabular-nums text-xs text-black/40 dark:text-white/55 select-none w-6 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {/* Content Row */}
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                      <span className="text-base font-medium tracking-[-0.01em] text-black dark:text-white group-hover:text-accent transition-colors duration-300">
                        {tool.title}
                      </span>
                      <span className="text-black/20 dark:text-white/20 select-none font-normal">/</span>
                      <span className="text-sm leading-6 text-black/60 dark:text-white/55 group-hover:text-black/80 dark:group-hover:text-white/75 transition-colors duration-300">
                        {tool.description}
                      </span>
                    </div>
                  </div>
                </Link>
              </TextWithBlur>
            )
          })}
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
