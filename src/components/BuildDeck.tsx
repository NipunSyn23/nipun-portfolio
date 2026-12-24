import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Layers, X, Clock } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { ProjectSprite } from './PixelSprites'

export const BuildDeck: React.FC = () => {
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  // Close PM Spec modal on Escape & lock background scroll
  useEffect(() => {
    if (!selected) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="builds" className="py-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [01 // BUILD DECK]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Things I’ve Built
          </h2>
        </div>
      </div>

      {/* Collector's Cartridge Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PROJECTS.map((project, index) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelected(project)
              }
            }}
            className="group relative flex flex-col justify-between text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 cursor-pointer"
          >
            <div>
            {/* Top row: Pixel Icon + Index & Status */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--border-strong)]">
                <ProjectSprite
                  sprite={project.sprite}
                  className="mono-to-color h-9 w-9 transition-transform duration-200 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                  CARD 0{index + 1}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-pixel text-[9px] text-[var(--ink-secondary)]">
                  <span
                    className="h-1.5 w-1.5 rounded-full opacity-75 group-hover:opacity-100"
                    style={{ backgroundColor: project.accentHex }}
                  />
                  {project.status}
                </span>
              </div>
            </div>

            {/* Title, Tagline & Inline Product Summary */}
            <div className="mt-4">
              <div className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                {project.tag}
              </div>
              <h3 className="mt-1 flex items-center gap-1.5 text-lg font-semibold text-[var(--ink-primary)]">
                {project.name}
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.tagline}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-secondary)]">
                  Tradeoff:
                </span>{' '}
                {project.tradeoff}
              </p>
            </div>
            </div>

            {/* Footer tech pills + direct demo & spec links */}
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code text-[10px] text-[var(--ink-muted)]"
                  >
                    #{tech.toLowerCase().replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {(project.demoUrl.startsWith('http') || project.demoUrl.startsWith('/')) && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-0.5 font-mono-code text-[10px] text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--ink-primary)]"
                  >
                    Demo
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]">
                  <Layers className="h-3 w-3" />
                  Spec
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PM Spec Sheet Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
        >
          <div
            className="relative w-full max-w-lg rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              aria-label="Close PM Spec Sheet"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <ProjectSprite sprite={selected.sprite} className="h-8 w-8" />
              </div>
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  PM SPEC SHEET · {selected.tag}
                </span>
                <h3
                  id="spec-modal-title"
                  className="font-pixel text-xl text-[var(--ink-primary)]"
                >
                  {selected.name}
                </h3>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                <div className="font-pixel text-[10px] text-[var(--ink-muted)] mb-1">
                  01 // THE PROBLEM
                </div>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {selected.problem}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                <div className="font-pixel text-[10px] text-[var(--ink-muted)] mb-1">
                  02 // KEY PRODUCT TRADEOFF
                </div>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {selected.tradeoff}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                <div className="font-pixel text-[10px] text-[var(--ink-muted)] mb-1">
                  03 // WHAT I’D BUILD NEXT
                </div>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {selected.whatsNext}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border-subtle)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {selected.demoUrl.startsWith('http') || selected.demoUrl.startsWith('/') ? (
                <a
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-3.5 py-2 font-pixel text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  LIVE DEMO
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 font-pixel text-[10px] text-[var(--ink-muted)]"
                  title="Demo deployment in progress"
                >
                  <Clock className="h-3.5 w-3.5" />
                  DEMO SOON
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
