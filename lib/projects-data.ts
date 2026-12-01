export const projectsData = {
  "modelregistry": {
    title: "ModelRegistry",
    description: "Open machine-readable registry of frontier AI models with live REST API, RSS, and badges.",
    fullDescription: "ModelRegistry is a community-driven, machine-readable index tracking frontier AI models across 14 laboratories with a clear dual-tier structure: reigning foundation flagships developers use in production, plus newly dropped specialized checkpoints. Everything is syndicated through a public REST API, RSS feed, llms.txt, embeddable badges, and a zero-install curl dashboard.",
    liveUrl: "https://modelregistry.tirup.in",
    github: "github.com/TirupMehta/ModelRegistry",
    techStack: ["Next.js", "TypeScript", "REST API", "RSS"],
    stats: {
      laboratories: "14",
      models: "29",
      syndication: "REST + RSS",
      license: "MIT",
    },
    details: [
      {
        title: "The Challenge",
        content: "Frontier model releases ship weekly across 14+ labs, but developers rely on stale charts and buried changelogs, so outdated models clutter workflows while new flagships go unnoticed.",
      },
      {
        title: "The Solution",
        content: "Built an open registry with a dual-tier structure that separates heavyweight foundation flagships for production use from newly dropped specialized checkpoints, each tracked with context windows, pricing, and access terms.",
      },
      {
        title: "Open Telemetry",
        content: "Every model is machine-readable via a public JSON REST API with filters, an RSS 2.0 feed, llms.txt ground truth for AI crawlers, embeddable flagship badges, and a terminal dashboard with zero installation.",
      },
      {
        title: "Contributing",
        content: "A single-file contribution workflow: edit one data file, run validation that auto-syncs the README index, and open a pull request in under 60 seconds.",
      },
    ],
  },
  "draft": {
    title: "Draft",
    description: "Private, on-device dictation for Windows. Hold Right Ctrl, speak, release, and Whisper large-v3-turbo writes the text at your cursor. No account, no audio upload, no telemetry.",
    fullDescription: "Draft is a free, MIT-licensed, on-device dictation app for Windows 10 and 11. Hold Right Ctrl, speak, and release: Whisper large-v3-turbo transcribes on your PC and pastes the text at the cursor in any app. Audio is captured only while the key is held and discarded. The installer includes the F16 model, so it works offline. No account, no telemetry, no cloud transcription. An early Apple Silicon macOS preview exists.",
    liveUrl: "https://draft.tirup.in",
    github: "github.com/TirupMehta/Draft-web",
    techStack: ["Rust", "GPUI", "transcribe.cpp", "Whisper", "Vulkan", "Next.js"],
    stats: {
      platform: "Windows 10/11 x64",
      model: "Whisper large-v3-turbo (F16)",
      latency: "239 ms p95 (3 s clip)",
      license: "MIT",
      price: "Free",
    },
    details: [
      {
        title: "The Challenge",
        content: "Most dictation tools upload audio to the cloud, require accounts, or track usage. Sensitive work has no trustworthy local option on Windows, and cloud latency breaks the flow.",
      },
      {
        title: "The Solution",
        content: "Whisper runs entirely on your PC via transcribe.cpp (Vulkan, CPU fallback). Hold Right Ctrl, speak, release, and the transcript pastes at the cursor in any app, with paragraph breaks at real pauses learned from your speech.",
      },
      {
        title: "Privacy & Speed",
        content: "No account, telemetry, analytics, crash reporting, update ping, cloud transcription, or audio upload. History stores text and duration only. A 3 s clip finishes in 239 ms p95 (1.19 s for 60 s), 4.17x faster than the previous build. The same F16 model runs on CPU with identical text.",
      },
      {
        title: "Open Source",
        content: "Rust + GPUI + transcribe.cpp. Desktop app at github.com/TirupMehta/draft-rs, site at github.com/TirupMehta/Draft-web. MIT licensed and open to audit.",
      },
    ],
  },
  "makeagentready": {
    title: "Agent Ready",
    description: "Scans a website or GitHub repository the way AI engines and coding agents read it, shows where they get misled, and generates the files that fix it.",
    fullDescription: "Agent Ready checks whether AI answer engines (ChatGPT search, Perplexity, Claude, Google AI Overviews, Bing Copilot) can find, read and quote a website, and whether a GitHub repository gives a coding agent what it needs. Every finding comes with the file, line and quote behind it, plus generated fixes: robots.txt, llms.txt, JSON-LD, an AGENTS.md and adapters for Claude Code, Cursor, Copilot and Gemini. The scan and report are free; the complete kit is paid.",
    liveUrl: "https://makeagentready.tech",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Postgres", "Drizzle"],
    stats: {
      "website checks": "20",
      "repository checks": "25",
      "repos scanned": "120",
      price: "Free scan",
    },
    details: [
      {
        title: "The Challenge",
        content: "AI answer engines and coding agents read sites and repositories differently from people. Missing instruction files, setup steps that point at paths that do not exist, and pages engines cannot parse quietly make agents guess wrong. Of 120 public repositories scanned, 54% had no agent instruction file.",
      },
      {
        title: "The Solution",
        content: "Paste a URL or a GitHub repository and get a graded report in seconds, with evidence for every finding and the exact fix. Advice changes with the kind of site (software, blog, shop, local, docs, personal) using plain rules, not an AI opinion.",
      },
      {
        title: "Grounded Output",
        content: "The generated kit is validated against the repository: any command not in its inventory, any path not in its tree, and any secret is rejected. Repository content is treated as untrusted data and never executed, and nothing is shown as verified unless it was run.",
      },
    ],
  },
  "trace-guard": {
    title: "Trace Guard",
    description: "Production-grade behavioral security engine to block sophisticated AI agents and Vision-Language Model (VLM) bots.",
    fullDescription: "Trace Guard silently intercepts HTTP requests to inject behavioral telemetry and block bots, specifically targeting agentic browsers driven by VLMs (Claude Computer Use, Playwright, Puppeteer). It relies on physical truths that cannot be spoofed.",
    liveUrl: "https://www.npmjs.com/package/trace-guard",
    github: "github.com/tirupmehta/trace-guard",
    techStack: ["Node.js", "TypeScript", "Edge Runtime", "CDP Detection"],
    engine: "Hardware Truth Engine (v3.7.0)",
    stats: {
      version: "v3.7.0",
      stars: "4",
      commits: "16",
    },
    details: [
      {
        title: "The Challenge",
        content: "Modern AI agents (VLMs) take screenshots and calculate pixel coordinates to click directly, bypassing traditional behavioral math because they don't physically move mice.",
      },
      {
        title: "The Solution",
        content: "Implemented 'Pre-Flight Teleport Traps' and physiological analysis like Acceleration Asymmetry, detecting the biomechanical difference in how humans push upward vs. downward.",
      },
      {
        title: "Key Innovations",
        content: "VLM Jamming, Ghost Mouse Payload detection, and Native Prototype Integrity checks to neutralize stealth plugins hiding navigator.webdriver.",
      },
      {
        title: "Deployment",
        content: "A zero-configuration 'setupHook' that globally patches http.createServer or integrates natively as Next.js Edge Middleware.",
      },
    ],
  },
  "peace": {
    title: "Peace",
    description: "An AI-powered therapist offering compassionate mental health support in English and Gujarati.",
    fullDescription: "Peace is an AI-powered therapy assistant designed to provide accessible, judgment-free mental health support. Uniquely supporting both English and Gujarati, it brings critical mental health resources to a broader demographic.",
    liveUrl: "https://peace.tirup.in",
    techStack: ["Next.js", "OpenAI API", "Vercel AI SDK", "Supabase"],
    stats: {
      languages: "English/Gujarati",
      focus: "Mental Health",
      interface: "AI Chat",
    },
    details: [
      {
        title: "The Challenge",
        content: "Mental health resources are often inaccessible due to cost, stigma, or language barriers, particularly for non-English speakers like the Gujarati community.",
      },
      {
        title: "The Solution",
        content: "Created a conversational AI therapist that is empathetic, culturally aware, and bilingual. It offers a safe space for users to articulate their feelings and receive constructive, supportive feedback.",
      },
    ],
  },
  "vectorize-ai-api": {
    title: "Vectorize AI API",
    description: "AI API service for small companies to integrate powerful AI capabilities into their websites with zero setup.",
    fullDescription: "Vectorize AI API provides a simple, powerful way for small companies to integrate AI capabilities into their websites without complex setup or API key management. Just send a request and get intelligent responses instantly.",
    liveUrl: "https://vectorize.in",
    documentationUrl: "https://github.com/TirupMehta/BeginsAI-v2",
    techStack: ["Node.js", "Redis", "Cloudflare Workers", "Python"],
    stats: {
      service: "AI Proxy",
      integration: "Zero-Setup",
      uptime: "24/7",
    },
    details: [
      {
        title: "The Challenge",
        content: "Small companies want to add AI features to their websites but are often overwhelmed by complex API setups and key management.",
      },
      {
        title: "The Solution",
        content: "Vectorize AI API eliminates complexity with a proxy service that handles all the technical details, allowing AI integration via simple HTTP requests.",
      },
    ],
  },
  "quott": {
    title: "QUOTT",
    description: "Daily inspiration Android app with hand-picked quotes on life, success, and love, beautifully presented and shareable.",
    fullDescription: "Get inspired every day with QUOTT. Now available as an Android app, discover hand-picked quotes on life, success, love, and more, beautifully presented and easy to share.",
    github: "github.com/TirupMehta/QUOTT",
    liveUrl: "https://quott.tirup.in",
    techStack: ["Android SDK", "Kotlin", "Java", "Firebase"],
    stats: {
      platform: "Android/Web",
      rating: "4.8/5",
      type: "Open Source",
    },
    details: [
      {
        title: "The Challenge",
        content: "People seek daily inspiration but often encounter cluttered quote apps with poor design and intrusive advertising.",
      },
      {
        title: "The Solution",
        content: "QUOTT curates high-quality quotes and presents them in a clean, elegant interface focused on user experience.",
      },
    ],
  },
  "typing-challenge": {
    title: "Typing Challenge",
    description: "A fast-paced typing challenge web application inspired by MonkeyType to test and improve typing speed.",
    fullDescription: "Typing Challenge is a sleek and interactive web application designed to help users test and improve their typing speed and accuracy. Featuring real-time feedback and dynamic tests, it offers a MonkeyType-like experience.",
    liveUrl: "https://typing-challenge.tirup.in/",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    stats: {
      peakWpm: "200+",
      feedback: "Real-time",
      layout: "Minimalist",
    },
    details: [
      {
        title: "The Challenge",
        content: "Users want a distraction-free, minimalist environment to practice typing and track their words-per-minute (WPM).",
      },
      {
        title: "The Solution",
        content: "Developed a responsive typing test platform with real-time statistics, customizable durations, and immediate visual feedback.",
      },
    ],
  },
  "discuss": {
    title: "Discuss",
    description: "An AI-moderated group discussion platform where users can engage in debates on any given topic.",
    fullDescription: "Discuss is an innovative platform that brings AI into group discussions. Users provide a topic, and the system facilitates an intelligent, multi-perspective debate, ensuring structured and insightful conversations.",
    liveUrl: "https://discuss.tirup.in",
    techStack: ["OpenAI API", "React", "Socket.io", "Node.js"],
    stats: {
      moderation: "AI-Powered",
      debate: "Multi-persona",
      realtime: "Socket.io",
    },
    details: [
      {
        title: "The Challenge",
        content: "Online discussions often lack structure or diverse viewpoints, easily devolving into echo chambers.",
      },
      {
        title: "The Solution",
        content: "By integrating AI personas into the discussion, Discuss provides balanced arguments and moderates the flow of conversation.",
      },
    ],
  },
  "archive": {
    title: "Archive",
    description: "Minimalist writing app with AI formatting and real-time cloud sync.",
    fullDescription: "Archive is a keyboard-first writing environment that stays out of your way. Write as a guest and everything saves locally, or sign in with Google to sync projects across devices. Hit the AI button and Gemini restructures and formats the document in one click: grammar, structure, code blocks, and spacing handled automatically.",
    liveUrl: "https://archive.tirup.in",
    github: "github.com/TirupMehta/archive",
    techStack: ["Next.js", "TypeScript", "TipTap", "Firebase", "Gemini AI"],
    stats: {
      stars: "3",
      sync: "Real-time",
      license: "MIT",
    },
    details: [
      {
        title: "The Challenge",
        content: "Most writing tools bury the page under toolbars, sidebars, and notifications, while raw drafts still need manual cleanup for grammar and structure.",
      },
      {
        title: "The Solution",
        content: "Archive pairs a distraction-free TipTap editor with bold, headings, lists, links, code blocks with copy button, multiple projects, voice typing, export, and word counter, plus one-click Gemini formatting and Firestore sync that falls back to localStorage without an account.",
      },
    ],
  },
  "localvault": {
    title: "LocalVault",
    description: "Secure, browser-based file storage solution that prioritizes privacy with local IndexedDB storage.",
    fullDescription: "LocalVault is a secure, browser-based file storage solution that prioritizes privacy. It stores your files locally in the browser using IndexedDB. No cloud, no tracking.",
    github: "github.com/TirupMehta/LocalVault",
    techStack: ["IndexedDB", "React", "File API", "CSS Grid"],
    stats: {
      storage: "Local Only",
      type: "Open Source",
      status: "Production",
    },
    details: [
      {
        title: "The Challenge",
        content: "Users need secure file storage without compromising privacy by uploading to cloud services.",
      },
      {
        title: "The Solution",
        content: "LocalVault stores files entirely in the browser using IndexedDB, ensuring complete privacy with no data leaving the device.",
      },
    ],
  },
  "enigmabegins": {
    title: "Enigma Begins",
    description: "Modern cryptography learning platform with interactive challenges.",
    fullDescription: "Enigma Begins is an interactive learning platform focused on modern cryptography. It combines theoretical knowledge with practical challenges to help users understand cryptographic principles.",
    github: "github.com/TirupMehta/Begins/tree/main/projects/enigma-begins",
    techStack: ["HTML5", "CSS3", "JavaScript", "Google Fonts"],
    stats: {
      platform: "Web/Desktop",
      interactivity: "High",
      status: "Active",
    },
    details: [
      {
        title: "The Challenge",
        content: "Cryptography is a complex field that's difficult to learn through traditional methods lacking hands-on practice.",
      },
      {
        title: "The Solution",
        content: "Enigma Begins provides an engaging, interactive learning experience with progressive challenges to build practical skills.",
      },
    ],
  },
  "gleanbox": {
    title: "GleanBox",
    description: "Open-source developer utility and data harvesting toolkit for structured intelligence.",
    fullDescription: "GleanBox is an open-source developer utility and data harvesting toolkit designed for efficient web content extraction, structured data parsing, and local dataset compilation.",
    github: "github.com/TirupMehta/GleanBox",
    liveUrl: "https://github.com/TirupMehta/GleanBox",
    techStack: ["TypeScript", "JavaScript", "Node.js"],
    stats: {
      stars: "5",
      type: "Open Source",
      license: "MIT",
    },
    details: [
      {
        title: "The Challenge",
        content: "Developers and cybersecurity researchers need lightweight, dependable tooling to harvest and clean unstructured web data without heavy infrastructure overhead.",
      },
      {
        title: "The Solution",
        content: "GleanBox provides modular extraction patterns and data pipelines to structure raw web content into normalized schema objects.",
      },
    ],
  },
  "utm-builder": {
    title: "UTM Builder",
    description: "GA4 campaign URL generator and link attribution studio.",
    fullDescription: "UTM Builder is a developer-grade marketing attribution studio to construct standardized Google Analytics 4 links. It features live GA4 channel grouping diagnostics, 12-channel bulk exports, QR code generator, and deep URL syntax inspection.",
    liveUrl: "https://tirup.in/tools/utm-builder",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Web APIs", "QRCode.js"],
    stats: {
      channels: "12+",
      mode: "Single & Bulk",
      attribution: "GA4 Ready",
    },
    details: [
      {
        title: "The Challenge",
        content: "Inconsistent UTM tagging causes unclassified (direct) / (none) traffic in GA4, skewing conversion attribution across marketing channels.",
      },
      {
        title: "The Solution",
        content: "Built a client-side UTM studio with live GA4 channel grouping validation, automated casing normalization, 12-channel bulk exports, and QR code downloads.",
      },
    ],
  },
  "qr-studio": {
    title: "QR Studio",
    description: "Pro vector QR code and Wi-Fi credential generator.",
    fullDescription: "QR Studio is a developer-grade vector QR code generator and styling engine. Supports URLs, Wi-Fi credentials, vCards, WhatsApp chats, calendar events, custom color schemes, center logos, SVG vectors, and 4K PNG downloads with 100% offline privacy.",
    liveUrl: "https://tirup.in/tool/qr",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API", "SVG Engine"],
    stats: {
      formats: "SVG / PNG",
      privacy: "100% Local",
      resolution: "Up to 4K",
    },
    details: [
      {
        title: "The Challenge",
        content: "Most online QR generators inject tracking redirects, show spammy ads, or send sensitive credentials like Wi-Fi passwords to remote servers.",
      },
      {
        title: "The Solution",
        content: "Built a zero-tracking, 100% client-side QR studio that outputs print-ready vector SVGs, 4K PNGs, and digital business cards with instant clipboard export.",
      },
    ],
  },
}

export interface WorkProject {
  title: string
  description: string
  slug: string
  liveUrl?: string
  github?: string
  isPrivate?: boolean
  /** Kept in the data (detail page still works) but not listed on /work. */
  hidden?: boolean
}

export const projectsList: WorkProject[] = [
  {
    title: "ModelRegistry",
    description: "Open registry of frontier AI models with live API, RSS, and badges.",
    slug: "modelregistry",
    github: "github.com/TirupMehta/ModelRegistry",
    liveUrl: "https://modelregistry.tirup.in",
  },
  {
    title: "Draft",
    description: "Private, on-device dictation for Windows with Whisper.",
    slug: "draft",
    github: "github.com/TirupMehta/Draft-web",
    liveUrl: "https://draft.tirup.in",
  },
  {
    title: "Agent Ready",
    description: "Scans sites and repos the way AI agents read them and generates the fixes.",
    slug: "makeagentready",
    liveUrl: "https://makeagentready.tech",
  },
  {
    title: "Trace Guard",
    description: "Bot-resistant behavioral security engine and NPM package.",
    slug: "trace-guard",
    liveUrl: "https://www.npmjs.com/package/trace-guard",
  },
  {
    title: "Archive",
    description: "Minimalist writing app with AI formatting and real-time cloud sync.",
    slug: "archive",
    github: "github.com/TirupMehta/archive",
    liveUrl: "https://archive.tirup.in",
  },
  {
    title: "Peace",
    description: "AI therapist with mental health support in English and Gujarati.",
    slug: "peace",
    liveUrl: "https://peace.tirup.in",
    isPrivate: true,
    hidden: true,
  },
  {
    title: "Discuss",
    description: "AI-moderated group debate platform on any topic.",
    slug: "discuss",
    liveUrl: "https://discuss.tirup.in",
    isPrivate: true,
    hidden: true,
  },
  {
    title: "Vectorize AI API",
    description: "Free AI API for small companies with powerful capabilities and zero setup.",
    slug: "vectorize-ai-api",
    liveUrl: "https://vectorize.in",
    isPrivate: true,
    hidden: true,
  },
  {
    title: "Typing Challenge",
    description: "Fast-paced typing challenge app to test and improve typing speed.",
    slug: "typing-challenge",
    liveUrl: "https://typing-challenge.tirup.in/",
    isPrivate: true,
    hidden: true,
  },
  {
    title: "QUOTT",
    description: "Daily inspiration Android app with hand-picked shareable quotes.",
    slug: "quott",
    github: "github.com/TirupMehta/QUOTT",
    liveUrl: "https://quott.tirup.in",
    hidden: true,
  },
  {
    title: "UTM Builder",
    description: "GA4 campaign URL generator and attribution studio.",
    slug: "utm-builder",
    liveUrl: "https://tirup.in/tools/utm-builder",
  },
  {
    title: "QR Studio",
    description: "Pro vector QR code and Wi-Fi credential generator.",
    slug: "qr-studio",
    liveUrl: "https://tirup.in/tool/qr",
  },
  {
    title: "LocalVault",
    description: "Private browser-based file storage using local IndexedDB.",
    slug: "localvault",
    github: "github.com/TirupMehta/LocalVault",
    hidden: true,
  },
  {
    title: "GleanBox",
    description: "Open-source developer utility and data harvesting toolkit.",
    slug: "gleanbox",
    github: "github.com/TirupMehta/GleanBox",
    liveUrl: "https://github.com/TirupMehta/GleanBox",
    hidden: true,
  },
]

