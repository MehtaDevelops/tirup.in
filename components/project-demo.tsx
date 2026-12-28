import { ArrowUpRight, Check, Menu, Mic } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiMeta, SiMistralai, SiX } from "react-icons/si"
import styles from "./project-demo.module.css"

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

/*
  Three close-ups of the real products. Everything written in them is true:
  no filler bars, no invented numbers. If a product changes, change it here.
*/

// The five questions a report answers and how many of the 100 points each one
// carries (makeagentready.tech, Dec 2026). Fixing the open one is worth 32,
// which is why the score below goes from 68 to 100.
const QUESTIONS = [
  { name: "Access", points: 21 },
  { name: "Content", points: 27 },
  { name: "Machine-readable", points: 32, open: true },
  { name: "Answerability", points: 13 },
  { name: "Trust", points: 7 },
]
const GAUGE = QUESTIONS.map((question, index) => ({
  ...question,
  start: QUESTIONS.slice(0, index).reduce((sum, { points }) => sum + points, 0),
}))
const SEGMENT_GAP = 1.8

function ScanReport() {
  return (
    <span className={`${styles.scene} ${styles.report}`}>
      <span className={styles.bar}>
        <span className={styles.mono}>yoursite.com</span>
        <span>Report</span>
      </span>
      <span className={styles.score}>
        <svg viewBox="0 0 100 100">
          {GAUGE.map(({ name, points, start, open }) => (
            <g key={name} style={{ "--span": `${points - SEGMENT_GAP}px`, strokeDashoffset: `${-start}px` } as Vars}>
              <circle className={styles.track} cx="50" cy="50" r="44" pathLength={100} />
              <circle className={open ? styles.earned : styles.held} cx="50" cy="50" r="44" pathLength={100} />
            </g>
          ))}
        </svg>
        <span className={styles.total}>
          <span>68</span>
          <span>100</span>
        </span>
      </span>
      <span className={styles.questions}>
        {QUESTIONS.map(({ name, open }) => (
          <span key={name} className={open ? styles.open : undefined}>
            {name}
            <span className={styles.result}>
              <Check strokeWidth={3} />
              {open && <span className={styles.fix}>Fix</span>}
            </span>
          </span>
        ))}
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
        <span>In / out, per 1M</span>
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
        <span className={styles.prompt}>Hold to dictate.</span>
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
