import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AuthProvider } from "@/components/auth-provider"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PSU Asset Management System",
  description: "Asset Management and Equipment System for Pangasinan State University - Urdaneta City Campus",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/psulogo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/psulogo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/psulogo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/psulogo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AuthProvider>{children}</AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
