import type { Metadata } from "next"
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
    <main className="relative flex flex-1 flex-col">
      {/* Skills Section */}
      <section className="section pb-10 md:pb-12 reading-column">
        <h1 className="sr-only">Technical Skills</h1>
        <div className="space-y-4 lede max-w-3xl mb-8">
          <p>
            I build interfaces with React and TypeScript. For most projects, I use Next.js for the app and Tailwind CSS for styling.
          </p>
        </div>
        <SkillsSection />
      </section>

      <SiteFooter />
    </main>
  )
}
