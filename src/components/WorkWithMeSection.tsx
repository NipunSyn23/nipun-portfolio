import React, { useEffect, useRef, useState } from 'react'
import { Calendar, Check, Copy, FileText, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { PixelAssassinPerch } from './PixelSprites'
import type { LeapOrigin } from './LeapOfFaithOverlay'

export const WorkWithMeSection: React.FC<{
  onLeapOfFaith?: (origin: LeapOrigin) => void
  leaping?: boolean
}> = ({ onLeapOfFaith, leaping = false }) => {
  const [copied, setCopied] = useState(false)
  const [sigVisible, setSigVisible] = useState(false)
  const perchRef = useRef<HTMLButtonElement>(null)
  const sigRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sigRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSigVisible(true)
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSigVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = PROFILE.links.email
    }
  }

  const triggerFromPerch = () => {
    if (leaping || !onLeapOfFaith) return
    const rect = perchRef.current?.getBoundingClientRect()
    if (rect) {
      onLeapOfFaith({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    } else {
      onLeapOfFaith({ x: window.innerWidth * 0.75, y: window.innerHeight * 0.45 })
    }
  }

  return (
    <section id="contact" className="py-10">
      {/* Work With Me CTA Card with Perched Pixel Assassin on the Top-Right Ledge */}
      <div className="relative rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8">
        {/* Perched Pixel Assassin (breaks the top-right frame; disappears mid-dive!) */}
        <button
          ref={perchRef}
          type="button"
          onClick={triggerFromPerch}
          disabled={leaping}
          className={`group absolute -top-7 right-6 sm:right-8 z-10 cursor-pointer focus:outline-none transition-opacity duration-200 ${
            leaping ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          title="Assassin's Creed Leap of Faith: Click to dive into the hay cart below!"
          aria-label="Click perched pixel Assassin to trigger Leap of Faith into the footer hay cart"
        >
          <PixelAssassinPerch className="mono-to-color h-8 w-8 transition-transform duration-200 group-hover:-translate-y-0.5 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]" />
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              OPEN TO PRODUCT ROLES &amp; COLLABORATIONS
            </span>
            <h2 className="mt-2 font-pixel text-xl sm:text-2xl text-[var(--ink-primary)]">
              Work With Me
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              If you are hiring for Product Management, building something ambitious, or just want to
              talk football, politics, or anything new in science or tech, I would love to hear from you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <a
              href={PROFILE.links.calendar}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2.5 font-pixel text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              <Calendar className="h-3.5 w-3.5" />
              BOOK 15-MIN CALL
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono-code text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-canvas)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono-code text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-canvas)]"
            >
              <FileText className="h-3.5 w-3.5" />
              View Resume (PDF)
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
            </a>
          </div>
        </div>

        {/* Self-Drawing Gallery Signature + Compact Closing Thank-You & Leap of Faith */}
        <div
          ref={sigRef}
          className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 font-mono-code text-[11px] text-[var(--ink-muted)]"
        >
          <div className="flex flex-col gap-1.5">
            {/* Hand-drawn cursive "Nipun" ink signature that draws itself on scroll */}
            <svg
              viewBox="0 0 132 34"
              className="h-7 w-auto text-[var(--ink-primary)]/85"
              fill="none"
              aria-label="Nipun signature"
            >
              <path
                d="M8 26 C10 14, 13 6, 15 6 C17 6, 21 24, 24 24 C27 24, 30 8, 33 7 M39 24 C40 20, 41 16, 42 15 M42 10 L42 11 M48 29 C50 20, 52 14, 54 14 C59 14, 60 20, 53 21 M63 16 C62 21, 64 24, 67 24 C70 24, 72 19, 73 16 C73 20, 74 24, 76 24 M82 24 C83 18, 85 15, 87 15 C89 15, 90 19, 90 23 C92 17, 95 15, 97 15 C99 15, 100 22, 103 23 C107 24, 114 21, 122 19"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`signature-path ${sigVisible ? 'drawn' : ''}`}
              />
            </svg>
            <span>Thanks for reading all the way down here.</span>
          </div>
          <button
            type="button"
            onClick={triggerFromPerch}
            disabled={leaping}
            className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--ink-primary)] disabled:opacity-50 cursor-pointer"
          >
            {leaping ? 'Leaping into the hay cart...' : 'Take the leap of faith ↓'}
          </button>
        </div>
      </div>
    </section>
  )
}
