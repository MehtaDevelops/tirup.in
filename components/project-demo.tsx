import { Check, ScanLine, Mic, Columns2 } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiX } from "react-icons/si"
import styles from "./project-demo.module.css"

// File discovery on tirup.in, separate from the weighted readiness score.
const files = ["robots.txt", "sitemap.xml", "llms.txt", "openapi.json"]

function Scan() {
  return (
    <>
      <span className={styles.heading}><ScanLine />Scan tirup.in</span>
      <span className={styles.report}>
        <span className={styles.ring}>{files.length}<span>files</span></span>
        <span className={styles.files}>
          {files.map(file => <span key={file}>{file}<Check /></span>)}
        </span>
      </span>
      <span className={styles.result}>AI crawlers can access the homepage</span>
    </>
  )
}

// ModelRegistry prices per million tokens, December 2026.
const models = [
  { Icon: SiAnthropic, name: "Claude Fable 5.2", price: "$8 / $40" },
  { Icon: SiGooglegemini, name: "Gemini 4 Carbon", price: "$4 / $20" },
  { Icon: SiX, name: "Grok 4.7", price: "$2 / $6" },
]

function Compare() {
  return (
    <>
      <span className={styles.heading}><Columns2 />Compare AI models</span>
      <span className={styles.prices}>
        {models.map(({ Icon, name, price }) => (
          <span key={name}><Icon />{name}<span>{price}</span></span>
        ))}
      </span>
      <span className={styles.result}>Input / output price per million tokens</span>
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
      <span className={styles.heading}><Mic />Hold Right Ctrl</span>
      <span className={styles.wave}>
        {levels.map((level, index) => <i key={index} style={{ height: level + "%" }} />)}
      </span>
      <span className={styles.result}>Let’s move the review to Friday.<i /></span>
    </>
  )
}

const demos = { makeagentready: Scan, modelregistry: Compare, draft: Dictate }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
