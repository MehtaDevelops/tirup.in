import type { Metadata } from "next"
import Header from "@/components/header"
import SkillsSection from "@/components/skills-section"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Skills",
  description: "View the technical skills and core stack utilized by Tirup Mehta across frontend, backend, and security development.",
  alternates: { canonical: "/skills" },
  openGraph: { url: "/skills" },
}

export default function SkillsPage() {
  return (
    <main className="relative min-h-dvh flex flex-col">
      <Header />

      {/* Skills Section */}
      <section className="section pb-8 max-w-4xl mx-auto w-full px-6 md:px-20">
        <h1 className="sr-only">Technical Skills</h1>
        <div className="space-y-3 text-base md:text-lg font-light text-black/70 dark:text-white/70 leading-relaxed max-w-3xl mb-8">
          <p>
            Frontend first: TypeScript, React and Next.js interfaces with Tailwind CSS,
            Motion and shadcn/ui, backed by Convex, Supabase, MongoDB and Redis, and
            shipped with Git, Docker and Figma in the loop.
          </p>
        </div>
        <SkillsSection />
      </section>

      <SiteFooter />
    </main>
  )
}
