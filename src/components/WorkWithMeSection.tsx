import React, { useState } from 'react'
import { Check, Copy, FileText, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import { PixelStJosephsLeap } from './PixelSprites'
import { playLeapOfFaith } from '../utils/stratAudio'

export const WorkWithMeSection: React.FC<{
  onToast?: (msg: string) => void
  onUnlockEgg?: (id: EasterEggId) => void
}> = ({ onToast, onUnlockEgg }) => {
  const [copied, setCopied] = useState(false)
  const [leaping, setLeaping] = useState(false)
  const [synchronized, setSynchronized] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = PROFILE.links.email
    }
  }

  const handleLeap = () => {
    if (leaping) return
    playLeapOfFaith()
    setLeaping(true)
    setTimeout(() => {
      setSynchronized(true)
      onUnlockEgg?.('leap-of-faith')
      onToast?.("VIEWPOINT SYNCHRONIZED · St. Joseph's College, Nainital (My School, Est. 1888)")
    }, 2250)
    setTimeout(() => {
      setLeaping(false)
    }, 3150)
  }

  return (
    <section id="contact" className="py-10 space-y-5">
      {/* Work With Me CTA Card */}
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8">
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
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2.5 font-pixel text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  EMAIL COPIED
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  COPY EMAIL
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
      </div>

      {/* Closing Segue + Interactive Leap of Faith from St. Joseph's College, Nainital */}
      <div className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
              Thanks for reading all the way down here. If you are thinking about working together,
              go ahead and{' '}
              <span className="text-[var(--ink-primary)] font-medium">take the leap of faith</span>.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="font-pixel text-[10px] text-[var(--ink-muted)]">
                VIEWPOINT // ST. JOSEPH’S COLLEGE, NAINITAL
              </span>
              {synchronized && (
                <span className="rounded bg-amber-500/20 border border-amber-500/60 px-1.5 py-0.5 font-pixel text-[8px] text-amber-300">
                  SYNCHRONIZED
                </span>
              )}
            </div>
            <p className="mt-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
              My school (Est. 1888) · Click to jump from the highest spire
            </p>
          </div>

          <button
            type="button"
            onClick={handleLeap}
            disabled={leaping}
            className="inline-flex shrink-0 items-center justify-center self-start sm:self-auto rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-pixel text-[10px] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] disabled:opacity-60 cursor-pointer"
          >
            {leaping ? 'LEAPING...' : 'LEAP OF FAITH ↓'}
          </button>
        </div>

        <button
          type="button"
          onClick={handleLeap}
          className="relative block aspect-[160/92] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#0B1324] focus:outline-none cursor-pointer"
          aria-label="Trigger Assassin's Creed Leap of Faith from St. Joseph's College, Nainital"
        >
          <PixelStJosephsLeap leaping={leaping} className="mono-to-color" />
          <div className="dither-overlay absolute inset-0 pointer-events-none opacity-45" />
        </button>
      </div>
    </section>
  )
}
