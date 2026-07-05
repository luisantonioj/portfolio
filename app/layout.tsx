import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Inter } from "next/font/google"

import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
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
  title: siteConfig.name,
  description: siteConfig.description,
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={inter.variable}
      suppressHydrationWarning
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
