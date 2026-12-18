import React, { useEffect, useState } from 'react'
import { PixelAssassinDive, PixelEagle } from './PixelSprites'

export interface LeapOrigin {
  x: number
  y: number
}

interface LeapOfFaithOverlayProps {
  origin: LeapOrigin | null
  onLand: () => void
  onFinish: () => void
}

/**
 * Live-Page Leap of Faith Overlay:
 * Launches a pixel Assassin directly from the clicked card ledge, glides an eagle
 * across the viewport, smoothly scrolls down to the footer, and tracks the live
 * #hay-cart-landing element so he lands dead-center in the hay cart at t=2.2s!
 */
export const LeapOfFaithOverlay: React.FC<LeapOfFaithOverlayProps> = ({
  origin,
  onLand,
  onFinish,
}) => {
  const [frame, setFrame] = useState<{
    x: number
    y: number
    rot: number
    scale: number
    opacity: number
    eagleX: number
    eagleY: number
  } | null>(null)

  useEffect(() => {
    if (!origin) {
      setFrame(null)
      return
    }

    const startTime = performance.now()
    const DIVE_MS = 2200
    let landed = false
    let rafId = 0

    // Smoothly scroll down so the footer hay cart glides into view during the dive
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    })

    // Record document-space launch point so initial leap feels anchored to the ledge
    const startDocX = origin.x + window.scrollX
    const startDocY = origin.y + window.scrollY

    const tick = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / DIVE_MS)

      // Live target coordinates of the hay cart in the footer
      const hayEl = document.getElementById('hay-cart-landing')
      const hayRect = hayEl?.getBoundingClientRect()
      const targetX = hayRect ? hayRect.left + hayRect.width * 0.5 : window.innerWidth * 0.72
      const targetY = hayRect ? hayRect.top + hayRect.height * 0.42 : window.innerHeight - 110

      // Current viewport coords of the launch ledge as the page scrolls
      const curStartX = startDocX - window.scrollX
      const curStartY = startDocY - window.scrollY

      // Dramatic slow-mo Assassin's Creed dive curve:
      // 0..0.22: spring up & out into swan dive; 0.22..1.0: accelerating freefall into hay cart
      const easeIn = t * t * (1.25 - 0.25 * t)
      const arcBoost = Math.sin(Math.min(1, t / 0.35) * Math.PI) * -58
      const x = curStartX + (targetX - curStartX) * (1 - Math.pow(1 - t, 1.8))
      const y = curStartY + (targetY - curStartY) * easeIn + arcBoost

      // Iconic mid-air swan dive -> tucked 360-degree somersault!
      let rot = 0
      if (t < 0.25) {
        rot = (t / 0.25) * 28
      } else if (t < 0.85) {
        const spinT = (t - 0.25) / 0.6
        rot = 28 + spinT * 340
      } else {
        rot = 368 + ((t - 0.85) / 0.15) * 18
      }

      const scale = t < 0.2 ? 1 + t * 0.8 : t > 0.88 ? Math.max(0.45, 1.16 - (t - 0.88) * 6) : 1.16
      const opacity = t > 0.94 ? Math.max(0, 1 - (t - 0.94) / 0.06) : 1

      // Soaring eagle sweeping left -> right across top of viewport
      const eagleX = -60 + (window.innerWidth + 140) * Math.min(1, t * 1.15)
      const eagleY = 76 + Math.sin(t * Math.PI * 2) * 16

      setFrame({ x, y, rot, scale, opacity, eagleX, eagleY })

      if (t >= 1) {
        if (!landed) {
          landed = true
          onLand()
          setTimeout(() => {
            onFinish()
          }, 850)
        }
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [origin, onLand, onFinish])

  if (!origin || !frame) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Soaring Pixel Eagle */}
      <div
        className="absolute top-0 left-0"
        style={{
          transform: `translate3d(${frame.eagleX}px, ${frame.eagleY}px, 0)`,
        }}
      >
        <PixelEagle className="h-7 w-14 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]" />
      </div>

      {/* Diving Pixel Assassin */}
      <div
        className="absolute top-0 left-0"
        style={{
          transform: `translate3d(${frame.x - 24}px, ${frame.y - 24}px, 0) rotate(${frame.rot}deg) scale(${frame.scale})`,
          opacity: frame.opacity,
        }}
      >
        <PixelAssassinDive className="h-12 w-12 drop-shadow-[0_8px_14px_rgba(0,0,0,0.75)]" />
      </div>
    </div>
  )
}
