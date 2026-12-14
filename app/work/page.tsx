import type { Metadata } from "next"
import Header from "@/components/header"
import WorkList from "@/components/work-list"
import { projectsList as projects } from "@/lib/projects-data"
import { PROJECT_SHOTS } from "@/lib/project-shots"
import SiteFooter from "@/components/site-footer"

const PREVIEWS = Object.keys(PROJECT_SHOTS)
const DARK_PREVIEWS = PREVIEWS.filter((slug) => PROJECT_SHOTS[slug].dark)

export const metadata: Metadata = {
  title: "Work",
  description: "Explore projects, developer tools, and security libraries built by Tirup Mehta.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work" },
}

export default function WorkPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />

      {/* Projects Section */}
      <section className="section max-w-4xl mx-auto w-full px-6 md:px-20 pb-8">
        <h1 className="sr-only">Selected Work &amp; Projects</h1>
        <div className="space-y-3 text-base md:text-lg font-light text-black/70 dark:text-white/70 leading-relaxed max-w-3xl mb-8">
          <p>
            Selected products and tools I have designed and built, from a public AI model
            registry and on-device dictation to security libraries and browser utilities.
            Each entry links to a short case page with the build notes.
          </p>
        </div>
        <WorkList
          projects={projects.filter((project) => !project.hidden)}
          previews={PREVIEWS}
          darkPreviews={DARK_PREVIEWS}
        />
      </section>

      <SiteFooter />
    </main>
  )
}
