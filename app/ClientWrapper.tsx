"use client"

import React from "react"

function AutoRemoveBuiltText() {
  React.useEffect(() => {
    const overlays: { element: Element; overlay: HTMLElement }[] = []

    const updateOverlayPosition = (element: Element, overlay: HTMLElement) => {
      const rect = element.getBoundingClientRect()
      overlay.style.top = `${rect.top - 8}px`
      overlay.style.left = `${rect.left - 20}px`
      overlay.style.width = `${rect.width + 40}px`
      overlay.style.height = `${rect.height + 16}px`
    }

    const createOverlays = () => {
      const allElements = document.querySelectorAll("*")
      allElements.forEach((element) => {
        if (element.textContent && element.textContent.includes("Built")) {
          // Check if this is the most specific element (no children with the "Built" text)
          const hasChildWithBuilt = Array.from(element.children).some(
            (child) => child.textContent && child.textContent.includes("Built"),
          )

          if (!hasChildWithBuilt) {
            // This is the most specific element containing "Built"
            const rect = element.getBoundingClientRect()

            // Create overlay element
            const overlay = document.createElement("div")
            overlay.textContent = "made by siber öncüler"
            overlay.style.cssText = `
              position: fixed;
              top: ${rect.top - 8}px;
              left: ${rect.left - 20}px;
              width: ${rect.width + 40}px;
              height: ${rect.height + 16}px;
              background-color: rgb(0, 0, 0);
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              z-index: 9999;
              box-sizing: border-box;
              margin: 0;
              padding: 2px;
              border-radius: 8px;
              pointer-events: none;
            `

            document.body.appendChild(overlay)
            overlays.push({ element, overlay })
          }
        }
      })
    }

    const updateAllOverlays = () => {
      overlays.forEach(({ element, overlay }) => {
        updateOverlayPosition(element, overlay)
      })
    }

    createOverlays()

    // Add event listeners for position updates
    window.addEventListener("scroll", updateAllOverlays)
    window.addEventListener("resize", updateAllOverlays)

    // Use requestAnimationFrame for smooth position tracking
    let animationId: number
    const trackPositions = () => {
      updateAllOverlays()
      animationId = requestAnimationFrame(trackPositions)
    }
    trackPositions()

    // Cleanup function
    return () => {
      window.removeEventListener("scroll", updateAllOverlays)
      window.removeEventListener("resize", updateAllOverlays)
      cancelAnimationFrame(animationId)
      overlays.forEach(({ overlay }) => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay)
        }
      })
    }
  }, [])

  return null
}

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <AutoRemoveBuiltText />
    </>
  )
}
