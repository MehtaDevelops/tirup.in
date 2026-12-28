import { Check, Globe2, Menu, Mic } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiMeta, SiX } from "react-icons/si"
import styles from "./project-demo.module.css"

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

// Example using the universal checks in Agent Ready's site catalog.
// The open category earns its weight when the fixes are applied.
const QUESTIONS = [
  { name: "Access", points: 23 },
  { name: "Content", points: 29 },
  { name: "Machine-readable", points: 34, open: true },
  { name: "Answerability", points: 14 },
  { name: "Trust", points: 8 },
]
const total = QUESTIONS.reduce((sum, item) => sum + item.points, 0)
const earned = QUESTIONS.reduce((sum, item) => sum + (item.open ? 0 : item.points), 0)
const GAUGE = QUESTIONS.map((question, index) => ({
  ...question,
  start: QUESTIONS.slice(0, index).reduce((sum, { points }) => sum + points, 0),
}))
const SEGMENT_GAP = 1.8

function ScanReport() {
  return (
    <span className={styles.report}>
      <span className={styles.bar}>
        <span><Globe2 />example.com</span>
        Sample report
      </span>
      <span className={styles.score}>
        <svg viewBox="0 0 100 100">
          {GAUGE.map(({ name, points, start, open }) => (
            <g key={name} style={{ "--span": `${points / total * 100 - SEGMENT_GAP}px`, strokeDashoffset: `${-start / total * 100}px` } as Vars}>
              <circle className={styles.track} cx="50" cy="50" r="44" pathLength={100} />
              <circle className={open ? styles.earned : styles.held} cx="50" cy="50" r="44" pathLength={100} />
            </g>
          ))}
        </svg>
        <span className={styles.total}>
          <span>{Math.round(earned / total * 100)}</span>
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

// ModelRegistry prices per million tokens, December 2026.
const models = [
  { Icon: SiAnthropic, name: "Claude Fable 5.2", price: "$8 / $40", source: "anthropic.com" },
  { Icon: SiGooglegemini, name: "Gemini 4 Carbon", price: "$4 / $20", source: "deepmind.google" },
  { Icon: SiX, name: "Grok 4.7", price: "$2 / $6", source: "x.ai" },
  { Icon: SiMeta, name: "Muse Wonder", price: "$4 / $20", source: "ai.meta.com" },
]

function Compare() {
  return (
    <span className={styles.registry}>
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
    </span>
  )
}

const WORDS = ["Let\u2019s", "move", "the", "design", "review."]
const LEVELS = [30, 62, 44, 88, 100, 56, 78, 38, 64, 26]

function Dictation() {
  return (
    <span className={styles.dictation}>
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

const demos = { makeagentready: ScanReport, modelregistry: Compare, draft: Dictation }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
