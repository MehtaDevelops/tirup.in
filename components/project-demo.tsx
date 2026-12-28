import { SiAnthropic, SiGooglegemini } from "react-icons/si"
import { CheckCircle2 } from "lucide-react"
import styles from "./project-demo.module.css"

// All three drawings share a 320-unit artboard and the same oblique projection.
function Key({ x, width, children }: { x: number; width: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} 0) skewY(-10)`}>
      <rect className={styles.side} y="12" width={width} height="54" rx="10" />
      <rect className={styles.paper} width={width} height="54" rx="10" />
      {children}
    </g>
  )
}

function Scan() {
  return (
    <>
      <svg viewBox="0 0 320 132">
        <g transform="translate(91 39) scale(.88) skewY(-10)">
          <rect className={styles.side} y="7" width="156" height="78" rx="8" />
          <rect className={styles.paper} width="156" height="78" rx="8" />
          <g className={styles.code}>
            <text x="14" y="22">robots.txt</text>
            <text x="14" y="45">User-agent: *</text>
            <text x="14" y="63">Allow: /</text>
          </g>
          <path d="M0 29H156" className={styles.rule} />
          <path d="M-10 14V-9H13 M143 -9H166V14 M-10 69V92H13 M143 92H166V69" />
          <circle className={styles.solid} cx="145" cy="63" r="18" />
          <path className={styles.reverse} d="m137 63 5 5 11-11" />
        </g>
      </svg>
      <span className={styles.caption}><CheckCircle2 />tirup.in allows crawler access</span>
    </>
  )
}

// ModelRegistry input prices in USD per million tokens, December 2026.
function Compare() {
  return (
    <>
      <svg viewBox="0 0 320 132">
        <g transform="translate(0 45)">
          <Key x={37} width={116}>
            <SiAnthropic x="10" y="17" size={20} />
            <text x="38" y="24">Claude<tspan x="38" dy="17">Fable 5.2</tspan></text>
          </Key>
          <Key x={167} width={116}>
            <SiGooglegemini x="10" y="17" size={20} />
            <text x="38" y="24">Gemini<tspan x="38" dy="17">4 Carbon</tspan></text>
          </Key>
        </g>
      </svg>
      <span className={styles.caption}>$8 vs $4 per 1M input tokens</span>
    </>
  )
}

const levels = [4, 9, 16, 8, 22, 34, 18, 10, 5, 12, 22, 30, 41, 25, 13, 7, 15, 22, 12, 6, 3]

function Dictate() {
  return (
    <>
      <svg viewBox="0 0 320 132">
        <g transform="translate(0 49)">
          <Key x={67} width={186}>
            <text x="15" y="32">Right Ctrl</text>
            <path d="M92 10V44" className={styles.rule} />
            <g className={styles.wave}>
              {levels.map((height, i) => (
                <path key={i} d={`M${104 + i * 3.5} ${27 - height / 2}v${height}`} />
              ))}
            </g>
          </Key>
        </g>
      </svg>
      <span className={styles.caption}>Let’s move the review to Friday.<i /></span>
    </>
  )
}

const demos = { makeagentready: Scan, modelregistry: Compare, draft: Dictate }

export default function ProjectDemo({ slug }: { slug: keyof typeof demos }) {
  const Demo = demos[slug]
  return <span className={styles.stage} aria-hidden="true"><Demo /></span>
}
