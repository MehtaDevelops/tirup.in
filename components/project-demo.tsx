import { ArrowUpRight, Check, Menu, Mic } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiMeta, SiMistralai, SiX } from "react-icons/si"
import styles from "./project-demo.module.css"

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

// Match the site's public files and Agent Ready checks AW101, AW302 and AW301.
function ScanReport() {
  return (
    <span className={styles.scene}>
      <span className={styles.report}>
        <span className={styles.bar}><b>tirup.in</b>Site report</span>
        <span><Check />AI crawler access</span>
        <span><Check />XML sitemap</span>
        <span><Check />llms.txt</span>
        <span className={styles.excerpt}># Tirup Mehta</span>
      </span>
    </span>
  )
}

// Published list prices per 1M tokens, in / out (modelregistry.tirup.in,
// revised 24 Dec 2026), and the lab each record is sourced from.
const RECORDS = [
  { Icon: SiAnthropic, name: "Claude Fable 5.2", price: "$8 / $40", source: "anthropic.com" },
  { Icon: SiGooglegemini, name: "Gemini 4 Carbon", price: "$4 / $20", source: "deepmind.google" },
  { Icon: SiX, name: "Grok 4.7", price: "$2 / $6", source: "x.ai" },
  { Icon: SiMeta, name: "Muse Wonder", price: "$4 / $20", source: "ai.meta.com" },
  { Icon: SiMistralai, name: "Mistral Large 4", price: "$0.70 / $2.10", source: "mistral.ai" },
]

function Records({ sourced = false }: { sourced?: boolean }) {
  return (
    <span className={sourced ? styles.selected : styles.records}>
      {RECORDS.map(({ Icon, name, price, source }) => (
        <span key={name}>
          <Icon />
          <span className={styles.name}>{name}</span>
          {sourced
            ? <span className={styles.source}>{source}<ArrowUpRight strokeWidth={2.2} /></span>
            : <span>{price}</span>}
        </span>
      ))}
    </span>
  )
}

// The selection is a second copy of the table, inverted and clipped to one
// row, so names change colour exactly at its edge while it travels.
function RegistryTable() {
  return (
    <span className={`${styles.scene} ${styles.registry}`}>
      <span className={styles.bar}>
        <span>Model</span>
        <span>In / out per 1M tokens</span>
      </span>
      <span className={styles.table}>
        <Records />
        <Records sourced />
      </span>
    </span>
  )
}

const WORDS = ["Let\u2019s", "move", "the", "design", "review."]
const LEVELS = [30, 62, 44, 88, 100, 56, 78, 38, 64, 26]

function Dictation() {
  return (
    <span className={`${styles.scene} ${styles.dictation}`}>
      <span className={styles.field}>
        <span className={styles.prompt}>Hold Right Ctrl to dictate.</span>
        <span className={styles.words}>
          <i className={styles.caret} />
          {WORDS.map((word, index) => (
            <span key={word} style={{ "--order": index } as Vars}>
              {word}
              <i className={styles.caret} />
            </span>
          ))}
        </span>
        <span className={styles.meter}>
          {LEVELS.map((level, index) => (
            <span key={index} style={{ height: `${level}%`, animationDelay: `${index * -137}ms` }} />
          ))}
        </span>
      </span>
      <span className={styles.keys}>
        <span className={styles.key}><b>&lt;</b><b>,</b></span>
        <span className={styles.key}><b>&gt;</b><b>.</b></span>
        <span className={styles.key}><b>?</b><b>/</b></span>
        <span className={styles.key}><b>Shift</b></span>
      </span>
      <span className={styles.keys}>
        <span className={styles.key} />
        <span className={styles.key}><b>Alt</b></span>
        <span className={styles.key}><Menu strokeWidth={2} /></span>
        <span className={`${styles.key} ${styles.hold}`}><b>Ctrl</b><Mic strokeWidth={2} /></span>
      </span>
    </span>
  )
}

const demos = { makeagentready: ScanReport, modelregistry: RegistryTable, draft: Dictation }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
