import React, { useState } from 'react'
import { PixelWorldMap, type TravelCountryId } from './PixelSprites'

interface TravelPlace {
  id: TravelCountryId
  name: string
  tag: string
  isHome?: boolean
  note: string
}

const PLACES: TravelPlace[] = [
  {
    id: 'india',
    name: 'India',
    tag: 'HOME',
    isHome: true,
    note: 'Where I am from. Nainital hills, misty morning lake walks, and home.',
  },
  {
    id: 'england',
    name: 'England',
    tag: 'CURRENTLY',
    note: "Living in Cambridge at Queens' College, rowing on the Cam, and heading to Old Trafford.",
  },
  {
    id: 'wales',
    name: 'Wales',
    tag: 'VISITED',
    note: 'Coastlines, hills, and the home of my favourite word: Cwtch.',
  },
  {
    id: 'thailand',
    name: 'Thailand',
    tag: 'VISITED',
    note: 'Street food, night markets, and slow mornings by the water.',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    tag: 'VISITED',
    note: 'Strong coffee, busy scooters, and great food everywhere you turn.',
  },
]

export const WorldMapSection: React.FC = () => {
  const [selected, setSelected] = useState<TravelCountryId | null>(null)
  const activePlace = PLACES.find((p) => p.id === selected) ?? null

  return (
    <section id="travels" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [07 // TRAVELS]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Places I’ve Been
          </h2>
        </div>
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          5 countries so far · Click a country to highlight
        </p>
      </div>

      {/* Pixel World Map Card */}
      <div className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6">
        <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#09090B]">
          <PixelWorldMap
            selectedCountry={selected}
            onSelectCountry={(id) => setSelected((cur) => (cur === id ? null : id))}
            className="mono-to-color"
          />
          <div className="dither-overlay absolute inset-0 pointer-events-none opacity-35" />
        </div>

        {/* Interactive Country Legend & Selector Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {PLACES.map((place) => {
              const isSelected = selected === place.id
              return (
                <button
                  key={place.id}
                  type="button"
                  onClick={() => setSelected((cur) => (cur === place.id ? null : place.id))}
                  onMouseEnter={() => setSelected(place.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-code text-[11px] transition-colors cursor-pointer ${
                    isSelected
                      ? place.isHome
                        ? 'border-sky-400/80 bg-sky-500/15 text-sky-300'
                        : 'border-amber-400/80 bg-amber-500/15 text-amber-300'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-xs ${
                      place.isHome ? 'bg-sky-400' : 'bg-amber-400'
                    }`}
                  />
                  <span>{place.name}</span>
                  {place.isHome && (
                    <span className="font-pixel text-[8px] opacity-80">HOME</span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-3 font-mono-code text-[10px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-xs bg-sky-400" />
              Home
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-xs bg-amber-400" />
              Travelled
            </span>
          </div>
        </div>

        {/* Contextual Note Strip */}
        <div className="mt-3 min-h-[20px] border-t border-[var(--border-subtle)] pt-3 font-mono-code text-[11px] text-[var(--ink-muted)]">
          {activePlace ? (
            <span>
              <span className="text-[var(--ink-primary)]">
                {activePlace.name.toUpperCase()} ({activePlace.tag}):
              </span>{' '}
              {activePlace.note}
            </span>
          ) : (
            <span>&gt; Hover the map to reveal color · Select a country for notes</span>
          )}
        </div>
      </div>
    </section>
  )
}
