import { Check, CodeXml, Mic } from "lucide-react"
import { SiAnthropic, SiGooglegemini, SiMeta } from "react-icons/si"
import styles from "./project-demo.module.css"

function RepositoryScan() {
  return (
    <span className={styles.scanner}>
      <span className={styles.file}>
        <CodeXml strokeWidth={2.2} />
        <span className={styles.code} />
        <span className={styles.code} />
        <span className={styles.code} />
        <span className={styles.code} />
      </span>
      <span className={styles.beam} />
      <span className={styles.check}><Check strokeWidth={3} /></span>
    </span>
  )
}

function ModelDeck() {
  return (
    <span className={styles.deck}>
      {[SiAnthropic, SiMeta, SiGooglegemini].map((Icon, index) => (
        <span key={index} className={styles.card}>
          <Icon />
          <span className={styles.spec} />
        </span>
      ))}
    </span>
  )
}

const levels = [3, 5, 11, 7, 4, 8, 16, 22, 14, 7, 4, 9, 13, 7, 4, 8, 16, 12, 5, 3]

function Dictation() {
  return (
    <span className={styles.dictation}>
      <span className={styles.key}>
        <span className={styles.keytop}><Mic strokeWidth={1.9} />Ctrl</span>
      </span>
      <span className={styles.recording}>
        {levels.map((height, index) => (
          <span key={index} style={{ height: height + "%", transitionDelay: index * 8 + "ms" }} />
        ))}
      </span>
    </span>
  )
}

const demos = { makeagentready: RepositoryScan, modelregistry: ModelDeck, draft: Dictation }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
