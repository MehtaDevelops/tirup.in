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
      <div className="section px-6 md:px-20 pt-8 sm:pt-10 md:pt-14 pb-10 max-w-4xl mx-auto w-full">

        {/* Breadcrumb Header */}
        <TextWithBlur>
          <div className="flex items-center gap-2 text-sm leading-6 text-black/45 dark:text-white/50 mb-5 select-none flex-wrap">
            <Link href="/" className="flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
              <div className="shrink-0">
                <ExpressionAvatar size={20} interactive={false} face="laugh" />
              </div>
              <span className="whitespace-nowrap">Tirup Mehta</span>
            </Link>
            <span className="text-black/20 dark:text-white/20 select-none">›</span>
            <Link href="/work" className="hover:text-black dark:hover:text-white transition-colors">
              Work
            </Link>
            <span className="text-black/20 dark:text-white/20 select-none">›</span>
            <span className="truncate max-w-[200px] sm:max-w-xs text-black/45 dark:text-white/50">{project.title}</span>
          </div>
        </TextWithBlur>

        {/* Header */}
        <div>
            {/* Project label + title */}
            <TextWithBlur delay={50}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-4">
                Project
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.06] text-black dark:text-white mb-4">
                {project.title}
              </h1>
            </TextWithBlur>

            {/* Links row */}
            <TextWithBlur delay={80}>
              <div className="flex flex-wrap gap-6 text-sm leading-6 font-medium text-black/55 dark:text-white/55 mb-4 border-b border-black/5 dark:border-white/5 pb-4">
                {project.liveUrl && isSafeUrl(project.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span className="link-hover pb-0.5">Live Demo</span> <ArrowUpRight size={13} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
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
                      <span className="link-hover pb-0.5">Source Code</span> <ArrowUpRight size={13} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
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
                    <span className="link-hover pb-0.5">Docs</span> <ArrowUpRight size={13} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
                  </a>
                )}
              </div>
            </TextWithBlur>
          </div>

        {/* Description */}
        <TextWithBlur delay={100}>
          <div className="space-y-4 text-base leading-7 tracking-[-0.008em] text-black dark:text-white max-w-3xl mb-4">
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
              className={`grid grid-cols-2 gap-x-8 gap-y-6 border-t border-black/10 dark:border-white/10 py-4 ${
                stats.length === 4 ? "md:grid-cols-4" : stats.length === 3 || stats.length >= 5 ? "md:grid-cols-3" : ""
              }`}
            >
              {stats.map(([key, value]) => {
                const isNum = isNumericMetric(String(value))
                return (
                  <div key={key} className="flex flex-col">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-1 select-none">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </h3>
                    <p
                      className={`mt-auto font-medium text-accent leading-snug text-pretty ${
                        isNum ? "text-2xl font-semibold tabular-nums tracking-[-0.025em]" : "text-base font-sans tracking-[-0.01em]"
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-black/10 dark:border-white/10 py-4">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="tabular-nums text-xs text-black/40 dark:text-white/55 select-none">01</span>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55">Tech Stack</h2>
                </div>
                <div className="col-span-1 md:col-span-2 flex flex-wrap gap-2">
                  {project.techStack.map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded px-3 py-1 bg-black/5 dark:bg-white/5 text-xs font-medium leading-5 border border-black/5 dark:border-white/5 text-black/70 dark:text-white/70"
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-black/10 dark:border-white/10 py-4">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="tabular-nums text-xs text-black/40 dark:text-white/55 select-none">02</span>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55">Core Engine</h2>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-base leading-7 tracking-[-0.008em] text-black dark:text-white">{project.engine}</p>
                </div>
              </div>
            </TextWithBlur>
          )}

          {project.details && project.details.map((detail: { title: string; content: string }, index: number) => {
            const baseIndex = (project.techStack ? 1 : 0) + (project.engine ? 1 : 0)
            const displayIndex = String(baseIndex + index + 1).padStart(2, "0")

            return (
              <TextWithBlur key={index} delay={index * 40}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-black/10 dark:border-white/10 py-4">
                  <div className="col-span-1 flex items-baseline gap-2">
                    <span className="tabular-nums text-xs text-black/40 dark:text-white/55 select-none">{displayIndex}</span>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55">{detail.title}</h2>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <p className="text-base leading-7 tracking-[-0.008em] text-black dark:text-white">{detail.content}</p>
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
            <div className="pt-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-4">
                Next
              </h2>
              <Link
                href={`/projects/${nextSlug}`}
                className="group block pt-4 pb-0 border-t border-black/10 dark:border-white/10 [transition:transform_100ms_cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99]"
              >
                {/* Same row as /work: one line from lg up, same type, domain on the right */}
                <div className="flex items-baseline justify-between gap-2 sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-baseline gap-x-2 leading-relaxed">
                    <h3 className="shrink-0 text-base font-medium leading-6 tracking-[-0.012em] text-black dark:text-white group-hover:text-accent [transition:color_80ms_ease-out]">
                      {nextProject.title}
                    </h3>
                    <span className="shrink-0 text-black/20 dark:text-white/20 select-none font-normal">/</span>
                    <span className="min-w-0 lg:truncate text-sm leading-6 font-normal text-black/60 dark:text-white/55 group-hover:text-black/80 dark:group-hover:text-white/75 [transition:color_80ms_ease-out]">
                      {nextShort?.description ?? nextProject.description}
                    </span>
                  </div>
                  {nextHost && (
                    <span className="hidden sm:block shrink-0 whitespace-nowrap tabular-nums text-xs leading-4 text-black/45 dark:text-white/50 group-hover:text-black/60 dark:group-hover:text-white/60 [transition:color_80ms_ease-out]">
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

