import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { LECTURES } from '../data/portfolio'
import { PixelLectureMonitor } from './PixelSprites'

export const LecturesSection: React.FC = () => {
  return (
    <section id="lectures" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [06 // RABBIT HOLES]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            YouTube University
          </h2>
        </div>

        <a
          href="#builds"
          className="font-mono-code text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
        >
          Notes taken with YouTube Study Notes ↗
        </a>
      </div>

      {/* Syllabus Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {LECTURES.map((lec) => (
          <a
            key={lec.id}
            href={lec.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div>
              {/* Top Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PixelLectureMonitor className="mono-to-color h-5 w-5" />
                  <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    {lec.courseCode}
                  </span>
                </div>
                <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-pixel text-[9px] text-[var(--ink-secondary)]">
                  {lec.status}
                </span>
              </div>

              <div className="mt-3.5">
                <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                  {lec.topic} · {lec.source}
                </span>
                <h3 className="mt-1 flex items-start justify-between gap-1.5 text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                  <span>{lec.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {lec.takeaway}
                </p>
              </div>
            </div>

            {/* Minimal Pixel Progress Bar */}
            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
              <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)] mb-1.5">
                <span>PROGRESS</span>
                <span>{lec.progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-sm bg-[var(--bg-elevated)] overflow-hidden">
                <div
                  className="h-full bg-[var(--ink-primary)] transition-all duration-300"
                  style={{ width: `${lec.progress}%` }}
                />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
