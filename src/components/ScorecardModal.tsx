import React, { useEffect } from 'react'
import { Check, Lock, RotateCcw, Trophy, X } from 'lucide-react'
import { EASTER_EGGS, type EasterEggId } from '../data/easterEggs'

interface ScorecardModalProps {
  open: boolean
  unlocked: EasterEggId[]
  onClose: () => void
  onReset: () => void
  onReplayMissionPassed?: () => void
}

export const ScorecardModal: React.FC<ScorecardModalProps> = ({
  open,
  unlocked,
  onClose,
  onReset,
  onReplayMissionPassed,
}) => {
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const total = EASTER_EGGS.length
  const found = unlocked.length
  const pct = Math.round((found / total) * 100)
  const isComplete = found === total

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="scorecard-title"
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-amber-400" />
              <h3 id="scorecard-title" className="font-pixel text-sm text-[var(--ink-primary)]">
                EASTER EGG SCORECARD
              </h3>
            </div>
            <p className="mt-1 font-mono-code text-[11px] text-[var(--ink-muted)]">
              {isComplete
                ? 'All 10 found. Certified curious mind.'
                : `${found} of ${total} discovered across the site`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[var(--border-subtle)] p-1 text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
            aria-label="Close scorecard"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-5 pt-3.5 pb-2">
          <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)] mb-1.5">
            <span>PROGRESS</span>
            <span className="text-[var(--ink-primary)]">
              {found}/{total} ({pct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-sm bg-[var(--bg-elevated)] overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isComplete ? 'bg-emerald-400' : 'bg-[var(--ink-primary)]'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Checklist */}
        <div className="max-h-80 overflow-y-auto px-5 py-3 space-y-2">
          {EASTER_EGGS.map((egg, idx) => {
            const isFound = unlocked.includes(egg.id)
            return (
              <div
                key={egg.id}
                className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                  isFound
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)]/80'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                      isFound
                        ? 'border-emerald-500/80 bg-emerald-500/20 text-emerald-400'
                        : 'border-[var(--border-subtle)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {isFound ? <Check className="h-2.5 w-2.5" /> : <Lock className="h-2.5 w-2.5" />}
                  </div>
                  <div className="min-w-0">
                    <div className="font-pixel text-[10px] text-[var(--ink-primary)]">
                      {isFound ? egg.title : `SECRET #${String(idx + 1).padStart(2, '0')}`}
                    </div>
                    <p className="mt-0.5 font-mono-code text-[10px] text-[var(--ink-muted)] leading-snug">
                      {egg.hint}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono-code text-[9px] text-[var(--ink-muted)]">
                  {egg.area}
                </span>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-5 py-2.5">
          <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
            Saved in your browser
          </span>
          <div className="flex items-center gap-3">
            {isComplete && onReplayMissionPassed && (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onReplayMissionPassed()
                }}
                className="font-pixel text-[9px] text-amber-400 hover:text-amber-300 cursor-pointer"
              >
                REPLAY BANNER ♪
              </button>
            )}
            {found > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
