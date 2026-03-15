import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Temple Verse — Discover Sacred Temples of India",
  description:
    "Your guide to India's most sacred temples. Search and explore temples by state, district, opening timings, and popularity — from the Himalayas to the southern tip.",
  keywords: ["Hindu temples", "India temples", "pilgrimage sites", "temple timings", "sacred India", "darshan", "temple guide"],
  openGraph: {
    title: "Temple Verse — Discover Sacred Temples of India",
    description:
      "Your guide to India's most sacred temples. Search and explore by state, district, timings, and more.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased min-h-screen bg-amber-50`}>
        {children}
      </body>
    </html>
  )
}
