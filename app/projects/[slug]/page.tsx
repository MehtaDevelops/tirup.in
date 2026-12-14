import type { Metadata } from "next"
import Link from "next/link"
import ProjectFigure from "@/components/project-figure"
import TextWithBlur from "@/components/text-with-blur"
import ExpressionAvatar from "@/components/expression-avatar"
import { ArrowUpRight } from "lucide-react"
import { projectsData, projectsList } from "@/lib/projects-data"
import { getProjectShot } from "@/lib/project-shots"
import { serializeJsonLd } from "@/lib/json-ld"
import { notFound } from "next/navigation"
import SiteFooter from "@/components/site-footer"

interface PageProps {
  params: Promise<{ slug: string }>
}

// Only allow slugs matching keys in projectsData (alphanumeric, hyphens)
const SAFE_SLUG_RE = /^[a-zA-Z0-9_-]{1,100}$/

function isValidSlug(slug: string): boolean {
  return SAFE_SLUG_RE.test(slug)
}

/** Validate that a URL uses https only (http allowed for localhost): blocks javascript: and data: */
function isSafeUrl(url: string | undefined): boolean {
  if (!url) return false
  try {
    const u = new URL(url.startsWith("//") ? `https:${url}` : url)
    if (u.protocol === "https:") return true
    if (u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1")) return true
    return false
  } catch {
    return false
  }
}

function isNumericMetric(val: string): boolean {
  return val.length <= 8 && /^[0-9%k+v.s/ -]+$/i.test(val);
}

interface Project {
  title: string
  description: string
  fullDescription: string
  liveUrl?: string
  github?: string
  isPrivate?: boolean
  documentationUrl?: string
  techStack?: string[]
  engine?: string
  stats: Record<string, string>
  details?: { title: string; content: string }[]
}

// Pre-render all known projects at build time (data is static)
export function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({ slug }))
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  // Validate slug before lookup
  if (!isValidSlug(slug)) return { title: "Project Not Found" }

  const normalizedSlug = slug.toLowerCase()
  const project = Object.prototype.hasOwnProperty.call(projectsData, normalizedSlug)
    ? (projectsData[normalizedSlug as keyof typeof projectsData] as Project)
    : undefined

  if (project) {
    const canonicalUrl = `/projects/${normalizedSlug}`
    return {
      title: project.title,
      description: project.description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: `${project.title} | Tirup Mehta`,
        description: project.description,
        type: "website",
        url: canonicalUrl,
        // Share image comes from ./opengraph-image.tsx
      },
      twitter: {
        card: "summary_large_image",
        title: `${project.title} | Tirup Mehta`,
        description: project.description,
      },
    }
  }
  return {
    title: "Project Not Found",
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params

  // Validate slug strictly: prevents path traversal and injection via URL params
  if (!isValidSlug(slug)) {
    notFound()
  }

  const normalizedSlug = slug.toLowerCase()
  const project = Object.prototype.hasOwnProperty.call(projectsData, normalizedSlug)
    ? (projectsData[normalizedSlug as keyof typeof projectsData] as Project)
    : undefined

  if (!project) {
    notFound()
  }

  // Next project follows the order shown on /work (visible projects only), so
  // "Next" never lands on a project that is hidden from the list.
  const visibleSlugs = projectsList.filter((p) => !p.hidden && Object.prototype.hasOwnProperty.call(projectsData, p.slug)).map((p) => p.slug)
  const currentIndex = visibleSlugs.indexOf(normalizedSlug)
  const nextSlug = visibleSlugs[(currentIndex + 1) % visibleSlugs.length]
  const nextProject = Object.prototype.hasOwnProperty.call(projectsData, nextSlug)
    ? (projectsData[nextSlug as keyof typeof projectsData] as Project)
    : undefined
  const nextShort = projectsList.find((p) => p.slug === nextSlug)
  const nextHost = (() => {
    try {
      return nextShort?.liveUrl ? new URL(nextShort.liveUrl).host.replace(/^www\./, "") : ""
    } catch {
      return ""
    }
  })()
  const shot = getProjectShot(normalizedSlug)
  const shotHost = (() => {
    try {
      return project.liveUrl ? new URL(project.liveUrl).host.replace(/^www\./, "") : undefined
    } catch {
      return undefined
    }
  })()
  const stats = project.stats ? Object.entries(project.stats) : []
  return (
    <main className="relative min-h-dvh flex flex-col">
      <div className="section px-6 md:px-20 pt-10 md:pt-28 pb-20 max-w-4xl mx-auto w-full">

        {/* Breadcrumb Header */}
        <TextWithBlur>
          <div className="flex items-center gap-2 text-xs md:text-sm text-black/45 dark:text-white/45 mb-10 select-none flex-wrap">
            <Link href="/" className="flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
              <div className="shrink-0">
                <ExpressionAvatar size={20} interactive={false} face="laugh" />
              </div>
              <span className="font-light">Tirup Mehta</span>
            </Link>
            <span className="text-black/20 dark:text-white/20 select-none">›</span>
            <Link href="/work" className="hover:text-black dark:hover:text-white transition-colors font-light">
              Work
            </Link>
            <span className="text-black/20 dark:text-white/20 select-none">›</span>
            <span className="truncate max-w-[200px] sm:max-w-xs font-light text-black/45 dark:text-white/45">{project.title}</span>
          </div>
        </TextWithBlur>

        {/* Header */}
        <div>
            {/* Project label + title */}
            <TextWithBlur delay={50}>
              <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-4">
                Project
              </p>
              <h1 className="text-3xl md:text-4xl font-light tracking-tight text-black dark:text-white mb-6">
                {project.title}
              </h1>
            </TextWithBlur>

            {/* Links row */}
            <TextWithBlur delay={80}>
              <div className="flex gap-6 text-sm md:text-base font-light text-black/45 dark:text-white/45 mb-6 border-b border-black/5 dark:border-white/5 pb-4">
                {project.liveUrl && isSafeUrl(project.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span className="link-hover pb-0.5">Live Demo</span> <ArrowUpRight size={12} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
                  </a>
                )}
                {project.github && !project.isPrivate && (() => {
                  // Build the full URL and validate it before rendering
                  const ghUrl = project.github.startsWith("http")
                    ? project.github
                    : `https://${project.github}`
                  return isSafeUrl(ghUrl) ? (
                    <a
                      href={ghUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span className="link-hover pb-0.5">Source Code</span> <ArrowUpRight size={12} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
                    </a>
                  ) : null
                })()}
                {project.documentationUrl && isSafeUrl(project.documentationUrl) && (
                  <a
                    href={project.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span className="link-hover pb-0.5">Docs</span> <ArrowUpRight size={12} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
                  </a>
                )}
              </div>
            </TextWithBlur>
          </div>

        {/* Description */}
        <TextWithBlur delay={100}>
          <div className="space-y-4 text-base md:text-lg font-light text-black/70 dark:text-white/70 leading-relaxed max-w-3xl mb-6">
            <p>{project.fullDescription}</p>
          </div>
        </TextWithBlur>

        {/* Hero screenshot: real capture of the live project, swapped per theme */}
        {shot && (
          <TextWithBlur delay={130}>
            <ProjectFigure
              title={project.title}
              shot={shot}
              href={project.liveUrl && isSafeUrl(project.liveUrl) ? project.liveUrl : undefined}
              caption={shotHost}
            />
          </TextWithBlur>
        )}

        {/* Key numbers sit right under the screenshot */}
        {stats.length > 0 && (
          <TextWithBlur delay={150}>
            <div
              className={`grid grid-cols-2 gap-x-8 gap-y-6 border-t border-black/10 dark:border-white/10 py-8 ${
                stats.length === 4 ? "md:grid-cols-4" : stats.length === 3 || stats.length >= 5 ? "md:grid-cols-3" : ""
              }`}
            >
              {stats.map(([key, value]) => {
                const isNum = isNumericMetric(String(value))
                return (
                  <div key={key}>
                    <h3 className="text-xs uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-1 select-none">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </h3>
                    <p
                      className={`font-light text-accent leading-snug text-wrap pretty ${
                        isNum ? "text-2xl md:text-3xl font-mono tabular-nums" : "text-base md:text-lg font-sans tracking-wide"
                      }`}
                    >
                      {String(value)}
                    </p>
                  </div>
                )
              })}
            </div>
          </TextWithBlur>
        )}

        {/* JSON-LD Structured Data for Software Application */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": project.title,
              "description": project.description,
              "applicationCategory": "WebApplication",
              "operatingSystem": "Web, Cross-platform",
              "url": `https://tirup.in/projects/${normalizedSlug}`,
              "offers": {
                "@type": "Offer",
                "price": "0.00",
                "priceCurrency": "USD"
              },
              ...(project.liveUrl ? { "downloadUrl": project.liveUrl } : {}),
              ...(project.github ? { "codeRepository": project.github.startsWith("http") ? project.github : `https://${project.github}` } : {}),
              "author": {
                "@id": "https://tirup.in/about#person"
              }
            })
          }}
        />

        {/* Details */}
        <div className="flex flex-col">
          {project.techStack && (
            <TextWithBlur>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-black/10 dark:border-white/10 py-10 md:py-12">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-xs text-black/45 dark:text-white/45 select-none">01</span>
                  <h2 className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/45 dark:text-white/45">Tech Stack</h2>
                </div>
                <div className="col-span-1 md:col-span-2 flex flex-wrap gap-2">
                  {project.techStack.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-black/5 dark:bg-white/5 text-xs font-light border border-black/5 dark:border-white/5 text-black/70 dark:text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TextWithBlur>
          )}

          {project.engine && (
            <TextWithBlur>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-black/10 dark:border-white/10 py-10 md:py-12">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-xs text-black/45 dark:text-white/45 select-none">02</span>
                  <h2 className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/45 dark:text-white/45">Core Engine</h2>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-sm md:text-base font-light text-black/70 dark:text-white/70 leading-relaxed">{project.engine}</p>
                </div>
              </div>
            </TextWithBlur>
          )}

          {project.details && project.details.map((detail: { title: string; content: string }, index: number) => {
            const baseIndex = (project.techStack ? 1 : 0) + (project.engine ? 1 : 0)
            const displayIndex = String(baseIndex + index + 1).padStart(2, "0")

            return (
              <TextWithBlur key={index} delay={index * 40}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-black/10 dark:border-white/10 py-10 md:py-12">
                  <div className="col-span-1 flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-xs text-black/45 dark:text-white/45 select-none">{displayIndex}</span>
                    <h2 className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/45 dark:text-white/45">{detail.title}</h2>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <p className="text-sm md:text-base font-light text-black/70 dark:text-white/70 leading-relaxed">{detail.content}</p>
                  </div>
                </div>
              </TextWithBlur>
            )
          })}

          {/* End border */}
          <div className="border-t border-black/10 dark:border-white/10" />
        </div>

        {/* Next Project */}
        {nextProject && (
          <TextWithBlur>
            <div className="pt-16 pb-4">
              <h2 className="text-xs md:text-sm uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-8">
                Next
              </h2>
              <Link
                href={`/projects/${nextSlug}`}
                className="group block py-5 border-t border-black/10 dark:border-white/10 [transition:transform_100ms_cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99]"
              >
                {/* Same row as /work: one line, same type, domain on the right */}
                <div className="flex items-baseline justify-between gap-2 sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-baseline gap-x-2 leading-relaxed">
                    <h3 className="shrink-0 text-base md:text-lg font-light text-black/70 dark:text-white/70 leading-relaxed group-hover:text-accent [transition:color_80ms_ease-out]">
                      {nextProject.title}
                    </h3>
                    <span className="shrink-0 text-black/20 dark:text-white/20 select-none font-extralight">/</span>
                    <span className="min-w-0 truncate text-xs md:text-sm font-light text-black/55 dark:text-white/55 group-hover:text-black dark:group-hover:text-white [transition:color_80ms_ease-out]">
                      {nextShort?.description ?? nextProject.description}
                    </span>
                  </div>
                  {nextHost && (
                    <span className="hidden sm:block shrink-0 whitespace-nowrap tabular-nums text-xs text-black/40 dark:text-white/55 group-hover:text-black/60 dark:group-hover:text-white/60 [transition:color_80ms_ease-out]">
                      {nextHost}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </TextWithBlur>
        )}
      </div>

      <SiteFooter />
    </main>
  )
}

