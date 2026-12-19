import type { Metadata } from "next"
import Header from "@/components/header"
import TextWithBlur from "@/components/text-with-blur"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Tirup Mehta for collaboration, freelance engineering work, and conversations about systems security and frontend architecture.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
}

const channels = [
  {
    name: "Email",
    handle: "contact@tirup.in",
    href: "mailto:contact@tirup.in",
    note: "Best for direct inquiries, project briefs, and collaboration.",
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/TirupMehta",
    href: "https://www.linkedin.com/in/TirupMehta",
    note: "Preferred for professional outreach and partnership inquiries.",
  },
  {
    name: "Peerlist",
    handle: "peerlist.io/tirupmehta",
    href: "https://peerlist.io/tirupmehta",
    note: "Developer community profile. Good for peer-to-peer conversations.",
  },
  {
    name: "GitHub",
    handle: "github.com/TirupMehta",
    href: "https://github.com/TirupMehta",
    note: "Open an issue or discussion on any of my public repositories.",
  },
  {
    name: "X",
    handle: "x.com/TirupMehta",
    href: "https://x.com/TirupMehta",
    note: "Quick questions, public technical discussion, and industry conversations.",
  },
  {
    name: "Happenstance",
    handle: "happenstance.ai/u/tirupmehta",
    href: "https://happenstance.ai/u/tirupmehta",
    note: "Professional networking profile for finding collaborators and peers.",
  },
]

const availableFor = [
  "Freelance frontend & full-stack engineering",
  "Security review & hardening",
  "Secure architecture consulting",
  "Open-source collaboration",
  "Technical writing & guest contributions",
]

export default function ContactPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />

      <section className="section px-6 md:px-20 pb-10 max-w-4xl mx-auto w-full">
        <h1 className="sr-only">Contact Tirup Mehta</h1>

        {/* Intro */}
        <TextWithBlur delay={50}>
          <div className="space-y-4 text-base leading-7 tracking-[-0.008em] text-black dark:text-white max-w-3xl mb-4">
            <p>
              Open to well-scoped freelance work, technical collaboration, and conversations
              about frontend architecture, web security, and cryptographic system design.
            </p>
          </div>
        </TextWithBlur>

        {/* Channels: same row rhythm as /work and /writing (index, title / handle, note) */}
        <TextWithBlur delay={100}>
          <div className="flex flex-col">
            {channels.map((ch, index) => {
              const external = !ch.href.startsWith("mailto:")
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group block py-4 border-t border-black/10 dark:border-white/10"
                >
                  <div className="flex gap-4 md:gap-6">
                    {/* Index */}
                    <span className="tabular-nums text-xs leading-6 text-black/40 dark:text-white/55 select-none w-6 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      {/* Title / handle */}
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-base font-medium leading-6 tracking-[-0.012em] text-black dark:text-white group-hover:text-accent [transition:color_80ms_ease-out]">
                          {ch.name}
                        </span>
                        <span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none font-normal">
                          /
                        </span>
                        <span className="min-w-0 break-words text-sm leading-6 text-black/60 dark:text-white/55 group-hover:text-black/80 dark:group-hover:text-white/75 [transition:color_80ms_ease-out]">
                          {ch.handle}
                        </span>
                      </div>

                      {/* Note */}
                      {ch.note && (
                        <p className="mt-0.5 max-w-2xl text-sm leading-6 text-black/45 dark:text-white/45 text-pretty">
                          {ch.note}
                        </p>
                      )}
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </TextWithBlur>

        {/* Available for */}
        <TextWithBlur delay={150}>
          <div className="border-t border-black/10 dark:border-white/10 pt-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-4">
              Available for
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 text-sm leading-6 text-black/60 dark:text-white/55">
              {availableFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </TextWithBlur>
      </section>

      <SiteFooter />
    </main>
  )
}
