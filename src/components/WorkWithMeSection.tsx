import React, { useState } from 'react'
import { Check, Copy, FileText, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export const WorkWithMeSection: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = PROFILE.links.email
    }
  }

  return (
    <section id="contact" className="py-10">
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
              If you’re hiring for Product Management, building something ambitious, or just want to
              talk football, politics, or anything new in science or tech—I’d love to hear from you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2.5 font-pixel text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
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
    </section>
  )
}
