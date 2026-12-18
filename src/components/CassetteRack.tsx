import React, { useState } from 'react'
import { PODCASTS, SPANISH_STREAK } from '../data/portfolio'
import { PixelCassette, PixelRhcpAsterisk, PixelFlame } from './PixelSprites'

const HEAVY_ROTATION = [
  {
    id: 'rhcp-snow',
    index: '01',
    artist: 'RHCP',
    song: 'SNOW (HEY OH)',
    reason: 'Snow (Hey Oh) — My favourite guitar riff of all time.',
  },
  {
    id: 'beatles-all-my-loving',
    index: '02',
    artist: 'THE BEATLES',
    song: 'ALL MY LOVING',
    reason: 'All My Loving — My favourite Beatles song.',
  },
  {
    id: 'fifa-dreaming',
    index: '03',
    artist: 'SMALLPOOLS',
    song: 'DREAMING',
    reason: 'Dreaming (FIFA 14) — My favourite FIFA song of all time.',
  },
] as const

export const CassetteRack: React.FC<{ liveStreak?: number | null }> = ({ liveStreak }) => {
  const streakLabel = liveStreak ? `${liveStreak.toLocaleString()}` : SPANISH_STREAK
  const [activeTrackReason, setActiveTrackReason] = useState<string | null>(null)

  return (
    <section id="podcasts" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [05 // CASSETTE RACK]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Podcasts &amp; Heavy Rotation
          </h2>
        </div>
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          Hover a tape to spin the reels
        </p>
      </div>

      {/* Podcast Cassettes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PODCASTS.map((pod) => {
          const isSpanish = pod.id === 'coffee-break-spanish'
          return (
            <div
              key={pod.id}
              className="group relative flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                {/* Cassette Sprite + Live Equalizer / Duolingo Streak */}
                <div className="flex items-start justify-between gap-3">
                  <PixelCassette
                    accentHex={pod.accentHex}
                    className="mono-to-color w-24 h-auto"
                  />
                  {pod.currentlyListening ? (
                    <div
                      className="flex items-end gap-0.5 h-4 px-2 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                      title="Currently playing"
                    >
                      <span className="w-1 bg-[var(--ink-primary)] animate-eq-1" />
                      <span className="w-1 bg-[var(--ink-primary)] animate-eq-2" />
                      <span className="w-1 bg-[var(--ink-primary)] animate-eq-3" />
                    </div>
                  ) : isSpanish ? (
                    <span
                      className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-pixel text-[9px] text-[var(--ink-primary)]"
                      title="Duolingo Spanish streak — 3+ years daily"
                    >
                      <PixelFlame className="mono-to-color h-3 w-2.5" />
                      {streakLabel}
                    </span>
                  ) : (
                    <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                      SIDE A
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                    {pod.category}
                  </span>
                  <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                    {pod.title}
                  </h3>
                  <p className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                    {pod.host}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {pod.whyILoveIt}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* On Repeat Music Strip — RHCP (Snow), The Beatles (All My Loving), & FIFA (Dreaming) */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {HEAVY_ROTATION.map((track) => (
          <button
            key={track.id}
            type="button"
            onMouseEnter={() => setActiveTrackReason(track.reason)}
            onMouseLeave={() => setActiveTrackReason(null)}
            onClick={() => setActiveTrackReason(track.reason)}
            className="group flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3 text-left transition-colors hover:border-[var(--border-strong)] focus:outline-none cursor-pointer"
            title={track.reason}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-pixel text-xs text-[var(--ink-primary)]">
                {track.id === 'rhcp-snow' ? (
                  <PixelRhcpAsterisk className="mono-to-color h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
                ) : track.id === 'beatles-all-my-loving' ? (
                  <span className="mono-to-color text-amber-400">63</span>
                ) : (
                  <span className="mono-to-color text-[10px] text-emerald-400">14</span>
                )}
              </div>
              <div className="min-w-0">
                <div className="font-pixel text-[11px] text-[var(--ink-primary)] truncate">
                  {track.song}
                </div>
                <div className="font-mono-code text-[10px] text-[var(--ink-muted)] truncate">
                  {track.artist}
                </div>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap font-mono-code text-[9px] text-[var(--ink-muted)]">
              {track.index}
            </span>
          </button>
        ))}
      </div>

      {/* Hover / Tap Story Readout for the 3 Heavy Rotation Tracks */}
      <p className="mt-2 min-h-[16px] font-mono-code text-[10px] text-[var(--ink-muted)]">
        {activeTrackReason
          ? `↳ ${activeTrackReason}`
          : '↳ Hover any song to see why it made the list'}
      </p>
    </section>
  )
}
