"use client"

import { Inter } from "next/font/google"
import "./globals.css"
import React from "react"

const inter = Inter({ subsets: ["latin"] })

function AutoRemoveBuiltText() {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      // Find all elements that contain "Built" in their text content
      const allElements = document.querySelectorAll("*")
      allElements.forEach((element) => {
        if (element.textContent && element.textContent.includes("Built")) {
          // Remove the element from DOM
          element.remove()
        }
      })
    }, 5000) // 5 seconds delay

    return () => clearTimeout(timer)
  }, [])

  return null
}

export default function ClientLayout({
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
        {children}
        <AutoRemoveBuiltText />
      </body>
    </html>
  )
}
