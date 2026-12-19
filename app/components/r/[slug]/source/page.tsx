import type { Metadata } from "next"
import Link from "next/link"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { notFound } from "next/navigation"
import { CodeDemo } from "@/components/library/code-demo"
import { CopyTextButton } from "@/components/library/copy-text-button"
import TextWithBlur from "@/components/text-with-blur"
import ExpressionAvatar from "@/components/expression-avatar"
import { AUTHOR, SITE, installCommand, namespaceAddCommand, registryItemUrl } from "@/lib/components-site"
import SiteFooter from "@/components/site-footer"

/**
 * Source viewer for a registry item. The install URL
 * /components/r/<name>.json routes browsers here (see the neighboring
 * route.ts): the raw file is what the shadcn CLI consumes, but a human
 * opening it cold previously got a 20k-char escaped wall. This page shows
 * the same bytes — meta, install commands, then each file through the
 * site's own code reader — with a copy affordance for the raw JSON.
 */
const registryDir = join(process.cwd(), "generated", "registry")

type RegistryItem = {
  name: string
  type: string
  title: string
  description: string
  docs: string
  author: string
  dependencies?: string[]
  devDependencies?: string[]
  registryDependencies?: string[]
  files: Array<{ path: string; content: string; type?: string; target?: string }>
}

const NAME_RE = /^[a-z0-9-]+$/

const loadItem = (name: string): RegistryItem | null => {
  try {
    const item = JSON.parse(readFileSync(join(registryDir, `${name}.json`), "utf8")) as RegistryItem
    return item.files?.length ? item : null
  } catch {
    return null
  }
}

const loadRaw = (name: string): string => readFileSync(join(registryDir, `${name}.json`), "utf8")

// Generate one prerendered viewer per generated item at build time.
export function generateStaticParams() {
  return readdirSync(registryDir)
    .filter((file) => file.endsWith(".json") && file !== "registry.json")
    .map((file) => ({ slug: file.replace(/\.json$/, "") }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug
  const item = NAME_RE.test(slug) ? loadItem(slug) : null
  if (!item) return {}
  return {
    title: `${item.title} — registry item`,
    description: `${item.description} The registry JSON the shadcn CLI installs ${item.name} from, readable file by file.`,
    alternates: { canonical: `/components/r/${item.name}/source` },
    robots: { index: false, follow: true },
    openGraph: {
      title: `${item.title} — registry item | Tirup Mehta`,
      description: item.description,
      type: "website",
      url: `/components/r/${item.name}/source`,
    },
  }
}

/* Detail block: same numbered-corridor language as the component doc
   pages, inline because the doc's own DetailBlock is page-local. */
function Block({
  index,
  title,
  children,
  wide = false,
  delay = 0,
}: {
  index: string
  title: string
  children: React.ReactNode
  wide?: boolean
  delay?: number
}) {
  const label = (
    <div className="flex items-baseline gap-2">
      <span className="tabular-nums text-xs text-black/40 dark:text-white/55 select-none">{index}</span>
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55">{title}</h2>
    </div>
  )
  return (
    <TextWithBlur delay={delay}>
      <div className="border-t border-black/10 dark:border-white/10 py-4">
        {wide ? (
          <>
            {label}
            <div className="mt-6 min-w-0">{children}</div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="col-span-1 flex items-baseline gap-2 min-w-0">{label}</div>
            <div className="col-span-1 md:col-span-2 min-w-0">{children}</div>
          </div>
        )}
      </div>
    </TextWithBlur>
  )
}

export default async function RegistrySourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug
  const name = NAME_RE.test(slug) ? slug : null
  const item = (name && loadItem(name)) || null
  if (!item || !name) notFound()

  const rawJson = loadRaw(name)
  const deps = (item.dependencies?.length ?? 0) + (item.devDependencies?.length ?? 0) + (item.registryDependencies?.length ?? 0)

  let blockIndex = 0
  const next = () => String(++blockIndex).padStart(2, "0")

  return (
    <main className="relative min-h-dvh flex flex-col">
      <div className="section px-6 md:px-20 pt-8 sm:pt-10 md:pt-14 pb-10 max-w-4xl mx-auto w-full">

        {/* Breadcrumb: same system as the component doc pages */}
        <TextWithBlur>
          <div className="flex items-center gap-2 text-sm leading-6 text-black/45 dark:text-white/50 mb-5 select-none flex-wrap">
            <Link href="/" className="flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors">
              <div className="shrink-0">
                <ExpressionAvatar size={20} interactive={false} face="laugh" />
              </div>
              <span className="whitespace-nowrap">Tirup Mehta</span>
            </Link>
            <span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">›</span>
            <Link href="/components" className="hover:text-black dark:hover:text-white transition-colors">
              Components
            </Link>
            <span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">›</span>
            <Link href={`/components/${item.name}`} className="hover:text-black dark:hover:text-white transition-colors">
              {item.title}
            </Link>
            <span aria-hidden="true" className="text-black/20 dark:text-white/20 select-none">›</span>
            <span className="text-black/45 dark:text-white/50">Source</span>
          </div>
        </TextWithBlur>

        <TextWithBlur delay={50}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-4">
            Registry item
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-[570] tracking-[-0.035em] text-balance leading-[1.06] text-black dark:text-white mb-6">
            {item.title} <span className="text-black/35 dark:text-white/35">source</span>
          </h1>
        </TextWithBlur>

        <TextWithBlur delay={80}>
          <div className="flex flex-wrap gap-6 text-sm leading-6 font-medium text-black/55 dark:text-white/55 mb-4 border-b border-black/5 dark:border-white/5 pb-4">
            <CopyTextButton text={rawJson} label="Copy raw JSON" />
            <Link href={item.docs} className="group hover:text-black dark:hover:text-white transition-colors inline-flex items-center gap-1">
              <span className="link-hover pb-0.5">Component docs</span>
              <span className="opacity-40 group-hover:opacity-100">↗</span>
            </Link>
          </div>
        </TextWithBlur>

        <TextWithBlur delay={100}>
          <div className="space-y-4 text-base leading-7 tracking-[-0.008em] text-black dark:text-white max-w-3xl mb-4">
            <p>
              {item.description} This is{" "}
              <span className="font-mono text-sm md:text-base text-black dark:text-white break-all">{registryItemUrl(item.name)}</span>{" "}
              rendered for reading — the shadcn CLI always receives the raw
              JSON at that exact address.
            </p>
          </div>
        </TextWithBlur>

        <div className="flex flex-col">
          <Block index={next()} title="Install" wide>
            <CodeDemo
              blocks={[
                { lang: "bash", code: installCommand(item.name) },
                { lang: "bash", code: namespaceAddCommand },
              ]}
            />
            <p className="text-base leading-7 tracking-[-0.008em] text-black dark:text-white mt-4">
              The command writes <span className="font-mono text-sm text-black dark:text-white break-all">{item.files[0].path}</span>{" "}
              into your project. No dependencies: {deps === 0 ? "zero packages, zero registry imports." : `see the item's ${deps} declared dependencies below.`}
            </p>
          </Block>

          <Block index={next()} title="Meta">
            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
              <div className="flex flex-col">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-1 select-none">Type</h3>
                <p className="mt-auto font-medium text-accent text-sm md:text-base tabular-nums tracking-[-0.01em]">{item.type}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-1 select-none">Files</h3>
                <p className="mt-auto font-medium text-accent text-sm md:text-base tabular-nums tracking-[-0.01em]">{item.files.length}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-1 select-none">Author</h3>
                <p className="mt-auto font-medium text-black/80 dark:text-white/80 text-sm leading-6">{AUTHOR.name}</p>
                <p className="text-xs tabular-nums text-black/45 dark:text-white/50">{SITE.email}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-1 select-none">Dependencies</h3>
                <p className="mt-auto font-medium text-accent text-sm md:text-base tabular-nums tracking-[-0.01em]">{deps}</p>
              </div>
            </div>
          </Block>

          {item.files.map((file) => (
            <Block key={file.path} index={next()} title={file.target ?? file.path} wide>
              <CodeDemo
                blocks={[{ lang: file.path.split(".").pop() ?? "txt", code: file.content }]}
              />
            </Block>
          ))}

          <div className="border-t border-black/10 dark:border-white/10" />
        </div>

        <TextWithBlur>
          <div className="pt-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/40 dark:text-white/55 mb-4">
              Continue
            </h2>
            <Link
              href={`/components/${item.name}`}
              className="group block pt-4 pb-0 border-t border-black/10 dark:border-white/10"
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span aria-hidden="true" className="tabular-nums text-xs text-black/40 dark:text-white/55 select-none w-6 shrink-0 group-hover:translate-x-0.5 transition-transform duration-300 ease-out">→</span>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                  <span className="text-base font-medium tracking-[-0.01em] text-black dark:text-white group-hover:text-accent transition-colors duration-300">
                    {item.title} docs
                  </span>
                  <span className="text-black/20 dark:text-white/20 select-none font-normal">/</span>
                  <span className="text-sm leading-6 text-black/60 dark:text-white/55 group-hover:text-black/80 dark:group-hover:text-white/75 transition-colors duration-300">
                    playground, props, live demo
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </TextWithBlur>
      </div>

      <SiteFooter />
    </main>
  )
}
