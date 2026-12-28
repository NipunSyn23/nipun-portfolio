import React, { useMemo, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio'
import { ProjectSprite } from './PixelSprites'

type FilterKey = 'all' | ProjectCategory

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'web', label: 'WEB APPS' },
  { id: 'extension', label: 'EXTENSIONS' },
]

export const BuildDeck: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all')
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id)

  const visibleProjects = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  )

  const activeProject: ProjectItem =
    visibleProjects.find((p) => p.id === selectedId) ?? visibleProjects[0] ?? PROJECTS[0]

  const activeGlobalIndex = PROJECTS.findIndex((p) => p.id === activeProject.id) + 1
  const hasDemo =
    activeProject.demoUrl.startsWith('http') || activeProject.demoUrl.startsWith('/')

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next)
    const nextList = next === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === next)
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id)
    }
  }

  // Pad the 3-column inventory grid with 1 subtle empty slot when the last row isn't full
  const remainder = visibleProjects.length % 3
  const emptySlots = remainder === 0 ? 0 : 3 - remainder

  return (
    <section id="builds" className="py-10">
      {/* Section Header + Compact Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [01 // BUILD DECK]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Things I’ve Built
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter builds">
          {FILTERS.map((f) => {
            const count =
              f.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === f.id).length
            const isActive = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(f.id)}
                className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-code text-[10px] tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{f.label}</span>
                <span className={isActive ? 'opacity-75' : 'opacity-60'}>{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* RPG Inventory Tray (Left) + Live Inspector (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Left: Compact Pixel Inventory Baseplate */}
        <div className="md:col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div>
            {/* Tray Status Bar */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-subtle)] font-mono-code text-[10px] text-[var(--ink-muted)]">
              <span className="font-pixel text-[9px] tracking-wider text-[var(--ink-secondary)]">
                INVENTORY // {String(visibleProjects.length).padStart(2, '0')}
              </span>
              <span className="tabular-nums">
                SLOT {String(activeGlobalIndex).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
              </span>
            </div>

            {/* Tactile Pixel Tile Grid (padded so selected border & focus ring NEVER clip on mobile/desktop!) */}
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto p-1 -m-1">
              {visibleProjects.map((project) => {
                const isSelected = project.id === activeProject.id
                const slotNum = String(PROJECTS.findIndex((p) => p.id === project.id) + 1).padStart(
                  2,
                  '0',
                )
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    aria-pressed={isSelected}
                    className={`group relative flex flex-col items-center justify-between rounded-lg border-2 p-2.5 min-h-[86px] text-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 cursor-pointer ${
                      isSelected
                        ? 'border-[var(--ink-primary)] bg-[var(--bg-elevated)] shadow-sm'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60'
                    }`}
                    title={project.name}
                  >
                    {/* Top micro-row: slot number + accent pixel */}
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono-code text-[8px] text-[var(--ink-muted)] tabular-nums">
                        {slotNum}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-[1px] transition-opacity ${
                          isSelected ? 'opacity-100' : 'opacity-45 group-hover:opacity-100'
                        }`}
                        style={{ backgroundColor: project.accentHex }}
                      />
                    </div>

                    {/* Pixel Sprite */}
                    <ProjectSprite
                      sprite={project.sprite}
                      className={`h-8 w-8 my-1 transition-transform duration-150 group-hover:scale-110 ${
                        isSelected ? '' : 'mono-to-color'
                      }`}
                    />

                    {/* Short Slot Label */}
                    <span
                      className={`w-full truncate font-pixel text-[8px] tracking-tight ${
                        isSelected
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {project.shortName}
                    </span>
                  </button>
                )
              })}

              {/* Subtle Empty Inventory Slot(s) on desktop to keep the baseplate grid crisp */}
              {Array.from({ length: emptySlots }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  aria-hidden="true"
                  className="hidden md:flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border-subtle)]/70 bg-[var(--bg-canvas)]/25 min-h-[86px] select-none"
                >
                  <span className="font-mono-code text-[9px] text-[var(--ink-muted)]/45">
                    {i === 0 ? '+ NEXT' : '·'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Tray Status Strip */}
          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono-code text-[10px] text-[var(--ink-muted)]">
            <span>{activeProject.tag}</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: activeProject.accentHex }}
              />
              {activeProject.status}
            </span>
          </div>
        </div>

        {/* Right: Active Build Inspector (Full PM Spec Inline) */}
        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div>
            {/* Top Identity Row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
                  <ProjectSprite sprite={activeProject.sprite} className="h-9 w-9" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    SLOT {String(activeGlobalIndex).padStart(2, '0')} · {activeProject.tag}
                  </div>
                  <h3 className="mt-0.5 font-pixel text-lg sm:text-xl text-[var(--ink-primary)] truncate">
                    {activeProject.name}
                  </h3>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-pixel text-[9px] text-[var(--ink-secondary)]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: activeProject.accentHex }}
                />
                {activeProject.status}
              </span>
            </div>

            {/* Crisp 1-Line Pitch */}
            <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-primary)]/90">
              {activeProject.tagline}
            </p>

            {/* Compact PM Spec Readout */}
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 px-3.5 py-2.5">
                <span className="font-pixel text-[9px] text-[var(--ink-muted)]">
                  01 // PROBLEM
                </span>
                <p className="mt-1 text-[var(--ink-secondary)] leading-relaxed">
                  {activeProject.problem}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 px-3.5 py-2.5">
                <span className="font-pixel text-[9px] text-[var(--ink-muted)]">
                  02 // TRADEOFF
                </span>
                <p className="mt-1 text-[var(--ink-secondary)] leading-relaxed">
                  {activeProject.tradeoff}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 px-3.5 py-2.5">
                <span className="font-pixel text-[9px] text-[var(--ink-muted)]">
                  03 // WHAT’S NEXT
                </span>
                <p className="mt-1 text-[var(--ink-secondary)] leading-relaxed">
                  {activeProject.whatsNext}
                </p>
              </div>
            </div>
          </div>

          {/* Footer: Tags + Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-secondary)]"
                >
                  #{tech.toLowerCase().replace(/\s+/g, '')}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-pixel text-[10px] transition-opacity hover:opacity-90 ${
                    hasDemo
                      ? 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                      : 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                  }`}
                >
                  <Github className="h-3.5 w-3.5" />
                  VIEW REPO
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {hasDemo && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-3.5 py-1.5 font-pixel text-[10px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  LIVE DEMO
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
