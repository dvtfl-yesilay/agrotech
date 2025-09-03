import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import ClientWrapper from "./ClientWrapper"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "OpenHIS - AI Destekli Tıp Eğitimi Platformu",
  description:
    "Yapay zeka destekli interaktif simülasyonlarla gerçekçi klinik vakalar üzerinde çalışın. Teşhis becerilerinizi güçlendirin ve tıp kariyerinizde öne çıkın.",
  keywords: "tıp eğitimi, yapay zeka, klinik simülasyon, tıp öğrencisi, sağlık eğitimi, AI medical training",
  authors: [{ name: "OpenHIS Team" }],
  creator: "OpenHIS",
  publisher: "OpenHIS",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://openhis.ai",
    title: "OpenHIS - AI Destekli Tıp Eğitimi Platformu",
    description: "Yapay zeka destekli interaktif simülasyonlarla gerçekçi klinik vakalar üzerinde çalışın.",
    siteName: "OpenHIS",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenHIS - AI Destekli Tıp Eğitimi Platformu",
    description: "Yapay zeka destekli interaktif simülasyonlarla gerçekçi klinik vakalar üzerinde çalışın.",
    creator: "@openhis",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#10b981",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={inter.className}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  )
}
