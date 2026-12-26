import React, { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CURRENTLY, CD_TRACKS } from '../data/portfolio'
import {
  PixelLectureMonitor,
  PixelOpenBook,
  PixelHeadphones,
  PixelCdDisc,
  PixelRhcpAsterisk,
} from './PixelSprites'
import { playCdClick } from '../utils/stratAudio'

export interface LivePodcastData {
  title: string
  show: string
  category: string
  durationMins?: number | null
  progress: number
  url: string
  note: string
  lastPlayedUtc?: string | null
}

export const LecturesSection: React.FC<{ livePodcast?: LivePodcastData | null }> = ({
  livePodcast,
}) => {
  const [activeTrackId, setActiveTrackId] = useState<(typeof CD_TRACKS)[number]['id'] | null>(null)
  const activeTrack = CD_TRACKS.find((t) => t.id === activeTrackId) ?? null
  const listening = livePodcast
    ? {
        title: livePodcast.title,
        show: livePodcast.show,
        category: livePodcast.category,
        note: livePodcast.note,
        url: livePodcast.url,
        progress: livePodcast.progress,
      }
    : {
        ...CURRENTLY.listening,
        progress: 50,
      }
  return (
    <section id="lectures" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [04 // NOW]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            What I’m Up To
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--ink-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {CURRENTLY.updatedLabel}
        </span>
      </div>

      {/* 3-Column Uniformly Aligned "Now" Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {/* 1. Currently Watching: YouTube Course */}
        <a
          href={CURRENTLY.watching.url}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
        >
          <div>
            <div className="flex h-6 items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PixelLectureMonitor className="mono-to-color h-5 w-5 shrink-0" />
                <span className="font-pixel text-[10px] text-[var(--ink-muted)]">
                  WATCHING
                </span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
            </div>

            <div className="mt-4">
              <div className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                {CURRENTLY.watching.source.toUpperCase()} · {CURRENTLY.watching.topic}
              </div>
              <h3 className="mt-1.5 min-h-[2.75rem] font-pixel text-sm sm:text-[15px] text-[var(--ink-primary)] leading-snug">
                {CURRENTLY.watching.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {CURRENTLY.watching.note}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)] mb-1.5">
              <span>YOUTUBE PLAYLIST</span>
              <span>{CURRENTLY.watching.progress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-sm bg-[var(--bg-elevated)] overflow-hidden">
              <div
                className="h-full bg-[var(--ink-primary)]"
                style={{ width: `${CURRENTLY.watching.progress}%` }}
              />
            </div>
          </div>
        </a>

        {/* 2. Currently Reading: Book */}
        <div className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
          <div>
            <div className="flex h-6 items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PixelOpenBook className="mono-to-color h-5 w-5 shrink-0" />
                <span className="font-pixel text-[10px] text-[var(--ink-muted)]">
                  READING
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                BOOK
              </span>
            </div>

            <div className="mt-4">
              <div className="truncate font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                {CURRENTLY.reading.author.toUpperCase()} · CLASSIC
              </div>
              <h3 className="mt-1.5 min-h-[2.75rem] font-pixel text-sm sm:text-[15px] text-[var(--ink-primary)] leading-snug">
                {CURRENTLY.reading.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {CURRENTLY.reading.note}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)] mb-1.5">
              <span>READING PROGRESS</span>
              <span>{CURRENTLY.reading.progress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-sm bg-[var(--bg-elevated)] overflow-hidden">
              <div
                className="h-full bg-[var(--ink-primary)]"
                style={{ width: `${CURRENTLY.reading.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* 3. Currently Listening: Live Apple Podcasts (1hr+) with graceful fallback */}
        <a
          href={listening.url}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
        >
          <div>
            <div className="flex h-6 items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PixelHeadphones className="mono-to-color h-5 w-5 shrink-0" />
                <span className="font-pixel text-[10px] text-[var(--ink-muted)]">
                  LISTENING
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div
                  className="flex items-end gap-0.5 h-3.5 px-1.5 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                  title="Currently listening"
                >
                  <span className="w-1 bg-[var(--ink-primary)] animate-eq-1" />
                  <span className="w-1 bg-[var(--ink-primary)] animate-eq-2" />
                  <span className="w-1 bg-[var(--ink-primary)] animate-eq-3" />
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
              </div>
            </div>

            <div className="mt-4">
              <div className="truncate font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                {listening.show.toUpperCase()} · {listening.category}
              </div>
              <h3 className="mt-1.5 min-h-[2.75rem] font-pixel text-sm sm:text-[15px] text-[var(--ink-primary)] leading-snug">
                {listening.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {listening.note}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)] mb-1.5">
              <span>APPLE PODCASTS · {listening.progress}%</span>
              <span className="group-hover:text-[var(--ink-primary)]">LISTEN ↗</span>
            </div>
            <div className="h-1.5 w-full rounded-sm bg-[var(--bg-elevated)] overflow-hidden">
              <div
                className="h-full bg-[var(--ink-primary)]/80"
                style={{ width: `${listening.progress}%` }}
              />
            </div>
          </div>
        </a>
      </div>

      {/* Retro CD / DVD Player Deck: Full-width tracks so titles never truncate */}
      <div className="group mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <PixelCdDisc
                spinning={activeTrack !== null}
                className={activeTrack ? 'h-9 w-9' : 'mono-to-color h-9 w-9'}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] tracking-widest text-[var(--ink-primary)]">
                  CD / DVD DECK
                </span>
                <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {activeTrack ? `TRACK ${activeTrack.index}` : '3 TRACKS'}
                </span>
              </div>
              <p className="mt-0.5 font-mono-code text-[11px] text-[var(--ink-muted)]">
                All-time favourite songs
              </p>
            </div>
          </div>
        </div>

        {/* 3 Full-Width Track Selector Buttons (zero truncation on desktop or mobile) */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CD_TRACKS.map((track) => {
            const isPlaying = activeTrackId === track.id
            return (
              <button
                key={track.id}
                type="button"
                onMouseEnter={() => setActiveTrackId(track.id)}
                onClick={() => {
                  playCdClick()
                  setActiveTrackId((cur) => (cur === track.id ? null : track.id))
                }}
                className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer focus:outline-none ${
                  isPlaying
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/40 hover:border-[var(--border-strong)]'
                }`}
                title={track.reason}
              >
                <div className="min-w-0">
                  <div className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    {track.index} · {track.artist}
                  </div>
                  <div className="mt-0.5 font-pixel text-[11px] text-[var(--ink-primary)]">
                    {track.song}
                  </div>
                </div>
                {track.id === 'rhcp-snow' && (
                  <PixelRhcpAsterisk className="mono-to-color h-3.5 w-3.5 shrink-0" />
                )}
              </button>
            )
          })}
        </div>

        {/* LCD Track Note Readout */}
        <div className="mt-3 min-h-[18px] border-t border-[var(--border-subtle)] pt-2.5 font-mono-code text-xs text-[var(--ink-muted)]">
          {activeTrack ? (
            <span className="text-[var(--ink-primary)]">&gt; {activeTrack.reason}</span>
          ) : (
            <span>&gt; {CD_TRACKS[0].reason}</span>
          )}
        </div>
      </div>
    </section>
  )
}
