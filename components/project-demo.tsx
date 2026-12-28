import { Check, Globe2, CircleAlert, Menu, Mic } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiMistralai } from "react-icons/si"
import DraftPreview from "./draft-preview"
import styles from "./project-demo.module.css"

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

// Agent Ready site.test.ts acme.test fixture. runChecks + totals with
// robots disallowing all, sitemap and llms absent, then restored in order.
const findings = [
  { label: "AI crawlers", issue: "Blocked", resolved: "Allowed", score: 92 },
  { label: "XML sitemap", issue: "Missing", resolved: "Found", score: 96 },
  { label: "llms.txt", issue: "Missing", resolved: "Found", score: 100 },
]
const initialScore = 78

// A 270-degree scale leaves the bottom quarter open for the grade.
const angle = (score: number) => (score / 100 - 0.5) * 270

function ScanReport() {
  return (
    <span className={styles.report} style={{
        "--start-score": initialScore,
        "--first-score": findings[0].score,
        "--second-score": findings[1].score,
        "--final-score": findings[2].score,
      } as Vars}>
      <span className={styles.gauge}>
        <svg viewBox="-80 -80 160 160" fill="none" stroke="currentColor">
          <circle r="75" opacity=".2" />
          {Array.from({ length: 51 }, (_, i) => {
            const score = i * 2
            const major = score % 10 === 0
            return (
              <path
                key={score}
                className={score > initialScore ? styles.remaining : undefined}
                style={{ "--tick-score": score } as Vars}
                transform={`rotate(${angle(score)})`}
                d={major ? "M0 -70v12" : "M0 -70v6"}
                strokeWidth={major ? 2 : 1.25}
              />
            )
          })}
          <g className={styles.needle}>
            <path d="M0 -72L-4 -50H4Z" fill="currentColor" stroke="none" />
          </g>
        </svg>
        <span className={styles.reading}>
          <span>{initialScore}</span>
        </span>
        <span className={styles.grade}><span>Grade B</span><span>Grade A</span></span>
      </span>
      <span className={styles.findings}>
        <span className={styles.address}><Globe2 />acme.test</span>
        {findings.map(({ label, issue, resolved, score }) => (
          <span className={styles.finding} key={label} style={{ "--resolved-score": score } as Vars}>
            <span className={styles.mark}><CircleAlert /><Check /></span>
            {label}
            <span className={styles.outcome}><span>{issue}</span><span>{resolved}</span></span>
          </span>
        ))}
      </span>
    </span>
  )
}

// Recent ModelRegistry releases with comparable input/output token pricing.
const models = [
  { Icon: SiAnthropic, name: "Claude Opus 5.6", price: "$4 / $20", source: "anthropic.com" },
  { Icon: SiAnthropic, name: "Claude Sonnet 5.6", price: "$2 / $10", source: "anthropic.com" },
  { Icon: SiGooglegemini, name: "Gemini Helium", price: "$1.50 / $7.50", source: "deepmind.google" },
  { Icon: SiMistralai, name: "Mistral 5 Flash", price: "$0.21 / $0.60", source: "mistral.ai" },
]

function Compare() {
  return (
    <span className={styles.registry}>
      <span className={styles.bar}><span>Recent releases</span>In / out per 1M tokens</span>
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
// Normalized volume samples from a synthesized reading of the preview sentence.
const SPEECH_ENVELOPE = [
  0, 0, 6, 24, 55, 66, 98, 96, 63, 29, 42, 27, 60, 84, 95, 88, 76, 36, 23, 58, 74, 50,
  49, 69, 60, 54, 49, 74, 100, 99, 91, 83, 67, 66, 72, 67, 47, 21, 42, 62,
  68, 66, 53, 51, 28, 13, 5, 1, 0, 0,
]

const waveformBars = LEVELS.map((level, index) => {
  // The newest volume sample enters on the right, so peaks travel left.
  const lag = LEVELS.length - 1 - index
  const frames = Array.from(
    { length: SPEECH_ENVELOPE.length + LEVELS.length - 1 },
    (_, frame) => (SPEECH_ENVELOPE[frame - lag] ?? 0) / 100,
  )
  return { "--idle-level": level / 100 * 0.35, "--waveform": `linear(${frames.join(", ")})` } as Vars
})

function Dictation() {
  return (
    <DraftPreview>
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
          {waveformBars.map((bar, index) => <span key={index} style={bar} />)}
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
    </DraftPreview>
  )
}

const demos = { makeagentready: ScanReport, modelregistry: Compare, draft: Dictation }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
