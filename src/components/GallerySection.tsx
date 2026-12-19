import React, { useState } from 'react'
import { FAVORITE_ART } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import { PixelHuntersInTheSnow } from './PixelSprites'

interface Hotspot {
  id: string
  label: string
  xPct: number
  yPct: number
  caption: string
  detail: string
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'inn-fire',
    label: '01',
    xPct: 8,
    yPct: 58,
    caption: 'The Inn Fire ("Dit is in den Hert")',
    detail:
      'On the left, villagers gather around a fire outside the inn. It is the only warm spot in the whole winter scene.',
  },
  {
    id: 'hunters',
    label: '02',
    xPct: 31,
    yPct: 77,
    caption: 'The Returning Hunters & Hounds',
    detail:
      'Walking downhill with tired dogs and just a single fox. It feels quiet and honest rather than heroic.',
  },
  {
    id: 'crow',
    label: '03',
    xPct: 59,
    yPct: 14,
    caption: 'The Bird in Mid-Flight',
    detail:
      'Suspended alone in the vast pale-teal sky, pulling your eye from the dark foreground trees out toward the jagged Alpine horizon.',
  },
  {
    id: 'skaters',
    label: '04',
    xPct: 79,
    yPct: 55,
    caption: 'Tiny Skaters on Frozen Ponds',
    detail:
      'Look down into the valley and dozens of tiny people are skating, playing curling, and crossing the bridge.',
  },
]

export const GallerySection: React.FC<{ onUnlockEgg?: (id: EasterEggId) => void }> = ({
  onUnlockEgg,
}) => {
  const [activePin, setActivePin] = useState<Hotspot | null>(null)

  const handleSelectPin = (pin: Hotspot) => {
    const next = activePin?.id === pin.id ? null : pin
    setActivePin(next)
    if (next) onUnlockEgg?.('bruegel-detail')
  }

  return (
    <section id="art" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [05 // GALLERY]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Favourite Painting
          </h2>
        </div>
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          Select any of the 4 numbered pins to inspect details
        </p>
      </div>

      {/* Museum Frame + Placard */}
      <div className="group grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        {/* Framed Pixel-Art Canvas with Interactive Hotspots */}
        <div className="md:col-span-7 flex flex-col justify-center">
          <div className="rounded-lg border-2 border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 shadow-inner">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm border border-[var(--border-subtle)]">
              <PixelHuntersInTheSnow className="mono-to-color" />
              <div className="dither-overlay absolute inset-0 pointer-events-none opacity-60" />

              {/* 4 Interactive Detail Pins */}
              {HOTSPOTS.map((pin) => {
                const isSelected = activePin?.id === pin.id
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => handleSelectPin(pin)}
                    style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center rounded-sm border font-pixel text-[9px] shadow-md transition-all duration-150 focus:outline-none cursor-pointer ${
                      isSelected
                        ? 'scale-115 border-amber-400 bg-zinc-950 text-amber-300 ring-2 ring-amber-400/40'
                        : 'border-zinc-200/80 bg-zinc-950/80 text-zinc-100 hover:scale-110 hover:border-white'
                    }`}
                    aria-label={`Inspect detail: ${pin.caption}`}
                    title={pin.caption}
                  >
                    {pin.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)]">
            <span>PIXEL STUDY // 120×80</span>
            <span>{FAVORITE_ART.museum.toUpperCase()}</span>
          </div>
        </div>

        {/* Museum Wall Placard (switches between overview and inspected detail) */}
        <div className="md:col-span-5 flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                {activePin ? `DETAIL ${activePin.label}` : `PLATE 01 · ${FAVORITE_ART.year}`}
              </span>
              {activePin && (
                <button
                  type="button"
                  onClick={() => setActivePin(null)}
                  className="font-mono-code text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] underline underline-offset-2"
                >
                  Overview
                </button>
              )}
            </div>

            <h3 className="mt-3 font-pixel text-lg leading-snug text-[var(--ink-primary)]">
              {activePin ? activePin.caption : FAVORITE_ART.title}
            </h3>

            {!activePin && (
              <>
                <p className="mt-1 font-mono-code text-xs text-[var(--ink-secondary)]">
                  {FAVORITE_ART.artist}
                </p>
                <p className="mt-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {FAVORITE_ART.medium}
                </p>
              </>
            )}

            <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)]">
              {activePin ? activePin.detail : FAVORITE_ART.note}
            </p>
          </div>

          {/* Quick Detail Selector Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3">
            {HOTSPOTS.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => handleSelectPin(pin)}
                className={`rounded px-2 py-0.5 font-mono-code text-[10px] transition-colors ${
                  activePin?.id === pin.id
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {pin.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
