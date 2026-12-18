import React, { useState } from 'react'
import { GAMES } from '../data/portfolio'
import { GameSprite, PixelStJosephsLeap } from './PixelSprites'
import { playLeapOfFaith } from '../utils/stratAudio'

export const GamesSection: React.FC<{ onToast?: (msg: string) => void }> = ({ onToast }) => {
  const [leaping, setLeaping] = useState(false)
  const [synchronized, setSynchronized] = useState(false)
  const [groveTagged, setGroveTagged] = useState(false)

  const handleLeap = () => {
    if (leaping) return
    playLeapOfFaith()
    setLeaping(true)
    setTimeout(() => {
      setSynchronized(true)
      onToast?.("VIEWPOINT SYNCHRONIZED — St. Joseph's College, Nainital (My School, Est. 1888)")
    }, 2250)
    setTimeout(() => {
      setLeaping(false)
    }, 3150)
  }

  const handleGroveTag = () => {
    setGroveTagged(true)
    onToast?.('GROVE STREET 4 LIFE — RESPECT +')
  }

  return (
    <section id="games" className="py-10">
      {/* Header + Clickable Grove Street Easter Egg */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [07 // ARCADE]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Favourite Games
          </h2>
        </div>

        <button
          type="button"
          onClick={handleGroveTag}
          className={`inline-flex items-center gap-1.5 self-start sm:self-auto rounded border px-2.5 py-1 font-pixel text-[9px] transition-colors cursor-pointer ${
            groveTagged
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-emerald-500/70 hover:text-emerald-400'
          }`}
          title="Click to spray Grove Street tag"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {groveTagged ? 'GROVE STREET 4 LIFE · RESPECT +' : 'GROVE STREET · CLICK TO TAG'}
        </button>
      </div>

      {/* 3 Classic Game Cartridges with Bigger, Representative 32x32 Pixel Art */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {GAMES.map((game) => (
          <div
            key={game.id}
            onClick={game.id === 'gta-san-andreas' ? handleGroveTag : undefined}
            className={`group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
              game.id === 'gta-san-andreas' ? 'cursor-pointer' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-18 w-18 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--border-strong)]">
                  <GameSprite
                    sprite={game.sprite}
                    className="mono-to-color h-13 w-13 transition-transform duration-200 group-hover:scale-110"
                  />
                </div>
                <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {game.year}
                </span>
              </div>

              <div className="mt-4">
                <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                  {game.tag}
                </span>
                <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                  {game.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {game.note}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Assassin's Creed Easter Egg: Leap of Faith from St. Joseph's College, Nainital */}
      <div className="group mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[11px] text-[var(--ink-primary)]">
                VIEWPOINT // ST. JOSEPH’S COLLEGE, NAINITAL
              </span>
              {synchronized && (
                <span className="rounded bg-amber-500/20 border border-amber-500/60 px-1.5 py-0.5 font-pixel text-[8px] text-amber-300">
                  SYNCHRONIZED
                </span>
              )}
            </div>
            <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
              My school (Est. 1888) · Twin spires above Nainital — click for the slow-motion Leap of Faith
            </p>
          </div>

          <button
            type="button"
            onClick={handleLeap}
            disabled={leaping}
            className="inline-flex items-center justify-center self-start sm:self-auto rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-pixel text-[10px] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] disabled:opacity-60 cursor-pointer"
          >
            {leaping ? 'LEAPING...' : 'LEAP OF FAITH ↓'}
          </button>
        </div>

        <button
          type="button"
          onClick={handleLeap}
          className="relative block aspect-[160/92] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#0B1324] focus:outline-none cursor-pointer"
          aria-label="Trigger Assassin's Creed Leap of Faith from St. Joseph's College, Nainital"
        >
          <PixelStJosephsLeap leaping={leaping} className="mono-to-color" />
          <div className="dither-overlay absolute inset-0 pointer-events-none opacity-45" />
        </button>
      </div>
    </section>
  )
}
