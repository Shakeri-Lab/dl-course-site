import type { Metadata } from "next"
import { modules } from "@/lib/module-data"
import { siteConfig } from "@/lib/site-config"

// Per-page metadata with canonical + Open Graph/Twitter, resolved against
// metadataBase (set in app/layout.tsx). `path` must end with a trailing slash
// to match the exported site's URLs.
export function pageMetadata({
  title,
  description,
  path,
  image = { url: "/images/og-card.png", alt: siteConfig.title },
}: {
  title: string
  description: string
  path: string
  image?: { url: string; alt: string }
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.title,
      type: "article",
      images: [{ ...image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  }
}

export function moduleMetadata(moduleNumber: number): Metadata {
  const data = modules[moduleNumber]
  return pageMetadata({
    title: data.metadata.title,
    description: data.metadata.description,
    path: `/module/${moduleNumber}/`,
  })
}
