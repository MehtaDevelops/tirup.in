"use client"

import { useState } from "react"
import { RotateCcw } from "lucide-react"
import { BlueSwash } from "@/components/library/blue-swash"

export type SwashConfig = {
  glow: number
  waveSpeed: number
  cursorGlow: number
  interactive: boolean
}

export const SWASH_DEFAULTS: SwashConfig = {
  glow: 1,
  waveSpeed: 1,
  cursorGlow: 1,
  interactive: true,
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  format: (v: number) => string
  onChange: (v: number) => void
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-xs text-ink-3 mb-1.5">
        <span className="uppercase tracking-[0.12em] font-semibold">{label}</span>
        <span className="font-mono tabular-nums text-ink-2" aria-hidden="true">{format(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-black dark:accent-white cursor-pointer"
      />
    </label>
  )
}

export function SwashPlayground({ onConfig }: { onConfig: (c: SwashConfig) => void }) {
  const [cfg, setCfg] = useState<SwashConfig>(SWASH_DEFAULTS)
  const set = <K extends keyof SwashConfig>(k: K, v: SwashConfig[K]) => {
    const next = { ...cfg, [k]: v }
    setCfg(next)
    onConfig(next)
  }
  const reset = () => {
    setCfg(SWASH_DEFAULTS)
    onConfig(SWASH_DEFAULTS)
  }

  return (
    <div className="demo-surface rounded-lg border border-line-2 overflow-hidden">
      {/* The scene is a fixed 16:9 frame, so the box takes its height from the canvas. */}
      <div className="relative bg-[#01040a]">
        <BlueSwash
          glow={cfg.glow}
          waveSpeed={cfg.waveSpeed}
          cursorGlow={cfg.cursorGlow}
          interactive={cfg.interactive}
        />
        <p className="pointer-events-none absolute top-3 left-3 rounded-full border border-line-2 bg-white/80 dark:bg-white/10 text-ink-2 backdrop-blur px-3 py-1 text-xs font-normal leading-4 tracking-[-0.09px]">
          drag through the water
        </p>
        <div className="absolute top-12 right-3 sm:top-3 flex items-center gap-1.5 rounded-full border border-line-2 bg-white/80 dark:bg-white/10 text-ink-2 backdrop-blur py-1 pl-2.5 pr-1.5 text-xs font-normal leading-4 tracking-[-0.09px]">
          <span id="swash-interactive-label" className="select-none">cursor</span>
          <button
            type="button"
            role="switch"
            aria-checked={cfg.interactive}
            aria-labelledby="swash-interactive-label"
            onClick={() => set("interactive", !cfg.interactive)}
            className={`relative w-8 h-4 rounded-full transition-colors cursor-pointer ${cfg.interactive ? "bg-black dark:bg-white" : "bg-black/15 dark:bg-white/25"}`}
          >
            <span
              className={`absolute top-0.5 w-3 h-3 rounded-full shadow transition-all ${cfg.interactive ? "left-[18px] bg-white dark:bg-black" : "left-0.5 bg-white dark:bg-black"}`}
            />
          </button>
        </div>
      </div>
      <div className="border-t border-line-2 px-4 py-4 md:px-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="eyebrow">Customize</h3>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs text-ink-3 hover:text-ink transition-colors cursor-pointer"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4">
          <Slider label="glow" value={cfg.glow} min={0.3} max={2} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => set("glow", v)} />
          <Slider label="wave speed" value={cfg.waveSpeed} min={0.5} max={2} step={0.05} format={(v) => `${v.toFixed(2)}×`} onChange={(v) => set("waveSpeed", v)} />
          <Slider label="cursor glow" value={cfg.cursorGlow} min={0} max={2} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => set("cursorGlow", v)} />
        </div>
      </div>
    </div>
  )
}
