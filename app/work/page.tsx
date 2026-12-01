import type { Metadata } from "next"
import Header from "@/components/header"
import WorkList from "@/components/work-list"
import { projectsList as projects } from "@/lib/projects-data"
import SiteFooter from "@/components/site-footer"

// Screenshots live in public/work/<slug>.jpg
const PREVIEWS = ["modelregistry", "draft", "makeagentready", "trace-guard", "archive", "utm-builder", "qr-studio", "archive", "trace-guard"]

// These also have a dark-theme shot, shown when the visitor is on the dark theme.
const DARK_PREVIEWS = ["modelregistry", "draft", "makeagentready", "utm-builder", "qr-studio", "archive", "trace-guard"]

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
