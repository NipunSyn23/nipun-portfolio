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
  const sigPathRef = useRef<SVGPathElement>(null)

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
      { threshold: 0.2 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Silky 60fps requestAnimationFrame fountain-pen draw (100% immune to Safari/WebKit CSS dashoffset bugs!)
  useEffect(() => {
    const pathEl = sigPathRef.current
    if (!pathEl) return
    const total = pathEl.getTotalLength()

    if (!sigVisible) {
      pathEl.style.strokeDasharray = `${total + 4}`
      pathEl.style.strokeDashoffset = `${total + 4}`
      return
    }

    const duration = 1750
    const startTime = performance.now()
    let rafId = 0

    const draw = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      // Smooth fountain-pen ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      const offset = (total + 4) * (1 - eased)
      pathEl.style.strokeDashoffset = `${Math.max(0, offset)}`

      if (t < 1) {
        rafId = requestAnimationFrame(draw)
      } else {
        // Guarantee complete unbroken stroke at rest on every browser
        pathEl.style.strokeDasharray = 'none'
        pathEl.style.strokeDashoffset = '0'
      }
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [sigVisible])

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
              CAMBRIDGE, UK · ALWAYS UP FOR A CHAT
            </span>
            <h2 className="mt-2 font-pixel text-xl sm:text-2xl text-[var(--ink-primary)]">
              Say Hello
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Always happy to meet curious people. Whether you are building something interesting,
              nerding out on AI, or just want to talk football, history, or good books, drop me a note.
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
          <div className="flex flex-col items-start gap-1.5">
            {/* Single continuous fountain-pen "Nipun" signature (rAF-driven for zero Safari/Chrome glitches) */}
            <svg
              viewBox="0 0 136 36"
              width={136}
              height={36}
              className="h-8 w-[122px] shrink-0 text-[var(--ink-primary)]/90"
              fill="none"
              aria-label="Nipun signature"
            >
              <path
                ref={sigPathRef}
                d="M8 27 C10 15, 13 6, 15 6 C17 6, 20 25, 23 25 C26 25, 29 9, 32 7 C31 14, 32 23, 35 23 C37 23, 39 17, 41 15 C40 19, 41 23, 44 23 C46 23, 48 18, 50 15 C49 20, 48 27, 47 31 C49 24, 51 15, 55 14 C59 14, 59 21, 53 22 C56 23, 60 20, 62 16 C61 20, 63 23, 66 23 C69 23, 71 19, 73 16 C72 20, 74 23, 77 23 C79 23, 81 18, 83 15 C82 19, 82 23, 84 23 C86 19, 89 15, 92 15 C94 15, 95 21, 98 22 C104 24, 114 21, 126 19"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="41.5"
                cy="10"
                r="1.15"
                fill="currentColor"
                className={`signature-dot ${sigVisible ? 'drawn' : ''}`}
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
