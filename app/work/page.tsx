import type { Metadata } from "next"
import Link from "next/link"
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
    <main className="relative flex flex-1 flex-col">
      {/* Projects Section */}
      <section className="section reading-column pb-10 md:pb-12">
        <h1 className="sr-only">Selected Work &amp; Projects</h1>
        <div className="space-y-4 lede max-w-3xl mb-8">
          <p>
            Explore my projects, try the{" "}
            <Link className="intro-link" href="/components">React components</Link>{" "}
            or use the <Link className="intro-link" href="/tools">developer tools</Link>.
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
