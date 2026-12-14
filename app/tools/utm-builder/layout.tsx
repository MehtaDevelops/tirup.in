import type { Metadata } from "next"

export const metadata: Metadata = {
  // Descriptive tool title, distinct from the /projects/utm-builder case
  // page title ("UTM Builder") — same pattern as /tool/qr ("QR Code Studio").
  title: "GA4 Campaign URL Builder",
  description:
    "GA4 campaign URL generator and attribution studio. Build UTM-tagged links with live channel grouping diagnostics and 12-channel bulk exports.",
  alternates: { canonical: "/tools/utm-builder" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
}

export default function UtmBuilderLayout({ children }: { children: React.ReactNode }) {
  return children
}
