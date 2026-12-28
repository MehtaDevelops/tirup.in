import { CheckCircle2, Mic, FileText } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiX } from "react-icons/si"
import styles from "./project-demo.module.css"

// Opening rules from public/robots.txt, checked by Agent Ready AW101.
function ScanReport() {
  return (
    <span className={styles.scan}>
      <span className={styles.domain}><FileText />tirup.in/robots.txt</span>
      <span className={styles.rules}>User-agent: *<br />Allow: /</span>
      <span className={styles.result}><CheckCircle2 />Crawlers can access the homepage</span>
    </span>
  )
}

// ModelRegistry list prices in USD per million tokens, December 2026.
const models = [
  { Icon: SiAnthropic, name: "Claude Fable 5.2", input: 8, output: 40 },
  { Icon: SiGooglegemini, name: "Gemini 4 Carbon", input: 4, output: 20 },
  { Icon: SiX, name: "Grok 4.7", input: 2, output: 6 },
]

function Comparison() {
  return (
    <span className={styles.compare}>
      <span className={styles.caption}>Price per million tokens</span>
      <span className={styles.columns}>
        <span>Model</span><span>Input</span><span>Output</span>
      </span>
      {models.map(({ Icon, name, input, output }) => (
        <span className={styles.model} key={name}>
          <span><Icon />{name}</span>
          <span>${input}</span>
          <span>${output}</span>
        </span>
      ))}
    </span>
  )
}

const levels = [5,9,16,8,24,38,64,43,26,12,20,46,79,100,62,32,44,22,12,8,14,29,49,72,42,24,12,20,42,60,86,68,31,18,10,16,32,48,25,12,7,4]

function Dictation() {
  return (
    <span className={styles.dictation}>
      <span className={styles.wave}>
        {levels.map((height, i) => (
          <i key={i} style={{ height: height + "%" }} />
        ))}
      </span>
      <span className={styles.transcript}>Let’s move the review to Friday.</span>
      <span className={styles.key}><Mic />Hold Right Ctrl</span>
    </span>
  )
}

const demos = { makeagentready: ScanReport, modelregistry: Comparison, draft: Dictation }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
