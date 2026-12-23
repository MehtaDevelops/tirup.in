import type { Metadata } from "next"
import Link from "next/link"
import ExpressionAvatar from "@/components/expression-avatar"
import TextWithBlur from "@/components/text-with-blur"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for tirup.in: what data is collected, how it is used, and how to contact Tirup Mehta with data questions.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
  // A privacy policy is a trust/E-E-A-T page and is listed in sitemap.ts, so it
  // has to be indexable. `nofollow` also blocked the only links on it (contact).
  robots: { index: true, follow: true, "max-image-preview": "large" },
}

export default function PrivacyPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <section className="section flex-1 px-6 md:px-20 pt-6 sm:pt-8 md:pt-10 pb-10 md:pb-12 max-w-4xl mx-auto w-full">
        <TextWithBlur>
          <div className="flex items-center justify-between gap-3 sm:gap-4 mb-4 select-none">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-sm leading-6 text-ink-3 min-w-0 flex-1 flex-wrap"
            >
              <Link
                href="/"
                className="flex items-center gap-1.5 hover:text-ink transition-colors shrink-0"
              >
                <div className="shrink-0">
                  <ExpressionAvatar size={20} interactive={false} face="laugh" />
                </div>
                <span className="whitespace-nowrap">Tirup Mehta</span>
              </Link>
              <span aria-hidden="true" className="text-ink-4 select-none shrink-0">
                ›
              </span>
              <span aria-current="page" className="text-ink-3">Privacy Policy</span>
            </nav>

            <div className="flex items-center h-5 shrink-0">
              <AnimatedThemeToggler
                variant="circle"
                className="hit-area flex items-center justify-center w-8 h-8 -my-1.5 rounded-full text-ink-3 hover:text-ink hover:bg-black/5 dark:hover:bg-white/5 border border-line-2 transition-all duration-150 cursor-pointer shrink-0 active:scale-[0.97]"
              />
            </div>
          </div>
        </TextWithBlur>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance !leading-[1.06] text-ink mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs leading-5 text-ink-3 mb-8">
          Last updated: October 2026
        </p>

        <div className="space-y-8 text-base leading-7 tracking-[-0.008em] text-ink max-w-3xl">
          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Overview</h2>
            <div>
              <p>
                This policy covers the personal portfolio site at tirup.in and its subdomains
                operated by Tirup Mehta. It describes what data is collected when you visit,
                how that data is used, and the choices available to you. This site is a
                personal portfolio and does not sell or share personal data with third parties
                for advertising purposes.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Data collected automatically</h2>
            <div>
              <p>
                When you visit tirup.in, the following data is collected automatically through
                third-party analytics services:
              </p>
              <ul className="mt-3 space-y-2 list-disc pl-5 text-pretty">
                <li>
                  <strong>Vercel Analytics</strong>: page view counts, device type, browser,
                  operating system, and country-level geolocation. Vercel does not collect
                  personally identifiable information. Data is processed by Vercel Inc. under
                  their{" "}
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors"
                  >
                    Privacy Policy
                  </a>
                  .
                </li>
                <li>
                  <strong>Google Analytics / Google Tag Manager</strong>: page views, session
                  duration, traffic source, and device type. Google Analytics uses cookies to
                  distinguish visitors. IP addresses are anonymised. Data is processed by
                  Google LLC under their{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors"
                  >
                    Privacy Policy
                  </a>
                  .
                </li>
                <li>
                  <strong>Vercel Speed Insights</strong>: Core Web Vitals and performance
                  metrics aggregated at the page level. No user identifiers are stored.
                </li>
              </ul>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Cookies</h2>
            <div>
              <p>
                This site uses cookies set by Google Analytics to distinguish returning visitors
                and measure session duration. A light or dark theme preference is stored in your
                browser&apos;s localStorage and in a first-party cookie named
                <code className="mx-1 whitespace-nowrap rounded-md bg-black/5 px-1 py-0.5 text-sm dark:bg-white/10">tirup-theme</code>
                so that this site and blogs.tirup.in open in the same mode. That cookie holds one
                word, <em>light</em> or <em>dark</em>, carries no identifier, and is never sent to a
                third party. No first-party session cookies, login cookies, or tracking pixels
                beyond the analytics services listed above are set.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Data not collected</h2>
            <div>
              <p>This site does not collect:</p>
              <ul className="mt-3 space-y-2 list-disc pl-5 text-pretty">
                <li>Account registration data: there is no user authentication on this site.</li>
                <li>Form submissions or contact form data: contact happens via external platforms.</li>
                <li>Payment or billing information.</li>
                <li>Precise geolocation beyond country level.</li>
              </ul>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Third-party links</h2>
            <div>
              <p>
                This site links to external services (GitHub, LinkedIn, npm, Peerlist, etc.).
                Those services operate under their own privacy policies. Tirup Mehta is not
                responsible for their data practices.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Data retention and deletion</h2>
            <div>
              <p>
                Analytics data is retained according to the default policies of Vercel and
                Google Analytics (typically 14 months for Google Analytics event data).
                As this site does not collect first-party personal data, there is no
                first-party data to delete.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Your rights</h2>
            <div>
              <p>
                If you are located in the European Economic Area or the United Kingdom you
                have rights under GDPR/UK GDPR to access, rectify, or erase personal data.
                For data held by Google Analytics, you can use Google&apos;s{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors"
                >
                  opt-out browser add-on
                </a>
                . To exercise any rights regarding data processed on behalf of this site,
                contact Tirup via the{" "}
                <a href="/contact" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">
                  contact page
                </a>
                .
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Changes to this policy</h2>
            <div>
              <p>
                This policy may be updated to reflect changes in analytics tooling or
                applicable law. Material changes will be noted by updating the date at
                the top of this page. Continued use of the site after a policy update
                constitutes acceptance of the revised terms.
              </p>
            </div>
          </div>

          <div className="md:grid md:grid-cols-[160px_1fr] md:gap-x-8">
            <h2 className="eyebrow mb-3 md:mb-0 md:pt-1.5">Contact</h2>
            <div>
              <p>
                Questions or requests relating to this privacy policy should be directed
                to Tirup Mehta at{" "}
                <a
                  href="mailto:contact@tirup.in"
                  className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors"
                >
                  contact@tirup.in
                </a>{" "}
                or via the{" "}
                <a href="/contact" className="underline decoration-ink-4 underline-offset-4 hover:decoration-ink-3 transition-colors">
                  contact page
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
