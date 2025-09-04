import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Deepak Kumar Sah - Frontend Developer | React | Next.js",
  description:
    "Frontend Developer specializing in React, Next.js, and React Native. Building scalable web and mobile applications with modern technologies.",
  keywords: "Frontend Developer, React, Next.js, React Native, JavaScript, Web Development, Mobile Development",
  authors: [{ name: "Deepak Kumar Sah" }],
  creator: "Deepak Kumar Sah",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://deepakkumarsah.vercel.app",
    title: "Deepak Kumar Sah - Frontend Developer",
    description:
      "Frontend Developer specializing in React, Next.js, and React Native. Building scalable web and mobile applications.",
    siteName: "Deepak Kumar Sah Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepak Kumar Sah - Frontend Developer",
    description: "Frontend Developer specializing in React, Next.js, and React Native.",
    creator: "@yourusername",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
