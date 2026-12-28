import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import ProjectFigure from "@/components/project-figure"
import ExpressionAvatar from "@/components/expression-avatar"
import { ArrowUpRight } from "lucide-react"
import { projectsData, projectsList } from "@/lib/projects-data"
import { getProjectShot } from "@/lib/project-shots"
import { serializeJsonLd } from "@/lib/json-ld"
import { notFound } from "next/navigation"
import SiteFooter from "@/components/site-footer"

const PEERLIST_PROJECT_URL = "https://peerlist.io/tirupmehta/project/agent-ready"
const PEERLIST_BADGE_URL = "https://dqy38fnwh4fqs.cloudfront.net/website/project-spotlight/project-week-rank-three"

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
  return val.length <= 8 && /^[0-9,%k+v.s/ -]+$/i.test(val);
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
  const isAgentReady = normalizedSlug === "makeagentready"
  const stats = project.stats ? Object.entries(project.stats) : []
  return (
    <main className="relative min-h-dvh flex flex-col">
      <div className="section pt-6 sm:pt-8 md:pt-10 reading-column">

        {/* Breadcrumb Header */}
        <div className="relative">
          <div className="flex items-center gap-2 text-sm leading-6 text-ink-3 mb-5 select-none flex-wrap">
            <Link href="/" transitionTypes={["detail-close"]} className="flex items-center gap-1.5 hover:text-ink transition-colors">
              <div data-author-face="" className="shrink-0">
                <ExpressionAvatar size={20} interactive={false} face="laugh" />
              </div>
              <span data-author-name="" className="whitespace-nowrap leading-none font-medium tracking-[-0.032em]">Tirup Mehta</span>
            </Link>
            <span className="text-ink-4 select-none">›</span>
            <Link href="/work" transitionTypes={["detail-close"]} className="hover:text-ink transition-colors">
              Work
            </Link>
            <span className="text-ink-4 select-none">›</span>
            <span className="truncate max-w-[200px] sm:max-w-xs text-ink-3">{project.title}</span>
          </div>
        </div>

        {/* Header */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-line-2 pb-4">
          <div className="min-w-0">
            {/* Project title */}
            <div className="relative">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.06] text-ink mb-4">
                {project.title}
              </h1>
            </div>

            {/* Links row */}
            <div className="relative">
              <div className="flex flex-wrap gap-6 text-sm leading-6 font-medium text-ink-3">
                {project.liveUrl && isSafeUrl(project.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:text-ink transition-colors inline-flex items-center gap-1"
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
                      className="group hover:text-ink transition-colors inline-flex items-center gap-1"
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
                    className="group hover:text-ink transition-colors inline-flex items-center gap-1"
                  >
                    <span className="link-hover pb-0.5">Docs</span> <ArrowUpRight size={13} className="opacity-40 group-hover:opacity-100 icon-arrow-hover" />
                  </a>
                )}
              </div>
            </div>
          </div>
          {isAgentReady && (
            <a
              href={PEERLIST_PROJECT_URL}
              target="_blank"
              rel="noreferrer"
              className="w-[min(44%,272px)] shrink-0 rounded-xl"
              aria-label="Agent Ready on Peerlist, #3 Project of the Week"
            >
              <Image src={`${PEERLIST_BADGE_URL}-light.svg`} alt="" width={272} height={64} unoptimized className="h-auto w-full dark:hidden" />
              <Image src={`${PEERLIST_BADGE_URL}-dark.svg`} alt="" width={272} height={64} unoptimized className="hidden h-auto w-full dark:block" />
            </a>
          )}
        </div>

        {/* Description */}
        <div className="relative">
          <div className="space-y-4 lede max-w-3xl mb-4">
            <p>{project.fullDescription}</p>
          </div>
        </div>

        {/* Hero screenshot: real capture of the live project, swapped per theme */}
        {shot && (
          <div className="relative">
            <ProjectFigure
              title={project.title}
              shot={shot}
              href={project.liveUrl && isSafeUrl(project.liveUrl) ? project.liveUrl : undefined}
              caption={shotHost}
            />
          </div>
        )}

        {/* Key numbers sit right under the screenshot */}
        {stats.length > 0 && (
          <div className="border-t border-line-2 py-4">
            <dl
              aria-label="Project metrics"
              className={`grid grid-cols-2 ${
                isAgentReady ? "gap-x-4 gap-y-5 sm:gap-x-5 [&>div:not(:first-child)]:pl-1 sm:[&>div:not(:first-child)]:pl-2" : "gap-x-4 gap-y-4"
              } ${
                stats.length === 4 ? "sm:grid-cols-4" : stats.length === 3 || stats.length >= 5 ? "sm:grid-cols-3" : ""
              }`}
            >
              {stats.map(([key, value]) => {
                const isNum = isNumericMetric(String(value))
                return (
                  <div key={key} className="flex flex-col gap-1">
                    <dt className={`eyebrow${isAgentReady ? " whitespace-nowrap max-sm:text-[10px]" : ""}`}>
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </dt>
                    <dd
                      className={`mt-auto text-ink leading-7 tracking-[-0.025em] ${
                        isNum ? "text-2xl font-semibold tabular-nums" : "text-base font-medium"
                      }`}
                    >
                      {String(value)}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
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
          {isAgentReady && (
            <section className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line-2 py-4">
              <h2 className="eyebrow">Peerlist recognition</h2>
              <a
                href={PEERLIST_PROJECT_URL}
                target="_blank"
                rel="noreferrer"
                className="link-hover inline-flex items-center gap-1.5 text-sm font-medium leading-6 text-ink-2 hover:text-ink"
              >
                #3 Project of the Week
                <ArrowUpRight size={13} aria-hidden="true" className="opacity-40" />
              </a>
            </section>
          )}
          {project.techStack && (
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-line-2 py-4">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="tabular-nums text-xs text-ink-3 select-none">01</span>
                  <h2 className="eyebrow">Tech Stack</h2>
                </div>
                <div className="col-span-1 md:col-span-2 flex flex-wrap gap-2">
                  {project.techStack.map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded-chip px-2.5 py-1 bg-black/5 dark:bg-white/5 text-xs font-medium leading-5 border border-line-2 text-ink-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {project.engine && (
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-line-2 py-4">
                <div className="col-span-1 flex items-baseline gap-2">
                  <span className="tabular-nums text-xs text-ink-3 select-none">02</span>
                  <h2 className="eyebrow">Core Engine</h2>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-base leading-7 tracking-[-0.008em] text-ink">{project.engine}</p>
                </div>
              </div>
            </div>
          )}

          {project.details && project.details.map((detail: { title: string; content: string }, index: number) => {
            const baseIndex = (project.techStack ? 1 : 0) + (project.engine ? 1 : 0)
            const displayIndex = String(baseIndex + index + 1).padStart(2, "0")

            return (
              <div key={index} className="relative">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-line-2 py-4">
                  <div className="col-span-1 flex items-baseline gap-2">
                    <span className="tabular-nums text-xs text-ink-3 select-none">{displayIndex}</span>
                    <h2 className="eyebrow">{detail.title}</h2>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <p className="text-base leading-7 tracking-[-0.008em] text-ink">{detail.content}</p>
                  </div>
                </div>
              </div>
            )
          })}

          {/* End border */}
          <div className="border-t border-line-2" />
        </div>

        {/* Next Project */}
        {nextProject && (
          <div className="relative">
            <div className="pt-4">
              <h2 className="eyebrow mb-4">
                Next
              </h2>
              <Link
                transitionTypes={["detail-next"]}
                href={`/projects/${nextSlug}`}
                className="group block border-t border-line-2 py-4"
              >
                {/* Same row as /work: one line from lg up, same type, domain on the right */}
                <div className="flex items-baseline justify-between gap-2 sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-baseline gap-x-2 leading-relaxed">
                    <h3 className="shrink-0 text-base font-medium leading-6 tracking-[-0.012em] text-ink group-hover:text-accent [transition:color_80ms_ease-out]">
                      {nextProject.title}
                    </h3>
                    <span className="shrink-0 text-ink-4 select-none font-normal">/</span>
                    <span className="min-w-0 lg:truncate text-sm leading-6 font-normal text-ink-2 group-hover:text-ink-2 [transition:color_80ms_ease-out]">
                      {nextShort?.description ?? nextProject.description}
                    </span>
                  </div>
                  {nextHost && (
                    <span className="hidden sm:block shrink-0 whitespace-nowrap text-xs leading-4 text-ink-3 group-hover:text-ink-2 [transition:color_80ms_ease-out]">
                      {nextHost}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>
        )}
      </div>

      <SiteFooter />
    </main>
  )
}

