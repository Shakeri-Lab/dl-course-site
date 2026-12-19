import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import "katex/dist/katex.min.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Analytics } from "@/components/analytics"
import { SiteJsonLd } from "@/components/structured-data"
import { siteConfig } from "@/lib/site-config"

const inter = Inter({ subsets: ["latin"], variable: "--font-body" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" })

export const metadata: Metadata = {
  metadataBase: new URL(`${siteConfig.url}/`),
  title: {
    default: siteConfig.title,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  keywords: [
    "deep learning",
    "neural networks",
    "machine learning",
    "PyTorch",
    "transformers",
    "course",
    "UVA",
    "Shakeri Lab",
  ],
  authors: [{ name: siteConfig.instructor.name, url: siteConfig.instructor.url }],
  openGraph: {
    siteName: siteConfig.title,
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/og-card.png"],
  },
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{`
          (() => {
            let framed
            try { framed = window.self !== window.top } catch { framed = true }
            if (framed || new URLSearchParams(location.search).getAll("embed").includes("1")) {
              document.documentElement.classList.add("embedded")
            }
            if (!framed) return
            // Canvas sizes the frame to the page when it receives lti.frameResize (no inner scroll box)
            let last = 0
            const send = (force) => {
              const main = document.getElementById("main-content")
              if (!main) return
              const h = Math.ceil(main.getBoundingClientRect().bottom + window.scrollY) + 24
              if (force !== true && Math.abs(h - last) < 4) return
              last = h
              try { window.parent.postMessage(JSON.stringify({ subject: "lti.frameResize", height: h }), "*") } catch {}
            }
            const start = () => {
              send()
              const main = document.getElementById("main-content")
              if (main && "ResizeObserver" in window) new ResizeObserver(send).observe(main)
            }
            if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start)
            else start()
            window.addEventListener("load", send)
            // Canvas often attaches its message listener after this page has loaded: repeat the height for 20 s
            for (const t of [500, 1000, 2000, 3500, 5000, 8000, 12000, 20000]) setTimeout(() => send(true), t)
          })()
        `}</script>
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <SiteJsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#002862] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SiteNav />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
