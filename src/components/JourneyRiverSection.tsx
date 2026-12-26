import React, { useEffect, useRef, useState } from 'react'
import { Play, Square } from 'lucide-react'
import { PixelElevationProfile, type JourneyStopId } from './PixelSprites'
import { playSnowCrunch } from '../utils/stratAudio'

interface JourneyStop {
  id: JourneyStopId
  version: string
  city: string
  altitude: string
  delta: string
  place: string
  role: string
  summary: string
  accentClass: string
}

const STOPS: JourneyStop[] = [
  {
    id: 'nainital',
    version: 'v1.0',
    city: 'Nainital',
    altitude: '2,084m',
    delta: 'START',
    place: "St. Joseph's College",
    role: 'Where it all started',
    summary:
      'Grew up in the hills around Naini Lake, walking misty roads to school, playing football every evening, and picking up a lifelong curiosity.',
    accentClass: 'border-sky-400/70 bg-sky-500/15 text-sky-300',
  },
  {
    id: 'hyderabad',
    version: 'v2.0',
    city: 'Hyderabad',
    altitude: '542m',
    delta: '▼ 1,542m',
    place: 'BITS Pilani, Hyderabad',
    role: 'B.E. Civil Engineering · Minor in Data Science',
    summary:
      'Studied Civil Engineering with a Data Science minor. Fell in love with solving messy analytical problems and pivoted hard toward machine learning.',
    accentClass: 'border-amber-400/70 bg-amber-500/15 text-amber-300',
  },
  {
    id: 'groww',
    version: 'v3.0',
    city: 'Bengaluru',
    altitude: '920m',
    delta: '▲ 378m',
    place: 'Groww',
    role: 'Machine Learning Engineer 1 -> 2 (Promoted)',
    summary:
      'Joined one of India’s fastest-growing investing platforms, grew from MLE 1 to MLE 2, and saw up close how thoughtful engineering turns into something millions of people actually trust.',
    accentClass: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300',
  },
  {
    id: 'jiohotstar',
    version: 'v3.5',
    city: 'Bengaluru',
    altitude: '920m',
    delta: '→ 0m',
    place: 'JioHotstar',
    role: 'Machine Learning Engineer 2',
    summary:
      'Moved across Bengaluru to build ML systems at massive live streaming and consumer scale, learning what it takes to ship when millions are watching.',
    accentClass: 'border-indigo-400/70 bg-indigo-500/15 text-indigo-300',
  },
  {
    id: 'cambridge',
    version: 'v4.0',
    city: 'Cambridge',
    altitude: '6m',
    delta: '▼ 914m',
    place: "Queens' College · Cambridge MBA",
    role: 'MBA Distinction Award Scholar',
    summary:
      'Here in Cambridge meeting people from all over the world, rowing on the Cam before sunrise, and building small tools to scratch my own itches.',
    accentClass: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300',
  },
]

export const JourneyRiverSection: React.FC = () => {
  const [activeStop, setActiveStop] = useState<JourneyStopId>('cambridge')
  const [hiking, setHiking] = useState(false)
  const [autoPlaying, setAutoPlaying] = useState(false)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const selectStop = (id: JourneyStopId) => {
    clearTimers()
    setAutoPlaying(false)
    if (id === activeStop) return
    playSnowCrunch(2)
    setHiking(true)
    setActiveStop(id)
    const t = window.setTimeout(() => setHiking(false), 750)
    timersRef.current.push(t)
  }

  const handlePlayDescent = () => {
    if (autoPlaying) {
      clearTimers()
      setAutoPlaying(false)
      setHiking(false)
      return
    }

    clearTimers()
    setAutoPlaying(true)
    setHiking(true)
    setActiveStop('nainital')
    playSnowCrunch(2)

    const sequence: JourneyStopId[] = ['hyderabad', 'groww', 'jiohotstar', 'cambridge']
    sequence.forEach((stopId, idx) => {
      const t = window.setTimeout(() => {
        setHiking(true)
        setActiveStop(stopId)
        playSnowCrunch(2)
      }, (idx + 1) * 1650)
      timersRef.current.push(t)
    })

    const finishTimer = window.setTimeout(() => {
      setHiking(false)
      setAutoPlaying(false)
    }, sequence.length * 1650 + 750)
    timersRef.current.push(finishTimer)
  }

  const current = STOPS.find((s) => s.id === activeStop) ?? STOPS[STOPS.length - 1]

  return (
    <section id="journey" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [02 // THE DESCENT]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            2,084m to 6m
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-code text-[11px] text-[var(--ink-secondary)] tabular-nums">
            ALT {current.altitude} · {current.delta}
          </span>
          <button
            type="button"
            onClick={handlePlayDescent}
            className="inline-flex min-h-[36px] w-fit items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-pixel text-[10px] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] cursor-pointer"
          >
            {autoPlaying ? (
              <>
                <Square className="h-2.5 w-2.5 fill-current" />
                STOP HIKE
              </>
            ) : (
              <>
                <Play className="h-2.5 w-2.5 fill-current" />
                HIKE THE TRAIL
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scenic Pixel Mountain Descent Canvas */}
      <div className="group">
        <div className="relative overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[#09090B]">
          <PixelElevationProfile
            activeStop={activeStop}
            hiking={hiking || autoPlaying}
            onSelectStop={selectStop}
            className={hiking || autoPlaying ? '' : 'mono-to-color'}
          />
          <div className="dither-overlay absolute inset-0 pointer-events-none opacity-30" />
        </div>

        {/* 5 Interactive Elevation Stop Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {STOPS.map((stop) => {
            const isSelected = activeStop === stop.id
            const label =
              stop.id === 'groww'
                ? 'BLR · Groww'
                : stop.id === 'jiohotstar'
                  ? 'BLR · JioHotstar'
                  : stop.id === 'hyderabad'
                    ? 'BITS Hyderabad'
                    : stop.city
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => selectStop(stop.id)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono-code text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? stop.accentClass
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="font-pixel text-[8px] opacity-75">{stop.altitude}</span>
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        {/* Clean Editorial Readout Directly Beneath the Elevation Profile */}
        <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel text-xs text-[var(--ink-primary)]">
                {current.place}
              </span>
              <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                · {current.city} ({current.altitude})
              </span>
            </div>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-code text-[11px] text-[var(--ink-secondary)]">
              {current.role}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {current.summary}
          </p>
        </div>
      </div>
    </section>
  )
}
