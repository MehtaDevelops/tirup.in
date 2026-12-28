export const projectsData = {
  "modelregistry": {
    title: "ModelRegistry",
    description: "Open machine-readable registry of frontier AI models with live REST API, RSS, and badges.",
    fullDescription: "A free, open registry of frontier AI models. Each record has its specs, price and context window, plus the lab page it came from and the date I checked it. The registry currently tracks 78 models from 23 laboratories, each record linking its primary source.",
    liveUrl: "https://modelregistry.tirup.in",
    github: "github.com/TirupMehta/ModelRegistry",
    techStack: ["Next.js", "TypeScript", "REST API", "RSS"],
    stats: {
      laboratories: "23",
      models: "78",
      "primary sources": "243",
      license: "MIT",
    },
    details: [
      {
        title: "Why I built it",
        content: "Models ship every week and comparison charts go stale. I wanted one place where every number can be traced back to its source.",
      },
      {
        title: "How it works",
        content: "To add or fix a model you edit one data file. A validation script checks it and syncs the README index, so a pull request takes about a minute.",
      },
      {
        title: "Use it anywhere",
        content: "Get the data as a JSON REST API with filters, an RSS feed, an llms.txt file for AI crawlers, embeddable badges, or a curl dashboard that needs no install.",
      },
    ],
  },
  "draft": {
    title: "Draft",
    description: "Private, on-device dictation for Windows. Hold Right Ctrl, speak, release, and Whisper large-v3-turbo writes the text at your cursor. No account, no audio upload, no telemetry.",
    fullDescription: "Hold Right Ctrl, speak, let go, and your words appear at the cursor in any app. Whisper runs on your own PC, so your voice never leaves it. It is free and MIT licensed for Windows 10 and 11, with no account to create and no audio uploaded.",
    liveUrl: "https://draft.tirup.in",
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
        title: "Why I built it",
        content: "Most dictation tools send your audio to a server and ask for an account. I wanted one I could use for private work without handing my voice to anyone.",
      },
      {
        title: "How it works",
        content: "Whisper large-v3-turbo runs locally through transcribe.cpp on the GPU, with a CPU fallback that gives identical text. Audio is only captured while the key is held, then thrown away.",
      },
      {
        title: "How fast",
        content: "A 3 second clip finishes in 239 ms (p95). A 60 second clip takes 1.19 s, which is 4.17x faster than my previous build.",
      },
      {
        title: "Open source",
        content: "Free and MIT licensed. The app is written in Rust with GPUI and runs Whisper locally through transcribe.cpp, so the privacy claims rest on the architecture, not on trust.",
      },
    ],
  },
  "makeagentready": {
    title: "Agent Ready",
    description: "Scans a website or GitHub repository the way AI engines and coding agents read it, shows where they get misled, and generates the files that fix it.",
    fullDescription: "Paste a website or a GitHub repository and see how AI search engines and coding agents read it. Every finding shows the file and line behind it, with the fix ready to copy. Checks cover both public websites and GitHub repositories, and generated files are validated against the repository before they are offered.",
    liveUrl: "https://makeagentready.tech",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Postgres", "Drizzle"],
    stats: {
      "scans completed": "1,070",
      "websites scanned": "172",
      "repos scanned": "136",
      price: "Free scan",
    },
    details: [
      {
        title: "Why I built it",
        content: "AI engines and coding agents read your site and repo very differently from people. I scanned 120 public repositories and 54% had no agent instruction file at all.",
      },
      {
        title: "How it works",
        content: "You get a graded report in seconds. The advice depends on the kind of site (software, blog, shop, local, docs or personal) and comes from plain rules, not an AI opinion.",
      },
      {
        title: "Checked output",
        content: "Generated files are validated against the repository. A command that does not exist, a path that is not in the tree or a secret gets rejected, and repository content is never executed.",
      },
    ],
  },
  "trace-guard": {
    title: "Trace Guard",
    description: "Production-grade behavioral security engine to block sophisticated AI agents and Vision-Language Model (VLM) bots.",
    fullDescription: "An npm package that blocks AI-driven browsers by watching how the mouse really moves. Agents that click straight to pixel coordinates give themselves away. It is published on npm as trace-guard, so adopting it is one install and one setup call in an existing Node or edge service.",
    github: "github.com/tirupmehta/trace-guard",
    techStack: ["Node.js", "TypeScript", "Edge Runtime", "CDP Detection"],
    engine: "Hardware Truth Engine (v3.8.0)",
    stats: {
      version: "v3.8.0",
      stars: "8",
      commits: "21",
    },
    details: [
      {
        title: "Why I built it",
        content: "Agents driven by vision models take a screenshot and click exact coordinates. They never really move a mouse, so ordinary bot checks miss them.",
      },
      {
        title: "How it works",
        content: "It sets traps a real hand never triggers and measures human movement, like how differently people push a mouse up versus down. It also catches tools that hide navigator.webdriver.",
      },
      {
        title: "Setup",
        content: "One setup call patches http.createServer, or you drop it in as Next.js Edge Middleware. No configuration needed.",
      },
    ],
  },
  "peace": {
    title: "Peace",
    description: "An AI-powered therapist offering compassionate mental health support in English and Gujarati.",
    fullDescription: "A supportive AI chat for mental health, in English and Gujarati. It is a safe place to put your feelings into words, and not a replacement for professional help.",
    liveUrl: "https://peace.tirup.in",
    techStack: ["Next.js", "OpenAI API", "Vercel AI SDK", "Supabase"],
    stats: {
      languages: "English, Gujarati",
      interface: "Chat",
    },
    details: [
      {
        title: "Why I built it",
        content: "Support is hard to reach when it costs money, carries stigma or is not offered in your language. I wanted Gujarati speakers to have something in their own.",
      },
      {
        title: "How it works",
        content: "You talk in plain language and it replies with calm, supportive answers in English or Gujarati.",
      },
    ],
  },
  "vectorize-ai-api": {
    title: "Vectorize AI API",
    description: "AI API service for small companies to integrate powerful AI capabilities into their websites with zero setup.",
    fullDescription: "A simple AI API for small companies. Send one HTTP request and get a response back, with no API keys to manage and nothing to set up.",
    liveUrl: "https://vectorize.in",
    documentationUrl: "https://github.com/TirupMehta/BeginsAI-v2",
    techStack: ["Node.js", "Redis", "Cloudflare Workers", "Python"],
    stats: {
      service: "AI proxy",
      setup: "None",
    },
    details: [
      {
        title: "Why I built it",
        content: "Small teams want AI features on their site but get stuck on setup and key management.",
      },
      {
        title: "How it works",
        content: "A proxy handles the keys, routing and technical details, so adding AI is a plain HTTP request.",
      },
    ],
  },
  "quott": {
    title: "QUOTT",
    description: "Daily inspiration Android app with hand-picked quotes on life, success, and love, beautifully presented and shareable.",
    fullDescription: "Daily quotes on life, success and love, picked by hand and easy to share. It is an Android app, with a web version.",
    github: "github.com/TirupMehta/QUOTT",
    liveUrl: "https://quott.tirup.in",
    techStack: ["Android SDK", "Kotlin", "Java", "Firebase"],
    stats: {
      platform: "Android and web",
      type: "Open source",
    },
    details: [
      {
        title: "Why I built it",
        content: "Most quote apps are cluttered and full of ads. I wanted one clean screen with one good quote.",
      },
      {
        title: "How it works",
        content: "Each quote is picked by hand and easy to share. The Android app is built with Kotlin and Firebase.",
      },
    ],
  },
  "typing-challenge": {
    title: "Typing Challenge",
    description: "A fast-paced typing challenge web application inspired by MonkeyType to test and improve typing speed.",
    fullDescription: "A minimal typing speed test in the spirit of MonkeyType, with live feedback while you type.",
    liveUrl: "https://typing-challenge.tirup.in/",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    stats: {
      feedback: "Real-time",
      layout: "Minimalist",
    },
    details: [
      {
        title: "Why I built it",
        content: "I wanted a distraction-free place to practise typing and watch my words per minute.",
      },
      {
        title: "How it works",
        content: "Pick a duration, start typing, and the stats update live as you go.",
      },
    ],
  },
  "discuss": {
    title: "Discuss",
    description: "An AI-moderated group discussion platform where users can engage in debates on any given topic.",
    fullDescription: "Give it a topic and a group of AI characters debate it, brainstorm ideas and chat like real people. They look things up on the web when they need a fact.",
    liveUrl: "https://discuss.tirup.in",
    techStack: ["Google Gemini", "Firebase"],
    stats: {
      debate: "Multi-persona",
      "sign in": "Google",
    },
    details: [
      {
        title: "Why I built it",
        content: "Online discussions are often one-sided. I wanted a conversation where several viewpoints show up on their own.",
      },
      {
        title: "How it works",
        content: "Sign in with Google, enter a topic, and the characters take it from there. Chats are saved and can be shared as read-only links.",
      },
    ],
  },
  "archive": {
    title: "Archive",
    description: "Minimalist writing app with AI formatting and real-time cloud sync.",
    fullDescription: "A quiet place to write. Start as a guest and it saves on your device; sign in to sync across devices. One click and Gemini tidies the structure. The editor is keyboard first, with headings, lists, links and code blocks, plus voice typing, export and a word counter for longer drafts.",
    github: "github.com/TirupMehta/archive",
    techStack: ["Next.js", "TypeScript", "TipTap", "Firebase", "Gemini AI"],
    stats: {
      sync: "Optional",
      license: "MIT",
    },
    details: [
      {
        title: "Why I built it",
        content: "Most writing tools bury the page under toolbars and sidebars, and rough drafts still need cleaning up by hand.",
      },
      {
        title: "How it works",
        content: "A keyboard-first TipTap editor with headings, lists, links and code blocks, plus voice typing, export and a word counter. Gemini formats a draft in one click. Without an account it uses localStorage, and with one Firestore syncs it.",
      },
    ],
  },
  "localvault": {
    title: "LocalVault",
    description: "Secure, browser-based file storage solution that prioritizes privacy with local IndexedDB storage.",
    fullDescription: "Private file storage that lives entirely in your browser. Files stay in IndexedDB on your device, so nothing is uploaded.",
    github: "github.com/TirupMehta/LocalVault",
    techStack: ["IndexedDB", "React", "File API", "CSS Grid"],
    stats: {
      storage: "Local only",
      type: "Open source",
    },
    details: [
      {
        title: "Why I built it",
        content: "Cloud storage means handing your files to someone else. I wanted storage that never leaves the device.",
      },
      {
        title: "How it works",
        content: "Files are saved in the browser with IndexedDB. There is no server, no account and no tracking.",
      },
    ],
  },
  "enigmabegins": {
    title: "Enigma Begins",
    description: "Modern cryptography learning platform with interactive challenges.",
    fullDescription: "A hands-on way to learn modern cryptography through interactive challenges.",
    github: "github.com/TirupMehta/Begins/tree/main/projects/enigma-begins",
    techStack: ["HTML5", "CSS3", "JavaScript", "Google Fonts"],
    stats: {
      platform: "Web",
    },
    details: [
      {
        title: "Why I built it",
        content: "Cryptography is hard to learn from theory alone.",
      },
      {
        title: "How it works",
        content: "The challenges get harder step by step, so you pick up the ideas by doing.",
      },
    ],
  },
  "gleanbox": {
    title: "GleanBox",
    description: "Open-source developer utility and data harvesting toolkit for structured intelligence.",
    fullDescription: "A small open-source toolkit for pulling structured data out of web pages and saving it locally.",
    github: "github.com/TirupMehta/GleanBox",
    liveUrl: "https://github.com/TirupMehta/GleanBox",
    techStack: ["TypeScript", "JavaScript", "Node.js"],
    stats: {
      type: "Open source",
      license: "MIT",
    },
    details: [
      {
        title: "Why I built it",
        content: "Cleaning raw web data usually needs heavy tooling. I wanted something light.",
      },
      {
        title: "How it works",
        content: "Modular extraction patterns turn raw page content into clean, structured objects.",
      },
    ],
  },
  "utm-builder": {
    title: "UTM Builder",
    description: "GA4 campaign URL generator and link attribution studio.",
    fullDescription: "Build GA4-ready campaign links, check them against GA4 channel grouping, export 12 channels at once and make a QR code for the link. It all runs in your browser: no campaign data leaves the page unless you copy or download the links yourself.",
    liveUrl: "https://tirup.in/tools/utm-builder",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Web APIs", "QRCode.js"],
    stats: {
      channels: "12+",
      mode: "Single & Bulk",
      attribution: "GA4 Ready",
    },
    details: [
      {
        title: "Why I built it",
        content: "Inconsistent UTM tags push traffic into (direct) / (none) in GA4 and skew attribution.",
      },
      {
        title: "How it works",
        content: "It checks channel grouping live, fixes casing for you, exports links for 12 channels in one go and downloads a QR code. Everything runs client-side.",
      },
    ],
  },
  "qr-studio": {
    title: "QR Studio",
    description: "Pro vector QR code and Wi-Fi credential generator.",
    fullDescription: "Make QR codes for links, Wi-Fi, contact cards, WhatsApp chats and calendar events. Download SVG or up to 4K PNG. Nothing leaves your browser, so a Wi-Fi password or contact card never reaches a server.",
    liveUrl: "https://tirup.in/tool/qr",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API", "SVG Engine"],
    stats: {
      formats: "SVG / PNG",
      privacy: "100% Local",
      resolution: "Up to 4K",
    },
    details: [
      {
        title: "Why I built it",
        content: "Many online QR generators add tracking redirects, show ads or send Wi-Fi passwords to a server.",
      },
      {
        title: "How it works",
        content: "It draws the code in your browser and exports print-ready SVG or 4K PNG, with custom colours, shapes and a centre logo. Copy it to the clipboard in one click.",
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
    title: "Agent Ready",
    description: "Scans sites and repos the way AI agents read them.",
    slug: "makeagentready",
    liveUrl: "https://makeagentready.tech",
  },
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
    liveUrl: "https://draft.tirup.in",
  },
  {
    title: "Trace Guard",
    description: "Bot-resistant behavioral security engine and NPM package.",
    slug: "trace-guard",
  },
  {
    title: "Archive",
    description: "Minimalist writing app with AI formatting and real-time cloud sync.",
    slug: "archive",
    github: "github.com/TirupMehta/archive",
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

