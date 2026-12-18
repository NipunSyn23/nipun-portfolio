import React from 'react'
import { PODCASTS, SPANISH_STREAK } from '../data/portfolio'
import { PixelCassette, PixelRhcpAsterisk, PixelFlame } from './PixelSprites'

export const CassetteRack: React.FC<{ liveStreak?: number | null }> = ({ liveStreak }) => {
  const streakLabel = liveStreak ? `${liveStreak.toLocaleString()}` : SPANISH_STREAK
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

      {/* On Repeat Music Strip — RHCP, The Beatles, & FIFA Classic (Dreaming) */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="group flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3 transition-colors hover:border-[var(--border-strong)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <PixelRhcpAsterisk className="mono-to-color h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </div>
            <div className="min-w-0">
              <div className="font-pixel text-[11px] text-[var(--ink-primary)] truncate">
                RHCP
              </div>
              <div className="font-mono-code text-[10px] text-[var(--ink-muted)] truncate">
                SNOW (HEY OH)
              </div>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono-code text-[9px] text-[var(--ink-muted)]">
            01
          </span>
        </div>

        <div className="group flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3 transition-colors hover:border-[var(--border-strong)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-pixel text-xs text-[var(--ink-primary)]">
              <span className="mono-to-color text-amber-400">69</span>
            </div>
            <div className="min-w-0">
              <div className="font-pixel text-[11px] text-[var(--ink-primary)] truncate">
                THE BEATLES
              </div>
              <div className="font-mono-code text-[10px] text-[var(--ink-muted)] truncate">
                ABBEY ROAD
              </div>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono-code text-[9px] text-[var(--ink-muted)]">
            02
          </span>
        </div>

        <div className="group flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3 transition-colors hover:border-[var(--border-strong)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-pixel text-[10px] text-[var(--ink-primary)]">
              <span className="mono-to-color text-emerald-400">14</span>
            </div>
            <div className="min-w-0">
              <div className="font-pixel text-[11px] text-[var(--ink-primary)] truncate">
                DREAMING
              </div>
              <div className="font-mono-code text-[10px] text-[var(--ink-muted)] truncate">
                SMALLPOOLS · FIFA GOAT
              </div>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono-code text-[9px] text-[var(--ink-muted)]">
            03
          </span>
        </div>
      </div>
    </section>
  )
}
