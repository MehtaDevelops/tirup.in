import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: "var(--accent)",
        "accent-foreground": "hsl(var(--accent-foreground))",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        ink: { DEFAULT: "var(--ink-1)", 2: "var(--ink-2)", 3: "var(--ink-3)", 4: "var(--ink-4)" },
        line: { 1: "var(--line-1)", 2: "var(--line-2)" },
        cyan: "#00FFFF",
        magenta: "#FF00FF",
        // <alpha-value> is what makes /opacity modifiers (bg-black/70,
        // text-black/45, ...) generate real CSS for these remapped colors.
        black: "rgb(var(--black) / <alpha-value>)",
        white: "rgb(var(--white) / <alpha-value>)",
      },
      borderRadius: {
        /* One radius across the site: every surface corner resolves to the
           same token, so cards, popovers, inputs and buttons agree. Circles
           and pills keep `rounded-full`. */
        none: "0px",
        sm: "var(--radius)",
        DEFAULT: "var(--radius)",
        md: "var(--radius)",
        lg: "var(--radius)",
        xl: "var(--radius)",
        "2xl": "var(--radius)",
        "3xl": "var(--radius)",
        full: "9999px",
        /* Three sizes of corner: panels, controls, chips. */
        control: "8px",
        chip: "5px",
        /* Concentric radii: a child inset by N px (parent padding + border)
           uses `rounded-c-N` = parent radius minus N, floored at 2px. */
        "c-1": "max(2px, calc(var(--radius) - 1px))",
        "c-2": "max(2px, calc(var(--radius) - 2px))",
        "c-3": "max(2px, calc(var(--radius) - 3px))",
        "c-4": "max(2px, calc(var(--radius) - 4px))",
        "c-5": "max(2px, calc(var(--radius) - 5px))",
        "c-6": "max(2px, calc(var(--radius) - 6px))",
        "c-8": "max(2px, calc(var(--radius) - 8px))",
        "c-9": "max(2px, calc(var(--radius) - 9px))",
        "c-10": "max(2px, calc(var(--radius) - 10px))",
        "c-12": "max(2px, calc(var(--radius) - 12px))",
        "c-16": "max(2px, calc(var(--radius) - 16px))",
      },
      fontFamily: {
        sans: ["var(--font-schibsted)", '"Schibsted Grotesk"', "system-ui", "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", '"Helvetica Neue"', "Arial", "sans-serif"],
        serif: ["ui-serif", "Georgia", "Cambria", '"Times New Roman"', "Times", "serif"],
        mono: ["var(--font-jetbrains-mono)", '"SF Mono"', "SFMono-Regular", "Consolas", '"Liberation Mono"', "Menlo", "monospace"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "waving-hand": {
          "0%": { transform: "rotate(0.0deg)" },
          "10%": { transform: "rotate(14.0deg)" },
          "20%": { transform: "rotate(-8.0deg)" },
          "30%": { transform: "rotate(14.0deg)" },
          "40%": { transform: "rotate(-4.0deg)" },
          "50%": { transform: "rotate(10.0deg)" },
          "60%": { transform: "rotate(0.0deg)" },
          "100%": { transform: "rotate(0.0deg)" },
        },
        "expression-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        // Slow dissolve for route changes: opacity only, so the resting
        // geometry stays put through the whole fade. Calm, senior-dev.
        "expression-slow": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        // Kept (unused) so old class names never break; opacity-only like
        // expression-in: never scale, or the pfp pops small→big on swaps.
        "expression-in-nudged": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        glow: "glow 1.5s infinite",
        pulse: "pulse 1.5s infinite",
        "waving-hand": "waving-hand 2.5s infinite",
        "expression-in": "expression-in 0.22s ease-out",
        "expression-in-nudged": "expression-in-nudged 0.22s ease-out",
        "expression-slow": "expression-slow 0.7s ease-in-out",
      },
      transitionTimingFunction: {
        "smooth-out": "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
    },
  },
  plugins: [],
}
export default config
