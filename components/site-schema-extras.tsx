// Structured data that only matters on the homepage and /about: the blog
// record and the two software projects. The layout keeps the site-wide
// identity graph (Person, Organization, WebSite, ProfilePage); the author
// references below resolve to that Person by @id.
import { serializeJsonLd } from "@/lib/json-ld"

const writingSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://blogs.tirup.in",
  "url": "https://blogs.tirup.in",
  "name": "Tirup Mehta's Engineering Blog",
  "description": "Writing by Tirup Mehta on software engineering, web security, performance, and interface design.",
  "author": {
    "@id": "https://tirup.in/about#person"
  },
  "publisher": {
    "@id": "https://tirup.in/about#person"
  }
}

const traceGuardSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://tirup.in/#trace-guard",
  "name": "trace-guard",
  "alternateName": "Trace Guard",
  "description": "Production-grade behavioral security engine to block AI agents and Vision-Language Model (VLM) bots.",
  "applicationCategory": "SecurityApplication",
  "operatingSystem": "Node.js, Edge Runtime",
  "downloadUrl": "https://github.com/tirupmehta/trace-guard",
  "url": "https://github.com/tirupmehta/trace-guard",
  "sameAs": "https://github.com/tirupmehta/trace-guard",
  "softwareVersion": "3.7.0",
  "programmingLanguage": ["TypeScript", "JavaScript"],
  "author": {
    "@id": "https://tirup.in/about#person"
  },
  "creator": {
    "@id": "https://tirup.in/about#person"
  },
  "offers": {
    "@type": "Offer",
    "price": "0.00",
    "priceCurrency": "USD"
  }
}

const gleanBoxSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://tirup.in/#gleanbox",
  "name": "GleanBox",
  "description": "Open-source developer utility and data harvesting toolkit for structured intelligence.",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Node.js, Cross-platform",
  "url": "https://github.com/TirupMehta/GleanBox",
  "sameAs": "https://github.com/TirupMehta/GleanBox",
  "programmingLanguage": ["TypeScript", "JavaScript"],
  "author": {
    "@id": "https://tirup.in/about#person"
  },
  "creator": {
    "@id": "https://tirup.in/about#person"
  },
  "offers": {
    "@type": "Offer",
    "price": "0.00",
    "priceCurrency": "USD"
  }
}

// Third-party coverage of the author is linked visibly from /about; it is
// deliberately NOT emitted as invisible NewsArticle structured data here.
// Entities that no visible content backs up fail validators (missing
// author/image) and read as manufactured corroboration.

const extrasGraph = {
  "@context": "https://schema.org",
  "@graph": [
    writingSchema,
    traceGuardSchema,
    gleanBoxSchema,
  ],
}

export default function SiteSchemaExtras() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(extrasGraph) }}
    />
  )
}
