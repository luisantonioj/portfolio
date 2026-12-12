import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Inter } from "next/font/google"

import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import ConsoleGreeting from "@/components/ui/ConsoleGreeting"
import MotionProvider from "@/components/ui/MotionProvider"
import ThemeProvider from "@/components/ui/ThemeProvider"
import { siteConfig } from "@/lib/data"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

interface RootLayoutProps {
  children: ReactNode
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.metadata.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    url: siteConfig.url,
    locale: siteConfig.metadata.locale,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.shortName,
    images: [
      {
        url: siteConfig.metadata.imageUrl,
        width: 1200,
        height: 630,
        alt: siteConfig.metadata.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.metadata.imageUrl],
  },
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <MotionProvider>
            <a
              href="#projects"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
            >
              Skip to content
            </a>
            <Header />
            {children}
            <Footer />
            <ConsoleGreeting />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
