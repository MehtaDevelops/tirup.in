import { Check, Globe2, Mic } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiMeta, SiX } from "react-icons/si"
import styles from "./project-demo.module.css"

// File discovery on tirup.in, separate from the weighted readiness score.
const files = ["robots.txt", "sitemap.xml", "llms.txt", "openapi.json"]

function Scan() {
  return (
    <>
      <span className={styles.bar}><span><Globe2 />tirup.in</span>Site scan</span>
      <span className={styles.report}>
        <span className={styles.ring}>
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
            <circle cx="50" cy="50" r="46" pathLength="100" strokeDasharray="23 2" />
          </svg>
          {files.length}<span>files found</span>
        </span>
        <span className={styles.files}>
          {files.map(file => <span key={file}>{file}<Check /></span>)}
        </span>
      </span>
    </>
  )
}

// ModelRegistry prices per million tokens, December 2026.
const models = [
  { Icon: SiAnthropic, name: "Claude Fable 5.2", price: "$8 / $40", source: "anthropic.com" },
  { Icon: SiGooglegemini, name: "Gemini 4 Carbon", price: "$4 / $20", source: "deepmind.google" },
  { Icon: SiX, name: "Grok 4.7", price: "$2 / $6", source: "x.ai" },
  { Icon: SiMeta, name: "Muse Wonder", price: "$4 / $20", source: "ai.meta.com" },
]

function Compare() {
  return (
    <>
      <span className={styles.bar}><span>Model</span>In / out per 1M tokens</span>
      <span className={styles.prices}>
        {models.map(({ Icon, name, price, source }) => (
          <span key={name}>
            <Icon />
            <span className={styles.label}><span>{name}</span><span>{source}</span></span>
            {price}
          </span>
        ))}
      </span>
    </>
  )
}

const levels = [
  4, 9, 16, 8, 24, 38, 64, 43, 26, 12, 20, 46, 79, 100, 62, 32, 44, 22, 12, 8,
  14, 29, 49, 72, 42, 24, 12, 20, 42, 60, 86, 68, 31, 18, 10, 16, 32, 48, 25, 12, 7, 4,
]

function Dictate() {
  return (
    <>
      <span className={styles.bar}><span><Mic />Hold Right Ctrl</span>Offline</span>
      <span className={styles.voice}>
        <span className={styles.wave}>
          {levels.map((level, index) => (
            <i key={index} style={{ height: level + "%", animationDelay: -((index * 73) % 320) + "ms" }} />
          ))}
        </span>
        <span className={styles.transcript}>Let’s move the review to Friday.</span>
      </span>
    </>
  )
}

const demos = { makeagentready: Scan, modelregistry: Compare, draft: Dictate }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
